const KEY="m4-pyth-koerper";
const HELP=`<p><b>Quader:</b> d<sub>1</sub> = √(a² + b²) &nbsp; d<sub>R</sub> = √(a² + b² + c²)</p>
<p><b>Würfel:</b> d = √(a² + a²) = a · √2 &nbsp; d<sub>R</sub> = √(a² + a² + a²) = a · √3</p>
<p><b>Quadratische Pyramide:</b> Such zuerst das rechtwinklige Dreieck!<br>
• h, h<sub>a</sub> und a/2 &nbsp;→&nbsp; h<sub>a</sub>² = h² + (a/2)²<br>
• s, h<sub>a</sub> und a/2 &nbsp;→&nbsp; s² = h<sub>a</sub>² + (a/2)²<br>
• s, h und d/2 &nbsp;→&nbsp; s² = h² + (d/2)²</p>
<p><b>Merke:</b> Suchst du die <b>längste</b> Seite, rechnest du <b>+</b>. Suchst du eine <b>kürzere</b> Seite, rechnest du <b>−</b>.</p>`;
const GROUPS={wq:["Würfel und Quader","Bodendiagonale: d₁ = √(a² + b²). Raumdiagonale: d_R = √(a² + b² + c²). Beim Würfel sind alle Kanten gleich lang."],
 pyr:["Pyramiden","Such zuerst das rechtwinklige Dreieck. Die längste Seite (h_a oder s) bekommt das „+“, für die kürzeren Seiten rechnest du „−“. a/2 bzw. d/2 nicht vergessen!"],
 form:["Formeln erkennen","Längste Seite gesucht → Quadrate addieren. Kürzere Seite gesucht → Quadrate subtrahieren."],
 sach:["Sachaufgaben","Skizze machen, Raumdiagonale berechnen und dann mit der Länge des Gegenstands vergleichen."]};
const PLAN=[["wuerfel",2],["quader",2],["pyrH",2],["pyrS",2],["pyrD",1],["formel",2],["sach",1]];
const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[20,21,29],[15,20,25],[10,24,26],[12,35,37],[16,30,34],[9,40,41],[18,24,30]];
const U=()=>pick(["cm","dm","m"]);
const DR='d<sub>R</sub>',HA='h<sub>a</sub>';

/* --- Skizzen --- */
function Ln(a,b,c){return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${c?` class="${c}"`:""}/>`}
function Tx(x,y,t,c){return `<text x="${x}" y="${y}"${c?` class="${c}"`:""}>${t}</text>`}
const sub=(a,b)=>`${a}<tspan dy="5" font-size="14">${b}</tspan>`;
function svgBox(cube,hl){const w=cube?130:170,h=cube?130:105,dx=cube?62:75,dy=cube?-48:-52,x0=30,y0=200;
  const F1=[x0,y0],F2=[x0+w,y0],F3=[x0+w,y0-h],F4=[x0,y0-h],B1=[x0+dx,y0+dy],B2=[x0+w+dx,y0+dy],B3=[x0+w+dx,y0-h+dy],B4=[x0+dx,y0-h+dy];
  let s=`<svg viewBox="0 0 320 222" role="img" aria-label="Skizze ${cube?"Würfel":"Quader"}">`;
  if(hl==="dR")s+=`<polygon class="tri" points="${F1} ${B2} ${B3}"/>`;
  s+=Ln(F1,B1,"hid")+Ln(B1,B2,"hid")+Ln(B1,B4,"hid");
  s+=Ln(F1,B2,"hl"+(hl==="dR"?" hid":""));if(hl==="dR")s+=Ln(F1,B3,"hl")+Ln(B2,B3,"hl");
  s+=[[F1,F2],[F2,F3],[F3,F4],[F4,F1],[F2,B2],[F3,B3],[F4,B4],[B2,B3],[B3,B4]].map(p=>Ln(p[0],p[1])).join("");
  const L=cube?["a","a","a"]:["a","b","c"];
  s+=Tx(x0+w/2-6,y0+20,L[0])+Tx(x0+w+dx/2+8,y0+dy/2+12,L[1])+Tx(x0+w+dx+8,y0-h/2+dy,L[2]);
  if(hl==="d1")s+=Tx((F1[0]+B2[0])/2-4,(F1[1]+B2[1])/2-8,sub("d","1"),"o");
  else s+=Tx((F1[0]+B3[0])/2-26,(F1[1]+B3[1])/2-6,sub("d","R"),"o")+`<circle class="ra" cx="${B2[0]-6}" cy="${B2[1]-6}" r="3.5"/>`;
  return s+"</svg>"}
function svgPyr(type){const A=[40,200],B=[200,200],C=[270,152],D=[110,152],M=[155,176],S=[155,30],Ma=[120,200];
  let s=`<svg viewBox="0 0 310 228" role="img" aria-label="Skizze quadratische Pyramide">`;
  const tri={h:[M,Ma,S],s:[Ma,B,S],d:[M,B,S]}[type];s+=`<polygon class="tri" points="${tri.join(" ")}"/>`;
  s+=Ln(A,D,"hid")+Ln(D,C,"hid")+Ln(S,D,"hid");
  if(type==="d")s+=Ln(D,B,"hid");
  s+=[[A,B],[B,C],[S,A],[S,B],[S,C]].map(p=>Ln(p[0],p[1])).join("");
  if(type==="h"){s+=Ln(M,S,"hl")+Ln(Ma,S,"hl")+Ln(M,Ma,"hl")+`<circle class="ra" cx="${M[0]-4}" cy="${M[1]-8}" r="3.5"/>`+Tx(160,110,"h","o")+Tx(103,120,sub("h","a"),"o")+Tx(146,198,"a/2","o")}
  if(type==="s"){s+=Ln(Ma,S,"hl")+Ln(B,S,"hl")+Ln(Ma,B,"hl")+`<circle class="ra" cx="${Ma[0]+7}" cy="${Ma[1]-7}" r="3.5"/>`+Tx(186,115,"s","o")+Tx(103,120,sub("h","a"),"o")+Tx(148,221,"a/2","o")}
  if(type==="d"){s+=Ln(M,S,"hl")+Ln(B,S,"hl")+Ln(M,B,"hl")+`<circle class="ra" cx="${M[0]+6}" cy="${M[1]-6}" r="3.5"/>`+Tx(136,110,"h","o")+Tx(186,115,"s","o")+Tx(178,182,"d/2","o")}
  s+=Tx(112,221,"a");return s+"</svg>"}

/* --- Aufgaben --- */
function trip(){const t=pick(TRIP);return Math.random()<.5?[t[0],t[1],t[2]]:[t[1],t[0],t[2]]}
const GEN={
wuerfel(){const a=pick([2,3,4,5,6,7,8,9,10,11,12,15,1.5,2.5]);const u=U();const want=pick(["d","dR"]);const v=want==="d"?Math.sqrt(2*a*a):Math.sqrt(3*a*a);
  return {group:"wq",lead:"Würfel",svg:svgBox(true,want==="d"?"d1":"dR"),
   q:`Ein Würfel hat die Kantenlänge <b>a = ${nf(a)} ${u}</b>. Berechne die ${want==="d"?"Flächendiagonale <b>d</b>":"Raumdiagonale <b>"+DR+"</b>"}. Runde auf 1 Kommastelle.`,
   html:`${want==="d"?"d":DR} = {0} ${u}`,fields:[{kind:"num",ans:v,tol:0.11}],sol:`${want==="d"?"d":DR} ≈ ${nf(v,1)} ${u}`,
   expl:want==="d"?`d = √(a² + a²) = √(${nf(a)}² + ${nf(a)}²) = √${nf(2*a*a)} ≈ <b>${nf(v,1)} ${u}</b>`
     :`${DR} = √(a² + a² + a²) = √(${nf(a)}² + ${nf(a)}² + ${nf(a)}²) = √${nf(3*a*a)} ≈ <b>${nf(v,1)} ${u}</b>`}},
quader(){let a,b,c;do{a=R(2,15);b=R(2,15);c=R(2,15)}while(a===b||b===c||a===c);const u=U();const want=pick(["d1","dR"]);
  const d1=Math.sqrt(a*a+b*b),dR=Math.sqrt(a*a+b*b+c*c);const v=want==="d1"?d1:dR;
  return {group:"wq",lead:"Quader",svg:svgBox(false,want),
   q:`Ein Quader hat die Kanten <b>a = ${a} ${u}</b>, <b>b = ${b} ${u}</b> und <b>c = ${c} ${u}</b>. Berechne die ${want==="d1"?"Bodendiagonale <b>d<sub>1</sub></b>":"Raumdiagonale <b>"+DR+"</b>"}. Runde auf 1 Kommastelle.`,
   html:`${want==="d1"?"d<sub>1</sub>":DR} = {0} ${u}`,fields:[{kind:"num",ans:v,tol:0.11}],sol:`${want==="d1"?"d<sub>1</sub>":DR} ≈ ${nf(v,1)} ${u}`,
   expl:want==="d1"?`d<sub>1</sub> = √(a² + b²) = √(${a}² + ${b}²) = √(${a*a} + ${b*b}) = √${a*a+b*b} ≈ <b>${nf(v,1)} ${u}</b>`
     :`${DR} = √(a² + b² + c²) = √(${a}² + ${b}² + ${c}²) = √(${a*a} + ${b*b} + ${c*c}) = √${a*a+b*b+c*c} ≈ <b>${nf(v,1)} ${u}</b>`}},
pyrH(){const [p,q,r]=trip();const a=2*p,u=U();const want=pick(["ha","h","a"]);
  const base={group:"pyr",lead:"Quadratische Pyramide",svg:svgPyr("h")};const dr=`Das rechtwinklige Dreieck besteht aus h, a/2 und ${HA}. a/2 = ${a} : 2 = ${p}.<br>`;
  if(want==="ha")return {...base,q:`Gegeben: <b>a = ${a} ${u}</b>, <b>h = ${q} ${u}</b>. Berechne die Seitenhöhe ${HA}.`,html:`${HA} = {0} ${u}`,fields:[{kind:"num",ans:r}],sol:`${HA} = ${r} ${u}`,
    expl:dr+`${HA} ist die längste Seite → <b>+</b>: ${HA} = √(h² + (a/2)²) = √(${q}² + ${p}²) = √(${q*q} + ${p*p}) = √${r*r} = <b>${r} ${u}</b>`};
  if(want==="h")return {...base,q:`Gegeben: <b>a = ${a} ${u}</b>, <b>${HA} = ${r} ${u}</b>. Berechne die Körperhöhe h.`,html:`h = {0} ${u}`,fields:[{kind:"num",ans:q}],sol:`h = ${q} ${u}`,
    expl:dr+`h ist eine kürzere Seite → <b>−</b>: h = √(${HA}² − (a/2)²) = √(${r}² − ${p}²) = √(${r*r} − ${p*p}) = √${q*q} = <b>${q} ${u}</b>`};
  return {...base,q:`Gegeben: <b>h = ${q} ${u}</b>, <b>${HA} = ${r} ${u}</b>. Berechne die Grundkante a.`,html:`a = {0} ${u}`,fields:[{kind:"num",ans:a}],sol:`a = ${a} ${u}`,
    expl:`Das rechtwinklige Dreieck besteht aus h, a/2 und ${HA}. a/2 = √(${HA}² − h²) = √(${r}² − ${q}²) = √(${r*r} − ${q*q}) = √${p*p} = ${p}. Achtung, das ist nur die halbe Kante: a = 2 · ${p} = <b>${a} ${u}</b>`}},
pyrS(){const [p,q,r]=trip();const a=2*p,u=U();const want=pick(["s","ha"]);
  const base={group:"pyr",lead:"Quadratische Pyramide",svg:svgPyr("s")};const dr=`Das rechtwinklige Dreieck besteht aus ${HA}, a/2 und s. a/2 = ${a} : 2 = ${p}.<br>`;
  if(want==="s")return {...base,q:`Gegeben: <b>a = ${a} ${u}</b>, <b>${HA} = ${q} ${u}</b>. Berechne die Seitenkante s.`,html:`s = {0} ${u}`,fields:[{kind:"num",ans:r}],sol:`s = ${r} ${u}`,
    expl:dr+`s ist die längste Seite → <b>+</b>: s = √(${HA}² + (a/2)²) = √(${q}² + ${p}²) = √(${q*q} + ${p*p}) = √${r*r} = <b>${r} ${u}</b>`};
  return {...base,q:`Gegeben: <b>a = ${a} ${u}</b>, <b>s = ${r} ${u}</b>. Berechne die Seitenhöhe ${HA}.`,html:`${HA} = {0} ${u}`,fields:[{kind:"num",ans:q}],sol:`${HA} = ${q} ${u}`,
    expl:dr+`${HA} ist eine kürzere Seite → <b>−</b>: ${HA} = √(s² − (a/2)²) = √(${r}² − ${p}²) = √(${r*r} − ${p*p}) = √${q*q} = <b>${q} ${u}</b>`}},
pyrD(){const [p,q,r]=trip();const d=2*p,u=U();const want=pick(["s","h"]);
  const base={group:"pyr",lead:"Quadratische Pyramide",svg:svgPyr("d")};const dr=`Das rechtwinklige Dreieck besteht aus h, d/2 und s. d/2 = ${d} : 2 = ${p}.<br>`;
  if(want==="s")return {...base,q:`Gegeben: Diagonale der Grundfläche <b>d = ${d} ${u}</b>, <b>h = ${q} ${u}</b>. Berechne die Seitenkante s.`,html:`s = {0} ${u}`,fields:[{kind:"num",ans:r}],sol:`s = ${r} ${u}`,
    expl:dr+`s ist die längste Seite → <b>+</b>: s = √(h² + (d/2)²) = √(${q}² + ${p}²) = √(${q*q} + ${p*p}) = √${r*r} = <b>${r} ${u}</b>`};
  return {...base,q:`Gegeben: Diagonale der Grundfläche <b>d = ${d} ${u}</b>, <b>s = ${r} ${u}</b>. Berechne die Körperhöhe h.`,html:`h = {0} ${u}`,fields:[{kind:"num",ans:q}],sol:`h = ${q} ${u}`,
    expl:dr+`h ist eine kürzere Seite → <b>−</b>: h = √(s² − (d/2)²) = √(${r}² − ${p}²) = √(${r*r} − ${p*p}) = √${q*q} = <b>${q} ${u}</b>`}},
formel(){const S=pick([
  ["h","Von einer quadratischen Pyramide kennst du <b>a</b> und <b>h</b>. Mit welcher Formel berechnest du die Seitenhöhe "+HA+"?",[HA+" = √(h² + (a/2)²)",HA+" = √(h² − (a/2)²)",HA+" = √(h² + a²)",HA+" = h + a/2"],HA+" ist die längste Seite im Dreieck aus h, a/2 und "+HA+" → Quadrate addieren."],
  ["h","Von einer quadratischen Pyramide kennst du <b>a</b> und <b>"+HA+"</b>. Mit welcher Formel berechnest du die Körperhöhe h?",["h = √("+HA+"² − (a/2)²)","h = √("+HA+"² + (a/2)²)","h = √(a² − "+HA+"²)","h = "+HA+" − a/2"],"h ist eine kürzere Seite → Quadrate subtrahieren: längste Seite zum Quadrat minus die andere."],
  ["s","Von einer quadratischen Pyramide kennst du <b>a</b> und <b>"+HA+"</b>. Mit welcher Formel berechnest du die Seitenkante s?",["s = √("+HA+"² + (a/2)²)","s = √("+HA+"² − (a/2)²)","s = √("+HA+"² + a²)","s = √(h² + a²)"],"s ist die längste Seite im Dreieck aus "+HA+", a/2 und s (auf der Seitenfläche) → addieren."],
  ["s","Von einer quadratischen Pyramide kennst du <b>a</b> und <b>s</b>. Mit welcher Formel berechnest du die Seitenhöhe "+HA+"?",[HA+" = √(s² − (a/2)²)",HA+" = √(s² + (a/2)²)",HA+" = √(s² − a²)",HA+" = s − a/2"],HA+" ist kürzer als s → subtrahieren. Und nur die halbe Kante a/2 gehört ins Dreieck."],
  ["d","Von einer quadratischen Pyramide kennst du die Diagonale <b>d</b> und die Höhe <b>h</b>. Mit welcher Formel berechnest du s?",["s = √(h² + (d/2)²)","s = √(h² − (d/2)²)","s = √(h² + d²)","s = √(h² + (a/2)²)"],"Im Dreieck aus h, d/2 und s ist s die längste Seite → addieren."],
  ["d","Von einer quadratischen Pyramide kennst du <b>d</b> und <b>s</b>. Mit welcher Formel berechnest du die Höhe h?",["h = √(s² − (d/2)²)","h = √(s² + (d/2)²)","h = √(d² − s²)","h = s − d/2"],"h ist kürzer als s → längste Seite zum Quadrat minus die andere."],
  ["dR","Von einem Quader kennst du <b>a</b>, <b>b</b> und <b>c</b>. Mit welcher Formel berechnest du die Raumdiagonale "+DR+"?",[DR+" = √(a² + b² + c²)",DR+" = a + b + c",DR+" = √(a² + b²)",DR+" = √(a · b · c)"],"Alle drei Kanten kommen vor, die Quadrate werden addiert."],
  ["w","Von einem Würfel kennst du die Kante <b>a</b>. Mit welcher Formel berechnest du die Flächendiagonale d?",["d = a · √2","d = a · √3","d = 2 · a","d = a²"],"d = √(a² + a²) = √(2a²) = a · √2. (a · √3 wäre die Raumdiagonale!)"]]);
  const svg=S[0]==="dR"?svgBox(false,"dR"):S[0]==="w"?svgBox(true,"d1"):svgPyr(S[0]);
  return {group:"form",lead:"Welche Formel passt?",svg,q:S[1],choice:{opts:S[2],ans:S[2][0]},sol:S[2][0],expl:S[3]}},
sach(){const C=pick([["Koffer","Regenschirm","Der",[55,80],[35,50],[20,30]],["Schuhkarton","Lineal","Das",[28,36],[16,22],[10,14]],["Umzugskarton","Besenstiel","Der",[50,70],[30,40],[30,45]],["Werkzeugkasten","Metallstab","Der",[40,60],[20,30],[15,25]],["Sporttasche","Badmintonschläger","Der",[50,65],[25,32],[25,32]]]);
  const a=R(...C[3]),b=R(...C[4]),c=R(...C[5]);const dR=Math.sqrt(a*a+b*b+c*c);const L=Math.round(dR)+pick([-7,-5,-3,3,5,8]);const fits=L<=dR;
  return {group:"sach",lead:"Sachaufgabe",svg:svgBox(false,"dR"),
   q:`${C[0]==="Sporttasche"?"Eine":"Ein"} ${C[0]} ist innen <b>${a} cm</b> lang, <b>${b} cm</b> breit und <b>${c} cm</b> hoch. Passt ein ${C[1]} mit <b>${L} cm</b> Länge schräg hinein? Berechne zuerst die Raumdiagonale (1 Kommastelle).`,
   html:`${DR} = {0} cm`,fields:[{kind:"num",ans:dR,tol:0.15}],choice:{opts:["Ja, passt hinein.","Nein, zu lang."],ans:fits?"Ja, passt hinein.":"Nein, zu lang."},
   sol:`${DR} ≈ ${nf(dR,1)} cm → ${fits?"passt":"passt nicht"}`,
   expl:`${DR} = √(${a}² + ${b}² + ${c}²) = √(${a*a} + ${b*b} + ${c*c}) = √${a*a+b*b+c*c} ≈ ${nf(dR,1)} cm. ${C[2]} ${C[1]} ist ${L} cm lang. ${fits?"Das ist kürzer als die Raumdiagonale → <b>passt hinein</b>.":"Das ist länger als die Raumdiagonale → <b>passt nicht</b>."}`}}
};
