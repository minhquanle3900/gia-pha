// R03-E02 synthetic only. Node >=18; node R03-evidence-gate.mjs
function classify(x){
 if(!x || typeof x!=="object" || Array.isArray(x))return "BLOCK";
 if(x.sensitivity!=="synthetic" && x.sensitivity!=="public_minimized")return "BLOCK";
 if(x.rights!=="cleared" || x.consent!=="cleared")return "BLOCK";
 if(!["community","vendor","standard","runtime","secondary","legacy_doc","unknown"].includes(x.kind))return "BLOCK";
 if(typeof x.source!=="string" || !x.source.trim() || typeof x.group!=="string" || !x.group.trim())return "HOLD_METADATA";
 if(x.access!=="direct" && x.access!=="indexed")return "HOLD_SOURCE";
 if(x.kind==="runtime") {
  if(x.access!=="direct" || x.directExecution!==true || typeof x.version!=="string" || !x.version.trim() || typeof x.artifact!=="string" || !x.artifact.trim() || x.oracle!==true || x.scope!=="isolated" && x.scope!=="product")return "HOLD_RUNTIME";
  return x.scope==="isolated"?"SCOPED_ISOLATED":"SCOPED_PRODUCT";
 }
 if(x.kind==="community")return x.access==="indexed"?"INDEXED_SIGNAL":"SIGNAL_ONLY";
 if(x.kind==="vendor")return "CLAIM_ONLY";
 if(x.kind==="standard")return "REFERENCE_ONLY";
 if(x.kind==="secondary")return "SECONDARY_ONLY";
 if(x.kind==="legacy_doc")return "DOCUMENT_ONLY";
 return "UNKNOWN";
}
function countGroups(rows){return new Set(rows.filter(x=>["SIGNAL_ONLY","INDEXED_SIGNAL","SECONDARY_ONLY"].includes(classify(x))).map(x=>x.group)).size;}
const base={"kind":"community","sensitivity":"synthetic","rights":"cleared","consent":"cleared","source":"fixture:1","group":"thread:1","access":"direct"};
const cases=[
  [
    "C01",
    {},
    "SIGNAL_ONLY"
  ],
  [
    "C02",
    {"rights":null},
    "BLOCK"
  ],
  [
    "C03",
    {
      "consent": "unknown"
    },
    "BLOCK"
  ],
  [
    "C04",
    {
      "consent": true
    },
    "BLOCK"
  ],
  [
    "C05",
    {
      "sensitivity": "private"
    },
    "BLOCK"
  ],
  [
    "C06",
    {
      "kind": "typo"
    },
    "BLOCK"
  ],
  [
    "C07",
    {
      "kind": "vendor",
      "runtime": true
    },
    "CLAIM_ONLY"
  ],
  [
    "C08",
    {
      "kind": "community",
      "representative": true
    },
    "SIGNAL_ONLY"
  ],
  [
    "C09",
    {
      "access": "unavailable"
    },
    "HOLD_SOURCE"
  ],
  [
    "C10",
    {
      "access": "indexed"
    },
    "INDEXED_SIGNAL"
  ],
  [
    "C11",
    {
      "kind": "standard"
    },
    "REFERENCE_ONLY"
  ],
  [
    "C12",
    {
      "kind": "secondary"
    },
    "SECONDARY_ONLY"
  ],
  [
    "C13",
    {
      "kind": "legacy_doc"
    },
    "DOCUMENT_ONLY"
  ],
  [
    "C14",
    {
      "kind": "runtime",
      "directExecution": true,
      "version": "v-test",
      "artifact": "fixture-log",
      "oracle": true,
      "scope": "isolated"
    },
    "SCOPED_ISOLATED"
  ],
  [
    "C15",
    {
      "kind": "runtime",
      "directExecution": true,
      "version": "v-test",
      "artifact": "fixture-log",
      "oracle": true,
      "scope": "product"
    },
    "SCOPED_PRODUCT"
  ],
  [
    "C16",
    {
      "kind": "runtime",
      "directExecution": true,
      "version": "",
      "artifact": "fixture-log",
      "oracle": true,
      "scope": "isolated"
    },
    "HOLD_RUNTIME"
  ],
  [
    "C17",
    {
      "kind": "runtime",
      "directExecution": true,
      "version": "v-test",
      "artifact": "fixture-log",
      "oracle": "true",
      "scope": "isolated"
    },
    "HOLD_RUNTIME"
  ],
  [
    "C18",
    {
      "kind": "runtime",
      "directExecution": true,
      "version": "v-test",
      "artifact": "fixture-log",
      "oracle": true,
      "scope": "isolated",
      "access": "indexed"
    },
    "HOLD_RUNTIME"
  ],
  [
    "C19",
    {
      "kind": "runtime",
      "directExecution": true,
      "version": "v-test",
      "artifact": "fixture-log",
      "oracle": true,
      "scope": "isolated",
      "rights": "unknown"
    },
    "BLOCK"
  ],
  [
    "C20",
    {
      "group": " "
    },
    "HOLD_METADATA"
  ],
  [
    "C21",
    {
      "kind": "unknown"
    },
    "UNKNOWN"
  ],
  [
    "C22",
    {
      "source": ""
    },
    "HOLD_METADATA"
  ]
];
// JSON cannot preserve undefined; explicitly restore missing rights fixture.
cases.find(c=>c[0]==="C02")[1].rights=undefined;
const results=cases.map(([id,patch,expected])=>{const actual=classify({...base,...patch});return {id,expected,actual,pass:actual===expected}});
const groupRows=[{"kind":"community","sensitivity":"synthetic","rights":"cleared","consent":"cleared","source":"fixture:1","group":"thread:1","access":"direct"},{"kind":"community","sensitivity":"synthetic","rights":"cleared","consent":"cleared","source":"fixture:page2","group":"thread:1","access":"direct"},{"kind":"community","sensitivity":"synthetic","rights":"cleared","consent":"cleared","source":"fixture:repeated","group":"thread:1","access":"direct"},{"kind":"secondary","sensitivity":"synthetic","rights":"cleared","consent":"cleared","source":"fixture:1","group":"thread:2","access":"direct"},{"kind":"vendor","sensitivity":"synthetic","rights":"cleared","consent":"cleared","source":"fixture:1","group":"thread:3","access":"direct"}];
results.push({id:"C23",expected:2,actual:countGroups(groupRows),pass:countGroups(groupRows)===2});
console.log(JSON.stringify(results,null,2));
if(results.some(r=>!r.pass))process.exitCode=1;
