/* ================= MATH 135 Midterm Deck engine (v6: learn-by-proving) =================
   Built around how this midterm is won: about 32 of 40 points are proofs written from a blank page.
   Learn teaches each topic from zero and ends every topic with writing proofs; Practice spaces and mixes them;
   Mocks rehearse the real paper. */
const META={
 u1:{p:'well',k:['ℕ starts at 1','statement','open sentence','even = 2k','odd = 2k+1','cardinality']},
 u2:{p:'must',k:['for all','there exists','one counterexample','y may depend on x','flip every quantifier','keep the domain']},
 u3:{p:'must',k:['truth table','logically equivalent','De Morgan','converse','contrapositive','negation is an “and”']},
 u4:{p:'must',k:['let x be arbitrary','choose y','counterexample','complete the square','cases cover everything']},
 u5:{p:'must',k:['n = km','unpack, repack','TD','DIC','name the result']},
 u6:{p:'must',k:['we prove the contrapositive','suppose for a contradiction','same parity','4 ∤ 2']},
 u7:{p:'well',k:['existence','uniqueness','plug in y = 0','(⇒) and (⇐)','reversible steps']},
 u8:{p:'must',k:['set-builder','⊆','⊊','element chasing','both inclusions']},
 u9:{p:'well',k:['k − m + 1 terms','pull off the last term','c^n for products','P(k+1)']},
 u10:{p:'must',k:['base case','inductive hypothesis','P(k) ⇒ P(k+1)','by POMI']},
 u11:{p:'must',k:['two base cases','k ≥ 2','k + 1 ≥ 3','by POSI']}
};
const TOPIC_NAME=id=>{const u=UNITS.find(x=>x.id===id);return u?u.short:(id==='tech'?'Which technique?':id==='mock'?'Mock midterm':id);};
const KEY='m135deck.v2';
const fresh=()=>({done:{},cards:{},mc:{},pr:{},draft:{},mock:{},rev:{},err:{},lpos:null,theme:'auto'});
let S=fresh();
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(fresh(),JSON.parse(r));}catch(e){}
let cloud=null,pushT=null,syncNote='Progress is saved in this browser.';
const H=window.M135_HOST||null; // set by the Study Deck website (math135.html); absent on claude.ai
const pack=()=>{let ready=null;try{ready=readiness();}catch(e){}return {s:JSON.stringify(S),t:S._t||Date.now(),sum:{ready,at:Date.now()}};};
const cloudPush=()=>{if(!cloud)return;clearTimeout(pushT);pushT=setTimeout(()=>{pushT=null;cloud.set(pack()).catch(e=>{if(e&&e.code!=='unavailable'&&e.code!=='resource_exhausted'){cloud=null;syncNote='Progress is saved in this browser.';const sn=document.getElementById('syncNote');if(sn)sn.textContent=syncNote;}});},H?4000:1200);};
const save=()=>{S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}cloudPush();};
// Send any unsaved change before the tab closes or goes to the background.
const flush=()=>{if(cloud&&pushT){clearTimeout(pushT);pushT=null;try{cloud.set(pack(),true);}catch(e){}}};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
/* Cross-device progress. On the Study Deck website, progress saves to the person's Study Deck account.
   On claude.ai with a signed-in viewer, it keeps a private copy in the viewer's own data/users/<id>/ document.
   Either way, whichever copy was changed most recently wins. */
(async()=>{try{
  let ref=null,note='';
  if(H){
    if(!H.user){syncNote=H.offline?'You are offline, so account sync is paused. Progress is saved in this browser.':'You are studying as a guest, so progress stays in this browser. Create a free account to keep it on every device.';const sn=document.getElementById('syncNote');if(sn)sn.textContent=syncNote;return;}
    ref={get:async()=>H.remote,set:(o,keep)=>H.set(o,keep)};
    note='Progress saves to your Study Deck account, so it follows you to any device where you log in.';
  }else{
    if(!window.claude||typeof claude.use!=='function')return;
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user)return;const uid=await user.id();if(!uid)return;
    const doc=db.doc('data/users/'+uid+'/m135deck');
    ref={get:async()=>{const snap=await doc.get();return snap.exists?snap.data():null;},set:o=>doc.set(o)};
    note='Progress syncs to your Claude account, so it follows you to any device where you open this page signed in.';
  }
  const d=await ref.get();
  const local=S._t||0,remote=(d&&d.t)||0;
  if(d&&d.s&&remote>local){try{S=Object.assign(fresh(),JSON.parse(d.s));try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}applyTheme();rendered.notes=0;if(S.lpos){LP.t=S.lpos.t;LP.step=S.lpos.step;}showTab(tab);}catch(e){}}
  cloud=ref;syncNote=note;
  if(remote<local||(d&&d.s&&remote===local&&!d.sum))cloudPush();
  const sn=document.getElementById('syncNote');if(sn)sn.textContent=syncNote;
}catch(e){}})();
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const L='ABCDEFGH';
const DAY=86400000;
function typeset(el){
  const fit=()=>{el.querySelectorAll('mjx-container:not([display])').forEach(m=>{let b=m.parentElement;while(b&&b!==el&&getComputedStyle(b).display==='inline')b=b.parentElement;const pw=(b||el).clientWidth;if(m.getBoundingClientRect().width>pw-4){m.style.display='block';m.style.overflowX='auto';m.style.overflowY='hidden';m.style.maxWidth='100%';m.style.padding='2px 0';}});};
  const run=()=>{try{if(MathJax.typesetClear)MathJax.typesetClear([el]);MathJax.typesetPromise([el]).then(fit).catch(()=>{});}catch(e){}};
  if(window.MathJax&&MathJax.typesetPromise)run();
  else{let n=0;const t=setInterval(()=>{n++;if(window.MathJax&&MathJax.typesetPromise){clearInterval(t);run();}if(n>120)clearInterval(t);},150);}
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ---------- data assembly ---------- */
(function spread(){
  const rot=(q,r)=>{const n=q.o.length;r=r%n;if(!r)return;q.o=q.o.slice(r).concat(q.o.slice(0,r));q.a=(q.a-r+n)%n;};
  UNITS.forEach((u,ui)=>u.checks.forEach((q,i)=>{if(q.o.length>2)rot(q,i*3+ui*2+1);}));
  Object.values(MOCKS).forEach(M=>M.qs.forEach((q,i)=>{if(q.kind==='mc')rot(q,i*2+1);}));
})();
const MCQ=[];
UNITS.forEach(u=>u.checks.forEach((q,i)=>MCQ.push({id:'c:'+u.id+':'+i,t:u.id,q:q.q,o:q.o,a:q.a,why:q.why,hint:q.hint})));
DRILL.forEach((d,i)=>MCQ.push({id:'d:'+i,t:'tech',q:'Which technique would you open with?<br>'+d.s,o:d.o,a:d.a,why:d.why}));
const PRAC=[];
BANK.forEach((b,i)=>{const f=b.k==='proof'&&FULL[b.s];PRAC.push({id:'b:'+i,t:b.t,s:b.s,k:b.k,q:b.q,sol:(f&&f.a)||b.a,h:b.h,rubric:b.r||(f&&f.r)});});
UNITS.forEach(u=>u.proofs.forEach((p,i)=>PRAC.push({id:'p:'+u.id+':'+i,t:u.id,s:'Deck original',k:'proof',q:p.q,sol:p.sol,h:p.hints,rubric:p.rubric})));
const SRC_GROUPS=[['all','All sources'],['cn','Course notes problems'],['lec','Lectures and extra lectures'],['aq','Assignments and quizzes'],['ep','Extra practice sets'],['past','Past midterms and sample'],['old','Old MATH 135 practice'],['orig','Deck originals']];
function srcGroup(s){
  if(/^Course notes/.test(s))return'cn';
  if(/^(Assignment|Quiz|Sample Quiz)/.test(s))return'aq';
  if(/^(Extra Practice|Extra Proof)/.test(s))return'ep';
  if(/^(Fall 20|Sample Midterm)/.test(s))return'past';
  if(/^Deck original/.test(s))return'orig';
  if(/^Old MATH 135/.test(s))return'old';
  return'lec';
}
/* Difficulty ladder used by Learn: guided (deck originals with hints) → short answer → core → exam-level → past midterms → optional. */
const LV=[['quick','Short answer','Warm-ups with short written answers.'],['core','Core proofs','Course-notes and lecture problems: the basic patterns.'],['exam','Exam-level proofs','Assignments, quizzes and extra practice: midterm difficulty.'],['past','Past midterms','Real questions from Fall 2024, Fall 2025 and the sample midterm.'],['opt','Optional extras','Challenge problems and older practice. Only if you have time.']];
PRAC.forEach(p=>{p.g=srcGroup(p.s);p.lv=p.g==='orig'?'guided':(p.g==='old'||/challenge/i.test(p.s))?'opt':p.k!=='proof'?'quick':p.g==='past'?'past':(p.g==='aq'||p.g==='ep')?'exam':'core';});
const MOCKPR={};
Object.keys(MOCKS).forEach(K=>MOCKS[K].qs.forEach((q,i)=>{if(q.kind==='proof')MOCKPR['m:'+K+':'+i]={id:'m:'+K+':'+i,t:'mock',s:'Mock '+K+', Q'+q.n,k:'proof',q:q.q,sol:q.sol,h:[],rubric:q.rubric,g:'mock',lv:'mock'};}));
const getP=id=>PRAC.find(p=>p.id===id)||MOCKPR[id];
const TOPICS=UNITS.map(u=>u.id);
const isExamLv=p=>p.k==='proof'&&(p.lv==='core'||p.lv==='exam'||p.lv==='past');

/* ---------- learning status ---------- */
function topicInfo(t){
  const checks=MCQ.filter(q=>q.t===t),cR=checks.filter(q=>S.mc[q.id]===1).length,cA=checks.filter(q=>S.mc[q.id]!==undefined).length;
  const gd=PRAC.filter(p=>p.t===t&&p.lv==='guided'),gG=gd.filter(p=>S.pr[p.id]==='got').length;
  const ex=PRAC.filter(p=>p.t===t&&isExamLv(p)),eG=ex.filter(p=>S.pr[p.id]==='got').length,eS=ex.filter(p=>S.pr[p.id]==='shaky').length;
  const need=Math.min(3,ex.length),cNeed=Math.ceil(0.8*checks.length);
  const st=[!!S.done[t],cR>=cNeed,gG>=Math.min(1,gd.length),eG>=need];
  const learned=st.every(Boolean);
  const started=!!S.done[t]||cA>0||gd.concat(ex).some(p=>S.pr[p.id]);
  const pct=Math.round(100*(0.1*(S.done[t]?1:0)+0.2*(checks.length?cR/checks.length:0)+0.15*(gd.length?gG/gd.length:0)+0.55*(ex.length?Math.min(1,(eG+0.5*eS)/Math.max(need,Math.ceil(ex.length*0.6))):0)));
  return {checks:checks.length,cR,cA,cNeed,gN:gd.length,gG,eN:ex.length,eG,need,st,learned,started,pct};
}

/* ---------- spaced review ---------- */
function sched(id,g){
  const now=Date.now(),cap=t=>Math.max(now+3600000,Math.min(t,EXAM.getTime()-12*3600000));const r=S.rev[id];
  if(g==='miss')S.rev[id]={due:cap(now+DAY),n:(r?r.n:0)+1};
  else if(g==='shaky')S.rev[id]={due:cap(now+2*DAY),n:(r?r.n:0)+1};
  else if(r&&!r.confirm)S.rev[id]={due:cap(now+3*DAY),n:r.n+1,confirm:true};
  else delete S.rev[id];
}
const endOfToday=()=>{const d=new Date();d.setHours(23,59,59,999);return d.getTime();};
const dueList=()=>Object.keys(S.rev).filter(id=>S.rev[id].due<=endOfToday()&&getP(id)).sort((a,b)=>S.rev[a].due-S.rev[b].due);
const upcoming=()=>Object.keys(S.rev).filter(id=>S.rev[id].due>endOfToday()&&getP(id)).length;

/* ---------- header, theme, tabs ---------- */
const EXAM=new Date('2026-10-21T19:00:00-04:00');
function countdown(){const d=(EXAM-new Date())/86400000;$('#countdown').textContent=d>1?Math.floor(d)+' days':d>0?'today':'';}
function applyTheme(){const r=document.documentElement;if(S.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',S.theme);$('#themeBtn').textContent='Theme: '+S.theme[0].toUpperCase()+S.theme.slice(1);}
$('#themeBtn').addEventListener('click',()=>{S.theme=S.theme==='auto'?'light':S.theme==='light'?'dark':'auto';save();applyTheme();});
$('#subline').innerHTML=`Learn every midterm topic from zero, then prove it: <b>${PRAC.length}</b> problems with full solutions and marking checklists, <b>${MCQ.length}</b> quick questions, <b>${CARDS.length}</b> flashcards and two timed mock midterms.`;
const TABS=['learn','practice','mock','cards','notes','progress'];
let tab='learn';const rendered={};
function showTab(t){
  tab=t;$$('.tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===t)));
  TABS.forEach(x=>{const el=$('#pane-'+x);el.hidden=x!==t;if(x!==t&&x!=='notes')el.innerHTML='';});
  try{history.replaceState(null,'','#'+t);}catch(e){}
  if(pTimer){clearInterval(pTimer);pTimer=null;}
  if(t==='learn')renderLearn();
  if(t==='notes'&&!rendered.notes){renderNotes();rendered.notes=1;}
  if(t==='cards')renderCards();
  if(t==='practice')renderPractice();
  if(t==='mock')renderMock();
  if(t==='progress')renderProgress();
  $('#rprog').style.width='0';
}
$$('.tab').forEach(b=>b.addEventListener('click',()=>{showTab(b.dataset.tab);window.scrollTo(0,0);}));
function goLearn(t,step){LP.t=t;LP.step=step||0;LP.sel=null;S.lpos={t:LP.t,step:LP.step};save();showTab('learn');window.scrollTo(0,0);}
function goNotes(id){showTab('notes');setTimeout(()=>{const el=$('#n-'+id);if(el)el.scrollIntoView();},60);}
function goCards(t){filt.cards=t||'all';cardPos=0;flipped=false;showTab('cards');window.scrollTo(0,0);}
function goPractice(mode){PM.mode=mode;PM.sel=null;showTab('practice');window.scrollTo(0,0);}

/* ---------- reference text ---------- */
function stripHead(html){return html.replace(/^\s*<div class="eyebrow">[\s\S]*?<\/div>\s*<h1>[\s\S]*?<\/h1>/,'');}
const FACTS=R`<div class="facts">
 <div><span class="fl">Format</span><p><b>40 points, 110 minutes.</b> About 8 points of true/false and multiple choice, then proofs. Proofs are about 80% of the marks.</p></div>
 <div><span class="fl">Covers</span><p>Course notes Chapters 1–5, Learning Objectives 1–17: Assignments W0–W3, Quiz W4, plus strong induction (not on W4).</p></div>
 <div><span class="fl">Bring</span><p>WatCard and pencils. No calculator, phone or bag at your seat. Seat on Odyssey. No entry after 7:30 pm.</p></div>
</div>
<p>You get a reference sheet with only <b>TD</b> and <b>DIC</b>, and a reminder that $\mathbb{N}=\{1,2,3,\dots\}$. Everything else has to be in your head.</p>`;
const START=FACTS+R`<h3>How this deck teaches you</h3>
<p class="lede">The midterm is mostly proofs written from a blank page. Reading proofs feels like learning but doesn't build that skill; writing them does. So every topic here starts from zero and ends with you writing proofs.</p>
<ol>
<li><b>Learn.</b> The lesson teaches the topic from scratch: plain-English meaning, exact definitions, worked examples, the traps, and the exact phrases markers look for.</li>
<li><b>Check.</b> Quick questions confirm you understood before you try to write anything. Aim for 80%.</li>
<li><b>Guided proofs.</b> Write each on paper. If you're stuck, reveal one step at a time: the first line, then hints, then the full solution. Every step you don't reveal is practice for the real exam.</li>
<li><b>Exam-level proofs.</b> The official problems, from basic to past-midterm level. Mark yourself with the checklist, then say how it went.</li>
</ol>
<p>A topic turns green when you've read it, scored 80% on its checks, and written at least one guided proof and three exam-level proofs you marked “Got it”.</p>
<h3>After the topics</h3>
<ul><li><b>Practice → Review queue.</b> Proofs you missed come back the next day, proofs marked “Almost” two days later, so they stick.</li>
<li><b>Practice → Mixed exam set.</b> Proofs with the topic hidden, like the real paper, where you also have to choose the technique.</li>
<li><b>Mock midterms.</b> Two full timed papers in the real format, then redo every question you lost points on.</li></ul>
<h3>Marking yourself honestly</h3>
<ul><li>Tick a checklist item only if your paper shows that exact step. “I knew that” doesn't count.</li>
<li>“Got it” means full marks with no peeking. If you revealed a step, it's “Almost” at best.</li>
<li>When you miss, tag what went wrong. Progress turns those tags into your list of fixes.</li>
<li>Want a second opinion? <b>Mark with AI</b> on any problem copies a marking prompt (question, model solution, checklist) to paste into Claude, ChatGPT or Gemini with a photo of your paper.</li></ul>
<ul><li><span class="pri must">Must know</span> <span class="pri well">Know well</span> show how heavily each topic is tested on the last three midterms.</li></ul>`;
const AFTER=R`<p class="lede">Once a few topics are green, split your time between new topics and practice. The skill that wins this midterm is writing a correct proof you haven't seen before, under time pressure.</p>
<ul><li><b>Every study session:</b> clear the review queue first. It's short, and it's the proofs you're most likely to get wrong.</li>
<li><b>Then a mixed exam set:</b> four proofs with the topic hidden, so you practise choosing the technique.</li>
<li><b>Mock Midterm A</b> once most topics are green, with the full 110 minutes. <b>Mock B</b> a couple of days before the exam.</li>
<li><b>After each mock:</b> send the questions you lost points on to your review queue and rewrite them the next day.</li>
<li><b>The night before:</b> read the memorize sheet and the Exam day page. Then sleep.</li></ul>`;
const EXAMDAY=R`<p class="lede">From the course's own “Tips for Writing a MATH 135 Midterm” page on LEARN, plus the proof-writing tips on the Extra Proof Practice page. Only the timing split is the deck's own suggestion.</p>
<div class="facts">
 <div><span class="fl">Bring</span><p>WatCard, several pencils (pencil is preferred to pen) and an eraser. Water only in a clear, unlabelled bottle. Bags, phones and big jackets go at the front or side of the room. No calculators.</p></div>
 <div><span class="fl">Provided</span><p>A clean copy of the reference sheet (TD and DIC only), and two rough-work pages inside the booklet. No loose paper is provided or allowed.</p></div>
 <div><span class="fl">Timing</span><p>110 minutes for 40 points is about <b>2¾ minutes per point</b>. Aim for about 15 minutes on true/false and multiple choice, and save 10 minutes to check.</p></div>
</div>
<h3>The first five minutes</h3>
<ul><li>Read the whole test and check that no pages are missing.</li><li>Start with the questions that feel most straightforward, then work toward the harder ones.</li><li>Have your WatCard ready: proctors check it against the photo on your front page.</li></ul>
<h3>While you write</h3>
<ul><li>Write legibly. Work that can't be read can't be graded. Erase rather than cross out.</li><li>If a rough-work page holds work you want marked, write “Please see work on page 12” (with the right page number) on the question's own page, or it may not be marked.</li><li>Don't detach any pages.</li></ul>
<h3>When a proof won't start</h3>
<ul><li><b>Work out what to prove.</b> Write the hypothesis and the conclusion, unpack every definition ($a\mid b$ means $b=ka$; even means $2k$; $S\subseteq T$ means every element of $S$ is in $T$), and try a small example.</li><li><b>Find the proof.</b> Think of related results (TD, DIC, the logic laws, a similar bank problem), make a plan and carry it out. If it stalls, switch technique: contrapositive, contradiction or cases.</li><li><b>Write it for another MATH 135 student.</b> Balance words and symbols, justify every step, and read it over.</li><li>Even when you're stuck, write the set-up (“Let…”, “Assume…”, the unpacked definitions). That's the start of every proof, and it often shows you the next step.</li></ul>
<h3>The end</h3>
<ul><li>Nobody may leave in the last 15 minutes.</li><li>When time is called, stop writing and stay seated and silent until the papers are collected.</li><li>Afterwards, take a break and keep going to lectures. The final exam builds on all of this.</li></ul>`;

const SECTIONS=[{id:'start',nav:'About this deck',title:'Start here',eye:'Midterm · Wed Oct 21 · 7:00 to 8:50 pm',html:FACTS}]
 .concat(UNITS.map(u=>({id:u.id,nav:u.short,title:u.title,eye:`Unit ${u.n} · ${u.los}`,pri:META[u.id].p,kw:META[u.id].k,html:u.lesson,unit:u})))
 .concat([{id:'cheat',nav:'Memorize sheet',title:'The memorize sheet',eye:'Everything not on the reference sheet',html:stripHead(CHEAT)},
          {id:'patterns',nav:'Past exam patterns',title:'Past exam patterns',eye:'Fall 2024 · Fall 2025 · Fall 2026 sample',html:stripHead(PATTERNS).replace(/<div class="row">[\s\S]*?<\/div>\s*$/,'')},
          {id:'piazza',nav:'Instructor answers',title:'What instructors said on Piazza',eye:'MATH 135 Piazza · Fall 2026',html:PIAZZA},
          {id:'examday',nav:'Exam day',title:'Exam day',eye:'Wed Oct 21 · 7:00 to 8:50 pm',html:EXAMDAY}]);

/* ---------- shared: the proof player ---------- */
const ERR=[
 ['start','Didn’t know how to start','Read how to start a proof',()=>goNotes('piazza')],
 ['tech','Chose the wrong technique','Do the “Which technique?” drill',()=>goPractice('tech')],
 ['def','A definition or negation was wrong','Drill the flashcards',null],
 ['quant','Variables not introduced or quantified','Re-read “Proving ∀ and ∃”',()=>goLearn('u4',0)],
 ['gap','A step didn’t follow, or a case was missing','Re-read the topic lesson',null],
 ['ind','Induction set-up (base case, hypothesis, conclusion)','Re-read the induction lesson',()=>goLearn('u10',0)],
 ['alg','Algebra or arithmetic slip','Slow down and check each line; nothing to re-learn',null],
 ['end','Didn’t reach or state the conclusion','Re-read the proof templates',()=>goNotes('cheat')]
];
function firstLine(sol){
  sol=(sol||'').trim();if(!/^<p[\s>]/.test(sol))return '';
  const m=sol.match(/^<p[^>]*>([\s\S]*?)<\/p>/);if(!m)return '';
  let s=m[1].replace(/<span class="qed">□<\/span>/g,'');const dd=s.indexOf('$$');if(dd>=0)s=s.slice(0,dd).replace(/[,:;]?\s*$/,'');
  const len=x=>x.replace(/<[^>]+>/g,'').replace(/\$[^$]*\$/g,'xxxx').trim().length;
  let inM=false,out='';
  for(let i=0;i<s.length;i++){
    if(!inM&&s.startsWith('<br',i)&&len(out)>=8)return out;
    const c=s[i];if(c==='$')inM=!inM;out+=c;
    if(!inM&&c==='.'&&(i+1>=s.length||/[\s<]/.test(s[i+1]))&&len(out)>=25)return out;
  }
  return len(out)>=8?out:'';
}
/* ---------- shared: AI marking prompt (copy into Claude, ChatGPT, Gemini or any chat; no API cost to the deck) ---------- */
function toPlain(html){
  const d=document.createElement('div');d.innerHTML=html||'';
  d.querySelectorAll('.qed,script,style').forEach(e=>e.remove());
  d.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));
  d.querySelectorAll('tr').forEach(tr=>tr.replaceWith([...tr.children].map(c=>c.textContent.trim()).join(' | ')+'\n'));
  d.querySelectorAll('li').forEach(e=>{e.prepend('- ');e.append('\n');});
  d.querySelectorAll('p,div,h2,h3,table,ul,ol').forEach(e=>e.append('\n'));
  return d.textContent.replace(/\\lt(?![a-zA-Z])/g,'<').replace(/\\gt(?![a-zA-Z])/g,'>').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
}
const AI_RULES=`Course rules to apply:
- ℕ = {1, 2, 3, ...}; 0 is not a natural number.
- I may use without proof: Transitivity of Divisibility (TD), Divisibility of Integer Combinations (DIC), and facts a typical MATH 135 student knows (even = 2k, odd = 2k + 1, odd × odd is odd, standard trig identities).
- A correct proof that differs from the model solution earns full marks. Don't demand the model's exact steps.
- Award a checklist point only if my work actually shows it. Don't fill in steps I skipped or assume what I "meant".
- Typical deductions: a variable used without being introduced with its quantifier and domain; assuming what is to be proved; checking examples to prove a "for all" statement; induction missing the base case, the statement of P(k), or the inductive conclusion; a wrong negation; using TD or DIC without naming it; no concluding sentence.`;
function aiPrompt(p){
  const pts=p.rubric?p.rubric.reduce((t,r)=>t+r[0],0):0,typed=(S.draft[p.id]||'').trim();
  let s=`You are marking my answer to a question from MATH 135 (University of Waterloo, "Language and Proofs in Algebra"). Mark it the way a midterm marker would: strict but fair.\n\n${AI_RULES}\n\nQUESTION (${p.s}${pts?`, ${pts} points`:''}):\n${toPlain(p.q)}\n\nMODEL SOLUTION (for your reference only):\n${toPlain(p.sol)}\n\n`;
  if(p.rubric)s+=`MARKING CHECKLIST (${pts} points):\n${p.rubric.map((r,i)=>`${i+1}. [${r[0]} pt${r[0]>1?'s':''}] ${toPlain(r[1])}`).join('\n')}\n\n`;
  s+=typed?`MY ANSWER (typed):\n${typed}\n\n`:`MY ANSWER:\nA photo of my handwritten work is attached. (If there is no photo, my answer is typed right below this line.)\n\n\n`;
  s+=p.rubric?`Reply in this format:\n1. Score: X / ${pts}\n2. Checklist: each item with ✓ or ✗ and a one-line reason, quoting my work where it matters.\n3. The first place my answer goes wrong, if anywhere, and why a marker would take marks off.\n4. One fix: rewrite only that part the way a marker would accept it.\nDon't rewrite my whole answer unless I ask, and don't give marks for effort.`:`Reply in this format:\n1. For each part: correct or incorrect, with a one-line reason.\n2. For anything incorrect: the right answer and the idea I missed.\nKeep it short.`;
  return s;
}
function mockPrompt(K){
  const M=MOCKS[K],w=M.qs.filter(q=>q.kind==='proof'),tot=w.reduce((t,q)=>t+q.pts,0);
  let s=`You are marking the written questions of my practice midterm for MATH 135 (University of Waterloo, "Language and Proofs in Algebra"). Mark the way a midterm marker would: strict but fair.\n\n${AI_RULES}\n\nPhotos of my answers are attached, labelled with question numbers.\n\n`;
  w.forEach(q=>{s+=`===== QUESTION ${q.n} (${q.pts} points) =====\n${toPlain(q.q)}\n\nMODEL SOLUTION (reference only):\n${toPlain(q.sol)}\n\nMARKING CHECKLIST:\n${q.rubric.map((r,i)=>`${i+1}. [${r[0]} pt${r[0]>1?'s':''}] ${toPlain(r[1])}`).join('\n')}\n\n`;});
  s+=`Reply with:\n1. A table: question, score, and the checklist items I missed.\n2. My total out of ${tot} written points.\n3. The three most important things to fix, each pointing to the question and line.\nDon't rewrite whole answers unless I ask, and don't give marks for effort.`;
  return s;
}
function aiPanel(box,text,o={}){
  box.innerHTML=`<div class="aip"><span class="lab">Mark it with AI</span><p class="small">${o.intro||'This gives you a ready-made marking prompt with the question, the model solution and the marking checklist.'} Copy it, paste it into any AI chat (Claude, ChatGPT, Gemini…), attach a photo of your paper${o.typed?'':' or type your answer where it says'}, and send. It runs in your own chat account, so the deck needs no API key.</p>
  <div class="row-btns"><button class="btn primary" data-copy>Copy marking prompt</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude ↗</a><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT ↗</a><a class="btn" href="https://gemini.google.com/app" target="_blank" rel="noopener">Open Gemini ↗</a></div><p class="small cmsg" data-cmsg hidden></p>
  <details class="draft"><summary>See the prompt (it includes the model solution)</summary><textarea rows="8" spellcheck="false">${esc(text)}</textarea></details>
  <p class="small">AI markers make mistakes too. If a verdict disagrees with the checklist and model solution, trust those, and ask the AI to point to the exact line.</p></div>`;
  const ta=$('textarea',box),det=$('details',box),msg=$('[data-cmsg]',box);
  const say=(t)=>{msg.hidden=false;msg.innerHTML=t;};
  const fallback='<b>Your browser didn’t let the page copy automatically.</b> The whole prompt is selected in the box below: press <kbd>Ctrl</kbd>+<kbd>C</kbd> (<kbd>⌘</kbd>+<kbd>C</kbd> on a Mac), or on a phone tap the selection and choose Copy.';
  $('[data-copy]',box).addEventListener('click',()=>{
    ta.value=text;det.open=true;ta.focus();ta.select();try{ta.setSelectionRange(0,text.length);}catch(e){}
    let ok=false;try{ok=document.execCommand('copy');}catch(e){ok=false;}
    const done=()=>say('<b>Copied.</b> Open a chat, paste, and attach a photo of your work. If nothing pastes, the prompt is still selected below: press <kbd>Ctrl</kbd>+<kbd>C</kbd> (<kbd>⌘</kbd>+<kbd>C</kbd> on a Mac).');
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,()=>{if(ok)done();else say(fallback);});}
    else if(ok)done();else say(fallback);
    ta.scrollIntoView({block:'nearest'});
  });
}
let pTimer=null;
const stLabel={got:'<span class="st got">Got it</span>',shaky:'<span class="st shaky">Almost</span>',miss:'<span class="st miss">Missed</span>'};
function player(box,p,o={}){
  if(pTimer){clearInterval(pTimer);pTimer=null;}
  const pts=p.rubric?p.rubric.reduce((t,r)=>t+r[0],0):0,mins=pts?Math.max(2,Math.round(pts*2.75)):0;
  const steps=[];if(p.k==='proof'){const f=firstLine(p.sol);if(f)steps.push(['the first line',f]);}(p.h||[]).forEach((x,j)=>steps.push(['hint '+(j+1),x]));
  const blind=!!o.blind;
  let h=`<div class="qpanel"><div class="meta">${blind?'<span class="tag">Topic hidden</span>':`<span class="tag">${esc(TOPIC_NAME(p.t))}</span><span class="small">${esc(p.s)}</span>`}${S.pr[p.id]?`<span class="small">Last time: ${{got:'Got it',shaky:'Almost',miss:'Missed'}[S.pr[p.id]]}</span>`:''}<span class="num">${o.pos?o.pos+' · ':''}${p.k==='proof'?'Proof':'Short answer'}${pts?` · about ${pts} pts`:''}</span></div><div class="stem">${p.q}</div>`;
  h+=`<p class="small">${p.k==='proof'?`Write your proof on paper before opening anything below.${mins?` On the midterm this would get about ${mins} minutes.`:''}`:'Answer on paper or in your head, then check.'}</p>`;
  h+=`<div class="row-btns">${mins?`<button class="btn" id="pTime">Time me (${mins} min)</button><span class="clock-s" id="pClock"></span>`:''}${steps.length?`<button class="btn" id="pStuck">Stuck? Show ${steps[0][0]}</button>`:''}<button class="btn primary" id="pSol">Show the solution</button><button class="btn" id="pAI">Mark with AI</button></div><div id="pAIBox"></div>`;
  h+=`<div id="pHints" class="ladder"></div><details class="draft"><summary>Notes box (saved here, but paper is better for proofs)</summary><textarea id="pDraft" placeholder="Start with the announcement line: “Let … be arbitrary”, “We prove the contrapositive”, “We prove this by induction on n” …">${esc(S.draft[p.id]||'')}</textarea></details><div id="pSolBox"></div></div>`;
  box.innerHTML=h;
  $('#pDraft',box).addEventListener('input',e=>{S.draft[p.id]=e.target.value;save();});
  let si=0;const stuck=$('#pStuck',box);
  if(stuck)stuck.addEventListener('click',()=>{const [nm,txt]=steps[si];$('#pHints',box).insertAdjacentHTML('beforeend',`<div class="reveal"><span class="lab">${nm[0].toUpperCase()+nm.slice(1)}</span><div>${txt}${nm==='the first line'?' …':''}</div></div>`);typeset($('#pHints',box));si++;if(si<steps.length)stuck.textContent='Still stuck? Show '+steps[si][0];else stuck.hidden=true;});
  const tb=$('#pTime',box);
  if(tb)tb.addEventListener('click',()=>{if(pTimer){clearInterval(pTimer);pTimer=null;tb.textContent=`Time me (${mins} min)`;$('#pClock',box).textContent='';return;}const end=Date.now()+mins*60000;tb.textContent='Stop timer';const tick=()=>{const c=$('#pClock',box);if(!c){clearInterval(pTimer);pTimer=null;return;}const ms=end-Date.now();c.textContent=ms>0?`${Math.floor(ms/60000)}:${String(Math.floor(ms%60000/1000)).padStart(2,'0')} left`:`${Math.ceil(-ms/60000)} min over`;c.classList.toggle('low',ms<60000);};tick();pTimer=setInterval(tick,1000);});
  $('#pAI',box).addEventListener('click',()=>{const b=$('#pAIBox',box);if(b.innerHTML){b.innerHTML='';return;}aiPanel(b,aiPrompt(p),{typed:!!(S.draft[p.id]||'').trim()});});
  $('#pSol',box).addEventListener('click',e=>{e.target.hidden=true;if(stuck)stuck.hidden=true;showSol(p,box,o,si>0);});
  typeset(box);
}
function showSol(p,box,o,peeked){
  const pts=p.rubric?p.rubric.reduce((t,r)=>t+r[0],0):0;
  let h=`<div class="reveal">${o.blind?`<p class="small">This was <b>${esc(TOPIC_NAME(p.t))}</b> · ${esc(p.s)}.</p>`:''}<span class="lab">Worked solution</span><div class="solbox">${p.sol}</div>`;
  if(p.rubric)h+=`<span class="lab">Marking checklist</span><p class="small ck-tot">Tick only what your paper actually shows. <b>0 of ${pts}</b> points so far. (The split is the deck's estimate of how markers divide the marks.)</p><ul class="rubric">${p.rubric.map((r,k)=>`<li><input type="checkbox" id="rb-${p.id.replace(/:/g,'-')}-${k}" data-pts="${r[0]}"><label for="rb-${p.id.replace(/:/g,'-')}-${k}">${r[1]} <span class="pts">${r[0]} pt${r[0]>1?'s':''}</span></label></li>`).join('')}</ul>`;
  h+=`<span class="lab">How did it go?</span>${peeked?'<p class="small">You revealed a step, so “Almost” is the honest choice unless you only needed it to confirm.</p>':''}<div class="row-btns"><button class="btn again" data-g="miss" aria-pressed="${S.pr[p.id]==='miss'}">Missed</button><button class="btn" data-g="shaky" aria-pressed="${S.pr[p.id]==='shaky'}">Almost</button><button class="btn got" data-g="got" aria-pressed="${S.pr[p.id]==='got'}">Got it</button>${o.onNext?`<button class="btn primary" id="pNext">${o.nextLabel||'Next →'}</button>`:''}</div><div id="pErr"></div><p class="small" id="pSched"></p></div>`;
  $('#pSolBox',box).innerHTML=h;
  const tot=$('.ck-tot b',box);
  $$('.rubric input',box).forEach(c=>c.addEventListener('change',()=>{let g=0;$$('.rubric input',box).forEach(x=>{if(x.checked)g+=+x.dataset.pts;});tot.textContent=`${g} of ${pts}`;}));
  const errUI=()=>{const g=S.pr[p.id];const pe=$('#pErr',box);if(g!=='miss'&&g!=='shaky'){pe.innerHTML='';return;}const cur=S.err[p.id]||[];pe.innerHTML=`<span class="lab">What went wrong? Tap all that apply</span><div class="errs">${ERR.map(([k,lab])=>`<button class="chip" data-err="${k}" aria-pressed="${cur.includes(k)}">${lab}</button>`).join('')}</div>`;$$('[data-err]',pe).forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.err;const a=S.err[p.id]||[];S.err[p.id]=a.includes(k)?a.filter(x=>x!==k):a.concat(k);if(!S.err[p.id].length)delete S.err[p.id];save();b.setAttribute('aria-pressed',String((S.err[p.id]||[]).includes(k)));}));};
  const schedNote=()=>{const r=S.rev[p.id];$('#pSched',box).textContent=r?`This comes back in your review queue ${new Date(r.due).toLocaleDateString(undefined,{weekday:'long'})}.`:(S.pr[p.id]==='got'?'Nice. This one is done.':'');};
  $$('[data-g]',box).forEach(b=>b.addEventListener('click',()=>{const g=b.dataset.g;S.pr[p.id]=g;sched(p.id,g);if(g==='got')delete S.err[p.id];save();$$('[data-g]',box).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));errUI();schedNote();if(o.onRate)o.onRate(p,g);}));
  if(o.onNext)$('#pNext',box).addEventListener('click',()=>o.onNext());
  errUI();typeset($('#pSolBox',box));
}

/* ---------- shared: one-at-a-time multiple choice ---------- */
function mcRun(box,list,st,o={}){
  if(st.pos>=list.length)st.pos=list.length-1;if(st.pos<0)st.pos=0;
  const right=list.filter(q=>S.mc[q.id]===1).length,ans=list.filter(q=>S.mc[q.id]!==undefined).length;
  const q=list[st.pos];
  let h=`<div class="bar"><span class="progress">${ans} of ${list.length} answered · ${right} correct${o.goal?` · goal ${o.goal}`:''}</span>${o.tools||''}</div><div class="meter"><i style="width:${list.length?right/list.length*100:0}%"></i></div>`;
  if(!q){box.innerHTML=h+'<p class="empty">Nothing here.</p>';return;}
  h+=`<div class="qpanel"><div class="meta">${o.blind?'':`<span class="tag">${esc(TOPIC_NAME(q.t))}</span>`}${S.mc[q.id]===1?'<span class="st got">correct before</span>':S.mc[q.id]===0?'<span class="st miss">missed before</span>':''}<span class="num">${st.pos+1} / ${list.length}</span></div><div class="stem">${q.q}</div>
  <div class="opts">${q.o.map((x,j)=>`<button class="opt" data-pick="${j}"><b>${L[j]}</b><span>${x}</span></button>`).join('')}</div>${q.hint?`<details class="draft"><summary>Hint</summary><p class="small">${q.hint}</p></details>`:''}<div id="mFb"></div>
  <div class="row-btns"><button class="btn" id="mPrev">← Previous</button><button class="btn primary" id="mNext">${st.pos===list.length-1&&o.endLabel?o.endLabel:'Next →'}</button></div></div>`;
  box.innerHTML=h;
  $$('[data-pick]',box).forEach(b=>b.addEventListener('click',()=>{
    const j=+b.dataset.pick,ok=j===q.a;$$('.opt',box).forEach((x,k)=>{x.disabled=true;if(k===q.a)x.classList.add('right');if(k===j&&!ok)x.classList.add('wrong');});
    S.mc[q.id]=ok?1:0;save();
    $('#mFb',box).innerHTML=`<p class="note"><span class="${ok?'ok':'miss'}">${ok?'Correct.':'Not quite. Answer: '+L[q.a]+'.'}</span> ${q.why}</p>`;typeset($('#mFb',box));
    const r2=list.filter(x=>S.mc[x.id]===1).length,a2=list.filter(x=>S.mc[x.id]!==undefined).length;$('.progress',box).textContent=`${a2} of ${list.length} answered · ${r2} correct${o.goal?` · goal ${o.goal}`:''}`;$('.meter i',box).style.width=(r2/list.length*100)+'%';
  }));
  $('#mPrev',box).addEventListener('click',()=>{st.pos=Math.max(0,st.pos-1);mcRun(box,list,st,o);});
  $('#mNext',box).addEventListener('click',()=>{if(st.pos===list.length-1&&o.onEnd){o.onEnd();return;}st.pos=(st.pos+1)%list.length;mcRun(box,list,st,o);});
  if(o.wire)o.wire(box);
  typeset(box);
}

/* ---------- LEARN ---------- */
const LP={t:(S.lpos&&S.lpos.t)||'start',step:(S.lpos&&S.lpos.step)||0,sel:null};
const lmc={};
const STEPN=['Learn','Check','Guided proofs','Exam-level proofs'];
function renderLearn(){
  const pane=$('#pane-learn');
  const rail=['start'].concat(TOPICS).concat(['after']);
  let toc='<aside class="toc" aria-label="Learning path"><p class="toc-h">Your path</p><ol>';
  rail.forEach(id=>{const u=UNITS.find(x=>x.id===id);let cls='',n='·',nm='Start here';if(u){const ti=topicInfo(id);cls=ti.learned?' done':ti.started?' part':'';n=u.n;nm=u.short;}else if(id==='after'){n='★';nm='After the topics';}toc+=`<li><button class="toc-i${cls}${LP.t===id?' on':''}" data-lt="${id}"><span class="toc-n">${n}</span><span>${esc(nm)}</span></button></li>`;});
  const nL=TOPICS.filter(t=>topicInfo(t).learned).length;
  toc+=`</ol><p class="toc-p">${nL} of ${TOPICS.length} topics learned</p></aside>`;
  const nav='<nav class="ntnav" aria-label="Path">'+rail.map(id=>{const u=UNITS.find(x=>x.id===id);const ti=u?topicInfo(id):null;return `<button class="btn${ti&&ti.learned?' done':''}${LP.t===id?' on':''}" data-lt="${id}">${u?u.n+'. '+esc(u.short):id==='start'?'Start here':'After the topics'}</button>`;}).join('')+'</nav>';
  let main='';
  if(LP.t==='start'){
    main=`<article class="notes"><section class="ns"><header class="ns-head"><p class="ns-eye"><span>Midterm · Wed Oct 21 · 7:00 to 8:50 pm</span></p><h2>Start here</h2></header><div class="sl">${START}</div><div class="ns-foot"><button class="btn primary" data-lt="${firstUnlearned()}">${firstUnlearned()==='u1'?'Start Topic 1 →':'Continue where you left off →'}</button></div></section></article>`;
  }else if(LP.t==='after'){
    const due=dueList().length;
    main=`<article class="notes"><section class="ns"><header class="ns-head"><p class="ns-eye"><span>${nL} of ${TOPICS.length} topics learned</span></p><h2>After the topics</h2></header><div class="sl">${AFTER}</div><div class="ns-foot"><button class="btn primary" data-pm="review">Review queue (${due} due)</button><button class="btn" data-pm="mixed">Mixed exam set</button><button class="btn" data-tabgo="mock">Mock midterms</button><button class="btn" data-notes="examday">Exam day</button></div></section></article>`;
  }else{
    const u=UNITS.find(x=>x.id===LP.t),ti=topicInfo(LP.t);
    const stat=[ti.st[0]?'Read':'Not read yet',`${ti.cR} of ${ti.checks} correct · goal ${ti.cNeed}`,`${ti.gG} of ${ti.gN} got it · goal ${Math.min(1,ti.gN)}`,`${ti.eG} of ${ti.eN} got it · goal ${ti.need}`];
    main=`<div class="lhead"><p class="ns-eye"><span class="pri ${META[u.id].p}">${META[u.id].p==='must'?'Must know':'Know well'}</span><span>Topic ${u.n} of ${TOPICS.length} · ${u.los}</span>${ti.learned?'<span class="st got">Learned</span>':''}</p><h2>${u.title}</h2><div class="kws"><span class="kws-l">Say these words</span>${META[u.id].k.map(k=>`<span class="kwc">${k}</span>`).join('')}</div>
    <div class="lsteps" role="tablist">${STEPN.map((s,i)=>`<button class="lstep${ti.st[i]?' ok':''}" role="tab" data-ls="${i}" aria-selected="${LP.step===i}"><b>${i+1}. ${s}</b><span>${stat[i]}</span></button>`).join('')}</div></div><div id="lbody"></div>`;
  }
  pane.innerHTML=toc+`<div class="notes-main">${nav}${main}</div>`;
  $$('[data-lt]',pane).forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.lt;let st=0;if(UNITS.find(x=>x.id===t)){const ti=topicInfo(t);st=ti.st.findIndex(x=>!x);if(st<0)st=3;}goLearn(t,st);}));
  $$('[data-ls]',pane).forEach(b=>b.addEventListener('click',()=>{LP.step=+b.dataset.ls;LP.sel=null;S.lpos={t:LP.t,step:LP.step};save();renderLearn();}));
  $$('[data-pm]',pane).forEach(b=>b.addEventListener('click',()=>goPractice(b.dataset.pm)));
  $$('[data-tabgo]',pane).forEach(b=>b.addEventListener('click',()=>{showTab(b.dataset.tabgo);window.scrollTo(0,0);}));
  $$('[data-notes]',pane).forEach(b=>b.addEventListener('click',()=>goNotes(b.dataset.notes)));
  if(UNITS.find(x=>x.id===LP.t)){typeset($('.lhead',pane));renderStep();}else typeset($('.notes-main',pane));
}
function firstUnlearned(){return TOPICS.find(t=>!topicInfo(t).learned)||'after';}
function stepNav(){const next=LP.step<3?`<button class="btn primary" data-lnext="1">Next: ${STEPN[LP.step+1]} →</button>`:(()=>{const i=TOPICS.indexOf(LP.t);return i<TOPICS.length-1?`<button class="btn primary" data-lnext="t">Next topic: ${esc(UNITS[i+1].short)} →</button>`:`<button class="btn primary" data-lnext="t">After the topics →</button>`;})();
  return `<div class="row-btns lnav">${LP.step>0?`<button class="btn" data-lnext="-1">← ${STEPN[LP.step-1]}</button>`:''}${next}</div>`;}
function wireStepNav(box){$$('[data-lnext]',box).forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.lnext;if(v==='t'){const i=TOPICS.indexOf(LP.t);goLearn(i<TOPICS.length-1?TOPICS[i+1]:'after',0);return;}LP.step+=+v;LP.sel=null;S.lpos={t:LP.t,step:LP.step};save();renderLearn();window.scrollTo(0,$('.lhead').getBoundingClientRect().top+scrollY-70);}));}
function renderStep(){
  const box=$('#lbody'),t=LP.t,u=UNITS.find(x=>x.id===t);
  if(LP.step===0){
    box.innerHTML=`<article class="notes"><section class="ns"><div class="sl">${u.lesson}</div><div class="ns-foot"><button class="btn primary" id="lRead">${S.done[t]?'✓ Read · go to the check →':'I’ve read this · go to the check →'}</button><button class="btn" id="lCards">${CARDS.filter(c=>c.t===t).length} flashcards for this topic</button></div></section></article>`;
    $('#lRead',box).addEventListener('click',()=>{S.done[t]=true;LP.step=1;S.lpos={t,step:1};save();renderLearn();window.scrollTo(0,$('.lhead').getBoundingClientRect().top+scrollY-70);});
    $('#lCards',box).addEventListener('click',()=>goCards(t));
    typeset(box);return;
  }
  if(LP.step===1){
    const list=MCQ.filter(q=>q.t===t);if(!lmc[t])lmc[t]={pos:0};
    box.innerHTML=`<div class="lstage"><p class="sub">Answer each before reading the explanation. If you miss one, the explanation tells you which part of the lesson to re-read; come back and get it right.</p><div id="lmc"></div>${stepNav()}</div>`;
    mcRun($('#lmc',box),list,lmc[t],{goal:Math.ceil(0.8*list.length)+' correct',endLabel:'Finish the check',onEnd:()=>{LP.step=2;S.lpos={t,step:2};save();renderLearn();}});
    wireStepNav(box);return;
  }
  const list=LP.step===2?PRAC.filter(p=>p.t===t&&p.lv==='guided'):LV.flatMap(([k])=>PRAC.filter(p=>p.t===t&&p.lv===k));
  if(!LP.sel||!list.find(p=>p.id===LP.sel))LP.sel=(list.find(p=>!S.pr[p.id]&&p.lv!=='opt')||list[0]||{}).id||null;
  let sel='';
  if(LP.step===2){sel=`<p class="sub">These were written to teach. Each has hints, and the first line is always available. Try the proof on paper before revealing anything.</p><div class="pnums">${list.map((p,i)=>`<button class="pn${S.pr[p.id]?' '+S.pr[p.id]:''}" data-lp="${p.id}" aria-pressed="${p.id===LP.sel}">${i+1}</button>`).join('')}</div>`;}
  else{sel=`<p class="sub">The official problems for this topic, easiest first. You don't need every one: get at least ${topicInfo(t).need} of the core, exam-level or past-midterm proofs to “Got it”, then spend the rest of your time in Practice.</p>`+LV.map(([k,nm,d])=>{const g=list.filter(p=>p.lv===k);if(!g.length)return '';return `<div class="lvh"><b>${nm}</b><span>${d}</span></div><div class="pnums">${g.map(p=>`<button class="pn${S.pr[p.id]?' '+S.pr[p.id]:''}" data-lp="${p.id}" aria-pressed="${p.id===LP.sel}" title="${esc(p.s)}">${list.indexOf(p)+1}</button>`).join('')}</div>`;}).join('');}
  box.innerHTML=`<div class="lstage">${sel}<div id="lplayer"></div>${stepNav()}</div>`;
  const nextIn=()=>{const i=list.findIndex(x=>x.id===LP.sel);const n=list.slice(i+1).find(x=>!S.pr[x.id]&&x.lv!=='opt')||list[i+1];if(n){LP.sel=n.id;renderStep();$('#lplayer').scrollIntoView({block:'start'});}else{LP.step=Math.min(3,LP.step+1);LP.sel=null;S.lpos={t,step:LP.step};save();renderLearn();}};
  const p=getP(LP.sel);
  if(p)player($('#lplayer',box),p,{pos:`${list.indexOf(p)+1} of ${list.length}`,onNext:nextIn,nextLabel:'Next problem →',onRate:()=>{const b=$(`[data-lp="${p.id}"]`,box);if(b)b.className='pn '+S.pr[p.id];const ti=topicInfo(t);$$('.lstep',document).forEach((x,i)=>x.classList.toggle('ok',ti.st[i]));}});
  $$('[data-lp]',box).forEach(b=>b.addEventListener('click',()=>{LP.sel=b.dataset.lp;renderStep();}));
  wireStepNav(box);typeset(box);
}

/* ---------- PRACTICE ---------- */
const PM={mode:'home',sel:null};
const pf={topic:'all',src:'all',status:'all'};
const qst={pos:0,order:null},tst={pos:0,order:null};
function newMix(){
  const read=TOPICS.filter(t=>S.done[t]);const pool=read.length>=2?read:TOPICS;
  const w=t=>META[t].p==='must'?3:1;const picked=[];const used=new Set();
  for(let k=0;k<4;k++){
    const ts=pool.filter(t=>!used.has(t));const tsum=ts.reduce((a,t)=>a+w(t),0);if(!tsum)break;let r=Math.random()*tsum,tt=ts[0];for(const t of ts){r-=w(t);if(r<=0){tt=t;break;}}used.add(tt);
    const c=PRAC.filter(p=>p.t===tt&&isExamLv(p)&&!picked.includes(p.id));const fresh_=c.filter(p=>S.pr[p.id]!=='got');const pick=shuffle(fresh_.length?fresh_:c)[0];if(pick)picked.push(pick.id);
  }
  S.mix={ids:shuffle(picked),i:0,blind:true};save();
}
function renderPractice(){
  const pane=$('#pane-practice');
  if(PM.mode==='home'){
    const due=dueList().length,up=upcoming();
    const mixN=S.mix&&S.mix.i<S.mix.ids.length?`Set in progress: ${S.mix.i} of ${S.mix.ids.length} done`:'Four proofs, about 30 minutes';
    pane.innerHTML=`<div class="pane-narrow"><p class="sub">Practice is for topics you've started in Learn. Clear the review queue first, then do a mixed set.</p><div class="modes">
    <button class="mockcard" data-mode="review"><span class="eyebrow">Every session ${due?`<span class="badge">${due}</span>`:''}</span><b>Review queue</b><span class="small">${due?`${due} proof${due>1?'s':''} due today`:'Nothing due today'}${up?` · ${up} coming up`:''}. Missed proofs come back the next day, proofs marked “Almost” two days later.</span></button>
    <button class="mockcard" data-mode="mixed"><span class="eyebrow">Exam conditions</span><b>Mixed exam set</b><span class="small">${mixN}. Topics hidden, so you also choose the technique.</span></button>
    <button class="mockcard" data-mode="tech"><span class="eyebrow">Starting proofs</span><b>Which technique?</b><span class="small">${MCQ.filter(q=>q.t==='tech').length} statements: pick the opening move.</span></button>
    <button class="mockcard" data-mode="quick"><span class="eyebrow">About 8 of the 40 points</span><b>Quick questions</b><span class="small">True/false and multiple choice from every topic, mixed.</span></button>
    <button class="mockcard" data-mode="browse"><span class="eyebrow">Everything</span><b>All ${PRAC.length} problems</b><span class="small">Filter by topic, source and status.</span></button></div></div>`;
    $$('[data-mode]',pane).forEach(b=>b.addEventListener('click',()=>{PM.mode=b.dataset.mode;PM.sel=null;renderPractice();window.scrollTo(0,0);}));
    return;
  }
  const back=`<button class="btn" id="pmBack" style="align-self:flex-start">← Practice</button>`;
  const wireBack=()=>$('#pmBack',pane).addEventListener('click',()=>{PM.mode='home';renderPractice();window.scrollTo(0,0);});
  if(PM.mode==='review'){
    const list=dueList();
    if(!list.length){pane.innerHTML=`<div class="pane-narrow">${back}<h2 class="pg-h">Review queue</h2><p class="empty">Nothing due today${upcoming()?`. ${upcoming()} proof${upcoming()>1?'s':''} will come back on later days`:''}. Mark proofs “Missed” or “Almost” in Learn or Practice and they'll show up here.</p></div>`;wireBack();return;}
    const id=PM.sel&&list.includes(PM.sel)?PM.sel:list[0];PM.sel=id;
    pane.innerHTML=`<div class="pane-narrow">${back}<div class="bar"><h2 class="pg-h">Review queue</h2><span class="progress">${list.length} due today</span></div><div id="ppl"></div></div>`;wireBack();
    player($('#ppl',pane),getP(id),{fresh:true,blind:true,onNext:()=>{PM.sel=null;renderPractice();window.scrollTo(0,0);},nextLabel:'Next in queue →'});return;
  }
  if(PM.mode==='mixed'){
    if(!S.mix||!S.mix.ids.length)newMix();
    const M=S.mix;
    if(M.i>=M.ids.length){const res=M.ids.map(id=>S.pr[id]||'none');pane.innerHTML=`<div class="pane-narrow">${back}<h2 class="pg-h">Set finished</h2><p class="sub">${res.filter(x=>x==='got').length} of ${M.ids.length} marked “Got it”. Anything marked “Missed” or “Almost” is already in your review queue.</p><div class="row-btns"><button class="btn primary" id="mxNew">New mixed set</button></div></div>`;wireBack();$('#mxNew',pane).addEventListener('click',()=>{newMix();renderPractice();});return;}
    pane.innerHTML=`<div class="pane-narrow">${back}<div class="bar"><h2 class="pg-h">Mixed exam set</h2><div class="tools"><span class="progress">Proof ${M.i+1} of ${M.ids.length}</span><button class="btn" id="mxNew">New set</button></div></div><div id="ppl"></div></div>`;wireBack();
    $('#mxNew',pane).addEventListener('click',()=>{newMix();renderPractice();});
    player($('#ppl',pane),getP(M.ids[M.i]),{fresh:true,blind:true,onNext:()=>{M.i++;save();renderPractice();window.scrollTo(0,0);},nextLabel:M.i===M.ids.length-1?'Finish set':'Next proof →'});return;
  }
  if(PM.mode==='quick'||PM.mode==='tech'){
    const st=PM.mode==='quick'?qst:tst;
    let list;if(!st.order)st.order=shuffle(MCQ.filter(q=>PM.mode==='quick'?q.t!=='tech':q.t==='tech').map(q=>q.id));list=st.order.map(id=>MCQ.find(q=>q.id===id));
    pane.innerHTML=`<div class="pane-narrow">${back}<h2 class="pg-h">${PM.mode==='quick'?'Quick questions':'Which technique?'}</h2><p class="sub">${PM.mode==='quick'?'Mixed from every topic, in random order. The real paper has about 8 points of these.':'For each statement, choose how you would open the proof. This is the decision the exam never makes for you. Several statements come in look-alike pairs that open differently, and the order reshuffles so you cannot memorize it.'}</p><div id="pmc"></div></div>`;wireBack();
    mcRun($('#pmc',pane),list,st,{tools:'<button class="btn" id="qShuf">Reshuffle</button>',wire:b=>{const s=$('#qShuf',b);if(s)s.addEventListener('click',()=>{st.order=null;st.pos=0;renderPractice();});}});return;
  }
  /* browse */
  const list=PRAC.filter(p=>(pf.topic==='all'||p.t===pf.topic)&&(pf.src==='all'||p.g===pf.src)&&(pf.status==='all'||(pf.status==='todo'?!S.pr[p.id]:pf.status==='weak'?(S.pr[p.id]==='miss'||S.pr[p.id]==='shaky'):S.pr[p.id]==='got')));
  if(!PM.sel||!list.find(p=>p.id===PM.sel))PM.sel=list.length?list[0].id:null;
  const pool=PRAC.filter(p=>pf.topic==='all'||p.t===pf.topic);const got=pool.filter(p=>S.pr[p.id]==='got').length;
  let h=`<div style="display:flex;flex-direction:column;gap:14px">${back}<div class="chips" role="group" aria-label="Topic">${[['all','All']].concat(TOPICS.map(t=>[t,TOPIC_NAME(t)])).map(([id,nm])=>`<button class="chip" data-pt="${id}" aria-pressed="${pf.topic===id}">${esc(nm)} <span class="n">${PRAC.filter(p=>id==='all'||p.t===id).length}</span></button>`).join('')}</div>`;
  h+=`<div class="bar"><div class="tools"><label class="small" for="pSrc">Source</label><select id="pSrc">${SRC_GROUPS.map(([v,n])=>`<option value="${v}" ${pf.src===v?'selected':''}>${n} (${PRAC.filter(p=>(v==='all'||p.g===v)&&(pf.topic==='all'||p.t===pf.topic)).length})</option>`).join('')}</select>
  <label class="small" for="pSt">Show</label><select id="pSt">${[['all','Everything'],['todo','Not tried'],['weak','Missed or Almost'],['got','Got it']].map(([v,n])=>`<option value="${v}" ${pf.status===v?'selected':''}>${n}</option>`).join('')}</select></div><span class="progress">${got} of ${pool.length} marked “Got it”</span></div><div class="meter"><i style="width:${pool.length?got/pool.length*100:0}%"></i></div>`;
  h+=`<div class="practice"><div class="plist" id="plist">${list.map(p=>`<button class="pitem" data-sel="${p.id}" aria-pressed="${p.id===PM.sel}"><small>${esc(p.s)} · ${p.k==='proof'?'proof':'short answer'}${p.lv==='opt'?' · optional':''}</small><span class="pt">${plainStart(p.q)}</span>${S.pr[p.id]?stLabel[S.pr[p.id]]:''}</button>`).join('')||'<p class="empty">No problems match these filters.</p>'}</div><div id="pbox"></div></div></div>`;
  pane.innerHTML=h;wireBack();
  $$('[data-pt]',pane).forEach(b=>b.addEventListener('click',()=>{pf.topic=b.dataset.pt;PM.sel=null;renderPractice();}));
  $('#pSrc',pane).addEventListener('change',e=>{pf.src=e.target.value;PM.sel=null;renderPractice();});
  $('#pSt',pane).addEventListener('change',e=>{pf.status=e.target.value;PM.sel=null;renderPractice();});
  const show=()=>{const p=getP(PM.sel);if(p)player($('#pbox',pane),p,{onNext:()=>{const i=list.findIndex(x=>x.id===PM.sel);if(list.length){PM.sel=list[(i+1)%list.length].id;$$('[data-sel]',pane).forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.sel===PM.sel)));show();const el=$(`[data-sel="${PM.sel}"]`,pane);if(el)el.scrollIntoView({block:'nearest'});if(innerWidth<900)$('#pbox',pane).scrollIntoView({behavior:'smooth'});}},nextLabel:'Next problem →',onRate:(q,g)=>{const it=$(`[data-sel="${q.id}"]`,pane);if(it){const old=$('.st',it);if(old)old.remove();it.insertAdjacentHTML('beforeend',stLabel[g]);}}});};
  $$('[data-sel]',pane).forEach(b=>b.addEventListener('click',()=>{PM.sel=b.dataset.sel;$$('[data-sel]',pane).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));show();if(innerWidth<900)$('#pbox',pane).scrollIntoView({behavior:'smooth'});}));
  show();typeset($('#plist',pane));
}
function plainStart(html){
  const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','k':'ᵏ','i':'ⁱ'},SUB={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','n':'ₙ','k':'ₖ','m':'ₘ','i':'ᵢ'};
  const SYM={'\\forall':'∀','\\exists':'∃','\\in':'∈','\\notin':'∉','\\mid':'|','\\nmid':'∤','\\leq':'≤','\\geq':'≥','\\le':'≤','\\ge':'≥','\\lt':'<','\\gt':'>','\\neq':'≠','\\Rightarrow':'⇒','\\Leftarrow':'⇐','\\Leftrightarrow':'⇔','\\iff':'⇔','\\wedge':'∧','\\vee':'∨','\\neg':'¬','\\subseteq':'⊆','\\subsetneq':'⊊','\\cup':'∪','\\cap':'∩','\\sum':'Σ','\\prod':'Π','\\emptyset':'∅','\\sqrt':'√','\\pi':'π','\\theta':'θ','\\infty':'∞','\\times':'×','\\pm':'±','\\oplus':'⊕','\\equiv':'≡','\\sin':'sin','\\cos':'cos','\\tan':'tan','\\ln':'ln','\\log':'log','\\max':'max','\\min':'min','\\backslash':'\\'};
  let t=html.replace(/<[^>]+>/g,' ').replace(/\$+/g,'')
    .replace(/\\mathbb\{([NZQR])\}/g,(m,c)=>({N:'ℕ',Z:'ℤ',Q:'ℚ',R:'ℝ'})[c])
    .replace(/\\text\{([^}]*)\}/g,'$1')
    .replace(/\\[{}]/g,m=>m[1]==='{'?'\u0001':'\u0002')
    .replace(/\\[,;!: ]/g,' ').replace(/\\\\/g,' ')
    .replace(/\\(ldots|dots|cdots)/g,'…').replace(/\\cdot/g,'·')
    .replace(/\^\{([^{}]+)\}/g,(m,c)=>SUP[c]||'^('+c+')').replace(/_\{([^{}]+)\}/g,(m,c)=>SUB[c]||'_('+c+')')
    .replace(/\\[td]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(m,a,b)=>(a.length>1?'('+a+')':a)+'/'+(b.length>1?'('+b+')':b))
    .replace(/\\(displaystyle|tfrac|dfrac|frac|left|right|bigg|Bigg|big|Big|overline|mathrm)\b/g,'')
    .replace(/\\[a-zA-Z]+/g,m=>SYM[m]||'')
    .replace(/\^([0-9nki])(?![0-9])/g,(m,c)=>SUP[c]).replace(/_([0-9nkmi])(?![0-9])/g,(m,c)=>SUB[c])
    .replace(/[{}]/g,'').replace(/\u0001/g,'{').replace(/\u0002/g,'}').replace(/\s+/g,' ').replace(/\s([,.)])/g,'$1').trim();
  return esc(t.slice(0,110))+(t.length>110?'…':'');
}


/* ---------- NOTES (reference) ---------- */
function renderNotes(){
  const pane=$('#pane-notes');
  let toc='<aside class="toc" aria-label="Topics"><p class="toc-h">Reference</p><ol>';
  SECTIONS.forEach((s,i)=>{toc+=`<li><button class="toc-i${S.done[s.id]?' done':''}" data-jump="${s.id}"><span class="toc-n">${s.unit?s.unit.n:(i===0?'·':'★')}</span><span>${esc(s.nav)}</span></button></li>`;});
  toc+='</ol></aside>';
  let nav='<nav class="ntnav" aria-label="Jump to topic">'+SECTIONS.map(s=>`<button class="btn${S.done[s.id]?' done':''}" data-jump="${s.id}">${esc(s.nav)}</button>`).join('')+'</nav>';
  let body='<article class="notes" id="notesBody">';
  SECTIONS.forEach(s=>{
    body+=`<section class="ns" id="n-${s.id}"><header class="ns-head"><p class="ns-eye">${s.pri?`<span class="pri ${s.pri}">${s.pri==='must'?'Must know':'Know well'}</span>`:''}<span>${s.eye}</span></p><h2>${s.title}</h2>`;
    if(s.kw)body+=`<div class="kws"><span class="kws-l">Say these words</span>${s.kw.map(k=>`<span class="kwc">${k}</span>`).join('')}</div>`;
    body+=`</header><div class="sl">${s.id==='start'?s.html+'<p>These are all the lessons in one place, for looking things up. To learn a topic for the first time, use the <b>Learn</b> tab: it walks you through each lesson, checks you understood, then has you write proofs.</p>':s.html}</div>`;
    if(s.unit)body+=`<div class="ns-foot"><button class="btn primary" data-learn="${s.id}">Learn this step by step →</button><button class="btn" data-cards="${s.id}">${CARDS.filter(c=>c.t===s.id).length} flashcards</button></div>`;
    body+='</section>';
  });
  body+='</article>';
  pane.innerHTML=toc+`<div class="notes-main">${nav}${body}</div>`;
  if(!pane.dataset.wired){pane.dataset.wired='1';pane.addEventListener('click',e=>{
    const j=e.target.closest('[data-jump]');if(j){$('#n-'+j.dataset.jump).scrollIntoView({behavior:'smooth'});return;}
    const l=e.target.closest('[data-learn]');if(l){goLearn(l.dataset.learn,0);return;}
    const c=e.target.closest('[data-cards]');if(c){goCards(c.dataset.cards);}
  });}
  typeset(pane);
}
window.addEventListener('scroll',()=>{
  if(tab!=='notes')return;const body=$('#notesBody');if(!body)return;
  const r=body.getBoundingClientRect();const tot=r.height-innerHeight;const f=Math.min(1,Math.max(0,-r.top/Math.max(1,tot)));$('#rprog').style.width=(f*100)+'%';
  let cur=SECTIONS[0].id;for(const s of SECTIONS){const el=$('#n-'+s.id);if(el&&el.getBoundingClientRect().top<140)cur=s.id;}
  $$('#pane-notes .toc-i').forEach(b=>b.classList.toggle('on',b.dataset.jump===cur));$$('#pane-notes .ntnav .btn').forEach(b=>b.classList.toggle('on',b.dataset.jump===cur));
},{passive:true});

/* ---------- FLASHCARDS ---------- */
const filt={cards:'all'};
function chipsHTML(kind,list,countFn){
  return `<div class="chips" role="group" aria-label="Topic">`+[['all','All']].concat(list.map(t=>[t,TOPIC_NAME(t)])).map(([id,nm])=>`<button class="chip" data-chip="${id}" aria-pressed="${filt[kind]===id}">${esc(nm)} <span class="n">${countFn(id)}</span></button>`).join('')+`</div>`;
}
let cardPos=0,flipped=false,cardsReview=false;let cardOrder=CARDS.map((_,i)=>i);
function cardList(){return cardOrder.map(i=>Object.assign({i},CARDS[i])).filter(c=>(filt.cards==='all'||c.t===filt.cards)&&(!cardsReview||S.cards[c.i]!=='got'));}
function renderCards(){
  const pane=$('#pane-cards');const list=cardList();if(cardPos>=list.length)cardPos=0;
  const known=CARDS.filter((c,i)=>S.cards[i]==='got'&&(filt.cards==='all'||c.t===filt.cards)).length;
  const tot=CARDS.filter(c=>filt.cards==='all'||c.t===filt.cards).length;
  let h=chipsHTML('cards',TOPICS,id=>CARDS.filter(c=>id==='all'||c.t===id).length);
  h+=`<div class="bar"><span class="progress">${known} of ${tot} known</span><div class="tools"><button class="btn" id="cShuffle">Shuffle</button><button class="btn" id="cReview" aria-pressed="${cardsReview}">Only cards to review</button></div></div><div class="meter"><i style="width:${tot?known/tot*100:0}%"></i></div>`;
  if(!list.length){h+=`<p class="empty">Nothing left to review here. Every card in this set is marked as known.</p>`;pane.innerHTML=h;wireChips(pane,'cards',renderCards);$('#cReview',pane).addEventListener('click',()=>{cardsReview=!cardsReview;cardPos=0;renderCards();});return;}
  const c=list[cardPos];
  h+=`<div class="card" id="card" tabindex="0" role="button" aria-label="Flip card"><div class="meta"><span class="tag">${esc(TOPIC_NAME(c.t))}</span>${S.cards[c.i]==='got'?'<span class="small" style="color:var(--good)">known</span>':S.cards[c.i]==='again'?'<span class="small" style="color:var(--again)">review</span>':''}<span class="num">${cardPos+1} / ${list.length}</span></div>
  <span class="side">${flipped?'Answer':'Prompt'}</span><p class="q">${c.f}</p>${flipped?`<p class="a">${c.b}</p>`:''}<p class="hint">${flipped?'Did you know it?':'Tap the card or press space to flip'}</p></div>
  <div class="grade"><button class="btn" id="cPrev" aria-label="Previous">←</button><button class="btn again" id="cAgain">Again</button><button class="btn got" id="cGot">Got it</button><button class="btn" id="cNext" aria-label="Next">→</button></div>
  <p class="keys"><kbd>space</kbd> flip · <kbd>1</kbd> again · <kbd>2</kbd> got it · <kbd>←</kbd><kbd>→</kbd> move</p>`;
  pane.innerHTML=h;wireChips(pane,'cards',()=>{cardPos=0;flipped=false;renderCards();});
  const flip=()=>{flipped=!flipped;renderCards();};
  $('#card',pane).addEventListener('click',flip);
  const grade=g=>{S.cards[c.i]=g;save();flipped=false;cardPos=(cardPos+1)%Math.max(1,cardList().length);renderCards();};
  $('#cAgain',pane).addEventListener('click',()=>grade('again'));$('#cGot',pane).addEventListener('click',()=>grade('got'));
  $('#cPrev',pane).addEventListener('click',()=>{cardPos=(cardPos-1+list.length)%list.length;flipped=false;renderCards();});
  $('#cNext',pane).addEventListener('click',()=>{cardPos=(cardPos+1)%list.length;flipped=false;renderCards();});
  $('#cShuffle',pane).addEventListener('click',()=>{for(let i=cardOrder.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cardOrder[i],cardOrder[j]]=[cardOrder[j],cardOrder[i]];}cardPos=0;flipped=false;renderCards();});
  $('#cReview',pane).addEventListener('click',()=>{cardsReview=!cardsReview;cardPos=0;flipped=false;renderCards();});
  typeset(pane);
}
document.addEventListener('keydown',e=>{
  if(tab!=='cards'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(e.key===' '){e.preventDefault();flipped=!flipped;renderCards();}
  else if(e.key==='1')$('#cAgain')&&$('#cAgain').click();else if(e.key==='2')$('#cGot')&&$('#cGot').click();
  else if(e.key==='ArrowRight')$('#cNext')&&$('#cNext').click();else if(e.key==='ArrowLeft')$('#cPrev')&&$('#cPrev').click();
});
function wireChips(pane,kind,cb){$$('[data-chip]',pane).forEach(b=>b.addEventListener('click',()=>{filt[kind]=b.dataset.chip;cb();}));}



/* ---------- MOCK MIDTERMS ---------- */
let mockK=null,timerH=null;const mockSt={};
function renderMock(){
  const pane=$('#pane-mock');
  if(!mockK){
    pane.innerHTML=`<p class="sub">Two full papers in the real format: 40 points, 110 minutes, closed book, only the reference sheet. Write the proofs on paper, then mark yourself with each question's checklist.</p>
    <div class="mocks">${Object.keys(MOCKS).map(k=>`<button class="mockcard" data-mk="${k}"><span class="eyebrow">Mock ${k}</span><b>${MOCKS[k].title}</b><span class="small">${k==='A'?'Fall 2025 layout':'Fall 2026 sample and Fall 2024 layout'} · ${MOCKS[k].qs.length} questions</span><span class="small">${S.mock[k]!==undefined?'Last score '+S.mock[k]+' / 40':'Not taken yet'}</span></button>`).join('')}</div>
    <div class="qpanel"><span class="lab" style="color:var(--accent)">Provided reference (same as the real paper)</span><div class="stem" style="font-size:16px">${REFSHEET}</div></div>`;
    $$('[data-mk]',pane).forEach(b=>b.addEventListener('click',()=>{mockK=b.dataset.mk;if(!mockSt[mockK])mockSt[mockK]={phase:'intro',ans:{},marks:{},end:0};renderMock();window.scrollTo(0,0);}));
    typeset(pane);return;
  }
  const M=MOCKS[mockK],st=mockSt[mockK];
  if(st.phase==='intro'){
    pane.innerHTML=`<button class="btn" id="mkBack" style="align-self:flex-start">← All mocks</button><span class="eyebrow">Mock ${mockK} · 40 points · 110 minutes</span><h1>${M.title}</h1><div class="sub">${M.intro}</div>
    <p class="note">Exam conditions: paper and pencil, phone away, notes closed. When the clock runs out the paper grades itself.</p>
    <div class="row-btns"><button class="btn primary" id="mkStart">Start the 110-minute clock</button><button class="btn" id="mkNo">Open without a timer</button></div>`;
    $('#mkBack',pane).addEventListener('click',()=>{mockK=null;renderMock();});
    $('#mkStart',pane).addEventListener('click',()=>{st.phase='run';st.end=Date.now()+110*60000;renderMock();});
    $('#mkNo',pane).addEventListener('click',()=>{st.phase='run';st.end=0;renderMock();});
    typeset(pane);return;
  }
  const graded=st.phase==='graded';
  let h=`<div class="timer"><button class="btn" id="mkBack">← All mocks</button>${graded?`<span class="score" id="mkScore"></span>`:`<span class="clock" id="mkClock">${st.end?'':'No timer'}</span><button class="btn primary" id="mkFin">Finish and grade</button>`}</div>`;
  h+=`<p class="sub">${graded?'Quick questions are graded for you. For each written question, tick only what your paper shows; the total updates as you go.':'Answer the quick questions here. Write every proof on paper, numbered like the real booklet.'}</p>`;
  M.qs.forEach((q,i)=>{
    const auto=q.kind==='tf'||q.kind==='mc';
    h+=`<div class="mq" data-mq="${i}"><div class="mq-h"><span>Q${q.n} · ${q.pts} pt${q.pts>1?'s':''}</span>${graded&&auto?(st.ans[i]===q.a?'<span class="st got">+'+q.pts+'</span>':'<span class="st miss">0</span>'):''}</div><div class="stem">${q.q}</div>`;
    if(auto){const opts=q.kind==='tf'?['True','False']:q.o;
      h+=`<div class="opts">${opts.map((o,j)=>{let c='';if(graded){if(j===q.a)c='right';else if(st.ans[i]===j)c='wrong';}else if(st.ans[i]===j)c='chosen';return `<button class="opt ${c}" data-mp="${j}" ${graded?'disabled':''}><b>${L[j]}</b><span>${o}</span></button>`;}).join('')}</div>`;
      if(graded)h+=`<p class="note">${q.sol}</p>`;}
    else if(graded){h+=`<div class="reveal"><span class="lab">Model solution</span><div class="solbox">${q.sol}</div><span class="lab">Marking checklist</span><ul class="rubric">${q.rubric.map((r,k)=>`<li><input type="checkbox" id="mk-${mockK}-${i}-${k}" data-pts="${r[0]}"><label for="mk-${mockK}-${i}-${k}">${r[1]} <span class="pts">${r[0]} pt${r[0]>1?'s':''}</span></label></li>`).join('')}</ul></div>`;}
    else h+=`<p class="small">Write this on paper.</p>`;
    h+=`</div>`;
  });
  if(graded)h+=`<div class="qpanel"><span class="lab" style="color:var(--accent)">After the mock</span><p class="small" style="margin:0">Rewrite every question you lost points on within a day. This button puts each written question where your ticks add up to less than full marks into your review queue.</p><div class="row-btns"><button class="btn primary" id="mkRedo">Send lost-point questions to my review queue</button><span class="small" id="mkRedoMsg"></span></div><div class="row-btns"><button class="btn" id="mkAI">Mark the whole paper with AI</button></div><div id="mkAIBox"></div></div><div class="row-btns"><button class="btn" id="mkReset">Reset this mock</button></div>`;
  pane.innerHTML=h;
  $('#mkBack',pane).addEventListener('click',()=>{mockK=null;renderMock();});
  $$('[data-mq]',pane).forEach(box=>{const i=+box.dataset.mq;
    $$('[data-mp]',box).forEach(b=>b.addEventListener('click',()=>{st.ans[i]=+b.dataset.mp;$$('.opt',box).forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');}));
    $$('.rubric input',box).forEach(c=>c.addEventListener('change',()=>{let g=0;$$('.rubric input',box).forEach(x=>{if(x.checked)g+=+x.dataset.pts;});st.marks[i]=g;score();}));
  });
  const auto=()=>M.qs.reduce((s,q,i)=>s+((q.kind==='tf'||q.kind==='mc')&&st.ans[i]===q.a?q.pts:0),0);
  function score(){const t=auto()+Object.values(st.marks).reduce((a,b)=>a+b,0);$('#mkScore').textContent=t+' / 40';S.mock[mockK]=t;save();}
  if(graded){score();$('#mkReset',pane).addEventListener('click',()=>{mockSt[mockK]={phase:'intro',ans:{},marks:{},end:0};renderMock();});$('#mkAI',pane).addEventListener('click',()=>{const b=$('#mkAIBox',pane);if(b.innerHTML){b.innerHTML='';return;}aiPanel(b,mockPrompt(mockK),{intro:'This gives you one prompt with every written question on this paper, its model solution and its checklist.'});});$('#mkRedo',pane).addEventListener('click',()=>{let n=0;M.qs.forEach((q,i)=>{if(q.kind==='proof'&&(st.marks[i]||0)<q.pts){const id='m:'+mockK+':'+i;S.rev[id]={due:Date.now(),n:((S.rev[id]||{}).n||0)+1};S.pr[id]='miss';n++;}});save();$('#mkRedoMsg',pane).textContent=n?`Added ${n} question${n>1?'s':''}. Find them in Practice → Review queue.`:'No lost points on written questions. Nice.';});}
  else{
    const fin=()=>{st.phase='graded';if(timerH){clearInterval(timerH);timerH=null;}renderMock();window.scrollTo(0,0);};
    $('#mkFin',pane).addEventListener('click',fin);
    if(timerH){clearInterval(timerH);timerH=null;}
    if(st.end){const tick=()=>{const c=$('#mkClock');if(!c)return;const ms=st.end-Date.now();if(ms<=0){fin();return;}c.textContent=`${Math.floor(ms/60000)}:${String(Math.floor(ms%60000/1000)).padStart(2,'0')} left`;c.classList.toggle('low',ms<600000);};tick();timerH=setInterval(tick,1000);}
  }
  typeset(pane);
}



/* ---------- PROGRESS ---------- */
// Midterm readiness (0 to 100): topics learned, quick-question accuracy and best mock. Also shown on the Study Deck course picker.
function readiness(){
  const ts=TOPICS.map(t=>topicInfo(t));
  const qm=MCQ.filter(q=>q.t!=='tech'),qR=qm.filter(q=>S.mc[q.id]===1).length,qA=qm.filter(q=>S.mc[q.id]!==undefined).length;
  const best=Math.max(-1,...Object.values(S.mock));
  return Math.round(0.8*ts.reduce((a,s)=>a+s.pct,0)/ts.length+0.05*(qA?qR/qA*100:0)+0.15*(best>0?best/40*100:0));
}
function renderProgress(){
  const pane=$('#pane-progress');
  const ts=TOPICS.map(t=>[t,topicInfo(t)]);
  const nL=ts.filter(([,s])=>s.learned).length;
  const ex=PRAC.filter(isExamLv),exG=ex.filter(p=>S.pr[p.id]==='got').length;
  const qm=MCQ.filter(q=>q.t!=='tech'),qR=qm.filter(q=>S.mc[q.id]===1).length,qA=qm.filter(q=>S.mc[q.id]!==undefined).length;
  const best=Math.max(-1,...Object.values(S.mock));const due=dueList().length;
  const ready=readiness();
  let h=`<div class="pg-hero"><div class="pg-ready"><span class="pg-l">Midterm readiness</span><span class="pg-big">${ready}%</span><p class="small">Mostly from proofs you marked “Got it” in each topic, plus quick-question accuracy and your best mock.</p></div>
  <div class="pg-kpis"><div class="tile"><span class="pg-l">Topics learned</span><span class="tile-v">${nL} / ${TOPICS.length}</span><span class="tile-s">all four Learn steps done</span></div>
  <div class="tile"><span class="pg-l">Proofs</span><span class="tile-v">${exG} / ${ex.length}</span><span class="tile-s">core, exam-level and past-midterm “Got it”</span></div>
  <div class="tile"><span class="pg-l">Review queue</span><span class="tile-v">${due}</span><span class="tile-s">due today${upcoming()?` · ${upcoming()} later`:''}</span></div>
  <div class="tile"><span class="pg-l">Best mock</span><span class="tile-v">${best>=0?best+' / 40':'–'}</span><span class="tile-s">${Object.keys(S.mock).length} of ${Object.keys(MOCKS).length} taken</span></div></div></div>`;
  const acts=[];
  const fu=firstUnlearned();
  if(due)acts.push(['review',`Clear your review queue`,`${due} proof${due>1?'s':''} due today`]);
  if(fu!=='after'){const ti=topicInfo(fu);const st=ti.st.findIndex(x=>!x);acts.push(['learn:'+fu+':'+st,`Topic ${UNITS.find(u=>u.id===fu).n}: ${TOPIC_NAME(fu)}`,`Next step: ${STEPN[st]}`]);}
  if(nL>=2)acts.push(['mixed','Do a mixed exam set','Four proofs with the topic hidden']);
  if(best<0&&nL>=8)acts.push(['mock','Take Mock Midterm A, timed','Most topics are learned: time to rehearse the real paper']);
  h+=`<h2 class="pg-h">Do these next</h2><ol class="plan">${acts.map((a,i)=>`<li><button class="plan-i" data-act="${a[0]}"><span class="plan-n">${i+1}</span><span class="plan-t"><b>${esc(a[1])}</b><span>${esc(a[2])}</span></span><span class="plan-go">→</span></button></li>`).join('')}</ol>`;
  const ec={};Object.entries(S.err).forEach(([id,a])=>a.forEach(k=>{(ec[k]=ec[k]||[]).push(id);}));
  const er=ERR.filter(e=>ec[e[0]]).sort((a,b)=>ec[b[0]].length-ec[a[0]].length);
  h+=`<h2 class="pg-h">Your most common mistakes</h2>`+(er.length?`<div class="mrows">${er.map(([k,lab,fix])=>`<div class="erow"><span><b>${lab}</b><span class="msub"> · ${ec[k].length} proof${ec[k].length>1?'s':''}</span></span><button class="btn" data-fix="${k}">${fix}</button></div>`).join('')}</div>`:`<p class="small">When you mark a proof “Missed” or “Almost”, tag what went wrong. Your most common mistakes show up here, each with its fix.</p>`);
  h+=`<h2 class="pg-h">Topics</h2><div class="mrows">${ts.map(([t,s])=>`<button class="mrow" data-go="${t}"><span class="mrow-h"><b>${UNITS.find(u=>u.id===t).n}. ${esc(TOPIC_NAME(t))}</b>${s.learned?'<span class="st got">learned</span>':''}<span class="mpct">${s.pct}%</span></span><span class="meter2"><i style="width:${s.pct}%"></i></span><span class="msub">${s.st[0]?'Read':'Not read'} · Check ${s.cR}/${s.checks} · Guided ${s.gG}/${s.gN} · Exam-level ${s.eG}/${s.eN}</span></button>`).join('')}</div>`;
  h+=`<p class="small" id="syncNote">${syncNote}</p><div class="row-btns"><button class="btn" id="resetAll">Reset all progress</button><span id="resetConfirm"></span></div>`;
  pane.innerHTML=h;
  $$('[data-go]',pane).forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.go;const st=topicInfo(t).st.findIndex(x=>!x);goLearn(t,st<0?3:st);}));
  $$('[data-act]',pane).forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.act;if(a==='review'||a==='mixed')goPractice(a);else if(a==='mock'){mockK='A';if(!mockSt.A)mockSt.A={phase:'intro',ans:{},marks:{},end:0};showTab('mock');}else{const [,t,st]=a.split(':');goLearn(t,+st);}}));
  $$('[data-fix]',pane).forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.fix;const e=ERR.find(x=>x[0]===k);const ids=ec[k]||[];const tcount={};ids.forEach(id=>{const p=getP(id);if(p&&p.t!=='mock')tcount[p.t]=(tcount[p.t]||0)+1;});const top=Object.keys(tcount).sort((a,b)=>tcount[b]-tcount[a])[0];
    if(e[3])e[3]();else if(k==='def')goCards(top||'all');else if(k==='gap'&&top)goLearn(top,0);else goPractice('review');}));
  $('#resetAll',pane).addEventListener('click',()=>{$('#resetConfirm',pane).innerHTML=`<span class="small">This clears every answer, mark and draft${cloud?' on every device':''}.</span> <button class="btn again" id="resetYes">Yes, reset</button>`;$('#resetYes',pane).addEventListener('click',()=>{const th=S.theme;S=fresh();S.theme=th;save();LP.t='start';LP.step=0;rendered.notes=0;renderProgress();});});
}

/* ---------- boot ---------- */
applyTheme();countdown();
(function(){const h=(location.hash||'').slice(1);showTab(TABS.includes(h)?h:'learn');})();
