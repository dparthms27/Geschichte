const KEY="m4-ov-koerper";
const HELP=`<p><b>Würfel:</b> O = 6 · a² &nbsp; V = a³</p>
<p><b>Quader:</b> O = 2 · (a·b + a·c + b·c) &nbsp; V = a · b · c</p>
<p><b>Quadratische Pyramide:</b><br>
• Grundfläche G = a²<br>
• Mantel M = 4 · (a · h<sub>a</sub> : 2) = 2 · a · h<sub>a</sub><br>
• Oberfläche O = G + M = a² + 2 · a · h<sub>a</sub><br>
• Volumen V = G · h : 3 = a² · h : 3</p>
<p><b>Achtung Pyramide:</b> Für die <b>Oberfläche</b> brauchst du die Seitenhöhe h<sub>a</sub>, für das <b>Volumen</b> die Körperhöhe h. Fehlt eine davon, rechnest du sie mit Pythagoras aus: h<sub>a</sub>² = h² + (a/2)².</p>
<p><b>Einheiten:</b> Fläche in cm², m² … &nbsp; Volumen in cm³, m³ … &nbsp; 1 dm³ = 1 Liter, 1000 cm³ = 1 Liter</p>`;
const GROUPS={wq:["Würfel und Quader","Würfel: O = 6 · a², V = a³. Quader: O = 2 · (ab + ac + bc), V = a · b · c. Bei der Oberfläche gibt es immer 3 Paare gleicher Flächen."],
 pyr:["Pyramiden","O = a² + 2 · a · h_a (mit der Seitenhöhe!), V = a² · h : 3 (mit der Körperhöhe!). Beim Volumen das „: 3“ nicht vergessen."],
 pyth:["Pyramiden mit Pythagoras","Zuerst die fehlende Höhe mit Pythagoras: h_a² = h² + (a/2)². Dann in die Formel für O oder V einsetzen."],
 rueck:["Rückwärts rechnen","Formel aufschreiben, Bekanntes einsetzen und nach der gesuchten Größe umformen (z. B. c = V : (a · b), a = ∛V)."],
 form:["Formeln erkennen","O misst die Fläche außen herum (Einheit²), V den Rauminhalt (Einheit³). Pyramide: O mit h_a, V mit h und „: 3“."],
 sach:["Sachaufgaben","Entscheide zuerst: Geht es um die Fläche (Papier, Stoff, Farbe) → O oder M. Oder um den Inhalt (Wasser, Sand) → V."]};
const PLAN=[["wuerfel",2],["quader",2],["pyr",2],["pyrPyth",2],["rueck",1],["formel",2],["sach",1]];
const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[15,20,25],[10,24,26],[6,8,10],[9,12,15]];
const U=()=>pick(["cm","dm","m"]);
const HA='h<sub>a</sub>';
const q2=u=>u+"²",q3=u=>u+"³";

/* --- Skizzen --- */
function Ln(a,b,c){return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${c?` class="${c}"`:""}/>`}
function Tx(x,y,t,c){return `<text x="${x}" y="${y}"${c?` class="${c}"`:""}>${t}</text>`}
const sub=(a,b)=>`${a}<tspan dy="5" font-size="14">${b}</tspan>`;
function svgBox(cube,mode){const w=cube?130:170,h=cube?130:105,dx=cube?62:75,dy=cube?-48:-52,x0=30,y0=200;
  const F1=[x0,y0],F2=[x0+w,y0],F3=[x0+w,y0-h],F4=[x0,y0-h],B1=[x0+dx,y0+dy],B2=[x0+w+dx,y0+dy],B3=[x0+w+dx,y0-h+dy],B4=[x0+dx,y0-h+dy];
  let s=`<svg viewBox="0 0 320 222" role="img" aria-label="Skizze ${cube?"Würfel":"Quader"}">`;
  if(mode==="O")s+=`<polygon class="tri" points="${F1} ${F2} ${F3} ${F4}"/><polygon class="tri" points="${F2} ${B2} ${B3} ${F3}"/><polygon class="tri" points="${F4} ${F3} ${B3} ${B4}"/>`;
  if(mode==="V")s+=`<polygon class="tri" points="${F1} ${F2} ${B2} ${B3} ${B4} ${F4}"/>`;
  s+=Ln(F1,B1,"hid")+Ln(B1,B2,"hid")+Ln(B1,B4,"hid");
  s+=[[F1,F2],[F2,F3],[F3,F4],[F4,F1],[F2,B2],[F3,B3],[F4,B4],[B2,B3],[B3,B4]].map(p=>Ln(p[0],p[1])).join("");
  const L=cube?["a","a","a"]:["a","b","c"];
  s+=Tx(x0+w/2-6,y0+20,L[0])+Tx(x0+w+dx/2+8,y0+dy/2+12,L[1])+Tx(x0+w+dx+8,y0-h/2+dy,L[2]);
  return s+"</svg>"}
/* show: "h", "ha", "both", "tri" */
function svgPyr(show){const A=[40,200],B=[200,200],C=[270,152],D=[110,152],M=[155,176],S=[155,30],Ma=[120,200];
  let s=`<svg viewBox="0 0 310 228" role="img" aria-label="Skizze quadratische Pyramide">`;
  if(show==="tri")s+=`<polygon class="tri" points="${[M,Ma,S].join(" ")}"/>`;
  if(show==="M")s+=`<polygon class="tri" points="${[A,B,S].join(" ")}"/><polygon class="tri" points="${[B,C,S].join(" ")}"/>`;
  s+=Ln(A,D,"hid")+Ln(D,C,"hid")+Ln(S,D,"hid");
  s+=[[A,B],[B,C],[S,A],[S,B],[S,C]].map(p=>Ln(p[0],p[1])).join("");
  const sh=show==="h"||show==="both"||show==="tri"||show==="M",sa=show==="ha"||show==="both"||show==="tri"||show==="M";
  if(sh)s+=Ln(M,S,"hl hid")+`<circle class="ra" cx="${M[0]-4}" cy="${M[1]-8}" r="3.5"/>`+Tx(160,110,"h","o");
  if(sa)s+=Ln(Ma,S,"hl")+Tx(103,120,sub("h","a"),"o");
  if(show==="tri")s+=Ln(M,Ma,"hl")+Tx(146,198,"a/2","o");
  s+=Tx(112,221,"a");return s+"</svg>"}

/* --- Aufgaben --- */
function trip(){return pick(TRIP)}
const GEN={
wuerfel(){const a=pick([2,3,4,5,6,7,8,9,10,11,12,15,1.5,2.5]);const u=U();const want=pick(["O","V"]);
  const v=want==="O"?6*a*a:a*a*a;
  return {group:"wq",lead:"Würfel",svg:svgBox(true,want),
   q:`Ein Würfel hat die Kantenlänge <b>a = ${nf(a)} ${u}</b>. Berechne ${want==="O"?"die Oberfläche <b>O</b>":"das Volumen <b>V</b>"}.`,
   html:`${want} = {0} ${want==="O"?q2(u):q3(u)}`,fields:[{kind:"num",ans:v,tol:0.01}],sol:`${want} = ${nf(v,3)} ${want==="O"?q2(u):q3(u)}`,
   expl:want==="O"?`Ein Würfel hat 6 gleiche Quadrate: O = 6 · a² = 6 · ${nf(a)}² = 6 · ${nf(a*a,3)} = <b>${nf(v,3)} ${q2(u)}</b>`
     :`V = a³ = ${nf(a)} · ${nf(a)} · ${nf(a)} = <b>${nf(v,3)} ${q3(u)}</b>`}},
quader(){let a,b,c;do{a=R(2,15);b=R(2,12);c=R(2,10)}while(a===b||b===c||a===c);const u=U();const want=pick(["O","V"]);
  const v=want==="O"?2*(a*b+a*c+b*c):a*b*c;
  return {group:"wq",lead:"Quader",svg:svgBox(false,want),
   q:`Ein Quader hat die Kanten <b>a = ${a} ${u}</b>, <b>b = ${b} ${u}</b> und <b>c = ${c} ${u}</b>. Berechne ${want==="O"?"die Oberfläche <b>O</b>":"das Volumen <b>V</b>"}.`,
   html:`${want} = {0} ${want==="O"?q2(u):q3(u)}`,fields:[{kind:"num",ans:v}],sol:`${want} = ${v} ${want==="O"?q2(u):q3(u)}`,
   expl:want==="O"?`O = 2 · (a·b + a·c + b·c) = 2 · (${a}·${b} + ${a}·${c} + ${b}·${c}) = 2 · (${a*b} + ${a*c} + ${b*c}) = 2 · ${a*b+a*c+b*c} = <b>${v} ${q2(u)}</b>`
     :`V = a · b · c = ${a} · ${b} · ${c} = <b>${v} ${q3(u)}</b>`}},
pyr(){const u=U();const want=pick(["O","V"]);
  if(want==="O"){const a=R(2,12),ha=R(a,a+10);const G=a*a,M=2*a*ha,O=G+M;
    return {group:"pyr",lead:"Quadratische Pyramide",svg:svgPyr("ha"),
     q:`Gegeben: Grundkante <b>a = ${a} ${u}</b>, Seitenhöhe <b>${HA} = ${ha} ${u}</b>. Berechne die Oberfläche <b>O</b>.`,
     html:`O = {0} ${q2(u)}`,fields:[{kind:"num",ans:O}],sol:`O = ${O} ${q2(u)}`,
     expl:`G = a² = ${a}² = ${G} ${q2(u)}<br>M = 2 · a · ${HA} = 2 · ${a} · ${ha} = ${M} ${q2(u)} (4 Dreiecke)<br>O = G + M = ${G} + ${M} = <b>${O} ${q2(u)}</b>`}}
  let a,h;do{a=R(2,12);h=R(3,15)}while((a*a*h)%3);const G=a*a,V=G*h/3;
  return {group:"pyr",lead:"Quadratische Pyramide",svg:svgPyr("h"),
   q:`Gegeben: Grundkante <b>a = ${a} ${u}</b>, Körperhöhe <b>h = ${h} ${u}</b>. Berechne das Volumen <b>V</b>.`,
   html:`V = {0} ${q3(u)}`,fields:[{kind:"num",ans:V}],sol:`V = ${V} ${q3(u)}`,
   expl:`G = a² = ${a}² = ${G} ${q2(u)}<br>V = G · h : 3 = ${G} · ${h} : 3 = ${G*h} : 3 = <b>${V} ${q3(u)}</b>`}},
pyrPyth(){const [p,q,r]=trip();const a=2*p,u=U();const want=pick(["O","V"]);
  if(want==="O"){const h=q,ha=r,O=a*a+2*a*ha;
    return {group:"pyth",lead:"Pyramide mit Pythagoras",svg:svgPyr("tri"),
     q:`Gegeben: <b>a = ${a} ${u}</b> und die Körperhöhe <b>h = ${h} ${u}</b>. Berechne zuerst die Seitenhöhe ${HA}, dann die Oberfläche <b>O</b>.`,
     html:`${HA} = {0} ${u}<br>O = {1} ${q2(u)}`,fields:[{kind:"num",ans:ha},{kind:"num",ans:O}],sol:`${HA} = ${ha} ${u}, O = ${O} ${q2(u)}`,
     expl:`Für O brauchst du ${HA}. Dreieck aus h, a/2 = ${p} und ${HA}:<br>${HA} = √(h² + (a/2)²) = √(${h}² + ${p}²) = √(${h*h} + ${p*p}) = √${ha*ha} = ${ha} ${u}<br>O = a² + 2 · a · ${HA} = ${a*a} + 2 · ${a} · ${ha} = ${a*a} + ${2*a*ha} = <b>${O} ${q2(u)}</b>`}}
  const ha=r,h=q,V=a*a*h/3;const exact=Number.isInteger(V);
  return {group:"pyth",lead:"Pyramide mit Pythagoras",svg:svgPyr("tri"),
   q:`Gegeben: <b>a = ${a} ${u}</b> und die Seitenhöhe <b>${HA} = ${ha} ${u}</b>. Berechne zuerst die Körperhöhe h, dann das Volumen <b>V</b>.${exact?"":" Runde V auf 1 Kommastelle."}`,
   html:`h = {0} ${u}<br>V = {1} ${q3(u)}`,fields:[{kind:"num",ans:h},{kind:"num",ans:V,tol:exact?1e-6:0.06}],sol:`h = ${h} ${u}, V ${exact?"=":"≈"} ${nf(V,1)} ${q3(u)}`,
   expl:`Für V brauchst du h. Dreieck aus h, a/2 = ${p} und ${HA}:<br>h = √(${HA}² − (a/2)²) = √(${ha}² − ${p}²) = √(${ha*ha} − ${p*p}) = √${h*h} = ${h} ${u}<br>V = a² · h : 3 = ${a*a} · ${h} : 3 = ${a*a*h} : 3 ${exact?"=":"≈"} <b>${nf(V,1)} ${q3(u)}</b>`}},
rueck(){const u=U();const k=pick(["wV","wO","qV","qO"]);
  if(k==="wV"){const a=R(2,10),V=a**3;return {group:"rueck",lead:"Rückwärts: Würfel",svg:svgBox(true),
    q:`Ein Würfel hat das Volumen <b>V = ${V} ${q3(u)}</b>. Wie lang ist die Kante a?`,html:`a = {0} ${u}`,fields:[{kind:"num",ans:a}],sol:`a = ${a} ${u}`,
    expl:`V = a³ → a = ∛V = ∛${V} = <b>${a} ${u}</b>, denn ${a} · ${a} · ${a} = ${V}.`}}
  if(k==="wO"){const a=R(2,12),O=6*a*a;return {group:"rueck",lead:"Rückwärts: Würfel",svg:svgBox(true),
    q:`Ein Würfel hat die Oberfläche <b>O = ${O} ${q2(u)}</b>. Wie lang ist die Kante a?`,html:`a = {0} ${u}`,fields:[{kind:"num",ans:a}],sol:`a = ${a} ${u}`,
    expl:`O = 6 · a² → a² = O : 6 = ${O} : 6 = ${a*a} → a = √${a*a} = <b>${a} ${u}</b>`}}
  let a,b,c;do{a=R(2,12);b=R(2,10);c=R(2,10)}while(a===b||b===c||a===c);
  if(k==="qV"){const V=a*b*c;return {group:"rueck",lead:"Rückwärts: Quader",svg:svgBox(false),
    q:`Ein Quader hat das Volumen <b>V = ${V} ${q3(u)}</b>, <b>a = ${a} ${u}</b> und <b>b = ${b} ${u}</b>. Wie hoch ist er (c)?`,html:`c = {0} ${u}`,fields:[{kind:"num",ans:c}],sol:`c = ${c} ${u}`,
    expl:`V = a · b · c → c = V : (a · b) = ${V} : (${a} · ${b}) = ${V} : ${a*b} = <b>${c} ${u}</b>`}}
  const O=2*(a*b+a*c+b*c);return {group:"rueck",lead:"Rückwärts: Quader",svg:svgBox(false),
    q:`Ein Quader hat die Oberfläche <b>O = ${O} ${q2(u)}</b>, <b>a = ${a} ${u}</b> und <b>b = ${b} ${u}</b>. Wie hoch ist er (c)?`,html:`c = {0} ${u}`,fields:[{kind:"num",ans:c}],sol:`c = ${c} ${u}`,
    expl:`O = 2 · (ab + ac + bc) → ${O} : 2 = ${O/2} = ${a*b} + ${a}·c + ${b}·c<br>${O/2} − ${a*b} = ${O/2-a*b} = ${a+b} · c → c = ${O/2-a*b} : ${a+b} = <b>${c} ${u}</b>`}},
formel(){const S=pick([
  ["w","Mit welcher Formel berechnest du die <b>Oberfläche</b> eines Würfels?",["O = 6 · a²","O = a³","O = 4 · a²","O = 6 · a"],"Ein Würfel hat 6 gleich große Quadrate, jedes hat die Fläche a²."],
  ["w","Mit welcher Formel berechnest du das <b>Volumen</b> eines Würfels?",["V = a³","V = 6 · a²","V = 3 · a","V = a²"],"Volumen = Länge · Breite · Höhe, beim Würfel also a · a · a = a³."],
  ["q","Mit welcher Formel berechnest du die <b>Oberfläche</b> eines Quaders?",["O = 2 · (ab + ac + bc)","O = a · b · c","O = ab + ac + bc","O = 2 · (a + b + c)"],"Je zwei Flächen sind gleich groß (vorne/hinten, oben/unten, links/rechts) → mal 2."],
  ["q","Mit welcher Formel berechnest du das <b>Volumen</b> eines Quaders?",["V = a · b · c","V = 2 · (ab + ac + bc)","V = a · b","V = a + b + c"],"Grundfläche a · b mal Höhe c."],
  ["p","Mit welcher Formel berechnest du das <b>Volumen</b> einer quadratischen Pyramide?",["V = a² · h : 3","V = a² · h","V = a² · "+HA+" : 3","V = a · h : 2"],"Eine Pyramide hat ein Drittel des Volumens eines Prismas mit gleicher Grundfläche und Höhe. Verwendet wird die Körperhöhe h."],
  ["p","Mit welcher Formel berechnest du die <b>Oberfläche</b> einer quadratischen Pyramide?",["O = a² + 2 · a · "+HA,"O = a² + 4 · a · "+HA,"O = a² · h : 3","O = 4 · a · h"],"Grundfläche a² plus 4 Dreiecke mit je a · "+HA+" : 2, das sind zusammen 2 · a · "+HA+"."],
  ["p","Du kennst a und h einer Pyramide und willst die <b>Oberfläche</b>. Was musst du zuerst berechnen?",["die Seitenhöhe "+HA+" mit Pythagoras","das Volumen V","die Grundfläche mal 3","nichts, h reicht"],"Für O brauchst du "+HA+": "+HA+" = √(h² + (a/2)²)."],
  ["e","Welche Einheit kann ein <b>Volumen</b> haben?",["cm³","cm²","cm","m²"],"Volumen = Rauminhalt → Einheit hoch 3."]]);
  const svg=S[0]==="w"?svgBox(true):S[0]==="q"?svgBox(false):S[0]==="p"?svgPyr("both"):svgBox(false,"V");
  return {group:"form",lead:"Welche Formel passt?",svg,q:S[1],choice:{opts:S[2],ans:S[2][0]},sol:S[2][0],expl:S[3]}},
sach(){const k=pick(["aqua","geschenk","zelt"]);
  if(k==="aqua"){const a=pick([40,50,60,80,100]),b=pick([25,30,35,40]),c=pick([30,35,40,50]);const V=a*b*c,L=V/1000;
    return {group:"sach",lead:"Sachaufgabe: Aquarium",svg:svgBox(false,"V"),
     q:`Ein Aquarium ist innen <b>${a} cm</b> lang, <b>${b} cm</b> breit und <b>${c} cm</b> hoch. Wie viele Liter Wasser passen hinein, wenn es ganz voll ist?`,
     html:`V = {0} cm³ = {1} Liter`,fields:[{kind:"num",ans:V},{kind:"num",ans:L,tol:0.01}],sol:`V = ${V} cm³ = ${nf(L)} Liter`,
     expl:`Es geht um den Inhalt → Volumen. V = ${a} · ${b} · ${c} = ${V} cm³<br>1000 cm³ = 1 Liter → ${V} : 1000 = <b>${nf(L)} Liter</b>`}}
  if(k==="geschenk"){let a,b,c;do{a=R(15,40);b=R(10,30);c=R(5,20)}while(a===b||b===c||a===c);const O=2*(a*b+a*c+b*c);
    return {group:"sach",lead:"Sachaufgabe: Geschenk",svg:svgBox(false,"O"),
     q:`Ein Geschenkkarton ist <b>${a} cm</b> lang, <b>${b} cm</b> breit und <b>${c} cm</b> hoch. Wie viel Geschenkpapier brauchst du mindestens, um ihn ganz einzupacken (ohne Überlappen)?`,
     html:`O = {0} cm²`,fields:[{kind:"num",ans:O}],sol:`O = ${O} cm²`,
     expl:`Papier bedeckt die Fläche außen → Oberfläche.<br>O = 2 · (${a}·${b} + ${a}·${c} + ${b}·${c}) = 2 · (${a*b} + ${a*c} + ${b*c}) = 2 · ${a*b+a*c+b*c} = <b>${O} cm²</b>`}}
  const [p,q,r]=pick([[1.5,2,2.5],[2,1.5,2.5],[1.2,1.6,2],[1.6,1.2,2],[1.5,3.6,3.9]]);const a=2*p,h=q,ha=r,M=2*a*ha;
  return {group:"sach",lead:"Sachaufgabe: Zelt",svg:svgPyr("M"),
   q:`Ein Zelt hat die Form einer quadratischen Pyramide (ohne Boden). Die Grundkante ist <b>a = ${nf(a)} m</b>, die Zelthöhe <b>h = ${nf(h)} m</b>. Wie viel m² Stoff braucht man für die 4 Seitenwände? Berechne zuerst ${HA}.`,
   html:`${HA} = {0} m<br>M = {1} m²`,fields:[{kind:"num",ans:ha,tol:0.01},{kind:"num",ans:M,tol:0.01}],sol:`${HA} = ${nf(ha)} m, M = ${nf(M)} m²`,
   expl:`Ohne Boden → nur der Mantel M. Zuerst ${HA} mit Pythagoras: ${HA} = √(h² + (a/2)²) = √(${nf(h)}² + ${nf(p)}²) = √(${nf(h*h)} + ${nf(p*p)}) = √${nf(ha*ha)} = ${nf(ha)} m<br>M = 2 · a · ${HA} = 2 · ${nf(a)} · ${nf(ha)} = <b>${nf(M)} m²</b>`}}
};
