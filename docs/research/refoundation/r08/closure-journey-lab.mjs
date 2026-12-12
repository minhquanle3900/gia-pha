// R08 W0 isolated synthetic journey projection; NOT a production authorization implementation.
function project(s,q,mutation="none"){
 const known=["steward","reviewer","reader"].includes(q.role);
 const scope=s.audience.includes(q.actor);
 const review=["pending","disputed","accepted"].includes(s.review);
 const consent=s.consent==="granted";
 const read=known&&scope&&consent&&review;
 const access=mutation==="ignoreScope"?known&&consent&&review:mutation==="ignoreConsent"?known&&scope&&review:mutation==="unknownRole"?scope&&consent&&review:read;
 const fresh=q.version===s.version;
 const live=mutation==="stalePreview"?true:fresh;
 if(!access)return "hidden";
 if(q.action==="review")return ["steward","reviewer"].includes(q.role)?"review:"+s.review:"denied";
 if(q.action==="read")return s.review==="accepted"?"accepted":"qualified:"+s.review;
 if(q.action==="share"||q.action==="export"||q.action==="notify"){
   if(!live||q.preview!==true||!s.audience.includes(q.recipient))return "denied";
   if(s.review!=="accepted"&&(q.action==="notify"||q.asFact===true)&&mutation!=="promoteDispute")return "denied";
   return "eligible:"+s.review;
 }
 return "denied";
}
const base={"review":"disputed","consent":"granted","audience":["a","b"],"version":2};
const query={"actor":"a","role":"reviewer","action":"read","recipient":"b","version":2,"preview":true,"asFact":false};
const cases=[
  [
    "P01",
    {},
    {},
    "qualified:disputed"
  ],
  [
    "P02",
    {},
    {
      "action": "review"
    },
    "review:disputed"
  ],
  [
    "P03",
    {},
    {
      "actor": "c",
      "action": "review"
    },
    "hidden"
  ],
  [
    "P04",
    {
      "consent": "revoked"
    },
    {
      "action": "review"
    },
    "hidden"
  ],
  [
    "P05",
    {},
    {
      "action": "review",
      "role": "reader"
    },
    "denied"
  ],
  [
    "P06",
    {},
    {
      "role": "unknown"
    },
    "hidden"
  ],
  [
    "P07",
    {},
    {
      "action": "share",
      "asFact": true
    },
    "denied"
  ],
  [
    "P08",
    {},
    {
      "action": "share"
    },
    "eligible:disputed"
  ],
  [
    "P09",
    {},
    {
      "action": "share",
      "recipient": "c"
    },
    "denied"
  ],
  [
    "P10",
    {},
    {
      "action": "share",
      "preview": false
    },
    "denied"
  ],
  [
    "P11",
    {
      "review": "accepted"
    },
    {
      "action": "share",
      "version": 1
    },
    "denied"
  ],
  [
    "P12",
    {
      "review": "accepted",
      "consent": "revoked"
    },
    {
      "action": "notify"
    },
    "hidden"
  ],
  [
    "P13",
    {},
    {
      "action": "notify"
    },
    "denied"
  ],
  [
    "P14",
    {
      "review": "accepted"
    },
    {
      "action": "notify"
    },
    "eligible:accepted"
  ],
  [
    "P15",
    {},
    {
      "action": "export",
      "recipient": "c"
    },
    "denied"
  ],
  [
    "P16",
    {
      "review": "accepted",
      "audience": [
        "a"
      ],
      "version": 3
    },
    {
      "action": "export",
      "version": 2
    },
    "denied"
  ],
  [
    "P17",
    {
      "review": "pending"
    },
    {
      "action": "read"
    },
    "qualified:pending"
  ],
  [
    "P18",
    {
      "review": "invalid"
    },
    {
      "action": "read"
    },
    "hidden"
  ],
  [
    "P19",
    {
      "consent": "unknown"
    },
    {
      "action": "read"
    },
    "hidden"
  ],
  [
    "P20",
    {
      "review": "accepted"
    },
    {
      "action": "export"
    },
    "eligible:accepted"
  ],
  [
    "P21",
    {
      "review": "accepted"
    },
    {
      "action": "export",
      "version": 1
    },
    "denied"
  ],
  [
    "P22",
    {},
    {
      "action": "unknown"
    },
    "denied"
  ]
];
function run(){
 const mutants=["ignoreScope","ignoreConsent","unknownRole","stalePreview","promoteDispute"];
 const outcomes=cases.map(([id,delta,q,expected])=>({id,expected,actual:project({...base,...delta},{...query,...q})}));
 return {outcomes,matched:outcomes.filter(x=>x.actual===x.expected).length,total:cases.length,mutants:Object.fromEntries(mutants.map(m=>[m,cases.filter(([id,d,q,e])=>project({...base,...d},{...query,...q},m)!==e).map(c=>c[0])]))};
}
const result=run(); console.log(JSON.stringify(result,null,2)); if(result.matched!==result.total) throw Error("oracle mismatch");
// Observed on 2026-12-12 in isolated JS:
// {"outcomes":[{"id":"P01","expected":"qualified:disputed","actual":"qualified:disputed"},{"id":"P02","expected":"review:disputed","actual":"review:disputed"},{"id":"P03","expected":"hidden","actual":"hidden"},{"id":"P04","expected":"hidden","actual":"hidden"},{"id":"P05","expected":"denied","actual":"denied"},{"id":"P06","expected":"hidden","actual":"hidden"},{"id":"P07","expected":"denied","actual":"denied"},{"id":"P08","expected":"eligible:disputed","actual":"eligible:disputed"},{"id":"P09","expected":"denied","actual":"denied"},{"id":"P10","expected":"denied","actual":"denied"},{"id":"P11","expected":"denied","actual":"denied"},{"id":"P12","expected":"hidden","actual":"hidden"},{"id":"P13","expected":"denied","actual":"denied"},{"id":"P14","expected":"eligible:accepted","actual":"eligible:accepted"},{"id":"P15","expected":"denied","actual":"denied"},{"id":"P16","expected":"denied","actual":"denied"},{"id":"P17","expected":"qualified:pending","actual":"qualified:pending"},{"id":"P18","expected":"hidden","actual":"hidden"},{"id":"P19","expected":"hidden","actual":"hidden"},{"id":"P20","expected":"eligible:accepted","actual":"eligible:accepted"},{"id":"P21","expected":"denied","actual":"denied"},{"id":"P22","expected":"denied","actual":"denied"}],"matched":22,"total":22,"mutants":{"ignoreScope":["P03"],"ignoreConsent":["P04","P12","P19"],"unknownRole":["P06"],"stalePreview":["P11","P21"],"promoteDispute":["P07","P13"]}}
