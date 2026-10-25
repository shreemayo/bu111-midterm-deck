/* ================= MATH 137 deck engine ================= */
const META_EXAM=Date.UTC(2026,9,26,23,0,0); // Mon Oct 26 2026, 7:00 pm Toronto
const KEY='m137deck.v1';
const DAY=864e5;
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36);};
BANK.forEach((b,i)=>{b.id='b'+hash(b.src+'|'+b.q);b.i=i;});
TRAPS.forEach(t=>{t.id='t'+hash(t.q);});
TOOLS.forEach(t=>{t.id='d'+hash(t.q);});
CARDS.forEach(c=>{c.id='c'+hash(c.f);});
DEFS.forEach(d=>{d.id='f'+hash(d.name);});
BREAK.forEach(t=>t.v.forEach(v=>{v.id='k'+hash(v[0]);}));
SPOT.forEach(s=>{s.id='s'+hash(s.q+s.lines[0]);});
CHECK.forEach(c=>{c.id='v'+hash(c.tex);});
const BYID={};BANK.forEach(b=>BYID[b.id]=b);
const UNIT=id=>UNITS.find(u=>u.id===id);
const CORE=UNITS.filter(u=>!u.bonus);
const PROOFS=[];UNITS.forEach(u=>(u.worked||[]).forEach((w,i)=>{if(w.proof)PROOFS.push({u:u.id,i,w});}));
const inScope=BANK.filter(b=>!b.out);

/* ---------- state ---------- */
const fresh=()=>({done:{},ls:{},ck:{},pr:{},mc:{},draft:{},rub:{},cards:{},tools:{},traps:{},wk:{},mock:{},rev:{},err:{},defs:{},brk:{},spot:{},chk:{},lpos:null,theme:'auto'});
let S=fresh();
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(fresh(),JSON.parse(r));}catch(e){}
const LOAD_T=S._t||0; // local timestamp before this visit changed anything
let cloud=null,pushT=null,syncNote='Progress is saved in this browser.';
const H=window.M137_HOST||null;
const pack=()=>{let ready=null;try{ready=readiness().pct;}catch(e){}return {s:JSON.stringify(S),t:S._t||Date.now(),sum:{ready,at:Date.now()}};};
const cloudPush=()=>{if(!cloud)return;clearTimeout(pushT);pushT=setTimeout(()=>{pushT=null;cloud.set(pack()).catch(e=>{if(e&&e.code!=='unavailable'){cloud=null;syncNote='Progress is saved in this browser.';setSync();}});},H?4000:1200);};
const save=()=>{S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}cloudPush();updateTopBar();};
const flush=()=>{if(cloud&&pushT){clearTimeout(pushT);pushT=null;try{cloud.set(pack(),true);}catch(e){}}};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
const setSync=()=>{const sn=document.getElementById('syncNote');if(sn)sn.textContent=syncNote;};
(async()=>{try{
  if(!H)return;
  if(!H.user){syncNote=H.offline?'You are offline, so account sync is paused. Progress is saved in this browser.':'You are studying as a guest, so progress stays in this browser. Create a free account to keep it on every device.';setSync();return;}
  const ref={get:async()=>H.remote,set:(o,keep)=>H.set(o,keep)};
  const d=await ref.get();const local=LOAD_T,remote=(d&&d.t)||0;
  if(d&&d.s&&remote>local){try{S=Object.assign(fresh(),JSON.parse(d.s));try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}applyTheme();rendered={};showTab(tab);}catch(e){}}
  cloud=ref;syncNote='Progress saves to your Study Deck account, so it follows you to any device where you log in.';
  if(remote<local||(d&&d.s&&remote===local&&!d.sum))cloudPush();
  setSync();
}catch(e){}})();

/* ---------- helpers ---------- */
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const L='ABCDEFG';
let mjQueue=[];
const fitMath=el=>{(el||document).querySelectorAll('mjx-container:not([display="true"])').forEach(m=>{m.classList.remove('wide');const p=m.parentElement;if(!p)return;if(m.getBoundingClientRect().width>p.getBoundingClientRect().width-4)m.classList.add('wide');});};
const greekFix=el=>{el.querySelectorAll('.lab,.ns-eye,.msec,.pg-h,.fl,.eyebrow,.mgroup,.sl h3').forEach(n=>{const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);const hits=[];while(w.nextNode())if(/[εδ]/.test(w.currentNode.nodeValue)&&!w.currentNode.parentElement.closest('.nc,mjx-container'))hits.push(w.currentNode);hits.forEach(t=>{const sp=document.createElement('span');sp.innerHTML=esc(t.nodeValue).replace(/([εδ])/g,'<span class="nc">$1</span>');t.replaceWith(...sp.childNodes);});});};
const typeset=el=>{if(!el)return;greekFix(el);const MJ=window.MathJax;if(MJ&&MJ.typesetPromise){MJ.typesetClear&&MJ.typesetClear([el]);MJ.typesetPromise([el]).then(()=>fitMath(el)).catch(()=>{});}else mjQueue.push(el);};
let fitT=null;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>fitMath(document),200);});
window.MathJax=window.MathJax||{};
window.MathJax.startup=Object.assign(window.MathJax.startup||{},{typeset:false,ready:()=>{MathJax.startup.defaultReady();const q=mjQueue;mjQueue=[];q.forEach(e=>{if(document.body.contains(e))MathJax.typesetPromise([e]).then(()=>fitMath(e)).catch(()=>{});});}});
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','k':'ᵏ','x':'ˣ','i':'ⁱ','+':'⁺','-':'⁻','−':'⁻'},SUB={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','n':'ₙ','k':'ₖ','i':'ᵢ','j':'ⱼ','x':'ₓ','+':'₊','-':'₋','−':'₋'};
const PS_CMD={'\\to':'→','\\infty':'∞','\\varepsilon':'ε','\\epsilon':'ε','\\delta':'δ','\\alpha':'α','\\beta':'β','\\theta':'θ','\\pi':'π','\\sin':' sin','\\cos':' cos','\\tan':' tan','\\ln':' ln','\\log':' log','\\lim':' lim','\\sup':' sup','\\inf':' inf','\\max':' max','\\min':' min','\\leq':'≤','\\le':'≤','\\geq':'≥','\\ge':'≥','\\neq':'≠','\\ne':'≠','\\lt':'<','\\gt':'>','\\cdot':'·','\\times':'×','\\in':'∈','\\notin':'∉','\\cup':'∪','\\cap':'∩','\\setminus':'∖','\\circ':'∘','\\Rightarrow':'⇒','\\Leftarrow':'⇐','\\iff':'⇔','\\implies':'⇒','\\ldots':'…','\\dots':'…','\\cdots':'…','\\pm':'±','\\mid':'|','\\forall':'∀','\\exists':'∃','\\emptyset':'∅','\\varnothing':'∅','\\approx':'≈','\\lfloor':'⌊','\\rfloor':'⌋','\\lceil':'⌈','\\rceil':'⌉','\\infty':'∞','\\quad':' ','\\qquad':' ','\\text':'','\\mathrm':'','\\operatorname':''};
const psMap=(t,M)=>{const a=[...t];return a.length&&a.every(c=>M[c])?a.map(c=>M[c]).join(''):null;};
const psWrap=t=>{t=t.trim();return /^[\w.√π∞εₙₖ₀-₉⁰-⁹]+$/.test(t)&&!/^\d+[a-zA-Z]/.test(t)||/^\(.*\)$/.test(t)?t:'('+t+')';};
const plainStem=h=>{let t=String(h).replace(/<svg[\s\S]*?<\/svg>/g,' [graph] ').replace(/<p class="small">In words:[\s\S]*?<\/p>/g,' ').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\$+/g,' ');
 t=t.replace(/\\\{/g,'\u0001').replace(/\\\}/g,'\u0002').replace(/\\mathbb\{(\w)\}/g,(m,c)=>({R:'ℝ',N:'ℕ',Z:'ℤ',Q:'ℚ'}[c]||c)).replace(/\\(displaystyle|left|right|big|Big|bigg|,|;|!|:)(?![a-zA-Z])/g,'').replace(/\\left|\\right/g,'');
 t=t.replace(/\\[a-zA-Z]+/g,m=>m in PS_CMD?PS_CMD[m]:m);
 const G='(\\{[^{}]*\\}|[^\\s{}\\\\])',ung=x=>x[0]==='{'?x.slice(1,-1):x;let prev;
 do{prev=t;
  t=t.replace(/\\sqrt\s*\{([^{}]*)\}/g,(m,a)=>'√'+psWrap(a));
  t=t.replace(new RegExp('\\\\[dt]?frac\\s*'+G+'\\s*'+G,'g'),(m,a,b)=>psWrap(ung(a))+'/'+psWrap(ung(b)));
  t=t.replace(/lim_\{([^{}]*)\}/g,(m,a)=>'lim('+a.replace(/\s+/g,'')+') ').replace(/lim_(\w)/g,'lim($1) ');
  t=t.replace(/\^\{([^{}]*)\}/g,(m,a)=>psMap(a,SUP)??'^('+a+')').replace(/\^([^\s{}\\])/g,(m,a)=>SUP[a]||'^'+a);
  t=t.replace(/_\{([^{}]*)\}/g,(m,a)=>psMap(a,SUB)??'_'+psWrap(a)).replace(/_([^\s{}\\])/g,(m,a)=>SUB[a]||'_'+a);
 }while(t!==prev);
 return t.replace(/\\[a-zA-Z]+/g,'').replace(/[{}]/g,'').replace(/\u0001/g,'{').replace(/\u0002/g,'}').replace(/\s+([,.;:?)])/g,'$1').replace(/\(\s+/g,'(').replace(/\s+/g,' ').trim();};
const toPlain=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,'[graph, described below]\n').replace(/<br\s*\/?>/g,'\n').replace(/<\/(p|li|div)>/g,'\n').replace(/<li>/g,'- ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\\lt/g,'<').replace(/\\gt/g,'>').replace(/\n{3,}/g,'\n\n').trim();
const stLabel={got:'Got it',shaky:'Almost',miss:'Missed'};
const kindLabel={mc:'Multiple choice',tf:'True / false',sa:'Short answer',la:'Long answer'};

/* two-tap confirm (dialogs are blocked in some viewers) */
const confirm2=(btn,fn,label='Tap again to confirm')=>{if(btn.dataset.armed){fn();return;}const t=btn.textContent;btn.dataset.armed=1;btn.textContent=label;btn.classList.add('again');setTimeout(()=>{if(document.body.contains(btn)){delete btn.dataset.armed;btn.textContent=t;btn.classList.remove('again');}},4000);};
/* ---------- theme, countdown ---------- */
const applyTheme=()=>{const t=S.theme||'auto';if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;const b=$('#themeBtn');if(b)b.textContent='Theme: '+t[0].toUpperCase()+t.slice(1);};
$('#themeBtn').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme||'auto'];applyTheme();save();};
const countdown=()=>{const el=$('#countdown');if(!el)return;const ms=META_EXAM-Date.now();if(ms<=0){el.textContent='';return;}const h=Math.floor(ms/3.6e6),d=Math.floor(h/24);el.textContent=d>=1?`${d}d ${h%24}h left`:`${h}h ${Math.floor(ms/6e4)%60}m left`;};
countdown();setInterval(countdown,60000);
const updateTopBar=()=>{const r=$('#rprog');if(r)r.style.width=readiness().pct+'%';};

/* ---------- review queue (same rules as the MATH 135 deck) ---------- */
function sched(id,g){
 const now=Date.now(),cap=t=>Math.max(now+36e5,Math.min(t,META_EXAM-12*36e5));const r=S.rev[id];
 if(g==='miss')S.rev[id]={due:cap(now+DAY),n:(r?r.n:0)+1};
 else if(g==='shaky')S.rev[id]={due:cap(now+2*DAY),n:(r?r.n:0)+1};
 else if(r&&!r.confirm)S.rev[id]={due:cap(now+3*DAY),n:r.n+1,confirm:true};
 else delete S.rev[id];
}
const endOfToday=()=>{const d=new Date();d.setHours(23,59,59,999);return d.getTime();};
const dueList=()=>Object.keys(S.rev).filter(id=>BYID[id]&&S.rev[id].due<=endOfToday()).sort((a,b)=>S.rev[a].due-S.rev[b].due);
const upcoming=()=>Object.keys(S.rev).filter(id=>BYID[id]&&S.rev[id].due>endOfToday()).length;

/* ---------- tabs and routing ---------- */
const TABS=['learn','practice','mock','cards','notes','progress'];
let tab='learn',rendered={};
const setHash=h=>{try{history.replaceState(null,'','#'+h);}catch(e){}};
const showTab=(t,sub)=>{tab=t;$$('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t?'true':'false'));TABS.forEach(p=>{const el=$('#pane-'+p);el.hidden=p!==t;});
 if(t==='learn')renderLearn();if(t==='practice')renderPractice();if(t==='mock')renderMock();if(t==='cards')renderCards();if(t==='notes'&&!rendered.notes){renderNotes();rendered.notes=1;}if(t==='progress')renderProgress();
 setHash(t+(t==='practice'&&PM.mode?'/'+PM.mode:t==='learn'?'/'+LP.u:sub?'/'+sub:''));scrollTo({top:0});};
$$('.tab').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='practice'&&tab==='practice')PM.mode=null;showTab(b.dataset.tab);});
const goLearn=(u,step=0)=>{LP.u=u;LP.step=step;S.lpos={u,step};save();showTab('learn');};
const goPractice=m=>{PM.mode=m;PM.sel=null;showTab('practice');};
const goNotes=id=>{showTab('notes',id);setTimeout(()=>{const s=$('#ns-'+id);if(s)s.scrollIntoView({behavior:'smooth'});},60);};

/* ================= LEARN ================= */
const STEPS=[['Lesson','Read it'],['Worked examples','Step through'],['Quick check','A few questions'],['Exam questions','Do them on paper']];
const LP={u:(S.lpos&&S.lpos.u&&UNITS.some(x=>x.id===S.lpos.u))?S.lpos.u:'u0',step:(S.lpos&&S.lpos.step)||0};
const unitStatus=u=>S.done[u.id]?'done':(S.ls[u.id]||S.ck[u.id])?'part':'';
const unitBank=uid=>BANK.filter(b=>b.t===uid&&!b.out);
const avail=u=>u.bonus?[0]:[0,1,2,3].filter(i=>i===0||(i===1&&(u.worked||[]).length)||(i===2&&u.checks.length)||(i===3&&unitBank(u.id).length));
function renderLearn(){
 const pane=$('#pane-learn');const u=UNIT(LP.u);const av=avail(u);if(!av.includes(LP.step))LP.step=0;
 const toc=`<nav class="toc" aria-label="Units"><p class="toc-h">Units</p><ol>${UNITS.map(x=>`<li><button class="toc-i ${x.id===u.id?'on':''} ${unitStatus(x)}" data-u="${x.id}"><span class="toc-n">${S.done[x.id]?'✓':x.n}</span><span>${esc(x.short)}</span></button></li>`).join('')}</ol><p class="toc-p">${Object.keys(S.done).filter(k=>UNIT(k)&&!UNIT(k).bonus).length} of ${CORE.length} done</p></nav>`;
 const nav=`<div class="ntnav">${UNITS.map(x=>`<button class="btn ${x.id===u.id?'on':''} ${S.done[x.id]?'done':''}" data-u="${x.id}">${x.n}. ${esc(x.short)}</button>`).join('')}</div>`;
 const pri=u.p==='must'?'<span class="pri must">Must know</span>':u.p==='well'?'<span class="pri well">Quick marks</span>':'<span class="pri out">Past cutoff</span>';
 const nb=unitBank(u.id).length;
 const okStep=i=>i===0?S.ls[u.id]>=1:i===1?((u.worked||[]).length&&(u.worked||[]).every((w,j)=>S.wk[u.id+':'+j])):i===2?(u.checks.length&&u.checks.every((c,j)=>S.ck[u.id]&&S.ck[u.id][j]===1)):i===3?(nb&&unitBank(u.id).filter(b=>S.pr[b.id]==='got').length>=Math.min(3,nb)):false;
 const steps=av.map((i,k)=>{const sub=i===1?`${(u.worked||[]).length} examples`:i===2?`${u.checks.length} questions`:i===3?`${nb} questions`:STEPS[i][1];
  return `<button class="lstep ${okStep(i)?'ok':''}" role="tab" aria-selected="${LP.step===i}" data-step="${i}"><b>${k+1}. ${STEPS[i][0]}</b><span>${sub}</span></button>`;}).join('');
 const newbie=!Object.keys(S.ls).length&&!Object.keys(S.done).length;
 pane.innerHTML=`${toc}<div class="notes-main">${nav}${newbie?`<p class="note">New here? <button class="linkbtn" data-start>Start here</button> takes two minutes and explains how the deck works.</p>`:''}<div class="lhead"><p class="ns-eye"><span>Unit ${u.n}</span><span>·</span><span>${esc(u.sec)}</span><span>·</span><span>${esc(u.time)}</span>${pri}</p><h2>${esc(u.title)}</h2><div class="kws"><span class="kws-l">Key ideas</span>${u.k.map(k=>`<span class="kwc">${esc(k)}</span>`).join('')}</div>${av.length>1?`<div class="lsteps" role="tablist">${steps}</div>`:''}</div><div class="lstage" id="lstage"></div><div class="bar lnav"><button class="btn" id="lprev">← Back</button><button class="btn done-btn" id="ldone" aria-pressed="${!!S.done[u.id]}">${S.done[u.id]?'✓ Unit done':'Mark unit done'}</button><button class="btn primary" id="lnext">Next →</button></div></div>`;
 const sb=$('[data-start]',pane);if(sb)sb.onclick=()=>goNotes('start');
 $$('[data-u]',pane).forEach(b=>b.onclick=()=>{LP.u=b.dataset.u;LP.step=0;S.lpos={u:LP.u,step:0};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});});
 $$('[data-step]',pane).forEach(b=>b.onclick=()=>{LP.step=+b.dataset.step;S.lpos={u:LP.u,step:LP.step};save();renderLearn();});
 $('#ldone').onclick=()=>{if(S.done[u.id])delete S.done[u.id];else S.done[u.id]=1;save();renderLearn();};
 const idx=UNITS.indexOf(u),k=av.indexOf(LP.step);
 $('#lprev').disabled=idx===0&&k===0;
 $('#lprev').onclick=()=>{if(k>0)LP.step=av[k-1];else if(idx>0){const p=UNITS[idx-1],pa=avail(p);LP.u=p.id;LP.step=pa[pa.length-1];}S.lpos={u:LP.u,step:LP.step};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});};
 $('#lnext').onclick=()=>{if(LP.step===0)S.ls[u.id]=1;if(k<av.length-1)LP.step=av[k+1];else{if(!S.done[u.id]&&!u.bonus)S.done[u.id]=1;if(idx<UNITS.length-1){LP.u=UNITS[idx+1].id;LP.step=0;}}S.lpos={u:LP.u,step:LP.step};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});};
 if(idx===UNITS.length-1&&k===av.length-1)$('#lnext').disabled=true;
 const st=$('#lstage');
 if(LP.step===0){st.innerHTML=`<article class="notes"><section class="ns"><div class="sl">${u.lesson}</div></section></article>`;mountDemos(st);if(!S.ls[u.id]){S.ls[u.id]=1;save();}}
 else if(LP.step===1){st.innerHTML=(u.worked||[]).map((w,i)=>`<div class="qpanel" id="wk${i}"></div>`).join('');(u.worked||[]).forEach((w,i)=>player($('#wk'+i),w,u.id+':'+i));}
 else if(LP.step===2){st.innerHTML=u.checks.map((c,i)=>`<div class="qpanel" id="ck${i}"></div>`).join('');u.checks.forEach((c,i)=>checkQ($('#ck'+i),c,u.id,i));}
 else{const items=unitBank(u.id);st.innerHTML=`<p class="small">Every past-paper and quiz question on this unit, with full solutions. Do them on paper first.</p><div class="practice"><div class="plist" id="lplist"></div><div id="lpanel"></div></div>`;listAndPanel($('#lplist'),$('#lpanel'),items);}
 typeset(pane);
}

/* worked-example player (also the proof walkthroughs) */
function player(el,w,key){
 let shown=S.wk[key]?w.steps.length:0;let asking=-1,answered={};
 const draw=()=>{
  const lines=w.steps.slice(0,shown).map((s,i)=>`<div class="pb-line ${s.scratch?'scratch':''}"><span class="pb-n">${s.scratch?'S':i+1-w.steps.slice(0,i).filter(x=>x.scratch).length}</span><div>${s.s}${s.w?`<span class="pb-why">${s.w}</span>`:''}</div></div>`).join('');
  const nxt=asking>=0?w.steps[asking]:null;let ask='';
  if(nxt&&nxt.ask){ask=`<div class="pb-ask"><span class="lab">Your turn</span><p class="stem" style="font-size:16px">${nxt.ask.q}</p><div class="opts">${nxt.ask.o.map((o,i)=>`<button class="opt" data-a="${i}"><b>${L[i]}</b><span>${o}</span></button>`).join('')}</div><div class="askfb"></div></div>`;}
  el.innerHTML=`<div class="meta"><span class="tag">${w.proof?'Proof':'Worked example'}</span><span class="num">${shown}/${w.steps.length} steps</span></div><p style="margin:0;font-weight:700;color:var(--accent)">${esc(w.t)}</p><p class="stem">${w.q}</p>${w.proof?'<p class="small">Gold lines marked S are scratch work (how you find the numbers). Purple numbered lines are what you actually write on the exam.</p>':''}<div class="pb">${lines}</div>${ask}<div class="row-btns">${asking>=0?'':shown<w.steps.length?`<button class="btn primary" data-act="next">${shown===0?'Start':'Next step'}</button><button class="btn" data-act="all">Show all</button>`:`<span class="small">✓ Done. Now cover it up and try writing it yourself.</span><button class="btn" data-act="reset">Replay</button>`}</div>`;
  $$('[data-act]',el).forEach(b=>b.onclick=()=>{const a=b.dataset.act;
   if(a==='next'){if(asking>=0)return;const prev=w.steps[shown-1];if(prev&&prev.ask&&!answered[shown-1]){asking=shown-1;draw();return;}shown++;}
   if(a==='all'){shown=w.steps.length;asking=-1;}
   if(a==='reset'){shown=0;asking=-1;answered={};}
   if(shown>=w.steps.length){S.wk[key]=1;save();}draw();});
  $$('.pb-ask .opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.a,a=nxt.ask.a;$$('.pb-ask .opt',el).forEach((o,j)=>{o.disabled=true;if(j===a)o.classList.add('right');else if(j===i)o.classList.add('wrong');});$('.askfb',el).innerHTML=`<p class="note">${i===a?'<span class="ok">Right.</span> ':'<span class="miss">Not quite.</span> '}${nxt.ask.why}</p><div class="row-btns"><button class="btn primary" data-go="1">Continue</button></div>`;$('[data-go]',el).onclick=()=>{answered[asking]=1;asking=-1;shown++;if(shown>=w.steps.length){S.wk[key]=1;save();}draw();};typeset(el);});
  typeset(el);
 };draw();
}

/* quick check question */
function checkQ(el,c,uid,i){
 const prev=S.ck[uid]&&S.ck[uid][i];
 el.innerHTML=`<div class="meta"><span class="tag">Check ${i+1}</span>${prev===1?'<span class="st got">✓ right last time</span>':prev===0?'<span class="st miss">missed last time</span>':''}</div><p class="stem">${c.q}</p><div class="opts">${c.o.map((o,j)=>`<button class="opt" data-j="${j}"><b>${L[j]}</b><span>${o}</span></button>`).join('')}</div><div class="fb"></div>`;
 $$('.opt',el).forEach(b=>b.onclick=()=>{const j=+b.dataset.j;$$('.opt',el).forEach((o,k)=>{o.disabled=true;if(k===c.a)o.classList.add('right');else if(k===j)o.classList.add('wrong');});S.ck[uid]=S.ck[uid]||{};S.ck[uid][i]=j===c.a?1:0;save();$('.fb',el).innerHTML=`<p class="note">${j===c.a?'<span class="ok">Right.</span> ':'<span class="miss">Not quite.</span> '}${c.why}</p>`;typeset(el);});
}

/* ================= interactive demos ================= */
function mountDemos(root){
 const nl=$('#nlDemo',root);if(nl)numberLine(nl);
 const ep=$('#epsDemo',root);if(ep)epsBand(ep);
}
function numberLine(el){
 let a=3,r=2,op='lt';
 const draw=()=>{const W=600,X=x=>40+(x+6)*(520/18);const lo=a-r,hi=a+r;let seg='',txt='';
  if(op==='lt'||op==='le'){seg=`<line class="seg" x1="${X(Math.max(lo,-6))}" y1="40" x2="${X(Math.min(hi,12))}" y2="40"/>`+[lo,hi].map(v=>v>=-6&&v<=12?`<circle class="dot" cx="${X(v)}" cy="40" r="6" ${op==='le'?'style="fill:var(--accent)"':''}/>`:'').join('');txt=op==='lt'?`$|x-${a}|\\lt ${r}\\iff ${lo}\\lt x\\lt ${hi}$, the open interval $(${lo},${hi})$.`:`$|x-${a}|\\leq ${r}\\iff ${lo}\\leq x\\leq ${hi}$, the closed interval $[${lo},${hi}]$.`;}
  else if(op==='gt'){seg=`<line class="seg" x1="${X(-6)}" y1="40" x2="${X(Math.max(lo,-6))}" y2="40"/><line class="seg" x1="${X(Math.min(hi,12))}" y1="40" x2="${X(12)}" y2="40"/>`+[lo,hi].map(v=>v>=-6&&v<=12?`<circle class="dot" cx="${X(v)}" cy="40" r="6"/>`:'').join('');txt=`$|x-${a}|\\gt ${r}\\iff x\\lt ${lo}$ or $x\\gt ${hi}$: two rays.`;}
  else{seg=`<line class="seg" x1="${X(Math.max(lo,-6))}" y1="40" x2="${X(Math.min(hi,12))}" y2="40"/>`+[lo,hi,a].map(v=>v>=-6&&v<=12?`<circle class="dot" cx="${X(v)}" cy="40" r="6"/>`:'').join('');txt=`$0\\lt|x-${a}|\\lt ${r}\\iff x\\in(${lo},${hi})$ and $x\\neq ${a}$: the interval with the centre taken out.`;}
  let ticks='';for(let v=-6;v<=12;v+=2)ticks+=`<line class="axis" x1="${X(v)}" y1="34" x2="${X(v)}" y2="46"/><text x="${X(v)}" y="66" text-anchor="middle">${v}</text>`;
  el.querySelector('.nlv').innerHTML=`<svg class="nl" viewBox="0 0 ${W} 76" role="img" aria-label="Number line"><line class="axis" x1="30" y1="40" x2="${W-30}" y2="40"/>${ticks}${seg}<circle class="ctr" cx="${X(a)}" cy="18" r="4"/><text x="${X(a)}" y="12" text-anchor="middle" style="fill:var(--gold)">a</text></svg><p class="small" style="font-size:14px">${txt}</p>`;typeset(el);};
 el.innerHTML=`<div class="ex"><span class="lab">Try it · absolute value as distance</span><div class="slider-row"><label>centre $a$ <input type="number" id="nla" value="3" min="-4" max="10" step="1"></label><label>radius $r$ <input type="number" id="nlr" value="2" min="1" max="6" step="1"></label><select id="nlop"><option value="lt">|x − a| &lt; r</option><option value="le">|x − a| ≤ r</option><option value="gt">|x − a| &gt; r</option><option value="p">0 &lt; |x − a| &lt; r</option></select></div><div class="nlv"></div></div>`;
 $('#nla',el).oninput=e=>{a=Math.max(-4,Math.min(10,+e.target.value||0));draw();};$('#nlr',el).oninput=e=>{r=Math.max(1,Math.min(6,+e.target.value||1));draw();};$('#nlop',el).onchange=e=>{op=e.target.value;draw();};draw();
}
function epsBand(el){
 let eps=0.05;
 const draw=()=>{const L0=0.5,a=n=>(n+3)/(2*n+5),W=600,Hh=220,n0=1,n1=40,X=n=>40+(n-n0)*(540/(n1-n0)),ymin=0.45,ymax=0.62,Y=v=>Hh-24-(Math.min(Math.max(v,ymin),ymax)-ymin)/(ymax-ymin)*(Hh-44);
  const N=1/(4*eps);let dots='';for(let n=n0;n<=n1;n++){const inb=Math.abs(a(n)-L0)<eps;dots+=`<circle cx="${X(n)}" cy="${Y(a(n))}" r="${n>N?4:3.2}" style="fill:${n>N?'var(--accent)':inb?'var(--gold)':'var(--again)'}"/>`;}
  const nx=N<n0?X(n0):N>n1?X(n1):X(N);
  el.querySelector('.epv').innerHTML=`<svg class="nl" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Sequence terms and the epsilon band"><rect x="40" y="${Y(L0+eps)}" width="540" height="${Math.max(1,Y(L0-eps)-Y(L0+eps))}" style="fill:var(--accent-soft)"/><line class="axis" x1="40" y1="${Y(L0)}" x2="580" y2="${Y(L0)}" style="stroke-dasharray:4 4"/><text x="584" y="${Y(L0)+4}">L</text><line x1="${nx}" y1="10" x2="${nx}" y2="${Hh-24}" style="stroke:var(--gold);stroke-width:2"/><text x="${nx+4}" y="20" style="fill:var(--gold)">N = ${N.toFixed(2)}</text>${dots}<line class="axis" x1="40" y1="${Hh-24}" x2="580" y2="${Hh-24}"/><text x="40" y="${Hh-6}">n = 1</text><text x="560" y="${Hh-6}">n = 40</text></svg><p class="small" style="font-size:14px">$a_n=\\frac{n+3}{2n+5}\\to\\frac12$. With $\\varepsilon=${eps}$, the proof picks $N=\\frac1{4\\varepsilon}=${N.toFixed(2)}$. Every term after $N$ (purple) is inside the band $(L-\\varepsilon,L+\\varepsilon)$. Make ε smaller and watch $N$ move right. That's what "$N$ depends on $\\varepsilon$" means.</p>`;typeset(el);};
 el.innerHTML=`<div class="ex"><span class="lab">Try it · the ε band</span><div class="slider-row"><label>ε = <input type="range" id="epr" min="0.006" max="0.06" step="0.002" value="0.05"></label><span id="epv"></span></div><div class="epv"></div></div>`;
 $('#epr',el).oninput=e=>{eps=+(+e.target.value).toFixed(3);draw();};draw();
}

/* ================= PRACTICE ================= */
const PM={mode:null,f:'all',src:'all',sel:null,mix:null,mi:0,ck:0,thm:0,sp:0,df:0};
const SRC_GROUPS=[['all','All sources'],['cn','Course notes problems'],['aq','Quizzes, practice quizzes and Mobius'],['lec','Instructors\' lecture notes'],['past','Past midterms'],['orig','Deck originals']];
const srcGroup=s=>/^Notes/.test(s)&&!/new/.test(s)?'cn':/^(Quiz|Practice|Mobius)/.test(s)?'aq':/^(Bembenek|Payne|Kotecha|Garbary|Yadavalli|Valencia|Lee)/.test(s)?'lec':/^F2\d/.test(s)?'past':'orig';
const missCount=()=>BANK.filter(b=>S.pr[b.id]==='miss'||S.pr[b.id]==='shaky').length;
const nRight=o=>Object.values(o).filter(x=>x===1).length;
const FL={u:'all',src:'all',k:'all',st:'all'};
const PAPERS=['F25','F24','F23','F22'];
const SRC_OPTS=[['all','All sources'],['cn','Course notes problems'],['aq','Quizzes, practice quizzes and Mobius'],['lec','Instructors\' lecture notes (all sections)'],['past','All past midterms'],...PAPERS.map(p=>['p:'+p,'Fall 20'+p.slice(1)+' midterm, in paper order']),['orig','Deck originals']];
const ST_OPTS=[['all','Any status'],['new','Not tried yet'],['redo','Missed or Almost'],['got','Got it']];
const K_OPTS=[['all','Any type'],['mc','Multiple choice'],['tf','True / false'],['sa','Short answer'],['la','Long answer']];
const passFL=(b,f)=>{f=f||FL;if(f.src.startsWith('p:')){if(b.pp!==f.src.slice(2))return false;}else{if(b.out)return false;if(f.src!=='all'&&srcGroup(b.src)!==f.src)return false;}
 if(f.u!=='all'&&b.t!==f.u)return false;if(f.k!=='all'&&b.k!==f.k)return false;const s=S.pr[b.id];
 if(f.st==='new'&&s)return false;if(f.st==='redo'&&!(s==='miss'||s==='shaky'))return false;if(f.st==='got'&&s!=='got')return false;return true;};
const openBank=(preset={})=>{Object.assign(FL,{u:'all',src:'all',k:'all',st:'all'},preset);PM.mode='bank';PM.sel=null;setHash('practice/bank');renderPractice();scrollTo({top:0});};
function renderPractice(){
 const pane=$('#pane-practice');
 if(PM.mode==='papers'){PM.mode='bank';Object.assign(FL,{u:'all',src:'p:F25',k:'all',st:'all'});}
 if(PM.mode==='unit'){PM.mode='bank';}
 if(PM.mode==='miss'){PM.mode='bank';Object.assign(FL,{u:'all',src:'all',k:'all',st:'redo'});}
 if(!PM.mode){
  const trapsDone=[...TRAPS,...BANK.filter(b=>b.k==='tf')].filter(t=>(S.traps[t.id]??(S.pr[t.id]==='got'?1:undefined))===1).length;
  const due=dueList().length,brkN=BREAK.reduce((s,t)=>s+t.v.length,0),redo=missCount();
  const prog=(n,d)=>`<span class="mc-prog"><i style="width:${d?Math.round(n/d*100):0}%"></i></span><span class="mc-n">${n} / ${d}</span>`;
  const gotIn=arr=>arr.filter(b=>S.pr[b.id]==='got').length;
  const pool=k=>k==='past'?BANK.filter(b=>b.pp):inScope.filter(b=>srcGroup(b.src)===k);
  const card=(attrs,title,desc,foot='')=>`<button class="mockcard" ${attrs}><b>${title}</b><span class="small">${desc}</span>${foot?`<span class="mc-foot">${foot}</span>`:''}</button>`;
  pane.innerHTML=`<div class="pp-head"><h2>Practice</h2><p class="small">${inScope.length} exam-style questions with full solutions, plus short drills for the skills 137 tests most.</p></div>
  <section class="psec"><p class="mgroup">Start each session here</p><div class="modes three">
   ${card('data-m="review"',`Today's review${due?`<span class="badge">${due}</span>`:''}`,due?`${due} question${due>1?'s':''} due. Misses come back the next day, “Almost” ones two days later.`:`Nothing due${upcoming()?` today (${upcoming()} coming up)`:''}. Questions you miss come back here.`)}
   ${card('data-m="mixed"','Mixed set','5 questions with the topic hidden, like the real paper. Leans toward your weak units.')}
   ${card('data-bank="redo"',`Redo my mistakes${redo?`<span class="badge">${redo}</span>`:''}`,'Everything you marked Missed or Almost, in one list.')}
  </div></section>
  <section class="psec"><p class="mgroup">Question bank</p><p class="small psub">One list of every question. Each card opens it with a filter already set, and you can change the unit, source, type or status from there.</p><div class="modes">
   ${card('data-bank="all"','All questions',`Every in-scope question, filterable by unit.`,prog(gotIn(inScope),inScope.length))}
   ${card('data-bank="cn"','Course notes problems','The end-of-section problems plus the worked examples. The outline says each quiz reuses one almost word for word.',prog(gotIn(pool('cn')),pool('cn').length))}
   ${card('data-bank="aq"','Quizzes','Real quizzes, practice quizzes and the Mobius practice assignments (1 to 7).',prog(gotIn(pool('aq')),pool('aq').length))}
   ${card('data-bank="lec"','Lecture-note examples','Worked examples, exercises and in-class quick checks from every section’s lecture notes.',prog(gotIn(pool('lec')),pool('lec').length))}
   ${card('data-bank="past"','Past midterms','Fall 2022 to 2025, in paper order with rubrics. Questions on later material (IVT, bisection) are left out.',prog(gotIn(pool('past')),pool('past').length))}
  </div></section>
  <section class="psec"><p class="mgroup">Proof skills</p><div class="modes">
   ${card('data-m="proof"','Proof walkthroughs',`${PROOFS.length} proofs, one line at a time: scratch work, then the write-up.`,prog(PROOFS.filter(p=>S.wk[p.u+':'+p.i]).length,PROOFS.length))}
   ${card('data-m="checker"','N and δ checker','Type the N or δ from your scratch work and see if it actually works.',prog(nRight(S.chk),CHECK.length))}
   ${card('data-m="spot"','Spot the mistake','Proofs that each lose marks on one line. Find the line.',prog(nRight(S.spot),SPOT.length))}
   ${card('data-m="defs"','Definition builder','Build each definition from pieces, with the usual wrong swaps mixed in.',prog(nRight(S.defs),DEFS.length))}
  </div></section>
  <section class="psec"><p class="mgroup">Multiple choice and true/false skills</p><div class="modes three">
   ${card('data-m="traps"','True/false traps','Statements that sound true. Have the counterexample ready.',`<span class="mc-n">${trapsDone} right so far</span>`)}
   ${card('data-m="break"','Break the theorem','Converses and missing conditions for every big theorem.',prog(nRight(S.brk),brkN))}
   ${card('data-m="tools"','Pick the method','See a limit, choose how to start it.',prog(nRight(S.tools),TOOLS.length))}
  </div></section>`;
  $$('[data-m]',pane).forEach(b=>b.onclick=()=>{PM.mode=b.dataset.m;PM.sel=null;if(PM.mode==='mixed')PM.mix=null;setHash('practice/'+PM.mode);renderPractice();scrollTo({top:0});});
  $$('[data-bank]',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.bank;openBank(k==='redo'?{st:'redo'}:k==='all'?{}:k==='past'?{src:'p:F25'}:{src:k});});
  typeset(pane);return;}
 const back=`<button class="btn" id="pback">← All practice</button>`;
 const wireBack=()=>{const b=$('#pback',pane);if(b)b.onclick=()=>{PM.mode=null;setHash('practice');renderPractice();};};
 const run={tools:toolDrill,traps:trapDrill,checker:checkerDrill,defs:defDrill,break:breakDrill,spot:spotDrill,mixed:mixedSet}[PM.mode];
 if(run){run(pane,back,wireBack);return;}
 if(PM.mode==='proof'){pane.innerHTML=`<div class="bar">${back}<span class="small">Try each proof on paper first, then step through and compare.</span></div><div class="pane-narrow" id="pbList"></div>`;wireBack();const L0=$('#pbList');L0.innerHTML=PROOFS.map((p,i)=>`<div class="qpanel" id="pb${i}"></div>`).join('');PROOFS.forEach((p,i)=>{const el=$('#pb'+i);player(el,p.w,p.u+':'+p.i);el.insertAdjacentHTML('afterbegin',`<p class="small" style="margin:0">Unit ${UNIT(p.u).n} · ${esc(UNIT(p.u).short)}</p>`);});return;}
 if(PM.mode==='review'){const items=dueList().map(id=>BYID[id]);
  pane.innerHTML=`<div class="bar">${back}<span class="small">${items.length?'Do each one on paper again before looking. Mark “Got it” only if you could do it cold.':''}</span></div>${items.length?'<div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>':`<p class="empty">Nothing due today.${upcoming()?` ${upcoming()} question${upcoming()>1?'s':''} will come back later.`:''} Questions you mark Missed or Almost show up here.</p>`}`;
  wireBack();if(items.length)listAndPanel($('#plist'),$('#ppanel'),items);return;}
 /* question bank browser */
 if(FL.src==='past')FL.src='p:F25';
 const items=BANK.filter(b=>passFL(b));
 const sel=(id,label,opts,val)=>`<label class="fsel"><span>${label}</span><select id="${id}">${opts.map(([v,l])=>`<option value="${v}" ${v===val?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
 const unitOpts=[['all','All units'],...CORE.filter(u=>u.id!=='u0').map(u=>[u.id,`${u.n}. ${u.short}`])];
 const cnt=f=>BANK.filter(b=>passFL(b,Object.assign({},FL,f))).length;
 const papers=FL.src.startsWith('p:')?`<div class="chips">${PAPERS.map(p=>`<button class="chip" data-paper="${p}" aria-pressed="${FL.src==='p:'+p}">Fall 20${p.slice(1)}<span class="n">${BANK.filter(b=>b.pp===p).length}</span></button>`).join('')}</div>`:'';
 const active=['u','src','k','st'].filter(k=>FL[k]!=='all').length;
 pane.innerHTML=`<div class="bar">${back}<span class="small">${FL.src.startsWith('p:')?'Paper order. The originals are on LEARN (Content → Midterm).':'Do each question on paper first.'}</span></div>
 <div class="filters">${sel('flU','Unit',unitOpts,FL.u)}${sel('flS','Source',SRC_OPTS,FL.src)}${sel('flK','Type',K_OPTS,FL.k)}${sel('flT','Status',ST_OPTS,FL.st)}<div class="fsum"><b>${items.length}</b> question${items.length===1?'':'s'}${active?`<button class="linkbtn" id="flReset">Clear filters</button>`:''}</div></div>
 ${papers}
 ${items.length?'<div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>':`<p class="empty">No questions match these filters.${FL.st!=='all'?' Try “Any status”.':''}</p>`}`;
 wireBack();
 const on=(id,k)=>{$('#'+id,pane).onchange=e=>{FL[k]=e.target.value;PM.sel=null;renderPractice();};};
 on('flU','u');on('flS','src');on('flK','k');on('flT','st');
 const rs=$('#flReset',pane);if(rs)rs.onclick=()=>{Object.assign(FL,{u:'all',src:'all',k:'all',st:'all'});PM.sel=null;renderPractice();};
 $$('[data-paper]',pane).forEach(b=>b.onclick=()=>{FL.src='p:'+b.dataset.paper;PM.sel=null;renderPractice();});
 if(items.length)listAndPanel($('#plist'),$('#ppanel'),items);
}
function listAndPanel(list,panel,items,o={}){
 let sel=PM.sel&&items.find(b=>b.id===PM.sel)?PM.sel:items[0].id;
 const drawList=()=>{list.innerHTML=items.map(b=>{const st=S.pr[b.id];return `<button class="pitem" aria-pressed="${b.id===sel}" data-id="${b.id}"><small>${esc(b.src)}${b.pts?` · ${b.pts} pt${b.pts>1?'s':''}`:''}${b.out?' · <span class="pri out">past cutoff</span>':''}${st?` · <span class="st ${st}">${stLabel[st]}</span>`:''}</small><span class="pt">${esc(plainStem(b.q)).slice(0,140)}</span></button>`;}).join('');
  $$('.pitem',list).forEach(x=>x.onclick=()=>{sel=x.dataset.id;PM.sel=sel;drawList();bankQ(panel,BYID[sel],()=>drawList(),next);if(innerWidth<900)panel.scrollIntoView({behavior:'smooth',block:'start'});});};
 const next=()=>{const i=items.findIndex(b=>b.id===sel);if(i<items.length-1){sel=items[i+1].id;PM.sel=sel;drawList();bankQ(panel,items[i+1],()=>drawList(),next);if(innerWidth<900)panel.scrollIntoView({behavior:'smooth',block:'start'});}};
 drawList();bankQ(panel,BYID[sel],()=>drawList(),next);
}

/* first sentence of a solution, for the "stuck?" ladder */
function firstLine(sol){
 const s=(sol||'').trim().replace(/^<p[^>]*>/,'');const len=x=>x.replace(/<[^>]+>/g,'').replace(/\$[^$]*\$/g,'xxxx').trim().length;
 let inM=false,out='';
 for(let i=0;i<s.length;i++){if(!inM&&/^<(br|\/p|ol|ul|div)/.test(s.slice(i,i+4))&&len(out)>=8)break;const c=s[i];if(c==='$')inM=!inM;out+=c;if(!inM&&c==='.'&&(i+1>=s.length||/[\s<]/.test(s[i+1]))&&len(out)>=25)break;}
 if(inM||len(out)>=len(s)-3)return '';return out;
}
let qTimer=null;
function bankQ(el,b,onGrade,next,o={}){
 if(qTimer){clearInterval(qTimer);qTimer=null;}
 const u=UNIT(b.t);const st=S.pr[b.id];const blind=!!o.blind;
 const auto=b.k==='mc'||b.k==='tf';const opts=b.k==='tf'?['True','False']:b.o;
 const mins=!auto&&b.pts?Math.max(2,Math.round(b.pts*1.7)):0;
 const ladder=(b.h||[]).map((x,j)=>['hint '+(j+1),x]);if(!auto){const f=firstLine(b.s);if(f)ladder.push(['the first line of the solution',f]);}
 let peek=0;
 el.innerHTML=`<div class="qpanel"><div class="meta">${blind?'<span class="tag">Topic hidden</span>':`<span class="tag">${esc(b.src)}</span>`}<span class="tag gold">${kindLabel[b.k]}${b.pts?` · ${b.pts} pt${b.pts>1?'s':''}`:''}</span>${b.out?'<span class="tag red">Past this term’s cutoff</span>':''}<span class="num">${o.pos?esc(o.pos):blind?'':`Unit ${u.n} · ${esc(u.short)}`}</span></div><p class="stem">${b.q}</p>
 ${auto?`<div class="opts">${opts.map((x,j)=>`<button class="opt" data-j="${j}"><b>${b.k==='tf'?(j?'F':'T'):L[j]}</b><span>${x}</span></button>`).join('')}</div>`:`<p class="small">Do it on paper before opening anything below.${mins?` On the midterm you'd have about ${mins} minutes for this.`:''}</p><details class="draft" ${S.draft[b.id]?'open':''}><summary>Notes box (saved here, but paper is better)</summary><textarea placeholder="Type your answer if you want to send it for AI marking.">${esc(S.draft[b.id]||'')}</textarea></details>`}
 <div class="row-btns">${mins?`<button class="btn" data-time>Time me (${mins} min)</button><span class="clock-s"></span>`:''}${ladder.length?`<button class="btn" data-stuck>Stuck? Show ${ladder[0][0]}</button>`:''}${auto?'':'<button class="btn primary" data-sol>Show solution</button>'}${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="ladder"></div><div class="reveal" hidden></div></div>`;
 const rev=$('.reveal',el);
 const errUI=()=>{const pe=$('.perr',rev);if(!pe)return;const g=S.pr[b.id];if(g!=='miss'&&g!=='shaky'){pe.innerHTML='';return;}const cur=S.err[b.id]||[];pe.innerHTML=`<span class="lab">What went wrong? Tap all that apply</span><div class="errs">${ERR.map(([k,lab])=>`<button class="chip" data-err="${k}" aria-pressed="${cur.includes(k)}">${lab}</button>`).join('')}</div>`;$$('[data-err]',pe).forEach(x=>x.onclick=()=>{const k=x.dataset.err;const a=S.err[b.id]||[];S.err[b.id]=a.includes(k)?a.filter(y=>y!==k):a.concat(k);if(!S.err[b.id].length)delete S.err[b.id];save();x.setAttribute('aria-pressed',String((S.err[b.id]||[]).includes(k)));});};
 const schedNote=()=>{const n=$('.psched',rev);if(!n)return;const r=S.rev[b.id];n.textContent=r?`This comes back in your review ${new Date(r.due).toDateString()===new Date().toDateString()?'later today':new Date(r.due).toLocaleDateString(undefined,{weekday:'long'})}.`:(S.pr[b.id]==='got'?'Done. This one won’t come back.':'');};
 const grade=(g,btn)=>{const gn=$('.gnote',rev);if(gn)gn.textContent='';
  if(g==='got'&&peek){g='shaky';if(gn)gn.textContent='Counted as “Almost” because you opened a hint. It comes back in two days so you can do it cold.';}
  else if(g==='got'&&b.r&&btn&&!btn.dataset.ok){const arr=S.rub[b.id]||[];const sc=b.r.reduce((s,r,i)=>s+(arr[i]?r[1]:0),0),tot=b.r.reduce((s,r)=>s+r[1],0);if(sc<tot){btn.dataset.ok=1;if(gn)gn.textContent=`Your rubric ticks add up to ${sc} / ${tot}. “Got it” means full marks on the real paper. Tick what your work shows, pick “Almost”, or tap “Got it” again if you’re sure.`;return;}}
  S.pr[b.id]=g;sched(b.id,g);if(g==='got')delete S.err[b.id];save();$$('[data-g]',rev).forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.g===g)));errUI();schedNote();onGrade&&onGrade(g);};
 const showSol=chosen=>{rev.hidden=false;const tot=b.r?b.r.reduce((s,r)=>s+r[1],0):0;
  const rub=b.r?`<span class="lab">Marking rubric (estimated)</span><p class="small">Tick only what your paper actually shows. The point total is the real one where the question comes from a past paper; the split between steps is our best estimate from the posted solutions, since the real marking schemes aren’t published.</p><ul class="rubric">${b.r.map((r,i)=>`<li><input type="checkbox" id="r${b.id}${i}" ${(S.rub[b.id]||[])[i]?'checked':''}><label for="r${b.id}${i}">${esc(r[0])} <span class="pts">${r[1]} pt${r[1]===1?'':'s'}</span></label></li>`).join('')}</ul><p class="small" id="rs${b.id}"></p>`:'';
  rev.innerHTML=`${auto?`<p class="note">${chosen===b.a?'<span class="ok">Right.</span>':'<span class="miss">Not quite.</span>'} Answer: <b>${b.k==='tf'?(b.a?'False':'True'):L[b.a]}</b></p>`:''}${blind?`<p class="small">This was <b>Unit ${u.n}: ${esc(u.short)}</b> · ${esc(b.src)}.</p>`:''}<span class="lab">Solution</span><div class="solbox">${b.s}</div>${rub}
  ${auto?'':`<span class="lab">How did it go?</span>${peek?'<p class="small">You opened a hint, so “Almost” is the honest choice.</p>':''}<div class="row-btns"><button class="btn again" data-g="miss">Missed</button><button class="btn" data-g="shaky">Almost</button><button class="btn got" data-g="got">Got it</button></div><p class="small gnote" aria-live="polite"></p>`}
  <div class="perr"></div><p class="small psched"></p>
  <div class="row-btns">${auto?'':'<button class="btn" data-ai>Mark with AI</button>'}<button class="btn primary" data-next>Next question →</button></div><div class="aibox"></div>`;
  if(b.r){const upd=()=>{const arr=b.r.map((r,i)=>$('#r'+b.id+i).checked);S.rub[b.id]=arr;const sc=b.r.reduce((s,r,i)=>s+(arr[i]?r[1]:0),0);$('#rs'+b.id).textContent=`Your score: ${sc} / ${tot}`;save();};$$('.rubric input',rev).forEach(x=>x.onchange=upd);upd();}
  $$('[data-g]',rev).forEach(x=>x.onclick=()=>grade(x.dataset.g,x));
  if(S.pr[b.id])$$('[data-g]',rev).forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.g===S.pr[b.id])));
  const ab=$('[data-ai]',rev);if(ab)ab.onclick=()=>{const box=$('.aibox',rev);if(box.innerHTML){box.innerHTML='';return;}aiPanel(box,aiPrompt(b),{typed:!!(S.draft[b.id]||'').trim()});};
  $('[data-next]',rev).onclick=()=>next&&next();
  if(!next)$('[data-next]',rev).remove();
  errUI();schedNote();typeset(rev);};
 if(auto)$$('.opt',el).forEach(x=>x.onclick=()=>{const j=+x.dataset.j;$$('.opt',el).forEach((y,k)=>{y.disabled=true;if(k===b.a)y.classList.add('right');else if(k===j)y.classList.add('wrong');});S.pr[b.id]=j===b.a?'got':'miss';sched(b.id,S.pr[b.id]);save();onGrade&&onGrade(S.pr[b.id]);const sb=$('[data-stuck]',el);if(sb)sb.remove();showSol(j);});
 const sb=$('[data-sol]',el);if(sb)sb.onclick=()=>{sb.remove();const sk=$('[data-stuck]',el);if(sk)sk.remove();showSol();};
 const sk=$('[data-stuck]',el);if(sk)sk.onclick=()=>{$('.ladder',el).insertAdjacentHTML('beforeend',`<p class="note"><span class="lab">${esc(ladder[peek][0])}</span><br>${ladder[peek][1]}</p>`);peek++;if(peek>=ladder.length)sk.remove();else sk.textContent='Still stuck? Show '+ladder[peek][0];typeset($('.ladder',el));};
 const tb=$('[data-time]',el);if(tb)tb.onclick=()=>{const c=$('.clock-s',el);const end=Date.now()+mins*60000;tb.disabled=true;const tick=()=>{if(!document.body.contains(c)){clearInterval(qTimer);return;}const ms=end-Date.now();c.textContent=ms>0?`${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')} left`:`${Math.ceil(-ms/60000)} min over`;c.classList.toggle('low',ms<60000);};tick();qTimer=setInterval(tick,1000);};
 const ta=$('textarea',el);if(ta)ta.oninput=()=>{S.draft[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 typeset(el);
}

/* ---------- AI marking (copy a prompt into your own AI chat) ---------- */
const AI_RULES=`Course rules to apply:
- This is the MATH 137 midterm (University of Waterloo, Calculus 1 for Honours Mathematics). It covers the course notes up to section 2.8 (continuity). No derivatives and no L'Hopital's rule.
- Definitions are the course's: lim a_n = L means for every epsilon > 0 there is N in R such that n > N implies |a_n - L| < epsilon. Function limits use 0 < |x - a| < delta.
- A correct answer that differs from the model solution gets full marks. Any valid N or delta is fine, including a bigger N or smaller delta than needed. Writing delta <= a and delta <= b instead of delta = min{a, b} is fine.
- Award a rubric point only if my work actually shows it. Don't fill in steps I skipped or assume what I "meant".
- Typical deductions on this course: the proof starts from the conclusion and works backwards with no forward proof; no "Let epsilon > 0", no "let n > N" or no "suppose 0 < |x - a| < delta"; N or delta depending on n or x; using a bound like |x + 4| < 6 without restricting delta (no min); using the Squeeze Theorem, MCT, FTL, FLL or Sequential Characterization without naming it or checking its conditions; using the FTL when the inside doesn't go to 0; using limit laws on a limit that doesn't exist (like lim sin n); checking only x -> infinity for horizontal asymptotes; losing a root by dividing by a variable; in a sequential characterization argument, using sequences that equal a.
- Saying something like "the top goes to infinity and the bottom to 1, so the limit is infinity" is fine if it is justified.`;
function aiPrompt(b){
 const tot=b.r?b.r.reduce((s,r)=>s+r[1],0):(b.pts||0),typed=(S.draft[b.id]||'').trim();
 let s=`You are marking my answer to a MATH 137 midterm question. Mark it the way a midterm marker would: strict but fair.\n\n${AI_RULES}\n\nQUESTION (${b.src}${tot?`, ${tot} points`:''}):\n${toPlain(b.q)}\n\nMODEL SOLUTION (for your reference only):\n${toPlain(b.s)}\n\n`;
 if(b.r)s+=`MARKING RUBRIC (${tot} points):\n${b.r.map((r,i)=>`${i+1}. [${r[1]} pt${r[1]===1?'':'s'}] ${r[0]}`).join('\n')}\n\n`;
 s+=typed?`MY ANSWER (typed):\n${typed}\n\n`:`MY ANSWER:\nA photo of my handwritten work is attached. (If there is no photo, my answer is typed right below this line.)\n\n\n`;
 s+=`Reply in this format:\n1. Score: X / ${tot||'?'}\n2. ${b.r?'Rubric: each item with ✓ or ✗ and a one-line reason, quoting my work where it matters.':'What I got right and wrong, line by line.'}\n3. The first place my answer goes wrong, if anywhere, and why a marker would take marks off.\n4. One fix: rewrite only that part the way a marker would accept it.\nDon't rewrite my whole answer unless I ask, and don't give marks for effort.`;
 return s;
}
function mockPrompt(k){
 const m=MOCKS[k],w=m.qs.filter(q=>q.kind==='la'||q.kind==='sa'),tot=w.reduce((t,q)=>t+q.pts,0);
 let s=`You are marking the written questions of my practice MATH 137 midterm. Mark the way a midterm marker would: strict but fair.\n\n${AI_RULES}\n\nPhotos of my answers are attached, labelled with question numbers.\n\n`;
 w.forEach(q=>{s+=`===== QUESTION ${q.n} (${q.pts} points) =====\n${toPlain(q.q)}\n\nMODEL SOLUTION (reference only):\n${toPlain((q.ans?q.ans+'\n':'')+q.sol)}\n\n${q.r?`RUBRIC:\n${q.r.map((r,i)=>`${i+1}. [${r[1]} pt${r[1]===1?'':'s'}] ${r[0]}`).join('\n')}\n\n`:'(Short answer: full marks for a correct final answer.)\n\n'}`;});
 s+=`Reply with:\n1. A table: question, score, and the rubric items I missed.\n2. My total out of ${tot} written points.\n3. The three most important things to fix, each pointing to the question and line.\nDon't rewrite whole answers unless I ask, and don't give marks for effort.`;
 return s;
}
function aiPanel(box,text,o={}){
 box.innerHTML=`<div class="aip"><span class="lab">Mark it with AI</span><p class="small">${o.intro||'This copies a marking prompt with the question, the model solution and the rubric.'} Paste it into any AI chat (Claude, ChatGPT, Gemini), attach a photo of your paper${o.typed?'':' or type your answer where it says'}, and send. It runs in your own chat account, so nothing here needs a key.</p>
 <div class="row-btns"><button class="btn primary" data-copy>Copy marking prompt</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude ↗</a><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT ↗</a><a class="btn" href="https://gemini.google.com/app" target="_blank" rel="noopener">Open Gemini ↗</a></div><p class="small cmsg" hidden></p>
 <details class="draft"><summary>See the prompt (it includes the model solution)</summary><textarea rows="8" spellcheck="false">${esc(text)}</textarea></details>
 <p class="small">AI markers make mistakes too. If it disagrees with the rubric and the model solution, trust those, and ask it to point to the exact line.</p></div>`;
 const ta=$('textarea',box),det=$('details',box),msg=$('.cmsg',box);
 $('[data-copy]',box).onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true;}catch(e){}
  if(!ok){det.open=true;ta.focus();ta.select();try{ta.setSelectionRange(0,text.length);ok=document.execCommand('copy');}catch(e){}}
  msg.hidden=false;msg.innerHTML=ok?'Copied. Paste it into your AI chat and attach a photo of your work.':'<b>Your browser didn’t let the page copy.</b> The prompt is selected in the box below: press <kbd>Ctrl</kbd>+<kbd>C</kbd> (<kbd>⌘</kbd>+<kbd>C</kbd> on a Mac), or on a phone tap the selection and choose Copy.';};
}

/* ---------- mixed set (topic hidden) ---------- */
function makeMix(){
 const notGot=inScope.filter(b=>S.pr[b.id]!=='got');const src=notGot.length>=15?notGot:inScope;
 const weak=new Set(CORE.filter(u=>unitMastery(u)<60).map(u=>u.id));const picked=[],used=new Set();
 ['mc','tf','sa','la','la'].forEach(k=>{const c=shuffle(src.filter(b=>b.k===k&&!picked.includes(b)&&!used.has(b.t))).sort((x,y)=>(weak.has(y.t)?1:0)-(weak.has(x.t)?1:0));const p=c[0]||shuffle(inScope.filter(b=>b.k===k&&!picked.includes(b)))[0];if(p){picked.push(p);used.add(p.t);}});
 return picked.map(b=>b.id);
}
function mixedSet(pane,back,wireBack){
 if(!PM.mix){PM.mix=makeMix();PM.mi=0;PM.mixRes={};}
 const ids=PM.mix;
 if(PM.mi>=ids.length){
  pane.innerHTML=`<div class="bar">${back}</div><div class="pane-narrow"><div class="qpanel"><span class="lab">Set done</span><ul class="plain">${ids.map((id,i)=>{const b=BYID[id],u=UNIT(b.t),g=S.pr[id];return `<li><b>${i+1}.</b> Unit ${u.n}: ${esc(u.short)} · ${esc(b.src)} · ${g?`<span class="st ${g}">${stLabel[g]}</span>`:'not marked'}</li>`;}).join('')}</ul><p class="small">Missed and Almost questions are in your review queue for tomorrow.</p><div class="row-btns"><button class="btn primary" id="mxnew">New mixed set</button></div></div></div>`;
  wireBack();$('#mxnew').onclick=()=>{PM.mix=null;mixedSet(pane,back,wireBack);};return;}
 pane.innerHTML=`<div class="bar">${back}<span class="progress">Question ${PM.mi+1} of ${ids.length}</span></div><p class="small">The topic is hidden, like on the real paper, so part of the job is working out which method to use.</p><div class="pane-narrow" id="mxq"></div>`;
 wireBack();
 bankQ($('#mxq'),BYID[ids[PM.mi]],null,()=>{PM.mi++;mixedSet(pane,back,wireBack);scrollTo({top:0});},{blind:true,pos:`${PM.mi+1} of ${ids.length}`});
}

/* ---------- Pick the method ---------- */
function toolDrill(pane,back,wireBack){
 let order=shuffle(TOOLS),i=0,right=0,done=0;
 const draw=()=>{const t=order[i];const opts=shuffle([t.a,...t.o]);
  pane.innerHTML=`<div class="bar">${back}<span class="progress">${done} answered · ${right} right</span></div><div class="pane-narrow"><div class="qpanel"><div class="meta"><span class="tag">Pick the method</span><span class="num">${i+1}/${order.length}</span></div><p class="stem">How would you start this one?</p><p class="stem" style="font-size:22px;text-align:center">${t.q}</p><div class="opts">${opts.map((k,j)=>`<button class="opt" data-k="${k}"><b>${L[j]}</b><span>${TOOL_NAMES[k]}</span></button>`).join('')}</div><div class="fb"></div></div><p class="small">On the midterm, the hard part of a limit question is usually knowing how to start. Once you know the method, the algebra is routine. The flowchart in Notes has the full decision list.</p></div>`;
  wireBack();
  $$('.opt',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.k,ok=k===t.a;$$('.opt',pane).forEach(o=>{o.disabled=true;if(o.dataset.k===t.a)o.classList.add('right');else if(o===b)o.classList.add('wrong');});done++;if(ok)right++;S.tools[t.id]=ok?1:0;save();
   $('.fb',pane).innerHTML=`<p class="note">${ok?'<span class="ok">Yes.</span> ':`<span class="miss">Start with: ${TOOL_NAMES[t.a]}.</span> `}${t.why}</p><div class="row-btns"><button class="btn primary" id="tnext">${i<order.length-1?'Next →':'Start over'}</button></div>`;$('#tnext').onclick=()=>{i=(i+1)%order.length;if(i===0){order=shuffle(TOOLS);right=0;done=0;}draw();};typeset(pane);});
  typeset(pane);};draw();
}
/* ---------- True/false traps ---------- */
function trapDrill(pane,back,wireBack){
 const pool=[...TRAPS.map(t=>({id:t.id,q:t.q,a:t.a,why:t.why,t:t.t,src:'Trap'})),...BANK.filter(b=>b.k==='tf'&&!b.out).map(b=>({id:b.id,q:b.q,a:b.a,why:b.s,t:b.t,src:b.src,bank:1}))];
 let order=shuffle(pool),i=0,right=0,done=0;
 const draw=()=>{const t=order[i];
  pane.innerHTML=`<div class="bar">${back}<span class="progress">${done} answered · ${right} right</span></div><div class="pane-narrow"><div class="qpanel"><div class="meta"><span class="tag">${esc(t.src)}</span><span class="num">Unit ${UNIT(t.t).n} · ${i+1}/${order.length}</span></div><p class="stem">${t.q}</p><div class="opts"><button class="opt" data-v="0"><b>T</b><span>True</span></button><button class="opt" data-v="1"><b>F</b><span>False</span></button></div><div class="fb"></div></div><p class="small">If you think it's false, have a counterexample in mind before you tap. That's what the real T/F questions test.</p></div>`;
  wireBack();
  $$('.opt',pane).forEach(b=>b.onclick=()=>{const v=+b.dataset.v,ok=v===t.a;$$('.opt',pane).forEach(o=>{o.disabled=true;if(+o.dataset.v===t.a)o.classList.add('right');else if(o===b)o.classList.add('wrong');});done++;if(ok)right++;S.traps[t.id]=ok?1:0;if(t.bank){S.pr[t.id]=ok?'got':'miss';sched(t.id,S.pr[t.id]);}save();
   $('.fb',pane).innerHTML=`<p class="note">${ok?'<span class="ok">Right.</span> ':'<span class="miss">Careful.</span> '}<b>${t.a?'False':'True'}.</b> ${t.why}</p><div class="row-btns"><button class="btn primary" id="tnext">${i<order.length-1?'Next →':'Start over'}</button></div>`;$('#tnext').onclick=()=>{i=(i+1)%order.length;if(i===0){order=shuffle(pool);right=0;done=0;}draw();};typeset(pane);});
  typeset(pane);};draw();
}

/* ---------- Break the theorem ---------- */
function breakDrill(pane,back,wireBack){
 const t=BREAK[PM.thm]||BREAK[0];
 pane.innerHTML=`<div class="bar">${back}<span class="progress">${nRight(S.brk)} of ${BREAK.reduce((s,x)=>s+x.v.length,0)} right</span></div><div class="chips">${BREAK.map((x,i)=>{const d=x.v.filter(v=>S.brk[v.id]===1).length;return `<button class="chip" data-th="${i}" aria-pressed="${i===PM.thm}">${esc(x.name)}<span class="n">${d}/${x.v.length}</span></button>`;}).join('')}</div>
 <div class="pane-narrow"><div class="thm"><span class="lab">${esc(t.name)} · Unit ${UNIT(t.t).n}</span>${t.stmt}</div><p class="small">Each line below is a changed version: a converse, a dropped condition, or a stronger conclusion. True or false? For false ones, think of the counterexample before you tap.</p>${t.v.map((v,i)=>`<div class="qpanel" data-v="${i}"><p class="stem" style="font-size:16px">${v[0]}</p><div class="opts two"><button class="opt" data-a="0"><b>T</b><span>True</span></button><button class="opt" data-a="1"><b>F</b><span>False</span></button></div><div class="fb"></div></div>`).join('')}
 <div class="row-btns">${PM.thm<BREAK.length-1?'<button class="btn primary" id="thnext">Next theorem →</button>':''}</div></div>`;
 wireBack();
 $$('[data-th]',pane).forEach(b=>b.onclick=()=>{PM.thm=+b.dataset.th;breakDrill(pane,back,wireBack);});
 const nx=$('#thnext',pane);if(nx)nx.onclick=()=>{PM.thm++;breakDrill(pane,back,wireBack);scrollTo({top:0});};
 $$('[data-v]',pane).forEach(card=>{const v=t.v[+card.dataset.v];$$('.opt',card).forEach(b=>b.onclick=()=>{const a=+b.dataset.a,ok=a===v[1];$$('.opt',card).forEach(o=>{o.disabled=true;if(+o.dataset.a===v[1])o.classList.add('right');else if(o===b)o.classList.add('wrong');});S.brk[v.id]=ok?1:0;save();$('.fb',card).innerHTML=`<p class="note">${ok?'<span class="ok">Right.</span> ':'<span class="miss">Not quite.</span> '}<b>${v[1]?'False':'True'}.</b> ${v[2].replace(/^(True|False)[.:]?\s*/,'')}</p>`;typeset(card);});});
 typeset(pane);
}

/* ---------- Spot the mistake ---------- */
function spotDrill(pane,back,wireBack){
 const i=PM.sp%SPOT.length,s=SPOT[i];
 pane.innerHTML=`<div class="bar">${back}<span class="progress">${i+1} of ${SPOT.length} · ${nRight(S.spot)} found first try</span></div><div class="pane-narrow"><div class="qpanel"><div class="meta"><span class="tag">Spot the mistake</span><span class="num">Unit ${UNIT(s.t).n} · ${esc(UNIT(s.t).short)}</span></div><p class="stem">${s.q}</p><p class="small">A student wrote this. One line would lose marks. Tap it.</p><div class="spot">${s.lines.map((l,j)=>`<button class="sline" data-l="${j}"><span class="pb-n">${j+1}</span><span>${l}</span></button>`).join('')}</div><div class="fb"></div></div><div class="row-btns"><button class="btn" id="spprev">← Previous</button><button class="btn primary" id="spnext">Next proof →</button></div></div>`;
 wireBack();
 $('#spprev').onclick=()=>{PM.sp=(PM.sp-1+SPOT.length)%SPOT.length;spotDrill(pane,back,wireBack);};
 $('#spnext').onclick=()=>{PM.sp=(PM.sp+1)%SPOT.length;spotDrill(pane,back,wireBack);scrollTo({top:0});};
 let first=true;
 $$('.sline',pane).forEach(b=>b.onclick=()=>{const j=+b.dataset.l,ok=j===s.bad;if(first){S.spot[s.id]=ok?1:0;save();first=false;}
  if(!ok){b.classList.add('wrong');$('.fb',pane).innerHTML=`<p class="note"><span class="miss">That line's fine.</span> Look again.</p><div class="row-btns"><button class="btn" id="spshow">Show me</button></div>`;$('#spshow').onclick=()=>reveal();return;}
  reveal();});
 const reveal=()=>{$$('.sline',pane).forEach((x,j)=>{x.disabled=true;if(j===s.bad)x.classList.add('bad');});$('.fb',pane).innerHTML=`<p class="note"><span class="miss">Line ${s.bad+1}.</span> ${s.why}</p><p class="note"><span class="ok">Fix:</span> ${s.fix}</p>`;typeset(pane);};
 typeset(pane);
}

/* ---------- Definition builder ---------- */
function defDrill(pane,back,wireBack){
 const i=PM.df%DEFS.length,d=DEFS[i];
 const pool=shuffle([...d.parts.map((p,k)=>({p,k})),...d.decoys.map(p=>({p,k:-1}))]);let placed=[],peeked=false;
 const draw=(msg='')=>{
  pane.innerHTML=`<div class="bar">${back}<span class="progress">${i+1} of ${DEFS.length} · ${nRight(S.defs)} done</span></div><div class="chips">${DEFS.map((x,j)=>`<button class="chip" data-d="${j}" aria-pressed="${j===i}">${S.defs[x.id]===1?'✓ ':''}${j+1}</button>`).join('')}</div><div class="pane-narrow"><div class="qpanel"><div class="meta"><span class="tag">Definition builder</span><span class="num">Unit ${UNIT(d.t).n}</span></div><p class="stem">Build the definition of: ${d.name}</p><div class="dslot">${placed.length?placed.map((x,j)=>`<button class="dchip on" data-out="${j}">${esc(x.p)}</button>`).join(''):'<span class="small">Tap pieces below in order. Tap a placed piece to take it back.</span>'}</div><div class="dpool">${pool.map((x,j)=>placed.includes(x)?'':`<button class="dchip" data-in="${j}">${esc(x.p)}</button>`).join('')}</div><div class="row-btns"><button class="btn primary" id="dcheck" ${placed.length?'':'disabled'}>Check</button><button class="btn" id="dclear">Clear</button><button class="btn" id="dshow">Show answer</button></div><div class="fb">${msg}</div></div><div class="row-btns"><button class="btn primary" id="dnext">Next definition →</button></div><p class="small">Why bother: the midterm can ask you to state a definition word for word, and many MC and T/F questions are a definition with one piece swapped. The fake pieces here are the usual swaps.</p></div>`;
  wireBack();
  $$('[data-d]',pane).forEach(b=>b.onclick=()=>{PM.df=+b.dataset.d;defDrill(pane,back,wireBack);});
  $$('[data-in]',pane).forEach(b=>b.onclick=()=>{placed.push(pool[+b.dataset.in]);draw();});
  $$('[data-out]',pane).forEach(b=>b.onclick=()=>{placed.splice(+b.dataset.out,1);draw();});
  $('#dclear').onclick=()=>{placed=[];draw();};
  $('#dnext').onclick=()=>{PM.df=(i+1)%DEFS.length;defDrill(pane,back,wireBack);scrollTo({top:0});};
  $('#dshow').onclick=()=>{peeked=true;if(S.defs[d.id]!==1){S.defs[d.id]=0;save();}draw(`<div class="def"><span class="lab">The definition</span>${d.parts.map(esc).join(' ')}</div>`);};
  $('#dcheck').onclick=()=>{const bad=placed.findIndex((x,j)=>x.k!==j);
   if(bad<0&&placed.length===d.parts.length){if(!peeked){S.defs[d.id]=1;save();}draw(peeked?`<p class="note"><span class="ok">Right.</span> You looked at the answer, so come back to this one later and build it cold.</p>`:`<p class="note"><span class="ok">That's it.</span> Now say it out loud once without looking.</p>`);$$('.dslot .dchip',pane).forEach(x=>x.classList.add('right'));return;}
   if(bad<0){draw(`<p class="note"><span class="miss">Right so far, but it's not finished.</span></p>`);return;}
   const x=placed[bad];draw(`<p class="note"><span class="miss">Piece ${bad+1} is off.</span> ${x.k<0?`“${esc(x.p)}” isn't part of this definition. It's a common swap.`:`“${esc(x.p)}” belongs in this definition, just not here.${d.parts.some(q=>/ε|M [<>]/.test(q))?' Order matters: ε (or M) is chosen first, then N or δ, then n or x.':''}`}</p>`);$$('.dslot .dchip',pane)[bad].classList.add('wrong');};
  typeset(pane);};
 draw();
}

/* ---------- N and δ checker ---------- */
const FNS={sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log,exp:Math.exp,sin:Math.sin,cos:Math.cos,tan:Math.tan,min:Math.min,max:Math.max};
function parseMath(src,ctx){
 const s=String(src).replace(/[εϵ]/g,' eps ').replace(/δ/g,' delta ').replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/÷/g,'/').replace(/√/g,' sqrt ').replace(/π/g,' pi ').replace(/\*\*/g,'^');
 const toks=[];let i=0;
 while(i<s.length){const c=s[i];if(/\s/.test(c)){i++;continue;}
  const m=s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);if(m){toks.push({k:'num',v:parseFloat(m[1])});i+=m[1].length;continue;}
  const w=s.slice(i).match(/^[a-zA-Z_]+/);if(w){toks.push({k:'id',v:w[0]});i+=w[0].length;continue;}
  if(c==='|')throw new Error('For absolute value, write abs( ).');
  if('+-*/^(),'.includes(c)){toks.push({k:c});i++;continue;}
  throw new Error(`I don't understand “${c}”.`);}
 if(!toks.length)throw new Error('Type something first.');
 let p=0;const peek=()=>toks[p];
 const eat=k=>{const t=toks[p];if(!t||t.k!==k)throw new Error(k===')'?'A closing bracket is missing.':`Expected “${k}”.`);p++;};
 const expr=()=>{let a=term();while(peek()&&(peek().k==='+'||peek().k==='-')){const op=toks[p++].k;a={t:'bin',op,a,b:term()};}return a;};
 const term=()=>{let a=imp();while(peek()&&(peek().k==='*'||peek().k==='/')){const op=toks[p++].k;a={t:'bin',op,a,b:imp()};}return a;};
 const imp=()=>{let a=unary();while(peek()&&(peek().k==='num'||peek().k==='id'||peek().k==='(')){a={t:'bin',op:'*',a,b:unary()};}return a;};
 const unary=()=>{if(peek()&&peek().k==='-'){p++;return {t:'neg',a:unary()};}if(peek()&&peek().k==='+'){p++;return unary();}return pow();};
 const pow=()=>{const a=atom();if(peek()&&peek().k==='^'){p++;return {t:'bin',op:'^',a,b:unary()};}return a;};
 const atom=()=>{const t=toks[p++];if(!t)throw new Error('It stops too early. Something is missing at the end.');
  if(t.k==='num')return {t:'num',v:t.v};
  if(t.k==='('){const e=expr();eat(')');return e;}
  if(t.k==='id'){const n=t.v.toLowerCase();
   if(FNS[n]){if(!peek()||peek().k!=='(')throw new Error(`Put brackets after ${n}, like ${n}(…).`);p++;const args=[expr()];while(peek()&&peek().k===','){p++;args.push(expr());}eat(')');
    if((n==='min'||n==='max')&&args.length<2)throw new Error(`${n} needs two things, like ${n}(1, e/7).`);if(n!=='min'&&n!=='max'&&args.length!==1)throw new Error(`${n} takes one input.`);return {t:'fn',f:n,args};}
   if(n==='pi')return {t:'num',v:Math.PI,name:'π'};
   const vk=ctx.vars[t.v]||ctx.vars[n];if(vk)return {t:'var',n:vk};
   if(ctx.bad&&ctx.bad[n])throw new Error(ctx.bad[n]);
   if(n==='e'&&ctx.euler)return {t:'num',v:Math.E,name:'e'};
   throw new Error(`I don't know “${t.v}”.${ctx.hint||''}`);}
  throw new Error(`Unexpected “${t.k}”.`);};
 const ast=expr();if(p<toks.length)throw new Error('I couldn’t read the whole thing. Check the brackets.');
 return ast;
}
const compileMath=ast=>{const go=nd=>{switch(nd.t){case 'num':return ()=>nd.v;case 'var':return env=>env[nd.n];case 'neg':{const a=go(nd.a);return env=>-a(env);}
 case 'bin':{const a=go(nd.a),b=go(nd.b);return nd.op==='+'?env=>a(env)+b(env):nd.op==='-'?env=>a(env)-b(env):nd.op==='*'?env=>a(env)*b(env):nd.op==='/'?env=>a(env)/b(env):env=>Math.pow(a(env),b(env));}
 case 'fn':{const fs=nd.args.map(go),F=FNS[nd.f];return env=>F(...fs.map(g=>g(env)));}}};return go(ast);};
const prettyMath=nd=>{const P={'+':1,'-':1,'*':2,'/':2,'^':4};const pr=(n,c)=>{let s,pp;switch(n.t){case 'num':s=n.name||String(+n.v.toPrecision(10));pp=5;break;case 'var':s={eps:'ε',M:'M'}[n.n]||n.n;pp=5;break;case 'neg':s='−'+pr(n.a,3);pp=3;break;case 'fn':s=(n.f==='sqrt'?'√':n.f)+'('+n.args.map(a=>pr(a,0)).join(', ')+')';pp=5;break;
 case 'bin':{const q=P[n.op];const l=pr(n.a,n.op==='^'?5:q),r=pr(n.b,n.op==='-'||n.op==='/'?q+0.5:n.op==='^'?3:q);s=l+({'+':' + ','-':' − ','*':'·','/':'/','^':'^'}[n.op])+r;pp=q;break;}}return pp<c?'('+s+')':s;};return pr(nd,0);};
const fmt=v=>!isFinite(v)?String(v):Math.abs(v)>=1e5||(Math.abs(v)<1e-3&&v!==0)?v.toExponential(2):String(+v.toPrecision(4));
/* run the tests: returns rows and extra info */
function runCheck(pb,G){
 const rows=[];let extra='';
 if(pb.kind==='N'||pb.kind==='M'){
  const vals=pb.kind==='M'?[0.5,1,5,10,100,1000,1e4,1e5]:[5,1,0.5,0.1,0.05,0.01,0.005,0.001,1e-4,1e-5];
  const good=(y,v)=>isFinite(y)&&(pb.kind==='M'?y>v:Math.abs(y-pb.L)<v);
  for(const v of vals){let N;try{N=G(pb.kind==='M'?{M:v}:{eps:v});}catch(e){N=NaN;}
   if(typeof N!=='number'||!isFinite(N)){rows.push({v,N,ok:false,why:`your N isn't a real number here (${fmt(N)})`});continue;}
   const s=Math.max(1,Math.floor(N)+1);let bad=null;
   for(let n=s;n<s+3000&&!bad;n++){const y=pb.f(n);if(!good(y,v))bad={n,y};}
   if(!bad)for(const m of [2,3,5,10,30,100,1000,1e4]){const n=Math.round(s*m);const y=pb.f(n);if(!good(y,v)){bad={n,y};break;}}
   rows.push({v,N,ok:!bad,bad});}
  const v0=pb.kind==='M'?100:0.01;let last=0;for(let n=1;n<=2e6;n++){if(!good(pb.f(n),v0))last=n;else if(n>4*last+2000)break;}
  let yours;try{yours=G(pb.kind==='M'?{M:v0}:{eps:v0});}catch(e){}
  extra=`For ${pb.kind==='M'?'M = 100':'ε = 0.01'}: ${last?`the terms are all good from n = ${last+1} on, so the smallest N that works is ${last}`:'every term already works, so any N works'}. ${isFinite(yours)?`Yours is ${fmt(yours)}. ${yours>=last?(yours>3*last+10?'Bigger than needed, which is completely fine.':'Good.'):'Too small.'}`:''}`;
 }else{
  const vals=[100,10,5,2,1,0.5,0.1,0.01,0.001,1e-4];const ts=[0.999999,0.9999,0.999,0.99,0.95,0.9,0.75,0.5,0.25,0.1,0.01,0.001];for(let k=1;k<=300;k++)ts.push(k/301);
  const passD=(d,v)=>{for(const t of ts)for(const sg of [1,-1]){const x=pb.a+sg*d*t;const y=pb.f(x);if(!isFinite(y)||!(Math.abs(y-pb.L)<v))return {x,y};}return null;};
  for(const v of vals){let d;try{d=G({eps:v});}catch(e){d=NaN;}
   if(typeof d!=='number'||!isFinite(d)||d<=0){rows.push({v,N:d,ok:false,why:`δ has to be a positive number, and here it's ${fmt(d)}`});continue;}
   const bad=passD(d,v);rows.push({v,N:d,ok:!bad,bad});}
  const v0=0.1,works=d=>passD(d,v0)===null;let biggest;
  if(works(1e6))biggest=Infinity;else{let hi=1;while(works(hi))hi*=2;let lo=0;for(let k=0;k<40;k++){const mid=(lo+hi)/2;if(works(mid))lo=mid;else hi=mid;}biggest=lo;}
  let yours;try{yours=G({eps:v0});}catch(e){}
  extra=`For ε = 0.1: ${biggest===Infinity?'any δ works':`the biggest δ that works is about ${fmt(biggest)}`}. ${isFinite(yours)?`Yours is ${fmt(yours)}. ${yours<=biggest*1.000001?(yours<biggest/3?'Smaller than needed, which is completely fine.':'Good.'):'Too big.'}`:''}`;
 }
 return {rows,extra};
}
function checkerDrill(pane,back,wireBack){
 const own=PM.ck==='own';const c=own?null:CHECK[PM.ck]||CHECK[0];
 const kindOf=own?(PM.own&&PM.own.kind)||'N':c.kind;
 const what=kindOf==='d'?'δ':'N',inVar=kindOf==='M'?'M':'ε';
 pane.innerHTML=`<div class="bar">${back}<span class="progress">${nRight(S.chk)} of ${CHECK.length} done</span></div><div class="chips">${CHECK.map((x,i)=>`<button class="chip" data-c="${i}" aria-pressed="${i===PM.ck}">${S.chk[x.id]===1?'✓ ':''}${x.kind==='d'?'δ':'N'} ${i+1}</button>`).join('')}<button class="chip" data-c="own" aria-pressed="${own}">Your own problem</button></div>
 <div class="pane-narrow"><div class="qpanel"><div class="meta"><span class="tag">N and δ checker</span><span class="num">${own?'Your own':`Unit ${UNIT(c.t).n}`}</span></div>
 ${own?`<p class="small">Test any problem from the notes or a textbook.</p><div class="ck-grid"><label>Type<select id="ckk"><option value="N">sequence → L</option><option value="M">sequence → ∞</option><option value="d">function → L as x → a</option></select></label><label>${kindOf==='d'?'f(x) =':'aₙ ='}<input id="ckf" class="ck-in" value="${esc((PM.own&&PM.own.f)||'')}" placeholder="${kindOf==='d'?'x^2 + 3x':'(n+3)/(2n+5)'}"></label>${kindOf==='M'?'':`<label>L =<input id="ckL" class="ck-in" value="${esc((PM.own&&PM.own.L)||'')}" placeholder="1/2"></label>`}${kindOf==='d'?`<label>a =<input id="cka" class="ck-in" value="${esc((PM.own&&PM.own.a)||'')}" placeholder="1"></label>`:''}</div>`:`<p class="stem">Prove $\\displaystyle ${c.tex}$.</p><p class="small">Do the scratch work on paper first. Then type the ${what} you found.</p>`}
 <div class="ck-row"><label for="ckin"><b>Your ${what} =</b></label><input id="ckin" class="ck-in wide" autocomplete="off" spellcheck="false" placeholder="type your ${what} here" value="${esc((PM.ckv&&PM.ckv[own?'own':c.id])||'')}"><button class="btn primary" id="ckgo">Test it</button></div>
 <p class="small">Type ${inVar} as ${kindOf==='M'?'M':'e (or eps)'}. You can use + − * / ^ and brackets, sqrt( ), abs( ), min( , ), max( , ). Example of the format: ${kindOf==='d'?'min(2, e/3)':kindOf==='M'?'2M + 1':'3/(2e) + 1'}.</p>
 <div id="ckout"></div>${own?'':`<div class="row-btns"><button class="btn" id="ckhint">Hint</button></div><div id="ckh"></div>`}</div>
 <p class="small">A passing test is good evidence, not a proof: the computer only tries lots of values. On the exam you still write the proof forwards, starting with “Let ε > 0”. What this catches is the most common problem: an N or δ that doesn't actually work.</p></div>`;
 wireBack();
 $$('[data-c]',pane).forEach(b=>b.onclick=()=>{PM.ck=b.dataset.c==='own'?'own':+b.dataset.c;checkerDrill(pane,back,wireBack);});
 const hb=$('#ckhint',pane);if(hb)hb.onclick=()=>{$('#ckh',pane).innerHTML=`<p class="note">${c.hint}</p>`;hb.remove();typeset(pane);};
 if(own){$('#ckk',pane).value=kindOf;$('#ckk',pane).onchange=e=>{PM.own=Object.assign(PM.own||{},{kind:e.target.value});checkerDrill(pane,back,wireBack);};}
 const out=$('#ckout',pane),inp=$('#ckin',pane);
 const go=()=>{PM.ckv=PM.ckv||{};PM.ckv[own?'own':c.id]=inp.value;
  let pb;try{
   if(own){const fs=$('#ckf',pane).value,Ls=$('#ckL',pane)?$('#ckL',pane).value:'0',as=$('#cka',pane)?$('#cka',pane).value:'0';PM.own={kind:kindOf,f:fs,L:Ls,a:as};
    const v=kindOf==='d'?'x':'n';const fa=compileMath(parseMath(fs,{vars:{[v]:v},euler:true,hint:` Use ${v} as the variable.`}));
    const num=(t,nm)=>{const r=compileMath(parseMath(t,{vars:{},euler:true}))({});if(!isFinite(r))throw new Error(nm+' has to be a number.');return r;};
    pb={kind:kindOf,f:kindOf==='d'?x=>fa({x}):n=>fa({n}),L:kindOf==='M'?0:num(Ls,'L'),a:kindOf==='d'?num(as,'a'):0};
    if(kindOf!=='d'){const tail=pb.f(1e6);if(kindOf==='N'&&!(Math.abs(tail-pb.L)<1e-2))throw new Error(`That sequence doesn't look like it goes to ${fmt(pb.L)} (at n = 1,000,000 it's ${fmt(tail)}).`);}
   }else pb=c;
  }catch(e){out.innerHTML=`<p class="note"><span class="miss">Problem:</span> ${esc(e.message)}</p>`;return;}
  let ast;const vars=kindOf==='M'?{M:'M',m:'M'}:{e:'eps',eps:'eps',epsilon:'eps'};
  const bad={x:`Your ${what} uses x. ${what} has to be chosen before x, so it can only use ε.`,n:`Your ${what} uses n. N has to be chosen before n, so it can only use ${inVar}.`,delta:'Type your δ in terms of ε, not δ.'};
  try{ast=parseMath(inp.value,{vars,bad});}catch(e){out.innerHTML=`<p class="note"><span class="miss">I couldn't read that.</span> ${esc(e.message)}</p>`;return;}
  const G=compileMath(ast);const {rows,extra}=runCheck(pb,G);const fails=rows.filter(r=>!r.ok);
  const read=`<p class="small">Read as: <b>${what} = ${esc(prettyMath(ast))}</b></p>`;
  let verdict;
  if(!fails.length){verdict=`<p class="note"><span class="ok">It works</span> for every ${inVar} tried (${kindOf==='M'?'from 0.5 up to 100,000':kindOf==='d'?'from 100 down to 0.0001':'from 5 down to 0.00001'}), checking ${kindOf==='d'?'hundreds of x values on both sides of a':'thousands of n values after N'}.</p>`;if(!own){S.chk[c.id]=1;save();}}
  else{const f=fails[0];let tip='';
   if(kindOf==='d'&&fails.every(r=>r.v>=1)&&rows.some(r=>r.ok))tip='It only breaks for big ε. That usually means your scratch work assumed something like |x − a| < 1, so δ needs a min: δ = min(1, …).';
   else if(f.why)tip='';else if(kindOf==='d')tip='Your δ is too big. Check the step where you bounded the extra factor.';else tip='Your N is too small. Check the step where you replaced the expression with something bigger and simpler.';
   const where=f.why?f.why:kindOf==='d'?`but x = ${fmt(f.bad.x)} is within δ of ${fmt(pb.a)} and gives |f(x) − L| = ${fmt(Math.abs(f.bad.y-pb.L))}${isFinite(f.bad.y)?`, which isn't less than ${fmt(f.v)}`:' (f isn’t even defined there)'}`:kindOf==='M'?`but n = ${f.bad.n} gives aₙ = ${fmt(f.bad.y)}, which isn't bigger than ${fmt(f.v)}`:`but n = ${f.bad.n} gives |aₙ − L| = ${fmt(Math.abs(f.bad.y-pb.L))}, which isn't less than ${fmt(f.v)}`;
   verdict=`<p class="note"><span class="miss">It breaks</span> when ${inVar} = ${fmt(f.v)}: your ${what} = ${fmt(f.N)}, ${where}.</p>${tip?`<p class="note">${tip}</p>`:''}`;if(!own&&S.chk[c.id]!==1){S.chk[c.id]=0;save();}}
  out.innerHTML=read+verdict+`<p class="small">${esc(extra)}</p><details class="draft"><summary>See every test</summary><div class="scroll"><table class="ckt"><thead><tr><th>${inVar}</th><th>your ${what}</th><th>result</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${fmt(r.v)}</td><td>${fmt(r.N)}</td><td class="${r.ok?'':'bad'}">${r.ok?'✓ works':'✗ breaks'}</td></tr>`).join('')}</tbody></table></div></details>`;
 };
 $('#ckgo',pane).onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go();};
 typeset(pane);
}

/* ================= MOCKS ================= */
let mockTimer=null;
function renderMock(){
 const pane=$('#pane-mock');clearInterval(mockTimer);
 const cur=Object.keys(MOCKS).find(k=>S.mock[k]&&S.mock[k].start&&!S.mock[k].done);
 if(cur&&pane.dataset.open===cur)return mockRun(pane,cur);
 pane.dataset.open='';
 pane.innerHTML=`<div><h2 style="margin:0;font-size:24px">Mock midterms</h2><p class="small">Same format as this term's paper. 110-minute timer, no aids. Multiple choice and true/false are marked for you; you mark the written answers yourself against a rubric (or with AI).</p></div><div class="mocks">${Object.entries(MOCKS).map(([k,m])=>{const r=S.mock[k];const tot=m.qs.reduce((s,q)=>s+q.pts,0);return `<button class="mockcard" data-k="${k}"><b>${esc(m.title)}</b><span class="small">${m.qs.length} questions · ${tot} points · 110 min</span>${r&&r.done?`<span class="score" style="font-size:22px">${r.score} / ${tot}</span><span class="small">Tap to review or retake</span>`:r&&r.start?'<span class="small">In progress, tap to resume</span>':'<span class="small">Not started</span>'}</button>`;}).join('')}</div><div class="qpanel"><span class="lab" style="color:var(--accent)">Also worth doing</span><p class="small" style="margin:0">The real F23, F24 and F25 papers are on LEARN (Content → Midterm). Print one, write it timed, then mark it with the solutions and rubrics in Practice → Past midterms. Skip the IVT and bisection questions.</p></div>`;
 $$('[data-k]',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.k,r=S.mock[k];if(r&&r.done){mockReview(pane,k);return;}if(!r||!r.start){S.mock[k]={start:Date.now(),ans:{},txt:{},rub:{}};save();}pane.dataset.open=k;mockRun(pane,k);});
}
function mockRun(pane,k){
 const m=MOCKS[k],r=S.mock[k];pane.dataset.open=k;
 const sec=(t,label)=>{const qs=m.qs.filter(q=>q.kind===t);return qs.length?`<p class="msec">${label}</p>`+qs.map(q=>`<div class="mq"><div class="mq-h"><span>Question ${q.n}</span><span>${q.pts} pt${q.pts>1?'s':''}</span></div><p class="stem">${q.q}</p>${q.kind==='mc'||q.kind==='tf'?`<div class="opts">${(q.kind==='tf'?['True','False']:q.o).map((o,j)=>`<button class="opt ${r.ans[q.n]===j?'chosen':''}" data-q="${q.n}" data-j="${j}"><b>${q.kind==='tf'?(j?'F':'T'):L[j]}</b><span>${o}</span></button>`).join('')}</div>`:`<details class="draft"><summary>Notes (optional). Write the real answer on paper.</summary><textarea data-t="${q.n}">${esc(r.txt[q.n]||'')}</textarea></details>`}</div>`).join(''):'';};
 pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mocks</button><span class="clock" id="mclock"></span><button class="btn primary" id="msubmit">Submit and mark</button></div>${m.intro}${sec('mc','Multiple choice')}${sec('tf','True or false')}${sec('sa','Short answer')}${sec('la','Long answer')}<div class="row-btns"><button class="btn primary" id="msubmit2">Submit and mark</button></div>`;
 const tick=()=>{const left=110*60000-(Date.now()-r.start);const c=$('#mclock');if(!c)return;if(left<=0){c.textContent='Time is up';c.classList.add('low');return;}const mm=Math.floor(left/60000),ss=Math.floor(left/1000)%60;c.textContent=`${mm}:${String(ss).padStart(2,'0')} left`;c.classList.toggle('low',left<10*60000);};tick();mockTimer=setInterval(tick,1000);
 $$('.opt[data-q]',pane).forEach(b=>b.onclick=()=>{const q=+b.dataset.q,j=+b.dataset.j;r.ans[q]=j;$$(`.opt[data-q="${q}"]`,pane).forEach(o=>o.classList.toggle('chosen',+o.dataset.j===j));save();});
 $$('textarea[data-t]',pane).forEach(t=>t.oninput=()=>{r.txt[t.dataset.t]=t.value;clearTimeout(t._t);t._t=setTimeout(save,600);});
 $('#mexit').onclick=()=>{pane.dataset.open='';renderMock();};
 const sub=()=>{clearInterval(mockTimer);r.done=Date.now();r.score=mockScore(k);save();mockReview(pane,k);};
 $('#msubmit').onclick=e=>confirm2(e.currentTarget,sub,'Tap again to submit');$('#msubmit2').onclick=e=>confirm2(e.currentTarget,sub,'Tap again to submit');typeset(pane);
}
const mockScore=k=>{const m=MOCKS[k],r=S.mock[k];let s=0;m.qs.forEach(q=>{if(q.kind==='mc'||q.kind==='tf'){if(r.ans[q.n]===q.a)s+=q.pts;}else if(q.kind==='sa'){if((r.rub[q.n]||[])[0])s+=q.pts;}else{(q.r||[]).forEach((x,i)=>{if((r.rub[q.n]||[])[i])s+=x[1];});}});return Math.round(s*2)/2;};
function mockReview(pane,k){
 clearInterval(mockTimer);const m=MOCKS[k],r=S.mock[k],tot=m.qs.reduce((s,q)=>s+q.pts,0);pane.dataset.open='';
 const auto=m.qs.filter(q=>q.kind==='mc'||q.kind==='tf');const autoS=auto.reduce((s,q)=>s+(r.ans[q.n]===q.a?q.pts:0),0);
 pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mocks</button><span class="score" id="mscore">${r.score} / ${tot}</span><button class="btn" id="mretake">Retake</button></div><p class="note">Multiple choice and true/false: <b>${autoS} / ${auto.reduce((s,q)=>s+q.pts,0)}</b>, marked for you. Now tick the rubric boxes for the written questions to finish your score. Be strict: only tick what you actually wrote.</p><div class="row-btns"><button class="btn" id="mai">Mark the written part with AI</button></div><div id="maibox"></div>`+m.qs.map(q=>{const isA=q.kind==='mc'||q.kind==='tf';const ok=isA&&r.ans[q.n]===q.a;const opts=q.kind==='tf'?['True','False']:q.o;
  return `<div class="mq"><div class="mq-h"><span>Question ${q.n} · ${kindLabel[q.kind]}</span><span>${q.pts} pt${q.pts>1?'s':''}</span></div><p class="stem">${q.q}</p>${isA?`<div class="opts">${opts.map((o,j)=>`<button class="opt ${j===q.a?'right':j===r.ans[q.n]?'wrong':''}" disabled><b>${q.kind==='tf'?(j?'F':'T'):L[j]}</b><span>${o}</span></button>`).join('')}</div><p class="note">${ok?'<span class="ok">Right.</span>':r.ans[q.n]===undefined?'<span class="miss">Blank.</span>':'<span class="miss">Wrong.</span>'} ${q.sol}</p>`:`<div class="reveal">${q.ans?`<span class="lab">Answer</span><div class="solbox">${q.ans}</div>`:''}<span class="lab">Solution</span><div class="solbox">${q.sol}</div><ul class="rubric">${(q.kind==='sa'?[['My final answer matches',q.pts]]:q.r).map((x,i)=>`<li><input type="checkbox" data-q="${q.n}" data-i="${i}" ${(r.rub[q.n]||[])[i]?'checked':''}><label>${esc(x[0])} <span class="pts">${x[1]} pt${x[1]===1?'':'s'}</span></label></li>`).join('')}</ul></div>`}</div>`;}).join('')+`<div class="row-btns"><button class="btn" id="mexit2">← Back to mocks</button></div>`;
 $$('.rubric input',pane).forEach(c=>c.onchange=()=>{const q=c.dataset.q;r.rub[q]=r.rub[q]||[];r.rub[q][+c.dataset.i]=c.checked;r.score=mockScore(k);$('#mscore').textContent=`${r.score} / ${tot}`;save();});
 $('#mai').onclick=()=>{const b=$('#maibox');if(b.innerHTML){b.innerHTML='';return;}aiPanel(b,mockPrompt(k),{intro:'This copies one prompt with every written question, its model solution and its rubric.',typed:true});};
 $('#mexit').onclick=$('#mexit2').onclick=()=>renderMock();
 $('#mretake').onclick=e=>confirm2(e.currentTarget,()=>{S.mock[k]={start:Date.now(),ans:{},txt:{},rub:{}};save();mockRun(pane,k);},'Tap again: clears answers');
 typeset(pane);scrollTo({top:0});
}

/* ================= CARDS (Leitner boxes) ================= */
const CP={f:'all',i:0,flip:false};
const BOXDAYS=[0,0.0007,1,3,7];// box 0 new; 1 ≈ 1 min
function renderCards(){
 const pane=$('#pane-cards');const now=Date.now();
 const pool=CARDS.filter(c=>CP.f==='all'||c.t===CP.f);
 const due=pool.filter(c=>{const s=S.cards[c.id];return !s||s.due<=now;});
 const learned=pool.filter(c=>(S.cards[c.id]||{}).b>=3).length;
 const deck=due.length?due:pool;if(CP.i>=deck.length)CP.i=0;const c=deck[CP.i];
 pane.innerHTML=`<div class="bar"><div><h2 style="margin:0;font-size:24px">Flashcards</h2><p class="small">${CARDS.length} cards: every definition and theorem you might have to state, plus the facts the true/false questions test.</p></div><span class="progress">${due.length} due · ${learned}/${pool.length} solid</span></div><div class="chips"><button class="chip" data-f="all" aria-pressed="${CP.f==='all'}">All<span class="n">${CARDS.length}</span></button>${CORE.map(u=>{const n=CARDS.filter(c=>c.t===u.id).length;return n?`<button class="chip" data-f="${u.id}" aria-pressed="${CP.f===u.id}">${u.n}. ${esc(u.short)}<span class="n">${n}</span></button>`:'';}).join('')}</div>
 ${c?`<div class="card" id="card" tabindex="0" role="button" aria-label="Flip card"><div class="meta"><span class="tag">Unit ${UNIT(c.t).n}</span><span class="side">${CP.flip?'Answer':'Prompt'}</span><span class="num">${CP.i+1}/${deck.length}${due.length?'':' · all caught up, reviewing'}</span></div><p class="q">${c.f}</p>${CP.flip?`<p class="a">${c.b}</p>`:'<p class="hint">Say it out loud or write it down, then tap to check.</p>'}</div><div class="grade"><button class="btn" id="cprev">←</button><button class="btn again" id="cagain" ${CP.flip?'':'disabled'}>Again</button><button class="btn got" id="cgot" ${CP.flip?'':'disabled'}>Got it</button><button class="btn" id="cnext">→</button></div><p class="keys"><kbd>Space</kbd> flip · <kbd>1</kbd> again · <kbd>2</kbd> got it · <kbd>←</kbd><kbd>→</kbd> move</p>`:'<p class="empty">No cards.</p>'}`;
 $$('[data-f]',pane).forEach(b=>b.onclick=()=>{CP.f=b.dataset.f;CP.i=0;CP.flip=false;renderCards();});
 if(!c)return;
 const flip=()=>{CP.flip=!CP.flip;renderCards();};
 const grade=ok=>{const s=S.cards[c.id]||{b:0,due:0};s.b=ok?Math.min(4,s.b+1):1;s.due=Date.now()+BOXDAYS[s.b]*864e5;S.cards[c.id]=s;save();CP.flip=false;if(!due.length)CP.i++;renderCards();};
 $('#card').onclick=flip;$('#cagain').onclick=()=>grade(false);$('#cgot').onclick=()=>grade(true);
 $('#cprev').onclick=()=>{CP.i=(CP.i-1+deck.length)%deck.length;CP.flip=false;renderCards();};$('#cnext').onclick=()=>{CP.i=(CP.i+1)%deck.length;CP.flip=false;renderCards();};
 typeset(pane);
}
document.addEventListener('keydown',e=>{if(tab!=='cards'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key;if(k===' '){e.preventDefault();$('#card')&&$('#card').click();}else if(k==='1'&&CP.flip)$('#cagain').click();else if(k==='2'&&CP.flip)$('#cgot').click();else if(k==='ArrowRight')$('#cnext')&&$('#cnext').click();else if(k==='ArrowLeft')$('#cprev')&&$('#cprev').click();});

/* ================= NOTES ================= */
const COUNTER_HTML=`<h2>Counterexample library</h2><p class="lede">Most "false" answers on the true/false section come from a handful of examples. Know these and you can break most wrong statements in seconds.</p><div class="scroll"><table class="cx"><thead><tr><th class="l">Example</th><th class="l">What it shows</th></tr></thead><tbody>${COUNTER.map(r=>`<tr><td class="l">${r[0]}</td><td class="l">${r[1]}</td></tr>`).join('')}</tbody></table></div><p class="paper-note">Remember: a counterexample has to satisfy every condition in the statement (Ed, thread 20).</p>`;
const SECTIONS=[['start','Start here',START],['instr','Answers from Ed',INSTR],['flow','Which limit method?',FLOW],['counter','Counterexamples',COUNTER_HTML],['cheat','Memorize sheet',CHEAT],['map','Course notes map',CNMAP],['marks','Where marks are lost',MARKS],['blue','Paper blueprint',PATTERNS],['scope','Not on this midterm',OUTOFSCOPE],['day','Exam day',EXAMDAY],['res','Other resources',RES]];
function renderNotes(){
 const pane=$('#pane-notes');
 pane.innerHTML=`<nav class="toc"><p class="toc-h">Notes</p><ol>${SECTIONS.map((s,i)=>`<li><button class="toc-i" data-s="${s[0]}"><span class="toc-n">${i+1}</span><span>${s[1]}</span></button></li>`).join('')}</ol></nav><div class="notes-main"><div class="ntnav">${SECTIONS.map(s=>`<button class="btn" data-s="${s[0]}">${s[1]}</button>`).join('')}</div><article class="notes">${SECTIONS.map(s=>`<section class="ns" id="ns-${s[0]}"><div class="sl">${s[2]}</div></section>`).join('')}</article></div>`;
 $$('a[href^="#learn/"]',pane).forEach(a=>a.onclick=e=>{e.preventDefault();const u=a.getAttribute('href').split('/')[1];if(!UNIT(u))return;LP.u=u;LP.step=0;showTab('learn');scrollTo({top:0});});
 $$('[data-s]',pane).forEach(b=>b.onclick=()=>{setHash('notes/'+b.dataset.s);$('#ns-'+b.dataset.s).scrollIntoView({behavior:'smooth'});});
 typeset(pane);
}

/* ================= PROGRESS ================= */
function unitMastery(u){
 const parts=[];parts.push(S.ls[u.id]?1:0);
 const w=(u.worked||[]);parts.push(w.length?w.filter((x,i)=>S.wk[u.id+':'+i]).length/w.length:1);
 parts.push(u.checks.length?u.checks.filter((c,i)=>S.ck[u.id]&&S.ck[u.id][i]===1).length/u.checks.length:1);
 const items=unitBank(u.id);const sc=items.reduce((s,b)=>s+(S.pr[b.id]==='got'?1:S.pr[b.id]==='shaky'?0.5:0),0);parts.push(items.length?Math.min(1,sc/Math.min(6,items.length)):parts[0]);
 return Math.round((parts[0]*0.2+parts[1]*0.2+parts[2]*0.2+parts[3]*0.4)*100);
}
function unitPerf(u){const items=unitBank(u.id);const sc=items.reduce((s,b)=>s+(S.pr[b.id]==='got'?1:S.pr[b.id]==='shaky'?0.5:0),0);return items.length?Math.min(1,sc/Math.min(6,items.length)):0;}
function readiness(){
 const um=CORE.map(unitMastery);
 const perf=CORE.map(unitPerf).reduce((s,x)=>s+x,0)/CORE.length;
 const learn=CORE.map(u=>((S.ls[u.id]?1:0)+(u.checks.length?u.checks.filter((c,i)=>S.ck[u.id]&&S.ck[u.id][i]===1).length/u.checks.length:1))/2).reduce((s,x)=>s+x,0)/CORE.length;
 const dr=[S.tools,S.traps,S.defs,S.brk,S.spot,S.chk].reduce((s,o)=>s+nRight(o),0);const drill=Math.min(1,dr/50);
 const ms=Object.entries(S.mock).filter(([k,r])=>r.done&&MOCKS[k]).map(([k,r])=>r.score/MOCKS[k].qs.reduce((s,q)=>s+q.pts,0));const mock=ms.length?Math.max(...ms):0;
 let pct=Math.round(100*(perf*0.45+learn*0.15+drill*0.10+mock*0.30));const capped=!ms.length&&pct>70;if(!ms.length)pct=Math.min(pct,70);
 return {pct,um,drill,mock,perf,learn,capped,mocks:ms.length};
}
function renderProgress(){
 const pane=$('#pane-progress');const R0=readiness();
 const got=BANK.filter(b=>S.pr[b.id]==='got').length,miss=missCount(),due=dueList().length;
 const today=new Date().toLocaleDateString('en-CA',{timeZone:'America/Toronto'});
 const weak=CORE.map((u,i)=>[u,R0.um[i]]).filter(x=>x[1]<70&&!S.done[x[0].id]).sort((a,b)=>(a[0].p==='must'?0:1)-(b[0].p==='must'?0:1)||a[1]-b[1]).slice(0,3);
 const todo=[];
 if(due)todo.push([`Clear today's review (${due})`,'Questions you got wrong earlier, back for another try.',()=>goPractice('review')]);
 weak.forEach(([u,m])=>todo.push([`Unit ${u.n}: ${u.short} (${m}%)`,u.p==='must'?'Must know. Heavily tested on past midterms.':'Quick marks.',()=>goLearn(u.id,0)]));
 if(!nRight(S.defs))todo.push(['Build the definitions','You might have to state one word for word.',()=>goPractice('defs')]);
 if(!Object.values(S.mock).some(r=>r.done)&&R0.pct>=35)todo.push(['Write Mock A, timed','110 minutes, no notes. Then redo everything you lost marks on.',()=>showTab('mock')]);
 const tally={};Object.entries(S.err).forEach(([id,a])=>{if(BYID[id])a.forEach(k=>tally[k]=(tally[k]||0)+1);});
 const fixes=ERR.filter(e=>tally[e[0]]).sort((a,b)=>tally[b[0]]-tally[a[0]]);
 pane.innerHTML=`<div class="pg-hero"><div class="pg-ready"><span class="pg-l">Midterm readiness</span><span class="pg-big">${R0.pct}%</span><div class="meter"><i style="width:${R0.pct}%"></i></div><p class="small">Built from results, not time spent: exam-style questions ${Math.round(R0.perf*100)}% (counts 45%), best timed mock ${R0.mocks?Math.round(R0.mock*100)+'%':'not yet'} (30%), lessons and checks ${Math.round(R0.learn*100)}% (15%), drills ${Math.round(R0.drill*100)}% (10%).${!R0.mocks?' Stays at 70% or below until you finish a timed mock.':''}</p><p class="small" id="syncNote">${esc(syncNote)}</p></div><div class="pg-kpis"><div class="tile"><span class="tile-v">${Object.keys(S.done).filter(k=>UNIT(k)&&!UNIT(k).bonus).length}/${CORE.length}</span><span class="tile-s">units done</span></div><div class="tile"><span class="tile-v">${got}</span><span class="tile-s">questions marked Got it</span></div><div class="tile"><span class="tile-v">${due}</span><span class="tile-s">due for review today</span></div><div class="tile"><span class="tile-v">${R0.mock?Math.round(R0.mock*100)+'%':'–'}</span><span class="tile-s">best mock score</span></div></div></div>
 ${todo.length?`<p class="pg-h">Do these next</p><div class="mrows">${todo.map((t,i)=>`<button class="mrow" data-todo="${i}"><span class="mrow-h"><b>${esc(t[0])}</b><span class="mpct">→</span></span><span class="msub">${esc(t[1])}</span></button>`).join('')}</div>`:''}
 ${fixes.length?`<p class="pg-h">Your fix list</p><p class="small">From the “what went wrong” tags on questions you missed.</p><div class="mrows">${fixes.map((e,i)=>`<button class="mrow" data-fix="${i}" ${e[3]?'':'disabled'}><span class="mrow-h"><b>${esc(e[1])}</b><span class="mpct">${tally[e[0]]}×</span></span><span class="msub">${esc(e[2])}${e[3]?' →':''}</span></button>`).join('')}</div>`:''}

 <p class="pg-h">Every unit</p><div class="mrows">${CORE.map((u,i)=>`<button class="mrow" data-u="${u.id}"><span class="mrow-h"><b>${u.n}. ${esc(u.short)}</b>${S.done[u.id]?'<span class="st got">done</span>':''}<span class="mpct">${R0.um[i]}%</span></span><span class="meter2"><i style="width:${R0.um[i]}%"></i></span><span class="msub">${esc(u.sec)} · ${u.p==='must'?'must know':'quick marks'}</span></button>`).join('')}</div>
 <p class="small">Readiness = 65% unit mastery (lesson, worked examples, checks, exam questions) + 15% drills + 20% best mock.</p>
 <div class="row-btns"><button class="btn again" id="preset">Reset all progress</button></div>`;
 $$('[data-u]',pane).forEach(b=>b.onclick=()=>goLearn(b.dataset.u,0));
 $$('[data-todo]',pane).forEach(b=>b.onclick=()=>todo[+b.dataset.todo][2]());
 $$('[data-fix]',pane).forEach(b=>b.onclick=()=>{const f=fixes[+b.dataset.fix][3];if(f)f();});
 $('#preset').onclick=e=>confirm2(e.currentTarget,()=>{const th=S.theme;S=fresh();S.theme=th;save();renderProgress();},'Tap again to erase everything');
}

/* ---------- start ---------- */
applyTheme();updateTopBar();
(()=>{const [t,sub]=(location.hash||'').slice(1).split('/');
 if(t==='practice'&&sub&&['review','mixed','bank','papers','unit','miss','proof','checker','spot','defs','traps','break','tools'].includes(sub)){PM.mode=sub;}
 if(t==='learn'&&sub&&UNIT(sub)){LP.u=sub;LP.step=0;}
 if(t==='notes'&&sub){goNotes(sub);return;}
 showTab(TABS.includes(t)?t:'learn');})();
