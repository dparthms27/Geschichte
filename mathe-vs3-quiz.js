/* Mathematik, 3. Klasse Volksschule – nutzt mathe4-quiz-engine.js */
const TOPICS={
 mix:["Alles gemischt",[["plus",1],["minus",1],["mal",1],["geteilt",1],["rest",1],["stelle",1],["runden",1],["laenge",1],["gewicht",1],["uhr",1],["umfang",1],["sach",1]]],
 plusminus:["Plus und Minus",[["plus",3],["minus",3],["ergaenzen",2],["schriftlich",2]]],
 malgeteilt:["Mal und Geteilt",[["mal",3],["geteilt",3],["rest",2],["zehnermal",1],["malgross",1]]],
 zahlen:["Zahlen bis 1000",[["stelle",2],["nachbar",2],["runden",2],["vergleich",2],["reihe",2]]],
 groessen:["Messen, Uhr und Geld",[["laenge",3],["gewicht",2],["liter",1],["uhr",2],["geld",2]]],
 formen:["Formen und Umfang",[["umfang",4],["form",3],["ecken",3]]],
 sach:["Sachaufgaben",[["sach",8]]]
};
let T=new URLSearchParams(location.search).get("t");if(!TOPICS[T])T="mix";
const KEY="vs3-"+T, PLAN=TOPICS[T][1];
const HELP=`<p><b>Stellenwerte:</b> 352 = 3 Hunderter, 5 Zehner, 2 Einer</p>
<p><b>Runden:</b> Bei 0, 1, 2, 3, 4 abrunden. Bei 5, 6, 7, 8, 9 aufrunden.</p>
<p><b>Rest:</b> 17 : 5 = 3, Rest 2, denn 3 · 5 = 15 und 15 + 2 = 17</p>
<p><b>Längen:</b> 1 km = 1000 m · 1 m = 10 dm = 100 cm · 1 cm = 10 mm</p>
<p><b>Gewichte:</b> 1 kg = 100 dag = 1000 g · 1 dag = 10 g · 1 t = 1000 kg</p>
<p><b>Liter:</b> 1 l = 1000 ml &nbsp; <b>Zeit:</b> 1 h = 60 min &nbsp; <b>Geld:</b> 1 € = 100 c</p>
<p><b>Umfang:</b> alle Seiten zusammenzählen. Quadrat: 4 · a</p>`;
const GROUPS={add:["Plus und Minus","Rechne Schritt für Schritt: zuerst die Hunderter, dann die Zehner, dann die Einer."],
 mal:["Mal und Geteilt","Übe die Einmaleins-Reihen. Bei Geteilt hilft die Umkehraufgabe mit Mal."],
 zahl:["Zahlen bis 1000","Denk an Hunderter, Zehner und Einer."],
 mass:["Messen, Uhr und Geld","Schau in den Spickzettel: Wie viele kleine Einheiten sind eine große?"],
 form:["Formen und Umfang","Umfang heißt: einmal ganz außen herum."],
 sach:["Sachaufgaben","Lies zweimal. Was weißt du? Was wird gefragt?"]};

const num=ans=>({kind:"num",ans});
const zahl=(group,lead,html,ans,expl,sol,q,svg)=>({group,lead,html,q,svg,fields:[num(ans)],sol:sol??String(ans),expl});
const wahl=(group,lead,q,opts,ans,expl,svg)=>({group,lead,q,svg,choice:{opts,ans},sol:ans,expl});
const col=(a,op,b)=>`<div style="display:inline-block;text-align:right;font-family:ui-monospace,Consolas,monospace;font-size:1.7rem;line-height:1.3;letter-spacing:.15em">${a}<br><span style="display:inline-block;border-bottom:3px solid currentColor">${op} ${b}</span></div>`;
const rect=(a,b,w,h)=>`<svg viewBox="0 0 320 180" role="img" aria-label="Rechteck"><rect class="rect" x="${(320-w)/2-25}" y="34" width="${w}" height="${h}"/><text x="${160-25}" y="24" text-anchor="middle">${a}</text><text x="${(320+w)/2-17}" y="${34+h/2+6}">${b}</text></svg>`;

const GEN={
plus(){const a=R(115,690),b=R(23,999-a);const h=Math.floor(b/100)*100,z=Math.floor(b%100/10)*10,e=b%10;
 return zahl("add","Plus-Rechnung",`${a} + ${b} = {0}`,a+b,`Schritt für Schritt: ${[h,z,e].filter(x=>x).reduce((s,x)=>{s.t.push(`${s.v} + ${x} = ${s.v+x}`);s.v+=x;return s},{v:a,t:[]}).t.join(", ")}`)},
minus(){const a=R(230,999),b=R(23,a-15);const h=Math.floor(b/100)*100,z=Math.floor(b%100/10)*10,e=b%10;
 return zahl("add","Minus-Rechnung",`${a} − ${b} = {0}`,a-b,`Schritt für Schritt: ${[h,z,e].filter(x=>x).reduce((s,x)=>{s.t.push(`${s.v} − ${x} = ${s.v-x}`);s.v-=x;return s},{v:a,t:[]}).t.join(", ")}`)},
ergaenzen(){const z=pick([100,500,900,999]),a=R(12,z-7);return zahl("add","Ergänzen",`${a} + {0} = ${z}`,z-a,`Umkehraufgabe: ${z} − ${a} = ${z-a}`)},
schriftlich(){const plus=Math.random()<.5;let a,b;if(plus){a=R(124,650);b=R(115,999-a)}else{a=R(420,987);b=R(115,a-100)}const r=plus?a+b:a-b;
 return zahl("add","Schriftlich rechnen","Ergebnis: {0}",r,`${a} ${plus?"+":"−"} ${b} = ${r}. Beginne immer bei den Einern (ganz rechts).`,null,col(a,plus?"+":"−",b))},
mal(){const a=R(2,10),b=R(2,10);return zahl("mal","Einmaleins",`${a} · ${b} = {0}`,a*b,`${Array(a).fill(b).join(" + ")} = ${a*b}`)},
geteilt(){const a=R(2,10),b=R(2,10);return zahl("mal","Geteilt",`${a*b} : ${b} = {0}`,a,`Umkehraufgabe: ${a} · ${b} = ${a*b}`)},
rest(){const d=R(2,9),q=R(2,9),r=R(1,d-1),n=q*d+r;return {group:"mal",lead:"Teilen mit Rest",html:`${n} : ${d} = {0} Rest {1}`,fields:[num(q),num(r)],sol:`${q} Rest ${r}`,expl:`${q} · ${d} = ${q*d} und ${q*d} + ${r} = ${n}`}},
zehnermal(){const a=R(2,9),b=R(2,9);return zahl("mal","Mal mit Zehnern",`${a} · ${b*10} = {0}`,a*b*10,`${a} · ${b} = ${a*b}, dann eine Null dazu: ${a*b*10}`)},
malgross(){const b=R(2,6),a=R(112,Math.floor(999/b));return zahl("mal","Große Mal-Rechnung",`${a} · ${b} = {0}`,a*b,`Hunderter, Zehner, Einer einzeln: ${Math.floor(a/100)*100*b} + ${Math.floor(a%100/10)*10*b} + ${a%10*b} = ${a*b}`)},
stelle(){const h=R(1,9),z=R(0,9),e=R(0,9),n=100*h+10*z+e;if(Math.random()<.5)return zahl("zahl","Welche Zahl ist das?",`Zahl: {0}`,n,`${h} Hunderter = ${h*100}, ${z} Zehner = ${z*10}, ${e} Einer = ${e}`,null,`<b>${h} H, ${z} Z, ${e} E</b>`);
 return {group:"zahl",lead:"Zahl zerlegen",html:`${n} = {0} H {1} Z {2} E`,fields:[num(h),num(z),num(e)],sol:`${h} H ${z} Z ${e} E`,expl:`${n} = ${h*100} + ${z*10} + ${e}`}},
nachbar(){const n=R(101,989);if(Math.random()<.5)return {group:"zahl",lead:"Vorgänger und Nachfolger",html:`{0} &lt; ${n} &lt; {1}`,fields:[num(n-1),num(n+1)],sol:`${n-1} und ${n+1}`,expl:"Der Vorgänger ist um 1 kleiner, der Nachfolger um 1 größer."};
 const v=Math.floor(n/10)*10,m=n%10?n:n+3,u=Math.floor(m/10)*10;return {group:"zahl",lead:"Nachbarzehner",html:`{0} &lt; ${m} &lt; {1}`,fields:[num(u),num(u+10)],sol:`${u} und ${u+10}`,expl:`${m} liegt zwischen ${u} und ${u+10}.`}},
runden(){const n=R(111,944),s=pick([10,100]),r=Math.round(n/s)*s,w=s===10?"Zehner":"Hunderter",d=s===10?n%10:Math.floor(n/10)%10;
 return zahl("zahl","Runden",`${n} ≈ {0}`,r,`Schau auf die ${s===10?"Einer":"Zehner"}-Stelle: ${d} → ${d>=5?"aufrunden":"abrunden"}.`,null,`Runde auf <b>${w}</b>.`)},
vergleich(){const a=R(102,987);let b=pick([a,R(100,999),+String(a).split("").reverse().join("")]);const s=a<b?"<":a>b?">":"=";const t={"<":"&lt; (kleiner)",">":"&gt; (größer)","=":"= (gleich)"};
 return wahl("zahl","Vergleichen",`Welches Zeichen passt? <b>${a} ◯ ${b}</b>`,Object.values(t),t[s],`Vergleiche zuerst die Hunderter, dann die Zehner, dann die Einer.`)},
reihe(){const s=pick([2,5,10,20,25,50,100]),up=Math.random()<.6,a=up?R(1,999-5*s):R(5*s,999),x=[0,1,2,3,4,5].map(i=>a+(up?1:-1)*i*s);
 return {group:"zahl",lead:"Zahlenreihe",q:"Wie geht es weiter?",html:`${x.slice(0,4).join(", ")}, {0}, {1}`,fields:[num(x[4]),num(x[5])],sol:`${x[4]}, ${x[5]}`,expl:`Immer ${up?"+":"−"} ${s}.`}},
laenge(){const [g,k,f]=pick([["m","cm",100],["cm","mm",10],["m","dm",10],["dm","cm",10]]),a=R(2,9),t=pick([0,1]);
 if(t){const b=R(1,f-1);return zahl("mass","Längen umwandeln",`${a} ${g} ${b} ${k} = {0} ${k}`,a*f+b,`1 ${g} = ${f} ${k}. Also ${a*f} ${k} + ${b} ${k}.`,`${a*f+b} ${k}`)}
 return zahl("mass","Längen umwandeln",`${a} ${g} = {0} ${k}`,a*f,`1 ${g} = ${f} ${k}`,`${a*f} ${k}`)},
gewicht(){const [g,k,f]=pick([["kg","dag",100],["dag","g",10],["kg","g",1000],["t","kg",1000]]),a=R(2,9);
 if(f===1000){const x=pick([100,200,250,300,400,500,600,700,750,800,900]);return zahl("mass","Gewichte",`${x} ${k} + {0} ${k} = 1 ${g}`,1000-x,`1 ${g} = 1000 ${k}, und 1000 − ${x} = ${1000-x}`,`${1000-x} ${k}`)}
 return zahl("mass","Gewichte",`${a} ${g} = {0} ${k}`,a*f,`1 ${g} = ${f} ${k}`,`${a*f} ${k}`)},
liter(){const x=pick([100,200,250,300,500,600,750,800]);return zahl("mass","Liter und Milliliter",`${x} ml + {0} ml = 1 l`,1000-x,`1 l = 1000 ml`,`${1000-x} ml`)},
uhr(){const h=R(7,17),m=R(0,11)*5,d=pick([10,15,20,25,30,40,45,50]),e=h*60+m+d,H=Math.floor(e/60),M=e%60,p=x=>String(x).padStart(2,"0");
 return {group:"mass",lead:"Uhrzeit",q:`Es ist <b>${h}:${p(m)} Uhr</b>. Wie spät ist es <b>${d} Minuten</b> später?`,html:"{0} : {1} Uhr",fields:[num(H),num(M)],sol:`${H}:${p(M)} Uhr`,expl:`Zähle ${d} Minuten weiter. 60 Minuten sind 1 Stunde.`}},
geld(){const s=pick([5,10,20,50]),p=R(1,s-1),c=pick([0,20,50,80]),r=s*100-p*100-c,eu=Math.floor(r/100),ct=r%100,pr=c?`${p} € ${c} c`:`${p} €`;
 return {group:"mass",lead:"Wechselgeld",q:`Du zahlst <b>${pr}</b> mit einem <b>${s}-Euro-Schein</b>. Wie viel bekommst du zurück?`,html:"{0} € {1} c",fields:[num(eu),num(ct)],sol:`${eu} € ${ct} c`,expl:`${s} € − ${pr} = ${eu} € ${ct} c`}},
umfang(){if(Math.random()<.4){const a=R(3,25);return zahl("form","Umfang Quadrat","u = {0} cm",4*a,`4 gleich lange Seiten: 4 · ${a} = ${4*a}`,`${4*a} cm`,"Wie groß ist der Umfang des Quadrats?",rect(a+" cm",a+" cm",110,110))}
 const b=R(3,12),a=b+R(2,15);return zahl("form","Umfang Rechteck","u = {0} cm",2*a+2*b,`${a} + ${b} + ${a} + ${b} = ${2*a+2*b}`,`${2*a+2*b} cm`,"Wie groß ist der Umfang des Rechtecks?",rect(a+" cm",b+" cm",190,100))},
form(){const F=["Quadrat","Rechteck","Dreieck","Kreis","Würfel","Quader","Kugel","Zylinder","Kegel","Pyramide"];
 const [t,a,n]=pick([["Ich habe 4 gleich lange Seiten und 4 rechte Winkel und bin flach.","Quadrat"],["Ich habe 3 Ecken und 3 Seiten.","Dreieck"],["Ich bin flach und rund und habe keine Ecke.","Kreis"],["Alle meine 6 Flächen sind gleich große Quadrate.","Würfel"],["Ich bin ein Körper und kann in jede Richtung rollen.","Kugel"],["Eine Konservendose hat meine Form.","Zylinder"],["Eine Schuhschachtel hat meine Form.","Quader"],["Eine spitze Eistüte hat meine Form.","Kegel"],["Ich habe unten ein Quadrat und oben eine Spitze.","Pyramide"],["Ich habe 4 rechte Winkel, je 2 Seiten sind gleich lang: 2 lange und 2 kurze.","Rechteck"]]);
 return wahl("form","Wer bin ich?",t,[a,...shuffle(F.filter(x=>x!==a)).slice(0,3)],a,`Gesucht war: ${a}.`)},
ecken(){const [k,w,n]=pick([["Würfel","Ecken",8],["Würfel","Kanten",12],["Würfel","Flächen",6],["Quader","Ecken",8],["Quader","Kanten",12],["Quader","Flächen",6],["Dreieck","Ecken",3],["Rechteck","rechte Winkel",4],["Quadrat","Seiten",4]]);
 return zahl("form","Zählen",`Anzahl: {0}`,n,`${k}: ${n} ${w}.`,null,`Wie viele <b>${w}</b> hat ein ${k}?`)},
sach(){const n=pick(["Lena","Jonas","Mia","David","Sara","Paul","Amir","Emma"]);const a=R(3,9),b=R(3,9),c=R(120,480),d=R(35,110);
 const [q,r,u,x]=pick([
 [`In der Schule stehen ${a} Kisten mit je ${b} Äpfeln. Wie viele Äpfel sind das?`,a*b,"Äpfel",`${a} · ${b} = ${a*b}`],
 [`${n} verteilt ${a*b} Sticker gerecht an ${a} Kinder. Wie viele Sticker bekommt jedes Kind?`,b,"Sticker",`${a*b} : ${a} = ${b}`],
 [`${n} hat ${c} Seiten im Buch. ${d} Seiten sind schon gelesen. Wie viele fehlen noch?`,c-d,"Seiten",`${c} − ${d} = ${c-d}`],
 [`Im Zug sitzen ${c} Menschen. In Linz steigen ${d} ein. Wie viele sind es jetzt?`,c+d,"Menschen",`${c} + ${d} = ${c+d}`],
 [`${n} kauft ${a} Hefte. Jedes kostet ${b*10} Cent. Wie viel Cent kostet das zusammen?`,a*b*10,"c",`${a} · ${b*10} = ${a*b*10}`],
 [`Die Klasse sammelt ${c} Kastanien, ${d} mehr als die Nachbarklasse. Wie viele hat die Nachbarklasse?`,c-d,"Kastanien",`${c} − ${d} = ${c-d}`],
 [`${n} hat ${c} € gespart und bekommt zum Geburtstag ${d} €. Dann kauft ${n} ein Rad um ${d+50} €. Wie viel Geld bleibt?`,c-50,"€",`${c} + ${d} = ${c+d}, dann ${c+d} − ${d+50} = ${c-50}`],
 [`${a*b+2} Kinder machen einen Ausflug. In jede Gondel passen ${a} Kinder. Wie viele Gondeln braucht man?`,Math.ceil((a*b+2)/a),"Gondeln",`${a*b+2} : ${a} = ${Math.floor((a*b+2)/a)} Rest ${(a*b+2)%a}. Auch die restlichen Kinder brauchen eine Gondel.`]]);
 return zahl("sach","Sachaufgabe",`{0} ${u}`,r,x,`${r} ${u}`,q)}
};
