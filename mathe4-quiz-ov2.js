const KEY="m4-ov-uebung";
const HELP=`<p><b>Würfel:</b> O = 6 · a² &nbsp; V = a³</p>
<p><b>Quader:</b> O = 2 · (a·b + a·c + b·c) &nbsp; V = a · b · c</p>
<p><b>Ohne Deckel:</b> eine Fläche weniger! Würfel: 5 · a²</p>
<p><b>Quadratische Pyramide:</b><br>
• Grundfläche G = a²<br>
• Mantel M = 2 · a · h<sub>a</sub> (4 Dreiecke)<br>
• Oberfläche O = G + M = a² + 2 · a · h<sub>a</sub><br>
• Volumen V = a² · h : 3</p>
<p><b>Achtung Pyramide:</b> O mit der <b>Seitenhöhe h<sub>a</sub></b>, V mit der <b>Körperhöhe h</b> und „: 3“. Fehlt eine Höhe: h<sub>a</sub> = √(h² + (a/2)²) &nbsp; h = √(h<sub>a</sub>² − (a/2)²)</p>
<p><b>Einheiten:</b> 1000 cm³ = 1 Liter, 1 dm³ = 1 Liter</p>`;
const GROUPS={wq:["Würfel und Quader","Würfel: O = 6 · a², V = a³. Quader: O = 2 · (ab + ac + bc), V = a · b · c."],
 rueck:["Rückwärts rechnen","Formel aufschreiben, Bekanntes einsetzen und umformen: a = ∛V beim Würfel, c = V : (a · b) beim Quader."],
 sach:["Sachaufgaben Würfel/Quader","Fläche (Farbe, Papier) → O, Inhalt (Wasser) → V. Ohne Deckel fehlt eine Fläche. 1000 cm³ = 1 Liter."],
 pyr:["Pyramide direkt","G = a², M = 2 · a · h_a, O = G + M. V = a² · h : 3 – das „: 3“ nicht vergessen!"],
 fang:["Die richtige Höhe wählen","Oberfläche → Seitenhöhe h_a. Volumen → Körperhöhe h."],
 pyth:["Pyramide mit Pythagoras","Zuerst die fehlende Höhe im Dreieck aus h, a/2 und h_a ausrechnen, dann in die Formel einsetzen."],
 zelt:["Sachaufgabe Zelt","Ohne Boden → nur der Mantel M = 2 · a · h_a. Zuerst h_a mit Pythagoras."]};
const PLAN=[["wq",3],["rueck",1],["aqua",1],["karton",1],["pyrO",1],["pyrV",1],["fang",1],["pyth",2],["zelt",1]];
const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[10,24,26]];
const U=()=>pick(["cm","dm","m"]);
const HA='h<sub>a</sub>';
const q2=u=>u+"²",q3=u=>u+"³";
/* (a/2, h, h_a) – beide Reihenfolgen der Katheten; ein Kathete ist immer durch 3 teilbar → V ganzzahlig */
function trip(){const [x,y,z]=pick(TRIP);return Math.random()<.5?[x,y,z]:[y,x,z]}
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


/* --- Aufgaben (wie auf den Übungsblättern 1 und 2) --- */
const GEN={
wq(){const u=U();
  if(Math.random()<.45){const a=pick([3,4,5,6,7,8,9,10,12,1.5,2.5,3.5]);const O=6*a*a,V=a*a*a;
    return {group:"wq",lead:"Würfel",svg:svgBox(true),
     q:`Ein Würfel hat die Kantenlänge <b>a = ${nf(a)} ${u}</b>. Berechne die Oberfläche <b>O</b> und das Volumen <b>V</b>.`,
     html:`O = {0} ${q2(u)}<br>V = {1} ${q3(u)}`,fields:[{kind:"num",ans:O,tol:0.01},{kind:"num",ans:V,tol:0.01}],
     sol:`O = ${nf(O,3)} ${q2(u)}, V = ${nf(V,3)} ${q3(u)}`,
     expl:`O = 6 · a² = 6 · ${nf(a)}² = 6 · ${nf(a*a,3)} = <b>${nf(O,3)} ${q2(u)}</b><br>V = a³ = ${nf(a)} · ${nf(a)} · ${nf(a)} = <b>${nf(V,3)} ${q3(u)}</b>`}}
  let a,b,c;do{a=R(3,14);b=R(2,10);c=pick([R(2,9),R(2,9),R(2,6)+0.5])}while(a===b||b===c||a===c);
  const ab=a*b,ac=a*c,bc=b*c,O=2*(ab+ac+bc),V=a*b*c;
  return {group:"wq",lead:"Quader",svg:svgBox(false),
   q:`Ein Quader hat die Kanten <b>a = ${a} ${u}</b>, <b>b = ${b} ${u}</b> und <b>c = ${nf(c)} ${u}</b>. Berechne die Oberfläche <b>O</b> und das Volumen <b>V</b>.`,
   html:`O = {0} ${q2(u)}<br>V = {1} ${q3(u)}`,fields:[{kind:"num",ans:O,tol:0.01},{kind:"num",ans:V,tol:0.01}],
   sol:`O = ${nf(O)} ${q2(u)}, V = ${nf(V)} ${q3(u)}`,
   expl:`O = 2 · (${a}·${b} + ${a}·${nf(c)} + ${b}·${nf(c)}) = 2 · (${ab} + ${nf(ac)} + ${nf(bc)}) = 2 · ${nf(ab+ac+bc)} = <b>${nf(O)} ${q2(u)}</b><br>V = ${a} · ${b} · ${nf(c)} = <b>${nf(V)} ${q3(u)}</b>`}},
rueck(){const u=U();const k=pick(["wV","wV","qV","wO"]);
  if(k==="wV"){const a=R(2,10),V=a**3;return {group:"rueck",lead:"Rückwärts: Würfel",svg:svgBox(true,"V"),
    q:`Ein Würfel hat das Volumen <b>V = ${V} ${q3(u)}</b>. Wie lang ist die Kante a?`,html:`a = {0} ${u}`,fields:[{kind:"num",ans:a}],sol:`a = ${a} ${u}`,
    expl:`V = a³ → a = ∛${V} = <b>${a} ${u}</b>, denn ${a} · ${a} · ${a} = ${V}.`}}
  if(k==="wO"){const a=R(2,12),O=6*a*a;return {group:"rueck",lead:"Rückwärts: Würfel",svg:svgBox(true,"O"),
    q:`Ein Würfel hat die Oberfläche <b>O = ${O} ${q2(u)}</b>. Wie lang ist die Kante a?`,html:`a = {0} ${u}`,fields:[{kind:"num",ans:a}],sol:`a = ${a} ${u}`,
    expl:`O = 6 · a² → a² = ${O} : 6 = ${a*a} → a = √${a*a} = <b>${a} ${u}</b>`}}
  let a,b,c;do{a=R(3,12);b=R(2,10);c=R(2,10)}while(a===b||b===c||a===c);const V=a*b*c;
  return {group:"rueck",lead:"Rückwärts: Quader",svg:svgBox(false,"V"),
   q:`Ein Quader hat das Volumen <b>V = ${V} ${q3(u)}</b>, <b>a = ${a} ${u}</b> und <b>b = ${b} ${u}</b>. Wie hoch ist er (c)?`,html:`c = {0} ${u}`,fields:[{kind:"num",ans:c}],sol:`c = ${c} ${u}`,
   expl:`V = a · b · c → c = V : (a · b) = ${V} : (${a} · ${b}) = ${V} : ${a*b} = <b>${c} ${u}</b>`}},
aqua(){const a=pick([40,50,60,80,100]),b=pick([20,25,30,40]),c=pick([30,40,50]);const f=c-pick([5,10]);
  const V=a*b*c,W=a*b*f;
  return {group:"sach",lead:"Sachaufgabe: Aquarium",svg:svgBox(false,"V"),
   q:`Ein Aquarium ist innen <b>${a} cm</b> lang, <b>${b} cm</b> breit und <b>${c} cm</b> hoch.<br>a) Wie viele Liter passen hinein, wenn es ganz voll ist?<br>b) Wie viele Liter sind es, wenn es nur bis <b>${f} cm</b> Höhe gefüllt wird?`,
   html:`a) {0} Liter<br>b) {1} Liter`,fields:[{kind:"num",ans:V/1000,tol:0.01},{kind:"num",ans:W/1000,tol:0.01}],
   sol:`a) ${nf(V/1000)} Liter, b) ${nf(W/1000)} Liter`,
   expl:`a) V = ${a} · ${b} · ${c} = ${V} cm³ = <b>${nf(V/1000)} Liter</b> (1000 cm³ = 1 Liter)<br>b) Wasserhöhe ${f} cm: V = ${a} · ${b} · ${f} = ${W} cm³ = <b>${nf(W/1000)} Liter</b>`}},
karton(){
  if(Math.random()<.55){const a=pick([10,12,15,20,25,30,40]);const F=5*a*a;
    return {group:"sach",lead:"Sachaufgabe: Karton ohne Deckel",svg:svgBox(true,"O"),
     q:`Ein würfelförmiger Karton mit <b>a = ${a} cm</b> hat <b>keinen Deckel</b>. Er wird außen rundherum und am Boden bemalt. Wie viel cm² müssen bemalt werden?`,
     html:`Fläche = {0} cm²`,fields:[{kind:"num",ans:F}],sol:`${F} cm²`,
     expl:`Ohne Deckel sind es nur <b>5</b> Quadrate statt 6:<br>5 · a² = 5 · ${a}² = 5 · ${a*a} = <b>${F} cm²</b>`}}
  let a,b,c;do{a=pick([20,25,30,40,50]);b=pick([10,15,20,25,30]);c=pick([5,8,10,12,15])}while(a===b||b===c);
  const F=a*b+2*(a*c+b*c);
  return {group:"sach",lead:"Sachaufgabe: Schachtel ohne Deckel",svg:svgBox(false,"O"),
   q:`Eine Schachtel (Quader) ohne Deckel ist <b>${a} cm</b> lang, <b>${b} cm</b> breit und <b>${c} cm</b> hoch. Wie viel cm² Karton braucht man dafür?`,
   html:`Fläche = {0} cm²`,fields:[{kind:"num",ans:F}],sol:`${F} cm²`,
   expl:`Ohne Deckel gibt es den Boden nur einmal, die Seiten zweimal:<br>a · b + 2 · (a · c + b · c) = ${a*b} + 2 · (${a*c} + ${b*c}) = ${a*b} + ${2*(a*c+b*c)} = <b>${F} cm²</b>`}},
pyrO(){const u=U();const a=R(3,12),ha=R(a,a+10);const G=a*a,M=2*a*ha,O=G+M;
  return {group:"pyr",lead:"Pyramide: G, M und O",svg:svgPyr("ha"),
   q:`Eine quadratische Pyramide hat die Grundkante <b>a = ${a} ${u}</b> und die Seitenhöhe <b>${HA} = ${ha} ${u}</b>. Berechne G, M und die Oberfläche O.`,
   html:`G = {0} ${q2(u)}<br>M = {1} ${q2(u)}<br>O = {2} ${q2(u)}`,fields:[{kind:"num",ans:G},{kind:"num",ans:M},{kind:"num",ans:O}],
   sol:`G = ${G}, M = ${M}, O = ${O} ${q2(u)}`,
   expl:`G = a² = ${a}² = <b>${G} ${q2(u)}</b><br>M = 2 · a · ${HA} = 2 · ${a} · ${ha} = <b>${M} ${q2(u)}</b><br>O = G + M = ${G} + ${M} = <b>${O} ${q2(u)}</b>`}},
pyrV(){const u=U();let a,h;do{a=R(3,12);h=R(4,15)}while((a*a*h)%3);const G=a*a,V=G*h/3;
  return {group:"pyr",lead:"Pyramide: Volumen",svg:svgPyr("h"),
   q:`Eine quadratische Pyramide hat die Grundkante <b>a = ${a} ${u}</b> und die Körperhöhe <b>h = ${h} ${u}</b>. Berechne das Volumen V.`,
   html:`V = {0} ${q3(u)}`,fields:[{kind:"num",ans:V}],sol:`V = ${V} ${q3(u)}`,
   expl:`G = ${a}² = ${G} ${q2(u)}<br>V = G · h : 3 = ${G} · ${h} : 3 = ${G*h} : 3 = <b>${V} ${q3(u)}</b>`}},
fang(){const u=U();const [p,h,ha]=trip();const a=2*p,O=a*a+2*a*ha,V=a*a*h/3;
  return {group:"fang",lead:"Pass auf: Welche Höhe?",svg:svgPyr("both"),
   q:`Von einer quadratischen Pyramide kennst du <b>a = ${a} ${u}</b>, <b>h = ${h} ${u}</b> und <b>${HA} = ${ha} ${u}</b>. Berechne O und V. <i>Pass auf, welche Höhe du wofür brauchst!</i>`,
   html:`O = {0} ${q2(u)}<br>V = {1} ${q3(u)}`,fields:[{kind:"num",ans:O},{kind:"num",ans:V}],sol:`O = ${O} ${q2(u)}, V = ${V} ${q3(u)}`,
   expl:`O mit ${HA}: O = a² + 2 · a · ${HA} = ${a*a} + 2 · ${a} · ${ha} = ${a*a} + ${2*a*ha} = <b>${O} ${q2(u)}</b><br>V mit h: V = a² · h : 3 = ${a*a} · ${h} : 3 = ${a*a*h} : 3 = <b>${V} ${q3(u)}</b>`}},
pyth(){const u=U();const [p,h,ha]=trip();const a=2*p,O=a*a+2*a*ha,V=a*a*h/3;
  if(Math.random()<.5)return {group:"pyth",lead:"Pyramide mit Pythagoras",svg:svgPyr("tri"),
   q:`Eine quadratische Pyramide hat <b>a = ${a} ${u}</b> und die Körperhöhe <b>h = ${h} ${u}</b>.<br>a) Berechne die Seitenhöhe ${HA}. &nbsp; b) Berechne O. &nbsp; c) Berechne V.`,
   html:`${HA} = {0} ${u}<br>O = {1} ${q2(u)}<br>V = {2} ${q3(u)}`,fields:[{kind:"num",ans:ha},{kind:"num",ans:O},{kind:"num",ans:V}],
   sol:`${HA} = ${ha} ${u}, O = ${O} ${q2(u)}, V = ${V} ${q3(u)}`,
   expl:`a) a/2 = ${p} → ${HA} = √(h² + (a/2)²) = √(${h}² + ${p}²) = √(${h*h} + ${p*p}) = √${ha*ha} = <b>${ha} ${u}</b><br>b) O = ${a*a} + 2 · ${a} · ${ha} = ${a*a} + ${2*a*ha} = <b>${O} ${q2(u)}</b><br>c) V = ${a*a} · ${h} : 3 = ${a*a*h} : 3 = <b>${V} ${q3(u)}</b>`};
  return {group:"pyth",lead:"Pyramide mit Pythagoras",svg:svgPyr("tri"),
   q:`Eine quadratische Pyramide hat <b>a = ${a} ${u}</b> und die Seitenhöhe <b>${HA} = ${ha} ${u}</b>.<br>a) Berechne die Körperhöhe h. &nbsp; b) Berechne das Volumen V.`,
   html:`h = {0} ${u}<br>V = {1} ${q3(u)}`,fields:[{kind:"num",ans:h},{kind:"num",ans:V}],sol:`h = ${h} ${u}, V = ${V} ${q3(u)}`,
   expl:`a) a/2 = ${p} → h = √(${HA}² − (a/2)²) = √(${ha}² − ${p}²) = √(${ha*ha} − ${p*p}) = √${h*h} = <b>${h} ${u}</b><br>b) V = a² · h : 3 = ${a*a} · ${h} : 3 = ${a*a*h} : 3 = <b>${V} ${q3(u)}</b>`}},
zelt(){const [p,h,ha]=pick([[1.5,2,2.5],[2,1.5,2.5],[1.2,1.6,2],[1.6,1.2,2],[0.9,1.2,1.5],[1.8,2.4,3]]);const a=2*p,M=2*a*ha;
  return {group:"zelt",lead:"Sachaufgabe: Zelt",svg:svgPyr("M"),
   q:`Ein Zelt hat die Form einer quadratischen Pyramide <b>ohne Boden</b>. Die Grundkante ist <b>a = ${nf(a)} m</b>, die Zelthöhe <b>h = ${nf(h)} m</b>. Wie viel m² Stoff braucht man für die 4 Seitenwände? <i>Tipp: Berechne zuerst ${HA}.</i>`,
   html:`${HA} = {0} m<br>M = {1} m²`,fields:[{kind:"num",ans:ha,tol:0.01},{kind:"num",ans:M,tol:0.01}],sol:`${HA} = ${nf(ha)} m, M = ${nf(M)} m²`,
   expl:`a/2 = ${nf(p)} m → ${HA} = √(${nf(h)}² + ${nf(p)}²) = √(${nf(h*h)} + ${nf(p*p)}) = √${nf(ha*ha)} = <b>${nf(ha)} m</b><br>Ohne Boden → nur der Mantel: M = 2 · a · ${HA} = 2 · ${nf(a)} · ${nf(ha)} = <b>${nf(M)} m²</b>`}}
};
