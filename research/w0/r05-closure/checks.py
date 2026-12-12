from calendar_lab import *
import json, os, time
# Published month starts + lengths; separate from astronomy calculation.
expected={2025:'01-29:30 02-28:29 03-29:30 04-28:29 05-27:29 06-25:30 07-25:29 08-23:30 09-22:29 10-21:30 11-20:30 12-20:30 2026-01-19:29',2026:'02-17:30 03-19:29 04-17:30 05-17:29 06-15:29 07-14:30 08-13:29 09-11:29 10-10:30 11-09:30 12-09:30 2027-01-08:29'}
rows=[]
for y,raw in expected.items():
    keys=[(m,False) for m in range(1,13)]
    if y==2025: keys.insert(6,(6,True))
    exp=[]
    for (m,l),token in zip(keys,raw.split(),strict=True):
        st,k=token.split(':'); st=date.fromisoformat(st if len(st)==10 else f'{y}-{st}')
        exp.append((y,m,l,st,int(k)))
    actual=months(y); assert actual==exp
    rows+=actual
anchors=[(2007,1,1,False,'2007-02-17'),(2026,5,5,False,'2026-06-19'),(2026,8,15,False,'2026-09-25')]
for y,m,d,l,e in anchors: assert str(convert(y,m,d,l))==e
old=[(2007,1,1,False,'2007-02-17'),(2025,1,1,False,'2025-01-29'),(2026,1,1,False,'2026-02-17'),(2025,6,1,False,'2025-06-25'),(2025,6,1,True,'2025-07-25'),(2025,7,1,False,'2025-08-23'),(2025,12,1,False,'2026-01-19'),(2025,6,30,False,'2025-07-24'),(2025,6,29,True,'2025-08-22'),(2025,11,1,False,'2025-12-20')]
for y,m,d,l,e in old: assert str(convert(y,m,d,l))==e
for tz in ('UTC','Asia/Ho_Chi_Minh','America/Los_Angeles'):
    os.environ['TZ']=tz; time.tzset(); assert str(convert(2025,12,1,False))=='2026-01-19'
# Tiny policy adapter: scope first; no delivery side effects.
def occurrences(y,m,d,policy,short,confirmed,role,consent,revoked):
    if role not in ('owner','member') or consent is not True or revoked is not False: return 'DENIED',[]
    if confirmed is not True or policy not in ('regular','leap','both') or short not in (None,'last','skip'): return 'REVIEW',[]
    if type(m) is not int or type(d) is not int or not 1<=m<=12 or not 1<=d<=30: return 'INVALID',[]
    out=[]
    for _,mm,l,st,k in months(y):
        if mm!=m or (policy=='regular' and l) or (policy=='leap' and not l): continue
        if d>k:
            if short is None: return 'REVIEW',[]
            if short=='skip': continue
        out.append(str(st+timedelta(days=min(d,k)-1)))
    return 'OK',out
cases=[((2025,6,1,'both',None,True,'member',True,False),('OK',['2025-06-25','2025-07-25'])),((2026,6,1,'leap',None,True,'owner',True,False),('OK',[])),((2025,6,30,'leap',None,True,'member',True,False),('REVIEW',[])),((2025,6,30,'leap','last',True,'member',True,False),('OK',['2025-08-22'])),((2025,6,30,'leap','skip',True,'member',True,False),('OK',[])),((2025,6,1,None,None,True,'member',True,False),('REVIEW',[])),((2025,6,1,'regular',None,False,'member',True,False),('REVIEW',[])),((2025,6,1,'regular',None,True,'unknown',True,False),('DENIED',[])),((2025,6,1,'regular',None,True,'member',True,True),('DENIED',[])),((2025,6,1,'regular',None,True,'member',False,False),('DENIED',[])),((2025,13,1,'regular',None,True,'owner',True,False),('INVALID',[])),((2025,6,30,'both',None,True,'owner',True,False),('REVIEW',[]))]
for args,e in cases: assert occurrences(*args)==e
print(json.dumps({'month_rows':len(rows),'external_anchors':len(anchors),'prior_cases':len(old),'tz_probes':3,'policy_cases':len(cases)},indent=2))
