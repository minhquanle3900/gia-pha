import json, os, sqlite3, sys, hashlib
from cryptography import __version__ as crypto_version
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.exceptions import InvalidTag
from copy import deepcopy

# Synthetic only. Candidate contract, not application code.
people={'A':('F1','B1',False,True),'B':('F1','B1',False,True),'C':('F1','B2',False,True),'D':('F2','B1',False,True),'M':('F1','B1',True,True),'W':('F1','B1',False,False)}
edges=[('A','B','confirmed',True),('A','C','confirmed',True),('A','D','confirmed',True),('A','M','confirmed',True),('A','W','confirmed',True),('B','A','contested',False)]
roles={'viewer':{'read'},'editor':{'read','propose'},'reviewer':{'read','review'},'steward':{'read','review','export'}}
grant={'role':'steward','family':'F1','branches':{'B1'},'active':True,'epoch':2}
def allow(g,i,op='read',epoch=2):
    p=people.get(i)
    return bool(p and g.get('active') is True and g.get('epoch')==epoch and op in roles.get(g.get('role'),set()) and p[0]==g.get('family') and p[1] in g.get('branches',set()) and not p[2] and p[3])
def project(g,op='read'):
    ids=sorted(i for i in people if allow(g,i,op))
    return {'people':ids,'edges':[[a,b] for a,b,state,visible in edges if a in ids and b in ids and state=='confirmed' and visible is True]}
def egress(g,channel,explicit=False):
    # Only explicitly requested scoped local download. No network transport.
    return project(g,'export') if channel=='local_download' and explicit is True else None

def valid(x):
    if type(x) is not dict or set(x)!={'people','edges'}:return False
    p,e=x['people'],x['edges']
    if type(p) is not list or type(e) is not list or len(p)>1000 or len(e)>5000:return False
    if any(type(i) is not str or not i or len(i)>64 for i in p) or len(set(p))!=len(p):return False
    return all(type(r) is list and len(r)==2 and all(type(i) is str and i in p for i in r) and r[0]!=r[1] for r in e) and len({tuple(r) for r in e})==len(e)
key=AESGCM.generate_key(bit_length=256)
def seal(x,k=key,tenant='F1',version=1):
    nonce=os.urandom(12); aad=f'r07:{tenant}:{version}'.encode()
    return nonce+AESGCM(k).encrypt(nonce,json.dumps(x).encode(),aad)
conn=sqlite3.connect(':memory:');conn.execute('PRAGMA foreign_keys=ON');conn.executescript('CREATE TABLE person(id TEXT PRIMARY KEY);CREATE TABLE edge(a TEXT REFERENCES person(id),b TEXT REFERENCES person(id),PRIMARY KEY(a,b));INSERT INTO person VALUES (\'OLD\');')
def snapshot():return {'people':[r[0] for r in conn.execute('SELECT id FROM person ORDER BY id')],'edges':[list(r) for r in conn.execute('SELECT a,b FROM edge ORDER BY a,b')]}
def restore(blob,k=key,tenant='F1',version=1,inject=False):
    if version!=1 or len(blob)>1000000:return False
    try:
        x=json.loads(AESGCM(k).decrypt(blob[:12],blob[12:],f'r07:{tenant}:{version}'.encode()))
        if not valid(x):return False
        with conn:
            conn.execute('DELETE FROM edge');conn.execute('DELETE FROM person')
            conn.executemany('INSERT INTO person VALUES (?)',[(i,) for i in x['people']])
            if inject:raise RuntimeError('synthetic interruption')
            conn.executemany('INSERT INTO edge VALUES (?,?)',x['edges'])
        return True
    except (InvalidTag,ValueError,TypeError,sqlite3.Error,RuntimeError):return False

results=[]
def check(name,actual,expected):
    ok=actual==expected;results.append((name,ok));print(('PASS' if ok else 'FAIL'),name)
# Transcribed v1 predicate and restore guard from pinned R07 oracle.
def old_allow(g,p,field,action='read'):
    return bool(g['active'] and g['family']==p['family'] and p['branch'] in g['branches'] and not p.get('minor',False) and field in p['consent'] and (action in ('read','export') or (action=='propose' and g['role']=='editor')))
legacy_person={'family':'F1','branch':'B1','consent':{'name'}}
check('RED01 baseline unknown role permits read/export', all(old_allow({**grant,'role':'unknown'},legacy_person,'name',op) for op in ('read','export')), True)
invalid={'people':['A'],'edges':[['A','C']]}
raw=json.dumps(invalid,sort_keys=True).encode(); digest=hashlib.sha256(raw).hexdigest()
def old_restore(pkg,current):
    if pkg.get('v')!=1 or hashlib.sha256(json.dumps(pkg.get('payload'),sort_keys=True,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()!=pkg.get('digest'):return current,False
    return deepcopy(pkg['payload']),True
raw=json.dumps(invalid,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode(); digest=hashlib.sha256(raw).hexdigest()
check('RED02 baseline hash accepts invalid graph',old_restore({'v':1,'payload':invalid,'digest':digest},{'sentinel':True}),(invalid,True))
check('P01 unknown role read',allow({**grant,'role':'unknown'},'A'),False)
check('P02 unknown role export',allow({**grant,'role':'unknown'},'A','export'),False)
check('P03 viewer cannot export',allow({**grant,'role':'viewer'},'A','export'),False)
check('P04 branch separation',allow(grant,'C'),False)
check('P05 tenant separation',allow(grant,'D'),False)
check('P06 minor default deny',allow(grant,'M'),False)
check('P07 withdrawn consent',allow(grant,'W'),False)
check('P08 revoked',allow({**grant,'active':False},'A'),False)
check('P09 stale epoch',allow({**grant,'epoch':1},'A'),False)
check('P10 reviewer cannot bypass consent',allow({**grant,'role':'reviewer'},'W','review'),False)
check('P11 editor cannot publish',allow({**grant,'role':'editor'},'A','publish'),False)
expected={'people':['A','B'],'edges':[['A','B']]}
check('P12 projected graph excludes hidden endpoints and contested edge',project(grant),expected)
check('P13 scoped export',egress(grant,'local_download',True),expected)
check('P14 no implicit export',egress(grant,'local_download'),None)
for channel in ('ai','telemetry','log','public_repo','unknown'):
    check('P15 egress '+channel,egress(grant,channel,True),None)
blob=seal(expected);old=snapshot()
for label,b,k,t,v,inject in [('wrong key',blob,AESGCM.generate_key(bit_length=256),'F1',1,False),('tamper',blob[:-1]+bytes([blob[-1]^1]),key,'F1',1,False),('wrong tenant',blob,key,'F2',1,False),('future version',blob,key,'F1',2,False),('authenticated invalid graph',seal(invalid),key,'F1',1,False),('duplicate ids',seal({'people':['A','A'],'edges':[]}),key,'F1',1,False),('transaction interruption',blob,key,'F1',1,True)]:
    check('R reject and preserve '+label,(restore(b,k,t,v,inject),snapshot()),(False,old))
check('R valid restore',(restore(blob),snapshot()),(True,expected))
print('ENV',sys.version.split()[0],crypto_version,sqlite3.sqlite_version)
print('TOTAL',sum(ok for _,ok in results),'/',len(results),'(includes 2 baseline counterexample probes)')
assert all(ok for _,ok in results)
