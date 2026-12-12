// R04 W0 synthetic research only; no product imports, no real records.
// Run: node domain-lab.mjs
function oracle(g,q){
 const ids=new Set(g.people.map(x=>x.id)),u=new Map(g.unions.map(x=>[x.id,x]));
 if(ids.size!==g.people.length)return "duplicate-id";
 if(u.size!==g.unions.length)return "duplicate-union-id";
 for(const x of g.unions){if(x.partners.length<1||new Set(x.partners).size!==x.partners.length||x.partners.some(p=>!ids.has(p)))return "invalid-union";}
 for(const e of g.edges){if(!ids.has(e.p)||!ids.has(e.c))return "dangling";if(e.p===e.c)return "self";if(e.u&&(!u.has(e.u)||!u.get(e.u).partners.includes(e.p)))return "wrong-union";}
 const bio=g.edges.filter(e=>e.type==="bio"&&e.status==="accepted");
 const adj=new Map();for(const e of bio){if(!adj.has(e.p))adj.set(e.p,[]);adj.get(e.p).push(e.c);}
 function path(a,b,seen=new Set()){if(a===b)return true;if(seen.has(a))return false;seen.add(a);return (adj.get(a)||[]).some(c=>path(c,b,seen));}
 for(const e of bio)if(path(e.c,e.p))return "bio-cycle";
 if(q.kind==="parents")return [...new Set(bio.filter(e=>e.c===q.id).map(e=>e.p))].sort().join(",");
 if(q.kind==="claims")return g.edges.filter(e=>e.c===q.id).map(e=>`${e.p}:${e.type}:${e.status}`).sort().join(",");
 if(q.kind==="names"){const norm=s=>s.normalize("NFC").toLowerCase().trim();return g.people.filter(p=>p.names.some(n=>norm(n)===norm(q.name))).map(p=>p.id).sort().join(",");}
 if(q.kind==="ancestors"){return [...ids].filter(x=>x!==q.id&&path(x,q.id)).sort().join(",");}
 if(q.kind==="unions")return g.unions.filter(x=>x.partners.includes(q.id)).map(x=>x.id).sort().join(",");
 return "valid";
}
const cases = [
  [
    "F01 multi-union child D",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "parents",
      "id": "D"
    },
    "A,B"
  ],
  [
    "F02 multi-union child E",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "parents",
      "id": "E"
    },
    "A,C"
  ],
  [
    "F03 person has two unions",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "unions",
      "id": "A"
    },
    "U1,U2"
  ],
  [
    "F04 step not blood",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "D",
          "type": "step",
          "status": "accepted"
        }
      ]
    },
    {
      "kind": "parents",
      "id": "D"
    },
    "A,B"
  ],
  [
    "F05 adoptive not blood",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "F",
          "c": "D",
          "type": "adoptive",
          "status": "accepted"
        }
      ]
    },
    {
      "kind": "parents",
      "id": "D"
    },
    "A,B"
  ],
  [
    "F06 challenged parent not promoted",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "F",
          "c": "D",
          "type": "bio",
          "status": "challenged"
        }
      ]
    },
    {
      "kind": "parents",
      "id": "D"
    },
    "A,B"
  ],
  [
    "F07 disputed evidence retained",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "F",
          "c": "D",
          "type": "bio",
          "status": "challenged"
        },
        {
          "p": "C",
          "c": "D",
          "type": "unknown",
          "status": "unknown"
        }
      ]
    },
    {
      "kind": "claims",
      "id": "D"
    },
    "A:bio:accepted,B:bio:accepted,C:unknown:unknown,F:bio:challenged"
  ],
  [
    "F08 same name candidates not merge",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "Mẫu Á",
            "Tên húy mẫu"
          ]
        },
        {
          "id": "B",
          "names": [
            "Mẫu Á"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "names",
      "name": "Mẫu Á"
    },
    "A,B"
  ],
  [
    "F09 alias resolves candidate",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "Mẫu Á",
            "Tên húy mẫu"
          ]
        },
        {
          "id": "B",
          "names": [
            "Mẫu Á"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "names",
      "name": "Tên húy mẫu"
    },
    "A"
  ],
  [
    "F10 biological cycle",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "D",
          "c": "A",
          "type": "bio",
          "status": "accepted"
        }
      ]
    },
    {
      "kind": "valid"
    },
    "bio-cycle"
  ],
  [
    "F11 self relation",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "A",
          "c": "A",
          "type": "bio",
          "status": "accepted"
        }
      ]
    },
    {
      "kind": "valid"
    },
    "self"
  ],
  [
    "F12 missing endpoint",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "Z",
          "c": "D",
          "type": "bio",
          "status": "accepted"
        }
      ]
    },
    {
      "kind": "valid"
    },
    "dangling"
  ],
  [
    "F13 union partner mismatch",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        }
      ]
    },
    {
      "kind": "valid"
    },
    "wrong-union"
  ],
  [
    "F14 incomplete union",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        },
        {
          "id": "U3",
          "partners": [
            "F"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "unions",
      "id": "F"
    },
    "U3"
  ],
  [
    "F15 repeated ancestor legal DAG",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "D",
          "c": "F",
          "type": "bio",
          "status": "accepted"
        },
        {
          "p": "E",
          "c": "F",
          "type": "bio",
          "status": "accepted"
        }
      ]
    },
    {
      "kind": "ancestors",
      "id": "F"
    },
    "A,B,C,D,E"
  ],
  [
    "F16 unknown parent no invented identity",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "parents",
      "id": "F"
    },
    ""
  ],
  [
    "F17 disputed cycle remains claim",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "D",
          "c": "A",
          "type": "bio",
          "status": "challenged"
        }
      ]
    },
    {
      "kind": "valid"
    },
    "valid"
  ],
  [
    "F18 remarriage same pair distinct event candidate",
    {
      "people": [
        {
          "id": "A",
          "names": [
            "A"
          ]
        },
        {
          "id": "B",
          "names": [
            "B"
          ]
        },
        {
          "id": "C",
          "names": [
            "C"
          ]
        },
        {
          "id": "D",
          "names": [
            "D"
          ]
        },
        {
          "id": "E",
          "names": [
            "E"
          ]
        },
        {
          "id": "F",
          "names": [
            "F"
          ]
        }
      ],
      "unions": [
        {
          "id": "U1",
          "partners": [
            "A",
            "B"
          ]
        },
        {
          "id": "U2",
          "partners": [
            "A",
            "C"
          ]
        },
        {
          "id": "U3",
          "partners": [
            "B",
            "A"
          ]
        }
      ],
      "edges": [
        {
          "p": "A",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "B",
          "c": "D",
          "type": "bio",
          "status": "accepted",
          "u": "U1"
        },
        {
          "p": "A",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        },
        {
          "p": "C",
          "c": "E",
          "type": "bio",
          "status": "accepted",
          "u": "U2"
        }
      ]
    },
    {
      "kind": "unions",
      "id": "A"
    },
    "U1,U2,U3"
  ]
];
const results=cases.map(([id,g,q,expected])=>{const actual=oracle(g,q);return {id,expected,actual,pass:actual===expected};});
console.log(JSON.stringify(results,null,2));
if(results.some(r=>!r.pass)) throw Error("Research oracle mismatch");
