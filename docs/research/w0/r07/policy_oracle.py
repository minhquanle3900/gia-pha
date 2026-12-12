import json, hashlib, copy
# Synthetic policy oracle: scope and field consent independent of role.
people={'A':{'family':'F1','branch':'B1','living':True,'consent':{'name','story'},'name':'P-A','story':'S-A','address':'PRIVATE'},'B':{'family':'F1','branch':'B2','living':True,'consent':{'name'},'name':'P-B','story':'PRIVATE'},'C':{'family':'F2','branch':'B1','living':True,'consent':{'name'},'name':'P-C'},'D':{'family':'F1','branch':'B1','living':True,'minor':True,'consent':{'name'},'name':'P-D'}}
grant={'family':'F1','branches':{'B1'},'active':True,'role':'editor'}
def allowed(g,p,field,action='read'):
    return bool(g['active'] and g['family']==p['family'] and p['branch'] in g['branches'] and not p.get('minor',False) and field in p['consent'] and (action in ('read','export') or (action=='propose' and g['role']=='editor')))
def export(g):
    return {k:{f:p[f] for f in ('name','story','address') if allowed(g,p,f,'export')} for k,p in people.items() if allowed(g,p,'name','export')}
def canonical(x):return json.dumps(x,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode()
def package(x):return {'v':1,'payload':copy.deepcopy(x),'digest':hashlib.sha256(canonical(x)).hexdigest()}
def restore(pkg,current):
    if pkg.get('v')!=1 or hashlib.sha256(canonical(pkg.get('payload'))).hexdigest()!=pkg.get('digest'):return current,False
    return copy.deepcopy(pkg['payload']),True
p=package(export(grant)); old={'sentinel':True}; corrupt=copy.deepcopy(p);corrupt['payload']['A']['name']='changed';future=copy.deepcopy(p);future['v']=2
cases=[('P01 scoped read',allowed(grant,people['A'],'name'),True),('P02 cross branch',allowed(grant,people['B'],'name'),False),('P03 cross family',allowed(grant,people['C'],'name'),False),('P04 private field',allowed(grant,people['A'],'address'),False),('P05 minor conservative default',allowed(grant,people['D'],'name'),False),('P06 revoked grant',allowed({**grant,'active':False},people['A'],'name'),False),('P07 editor propose',allowed(grant,people['A'],'story','propose'),True),('P08 direct publish denied',allowed(grant,people['A'],'story','publish'),False),('P09 viewer propose denied',allowed({**grant,'role':'viewer'},people['A'],'story','propose'),False),('P10 filtered export',export(grant),{'A':{'name':'P-A','story':'S-A'}}),('P11 round trip',restore(p,old),(p['payload'],True)),('P12 corrupted backup unchanged',restore(corrupt,old),(old,False)),('P13 unsupported version unchanged',restore(future,old),(old,False)),('P14 withdrawal affects future export',allowed(grant,{**people['A'],'consent':{'name'}},'story','export'),False)]
for name,actual,expected in cases:print(('PASS' if actual==expected else 'FAIL'),name)
print('TOTAL',sum(a==e for _,a,e in cases),'/',len(cases))
