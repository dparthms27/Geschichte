const KEY="m4-terme-addsub";
const HELP=`<p><b>Gleichartige Terme</b> haben dieselbe Variable mit derselben Hochzahl. Nur sie darfst du zusammenfassen:<br>4x + 2y + x = 5x + 2y &nbsp;·&nbsp; 2b + b² + b² = 2b + 2b²</p>
<p><b>Nicht zusammenfassen:</b> 4d² − 2a² (andere Variable) &nbsp;·&nbsp; 4c³ − 2c² (andere Hochzahl)</p>
<p><b>Plus vor der Klammer:</b> Klammer weglassen, alles bleibt gleich: a + (b − c) = a + b − c</p>
<p><b>Minus vor der Klammer:</b> Klammer weglassen und <b>alle Vorzeichen in der Klammer umdrehen</b>: a − (b − c) = a − b + c</p>
<p><b>Probe/Einsetzen:</b> Zahl für die Variable einsetzen und ausrechnen. Punkt vor Strich!</p>
<p><b>Eingabe:</b> Hochzahlen mit den Tasten ² ³ oder als x^2. Beispiel: 5x + 2y − 3</p>`;
const GROUPS={zus:["Gleichartige Terme zusammenfassen","Nur gleiche Variable mit gleicher Hochzahl zusammenfassen: 3x + 2x = 5x, aber 3x + 2x² bleibt so. Das Vorzeichen gehört immer zum Term dahinter."],
 klam:["Klammern auflösen","Plus vor der Klammer: Klammer einfach weglassen. Minus vor der Klammer: Klammer weglassen und ALLE Vorzeichen in der Klammer umdrehen."],
 wert:["Einsetzen und Probe","Zuerst den Term vereinfachen, dann die Zahl einsetzen. Denk an Punkt vor Strich: 4x bedeutet 4 · x."],
 auf:["Terme aufstellen","Lies den Text genau: Was kommt mehrmals vor? Beim Umfang zählst du alle Seiten zusammen."]};
const PLAN=[["zus",2],["hoch",1],["plusK",2],["minusK",2],["mc",1],["wert",2],["umfang",1],["text",1]];
const VP=[["x","y"],["a","b"],["m","n"],["u","v"],["p","q"]];

function mono(c,v,e){const ac=Math.abs(c);return (v&&ac===1?"":String(ac))+(v?v+(e>1?"^"+e:""):"")}
function sp(list){return list.map((t,i)=>(t.c<0?"-":(i?"+":""))+mono(t.c,t.v,t.e||1)).join("")}
const neg=l=>l.map(t=>({...t,c:-t.c}));
const ord=s=>[...new Set((s.match(/[a-z]/g)||[]))];
/* Erklärung: gleichartige Terme sortieren */
function groupExpl(list,order){const keys=[];list.forEach(t=>{const k=(t.v||"")+"^"+(t.e||1);if(!keys.includes(k))keys.push(k)});
  keys.sort((a,b)=>{const va=a.split("^")[0],vb=b.split("^")[0];if(!va)return 1;if(!vb)return -1;return order.indexOf(va)-order.indexOf(vb)||(+b.split("^")[1])-(+a.split("^")[1])});
  return keys.map(k=>{const [v,e]=k.split("^");const it=list.filter(t=>(t.v||"")===v&&(t.e||1)==e);const s=it.reduce((x,t)=>x+t.c,0);const name=v?pretty(v+(e>1?"^"+e:""))+"-Terme":"Zahlen";
    return `${name}: ${pretty(sp(it))}${it.length>1?" = "+(s===0?"0":pretty(sp([{c:s,v,e:+e}]))):""}`}).join("<br>")}
function termTask(group,lead,q,plain,order,expl){const p=parsePoly(plain);
  return {group,lead,q:q+`<br><span class="mxs" style="font-family:Caladea,Cambria,Georgia,serif;font-size:1.5rem">${pretty(plain)}</span>`,html:"= {0}",fields:[{kind:"term",ans:p}],sol:polyStr(p,order),expl}}
function nz(list){const m={};list.forEach(t=>{const k=(t.v||"")+(t.e||1);m[k]=(m[k]||0)+t.c});return Object.values(m).every(x=>x!==0)}

const GEN={
zus(){const [v,w]=pick(VP);let L;do{const n=R(4,5);L=[];for(let i=0;i<n;i++)L.push({c:R(1,9)*(i&&Math.random()<.4?-1:1),v:i<2?[v,w][i]:pick([v,w,v,w,""]),e:1});L=[L[0],...shuffle(L.slice(1))];if(L[0].c<0)L[0].c*=-1}while(!nz(L));
  const plain=sp(L),o=[v,w];const p=parsePoly(plain);
  return termTask("zus","Zusammenfassen","Vereinfache den Term!",plain,o,`Ordne nach gleichartigen Termen (das Vorzeichen davor gehört dazu):<br>${groupExpl(L,o)}<br>→ <b>${polyStr(p,o)}</b>`)},
hoch(){const v=pick(["a","b","x","y","z","c"]);const ex=pick([[1,2],[2,3],[1,3]]);let L;do{const n=R(3,4);L=[];for(let i=0;i<n;i++)L.push({c:R(1,7)*(i&&Math.random()<.3?-1:1),v,e:i<2?ex[i]:pick(ex)});L=shuffle(L);if(L[0].c<0)L[0].c*=-1}while(!nz(L));
  const plain=sp(L),p=parsePoly(plain);
  return termTask("zus","Hochzahlen beachten","Vereinfache! Achte auf die Hochzahlen.",plain,[v],`Nur Terme mit <b>gleicher Hochzahl</b> zusammenfassen:<br>${groupExpl(L,[v])}<br>→ <b>${polyStr(p,[v])}</b>`)},
plusK(){const [v,w]=pick(VP);let out,inn;const f=R(1,3);
  if(f===1){out=[{c:R(2,12),v}];inn=[{c:R(1,9),v:""},{c:R(1,9)*pick([1,-1]),v}]}
  else if(f===2){out=[{c:R(2,9),v},{c:R(1,9),v:w}];inn=[{c:R(1,9),v},{c:-R(1,9),v:w}]}
  else{out=[{c:R(5,20),v:""}];inn=[{c:R(2,9),v},{c:-R(1,4),v:""}]}
  const plain=sp(out)+"+("+sp(inn)+")",o=[v,w],p=parsePoly(plain),all=out.concat(inn);
  return termTask("klam","Plus vor der Klammer","Löse die Klammer auf und vereinfache!",plain,o,`<b>Plus vor der Klammer</b> → Klammer weglassen, die Vorzeichen bleiben:<br>${pretty(sp(all))}<br>${groupExpl(all,o)}<br>→ <b>${polyStr(p,o)}</b>`)},
minusK(){const [v,w]=pick(VP);let out,inn,first=null;const f=R(1,4);
  if(f===1){out=[{c:R(2,15),v}];inn=[{c:R(1,15),v},{c:R(1,9)*pick([1,-1]),v:""}]}
  else if(f===2){out=[{c:R(5,20),v:""}];inn=[{c:R(1,9)*pick([1,-1]),v},{c:-R(1,9),v:""}]}
  else if(f===3){out=[{c:R(2,9),v},{c:R(2,9),v:w}];inn=[{c:R(1,9),v},{c:-R(1,9),v:w}]}
  else{first=[{c:R(1,9),v},{c:R(1,9),v:w},{c:R(1,9),v:""}];out=first;inn=[{c:R(1,9),v},{c:R(1,9)*pick([1,-1]),v:w},{c:-R(1,9),v:""}]}
  let plain=(first?"("+sp(first)+")":sp(out))+"-("+sp(inn)+")";const o=[v,w],p=parsePoly(plain),all=out.concat(neg(inn));
  if(p.size===0)return GEN.minusK();
  return termTask("klam","Minus vor der Klammer","Löse die Klammer auf und vereinfache!",plain,o,`<b>Minus vor der Klammer</b> → Klammer weglassen und <b>alle Vorzeichen in der Klammer umdrehen</b>:<br>${pretty(sp(all))}<br>${groupExpl(all,o)}<br>→ <b>${polyStr(p,o)}</b>`)},
mc(){const v=pick(["a","b","c","d","x","y"]);let w;do{w=pick(["a","b","c","d","x","y"])}while(w===v);const c1=R(3,9),c2=R(1,c1-1);const op=pick(["+","-"]);const kind=R(1,3);
  const t=(c,x,e)=>pretty(mono(c,x,e));const res=op==="+"?c1+c2:c1-c2;const e=R(2,4);let q,ans,opts,expl;
  if(kind===1||res===0){q=`${t(c1,v,e)} ${op==="+"?"+":"−"} ${t(c2,v,e)}`;ans=res===0?"0":pretty(mono(res,v,e)).replace(/^-/,"−");
    opts=[ans,pretty(mono(Math.abs(res)||c1+c2,v,2*e)),"nicht vereinfachbar",pretty(mono(c1*c2,v,e))];expl=`Gleiche Variable und gleiche Hochzahl → Zahlen davor rechnen, <b>die Hochzahl bleibt gleich</b>: ${c1} ${op==="+"?"+":"−"} ${c2} = ${res}.`}
  else if(kind===2){let e2;do{e2=R(1,4)}while(e2===e);q=`${t(c1,v,e)} ${op==="+"?"+":"−"} ${t(c2,v,e2)}`;ans="nicht vereinfachbar";
    opts=[ans,pretty(mono(Math.abs(res)||1,v,e)),pretty(mono(Math.abs(res)||1,v,e+e2)),pretty(mono(c1*c2,v,e*e2))];expl=`Die Hochzahlen sind verschieden (${e} und ${e2}). Das sind <b>keine gleichartigen Terme</b> – man kann sie nicht zusammenfassen.`}
  else{q=`${t(c1,v,e)} ${op==="+"?"+":"−"} ${t(c2,w,e)}`;ans="nicht vereinfachbar";
    opts=[ans,pretty(mono(Math.abs(res)||1,v,e)),pretty(mono(Math.abs(res)||1,v+w,e)),pretty(mono(c1+c2,v,2*e))];expl=`Verschiedene Variablen (${v} und ${w}) → <b>keine gleichartigen Terme</b>, man kann sie nicht zusammenfassen.`}
  opts=[...new Set(opts)];while(opts.length<4)opts.push(pretty(mono(R(10,20),v,R(1,5))));opts=[...new Set(opts)].slice(0,4);
  return {group:"zus",lead:"Geht das?",q:`Kann man diesen Term vereinfachen? Wähle das richtige Ergebnis.<br><span style="font-family:Caladea,Cambria,Georgia,serif;font-size:1.5rem">${q}</span>`,choice:{opts,ans},sol:ans,expl}},
wert(){const x=R(1,5);let out,inn,op;const f=R(1,3);
  if(f===1){out=[{c:R(2,9),v:"x"},{c:-R(2,12),v:""}];inn=[{c:R(1,9),v:""},{c:-R(1,5),v:"x"}];op="-"}
  else if(f===2){out=[{c:R(5,15),v:"x"}];inn=[{c:R(1,9),v:"x"},{c:R(1,9),v:""}];op="-"}
  else{out=[{c:R(2,8),v:"x"}];inn=[{c:R(1,9),v:""},{c:R(1,5),v:"x"}];op="+"}
  const plain=sp(out)+op+"("+sp(inn)+")";const p=parsePoly(plain);const val=peval(p,{x});
  const simp=polyStr(p,["x"]);const ins=polyPlain(p,["x"]).replace(/(\d)x/g,"$1*"+x).replace(/(^|[+-])x/g,"$1"+x);
  return {group:"wert",lead:"Einsetzen",q:`Berechne den Wert des Terms für <b>x = ${x}</b>!<br><span style="font-family:Caladea,Cambria,Georgia,serif;font-size:1.5rem">${pretty(plain)}</span>`,
   html:"Wert = {0}",fields:[{kind:"num",ans:val}],sol:String(val).replace("-","−"),
   expl:`Am einfachsten zuerst vereinfachen: ${pretty(plain)} = ${simp}<br>Dann x = ${x} einsetzen: ${pretty(ins)} = <b>${String(val).replace("-","−")}</b>`}},
umfang(){const [v,w]=pick(VP.slice(0,3));if(Math.random()<.65){const L=pick([[R(2,5),v,""],[1,v,R(1,9)],[R(2,4),v,R(1,6)]]),B=pick([[1,w,""],[R(2,3),w,""],[1,w,R(1,5)]]);
    const ls=sp([{c:L[0],v:L[1]}].concat(L[2]?[{c:L[2],v:""}]:[])),bs=sp([{c:B[0],v:B[1]}].concat(B[2]?[{c:B[2],v:""}]:[]));const plain=`2*(${ls})+2*(${bs})`;const p=parsePoly(plain);
    const svg=`<svg viewBox="0 0 320 170" role="img" aria-label="Rechteck"><rect class="rect" x="40" y="30" width="230" height="100" rx="3"/><text x="140" y="22">${pretty(ls)}</text><text x="278" y="86">${pretty(bs)}</text></svg>`;
    return {group:"auf",lead:"Umfang",svg,q:`Stelle eine Formel für den <b>Umfang</b> des Rechtecks auf und vereinfache sie.`,html:"u = {0}",fields:[{kind:"term",ans:p}],sol:"u = "+polyStr(p,[v,w]),
     expl:`Ein Rechteck hat 2 Längen und 2 Breiten:<br>u = ${pretty(ls)} + ${pretty(ls)} + ${pretty(bs)} + ${pretty(bs)} = <b>${polyStr(p,[v,w])}</b>`}}
  const s1=sp([{c:1,v}]),s2=sp([{c:1,v},{c:R(1,6),v:""}]),s3=sp([{c:R(2,3),v:w}]);const plain=`${s1}+${s2}+${s3}`;const p=parsePoly(plain);
  const svg=`<svg viewBox="0 0 320 180" role="img" aria-label="Dreieck"><polygon class="rect" points="40,150 280,150 110,30"/><text x="50" y="90">${pretty(s1)}</text><text x="200" y="85">${pretty(s2)}</text><text x="150" y="172">${pretty(s3)}</text></svg>`;
  return {group:"auf",lead:"Umfang",svg,q:`Stelle eine Formel für den <b>Umfang</b> des Dreiecks auf und vereinfache sie.`,html:"u = {0}",fields:[{kind:"term",ans:p}],sol:"u = "+polyStr(p,[v,w]),
   expl:`Umfang = alle drei Seiten zusammenzählen:<br>u = ${pretty(s1)} + ${pretty(s2)} + ${pretty(s3)} = <b>${polyStr(p,[v,w])}</b>`}},
text(){const g=R(5,9),k=pick(["1,50","2,50","0,80"]),n1=R(3,9);let n2;do{n2=R(2,8)}while(n2===n1);const S=pick([
  [`Ein Rechteck hat die Länge <b>a</b> und die Breite <b>b</b>. Welcher Term gibt den Umfang an?`,["2a + 2b","a · b","a + b","4ab"],"Umfang: a + b + a + b = 2a + 2b. (a · b wäre der Flächeninhalt!)"],
  [`Ein Quadrat hat die Seitenlänge <b>a</b>. Welcher Term gibt den Umfang an?`,["4a","a²","2a","a + 4"],"Ein Quadrat hat 4 gleich lange Seiten: a + a + a + a = 4a. (a² wäre der Flächeninhalt.)"],
  [`Ein Taxi verlangt <b>${g} €</b> Grundgebühr und <b>${k} €</b> pro Kilometer. Welcher Term gibt die Kosten für <b>x</b> km an?`,[`${g} + ${k}x`,`${g}x + ${k}`,`(${g} + ${k})x`,`${g} + x`],`Die Grundgebühr zahlst du einmal (${g}), die ${k} € zahlst du für jeden Kilometer, also ${k} · x.`],
  [`Ein Heft kostet <b>x</b> €, ein Stift <b>y</b> €. Du kaufst <b>${n1} Hefte</b> und <b>${n2} Stifte</b>. Welcher Term gibt den Preis an?`,[`${n1}x + ${n2}y`,`${n1+n2}xy`,`${n2}x + ${n1}y`,`${n1} + x + ${n2} + y`],`${n1} Hefte kosten ${n1} · x, ${n2} Stifte kosten ${n2} · y. Zusammen: ${n1}x + ${n2}y. Hefte und Stifte sind nicht gleichartig – nicht weiter zusammenfassen!`],
  [`${n1} Freunde kaufen je eine Kinokarte um <b>k</b> € und zusammen noch Popcorn um <b>${g} €</b>. Welcher Term gibt die Gesamtkosten an?`,[`${n1}k + ${g}`,`${n1}(k + ${g})`,`${n1+g}k`,`k + ${n1} + ${g}`],`${n1} Karten kosten ${n1} · k. Das Popcorn wird nur einmal gekauft: + ${g}.`],
  [`n ist eine natürliche Zahl. Welcher Term beschreibt ihren <b>Nachfolger</b> (die nächste Zahl)?`,["n + 1","n − 1","2n","n²"],"Der Nachfolger ist um 1 größer: n + 1. (n − 1 wäre der Vorgänger.)"],
  [`n ist eine natürliche Zahl. Welcher Term beschreibt immer eine <b>gerade Zahl</b>?`,["2n","n + 2","2n + 1","n − 1"],"Jedes Vielfache von 2 ist gerade: 2n. (2n + 1 ist immer ungerade.)"]]);
  return {group:"auf",lead:"Text → Term",q:S[0],choice:{opts:S[1],ans:S[1][0]},sol:S[1][0],expl:S[2]}}
};
