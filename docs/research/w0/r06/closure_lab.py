import tempfile, pathlib, subprocess, sqlite3, hashlib, unicodedata as u, zipfile, io, json, sys
from docx import Document
import fitz
from PIL import Image, ImageDraw, ImageFont
R=[]
def check(id,actual,expected):
    R.append(dict(id=id,actual=actual,expected=expected,passed=actual==expected))
H=lambda b:hashlib.sha256(b).hexdigest()
with tempfile.TemporaryDirectory() as tmp:
    p=pathlib.Path(tmp); d=Document(); d.add_paragraph('P01 — Đời thứ ba'); t=d.add_table(rows=1,cols=2); t.cell(0,0).text='P01'; t.cell(0,1).text='Ngày: 15/08?'; d.add_paragraph('Cha: chưa xác định'); d.save(p/'sample.docx')
    def lo(fmt):
        subprocess.run(['libreoffice','-env:UserInstallation=file://'+str(p/'profile'),'--headless','--convert-to',fmt,'--outdir',str(p),str(p/'sample.docx')],check=True,capture_output=True,timeout=30)
    doc=Document(p/'sample.docx'); check('D01',doc.tables[0].cell(0,1).text,'Ngày: 15/08?'); check('D02',[e.tag.split('}')[-1] for e in doc.element.body if e.tag.split('}')[-1] in ('p','tbl')],['p','tbl','p'])
    lo('doc:MS Word 97'); raw=(p/'sample.doc').read_bytes(); check('D03',raw[:8].hex(),'d0cf11e0a1b11ae1'); aw=subprocess.run(['antiword','-m','UTF-8.txt',str(p/'sample.doc')],capture_output=True); out=aw.stdout.decode(); check('D04',aw.returncode==0 and all(s in out for s in ['Đời thứ ba','15/08?','chưa xác định']),True); (p/'sample.docx').unlink(); subprocess.run(['libreoffice','-env:UserInstallation=file://'+str(p/'profile'),'--headless','--convert-to','docx','--outdir',str(p),str(p/'sample.doc')],check=True,capture_output=True,timeout=30); check('D04b',Document(p/'sample.docx').tables[0].cell(0,1).text,'Ngày: 15/08?')
    lo('pdf'); pdf=fitz.open(p/'sample.pdf'); page=pdf[0]; check('D05',page.get_text().strip(),'P01 — Đời thứ ba\nP01\nNgày: 15/08?\nCha: chưa xác định'); check('D05b',all(s in u.normalize('NFC',page.get_text()) for s in ['Đời thứ ba','15/08?','chưa xác định']),True); check('D06',any(w[4]=='P01' and w[2]>w[0] for w in page.get_text('words')),True); page.get_pixmap().save(str(pathlib.Path(__file__).with_name('layout.png')))
    img=Image.new('L',(900,160),255); ImageDraw.Draw(img).text((25,25),'Mẫu A: 15/08?',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',42),fill=0); img.save(p/'scan.png'); scan=fitz.open(); scan.new_page(width=450,height=80).insert_image(fitz.Rect(0,0,450,80),filename=str(p/'scan.png')); scan.save(p/'scan.pdf'); s=fitz.open(p/'scan.pdf'); check('D07',s[0].get_text().strip(),''); s[0].get_pixmap(matrix=fitz.Matrix(2,2)).save(p/'r.png'); o=subprocess.check_output(['tesseract',str(p/'r.png'),'stdout','-l','vie','--psm','6'],stderr=subprocess.DEVNULL).decode().strip(); check('D08',o,'Mẫu A: 15/08?')
    # layout order: insertion order differs from visual column order; coordinates retained
    l=fitz.open(); pg=l.new_page(); pg.insert_text((310,40),'RIGHT'); pg.insert_text((30,40),'LEFT'); check('D09',pg.get_text().split(),['RIGHT','LEFT']); check('D10',pg.get_text(sort=True).split(),['LEFT','RIGHT'])
    def decode(b,codec): return u.normalize('NFC',b.decode(codec,errors='strict'))
    check('E01',decode('Viê\u0323t'.encode('cp1258'),'cp1258'),'Việt'); check('E02','Việt'.encode('cp1258',errors='ignore').decode('cp1258')=='Việt',False)
    try: decode(b'\xff','utf-8'); invalid=False
    except UnicodeDecodeError: invalid=True
    check('E03',invalid,True)
    check('E04',decode('Đỗ'.encode('utf-8-sig'),'utf-8-sig'),'Đỗ')
    def safezip(data):
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            return all(not pathlib.PurePosixPath(x.filename).is_absolute() and '..' not in pathlib.PurePosixPath(x.filename).parts and '\\' not in x.filename for x in z.infolist()) and sum(x.file_size for x in z.infolist())<=100000 and not any(x.filename.lower().endswith('vbaproject.bin') for x in z.infolist())
    def archive(name,data):
        b=io.BytesIO()
        with zipfile.ZipFile(b,'w',zipfile.ZIP_DEFLATED) as z:z.writestr(name,data)
        return b.getvalue()
    check('S01',safezip(archive('../outside',b'x')),False); check('S02',safezip(archive('big',b'x'*100001)),False); check('S03',safezip(archive('word/vbaProject.bin',b'x')),False); check('S04',safezip(archive('word/document.xml',b'x')),True)
    # Candidate SQL lab only, separate committed source/staging from graph changes.
    db=sqlite3.connect(':memory:'); db.execute('pragma foreign_keys=ON'); db.executescript('CREATE TABLE source(id TEXT PRIMARY KEY, bytes BLOB, digest TEXT); CREATE TABLE staged(id TEXT PRIMARY KEY, source TEXT REFERENCES source(id), locator TEXT NOT NULL, raw TEXT NOT NULL, state TEXT, scope TEXT, consent INTEGER); CREATE TABLE person(id TEXT PRIMARY KEY); CREATE TABLE claim(id TEXT PRIMARY KEY REFERENCES staged(id), person TEXT REFERENCES person(id)); CREATE TABLE audit(batch TEXT PRIMARY KEY, digest TEXT NOT NULL); INSERT INTO person VALUES ("P01");')
    src=b'synthetic source'; db.execute('insert into source values(?,?,?)',('S1',src,H(src))); db.executemany('insert into staged values(?,?,?,?,?,?,?)',[('C1','S1','page:1','15/08?','confirmed','private',1),('C2','S1','page:2','16/08?','confirmed','restricted',1),('C3','S1','page:3','unknown','proposed','private',1),('C4','S1','page:4','secret','confirmed','private',0)]); db.commit()
    def apply(batch,rows):
        try:
            with db:
                digest=H(json.dumps(rows,separators=(',',':')).encode()); old=db.execute('select digest from audit where batch=?',(batch,)).fetchone()
                if old: return 'duplicate' if old[0]==digest else 'conflict'
                for cid,pid in rows:
                    st=db.execute('select state,consent from staged where id=?',(cid,)).fetchone()
                    if st!=('confirmed',1): raise ValueError('not approved')
                    db.execute('insert into claim values(?,?)',(cid,pid))
                db.execute('insert into audit values(?,?)',(batch,digest))
            return 'committed'
        except (sqlite3.IntegrityError,ValueError): return 'aborted'
    count=lambda:db.execute('select count(*) from claim').fetchone()[0]
    check('T01',apply('B0',[('C1','P01'),('C2','MISSING')]),'aborted'); check('T02',[count(),db.execute('select count(*) from staged').fetchone()[0],db.execute('select count(*) from audit').fetchone()[0]],[0,4,0]); check('T03',apply('B1',[('C1','P01'),('C2','P01')]),'committed'); check('T04',apply('B1',[('C1','P01'),('C2','P01')]),'duplicate'); check('T05',count(),2); check('T06',apply('B2',[('C3','P01')]),'aborted'); check('T07',apply('B3',[('C4','P01')]),'aborted'); check('T08',db.execute('select raw from staged join claim using(id) order by id').fetchall(),[('15/08?',),('16/08?',)]); check('T09',db.execute('select staged.id from staged join claim using(id) where scope=? and consent=1',('private',)).fetchall(),[('C1',)]); b,h=db.execute('select bytes,digest from source').fetchone(); check('T10',H(b)==h,True)
    # Counterexample: batch idempotency alone silently ignores changed payload.
    check('N01',apply('B1',[('C3','P01')]),'conflict')
print(json.dumps({'python':sys.version.split()[0],'sqlite':sqlite3.sqlite_version,'fitz':fitz.VersionBind,'cases':R},ensure_ascii=False,indent=2))
