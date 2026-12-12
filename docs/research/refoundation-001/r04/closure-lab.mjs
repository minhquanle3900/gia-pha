// Synthetic R04 closure research only. Run: node closure-lab.mjs
function lab(){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const people=["A","B","C","D","E","F","H","X"].map(id=>({id}));
 const claim=(id,p,c,type="bio",review="accepted",scope="family",consent="granted")=>({id,p,c,type,review,scope,consent,source:"S-"+id,raw:"synthetic-"+id});
 const g={people,claims:[claim("1","A","B"),claim("2","A","C"),claim("3","B","D"),claim("4","C","D"),claim("5","D","E"),claim("6","H","B","bio","accepted","private"),claim("7","X","D","bio","challenged","private"),claim("8","F","D","unknown","unknown"),claim("9","F","D","adoptive"),claim("10","H","E","bio","accepted","family","revoked")],unions:[{id:"U1",partners:["A","F"],start:1900,end:1910},{id:"U2",partners:["A","F"],start:1920,end:1930},{id:"U3",partners:["B","C"],start:null,end:null}],redirects:{},revision:0,audit:[]};
 const roles=new Set(["viewer","reviewer"]);
 const can=(e,u)=>roles.has(u.role)&&e.consent==="granted"&&(e.scope==="family"||(e.scope==="private"&&u.private===true))&&(e.review==="accepted"||u.role==="reviewer");
 const view=(g,u)=>g.claims.filter(e=>can(e,u));
 const validate=g=>{
   const ids=new Set(g.people.map(p=>p.id)), errors=[], warnings=[];
   if(ids.size!==g.people.length)errors.push("duplicate-person");
   if(new Set(g.claims.map(e=>e.id)).size!==g.claims.length)errors.push("duplicate-claim");
   if(new Set(g.unions.map(e=>e.id)).size!==g.unions.length)errors.push("duplicate-union");
   for(const e of g.claims){
     if(!["bio","adoptive","step","unknown"].includes(e.type)||!["accepted","challenged","unknown","disproven"].includes(e.review)||!["family","private"].includes(e.scope)||!["granted","revoked","unknown"].includes(e.consent))errors.push("enum");
     if(!ids.has(e.p)||!ids.has(e.c)||!e.source||!e.raw)errors.push("reference-or-provenance");
     if(e.p===e.c&&e.review==="accepted")errors.push("self");
   }
   for(const u of g.unions){if(new Set(u.partners).size!==u.partners.length||u.partners.some(p=>!ids.has(p))||!u.partners.length||u.partners.length>2)errors.push("union");if(u.start!==null&&u.end!==null&&u.end<u.start)errors.push("union-date");}
   const b=g.claims.filter(e=>e.type==="bio"&&e.review==="accepted"), adj=new Map();
   for(const e of b){if(!adj.has(e.p))adj.set(e.p,new Set());adj.get(e.p).add(e.c);}
   const indeg=new Map([...ids].map(x=>[x,0]));for(const cs of adj.values())for(const c of cs)if(indeg.has(c))indeg.set(c,indeg.get(c)+1);
   const queue=[...indeg].filter(([_,n])=>n===0).map(([id])=>id);let visited=0;for(let i=0;i<queue.length;i++){visited++;for(const c of adj.get(queue[i])||[]){indeg.set(c,indeg.get(c)-1);if(indeg.get(c)===0)queue.push(c);}}
   if(visited!==ids.size)errors.push("cycle");
   const parents=new Map();for(const e of b){if(!parents.has(e.c))parents.set(e.c,new Set());parents.get(e.c).add(e.p);}for(const [c,ps] of parents)if(ps.size>2)warnings.push("parent-review:"+c);
   return {errors:[...new Set(errors)].sort(),warnings:warnings.sort()};
 };
 function paths(g,u,from,to,limit=10,budget=10000,mutant=false){
   if(!roles.has(u.role))return {paths:[],truncated:false};
   const edges=(mutant?g.claims:view(g,u)).filter(e=>e.review==="accepted"&&e.type==="bio");
   const adj=new Map();for(const e of edges){if(!adj.has(e.p))adj.set(e.p,new Set());adj.get(e.p).add(e.c);}
   const out=[],stack=[[from]];let steps=0;
   while(stack.length){if(steps++>=budget)return {paths:out,truncated:true};const p=stack.pop(),last=p.at(-1);if(last===to){if(out.length===limit)return {paths:out,truncated:true};out.push(p.join(">"));continue;}for(const c of [...(adj.get(last)||[])].sort().reverse())if(!p.includes(c))stack.push([...p,c]);}
   return {paths:out,truncated:false};
 }
 function unionAt(g,a,b,year){return g.unions.filter(u=>u.partners.includes(a)&&u.partners.includes(b)).map(u=>({id:u.id,state:u.start===null||year===null?"unknown":year<u.start?"future":u.end===null?"unknown":year>=u.end?"former":"active"}));}
 function merge(g,source,target,rev,fail=false){
   if(g.revision!==rev||source===target||!g.people.some(p=>p.id===source)||!g.people.some(p=>p.id===target))return {ok:false,state:g};
   const n=clone(g);n.people=n.people.filter(p=>p.id!==source);n.redirects[source]=target;for(const [k,v] of Object.entries(n.redirects))if(v===source)n.redirects[k]=target;
   for(const e of n.claims){if(e.p===source)e.p=target;if(e.c===source)e.c=target;}
   for(const u of n.unions)u.partners=u.partners.map(p=>p===source?target:p);
   if(fail||validate(n).errors.length)return {ok:false,state:g};
   n.revision++;n.audit.push({action:"merge",source,target,revision:n.revision});
   return {ok:true,state:n,undo:{before:clone(g),revision:n.revision}};
 }
 function reverse(g,token){if(!token||g.revision!==token.revision)return {ok:false,state:g};const n=clone(token.before);n.revision=g.revision+1;n.audit=[...g.audit,{action:"reverse",revision:n.revision}];return {ok:true,state:n};}
 const viewer={role:"viewer"},reviewer={role:"reviewer",private:true};
 const results=[];function check(id,expected,actual){results.push({id,expected,actual,pass:JSON.stringify(expected)===JSON.stringify(actual)});}
 const add=e=>({...g,claims:[...g.claims,e]});
 check("multi-path",["A>B>D","A>C>D"],paths(g,viewer,"A","D").paths);
 check("edge-order invariant",paths(g,viewer,"A","D"),paths({...g,claims:[...g.claims].reverse()},viewer,"A","D"));
 check("bounded paths",{paths:["A>B>D"],truncated:true},paths(g,viewer,"A","D",1));
 check("budget exhaustion explicit",true,paths(g,viewer,"A","D",10,1).truncated);
 check("former not active",[{id:"U1",state:"former"},{id:"U2",state:"active"}],unionAt(g,"A","F",1925));
 check("unknown episode",[{id:"U3",state:"unknown"}],unionAt(g,"B","C",1925));
 check("unknown observation year",[{id:"U1",state:"unknown"},{id:"U2",state:"unknown"}],unionAt(g,"A","F",null));
 check("distinct episodes",2,unionAt(g,"A","F",1925).length);
 check("unknown and adoptive not blood",[],paths(g,reviewer,"F","D").paths);
 check("challenged claim not blood",[],paths(g,reviewer,"X","D").paths);
 check("review plus private can coexist",["challenged","private"],view(g,reviewer).filter(e=>e.id==="7").flatMap(e=>[e.review,e.scope]));
 check("review plus private hidden for viewer",false,view(g,viewer).some(e=>e.id==="7"));
 check("hidden intermediary no path",[],paths(g,viewer,"H","D").paths);
 check("authorized private path",["H>B>D"],paths(g,reviewer,"H","D").paths);
 check("revoked consent no direct path",false,view(g,reviewer).some(e=>e.id==="10"));
 check("unknown consent deny",false,can(claim("z","A","D","bio","accepted","family","unknown"),reviewer));
 check("unknown role deny",0,view(g,{role:"typo",private:true}).length);
 check("noninterference hidden topology",paths(g,viewer,"H","D"),paths({...g,claims:g.claims.filter(e=>e.scope!=="private")},viewer,"H","D"));
 check("negative control traverse-before-filter detected",true,paths(g,viewer,"H","D",10,10000,true).paths.length>0);
 check("malformed enum",["enum"],validate(add(claim("z","F","A","TYPO"))).errors);
 check("third parent warning",true,validate(add(claim("z","F","D"))).warnings.includes("parent-review:D"));
 check("accepted cycle rejected",true,validate(add(claim("z","D","A"))).errors.includes("cycle"));
 check("challenged cycle retained",[],validate(add(claim("z","D","A","bio","challenged"))).errors);
 check("missing provenance rejected",true,validate(add({...claim("z","F","A"),source:""})).errors.includes("reference-or-provenance"));
 const m=merge(g,"X","F",0);
 check("merge accepted",true,m.ok);
 check("merge raw and source retained",g.claims.map(e=>[e.id,e.raw,e.source]),m.state.claims.map(e=>[e.id,e.raw,e.source]));
 check("redirect", "F",m.state.redirects.X);
 check("merge no visibility elevation",false,view(m.state,viewer).some(e=>e.id==="7"));
 check("injected failure unchanged",g,merge(g,"X","F",0,true).state);
 check("merge invalid cycle unchanged",g,merge(g,"B","D",0).state);
 check("stale writer denied",false,merge(m.state,"H","F",0).ok);
 const undo=reverse(m.state,m.undo);
 check("reverse graph restores original",[g.people,g.claims,g.unions,g.redirects],[undo.state.people,undo.state.claims,undo.state.unions,undo.state.redirects]);
 check("reverse preserves audit",["merge","reverse"],undo.state.audit.map(e=>e.action));
 check("stale reversal denied",false,reverse({...m.state,revision:2},m.undo).ok);
 check("repeated undo denied",false,reverse(undo.state,m.undo).ok);
 const n=100000, large={people:Array.from({length:n},(_,i)=>({id:"P"+i})),claims:Array.from({length:n-1},(_,i)=>claim("L"+i,"P"+i,"P"+(i+1))),unions:[]};
 const l=validate(large);check("100k linear graph validation",[],l.errors);
 check("100k graph bounded query",true,paths(large,viewer,"P0","P99999",2,100).truncated);
 return results;
}
const results=lab();console.log(JSON.stringify(results,null,2));if(results.some(r=>!r.pass))process.exitCode=1;
