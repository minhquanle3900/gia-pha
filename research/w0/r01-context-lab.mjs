// R01-L02 isolated synthetic experiment. Node >=18: node r01-context-lab.mjs
function resolve(x,mut="none"){
 const out=(state,label=null)=>({state,label});
 if(mut!=="ignoreAuth" && (x.allowed!==true || x.consent!==true))return out("UNAVAILABLE");
 const visible=x.paths.filter(p=>mut==="includeHidden" || p.visible===true);
 if(!visible.length)return out("UNAVAILABLE");
 if(visible.some(p=>p.status!=="accepted"))return out("ASK");
 const relations=[...new Set(visible.map(p=>p.kind))].sort();
 if(relations.length>1 && mut!=="firstPath")return out("ASK");
 const rel=mut==="firstPath"?visible[0].kind:relations[0];
 if(rel==="social")return out("SOCIAL_ONLY");
 const entries=x.rules.filter(r=>r.kind===rel && (mut==="ignoreScope" || (r.family===x.family && (r.viewer===null || r.viewer===x.viewer))) && r.confirmed===true);
 const personal=entries.filter(r=>r.viewer===x.viewer);
 const best=mut==="familyFirst"?entries.filter(r=>r.viewer===null):personal.length?personal:entries.filter(r=>r.viewer===null);
 const terms=[...new Set(best.map(r=>r.label))];
 if(terms.length===1)return out("SUGGEST",terms[0]);
 if(terms.length>1)return out("ASK");
 if(mut==="regionDefault" && x.region==="north")return out("SUGGEST","bác");
 return out("ASK");
}
function run(cases){
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results=cases.map(c=>({id:c.id,expected:c.expected,actual:resolve(c.input),pass:eq(c.expected,resolve(c.input))}));
const mutations=["ignoreAuth","includeHidden","firstPath","ignoreScope","familyFirst","regionDefault"].map(m=>({mutation:m,detected:cases.filter(c=>!eq(c.expected,resolve(c.input,m))).map(c=>c.id)}));
return {results,mutations,passed:results.filter(r=>r.pass).length,total:results.length,killed:mutations.filter(m=>m.detected.length).length,mutationTotal:mutations.length};
}
const cases = [
  {
    "id": "C01",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "cậu"
    }
  },
  {
    "id": "C02",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        },
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F1",
          "viewer": "V1",
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "bác"
    }
  },
  {
    "id": "C03",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V2",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        },
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F1",
          "viewer": "V1",
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "cậu"
    }
  },
  {
    "id": "C04",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F2",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C05",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": []
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C06",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F1",
          "viewer": null,
          "confirmed": false
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C07",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        },
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C08",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        },
        {
          "kind": "paternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C09",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "paternal_uncle",
          "status": "accepted",
          "visible": true
        },
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C10",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        },
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "cậu"
    }
  },
  {
    "id": "C11",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "contested",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C12",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "unknown",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C13",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        },
        {
          "kind": "paternal_uncle",
          "status": "contested",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  },
  {
    "id": "C14",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "social",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SOCIAL_ONLY",
      "label": null
    }
  },
  {
    "id": "C15",
    "input": {
      "allowed": false,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "UNAVAILABLE",
      "label": null
    }
  },
  {
    "id": "C16",
    "input": {
      "allowed": true,
      "consent": false,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "UNAVAILABLE",
      "label": null
    }
  },
  {
    "id": "C17",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": false
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "UNAVAILABLE",
      "label": null
    }
  },
  {
    "id": "C18",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "UNAVAILABLE",
      "label": null
    }
  },
  {
    "id": "C19",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        },
        {
          "kind": "paternal_uncle",
          "status": "contested",
          "visible": false
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "cậu"
    }
  },
  {
    "id": "C20",
    "input": {
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "UNAVAILABLE",
      "label": null
    }
  },
  {
    "id": "C21",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F2",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F2",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "bác"
    }
  },
  {
    "id": "C22",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "adoptive_mother",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "adoptive_mother",
          "label": "mẹ",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "mẹ"
    }
  },
  {
    "id": "C23",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "former_affinal",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "former_affinal",
          "label": "dượng",
          "family": "F1",
          "viewer": null,
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "SUGGEST",
      "label": "dượng"
    }
  },
  {
    "id": "C24",
    "input": {
      "allowed": true,
      "consent": true,
      "family": "F1",
      "viewer": "V1",
      "region": "north",
      "paths": [
        {
          "kind": "maternal_uncle",
          "status": "accepted",
          "visible": true
        }
      ],
      "rules": [
        {
          "kind": "maternal_uncle",
          "label": "bác",
          "family": "F1",
          "viewer": "V1",
          "confirmed": true
        },
        {
          "kind": "maternal_uncle",
          "label": "cậu",
          "family": "F1",
          "viewer": "V1",
          "confirmed": true
        }
      ]
    },
    "expected": {
      "state": "ASK",
      "label": null
    }
  }
];
const result = run(cases);
console.log(JSON.stringify(result,null,2));
if(result.passed!==result.total || result.killed!==result.mutationTotal) process.exitCode=1;
