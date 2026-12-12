import sqlite3, tempfile, pathlib, hashlib, json, threading, urllib.request, urllib.error, sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import cryptography, os, io, zipfile
from cryptography.exceptions import InvalidTag
from collections import deque
R=[]
def check(i, expected, actual):
    R.append(dict(id=i,expected=expected,actual=actual,status='PASS' if expected==actual else 'FAIL'))
def rejected(fn):
    try: fn(); return False
    except (sqlite3.Error, ValueError, KeyError, TypeError): return True
with tempfile.TemporaryDirectory() as tmp:
    path=pathlib.Path(tmp)/'lab.sqlite'
    a=sqlite3.connect(path, timeout=.05, isolation_level=None); b=sqlite3.connect(path, timeout=.05, isolation_level=None)
    for c in (a,b): c.execute('PRAGMA foreign_keys=ON')
    a.executescript('CREATE TABLE person(tenant TEXT,id TEXT,rev INT NOT NULL CHECK(rev>=0),label TEXT,PRIMARY KEY(tenant,id)); CREATE TABLE edge(tenant TEXT,p TEXT,c TEXT, CHECK(p<>c), PRIMARY KEY(tenant,p,c),FOREIGN KEY(tenant,p) REFERENCES person(tenant,id),FOREIGN KEY(tenant,c) REFERENCES person(tenant,id)); INSERT INTO person VALUES (\'A\',\'1\',0,\'S1\'),(\'A\',\'2\',0,\'S2\'),(\'B\',\'3\',0,\'S3\'); PRAGMA user_version=1;')
    check('DB01-cross-tenant-FK',True,rejected(lambda:a.execute("INSERT INTO edge VALUES ('A','1','3')")))
    check('DB02-self-edge',True,rejected(lambda:a.execute("INSERT INTO edge VALUES ('A','1','1')")))
    a.execute('BEGIN IMMEDIATE'); a.execute("UPDATE person SET label='changed' WHERE tenant='A' AND id='1'")
    check('DB03-concurrent-lock',True,rejected(lambda:b.execute('BEGIN IMMEDIATE'))); a.rollback()
    check('DB04-rollback','S1',b.execute("SELECT label FROM person WHERE tenant='A' AND id='1'").fetchone()[0])
    check('DB05-first-CAS',1,a.execute("UPDATE person SET rev=rev+1 WHERE tenant='A' AND id='1' AND rev=0").rowcount)
    check('DB06-stale-CAS',0,b.execute("UPDATE person SET rev=rev+1 WHERE tenant='A' AND id='1' AND rev=0").rowcount)
    a.execute('BEGIN'); a.execute('ALTER TABLE person ADD COLUMN source TEXT'); a.execute('PRAGMA user_version=2'); a.rollback()
    check('DB07-migration-rollback',[1,False],[a.execute('PRAGMA user_version').fetchone()[0], any(x[1]=='source' for x in a.execute('PRAGMA table_info(person)'))])
    a.execute('BEGIN'); a.execute('ALTER TABLE person ADD COLUMN source TEXT'); a.execute('PRAGMA user_version=2'); a.commit()
    check('DB08-migration-preserve',[2,3],[a.execute('PRAGMA user_version').fetchone()[0],a.execute('SELECT count(*) FROM person').fetchone()[0]])
    a.close(); b.close()
# Real local HTTP transport; fixture tokens only, no production auth.
roles={'fixture-reader':('A','reader'),'fixture-editor':('A','editor'),'fixture-other':('B','reader'),'fixture-unknown':('A','unknown')}
records={'A':{'id':'1','label':'S1'},'B':{'id':'1','label':'S3'}}
class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self): self.handle_request('read')
    def do_POST(self): self.handle_request('write')
    def handle_request(self,action):
        actor=roles.get(self.headers.get('Authorization','')); tenant=self.path.split('/')[-1]
        allowed=bool(actor and actor[0]==tenant and actor[1] in ('reader','editor') and (action=='read' or actor[1]=='editor') and tenant in records)
        self.send_response(200 if allowed else 403); self.send_header('Content-Type','application/json'); self.end_headers(); self.wfile.write(json.dumps(records[tenant] if allowed else {}).encode())
server=ThreadingHTTPServer(('127.0.0.1',0),Handler); t=threading.Thread(target=server.serve_forever,daemon=True); t.start()
def request(token,tenant,method='GET'):
    req=urllib.request.Request(f'http://127.0.0.1:{server.server_port}/record/{tenant}',headers={'Authorization':token},method=method)
    try: res=urllib.request.urlopen(req,timeout=3)
    except urllib.error.HTTPError as e: res=e
    with res: return [res.status,json.load(res)]
try:
    check('BE01-own-read',[200,records['A']],request('fixture-reader','A'))
    check('BE02-cross-scope',[403,{}],request('fixture-reader','B'))
    check('BE03-unknown-role',[403,{}],request('fixture-unknown','A'))
    check('BE04-reader-write',[403,{}],request('fixture-reader','A','POST'))
    check('BE05-editor-write-gate',[200,records['A']],request('fixture-editor','A','POST'))
    check('BE06-no-token',[403,{}],request('','A'))
    del roles['fixture-reader']; check('BE07-revoke',[403,{}],request('fixture-reader','A'))
finally: server.shutdown(); server.server_close(); t.join()
# Authenticated archive: ephemeral key only, version/scope bound to AAD.
key=AESGCM.generate_key(bit_length=256); g=AESGCM(key); nonce=os.urandom(12); aad=b'v2|A'
plain=b'{"schema":2,"people":[{"id":"S1"}]}' ; enc=g.encrypt(nonce,plain,aad)
def auth_fail(fn):
    try: fn(); return False
    except InvalidTag: return True
check('SEC01-restore',True,g.decrypt(nonce,enc,aad)==plain)
check('SEC02-tamper',True,auth_fail(lambda:g.decrypt(nonce,enc[:-1]+bytes([enc[-1]^1]),aad)))
check('SEC03-scope-AAD',True,auth_fail(lambda:g.decrypt(nonce,enc,b'v2|B')))
check('SEC04-wrong-key',True,auth_fail(lambda:AESGCM(AESGCM.generate_key(bit_length=256)).decrypt(nonce,enc,aad)))
def validate(d): return isinstance(d,dict) and d.get('schema')==2 and isinstance(d.get('people'),list) and all(isinstance(p,dict) and isinstance(p.get('id'),str) and p['id'] for p in d['people'])
n2=os.urandom(12); check('SEC05-authentic-invalid-schema',False,validate(json.loads(g.decrypt(n2,g.encrypt(n2,b'{"schema":2,"people":null}',aad),aad))))
# Atomic restore on a separate real SQLite connection; invalid authenticated payload must not mutate.
with sqlite3.connect(':memory:') as dest:
    dest.execute('CREATE TABLE restored(id TEXT PRIMARY KEY)'); dest.execute("INSERT INTO restored VALUES ('OLD')"); dest.commit()
    def restore(payload):
        if not validate(payload): return False
        try:
            with dest:
                dest.execute('DELETE FROM restored')
                dest.executemany('INSERT INTO restored VALUES (?)',[(p['id'],) for p in payload['people']])
            return True
        except sqlite3.IntegrityError: return False
    check('SEC06-invalid-restore-no-change',[False,['OLD']],[restore({'schema':2,'people':None}),[x[0] for x in dest.execute('SELECT id FROM restored')]])
    check('SEC07-duplicate-rollback',[False,['OLD']],[restore({'schema':2,'people':[{'id':'S1'},{'id':'S1'}]}),[x[0] for x in dest.execute('SELECT id FROM restored')]])
    check('SEC08-clean-restore',[True,['S1']],[restore(json.loads(g.decrypt(nonce,enc,aad))),[x[0] for x in dest.execute('SELECT id FROM restored')]])
# Synthetic egress adapter: injected spy, no real network egress.
sent=[]
def send_external(consent,payload,send):
    if consent is not True: return False
    send(payload); return True
check('SEC09-egress-deny',[False,[]],[send_external(None,'S1',sent.append),list(sent)])
check('SEC10-egress-explicit',[True,['S1']],[send_external(True,'S1',sent.append),list(sent)])
# Graph counterexample: filtering after traversal leaks existence of hidden bridge.
edges=[('S1','S2'),('S2','S3'),('S1','S4'),('S4','S3')]; visible={'S1','S3','S4'}
def paths(start,end,allowed):
    q=deque([[start]]); out=[]
    while q:
        p=q.popleft()
        if p[-1]==end: out.append(p); continue
        for x,y in edges:
            if x==p[-1] and y in allowed and y not in p: q.append(p+[y])
    return out
check('ALG01-two-paths',2,len(paths('S1','S3',{'S1','S2','S3','S4'})))
check('ALG02-visible-paths',[['S1','S4','S3']],paths('S1','S3',visible))
check('ALG03-hidden-bridge',[],paths('S1','S2',visible))
# Provenance/packaging: raw bytes must remain exact, normalized text is a distinct derivative.
raw='Ho\u0300 so\u031b S1'.encode(); import unicodedata
normalized=unicodedata.normalize('NFC',raw.decode()).encode(); digest=lambda x:hashlib.sha256(x).hexdigest()
check('DOC01-distinct-derivative',True,digest(raw)!=digest(normalized))
check('DOC02-original-unchanged',True,raw=='Ho\u0300 so\u031b S1'.encode())
check('PKG01-deterministic-manifest',True,digest(json.dumps({'b':2,'a':1},sort_keys=True).encode())==digest(json.dumps({'a':1,'b':2},sort_keys=True).encode()))
check('PKG02-corruption-detected',True,digest(raw)!=digest(raw+b'!'))
def pack(raw):
    buf=io.BytesIO()
    with zipfile.ZipFile(buf,'w',compression=zipfile.ZIP_STORED) as z:
        item=zipfile.ZipInfo('synthetic.txt',(2020,1,1,0,0,0)); z.writestr(item,raw)
    return buf.getvalue()
z1=pack(raw); z2=pack(raw)
check('PKG03-reproducible-zip',True,z1==z2)
with zipfile.ZipFile(io.BytesIO(z1)) as z: check('PKG04-zip-roundtrip',True,z.read('synthetic.txt')==raw)
print(json.dumps({'python':sys.version.split()[0],'sqlite':sqlite3.sqlite_version,'cryptography':cryptography.__version__,'results':R},ensure_ascii=False,indent=2)); sys.exit(any(x['status']!='PASS' for x in R))
