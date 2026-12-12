function policy(s,q,mutant=""){
 const valid=["pending","verified","disputed"].includes(s.review)&&["private","branch","family"].includes(s.visibility)&&["pending","granted","refused","withdrawn"].includes(s.consent)&&["pending","granted","refused","withdrawn"].includes(s.share)&&typeof s.audio==="boolean"&&typeof s.owner==="string"&&typeof s.branch==="string"&&typeof s.family==="string";
 const role=["steward","reviewer","reader"].includes(q.role);
 const action=["read","review","export","notify","captureText","captureAudio"].includes(q.action);
 const owner=q.id===s.owner, same=q.family===s.family;
 const scope=owner||(same&&(s.visibility==="family"||(s.visibility==="branch"&&q.branch===s.branch)));
 const recorded=s.consent==="granted";
 const audience=owner||s.share==="granted";
 if(!valid||!action||(!role&&mutant!=="unknownRole"))return false;
 if(q.action==="captureText"||q.action==="captureAudio")return owner&&q.role==="steward"&&recorded&&(q.action==="captureText"||s.audio);
 if(!recorded&&mutant!=="ignoreWithdrawal")return false;
 if(!(scope||mutant==="ignoreScope")||!(audience||mutant==="ignoreShare"))return false;
 if(q.action==="review")return ["steward","reviewer"].includes(q.role)&&["pending","disputed"].includes(s.review);
 if(q.action==="export")return q.export===true&&(s.review==="verified"||mutant==="ignoreReview");
 if(q.action==="notify")return s.review==="verified";
 return true;
}

const S={"review":"disputed","visibility":"branch","consent":"granted","share":"granted","audio":false,"owner":"A","branch":"B1","family":"F1"};

const Q={"id":"B","role":"reviewer","branch":"B1","family":"F1","action":"review","export":false};

const cases=[
  [
    "F15a",
    {},
    {},
    true
  ],
  [
    "F15b",
    {},
    {
      "branch": "B2"
    },
    false
  ],
  [
    "F15c",
    {},
    {
      "family": "F2"
    },
    false
  ],
  [
    "F15d",
    {},
    {
      "action": "read"
    },
    true
  ],
  [
    "F15e",
    {},
    {
      "action": "export",
      "export": true
    },
    false
  ],
  [
    "F15f",
    {},
    {
      "action": "notify"
    },
    false
  ],
  [
    "C07",
    {
      "consent": "withdrawn"
    },
    {},
    false
  ],
  [
    "C08",
    {
      "consent": "refused"
    },
    {
      "action": "read"
    },
    false
  ],
  [
    "C09",
    {
      "consent": "pending"
    },
    {
      "action": "review"
    },
    false
  ],
  [
    "C10",
    {
      "share": "withdrawn"
    },
    {
      "action": "read"
    },
    false
  ],
  [
    "C11",
    {
      "share": "pending"
    },
    {
      "action": "notify"
    },
    false
  ],
  [
    "C12",
    {
      "share": "refused"
    },
    {
      "id": "A",
      "action": "read"
    },
    true
  ],
  [
    "C13",
    {
      "visibility": "private"
    },
    {
      "action": "read"
    },
    false
  ],
  [
    "C14",
    {
      "visibility": "family"
    },
    {
      "branch": "B2",
      "action": "read"
    },
    true
  ],
  [
    "C15",
    {
      "visibility": "family"
    },
    {
      "family": "F2",
      "action": "read"
    },
    false
  ],
  [
    "C16",
    {
      "review": "verified"
    },
    {
      "action": "export",
      "export": true
    },
    true
  ],
  [
    "C17",
    {
      "review": "verified"
    },
    {
      "action": "export"
    },
    false
  ],
  [
    "C18",
    {
      "review": "verified"
    },
    {
      "action": "notify"
    },
    true
  ],
  [
    "C19",
    {
      "review": "verified",
      "share": "withdrawn"
    },
    {
      "action": "notify"
    },
    false
  ],
  [
    "C20",
    {},
    {
      "role": "unknown",
      "action": "read"
    },
    false
  ],
  [
    "C21",
    {
      "visibility": "typo"
    },
    {
      "action": "read"
    },
    false
  ],
  [
    "C22",
    {
      "consent": "typo"
    },
    {
      "action": "read"
    },
    false
  ],
  [
    "C23",
    {
      "review": "typo"
    },
    {
      "action": "read"
    },
    false
  ],
  [
    "C24",
    {},
    {
      "role": "reader"
    },
    false
  ],
  [
    "C25",
    {},
    {
      "id": "A",
      "role": "steward",
      "action": "captureText"
    },
    true
  ],
  [
    "C26",
    {},
    {
      "id": "A",
      "role": "steward",
      "action": "captureAudio"
    },
    false
  ],
  [
    "C27",
    {
      "audio": true
    },
    {
      "id": "A",
      "role": "steward",
      "action": "captureAudio"
    },
    true
  ],
  [
    "C28",
    {
      "consent": "refused",
      "audio": true
    },
    {
      "id": "A",
      "role": "steward",
      "action": "captureAudio"
    },
    false
  ],
  [
    "C29",
    {},
    {
      "action": "unknown"
    },
    false
  ],
  [
    "C30",
    {
      "review": "pending"
    },
    {
      "action": "review"
    },
    true
  ],
  [
    "C31",
    {
      "review": "verified"
    },
    {
      "action": "review"
    },
    false
  ],
  [
    "C32",
    {
      "share": "withdrawn",
      "review": "verified"
    },
    {
      "action": "export",
      "export": true
    },
    false
  ],
  [
    "C33",
    {
      "review": "verified",
      "consent": "withdrawn"
    },
    {
      "action": "notify"
    },
    false
  ],
  [
    "C34",
    {
      "review": "verified",
      "visibility": "private"
    },
    {
      "action": "export",
      "export": true
    },
    false
  ],
  [
    "C35",
    {
      "share": "pending"
    },
    {
      "id": "A",
      "role": "steward",
      "action": "captureText"
    },
    true
  ]
];

function execute(){
 const mutants=["ignoreScope","ignoreWithdrawal","ignoreShare","ignoreReview","unknownRole"];
 const rows=cases.map(([id,s,q,expected])=>({id,expected,actual:policy({...S,...s},{...Q,...q})}));
 const mutations=mutants.map(m=>({m,killed:cases.filter(([id,s,q,e])=>policy({...S,...s},{...Q,...q},m)!==e).map(c=>c[0])}));
 // state cross product: verify denied outsiders, revoked/unknown capture state, no export of disputes, no notification of disputes, no export without capability.
 let checks=0;const failures=[];
 for(const review of ["pending","verified","disputed"])for(const visibility of ["private","branch","family"])for(const consent of ["pending","granted","refused","withdrawn"])for(const share of ["pending","granted","refused","withdrawn"]){
 const s={...S,review,visibility,consent,share};const probes=[
 [{...Q,family:"OUT",action:"read"},false],
 [{...Q,role:"unknown",action:"read"},false],
 [{...Q,action:"export",export:false},false],
 [{...Q,action:"export",export:true},review==="verified"&&visibility!=="private"&&consent==="granted"&&share==="granted"],
 [{...Q,action:"notify"},review==="verified"&&visibility!=="private"&&consent==="granted"&&share==="granted"],
 [{...Q,action:"review"},review!=="verified"&&visibility!=="private"&&consent==="granted"&&share==="granted"],
 [{...Q,id:"A",role:"steward",action:"captureText"},consent==="granted"]
 ];for(const [q,e] of probes){checks++;const a=policy(s,q);if(a!==e)failures.push({s,q,e,a});}
 }
 return {explicit:{total:rows.length,passed:rows.filter(x=>x.actual===x.expected).length,rows},mutations,crossProduct:{states:144,checks,failures}};
}

const result=execute(); console.log(JSON.stringify(result,null,2)); if(result.explicit.passed!==result.explicit.total||result.crossProduct.failures.length||result.mutations.some(m=>!m.killed.length)) process.exitCode=1;