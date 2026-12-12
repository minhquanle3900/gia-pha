import sqlite3, json
c=sqlite3.connect(':memory:')
c.execute('PRAGMA foreign_keys=ON')
c.executescript('''CREATE TABLE person(id TEXT PRIMARY KEY); CREATE TABLE claim(id TEXT PRIMARY KEY,p TEXT REFERENCES person(id),raw TEXT NOT NULL,source TEXT NOT NULL); CREATE TABLE state(rev INTEGER); CREATE TABLE audit(action TEXT); INSERT INTO person VALUES ('A'),('B'); INSERT INTO claim VALUES ('C','B','literal','S'); INSERT INTO state VALUES (0);''')
def snapshot():
    return [c.execute('SELECT * FROM '+t+' ORDER BY 1').fetchall() for t in ('person','claim','state','audit')]
def change(expected,undo=False,fail=False):
    try:
        with c:
            if c.execute('UPDATE state SET rev=rev+1 WHERE rev=?',(expected,)).rowcount!=1: raise ValueError('stale')
            if undo:
                c.execute("INSERT INTO person VALUES ('B')")
                c.execute("UPDATE claim SET p='B' WHERE id='C'")
            else:
                c.execute("UPDATE claim SET p='A' WHERE p='B'")
                c.execute("DELETE FROM person WHERE id='B'")
            if fail: raise ValueError('injected')
            c.execute('INSERT INTO audit VALUES (?)',('reverse' if undo else 'merge',))
        return True
    except (ValueError,sqlite3.IntegrityError): return False
base=snapshot(); results=[]
def check(id,expected,actual): results.append(dict(id=id,expected=expected,actual=actual,passed=expected==actual))
check('failure rolls back',False,change(0,fail=True));check('unchanged',base,snapshot());check('merge',True,change(0));check('raw source retained',[('C','A','literal','S')],snapshot()[1]);check('stale rejected',False,change(0));check('reverse',True,change(1,undo=True));check('original rows restored',base[:2],snapshot()[:2]);check('audit retained',[('merge',),('reverse',)],snapshot()[3]);check('stale undo rejected',False,change(1,undo=True));
print(json.dumps(dict(sqlite=sqlite3.sqlite_version,results=results),indent=2));assert all(r['passed'] for r in results)
