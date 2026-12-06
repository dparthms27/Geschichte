const $=s=>document.querySelector(s);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const nf=(x,d=2)=>{let s=String(+(+x).toFixed(d)).replace(".",",");if(s.startsWith("-"))s="−"+s.slice(1);return s};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* ---------- Terme: Parser für Polynome ---------- */
function pKey(m){return Object.keys(m).sort().map(v=>m[v]>1?v+"^"+m[v]:v).join("*")}
function clean(r){for(const [k,t] of r){t.c=Math.round(t.c*1e9)/1e9;if(Math.abs(t.c)<1e-9)r.delete(k)}return r}
function pc(c){return clean(new Map([["",{c,m:{}}]]))}
function pv(v,e=1){return new Map([[pKey({[v]:e}),{c:1,m:{[v]:e}}]])}
function padd(a,b,s=1){const r=new Map();for(const [k,t] of a)r.set(k,{c:t.c,m:t.m});for(const [k,t] of b){const e=r.get(k);r.set(k,{c:(e?e.c:0)+s*t.c,m:t.m})}return clean(r)}
function pmul(a,b){const r=new Map();for(const [,x] of a)for(const [,y] of b){const m={...x.m};for(const v in y.m)m[v]=(m[v]||0)+y.m[v];const k=pKey(m);const e=r.get(k);r.set(k,{c:(e?e.c:0)+x.c*y.c,m})}return clean(r)}
function ppow(a,n){let r=pc(1);for(let i=0;i<n;i++)r=pmul(r,a);return r}
function peq(a,b){if(a.size!==b.size)return false;for(const [k,t] of a){const u=b.get(k);if(!u||Math.abs(u.c-t.c)>1e-6)return false}return true}
function peval(p,vals){let s=0;for(const [,t] of p){let x=t.c;for(const v in t.m)x*=Math.pow(vals[v],t.m[v]);s+=x}return Math.round(s*1e9)/1e9}
function norm(s){return s.replace(/\s+/g,"").replace(/[−–—]/g,"-").replace(/[·×⋅•]/g,"*").replace(/,/g,".").replace(/²/g,"^2").replace(/³/g,"^3").replace(/⁴/g,"^4").replace(/[\[{]/g,"(").replace(/[\]}]/g,")")}
function parsePoly(str){const s=norm(str);let i=0;if(!s)throw 0;
  const peek=()=>s[i];
  function expr(){let sign=1;if(peek()==="+"||peek()==="-"){sign=peek()==="-"?-1:1;i++}let r=term();if(sign<0)r=pmul(pc(-1),r);
    while(peek()==="+"||peek()==="-"){const g=s[i++];r=padd(r,term(),g==="-"?-1:1)}return r}
  function term(){let r=factor();while(i<s.length){const c=peek();if(c==="*"){i++;r=pmul(r,factor())}else if(/[0-9.a-zA-Z(]/.test(c))r=pmul(r,factor());else break}return r}
  function factor(){let b=primary();if(peek()==="^"){i++;const m=s.slice(i).match(/^\d/);if(!m)throw 0;i+=1;b=ppow(b,+m[0])}return b}
  function primary(){const c=peek();if(c===undefined)throw 0;
    if(c==="("){i++;const r=expr();if(peek()!==")")throw 0;i++;return r}
    if(c==="-"){i++;return pmul(pc(-1),factor())}
    const m=s.slice(i).match(/^\d+(\.\d+)?/);if(m){i+=m[0].length;return pc(parseFloat(m[0]))}
    if(/[a-zA-Z]/.test(c)){i++;const v=c.toLowerCase();const d=s.slice(i).match(/^\d/);if(d&&s[i-2]!=="^"){i++;return pv(v,+d[0])}return pv(v)}
    throw 0}
  const r=expr();if(i!==s.length)throw 0;return r}
function countSummands(v){const s=norm(v);let n=s?1:0;for(let i=1;i<s.length;i++)if((s[i]==="+"||s[i]==="-")&&!"*^(".includes(s[i-1]))n++;return n}
function pretty(plain){let o="";const s=plain;for(let i=0;i<s.length;i++){const c=s[i];
  if((c==="+"||c==="-")&&i>0&&s[i-1]!=="("&&s[i-1]!=="*")o+=c==="+"?" + ":" − ";else if(c==="-")o+="−";
  else if(c==="*")o+=" · ";else if(c==="^"){o+="<sup>"+s[i+1]+"</sup>";i++}else if(c===".")o+=",";else o+=c}return o}
function polyPlain(p,order){const es=[...p.values()];const rank=t=>{const vs=Object.keys(t.m);if(!vs.length)return 1e6;const v=vs.sort((a,b)=>order.indexOf(a)-order.indexOf(b))[0];return order.indexOf(v)*100-t.m[v]*10+vs.length};
  es.sort((a,b)=>rank(a)-rank(b));if(!es.length)return "0";
  return es.map((t,i)=>{const vs=Object.keys(t.m).sort((a,b)=>order.indexOf(a)-order.indexOf(b)).map(v=>v+(t.m[v]>1?"^"+t.m[v]:"")).join("");const ac=Math.abs(t.c);
    const co=vs&&ac===1?"":String(+ac.toFixed(4));return (t.c<0?"-":(i?"+":""))+co+vs}).join("")}
const polyStr=(p,order)=>pretty(polyPlain(p,order));

/* ---------- Antwort prüfen ---------- */
function okField(f,v){v=v.trim();
  if(f.kind==="num"){const x=parseFloat(v.replace(/\s/g,"").replace(/[−–]/g,"-").replace(",","."));if(!isFinite(x)||!/^[\s\d,.\-−–+]+$/.test(v))return {retry:true,msg:"Bitte gib eine Zahl ein (Komma ist erlaubt)."};return {ok:Math.abs(x-f.ans)<=(f.tol||1e-6)}}
  if(f.kind==="term"){let p;try{p=parsePoly(v)}catch(e){return {retry:true,msg:"Diese Eingabe kann ich nicht lesen. Schreib z. B. 5x + 2y oder 3a². Prüfe auch die Klammern."}}
    if(!peq(p,f.ans))return {ok:false};
    if(/[()]/.test(norm(v))||countSummands(v)>Math.max(1,f.ans.size))return {ok:false,msg:"Dein Term stimmt zwar, ist aber noch nicht fertig vereinfacht."};
    return {ok:true}}
  return {ok:false}}

/* ---------- Eine Aufgabe anzeigen ---------- */
let lastFocus=null;
function render(box,t,done){box.innerHTML="";const ex=el("div","ex");ex.append(el("div","tag",t.lead));
  if(t.svg){const f=el("div","fig");f.innerHTML=t.svg;ex.append(f)}
  if(t.q){const q=el("p","q");q.innerHTML=t.q;ex.append(q)}
  let inputs=[];
  if(t.html){const mx=el("div","mx");let h=t.html;(t.fields||[]).forEach((f,i)=>{h=h.replace(`{${i}}`,`<input data-i="${i}" class="${f.kind==="term"?"w2":""}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="${f.kind==="term"?"text":"decimal"}" aria-label="Antwortfeld">`)});mx.innerHTML=h;ex.append(mx);inputs=[...mx.querySelectorAll("input")];
    inputs.forEach(i=>i.addEventListener("focus",()=>lastFocus=i));
    if(t.fields.some(f=>f.kind==="term")){const k=el("div","kbd");k.append(el("span",null,"Hochzahl:"));["²","³"].forEach(s=>{const b=el("button","key",s);b.type="button";b.addEventListener("mousedown",e=>e.preventDefault());
      b.onclick=()=>{const inp=(lastFocus&&inputs.includes(lastFocus))?lastFocus:inputs[0];if(inp.readOnly)return;const a=inp.selectionStart??inp.value.length,z=inp.selectionEnd??a;inp.value=inp.value.slice(0,a)+s+inp.value.slice(z);inp.focus();inp.setSelectionRange(a+1,a+1)};k.append(b)});
      k.append(el("span",null,"z. B. 5x + 2y oder 3a²"));ex.append(k)}}
  let chosen=null,cbox=null;
  if(t.choice){cbox=el("div","choice");shuffle([...t.choice.opts]).forEach(o=>{const b=el("button","card");b.type="button";b.innerHTML=o;b._o=o;
    b.onclick=()=>{if(st.checked)return;chosen=o;cbox.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));if(inputs.every(i=>i.value.trim()))check()};cbox.append(b)});ex.append(cbox)}
  const msg=el("div","note");msg.setAttribute("aria-live","polite");const fb=el("div");ex.append(msg,fb);box.append(ex);
  const st={checked:false};
  function check(){if(st.checked)return;msg.textContent="";
    const empty=inputs.find(i=>!i.value.trim());if(empty){empty.focus();msg.textContent="Bitte trag zuerst eine Antwort ein.";return}
    if(t.choice&&!chosen){msg.textContent="Bitte wähle noch eine Antwort aus.";return}
    const res=inputs.map(i=>okField(t.fields[+i.dataset.i],i.value));const rt=res.find(x=>x.retry);if(rt){msg.textContent=rt.msg;return}
    st.checked=true;let ok=true,extra="";
    inputs.forEach((inp,k)=>{inp.classList.add(res[k].ok?"ok":"bad");inp.readOnly=true;if(!res[k].ok)ok=false;if(res[k].msg)extra+=res[k].msg+" "});
    if(t.choice){if(chosen!==t.choice.ans)ok=false;cbox.querySelectorAll("button").forEach(b=>{b.disabled=true;if(b._o===t.choice.ans)b.classList.add("right")})}
    if(!ok)ex.classList.add("wrong");
    const d=el("div","expl "+(ok?"good":"bad"));
    d.innerHTML=`<b class="${ok?"good":"bad"}">${ok?pick(["Richtig!","Super!","Stark!","Genau!","Perfekt!"]):"Leider nicht."}</b> ${extra}${ok?"":"Richtig ist: <b>"+t.sol+"</b><br>"}${t.expl}`;fb.append(d);done(ok)}
  inputs.forEach((inp,i)=>inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();e.stopPropagation();if(st.checked)return;if(i<inputs.length-1&&!inputs[i+1].value)inputs[i+1].focus();else check()}}));
  if(inputs[0])setTimeout(()=>inputs[0].focus({preventScroll:true}),60);
  return {check,st}}

/* ---------- Quiz-Ablauf ---------- */
const N=PLAN.reduce((s,p)=>s+p[1],0);
let Q=null;
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),1600)}
function best(){try{return JSON.parse(store.get(KEY+"-best"))||null}catch(e){return null}}
function startScreen(){const A=$("#app");A.innerHTML="";const b=best();
  A.innerHTML=`<h2>Bereit für dein Quiz?</h2><ul class="how"><li><b>${N} Aufgaben</b> – bei jedem Start werden neue Aufgaben gewürfelt.</li><li>Richtige Antworten bringen <b>⭐ Punkte</b>. Ab 3 richtigen hintereinander brennt deine <b>🔥 Serie</b> und du bekommst Bonuspunkte.</li><li>Am Ende bekommst du deine Note von <b>A</b> (beste) bis <b>E</b> und siehst, was du schon gut kannst.</li></ul>`;
  const l=el("label","nm","Dein Vorname:");const nm=el("input");nm.value=store.get("quiz-name")||"";nm.autocomplete="given-name";l.append(nm);A.append(l);
  if(b)A.append(el("p","who",`Dein Rekord auf diesem Gerät: ⭐ ${b.xp} Punkte, beste Note ${b.grade}`));
  const t=el("div","tools");const s=el("button","btn big","Quiz starten");s.onclick=()=>{store.set("quiz-name",nm.value.trim());newQuiz()};t.append(s);A.append(t);
  nm.addEventListener("keydown",e=>{if(e.key==="Enter")s.click()});
  A.append(spick())}
function spick(){const d=el("details","spick");d.innerHTML=`<summary>📒 Spickzettel: Das musst du wissen</summary>${HELP}`;return d}
function newQuiz(){const plan=shuffle(PLAN.flatMap(([k,n])=>Array(n).fill(k)));
  Q={tasks:plan.map(k=>{const t=GEN[k]();t.key=k;return t}),i:0,right:0,xp:0,streak:0,bestStreak:0,log:[]};quizScreen()}
function quizScreen(){const A=$("#app");A.innerHTML="";
  const hud=el("div","hud");const pos=el("span","chip");const r=el("div","r");const xp=el("span","chip");const fire=el("span","chip fire");r.append(xp,fire);hud.append(pos,r);
  const pg=el("div","progress");const bar=el("div");pg.append(bar);const box=el("div");const tools=el("div","tools");const bc=el("button","btn","Prüfen"),bn=el("button","btn","Weiter");tools.append(bc,bn);
  A.append(hud,pg,box,tools,spick());
  function upd(){pos.textContent=`Aufgabe ${Math.min(Q.i+1,N)} von ${N}`;xp.textContent=`⭐ ${Q.xp}`;fire.textContent=Q.streak>=3?`${"🔥".repeat(Math.min(Q.streak-2,5))} ${Q.streak}er-Serie`:`🔥 Serie: ${Q.streak}`;fire.classList.toggle("hot",Q.streak>=3);bar.style.width=(Q.i/N*100)+"%"}
  let cur=null;
  function show(){bn.hidden=true;bc.hidden=false;upd();const t=Q.tasks[Q.i];
    cur=render(box,t,ok=>{let gain=0;if(ok){Q.right++;Q.streak++;Q.bestStreak=Math.max(Q.bestStreak,Q.streak);gain=10+(Q.streak>=3?5:0)+(Q.streak>=5?5:0);Q.xp+=gain;
        const m={3:"🔥 3 richtig in Folge – Bonus!",5:"🔥🔥 5er-Serie – du bist on fire!",8:"🚀 8er-Serie – unglaublich!",12:"👑 Alles richtig!"}[Q.streak];toast(m||`+${gain} ⭐`)}
      else Q.streak=0;
      Q.log.push({g:t.group,ok,lead:t.lead,q:(t.q||"")+(t.html?" "+t.html.replace(/\{\d\}/g,"___"):""),sol:t.sol});
      Q.i++;upd();bc.hidden=true;bn.hidden=false;bn.textContent=Q.i>=N?"Zum Ergebnis 🏁":"Weiter →";bn.focus({preventScroll:true})})}
  bc.onclick=()=>cur.check();bn.onclick=()=>{if(Q.i>=N)result();else{show();window.scrollTo({top:$("#app").offsetTop-10,behavior:"smooth"})}};
  A.addEventListener("keydown",e=>{if(e.key==="Enter"&&cur&&cur.st.checked&&e.target.tagName!=="BUTTON"){e.preventDefault();bn.click()}});
  show()}
function gradeOf(p){return p>=90?"A":p>=75?"B":p>=60?"C":p>=50?"D":"E"}
const GTEXT={A:"Ausgezeichnet! Das kannst du richtig sicher.",B:"Gut gemacht! Nur noch wenige Fehler.",C:"Befriedigend – vieles klappt schon, ein paar Sachen musst du noch üben.",D:"Knapp geschafft – wiederhole die Bereiche unten.",E:"Das sitzt noch nicht – schau dir den Spickzettel an und versuch es gleich nochmal!"};
function result(){const A=$("#app");A.innerHTML="";const p=Math.round(Q.right/N*100);const g=gradeOf(p);
  const b=best();if(!b||Q.xp>b.xp||g<b.grade)store.set(KEY+"-best",JSON.stringify({xp:Math.max(Q.xp,b?b.xp:0),grade:b&&b.grade<g?b.grade:g}));
  const R0=el("div","result");const name=store.get("quiz-name");const now=new Date();
  R0.innerHTML=`<p class="who">${name?esc(name)+" · ":""}${document.title} · ${now.toLocaleDateString("de-AT")} ${now.toLocaleTimeString("de-AT",{hour:"2-digit",minute:"2-digit"})}</p>
  <div class="grade g${g}" aria-label="Note ${g}">${g}</div><p class="gtext">${GTEXT[g]}</p>
  <div class="stats"><span class="chip">✔ ${Q.right} von ${N} richtig (${p} %)</span><span class="chip">⭐ ${Q.xp} Punkte</span><span class="chip fire">🔥 beste Serie: ${Q.bestStreak}</span></div>
  ${b&&Q.xp>b.xp?'<p class="gtext">🎉 Neuer Punkterekord!</p>':""}`;
  const gr=el("div","groups");gr.append(el("h2",null,"Was kannst du schon?"));
  Object.entries(GROUPS).forEach(([k,[label,tip]])=>{const L=Q.log.filter(x=>x.g===k);if(!L.length)return;const r=L.filter(x=>x.ok).length;const q=r/L.length;
    const d=el("div","grp");d.innerHTML=`<div class="top"><span>${q>=.8?"✅":q>=.5?"🟡":"🔴"} ${label}</span><span>${r} / ${L.length}</span></div><div class="bar"><i class="${q<.5?"lo":""}" style="width:${Math.max(4,q*100)}%"></i></div>${q<.8?`<p class="tip">💡 ${tip}</p>`:""}`;gr.append(d)});
  R0.append(gr);
  const wr=Q.log.filter(x=>!x.ok);if(wr.length){const rv=el("div","review");rv.append(el("h3",null,"Deine Fehler – so wäre es richtig:"));wr.forEach(x=>{const d=el("div","rv");d.innerHTML=`<div class="rq">${x.lead}: ${x.q}</div><div>→ <b>${x.sol}</b></div>`;rv.append(d)});R0.append(rv)}
  const t=el("div","tools");t.style.justifyContent="center";const n=el("button","btn big","Neues Quiz mit neuen Aufgaben");n.onclick=newQuiz;const h=el("button","btn ghost","Zum Start");h.onclick=startScreen;t.append(n,h);R0.append(t);
  R0.append(el("p","who","Tipp: Mach einen Screenshot von deiner Note, wenn du sie herzeigen willst."));
  A.append(R0);window.scrollTo({top:0,behavior:"smooth"})}
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
startScreen();
