// Ketch : accueil, séance de révision, pages de thème. Le contenu est dans themes/.
{
const $=i=>document.getElementById(i),THEMES=window.KETCH,theme=Object.fromEntries(THEMES.map(t=>[t.id,t])),GROUPS=["verbs","words","sentences"];
const mixed=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

// ---------- textes ----------
const T={
fr:{back:"Retour",review:"Réviser",start:"Commencer",due:(n,s)=>n+(n>1?" éléments à revoir":" élément à revoir")+". Séance de "+s+(s>1?" questions.":" question."),first:"10 questions pour commencer, avec les verbes irréguliers.",fresh:"Rien à revoir aujourd'hui. La séance te propose de nouvelles questions.",calm:"Rien à revoir aujourd'hui. Choisis un thème pour continuer.",verbs:"Verbes",words:"Mots",sentences:"Phrases",ofk:(n,t)=>n+" / "+t,duek:n=>n+" à revoir",
do:"S'exercer",rule:"Règle",list:"Liste",left:n=>n+(n>1?" questions restantes":" question restante"),known:(n,t)=>n+(n>1?" sues":" sue")+" sur "+t,
past:"Prétérit",perf:"Parfait",mine:"Ta phrase",claude:"Phrase écrite par Claude",own:"Mettre ma propre phrase",exl:"Ma phrase",exp:"Écris ou colle ta phrase ici",other:"Autres significations",hint:"Touche la carte pour la retourner",flip:"Voir la signification",again:"À revoir",ok:"Je sais",undo:"Annuler",say:"Écouter",mix:"Mélanger",next:"Suivant",
right:"Juste : ",wrong:"Faux, c'est ",comes:"Cette question reviendra dans un instant.",gap:"préposition manquante",
todo:"À apprendre",got:"Su",miss:"À revoir",find:"Chercher un verbe",findp:"Chercher un verbe ou une traduction",none:"Aucun résultat.",
done:"C'est tout pour aujourd'hui",donep:"Ce que tu sais reviendra au bon moment.",all:"Tout revoir",recap:"Bilan",score:(g,t)=>g+" sur "+t,good:"Sans faute !",errs:"À retenir",more:"Encore 10",home:"Accueil",reset:"Remettre ce thème à zéro",sure:"Effacer ta progression dans ce thème ?",wipe:"Tout effacer",keep:"Garder",wiped:"Thème remis à zéro.",found:n=>n?n+(n>1?" résultats":" résultat"):"Aucun résultat."},
en:{back:"Back",review:"Review",start:"Start",due:(n,s)=>n+(n===1?" item":" items")+" to review. Session of "+s+(s===1?" question.":" questions."),first:"10 questions to get started, with the irregular verbs.",fresh:"Nothing to review today. The session gives you new questions.",calm:"Nothing to review today. Choose a topic to continue.",verbs:"Verbs",words:"Words",sentences:"Sentences",ofk:(n,t)=>n+" / "+t,duek:n=>n+" to review",
do:"Practise",rule:"Rule",list:"List",left:n=>n+(n===1?" question left":" questions left"),known:(n,t)=>n+" of "+t+" known",
past:"Simple past",perf:"Perfect",mine:"Your sentence",claude:"Sentence written by Claude",own:"Use my own sentence",exl:"My sentence",exp:"Write or paste your sentence here",other:"Other meanings",hint:"Tap the card to flip it",flip:"Show the meaning",again:"Review again",ok:"I know it",undo:"Undo",say:"Listen",mix:"Shuffle",next:"Next",
right:"Correct: ",wrong:"Wrong, it's ",comes:"This question will come back in a moment.",gap:"missing preposition",
todo:"To learn",got:"Known",miss:"To review",find:"Search for a verb",findp:"Search for a verb or a translation",none:"No results.",
done:"That's all for today",donep:"What you know will come back at the right time.",all:"Review everything",recap:"Summary",score:(g,t)=>g+" out of "+t,good:"No mistakes!",errs:"To remember",more:"10 more",home:"Home",reset:"Reset this topic",sure:"Erase your progress in this topic?",wipe:"Erase all",keep:"Keep",wiped:"Topic reset.",found:n=>n?n+(n>1?" results":" result"):"No results."}
};
const LK="verbes-nl-lang",PH="verbes-nl-phrases";
let lang=get(LK)==="en"?"en":"fr",phrases=get(PH)||{};
const tr=(k,...a)=>{const s=T[lang][k];return typeof s==="function"?s(...a):s};

// ---------- progression ----------
// ketch-1 = {items:{"thème:élément":[niveau, jour de retour]}} ; niveau 0 = raté, 1 à 5 = su
const SK="ketch-1",STEPS=[1,3,7,16,35];
const today=()=>{const d=new Date(Date.now());return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
let db=get(SK);
if(!db||!db.items){ // reprise des anciens enregistrements, qui restent en place
  db={items:{}};const t=today();
  const take=(id,old,missed)=>{if(!old||!old.seen)return;const open=new Set(old.q.map(x=>Array.isArray(x)?x[0]:x));
    old.seen.filter(x=>theme[id].ids.includes(x)&&!open.has(x)).forEach((x,i)=>{db.items[id+":"+x]=[1,t+1+i%7]});
    old.q.filter(missed).forEach(x=>{if(theme[id].ids.includes(x[0]))db.items[id+":"+x[0]]=[0,t]})};
  take("irr",get("verbes-nl-2"),()=>false);
  take("prep",get("verbes-nl-preps"),x=>x[1]===2);
  put(SK,db);
}
const keys=t=>t.ids.map(i=>t.id+":"+i),split=k=>{const i=k.indexOf(":");return[theme[k.slice(0,i)],k.slice(i+1)]};
const known=t=>keys(t).filter(k=>db.items[k]&&db.items[k][0]>0).length,started=()=>THEMES.filter(t=>keys(t).some(k=>db.items[k]));
// ce qu'il y a à faire : erreurs, puis à revoir (le plus ancien d'abord), puis nouveau
const todo=ts=>{const d=today(),miss=[],due=[],fresh=[];for(const t of ts)for(const k of keys(t)){const e=db.items[k];if(!e)fresh.push(k);else if(!e[0])miss.push(k);else if(e[1]<=d)due.push(k)}
  return{miss:mixed(miss),due:mixed(due).sort((a,b)=>db.items[a][1]-db.items[b][1]),fresh:mixed(fresh)}};
const grade=(k,ok)=>{const e=db.items[k],d=today();
  if(!ok)db.items[k]=[0,d];
  else if(!e||!e[0])db.items[k]=[1,d+STEPS[0]];
  else if(e[1]<=d){const n=Math.min(5,e[0]+1);db.items[k]=[n,d+STEPS[n-1]]} // su et pas encore à revoir : rien ne change
  put(SK,db)};

// ---------- exercice en cours ----------
let telling=0;
let run=null; // {id: thème ou null pour la séance, queue, total, first:{clé: juste du premier coup}, hist, cur}
const SIZE=10;
const face=k=>{const[t,id]=split(k);return t.card?{kind:"card",...t.card(id,lang)}:{kind:"choice",...t.choice(id,lang)}};
const deal=()=>{const k=run.queue[0];run.cur=null;if(!k)return;const f=face(k);
  run.cur={k,flipped:false,pick:null,opts:f.kind==="choice"?(f.fixed?f.options:mixed([f.good,...mixed(f.wrong).slice(0,3)])):null}};
const begin=(id,queue)=>{run={id,queue,total:queue.length,first:{},hist:[],cur:null};deal()};
const session=()=>{const s=started(),p=todo(s.length?s:[THEMES[0]]);return[...p.miss,...p.due,...p.fresh].slice(0,SIZE)};
const practise=(id,front)=>{const p=todo([theme[id]]),q=[...p.miss,...p.due,...p.fresh];begin(id,front?[front,...q.filter(k=>k!==front)]:q)};
const answer=(ok,pick)=>{const k=run.cur.k;run.hist.push({queue:[...run.queue],first:{...run.first},k,old:db.items[k]});
  grade(k,ok);run.queue.shift();if(!ok)run.queue.splice(run.cur.opts?4:8,0,k);if(!(k in run.first))run.first[k]=ok;if(pick)run.cur.pick=pick};
const undo=()=>{const h=run.hist.pop();if(!h)return;if(h.old)db.items[h.k]=h.old;else delete db.items[h.k];put(SK,db);run.queue=h.queue;run.first=h.first;deal()};

// ---------- navigation : le bouton retour du téléphone revient à l'écran précédent ----------
let at={v:"home",n:0},find="",sure=false;
const trail=[];let native=true;
const write=(how,s)=>{try{history[how](s,"")}catch(e){native=false}};
const calm=()=>{sure=false};
const show=(s,replace)=>{calm();
  if(replace)at={...s,n:at.n};else{trail.push(at);at={...s,n:at.n+1}}
  write(replace?"replaceState":"pushState",at);enter()};
const back=()=>{calm();if(native&&at.n>0)return history.back();at=trail.pop()||{v:"home",n:0};enter()};
const enter=()=>{
  clearTimeout(telling);$("live").innerHTML="";
  if((at.v==="run"||at.v==="recap")&&(!run||run.id)){at={v:"home",n:at.n};write("replaceState",at)}
  if(at.v==="theme"){if(!theme[at.id]){at={v:"home",n:at.n}}else if(at.tab==="do"&&(!run||run.id!==at.id))practise(at.id)}
  render();scrollTo(0,0);const h=document.querySelector("h1");if(h)h.focus({preventScroll:true})};
addEventListener("popstate",e=>{calm();trail.pop();at=e.state&&e.state.v?e.state:{v:"home",n:0};enter()});

// ---------- affichage ----------
const LOGO='<svg class="logo" viewBox="14 16 92 89" aria-hidden="true"><path d="M56 20V76H22Z" fill="#fff"/><path d="M63 32V76H96Z" fill="#ff8a2b"/><path d="M18 83H102Q96 101 80 101H40Q24 101 18 83Z" fill="#fff"/></svg>';
const fillp=(t,p)=>t.replaceAll("_",p?`<b class="fit">${p}</b>`:`<span class="gap" role="img" aria-label="${tr("gap")}"></span>`);
const bar=x=>`<div class="bar"><i style="width:${100*x}%"></i></div>`;
const rows=r=>`<dl>${r.map(([k,v])=>`<div><dt>${tr(k)}</dt><dd lang="nl">${v}</dd></div>`).join("")}</dl>`;
const status=id=>{const e=db.items[at.id+":"+id];return tr(!e?"todo":e[0]?"got":"miss")};

const vHome=()=>{
  const s=started(),p=todo(s),n=p.miss.length+p.due.length,empty=!!s.length&&!n&&!p.fresh.length;
  return`<section class="panel review"><h2>${tr("review")}</h2><p>${!s.length?tr("first"):n?tr("due",n,session().length):tr(empty?"calm":"fresh")}</p>${empty?"":`<button class="go wide" data-a="session">${tr("start")}</button>`}</section>`+
  GROUPS.map(g=>{const ts=THEMES.filter(t=>t.group===g);return ts.length?`<h2 class="sect">${tr(g)}</h2><ul class="themes">${ts.map(t=>{const k=known(t),q=todo([t]),d=q.miss.length+q.due.length;
    return`<li><button data-a="theme" data-id="${t.id}"><b>${t.title[lang]}</b><small>${tr("ofk",k,t.ids.length)}</small>${d?`<small class="full">${tr("duek",d)}</small>`:""}${bar(k/t.ids.length)}</button></li>`}).join("")}</ul>`:""}).join("")};

const tools=say=>`<div class="tools"><button data-a="undo"${run.hist.length?"":" disabled"}>${tr("undo")}</button>${say&&"speechSynthesis" in window?`<button data-a="say">${tr("say")}</button>`:""}${run.id?`<button data-a="mix">${tr("mix")}</button>`:""}</div>`;
const sentence=(f,id)=>phrases[id]||f.sentence;
const vCard=(f,id)=>{const c=run.cur,own=phrases[id];return`
  <div id="card">
    <div class="face" id="front"${c.flipped?" hidden":""}><h2 lang="nl" tabindex="-1">${f.word}</h2>${rows(f.rows)}
      <p class="sent" id="sent" lang="nl">${esc(sentence(f,id))}</p><p class="src" id="src">${tr(own?"mine":"claude")}</p>
      <div class="ex"><details><summary>${tr("own")}</summary><textarea id="ex" lang="nl" rows="2" aria-label="${tr("exl")}" placeholder="${tr("exp")}">${esc(own||"")}</textarea></details></div></div>
    <div class="face" id="back"${c.flipped?"":" hidden"}><p class="small" lang="nl">${f.word}</p><p class="main" tabindex="-1">${f.main}</p>${f.senses.length?`<p class="small">${tr("other")}</p><ul class="senses">${f.senses.map(s=>`<li><span>${s[0]}</span><b>${s[1]}</b></li>`).join("")}</ul>`:""}</div>
    <p class="hint">${tr("hint")}</p>
  </div>
  <button id="flip" class="go wide" data-a="flip"${c.flipped?" hidden":""}>${tr("flip")}</button>
  <div class="acts" id="acts"${c.flipped?"":" hidden"}><button class="line" data-a="no">${tr("again")}</button><button class="go" data-a="yes">${tr("ok")}</button></div>${tools(true)}`};
const vChoice=f=>{const c=run.cur,ok=c.pick===f.good,p=c.pick?f.good:null;return`
  <div class="panel"><h2 class="head" lang="nl">${fillp(f.head,p)}</h2>${f.trad?`<p class="trad">${f.trad}</p>`:""}${f.sentence?`<p class="ask" lang="nl">${fillp(f.sentence,p)}</p>`:""}
    ${c.pick?"":`<div class="pick">${c.opts.map(o=>`<button lang="nl" data-a="pick" data-o="${o}">${o}</button>`).join("")}</div>`}
    <div id="verdict">${c.pick?`<p class="verdict">${tr(ok?"right":"wrong")}<span lang="nl">${f.good}</span></p>${f.why?`<p>${f.why}</p>`:""}${ok?"":`<p>${tr("comes")}</p>`}${f.rows?rows(f.rows):""}`:""}</div>
    ${c.pick?`<div class="after">${"speechSynthesis" in window?`<button data-a="say">${tr("say")}</button>`:"<span></span>"}<button class="go" id="next" data-a="next">${tr("next")}</button></div>`:""}
  </div>${tools(false)}`};
const vQuestion=()=>{const[,id]=split(run.cur.k),f=face(run.cur.k);return f.kind==="card"?vCard(f,id):vChoice(f)};
// une question est finie quand elle a été réussie, même après une erreur
const finished=()=>run.total-new Set(run.queue).size;
const vRun=()=>{const n=finished();return`<div class="prog"><div class="meta"><span>${tr("left",run.total-n)}</span><span>${split(run.cur.k)[0].title[lang]}</span></div>${bar(n/run.total)}</div>`+vQuestion()};
const vRecap=()=>{const f=Object.entries(run.first),bad=f.filter(x=>!x[1]).map(x=>x[0]),more=session().length;return`
  <section class="panel"><p class="score">${tr("score",f.length-bad.length,f.length)}</p>${bad.length?"":`<p>${tr("good")}</p>`}
  ${bad.length?`<div class="group"><h2>${tr("errs")}</h2><ul>${bad.map(k=>{const[t,id]=split(k),[a,b]=t.recap(id,lang);return`<li><b lang="nl">${a}</b><span>${b}</span></li>`}).join("")}</ul></div>`:""}</section>
  <div class="stack">${more?`<button class="go wide" data-a="more">${tr("more")}</button>`:""}<button class="line wide" data-a="back">${tr("home")}</button></div>`};
const listing=()=>{const h=theme[at.id].list({lang,find:find.trim().toLowerCase(),status});return h.includes("<li>")?h:`<p>${tr("none")}</p>`};
const vTheme=()=>{
  const t=theme[at.id],tabs=["do",...(t.rule?["rule"]:[]),"list"];
  let h=`<nav class="nav">${tabs.map(x=>`<button data-a="tab" data-tab="${x}" class="line${x===at.tab?" on":""}"${x===at.tab?' aria-current="page"':""}>${tr(x)}</button>`).join("")}</nav>`;
  if(at.tab==="rule")return h+`<div class="panel rule">${t.rule[lang]}</div>`;
  if(at.tab==="list")return h+(t.search?`<input id="find" type="search" aria-label="${tr("find")}" placeholder="${tr("findp")}" autocomplete="off" value="${esc(find)}">`:"")+`<div class="stack" id="results">${listing()}</div>${sure?`<div class="panel"><p id="sure" tabindex="-1">${tr("sure")}</p><div class="after"><button data-a="keep">${tr("keep")}</button><button class="go" data-a="wipe">${tr("wipe")}</button></div></div>`:`<button class="line" data-a="reset">${tr("reset")}</button>`}`;
  const k=known(t),n=t.ids.length;
  h+=`<div class="prog"><div class="meta"><span>${tr("left",new Set(run.queue).size)}</span><span>${tr("known",k,n)}</span></div>${bar(k/n)}</div>`;
  return h+(run.cur?vQuestion():`<section class="panel"><h2>${tr("done")}</h2><p class="trad">${tr("donep")}</p><button class="go wide" data-a="all">${tr("all")}</button></section>${tools(false)}`)};

const render=()=>{
  const home=at.v==="home",title=at.v==="theme"?theme[at.id].title[lang]:tr(at.v==="recap"?"recap":"review");
  document.documentElement.lang=lang;
  $("head").innerHTML=(home?`<div class="brand">${LOGO}<h1 tabindex="-1">Ketch</h1></div>`:
    `<div class="sub"><button class="back" data-a="back" aria-label="${tr("back")}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h1 tabindex="-1">${title}</h1></div>`)+
    `<div class="lang" role="group" aria-label="Langue / Language"><button data-a="lang" data-l="fr" lang="fr" aria-label="Français" aria-pressed="${lang==="fr"}">FR</button><button data-a="lang" data-l="en" lang="en" aria-label="English" aria-pressed="${lang==="en"}">EN</button></div>`;
  $("view").innerHTML={home:vHome,run:vRun,recap:vRecap,theme:vTheme}[at.v]();
  const src=at.v==="theme"?theme[at.id]:at.v==="run"?split(run.cur.k)[0]:null;$("foot").textContent=src?src.source[lang]:"";
};
const focus=s=>{const b=document.querySelector(s);if(b)b.focus({preventScroll:true})};
const ask=()=>{clearTimeout(telling);$("live").innerHTML="";const h=document.querySelector("#view h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}; // le lecteur d'écran lit la nouvelle question
const tell=(h,wait=80)=>{clearTimeout(telling);$("live").innerHTML="";telling=setTimeout(()=>{$("live").innerHTML=h},wait)}; // zone qui reste en place, pour être annoncée

// ---------- actions ----------
const flip=()=>{const c=run.cur;c.flipped=!c.flipped;$("front").hidden=$("flip").hidden=c.flipped;$("back").hidden=$("acts").hidden=!c.flipped;const e=$("card");e.classList.remove("turn");void e.offsetWidth;e.classList.add("turn");focus(c.flipped?"#back .main":"#front h2")};
const forward=()=>{deal();if(!run.cur&&!run.id)return show({v:"recap"},true);render();scrollTo(0,0);ask()};
const speak=t=>{const u=new SpeechSynthesisUtterance(t);u.lang="nl-NL";const o=speechSynthesis.getVoices().find(x=>/^nl/i.test(x.lang));if(o)u.voice=o;speechSynthesis.cancel();speechSynthesis.speak(u)};
const A={
  lang:b=>{lang=b.dataset.l;put(LK,lang);render();focus(`[data-l=${lang}]`)},
  back,
  session:()=>{begin(null,session());show({v:"run"})},
  more:()=>{begin(null,session());show({v:"run"},true)},
  theme:b=>{find="";run=null;show({v:"theme",id:b.dataset.id,tab:"do"})},
  tab:b=>{if(b.dataset.tab==="do"&&run&&!run.cur)run=null;show({v:"theme",id:at.id,tab:b.dataset.tab},true)},
  open:b=>{practise(at.id,at.id+":"+b.dataset.id);show({v:"theme",id:at.id,tab:"do"},true)},
  flip,yes:()=>{answer(true);forward()},no:()=>{answer(false);forward()},
  pick:b=>{answer(b.dataset.o===face(run.cur.k).good,b.dataset.o);render();focus("#next");$("next").scrollIntoView({block:"nearest"});tell($("verdict").innerHTML)},
  next:forward,
  undo:()=>{undo();render();scrollTo(0,0);ask()},
  mix:()=>{if(run.cur&&run.cur.pick)deal();run.queue=mixed(run.queue);deal();render();scrollTo(0,0);ask()},
  say:()=>{const f=face(run.cur.k),[,id]=split(run.cur.k);speak(f.say||f.word+". "+sentence(f,id))},
  all:()=>{begin(at.id,mixed(keys(theme[at.id])));render();scrollTo(0,0);ask()},
  reset:()=>{sure=true;render();focus("#sure");$("sure").scrollIntoView({block:"nearest"});$("sure").parentNode.scrollIntoView({block:"nearest"})},
  keep:()=>{calm();render();focus("[data-a=reset]")},
  wipe:()=>{calm();for(const k of keys(theme[at.id]))delete db.items[k];put(SK,db);run=null;render();focus("[data-a=reset]");tell(esc(tr("wiped")))}
};
document.querySelector("main").onclick=e=>{const b=e.target.closest("[data-a]");if(b)return A[b.dataset.a](b);if(e.target.closest("#card")&&!e.target.closest(".ex")&&!String(getSelection()))flip()};
document.querySelector("main").oninput=e=>{
  if(e.target.id==="find"){find=e.target.value;$("results").innerHTML=listing();tell(tr("found",$("results").querySelectorAll("li").length),700)}
  if(e.target.id==="ex"){const[,id]=split(run.cur.k),v=e.target.value;if(v.trim())phrases[id]=v;else delete phrases[id];put(PH,phrases);$("sent").textContent=sentence(face(run.cur.k),id);$("src").textContent=tr(phrases[id]?"mine":"claude")}};
addEventListener("keydown",e=>{if(!$("card")||e.target.closest("button,a,textarea,input,summary"))return;if(e.key===" "){e.preventDefault();flip()}else if(run.cur.flipped&&e.key==="ArrowRight")A.yes();else if(run.cur.flipped&&e.key==="ArrowLeft")A.no()});

try{if(history.state&&history.state.v==="theme")at=history.state}catch(e){}
write("replaceState",at);enter();
}
