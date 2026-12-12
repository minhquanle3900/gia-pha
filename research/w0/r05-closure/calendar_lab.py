import swisseph as s
from datetime import date,timedelta
from bisect import bisect_right
from math import floor
from functools import lru_cache
F=s.FLG_MOSEPH
@lru_cache(None)
def lon(t,p): return s.calc_ut(t,p,F)[0][0]
def angle(t,p,q=None,target=0): return (lon(t,p)-(lon(t,q) if q is not None else target)+180)%360-180
def roots(a,b,p,q=None,target=0):
    out=[]; x=a; v=angle(x,p,q,target)
    while x<b:
        y=min(x+1,b); w=angle(y,p,q,target)
        if v<=0<w and w-v<180:
            l,r=x,y
            for _ in range(35):
                m=(l+r)/2
                if angle(m,p,q,target)<0: l=m
                else: r=m
            out.append((l+r)/2)
        x,v=y,w
    return out
def jd(y,m,d): return s.julday(y,m,d,0)
def civil(t,z=7): return floor(t+.5+z/24)
def day(n): return date(*s.revjul(n-.5)[:3])
@lru_cache(None)
def span(y,z=7):
    a,b=jd(y,11,1),jd(y+2,2,1)
    moons=roots(a,b,s.MOON,s.SUN); starts=[civil(t,z) for t in moons]
    sols=[roots(jd(k,12,15),jd(k,12,28),s.SUN,target=270)[0] for k in (y,y+1)]
    i,j=[bisect_right(starts,civil(t,z))-1 for t in sols]
    assert j-i in (12,13)
    seg=starts[i:j+1]; sectors=[int(lon(n-.5-z/24,s.SUN)//30) for n in seg]
    leap=next((k for k in range(1,len(seg)-1) if sectors[k]==sectors[k+1]),None) if j-i==13 else None
    assert j-i==12 or leap is not None
    m=11; ly=y; result=[]
    for k,(u,v) in enumerate(zip(seg,seg[1:])):
        if k and k!=leap:
            m=m%12+1
            if m==1: ly+=1
        assert v-u in (29,30)
        result.append((ly,m,k==leap,day(u),v-u))
    return result
@lru_cache(None)
def months(y,z=7):
    if type(y) is not int or not 2007<=y<=2026: raise ValueError('unsupported year')
    return [r for k in (y-1,y) for r in span(k,z) if r[0]==y]
def convert(y,m,d,leap,z=7):
    if type(m) is not int or type(d) is not int or type(leap) is not bool: raise ValueError('invalid types')
    hits=[r for r in months(y,z) if r[1:3]==(m,leap)]
    if len(hits)!=1 or not 1<=d<=hits[0][4]: raise ValueError('invalid lunar date')
    return hits[0][3]+timedelta(days=d-1)
def inverse(y,dt,z=7):
    hits=[r for r in months(y,z) if r[3]<=dt<r[3]+timedelta(days=r[4])]
    if len(hits)!=1: raise ValueError('outside lunar year')
    r=hits[0]; return (r[0],r[1],(dt-r[3]).days+1,r[2])
if __name__=='__main__':
    print('Swiss Ephemeris',s.version)
    for y in (2007,2025,2026): print(y,[(m,l,str(st),n) for _,m,l,st,n in months(y)])
    print('new moon',s.revjul(roots(jd(2007,2,15),jd(2007,2,20),s.MOON,s.SUN)[0]))
    print('UTC+8 tet',convert(2007,1,1,False,8))
    n=0
    for y in range(2007,2027):
        for _,m,l,st,k in months(y):
            for d in range(1,k+1):
                assert inverse(y,convert(y,m,d,l))==(y,m,d,l); n+=1
    print('roundtrips',n)
    bad=[(2025,6,30,True),(2026,6,1,True),(2025,0,1,False),(2025,6,0,False),(2025,6,1,None),(2025,6,1.2,False),(1900,1,1,False),(2025,13,1,False),(2025,6,True,False)]
    for args in bad:
        try: convert(*args)
        except ValueError: continue
        raise AssertionError(args)
    print('invalid rejected',len(bad))
