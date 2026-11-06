/* ================= CS135 deck engine ================= */
const META_EXAM=Date.UTC(2026,10,10,0,0,0); // Mon Nov 9 2026, 7:00 pm Toronto (EST, UTC-5)
const KEY='cs135deck.v1';
const DAY=864e5;
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36);};
BANK.forEach((b,i)=>{b.id='b'+hash(b.k+'|'+(b.q||'')+'|'+(b.expr||'')+'|'+(b.name||''));b.i=i;});
CARDS.forEach(c=>{c.id='c'+hash(c.f);});
const BYID={};BANK.forEach(b=>BYID[b.id]=b);
const UNIT=id=>UNITS.find(u=>u.id===id);
const CORE=UNITS.filter(u=>!u.bonus);
const inScope=BANK;

/* ---------- state ---------- */
const fresh=()=>({done:{},ls:{},ck:{},pr:{},draft:{},code:{},rub:{},cards:{},wk:{},mock:{},rev:{},err:{},sprint:[],know:{},lpos:null,theme:'auto',sbx:''});
let S=fresh();
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(fresh(),JSON.parse(r));}catch(e){}
const LOAD_T=S._t||0;
let cloud=null,pushT=null,syncNote='Progress is saved in this browser.';
const H=window.CS135_HOST||null;
const pack=()=>{let ready=null;try{ready=readiness().pct;}catch(e){}return {s:JSON.stringify(S),t:S._t||Date.now(),sum:{ready,at:Date.now()}};};
const cloudPush=()=>{if(!cloud)return;clearTimeout(pushT);pushT=setTimeout(()=>{pushT=null;cloud.set(pack()).catch(e=>{if(e&&e.code!=='unavailable'){cloud=null;syncNote='Progress is saved in this browser.';setSync();}});},H?4000:1200);};
const save=()=>{S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}cloudPush();updateTopBar();};
const flush=()=>{if(cloud&&pushT){clearTimeout(pushT);pushT=null;try{cloud.set(pack(),true);}catch(e){}}};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
const setSync=()=>{const sn=document.getElementById('syncNote');if(sn)sn.textContent=syncNote;};
(async()=>{try{
  if(!H)return;
  if(!H.user){syncNote=H.offline?'You are offline, so account sync is paused. Progress is saved in this browser.':'You are studying as a guest, so progress stays in this browser. Create a free account to keep it on every device.';setSync();return;}
  const d=H.remote;const local=LOAD_T,remote=(d&&d.t)||0;
  if(d&&d.s&&remote>local){try{S=Object.assign(fresh(),JSON.parse(d.s));try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}applyTheme();rendered={};showTab(tab);}catch(e){}}
  cloud={set:(o,keep)=>H.set(o,keep)};syncNote='Progress saves to your Study Deck account, so it follows you to any device where you log in.';
  if(remote<local||(d&&d.s&&remote===local&&!d.sum))cloudPush();
  setSync();
}catch(e){}})();

/* ---------- helpers ---------- */
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const L='ABCDEFG';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const stLabel={got:'Got it',shaky:'Almost',miss:'Missed'};
const kindLabel={mc:'Multiple choice',val:'Value or ERROR',step:'Stepping',code:'Write the function',tests:'Write the tests',sa:'Written answer'};
const toPlain=h=>String(h).replace(/<br\s*\/?>/g,'\n').replace(/<\/(p|li|div|pre)>/g,'\n').replace(/<li>/g,'- ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\n{3,}/g,'\n\n').trim();
const plainStem=h=>toPlain(h).replace(/\s+/g,' ');
const confirm2=(btn,fn,label='Tap again to confirm')=>{if(btn.dataset.armed){fn();return;}const t=btn.textContent;btn.dataset.armed=1;btn.textContent=label;btn.classList.add('again');setTimeout(()=>{if(document.body.contains(btn)){delete btn.dataset.armed;btn.textContent=t;btn.classList.remove('again');}},4000);};
/* Racket syntax colouring for code blocks (text is already escaped) */
const KW=new Set(['define','cond','else','and','or','check-expect','check-within']);
function hl(code){
 const src=String(code);let out='',i=0;
 const put=(cls,t)=>{out+=cls?`<span class="${cls}">${esc(t)}</span>`:esc(t);};
 while(i<src.length){const c=src[i];
  if(c===';'){let j=src.indexOf('\n',i);if(j<0)j=src.length;put('rc',src.slice(i,j));i=j;continue;}
  if(c==='"'){let j=i+1;while(j<src.length&&src[j]!=='"'){if(src[j]==='\\')j++;j++;}put('rs',src.slice(i,j+1));i=j+1;continue;}
  if(c==='#'&&src[i+1]==='\\'){let j=i+3;while(j<src.length&&/[a-z]/i.test(src[j])&&/[a-z]/i.test(src[i+2]))j++;put('rs',src.slice(i,j));i=j;continue;}
  if(c==="'"&&/[a-zA-Z(]/.test(src[i+1]||'')){if(src[i+1]==='('){put('rq',"'");i++;continue;}let j=i+1;while(j<src.length&&!/[\s()\[\]"]/.test(src[j]))j++;put('rq',src.slice(i,j));i=j;continue;}
  if(/[()\[\]]/.test(c)){put('rp',c);i++;continue;}
  if(/\s/.test(c)){put('',c);i++;continue;}
  let j=i;while(j<src.length&&!/[\s()\[\]";]/.test(src[j]))j++;const w=src.slice(i,j);
  put(KW.has(w)?'rk':/^(true|false|empty)$/.test(w)?'rb':/^[+-]?(\d|\.\d|#i)/.test(w)?'rn':'',w);i=j;}
 return out;}
const codeBlock=(c,cls='')=>`<pre class="rk ${cls}">${hl(c)}</pre>`;
const paint=root=>{$$('pre.rk:not([data-hl])',root).forEach(p=>{p.dataset.hl=1;p.innerHTML=hl(p.textContent);});};

/* ---------- theme, countdown ---------- */
const applyTheme=()=>{const t=S.theme||'auto';if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;const b=$('#themeBtn');if(b)b.textContent='Theme: '+t[0].toUpperCase()+t.slice(1);};
$('#themeBtn').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme||'auto'];applyTheme();save();};
const countdown=()=>{const el=$('#countdown');if(!el)return;const ms=META_EXAM-Date.now();if(ms<=0){el.textContent='';return;}const h=Math.floor(ms/3.6e6),d=Math.floor(h/24);el.textContent=d>=1?`${d}d ${h%24}h left`:`${h}h ${Math.floor(ms/6e4)%60}m left`;};
countdown();setInterval(countdown,60000);
const updateTopBar=()=>{const r=$('#rprog');if(r)r.style.width=readiness().pct+'%';};

/* ---------- review queue ---------- */
function sched(id,g){
 const now=Date.now(),cap=t=>Math.max(now+36e5,Math.min(t,META_EXAM-12*36e5));const r=S.rev[id];
 if(g==='miss')S.rev[id]={due:cap(now+DAY*0.6),n:(r?r.n:0)+1};
 else if(g==='shaky')S.rev[id]={due:cap(now+DAY),n:(r?r.n:0)+1};
 else if(r&&!r.confirm)S.rev[id]={due:cap(now+2*DAY),n:r.n+1,confirm:true};
 else delete S.rev[id];
}
const endOfToday=()=>{const d=new Date();d.setHours(23,59,59,999);return d.getTime();};
const dueList=()=>Object.keys(S.rev).filter(id=>BYID[id]&&S.rev[id].due<=endOfToday()).sort((a,b)=>S.rev[a].due-S.rev[b].due);
const upcoming=()=>Object.keys(S.rev).filter(id=>BYID[id]&&S.rev[id].due>endOfToday()).length;
const setPr=(b,g)=>{S.pr[b.id]=g;sched(b.id,g);if(g==='got')delete S.err[b.id];save();};

/* ---------- tabs ---------- */
const TABS=['learn','practice','lab','mock','cards','notes','progress'];
let tab='learn',rendered={};
const setHash=h=>{try{history.replaceState(null,'','#'+h);}catch(e){}};
const showTab=(t,sub)=>{tab=t;$$('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t?'true':'false'));TABS.forEach(p=>{const el=$('#pane-'+p);if(el)el.hidden=p!==t;});
 if(t==='learn')renderLearn();if(t==='practice')renderPractice();if(t==='lab')renderLab();if(t==='mock')renderMock();if(t==='cards')renderCards();if(t==='notes'&&!rendered.notes){renderNotes();rendered.notes=1;}if(t==='progress')renderProgress();
 setHash(t+(t==='practice'&&PM.mode?'/'+PM.mode:t==='learn'?'/'+LP.u:sub?'/'+sub:''));scrollTo({top:0});};
$$('.tab').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='practice'&&tab==='practice')PM.mode=null;showTab(b.dataset.tab);});
const goLearn=(u,step=0)=>{LP.u=u;LP.step=step;S.lpos={u,step};save();showTab('learn');};
const goPractice=m=>{PM.mode=m;PM.sel=null;showTab('practice');};
const goNotes=id=>{showTab('notes',id);setTimeout(()=>{const s=$('#ns-'+id);if(s)s.scrollIntoView({behavior:'smooth'});},60);};

/* ================= LEARN ================= */
const STEPS=[['Lesson','Read it'],['Worked examples','Step through'],['Quick check','A few questions'],['Practice','Exam-style questions'],['You should know','Tick what you can do']];
const LP={u:(S.lpos&&S.lpos.u&&UNITS.some(x=>x.id===S.lpos.u))?S.lpos.u:'u0',step:(S.lpos&&S.lpos.step)||0};
const unitStatus=u=>S.done[u.id]?'done':(S.ls[u.id]||S.ck[u.id])?'part':'';
const unitBank=uid=>BANK.filter(b=>b.t===uid);
const avail=u=>[0,1,2,3,4].filter(i=>i===0||(i===1&&(u.worked||[]).length)||(i===2&&(u.checks||[]).length)||(i===3&&unitBank(u.id).length)||(i===4&&(u.know||[]).length));
function renderLearn(){
 const pane=$('#pane-learn');const u=UNIT(LP.u)||UNITS[0];const av=avail(u);if(!av.includes(LP.step))LP.step=0;
 const toc=`<nav class="toc" aria-label="Units"><p class="toc-h">Lectures</p><ol>${UNITS.map(x=>`<li><button class="toc-i ${x.id===u.id?'on':''} ${unitStatus(x)}" data-u="${x.id}"><span class="toc-n">${S.done[x.id]?'✓':x.n}</span><span>${esc(x.short)}</span></button></li>`).join('')}</ol><p class="toc-p">${Object.keys(S.done).filter(k=>UNIT(k)&&!UNIT(k).bonus).length} of ${CORE.length} done</p></nav>`;
 const nav=`<div class="ntnav">${UNITS.map(x=>`<button class="btn ${x.id===u.id?'on':''} ${S.done[x.id]?'done':''}" data-u="${x.id}">${x.n}. ${esc(x.short)}</button>`).join('')}</div>`;
 const pri=u.p==='must'?'<span class="pri must">Heavily tested</span>':u.p==='well'?'<span class="pri well">Quick marks</span>':u.p==='light'?'<span class="pri out">Lighter coverage</span>':'';
 const nb=unitBank(u.id).length;
 const okStep=i=>i===0?S.ls[u.id]>=1:i===1?((u.worked||[]).length&&(u.worked||[]).every((w,j)=>S.wk[u.id+':'+j])):i===2?((u.checks||[]).length&&u.checks.every((c,j)=>S.ck[u.id]&&S.ck[u.id][j]===1)):i===3?(nb&&unitBank(u.id).filter(b=>S.pr[b.id]==='got').length>=Math.min(5,nb)):i===4?((u.know||[]).length&&u.know.every((k,j)=>S.know[u.id+':'+j])):false;
 const steps=av.map((i,k)=>{const sub=i===1?`${(u.worked||[]).length} examples`:i===2?`${u.checks.length} questions`:i===3?`${nb} questions`:i===4?`${(u.know||[]).filter((k,j)=>S.know[u.id+':'+j]).length} of ${u.know.length} ticked`:STEPS[i][1];
  return `<button class="lstep ${okStep(i)?'ok':''}" role="tab" aria-selected="${LP.step===i}" data-step="${i}"><b>${k+1}. ${STEPS[i][0]}</b><span>${sub}</span></button>`;}).join('');
 const newbie=!Object.keys(S.ls).length&&!Object.keys(S.done).length;
 pane.innerHTML=`${toc}<div class="notes-main">${nav}${newbie&&u.id!=='u0'?`<p class="note">New here? <button class="linkbtn" data-u0>Start with the game plan</button>: what's on the paper and how to use this deck in the time you have.</p>`:''}<div class="lhead"><p class="ns-eye"><span>${u.id==='u0'?'Start':'Lecture '+esc(u.lec)}</span><span>·</span><span>${esc(u.time)}</span>${pri}</p><h2>${esc(u.title)}</h2>${u.k?`<div class="kws"><span class="kws-l">Key ideas</span>${u.k.map(k=>`<span class="kwc">${esc(k)}</span>`).join('')}</div>`:''}${av.length>1?`<div class="lsteps" role="tablist">${steps}</div>`:''}</div><div class="lstage" id="lstage"></div><div class="bar lnav"><button class="btn" id="lprev">← Back</button><button class="btn done-btn" id="ldone" aria-pressed="${!!S.done[u.id]}">${S.done[u.id]?'✓ Done':'Mark done'}</button><button class="btn primary" id="lnext">Next →</button></div></div>`;
 const b0=$('[data-u0]',pane);if(b0)b0.onclick=()=>goLearn('u0');
 $$('[data-u]',pane).forEach(b=>b.onclick=()=>{LP.u=b.dataset.u;LP.step=0;S.lpos={u:LP.u,step:0};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});});
 $$('[data-step]',pane).forEach(b=>b.onclick=()=>{LP.step=+b.dataset.step;S.lpos={u:LP.u,step:LP.step};save();renderLearn();});
 $('#ldone').onclick=()=>{if(S.done[u.id])delete S.done[u.id];else S.done[u.id]=1;save();renderLearn();};
 const idx=UNITS.indexOf(u),k=av.indexOf(LP.step);
 $('#lprev').disabled=idx===0&&k===0;
 $('#lprev').onclick=()=>{if(k>0)LP.step=av[k-1];else if(idx>0){const p=UNITS[idx-1],pa=avail(p);LP.u=p.id;LP.step=pa[pa.length-1];}S.lpos={u:LP.u,step:LP.step};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});};
 $('#lnext').onclick=()=>{if(LP.step===0)S.ls[u.id]=1;if(k<av.length-1)LP.step=av[k+1];else{if(!S.done[u.id]&&!u.bonus)S.done[u.id]=1;if(idx<UNITS.length-1){LP.u=UNITS[idx+1].id;LP.step=0;}}S.lpos={u:LP.u,step:LP.step};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});};
 if(idx===UNITS.length-1&&k===av.length-1)$('#lnext').disabled=true;
 const st=$('#lstage');
 if(LP.step===0){st.innerHTML=`<article class="notes"><section class="ns"><div class="sl">${u.lesson}</div></section></article>`;wireLesson(st);if(!S.ls[u.id]){S.ls[u.id]=1;save();}}
 else if(LP.step===1){st.innerHTML=(u.worked||[]).map((w,i)=>`<div class="qpanel" id="wk${i}"></div>`).join('');(u.worked||[]).forEach((w,i)=>player($('#wk'+i),w,u.id+':'+i));}
 else if(LP.step===2){st.innerHTML=u.checks.map((c,i)=>`<div class="qpanel" id="ck${i}"></div>`).join('');u.checks.forEach((c,i)=>checkQ($('#ck'+i),c,u.id,i));}
 else if(LP.step===4){knowList(st,u);}
 else{const items=unitBank(u.id);st.innerHTML=`<p class="small">Every practice question for this lecture. Stepping and value questions are checked for you, code is run against hidden tests.</p><div class="practice"><div class="plist" id="lplist"></div><div id="lpanel"></div></div>`;listAndPanel($('#lplist'),$('#lpanel'),items);}
 paint(pane);
}
/* 'you should know' checklist: tick only what you can do on paper without notes */
function knowList(st,u){st.innerHTML=`<div class="qpanel"><span class="lab">Can you do each of these on paper, without notes?</span><p class="small">Be honest: tick an item only if you could do it right now on the exam. Unticked items link back to the practice.</p><ul class="rubric know">${u.know.map((k,j)=>`<li><input type="checkbox" id="kn${u.id}${j}" ${S.know[u.id+':'+j]?'checked':''}><label for="kn${u.id}${j}">${k}</label></li>`).join('')}</ul><p class="small" id="knsum"></p><div class="row-btns"><button class="btn" data-kp>Practice this lecture</button></div></div>`;
 const upd=()=>{const n=u.know.filter((k,j)=>S.know[u.id+':'+j]).length;$('#knsum').textContent=n===u.know.length?'All ticked. Keep them that way with Today\'s review.':`${n} of ${u.know.length} ticked.`;};
 $$('.know input',st).forEach((c,j)=>c.onchange=()=>{if(c.checked)S.know[u.id+':'+j]=1;else delete S.know[u.id+':'+j];save();upd();});upd();
 $('[data-kp]',st).onclick=()=>openBank({u:u.id});paint(st);}
/* lessons can contain <div class="tryit" data-defs data-expr> blocks that turn into live steppers, and links to other parts */
function wireLesson(root){
 $$('.tryit',root).forEach(el=>{const defs=el.dataset.defs||'',expr=el.dataset.expr||'';miniStepper(el,defs,expr);});
 $$('[data-go]',root).forEach(a=>a.onclick=e=>{e.preventDefault();const g=a.dataset.go.split(':');if(g[0]==='practice')goPractice(g[1]);else if(g[0]==='notes')goNotes(g[1]);else if(g[0]==='lab')showTab('lab');else if(g[0]==='learn')goLearn(g[1]);else if(g[0]==='mock')showTab('mock');});
 paint(root);
}
/* a read-only stepper: shows each substitution step on demand */
function miniStepper(el,defs,expr){
 let tr;try{tr=BSL.stepper(defs).trace(expr);}catch(e){el.innerHTML=`<p class="small">Stepper error: ${esc(e.message)}</p>`;return;}
 let shown=1;const total=tr.steps.length+(tr.error?1:0);
 const draw=()=>{const lines=tr.steps.slice(0,shown).map((s,i)=>`<div class="sline"><span class="pb-n">${i===0?'':'⇒'}</span><code>${hl(BSL.fmt(s))}</code></div>`).join('')+(tr.error&&shown>=total?`<div class="sline err"><span class="pb-n">⇒</span><code>error: ${esc(tr.error)}</code></div>`:'');
  el.innerHTML=`<span class="lab">Step it yourself</span>${defs?`<pre class="rk small-code">${hl(defs.trim())}</pre>`:''}<div class="strace">${lines}</div><div class="row-btns">${shown<total?`<button class="btn primary" data-n>Next step</button><button class="btn" data-a>Show all</button>`:`<span class="small">${tr.error?'Stops with an error.':`Done in ${tr.steps.length-1} step${tr.steps.length===2?'':'s'}.`}</span><button class="btn" data-r>Replay</button>`}</div>`;
  const n=$('[data-n]',el),a=$('[data-a]',el),r=$('[data-r]',el);if(n)n.onclick=()=>{shown++;draw();};if(a)a.onclick=()=>{shown=total;draw();};if(r)r.onclick=()=>{shown=1;draw();};};
 draw();}
/* worked-example player */
function player(el,w,key){
 let shown=S.wk[key]?w.steps.length:0;let asking=-1,answered={};
 const draw=()=>{
  const lines=w.steps.slice(0,shown).map((s,i)=>`<div class="pb-line"><span class="pb-n">${i+1}</span><div>${s.s}${s.w?`<span class="pb-why">${s.w}</span>`:''}</div></div>`).join('');
  const nxt=asking>=0?w.steps[asking]:null;let ask='';
  if(nxt&&nxt.ask){ask=`<div class="pb-ask"><span class="lab">Your turn</span><p class="stem" style="font-size:16px">${nxt.ask.q}</p><div class="opts">${nxt.ask.o.map((o,i)=>`<button class="opt" data-a="${i}"><b>${L[i]}</b><span>${o}</span></button>`).join('')}</div><div class="askfb"></div></div>`;}
  el.innerHTML=`<div class="meta"><span class="tag">Worked example</span><span class="num">${shown}/${w.steps.length} steps</span></div><p style="margin:0;font-weight:700;color:var(--accent)">${esc(w.t)}</p><div class="stem">${w.q}</div><div class="pb">${lines}</div>${ask}<div class="row-btns">${asking>=0?'':shown<w.steps.length?`<button class="btn primary" data-act="next">${shown===0?'Start':'Next step'}</button><button class="btn" data-act="all">Show all</button>`:`<span class="small">✓ Done. Now cover it up and write it yourself on paper.</span><button class="btn" data-act="reset">Replay</button>`}</div>`;
  $$('[data-act]',el).forEach(b=>b.onclick=()=>{const a=b.dataset.act;
   if(a==='next'){if(asking>=0)return;const nx=w.steps[shown];if(nx&&nx.ask&&!answered[shown]){asking=shown;draw();return;}shown++;}
   if(a==='all'){shown=w.steps.length;asking=-1;}
   if(a==='reset'){shown=0;asking=-1;answered={};}
   if(shown>=w.steps.length){S.wk[key]=1;save();}draw();});
  $$('.pb-ask .opt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.a,a=nxt.ask.a;$$('.pb-ask .opt',el).forEach((o,j)=>{o.disabled=true;if(j===a)o.classList.add('right');else if(j===i)o.classList.add('wrong');});$('.askfb',el).innerHTML=`<p class="note">${i===a?'<span class="ok">Right.</span> ':'<span class="miss">Not quite.</span> '}${nxt.ask.why}</p><div class="row-btns"><button class="btn primary" data-go2>Continue</button></div>`;$('[data-go2]',el).onclick=()=>{answered[asking]=1;asking=-1;shown++;if(shown>=w.steps.length){S.wk[key]=1;save();}draw();};paint(el);});
  paint(el);
 };draw();}
function checkQ(el,c,uid,i){
 const prev=S.ck[uid]&&S.ck[uid][i];
 el.innerHTML=`<div class="meta"><span class="tag">Check ${i+1}</span>${prev===1?'<span class="st got">✓ right last time</span>':prev===0?'<span class="st miss">missed last time</span>':''}</div><div class="stem">${c.q}</div><div class="opts">${c.o.map((o,j)=>`<button class="opt" data-j="${j}"><b>${L[j]}</b><span>${o}</span></button>`).join('')}</div><div class="fb"></div>`;
 $$('.opt',el).forEach(b=>b.onclick=()=>{const j=+b.dataset.j;$$('.opt',el).forEach((o,k)=>{o.disabled=true;if(k===c.a)o.classList.add('right');else if(k===j)o.classList.add('wrong');});S.ck[uid]=S.ck[uid]||{};S.ck[uid][i]=j===c.a?1:0;save();$('.fb',el).innerHTML=`<p class="note">${j===c.a?'<span class="ok">Right.</span> ':'<span class="miss">Not quite.</span> '}${c.why}</p>`;paint(el);});
 paint(el);}

/* ================= question renderers ================= */
/* value questions: the right answer is computed by running the code */
const valAnswer=b=>{if(b._ans!==undefined)return b._ans;let r;try{const res=BSL.evaluate(BSL.read((b.defs||'')+'\n'+b.expr));r={v:res.results[res.results.length-1]};}catch(e){if(!e.bsl)throw e;r={err:e.message};}b._ans=r;return r;};
const checkTyped=(txt,ans)=>{const t=txt.trim();if(!t)return null;if(/^error\b/i.test(t))return !!ans.err;if(ans.err)return false;let v;try{const f=BSL.read(t);if(f.length!==1)return false;const res=BSL.evaluate(f);v=res.results[0];}catch(e){return false;}return BSL.sameLoose(v,ans.v);};
const traceOf=b=>{if(b._tr)return b._tr;try{b._tr=BSL.stepper(b.defs||'').trace(b.expr);}catch(e){b._tr={steps:[],error:e.message};}return b._tr;};
const traceHTML=tr=>`<div class="strace">${tr.steps.map((s,i)=>`<div class="sline"><span class="pb-n">${i?'⇒':''}</span><code>${hl(BSL.fmt(s))}</code></div>`).join('')}${tr.error?`<div class="sline err"><span class="pb-n">⇒</span><code>error: ${esc(tr.error)}</code></div>`:''}</div>`;
const defsBlock=b=>b.defs?`<pre class="rk">${hl(b.defs.trim())}</pre>`:'';

let qTimer=null;
function bankQ(el,b,onGrade,next,o={}){
 if(qTimer){clearInterval(qTimer);qTimer=null;}
 const u=UNIT(b.t);const st=S.pr[b.id];const blind=!!o.blind;
 const head=`<div class="meta">${blind?'<span class="tag">Topic hidden</span>':`<span class="tag">${esc(b.src||'Deck original')}</span>`}<span class="tag gold">${kindLabel[b.k]}${b.pts?` · ${b.pts} mark${b.pts>1?'s':''}`:''}</span><span class="num">${o.pos?esc(o.pos):blind?'':`L${esc(u.lec)} · ${esc(u.short)}`}</span></div>`;
 const fin=g=>{setPr(b,g);onGrade&&onGrade(g);};
 const nextBtn=()=>next?`<button class="btn primary" data-next>Next question →</button>`:'';
 const wireNext=box=>{const n=$('[data-next]',box);if(n)n.onclick=()=>next();};
 const errUI=box=>{const pe=$('.perr',box);if(!pe)return;const g=S.pr[b.id];if(g!=='miss'&&g!=='shaky'){pe.innerHTML='';return;}const cur=S.err[b.id]||[];pe.innerHTML=`<span class="lab">What went wrong? Tap all that apply</span><div class="errs">${ERR.map(([k,lab])=>`<button class="chip" data-err="${k}" aria-pressed="${cur.includes(k)}">${lab}</button>`).join('')}</div>`;$$('[data-err]',pe).forEach(x=>x.onclick=()=>{const k=x.dataset.err;const a=S.err[b.id]||[];S.err[b.id]=a.includes(k)?a.filter(y=>y!==k):a.concat(k);if(!S.err[b.id].length)delete S.err[b.id];save();x.setAttribute('aria-pressed',String((S.err[b.id]||[]).includes(k)));});};
 if(b.k==='mc'){
  el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${b.defs||b.code?defsBlock({defs:b.defs||b.code}):''}<div class="opts">${b.o.map((x,j)=>`<button class="opt" data-j="${j}"><b>${L[j]}</b><span>${x}</span></button>`).join('')}</div>${st?`<p class="small">Last time: <span class="st ${st}">${stLabel[st]}</span></p>`:''}<div class="reveal" hidden></div></div>`;
  $$('.opt',el).forEach(x=>x.onclick=()=>{const j=+x.dataset.j;$$('.opt',el).forEach((y,k)=>{y.disabled=true;if(k===b.a)y.classList.add('right');else if(k===j)y.classList.add('wrong');});fin(j===b.a?'got':'miss');const rv=$('.reveal',el);rv.hidden=false;rv.innerHTML=`<p class="note">${j===b.a?'<span class="ok">Right.</span>':'<span class="miss">Not quite.</span>'} Answer: <b>${L[b.a]}</b></p>${blind?`<p class="small">Topic: L${u.lec} ${esc(u.short)}</p>`:''}<span class="lab">Why</span><div class="solbox">${b.s}</div><div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);});
  paint(el);return;}
 if(b.k==='val'){
  const ans=valAnswer(b);
  el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q||'Give the <b>final value</b> of the expression, or write ERROR if evaluating it causes an error.'}</div>${defsBlock(b)}<pre class="rk expr">${hl(b.expr)}</pre><div class="ans-row"><input class="tin" type="text" spellcheck="false" autocomplete="off" placeholder="Type the value, e.g. (list 1 2) or 'a or ERROR"><button class="btn primary" data-chk>Check</button></div><p class="small fbk" aria-live="polite"></p><div class="row-btns"><button class="btn" data-show>Show answer</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="reveal" hidden></div></div>`;
  const inp=$('.tin',el),fb=$('.fbk',el),rv=$('.reveal',el);let tries=0,done=false;
  const reveal=g=>{done=true;if(g)fin(g);rv.hidden=false;const tr=traceOf(b);rv.innerHTML=`<span class="lab">Answer</span><div class="solbox"><code>${ans.err?'ERROR':hl(BSL.fmt(ans.v))}</code>${ans.err?`<p class="small">Racket stops with: <i>${esc(ans.err)}</i></p>`:''}${b.s?`<div>${b.s}</div>`:''}</div>${tr.steps.length>1||tr.error?`<details><summary>See every substitution step</summary>${traceHTML(tr)}</details>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};
  const check=()=>{if(done)return;const r=checkTyped(inp.value,ans);if(r===null){fb.textContent='Type an answer first.';return;}tries++;if(r){fb.innerHTML='<span class="ok">Right.</span>';reveal(tries===1?'got':'shaky');}else{fb.innerHTML=tries<2?'<span class="miss">Not quite.</span> Check list notation, quotes on symbols, and whether something errors. One more try.':'<span class="miss">Not quite.</span>';if(tries>=2)reveal('miss');}};
  $('[data-chk]',el).onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check();};$('[data-show]',el).onclick=()=>{if(!done)reveal('miss');};
  paint(el);return;}
 if(b.k==='step'){stepQ(el,b,head,fin,nextBtn,wireNext,errUI);return;}
 if(b.k==='code'){codeQ(el,b,head,fin,nextBtn,wireNext,errUI,o);return;}
 if(b.k==='tests'){testsQ(el,b,head,fin,nextBtn,wireNext,errUI);return;}
 /* written answer with rubric */
 el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${b.defs?defsBlock(b):''}<p class="small">Write it on paper (or below) before you open the solution.</p><details class="draft" ${S.draft[b.id]?'open':''}><summary>Answer box (saved here)</summary><textarea spellcheck="false" placeholder="Type your answer">${esc(S.draft[b.id]||'')}</textarea></details><div class="row-btns">${b.h&&b.h.length?'<button class="btn" data-hint>Hint</button>':''}<button class="btn primary" data-sol>Show model answer</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="ladder"></div><div class="reveal" hidden></div></div>`;
 let peek=0;const rv=$('.reveal',el);
 const ta=$('textarea',el);ta.oninput=()=>{S.draft[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 const hb=$('[data-hint]',el);if(hb)hb.onclick=()=>{$('.ladder',el).insertAdjacentHTML('beforeend',`<p class="note"><span class="lab">Hint ${peek+1}</span><br>${b.h[peek]}</p>`);peek++;if(peek>=b.h.length)hb.remove();paint(el);};
 $('[data-sol]',el).onclick=e=>{e.currentTarget.remove();rv.hidden=false;const tot=b.r?b.r.reduce((s,r)=>s+r[1],0):0;
  rv.innerHTML=`<span class="lab">Model answer</span><div class="solbox">${b.s}</div>${b.r?`<span class="lab">Marking guide</span><ul class="rubric">${b.r.map((r,i)=>`<li><input type="checkbox" id="r${b.id}${i}" ${(S.rub[b.id]||[])[i]?'checked':''}><label for="r${b.id}${i}">${esc(r[0])} <span class="pts">${r[1]}</span></label></li>`).join('')}</ul><p class="small" id="rs${b.id}"></p>`:''}<span class="lab">How did it go?</span>${peek?'<p class="small">You opened a hint, so “Almost” is the honest choice.</p>':''}<div class="row-btns"><button class="btn again" data-g="miss">Missed</button><button class="btn" data-g="shaky">Almost</button><button class="btn got" data-g="got">Got it</button></div><div class="perr"></div><div class="row-btns"><button class="btn" data-ai>Mark with AI</button>${nextBtn()}</div><div class="aibox"></div>`;
  if(b.r){const upd=()=>{const arr=b.r.map((r,i)=>$('#r'+b.id+i).checked);S.rub[b.id]=arr;const sc=b.r.reduce((s,r,i)=>s+(arr[i]?r[1]:0),0);$('#rs'+b.id).textContent=`Your score: ${sc} / ${tot}`;save();};$$('.rubric input',rv).forEach(x=>x.onchange=upd);upd();}
  $$('[data-g]',rv).forEach(x=>x.onclick=()=>{let g=x.dataset.g;if(g==='got'&&peek)g='shaky';fin(g);$$('[data-g]',rv).forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.g===g)));errUI(rv);});
  $('[data-ai]',rv).onclick=()=>{const box=$('.aibox',rv);if(box.innerHTML){box.innerHTML='';return;}aiPanel(box,aiPrompt(b,S.draft[b.id]||''));};
  wireNext(rv);paint(rv);};
 paint(el);}

/* ---------- stepping trainer ---------- */
function stepQ(el,b,head,fin,nextBtn,wireNext,errUI){
 const tr=traceOf(b);const steps=tr.steps,total=steps.length-1+(tr.error?1:0);
 let at=0,miss=0,reveals=0,done=false;
 const mode=b.exam?'exam':'all';
 const draw=()=>{
  const lines=steps.slice(0,at+1).map((s,i)=>`<div class="sline"><span class="pb-n">${i?'⇒':''}</span><code>${hl(BSL.fmt(s))}</code></div>`).join('')+(done&&tr.error?`<div class="sline err"><span class="pb-n">⇒</span><code>error: ${esc(tr.error)}</code></div>`:'');
  el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q||'Show every substitution step until you reach a value. If the evaluation would cause an error, type <b>error</b> at the step where it happens.'}</div>${defsBlock(b)}<div class="strace">${lines}</div>${done?'':`<div class="ans-row"><span class="arrow">⇒</span><input class="tin" type="text" spellcheck="false" autocomplete="off" placeholder="Type the next step (or error)"><button class="btn primary" data-chk>Check</button></div><p class="small fbk" aria-live="polite"></p><div class="row-btns"><button class="btn" data-rev>Show this step</button><button class="btn" data-all>Show all</button>${at===0?'<button class="btn" data-paper>Exam format: first, second, final</button>':''}<span class="small">Step ${at+1} of ${total}</span></div>`}<div class="reveal" ${done?'':'hidden'}></div></div>`;
  if(!done){const inp=$('.tin',el),fb=$('.fbk',el);inp.value=BSL.fmt(steps[at]);inp.focus();inp.setSelectionRange(0,inp.value.length);
   const adv=()=>{at++;if(at>=steps.length-1&&!tr.error||at>=steps.length){finish();return;}draw();};
   const check=()=>{const t=inp.value.trim();if(!t)return;const isErrStep=at===steps.length-1&&tr.error;
    if(isErrStep){if(/^error/i.test(t)){at=steps.length;finish();return;}fb.innerHTML=`<span class="miss">Not quite.</span> ${hint(steps[at])}`;miss++;return;}
    let ok=false;try{const f=BSL.read(t);ok=f.length===1&&BSL.sameExpr(BSL.stepper(b.defs||'').fold(f[0]),steps[at+1]);}catch(e){fb.innerHTML=`<span class="miss">Can't read that:</span> ${esc(e.message)}`;miss++;return;}
    if(ok){fb.innerHTML='<span class="ok">Right.</span>';adv();}else{miss++;fb.innerHTML=`<span class="miss">That isn't the next step.</span> ${hint(steps[at])}`;}};
   $('[data-chk]',el).onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check();};
   $('[data-rev]',el).onclick=()=>{reveals++;adv();};
   $('[data-all]',el).onclick=()=>{reveals+=total-at;at=steps.length;finish();};
   const pb=$('[data-paper]',el);if(pb)pb.onclick=()=>paperMode();}
  paint(el);};
 const paperMode=()=>{el.innerHTML=`<div class="qpanel">${head}<div class="stem">Like the exam: give the <b>first</b> step, the <b>second</b> step and the <b>final</b> value (or write error).</div>${defsBlock(b)}<pre class="rk expr">${hl(b.expr)}</pre>${['first','second','final'].map(w=>`<div class="ans-row"><span class="arrow">${w} ⇒</span><input class="tin" data-w="${w}" spellcheck="false" autocomplete="off"></div>`).join('')}<div class="row-btns"><button class="btn primary" data-pchk>Check</button></div><div class="reveal" hidden></div></div>`;
  $('[data-pchk]',el).onclick=()=>{const ok=['first','second','final'].map(w=>stepOK(b,tr,w,$(`[data-w="${w}"]`,el).value));const n=ok.filter(Boolean).length;fin(n===3?'got':n===2?'shaky':'miss');const rv=$('.reveal',el);rv.hidden=false;rv.innerHTML=`<p class="note">${['first','second','final'].map((w,i)=>`${w}: ${ok[i]?'<span class="ok">✓</span>':'<span class="miss">✗</span>'}`).join(' · ')}</p>${traceHTML(tr)}${b.s?`<div class="solbox">${b.s}</div>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};paint(el);};
 const finish=()=>{done=true;at=steps.length-1;const g=reveals?'miss':miss>2?'shaky':'got';fin(g);draw();const rv=$('.reveal',el);rv.hidden=false;rv.innerHTML=`<p class="note">${g==='got'?'<span class="ok">All steps right.</span>':g==='shaky'?'<span class="miss">Done, with a few wrong tries.</span> Redo it on paper.':'<span class="miss">You revealed some steps.</span> It comes back in your review.'} ${total} step${total===1?'':'s'} in total.</p>${b.s?`<div class="solbox">${b.s}</div>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};
 draw();}
/* explain what the next step should be about, without giving it away */
function hint(e){
 if(!Array.isArray(e)){return 'A constant is replaced by its value in one step.';}
 const h=e[0]&&e[0].name;
 if(h==='cond'){const q=e[1]&&e[1][0];if(q&&q.t==='id'&&q.name==='else')return 'The first clause is else, so the whole cond becomes its answer.';if(q&&BSL.isVal(q))return q.t==='bool'&&q.v?'The first question is true: the cond becomes that answer.':'The first question is false: drop that clause (one step).';return 'Simplify the first question of the cond, leftmost innermost.';}
 if(h==='and'||h==='or')return `Rule 1: look at the arguments of ${h} left to right. Simplify the first one that isn't a value yet, unless a value already decides the answer (false for and, true for or).`;
 const firstNon=e.slice(1).findIndex(x=>!BSL.isVal(x));
 if(firstNon>=0)return 'Find the leftmost argument that is not a value yet and simplify inside it (leftmost innermost first).';
 return BSL.P[h]?`All arguments are values, so apply the built-in ${h} (one step).`:`All arguments are values, so substitute them into the body of ${h}, replacing every parameter at once.`;}

/* ---------- code lab question ---------- */
const ALLOWED=new Set(['+','-','*','/','=','<','>','<=','>=','abs','acos','add1','and','append','asin','atan','boolean?','char?','char=?','char<?','char<=?','char>?','char>=?','check-expect','check-within','cond','cons','cons?','cos','define','e','else','empty','empty?','even?','exp','expt','false','first','inexact?','length','list','list?','log','max','min','not','number?','odd?','or','pi','quotient','remainder','rest','reverse','second','sin','sqr','sqrt','string?','string=?','string<?','string<=?','string>?','string>=?','string->list','list->string','sub1','symbol?','symbol=?','tan','third','true','zero?']);
function lint(src,b,extra){
 const out=[];let forms,given=[];try{forms=BSL.read(src);given=BSL.read(extra||b.defs||'');}catch(e){return {fatal:e.message,notes:out};}
 const user=new Set();const walk=(e,f)=>{if(Array.isArray(e)){e.forEach(x=>walk(x,f));}else f(e);};
 given.concat(forms).forEach(f=>{if(Array.isArray(f)&&f[0]&&f[0].name==='define'){const hd=f[1];if(Array.isArray(hd)){hd.forEach(x=>x&&x.name&&user.add(x.name));}else if(hd&&hd.name)user.add(hd.name);}});
 const bad=new Set();forms.forEach(f=>walk(f,x=>{if(x&&x.t==='id'&&!user.has(x.name)&&!ALLOWED.has(x.name)&&!(b.allow||[]).includes(x.name))bad.add(x.name);}));
 (b.ban||[]).forEach(n=>{let used=false;forms.forEach(f=>walk(f,x=>{if(x&&x.t==='id'&&x.name===n)used=true;}));if(used)out.push(`This question doesn't allow <code>${esc(n)}</code>.`);});
 bad.forEach(n=>out.push(BSL.BANNED[n]?`<code>${esc(n)}</code>: ${esc(BSL.BANNED[n])}.`:`<code>${esc(n)}</code> isn't on the midterm's allowed constructs list.`));
 if(b.name&&!forms.some(f=>Array.isArray(f)&&f[0]&&f[0].name==='define'&&Array.isArray(f[1])&&f[1][0]&&f[1][0].name===b.name))out.push(`I can't find a definition of <code>${esc(b.name)}</code>. Use exactly that name.`);
 return {notes:out,forms};}
function runHidden(src,b){
 const res={pass:0,total:0,lines:[],fatal:null};
 let prog;try{prog=BSL.read(src+'\n'+b.tests);}catch(e){res.fatal='Your code could not be read: '+e.message;return res;}
 const userForms=BSL.read(src).filter(f=>!(Array.isArray(f)&&f[0]&&/^check-/.test(f[0].name)));
 let r;try{r=BSL.evaluate(userForms.concat(BSL.read(b.tests)));}catch(e){if(!e.bsl)throw e;res.fatal=e.message;return res;}
 res.total=r.tests.length;res.pass=r.tests.filter(t=>t.ok).length;res.lines=r.tests;return res;}
function codeQ(el,b,head,fin,nextBtn,wireNext,errUI,o){
 const st=S.pr[b.id];const saved=S.code[b.id];
 el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${b.defs?`<p class="small">Already defined for you (you can use these):</p>${defsBlock(b)}`:''}${b.ex?`<span class="lab">Examples from the question</span><pre class="rk">${hl(b.ex.trim())}</pre>`:''}<p class="small">${b.recipe?`<b>Design recipe asked for:</b> ${esc(b.recipe)}. `:''}Write it on paper first if you can, then type it here. <b>Run</b> runs your own tests; <b>Submit</b> also runs hidden tests like the markers' and checks the allowed constructs.</p><textarea class="code-ed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.max(8,(b.starter||'').split('\n').length+4)}">${esc(saved!=null?saved:(b.starter||''))}</textarea><div class="row-btns"><button class="btn" data-run>Run my tests</button><button class="btn primary" data-sub>Submit</button><button class="btn" data-sol>Show model solution</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="out" aria-live="polite"></div><div class="reveal" hidden></div></div>`;
 const ta=$('.code-ed',el),out=$('.out',el),rv=$('.reveal',el);let peeked=false;
 edKeys(ta);ta.oninput=()=>{S.code[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 const extra=(o.extraDefs||b.defs||'');
 $('[data-run]',el).onclick=()=>{out.innerHTML=runBox(extra+'\n'+ta.value,true);paint(out);};
 $('[data-sub]',el).onclick=()=>{const src=ta.value;const ln=lint(src,b,extra);if(ln.fatal){out.innerHTML=`<p class="note"><span class="miss">Can't read your code.</span> ${esc(ln.fatal)}</p>`;return;}
  const h=runHidden(extra+'\n'+src,b);let html='';
  if(h.fatal)html+=`<p class="note"><span class="miss">Your code stopped with an error:</span> ${esc(h.fatal)}</p>`;
  else html+=`<p class="note">${h.pass===h.total?'<span class="ok">All hidden tests pass.</span>':`<span class="miss">${h.pass} of ${h.total} hidden tests pass.</span>`}</p><ul class="tests">${h.lines.map(t=>`<li class="${t.ok?'ok':'bad'}">${t.ok?'✓':'✗'} <code>${hl(t.src)}</code>${t.ok?'':t.error?`<br><span class="small">error: ${esc(t.error)}</span>`:`<br><span class="small">got <code>${esc(BSL.fmt(t.got))}</code>, expected <code>${esc(BSL.fmt(t.want))}</code>${t.note?' · '+esc(t.note):''}</span>`}</li>`).join('')}</ul>`;
  if(ln.notes.length)html+=`<p class="note"><span class="miss">Allowed-constructs check:</span></p><ul class="tests">${ln.notes.map(n=>`<li class="bad">${n}</li>`).join('')}</ul><p class="small">On the exam these would cost marks even if the code works.</p>`;
  const ok=!h.fatal&&h.pass===h.total&&!ln.notes.length;
  if(b.recipe)html+=`<p class="small">Hidden tests only check correctness. Also check your ${esc(b.recipe)} against the model solution.</p>`;
  out.innerHTML=html;paint(out);
  if(!peeked){fin(ok?'got':(h.pass>=h.total*0.6&&!h.fatal?'shaky':'miss'));}
  showSol(ok);};
 const showSol=ok=>{rv.hidden=false;rv.innerHTML=`<span class="lab">Model solution</span><pre class="rk">${hl(b.sol.trim())}</pre>${b.s?`<div class="solbox">${b.s}</div>`:''}${b.r?`<span class="lab">Marking guide</span><ul class="rubric">${b.r.map((r,i)=>`<li><input type="checkbox" id="r${b.id}${i}" ${(S.rub[b.id]||[])[i]?'checked':''}><label for="r${b.id}${i}">${esc(r[0])} <span class="pts">${r[1]}</span></label></li>`).join('')}</ul>`:''}<div class="perr"></div><div class="row-btns"><button class="btn" data-ai>Mark with AI</button>${nextBtn()}</div><div class="aibox"></div>`;
  if(b.r)$$('.rubric input',rv).forEach((x,i)=>x.onchange=()=>{const arr=S.rub[b.id]||[];arr[i]=x.checked;S.rub[b.id]=arr;save();});
  $('[data-ai]',rv).onclick=()=>{const box=$('.aibox',rv);if(box.innerHTML){box.innerHTML='';return;}aiPanel(box,aiPrompt(b,ta.value));};
  errUI(rv);wireNext(rv);paint(rv);};
 $('[data-sol]',el).onclick=()=>{if(!S.pr[b.id]||S.pr[b.id]!=='got'){peeked=true;if(!S.pr[b.id])fin('miss');}showSol(false);};
 paint(el);}
/* tab key inserts spaces; auto-indent on Enter */
function edKeys(ta){ta.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('  ',s,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'));}
 else if(e.key==='Enter'){const s=ta.selectionStart;const line=ta.value.slice(0,s).split('\n').pop();const ind=(line.match(/^\s*/)||[''])[0];let depth=0;for(const c of line){if(c==='('||c==='[')depth++;if(c===')'||c===']')depth--;}e.preventDefault();ta.setRangeText('\n'+ind+(depth>0?'  ':''),s,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'));}});}
/* run a program: show each expression's value and the user's own test results */
function runBox(src,testsOnly){
 let r;try{r=BSL.evaluate(BSL.read(src));}catch(e){if(!e.bsl)return `<p class="note"><span class="miss">Internal error.</span> ${esc(e.message)}</p>`;return `<p class="note"><span class="miss">Error:</span> ${esc(e.message)}</p>`;}
 let h='';if(r.results.length&&!testsOnly)h+=`<span class="lab">Values</span><div class="strace">${r.results.map(v=>`<div class="sline"><code>${hl(BSL.fmt(v))}</code></div>`).join('')}</div>`;
 else if(r.results.length)h+=`<span class="lab">Values</span><div class="strace">${r.results.map(v=>`<div class="sline"><code>${hl(BSL.fmt(v))}</code></div>`).join('')}</div>`;
 if(r.tests.length){const p=r.tests.filter(t=>t.ok).length;h+=`<p class="note">${p===r.tests.length?`<span class="ok">All ${p} of your tests pass.</span>`:`<span class="miss">${p} of ${r.tests.length} of your tests pass.</span>`}</p><ul class="tests">${r.tests.map(t=>`<li class="${t.ok?'ok':'bad'}">${t.ok?'✓':'✗'} <code>${hl(t.src)}</code>${t.ok?'':t.error?`<br><span class="small">error: ${esc(t.error)}</span>`:`<br><span class="small">got <code>${esc(BSL.fmt(t.got))}</code>, expected <code>${esc(BSL.fmt(t.want))}</code>${t.note?' · '+esc(t.note):''}</span>`}</li>`).join('')}</ul>`;}
 else if(!r.results.length)h+=`<p class="small">Nothing to show yet: write some <code>check-expect</code> tests or an expression to evaluate.</p>`;
 return h;}


/* ---------- test-writing questions: run your tests on the real function, measure cond coverage, try them on buggy versions ---------- */
function condClauses(forms){const out=[];const walk=e=>{if(!Array.isArray(e))return;if(e[0]&&e[0].t==='id'&&e[0].name==='cond'){e.slice(1).forEach(c=>{if(Array.isArray(c))out.push(c);});}e.forEach(walk);};forms.forEach(walk);return out;}
function gradeTests(b,src){
 const res={fatal:null,tests:[],clauses:[],mut:[],dups:[],frac:0};
 let forms;try{forms=BSL.read(src);}catch(e){res.fatal='Your tests could not be read: '+e.message;return res;}
 const tf=forms.filter(f=>Array.isArray(f)&&f[0]&&f[0].t==='id'&&/^check-(expect|within)$/.test(f[0].name));
 const extra=forms.length-tf.length;if(!tf.length){res.fatal='Write at least one check-expect (or check-within).';return res;}
 const exN=new Set(BSL.read(b.ex||'').map(f=>BSL.fmt(f)));res.dups=tf.filter(f=>exN.has(BSL.fmt(f))).map(f=>BSL.fmt(f));
 const defs=BSL.read(b.defs);const cov=new Map();
 let r;try{r=BSL.evaluate(defs.concat(tf),{cov});}catch(e){if(!e.bsl)throw e;res.fatal=e.message;return res;}
 res.tests=r.tests;res.ignored=extra;
 const pass=r.tests.filter(t=>t.ok).length;
 const cls=condClauses(defs);
 res.clauses=cls.map(c=>{const k=cov.get(c)||{t:0,f:0,a:0};const isElse=c[0]&&c[0].t==='id'&&c[0].name==='else';return {q:isElse?'else':BSL.fmt(c[0]),isElse,ok:isElse?k.a>0:(k.t>0&&k.f>0),t:k.t,f:k.f,a:k.a};});
 res.mut=(b.mut||[]).map(m=>{let caught=false;try{const rr=BSL.evaluate(BSL.read(m.code).concat(tf));caught=rr.tests.some(t=>!t.ok);}catch(e){caught=true;}return {why:m.why,caught};});
 const parts=[r.tests.length?pass/r.tests.length:0,res.clauses.length?res.clauses.filter(c=>c.ok).length/res.clauses.length:1,res.mut.length?res.mut.filter(m=>m.caught).length/res.mut.length:1];
 res.frac=(pass===r.tests.length?1:0)*0.34+parts[1]*0.33+parts[2]*0.33;if(pass<r.tests.length)res.frac=Math.min(res.frac,0.6*res.frac);
 res.full=pass===r.tests.length&&parts[1]===1&&parts[2]===1&&!res.dups.length;
 return res;}
function testsReport(res,b,showMut){
 if(res.fatal)return `<p class="note"><span class="miss">Problem:</span> ${esc(res.fatal)}</p>`;
 const pass=res.tests.filter(t=>t.ok).length;
 let h=`<p class="note">${res.full?'<span class="ok">Complete test set.</span> Every test is correct, every cond question is true in one test and false in another, and every buggy version is caught.':'<span class="miss">Not complete yet.</span>'}</p>`;
 h+=`<span class="lab">1. Are your tests right? ${pass} of ${res.tests.length}</span><ul class="tests">${res.tests.map(t=>`<li class="${t.ok?'ok':'bad'}">${t.ok?'✓':'✗'} <code>${hl(t.src)}</code>${t.ok?'':t.error?`<br><span class="small">error: ${esc(t.error)}</span>`:`<br><span class="small">the function actually produces <code>${esc(BSL.fmt(t.got))}</code>, so your expected value is wrong</span>`}</li>`).join('')}</ul>`;
 if(res.dups.length)h+=`<p class="small"><span class="miss">Copied from the examples:</span> on the exam your tests must be different from the examples given in the question.</p>`;
 if(res.ignored)h+=`<p class="small">Only check-expect / check-within lines are used; ${res.ignored} other line${res.ignored>1?'s were':' was'} ignored.</p>`;
 h+=`<span class="lab">2. Coverage of every cond question</span><ul class="tests">${res.clauses.map(c=>`<li class="${c.ok?'ok':'bad'}">${c.ok?'✓':'✗'} <code>${hl(c.q)}</code> <span class="small">${c.isElse?(c.a?'reached':'never reached'):`true in ${c.t} test${c.t===1?'':'s'}, false in ${c.f}`}</span></li>`).join('')}</ul>`;
 if(res.mut.length)h+=`<span class="lab">3. Do your tests catch mistakes? ${res.mut.filter(m=>m.caught).length} of ${res.mut.length} buggy versions caught</span><ul class="tests">${res.mut.map((m,i)=>`<li class="${m.caught?'ok':'bad'}">${m.caught?'✓ caught':'✗ not caught'}: bug ${i+1}${showMut||m.caught?' · '+esc(m.why):''}</li>`).join('')}</ul>`;
 return h;}
function testsQ(el,b,head,fin,nextBtn,wireNext,errUI){
 const st=S.pr[b.id];const saved=S.code[b.id];
 el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${defsBlock(b)}${b.ex?`<span class="lab">Examples given in the question (don't reuse these)</span><pre class="rk">${hl(b.ex.trim())}</pre>`:''}<p class="small">Write <code>check-expect</code> tests only. They're run against the real function, coverage is measured on every cond question, and they're tried on ${(b.mut||[]).length} buggy versions that a good test set should catch.</p><textarea class="code-ed" spellcheck="false" rows="8">${esc(saved!=null?saved:';; Tests\n(check-expect ')}</textarea><div class="row-btns"><button class="btn primary" data-sub>Check my tests</button><button class="btn" data-sol>Show a model test set</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="out" aria-live="polite"></div><div class="reveal" hidden></div></div>`;
 const ta=$('.code-ed',el),out=$('.out',el),rv=$('.reveal',el);let peeked=false,tries=0;edKeys(ta);
 ta.oninput=()=>{S.code[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 $('[data-sub]',el).onclick=()=>{tries++;const res=gradeTests(b,ta.value);out.innerHTML=testsReport(res,b,peeked);paint(out);if(!peeked&&!res.fatal){if(res.full)fin(tries===1?'got':'shaky');else if(tries>=3)fin('miss');}if(res.full)show();};
 const show=()=>{rv.hidden=false;rv.innerHTML=`<span class="lab">A model test set</span><pre class="rk">${hl(b.sol.trim())}</pre>${b.s?`<div class="solbox">${b.s}</div>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};
 $('[data-sol]',el).onclick=()=>{peeked=true;if(!S.pr[b.id])fin('miss');show();out.innerHTML=out.innerHTML?testsReport(gradeTests(b,ta.value),b,true):'';paint(out);};
 paint(el);}

/* ---------- AI marking prompt ---------- */
const AI_RULES=`Course rules to apply (University of Waterloo CS 135, Fall 2026 midterm):
- Language: Beginning Student with List Abbreviations. Only these constructs are allowed: ( ) [ ] + - * / = < > <= >= ; abs acos add1 and append asin atan boolean? char? char=? char<? check-expect check-within cond cons cons? cos define e else empty empty? even? exp expt false first inexact? length list list? log max min not number? odd? or pi quotient remainder rest reverse second sin sqr sqrt string? string=? string<? string->list list->string sub1 symbol? symbol=? tan third true zero? listof Any anyof Bool Char Int Nat Num Rat Str Sym. No if, local, lambda, member?, equal?, structures, map, filter or foldr.
- Recursion must follow the Rules for Recursion (L09): each recursive call changes at least one argument closer to termination; arguments not involved in the recursion stay unchanged; recur on lists with (rest lst) and test empty?; recur on naturals with (sub1 n) and test zero?. Accumulative recursion only if the question asks for it.
- Contracts: ;; name: Type Type -> Type, types capitalized, no commas, most precise type (Nat rather than Num when only naturals make sense), (listof X), (list X Y) for fixed-length lists, (anyof ...) for mixtures, and a ;; Requires: line for any extra restriction. Data definitions use the same type names.
- Tests must use check-expect (check-within for inexact numbers) and should cover base cases and each cond branch. Exam tests must differ from the examples in the question.
- Helper functions don't need a purpose, contract or tests unless the question says so.
- A correct solution that differs from the model solution gets full marks. Don't fill in what I "meant".`;
function aiPrompt(b,answer){
 const tot=b.r?b.r.reduce((s,r)=>s+r[1],0):(b.pts||0);
 let s=`You are marking my answer to a CS 135 midterm practice question. Mark it the way a CS 135 marker would: strict but fair.\n\n${AI_RULES}\n\nQUESTION${tot?` (${tot} marks)`:''}:\n${toPlain(b.q)}\n${b.defs?'\nGiven code:\n'+b.defs+'\n':''}\nMODEL SOLUTION (for your reference only):\n${b.sol?b.sol+'\n':''}${b.s?toPlain(b.s):''}\n\n`;
 if(b.r)s+=`MARKING GUIDE (${tot} marks):\n${b.r.map((r,i)=>`${i+1}. [${r[1]}] ${r[0]}`).join('\n')}\n\n`;
 s+=answer&&answer.trim()?`MY ANSWER:\n${answer}\n\n`:`MY ANSWER:\nA photo of my handwritten answer is attached. (If there is no photo, my answer is typed right below this line.)\n\n\n`;
 s+=`Reply with:\n1. Score: X / ${tot||'?'}\n2. Each marking-guide item with ✓ or ✗ and a one-line reason.\n3. Any input where my code gives the wrong answer or an error (trace it), and any rule I broke (allowed constructs, rules for recursion, contract format).\n4. The smallest fix.\nDon't rewrite my whole answer and don't give marks for effort.`;
 return s;}
function aiPanel(box,text){
 box.innerHTML=`<div class="aip"><span class="lab">Mark it with AI</span><p class="small">This copies a marking prompt with the question, the model solution, the marking guide and your answer. Paste it into any AI chat (attach a photo if you wrote on paper). It runs in your own chat account.</p>
 <div class="row-btns"><button class="btn primary" data-copy>Copy marking prompt</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude ↗</a><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT ↗</a></div><p class="small cmsg" hidden></p>
 <details class="draft"><summary>See the prompt</summary><textarea rows="8" spellcheck="false">${esc(text)}</textarea></details></div>`;
 const ta=$('textarea',box),det=$('details',box),msg=$('.cmsg',box);
 $('[data-copy]',box).onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true;}catch(e){}
  if(!ok){det.open=true;ta.focus();ta.select();try{ok=document.execCommand('copy');}catch(e){}}
  msg.hidden=false;msg.innerHTML=ok?'Copied. Paste it into your AI chat.':'Your browser blocked copying. The prompt is selected below: press Ctrl+C (⌘+C on a Mac).';};}

/* ================= PRACTICE ================= */
const PM={mode:null,sel:null,mix:null,mi:0,sp:null};
const FL={u:'all',k:'all',st:'all',src:'all'};
const ST_OPTS=[['all','Any status'],['new','Not tried yet'],['redo','Missed or Almost'],['got','Got it']];
const K_OPTS=[['all','Any type'],['mc','Multiple choice'],['val','Value or ERROR'],['step','Stepping'],['code','Write the function'],['tests','Write the tests'],['sa','Written answer']];
const SRC_OPTS=[['all','Any source'],['sample','Sample-midterm style'],['course','From lectures and assignments'],['orig','Deck originals']];
const srcG=b=>/sample/i.test(b.src||'')?'sample':/^(L\d|A\d|Lecture|Tutorial|Post-mortem|Quiz)/i.test(b.src||'')?'course':'orig';
const passFL=(b,f)=>{f=f||FL;if(f.u!=='all'&&b.t!==f.u)return false;if(f.k!=='all'&&b.k!==f.k)return false;if(f.src!=='all'&&srcG(b)!==f.src)return false;const s=S.pr[b.id];if(f.st==='new'&&s)return false;if(f.st==='redo'&&!(s==='miss'||s==='shaky'))return false;if(f.st==='got'&&s!=='got')return false;return true;};
const missCount=()=>BANK.filter(b=>S.pr[b.id]==='miss'||S.pr[b.id]==='shaky').length;
const openBank=(preset={})=>{Object.assign(FL,{u:'all',k:'all',st:'all',src:'all'},preset);PM.mode='bank';PM.sel=null;setHash('practice/bank');renderPractice();scrollTo({top:0});};
function renderPractice(){
 const pane=$('#pane-practice');
 if(!PM.mode){
  const due=dueList().length,redo=missCount();
  const prog=(arr)=>{const n=arr.filter(b=>S.pr[b.id]==='got').length,d=arr.length;return `<span class="mc-prog"><i style="width:${d?Math.round(n/d*100):0}%"></i></span><span class="mc-n">${n} / ${d}</span>`;};
  const of=k=>BANK.filter(b=>b.k===k);
  const card=(attrs,title,desc,foot='')=>`<button class="mockcard" ${attrs}><b>${title}</b><span class="small">${desc}</span>${foot?`<span class="mc-foot">${foot}</span>`:''}</button>`;
  pane.innerHTML=`<div class="pp-head"><h2>Practice</h2><p class="small">${BANK.length} exam-style questions. Stepping and value questions are checked as you type, and code is run against hidden tests in a built-in Racket (Beginning Student with List Abbreviations).</p></div>
  <section class="psec"><p class="mgroup">Start each session here</p><div class="modes three">
   ${card('data-m="review"',`Today's review${due?`<span class="badge">${due}</span>`:''}`,due?`${due} question${due>1?'s':''} due. Misses come back later today or tomorrow.`:`Nothing due${upcoming()?` right now (${upcoming()} coming up)`:''}. Questions you miss come back here.`)}
   ${card('data-m="mixed"','Mini exam','6 questions with the lecture hidden, in the paper\'s order: multiple choice, then stepping, then code. Leans toward your weak lectures.')}
   ${card('data-bank="redo"',`Redo my mistakes${redo?`<span class="badge">${redo}</span>`:''}`,'Everything you missed or nearly got, in one list.')}
  </div></section>
  <section class="psec"><p class="mgroup">Train each part of the paper</p><div class="modes">
   ${card('data-m="sprint"','Multiple-choice sprint','Question 1 is 17 multiple choice worth 34 of 77 marks. 17 random questions, about 2½ minutes each, scored at the end.',prog(of('mc')))}
   ${card('data-bank="step"','Stepping trainer','Type each substitution step; it\'s checked against the CS135 rules (leftmost innermost, Rule 1 for and/or, Rule 3 for cond).',prog(of('step')))}
   ${card('data-bank="val"','Value or ERROR','What does the expression produce? Lists, cons, first/rest, symbols, strings. Checked as you type.',prog(of('val')))}
   ${card('data-bank="code"','Write the function','Problems like the sample midterm\'s, from short Boolean functions to two-list recursion. Hidden tests plus an allowed-constructs check.',prog(of('code')))}
   ${card('data-bank="tests"','Write the tests','You get a function; write the check-expects. They\'re checked for correctness, for full cond coverage and against buggy versions, like the sample midterm\'s "give an appropriate set of tests".',prog(of('tests')))}
   ${card('data-m="pattern"','Spot the pattern','Read a question\'s wording and pick the shape of the answer before writing code: fold, filter, map, neighbours, lockstep, merge, wrapper.',prog(BANK.filter(b=>b.pat)))}
   ${card('data-bank="sa"','Contracts, data definitions and tests','Written answers with marking guides: precise contracts, Requires clauses, data definitions, test sets.',prog(of('sa')))}
   ${card('data-bank="all"','Whole question bank','Filter by lecture, type, source and status.',prog(BANK))}
  </div></section>
  <section class="psec"><p class="mgroup">Ran out of questions?</p><div class="modes three">${card('data-m="gen"','New problem from AI','Copies a prompt that asks any AI chat for a fresh problem in this term\'s exam style, with the course rules built in. Then paste your answer back for marking.')}</div></section>`;
  $$('[data-m]',pane).forEach(b=>b.onclick=()=>{PM.mode=b.dataset.m;PM.sel=null;if(PM.mode==='mixed')PM.mix=null;if(PM.mode==='sprint')PM.sp=null;setHash('practice/'+PM.mode);renderPractice();scrollTo({top:0});});
  $$('[data-bank]',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.bank;openBank(k==='redo'?{st:'redo'}:k==='all'?{}:{k});});
  return;}
 const back=`<button class="btn" id="pback">← All practice</button>`;
 const wireBack=()=>{const b=$('#pback',pane);if(b)b.onclick=()=>{PM.mode=null;setHash('practice');renderPractice();};};
 if(PM.mode==='mixed'){mixedSet(pane,back,wireBack);return;}
 if(PM.mode==='gen'){genPanel(pane,back,wireBack);return;}
 if(PM.mode==='pattern'){const items=BANK.filter(b=>b.pat);pane.innerHTML=`<div class="bar">${back}<span class="small">Name the shape first; then the code mostly writes itself. The pattern library is in Notes.</span></div><div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>`;wireBack();listAndPanel($('#plist'),$('#ppanel'),items);return;}
 if(PM.mode==='sprint'){sprint(pane,back,wireBack);return;}
 if(PM.mode==='review'){const items=dueList().map(id=>BYID[id]);
  pane.innerHTML=`<div class="bar">${back}<span class="small">${items.length?'Do each one again before looking.':''}</span></div>${items.length?'<div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>':`<p class="empty">Nothing due right now.${upcoming()?` ${upcoming()} question${upcoming()>1?'s':''} will come back later.`:''} Questions you miss show up here.</p>`}`;
  wireBack();if(items.length)listAndPanel($('#plist'),$('#ppanel'),items);return;}
 if(['bank','step','val','code','sa','tests'].includes(PM.mode)&&PM.mode!=='bank'){FL.k=PM.mode;PM.mode='bank';}
 const items=BANK.filter(b=>passFL(b));
 const sel=(id,label,opts,val)=>`<label class="fsel"><span>${label}</span><select id="${id}">${opts.map(([v,l])=>`<option value="${v}" ${v===val?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
 const unitOpts=[['all','All lectures'],...CORE.filter(u=>u.id!=='u0').map(u=>[u.id,`L${u.lec}. ${u.short}`])];
 const active=['u','k','st','src'].filter(k=>FL[k]!=='all').length;
 pane.innerHTML=`<div class="bar">${back}<span class="small">Try each one before opening the answer.</span></div>
 <div class="filters">${sel('flU','Lecture',unitOpts,FL.u)}${sel('flK','Type',K_OPTS,FL.k)}${sel('flS','Source',SRC_OPTS,FL.src)}${sel('flT','Status',ST_OPTS,FL.st)}<div class="fsum"><b>${items.length}</b> question${items.length===1?'':'s'}${active?`<button class="linkbtn" id="flReset">Clear filters</button>`:''}</div></div>
 ${items.length?'<div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>':`<p class="empty">No questions match these filters.</p>`}`;
 wireBack();
 const on=(id,k)=>{$('#'+id,pane).onchange=e=>{FL[k]=e.target.value;PM.sel=null;renderPractice();};};
 on('flU','u');on('flK','k');on('flT','st');on('flS','src');
 const rs=$('#flReset',pane);if(rs)rs.onclick=()=>{Object.assign(FL,{u:'all',k:'all',st:'all',src:'all'});PM.sel=null;renderPractice();};
 if(items.length)listAndPanel($('#plist'),$('#ppanel'),items);}
const listTitle=b=>b.k==='val'?b.expr:b.k==='step'?b.expr:plainStem(b.q||b.expr||'');
/* AI problem generator: a prompt for the student's own chat */
function genPanel(pane,back,wireBack){
 const uo=CORE.filter(u=>u.id!=='u0').map(u=>`<option value="${u.id}">L${u.lec}. ${esc(u.short)}</option>`).join('');
 pane.innerHTML=`<div class="bar">${back}</div><div class="pane-narrow"><div class="qpanel"><span class="lab">New problem from AI</span><p class="small">Pick what you want, copy the prompt into Claude, ChatGPT or Gemini, solve the problem on paper, then paste your answer into the same chat to have it marked. Problems come from the AI, not the course, so treat them as extra practice.</p><div class="filters"><label class="fsel"><span>Lecture</span><select id="gu"><option value="mix">Mix of L01 to L12</option>${uo}</select></label><label class="fsel"><span>Kind</span><select id="gk"><option value="code">Write a function (with design recipe)</option><option value="step">Stepping (first, second, final)</option><option value="val">Value or ERROR (5 parts)</option><option value="tests">Write the tests for a given function</option><option value="contract">Precise contract</option><option value="paper">A whole 6-question paper (77 marks)</option></select></label></div><div class="row-btns"><button class="btn primary" id="gmake">Make the prompt</button></div><div id="gbox"></div></div></div>`;
 wireBack();$('#gmake').onclick=()=>{const u=$('#gu').value,k=$('#gk').value;const lec=u==='mix'?'any lectures from L01 to L12':`L${UNIT(u).lec} (${UNIT(u).title}), possibly combined with earlier lectures`;
  const kinds={code:'one "write the function" question worth 6 to 10 marks, with a short story, 2 or 3 examples as check-expects, and which design recipe parts to include',step:'one stepping question: some definitions (already simplified) and two expressions; I must give the first step, second step and final value (or error) of each',val:'five "give the final value or write ERROR" expressions using some given definitions',tests:'one function definition (with several cond clauses) for which I must write a complete set of check-expect tests',contract:'one function definition for which I must give the most precise contract possible (with anyof where needed)',paper:'a complete practice midterm: Problem 1 is 17 multiple-choice questions (2 marks each), then 5 written problems worth 6, 10, 8, 10 and 9 marks'};
  const text=`Make me ONE new practice problem for the University of Waterloo CS 135 Fall 2026 midterm: ${kinds[k]}, on ${lec}.\n\n${AI_RULES}\n- The paper covers L01 to L12: values and stepping, functions, cond, symbols, testing and contracts, recursion on Nat, lists and data definitions (lists as composite data, no structures), recursion on lists, producing lists, list abbreviations and efficiency, recursion on two arguments (lockstep, merge style), accumulators (only when asked), lists of lists, strings via string->list and association lists.\n- Stepping follows the CS 135 substitution rules: leftmost innermost; built-ins and user functions only applied to values; and/or short-circuit (and true ... false ...) => false; cond drops a clause whose question is false as its own step; replacing a constant is one step.\n\nGive me ONLY the problem now (no solution, no hints). When I reply with my answer, mark it strictly like a CS 135 marker: give a score, a marking guide, the model solution, and the one most important fix.`;
  aiPanel($('#gbox'),text);};}
function listAndPanel(list,panel,items){
 let sel=PM.sel&&items.find(b=>b.id===PM.sel)?PM.sel:items[0].id;
 const drawList=()=>{list.innerHTML=items.map(b=>{const st=S.pr[b.id];return `<button class="pitem" aria-pressed="${b.id===sel}" data-id="${b.id}"><small>${kindLabel[b.k]} · L${esc(UNIT(b.t).lec)}${st?` · <span class="st ${st}">${stLabel[st]}</span>`:''}</small><span class="pt">${esc(listTitle(b)).slice(0,130)}</span></button>`;}).join('');
  $$('.pitem',list).forEach(x=>x.onclick=()=>{sel=x.dataset.id;PM.sel=sel;drawList();bankQ(panel,BYID[sel],()=>drawList(),next);if(innerWidth<900)panel.scrollIntoView({behavior:'smooth',block:'start'});});};
 const next=()=>{const i=items.findIndex(b=>b.id===sel);if(i<items.length-1){sel=items[i+1].id;PM.sel=sel;drawList();bankQ(panel,items[i+1],()=>drawList(),next);if(innerWidth<900)panel.scrollIntoView({behavior:'smooth',block:'start'});}};
 drawList();bankQ(panel,BYID[sel],()=>drawList(),next);}
function makeMix(){
 const weak=new Set(CORE.filter(u=>unitMastery(u)<60).map(u=>u.id));const picked=[];
 ['mc','mc','val','step','tests','code','code'].forEach(k=>{const pool=BANK.filter(b=>b.k===k&&!picked.includes(b));const notGot=pool.filter(b=>S.pr[b.id]!=='got');const c=shuffle(notGot.length?notGot:pool).sort((x,y)=>(weak.has(y.t)?1:0)-(weak.has(x.t)?1:0));if(c[0])picked.push(c[0]);});
 return picked.map(b=>b.id);}
function mixedSet(pane,back,wireBack){
 if(!PM.mix){PM.mix=makeMix();PM.mi=0;}
 const ids=PM.mix;
 if(PM.mi>=ids.length){pane.innerHTML=`<div class="bar">${back}</div><div class="pane-narrow"><div class="qpanel"><span class="lab">Mini exam done</span><ul class="plain">${ids.map((id,i)=>{const b=BYID[id],u=UNIT(b.t),g=S.pr[id];return `<li><b>${i+1}.</b> ${kindLabel[b.k]} · L${u.lec} ${esc(u.short)} · ${g?`<span class="st ${g}">${stLabel[g]}</span>`:'not marked'}</li>`;}).join('')}</ul><p class="small">Anything you missed is in your review queue.</p><div class="row-btns"><button class="btn primary" id="mxnew">Another mini exam</button></div></div></div>`;wireBack();$('#mxnew').onclick=()=>{PM.mix=null;mixedSet(pane,back,wireBack);};return;}
 pane.innerHTML=`<div class="bar">${back}<span class="progress">Question ${PM.mi+1} of ${ids.length}</span></div><div class="pane-narrow" id="mxq"></div>`;wireBack();
 bankQ($('#mxq'),BYID[ids[PM.mi]],null,()=>{PM.mi++;mixedSet(pane,back,wireBack);scrollTo({top:0});},{blind:true,pos:`${PM.mi+1} of ${ids.length}`});}
/* 17-question multiple-choice sprint, scored at the end like the bubble sheet */
function sprint(pane,back,wireBack){
 if(!PM.sp){const mcs=BANK.filter(b=>b.k==='mc');const byU={};shuffle(mcs).forEach(b=>{(byU[b.t]=byU[b.t]||[]).push(b);});const out=[];let i=0;const us=shuffle(Object.keys(byU));while(out.length<Math.min(17,mcs.length)){const u=us[i%us.length];const x=byU[u].shift();if(x)out.push(x);i++;if(i>500)break;}PM.sp={ids:out.map(b=>b.id),ans:{},start:Date.now(),done:false};}
 const sp=PM.sp;const qs=sp.ids.map(id=>BYID[id]);
 if(sp.done){const right=qs.filter(b=>sp.ans[b.id]===b.a).length;const mins=Math.round((sp.end-sp.start)/60000);
  pane.innerHTML=`<div class="bar">${back}<span class="score">${right*2} / ${qs.length*2}</span><button class="btn primary" id="spnew">New sprint</button></div><p class="note">${right} of ${qs.length} right in ${mins} minute${mins===1?'':'s'}. On the real paper this part is worth 34 marks, and 40 minutes is a sensible budget for it.</p>`+qs.map((b,i)=>{const a=sp.ans[b.id];return `<div class="mq"><div class="mq-h"><span>${i+1}. L${UNIT(b.t).lec} ${esc(UNIT(b.t).short)}</span><span>${a===b.a?'<span class="ok">✓</span>':'<span class="miss">✗</span>'}</span></div><div class="stem">${b.q}</div>${b.defs?defsBlock(b):''}<div class="opts">${b.o.map((o,j)=>`<button class="opt ${j===b.a?'right':j===a?'wrong':''}" disabled><b>${L[j]}</b><span>${o}</span></button>`).join('')}</div><div class="solbox">${b.s}</div></div>`;}).join('');
  wireBack();$('#spnew').onclick=()=>{PM.sp=null;sprint(pane,back,wireBack);};paint(pane);return;}
 pane.innerHTML=`<div class="timer">${back}<span class="clock" id="spclock"></span><button class="btn primary" id="spdone">Finish and score</button></div><p class="small">No feedback until the end, like the bubble sheet. Aim for about 2½ minutes per question.</p>`+qs.map((b,i)=>`<div class="mq"><div class="mq-h"><span>Question ${i+1}</span><span>2 marks</span></div><div class="stem">${b.q}</div>${b.defs?defsBlock(b):''}<div class="opts">${b.o.map((o,j)=>`<button class="opt ${sp.ans[b.id]===j?'chosen':''}" data-q="${b.id}" data-j="${j}"><b>${L[j]}</b><span>${o}</span></button>`).join('')}</div></div>`).join('')+`<div class="row-btns"><button class="btn primary" id="spdone2">Finish and score</button></div>`;
 wireBack();
 const tick=()=>{const c=$('#spclock');if(!c){clearInterval(qTimer);return;}const s=Math.floor((Date.now()-sp.start)/1000);c.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;};clearInterval(qTimer);tick();qTimer=setInterval(tick,1000);
 $$('.opt[data-q]',pane).forEach(x=>x.onclick=()=>{sp.ans[x.dataset.q]=+x.dataset.j;$$(`.opt[data-q="${x.dataset.q}"]`,pane).forEach(o=>o.classList.toggle('chosen',+o.dataset.j===+x.dataset.j));});
 const fin=()=>{clearInterval(qTimer);sp.done=true;sp.end=Date.now();qs.forEach(b=>{if(sp.ans[b.id]!==undefined)setPr(b,sp.ans[b.id]===b.a?'got':'miss');});const right=qs.filter(b=>sp.ans[b.id]===b.a).length;S.sprint.push({at:Date.now(),s:right,n:qs.length});save();sprint(pane,back,wireBack);scrollTo({top:0});};
 $('#spdone').onclick=e=>confirm2(e.currentTarget,fin,'Tap again to score');$('#spdone2').onclick=e=>confirm2(e.currentTarget,fin,'Tap again to score');paint(pane);}

/* ================= LAB (sandbox + stepper) ================= */
const LAB_START=`;; Racket sandbox: Beginning Student with List Abbreviations.
;; Define things, write check-expects, then Run.
;; Put an expression in the "Step it" box to see every substitution step.

(define (count-up-to n)
  (cond [(zero? n) empty]
        [else (cons n (count-up-to (sub1 n)))]))

(check-expect (count-up-to 3) (list 3 2 1))
(count-up-to 5)`;
function renderLab(){
 const pane=$('#pane-lab');
 pane.innerHTML=`<div><h2 style="margin:0;font-size:24px">Racket lab</h2><p class="small">A small Beginning Student (with List Abbreviations) that runs right here, limited to the midterm's allowed constructs. Use it to try ideas while you study. It isn't DrRacket: error messages are close to DrRacket's but not identical, and it has no stepper step counts.</p></div>
 <textarea class="code-ed" id="sbx" rows="16" spellcheck="false" autocapitalize="off">${esc(S.sbx||LAB_START)}</textarea>
 <div class="row-btns"><button class="btn primary" id="sbrun">Run</button><button class="btn" id="sbreset">Reset example</button></div><div id="sbout"></div>
 <div class="qpanel"><span class="lab">Step it (CS135 substitution rules)</span><p class="small">Uses the definitions above. Constants above are treated as already simplified, like on the exam.</p><div class="ans-row"><input class="tin" id="sbexpr" type="text" spellcheck="false" value="(count-up-to 2)"><button class="btn primary" id="sbstep">Step</button></div><div id="sbtrace"></div></div>
 <div class="qpanel"><span class="lab">Allowed on the midterm</span><p class="small">${[...ALLOWED].filter(x=>!['char<=?','char>?','char>=?','string<=?','string>?','string>=?'].includes(x)).map(x=>`<code>${esc(x)}</code>`).join(' ')} · types <code>listof Any anyof Bool Char Int Nat Num Rat Str Sym</code></p></div>`;
 const ta=$('#sbx');edKeys(ta);ta.oninput=()=>{S.sbx=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,800);};
 $('#sbrun').onclick=()=>{$('#sbout').innerHTML=runBox(ta.value,false);paint($('#sbout'));};
 $('#sbreset').onclick=e=>confirm2(e.currentTarget,()=>{S.sbx='';save();renderLab();},'Tap again: erases your code');
 $('#sbstep').onclick=()=>{const box=$('#sbtrace');try{const tr=BSL.stepper(ta.value).trace($('#sbexpr').value,300);box.innerHTML=traceHTML(tr)+(tr.steps.length>=300?'<p class="small">Stopped after 300 steps.</p>':`<p class="small">${tr.steps.length-1} step${tr.steps.length===2?'':'s'}.</p>`);}catch(e){box.innerHTML=`<p class="note"><span class="miss">Error:</span> ${esc(e.message)}</p>`;}paint(box);};
 $('#sbexpr').onkeydown=e=>{if(e.key==='Enter')$('#sbstep').click();};}

/* ================= MOCKS ================= */
let mockTimer=null;
const mqPts=q=>q.parts?q.parts.reduce((s,p)=>s+p.pts,0):q.pts;
const mockTot=m=>m.qs.reduce((s,q)=>s+mqPts(q),0);
function renderMock(){
 const pane=$('#pane-mock');clearInterval(mockTimer);
 const cur=Object.keys(MOCKS).find(k=>S.mock[k]&&S.mock[k].start&&!S.mock[k].done);
 if(cur&&pane.dataset.open===cur)return mockRun(pane,cur);
 pane.dataset.open='';
 pane.innerHTML=`<div><h2 style="margin:0;font-size:24px">Mock midterms</h2><p class="small">Built to this term's announced layout: 6 questions, 77 marks, 110 minutes, no aids. Question 1 is 17 multiple choice (34 marks); questions 2 to 6 are worth 6, 10, 8, 10 and 9. Multiple choice, values and steps are marked for you, code is run against hidden tests, and you tick a marking guide for the design-recipe parts.</p></div><div class="mocks">${Object.entries(MOCKS).map(([k,m])=>{const r=S.mock[k];const tot=mockTot(m);return `<button class="mockcard" data-k="${k}"><b>${esc(m.title)}</b><span class="small">${esc(m.blurb)}</span><span class="small">${m.qs.length} questions · ${tot} marks · 110 min</span>${r&&r.done?`<span class="score" style="font-size:22px">${r.score} / ${tot}</span><span class="small">Tap to review or retake</span>`:r&&r.start?'<span class="small">In progress, tap to resume</span>':'<span class="small">Not started</span>'}</button>`;}).join('')}</div><div class="qpanel"><span class="lab" style="color:var(--accent)">Also do the official sample</span><p class="small" style="margin:0">The F26 sample midterm is on the course site (Assessment → Solutions). Write it on paper, timed. The instructors said the real paper won't include the material of the sample's Question 1 (Big-O true/false and the check-within part), and goes two lectures further (L11 and L12). Staff will look over your answers in office hours.</p></div>`;
 $$('[data-k]',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.k,r=S.mock[k];if(r&&r.done){mockReview(pane,k);return;}if(!r||!r.start){S.mock[k]={start:Date.now(),ans:{},txt:{},rub:{}};save();}pane.dataset.open=k;mockRun(pane,k);});}
/* question parts: mc (option), val (typed value), step (first/second/final), code (editor), sa (text + rubric) */
function partUI(q,p,pi,r,review){
 const key=q.n+'.'+pi;const v=r.ans[key];const lbl=q.parts.length>1?`<span class="plab">${String.fromCharCode(97+pi)})</span> `:'';
 if(p.k==='mc')return `<div class="mpart">${lbl}<div class="stem">${p.q}</div>${p.defs?defsBlock(p):''}<div class="opts">${p.o.map((o,j)=>`<button class="opt ${review?(j===p.a?'right':j===v?'wrong':''):(v===j?'chosen':'')}" ${review?'disabled':''} data-p="${key}" data-j="${j}"><b>${L[j]}</b><span>${o}</span></button>`).join('')}</div>${review?`<div class="solbox">${p.s}</div>`:''}</div>`;
 if(p.k==='val'){const ans=valAnswer(p);const ok=review&&checkTyped(v||'',ans);return `<div class="mpart">${lbl}<span class="small">${p.pts} mark${p.pts>1?'s':''}</span><pre class="rk expr">${hl(p.expr)}</pre><input class="tin" data-p="${key}" ${review?'disabled':''} value="${esc(v||'')}" placeholder="Final value or ERROR">${review?`<p class="small">${ok?'<span class="ok">✓</span>':'<span class="miss">✗</span>'} Answer: <code>${ans.err?'ERROR':hl(BSL.fmt(ans.v))}</code></p>${p.s?`<div class="solbox">${p.s}</div>`:''}`:''}</div>`;}
 if(p.k==='step'){const tr=traceOf(p);const n=tr.steps.length-1+(tr.error?1:0);const want=stepTargets(tr);const vv=v||{};
  return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><pre class="rk expr">${hl(p.expr)}</pre>${['first','second','final'].map(w=>`<div class="ans-row"><span class="arrow">${w} ⇒</span><input class="tin" data-p="${key}" data-w="${w}" ${review?'disabled':''} value="${esc(vv[w]||'')}" placeholder="${w==='final'?'final value, or error':'step'}"></div>`).join('')}${review?`<p class="small">${['first','second','final'].map(w=>`${w}: ${stepOK(p,tr,w,vv[w])?'<span class="ok">✓</span>':'<span class="miss">✗</span>'}`).join(' · ')}</p>${traceHTML(tr)}`:''}</div>`;}
 if(p.k==='code'){const res=review?(r.res&&r.res[key]):null;return `<div class="mpart">${lbl}<div class="stem">${p.q}</div>${p.ex?`<pre class="rk">${hl(p.ex.trim())}</pre>`:''}${p.recipe?`<p class="small"><b>Include:</b> ${esc(p.recipe)}</p>`:''}<textarea class="code-ed" data-p="${key}" rows="10" spellcheck="false" ${review?'readonly':''}>${esc(v||p.starter||'')}</textarea>${review?`<p class="small">${res?(res.fatal?`<span class="miss">Error:</span> ${esc(res.fatal)}`:`Hidden tests: <b>${res.pass} / ${res.total}</b>${res.lint&&res.lint.length?` · <span class="miss">${res.lint.length} allowed-constructs issue${res.lint.length>1?'s':''}</span>`:''}`):''}</p><span class="lab">Model solution</span><pre class="rk">${hl(p.sol.trim())}</pre>`:''}</div>`;}
 if(p.k==='tests'){const res=review&&v?gradeTests(p,v):null;return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><div class="stem">${p.q}</div>${p.defs?defsBlock(p):''}<textarea class="code-ed" data-p="${key}" rows="7" spellcheck="false" ${review?'readonly':''}>${esc(v||'(check-expect ')}</textarea>${review?(res?testsReport(res,p,true):'<p class="small">No tests written.</p>')+`<span class="lab">A model test set</span><pre class="rk">${hl(p.sol.trim())}</pre>`:''}</div>`;}
 return `<div class="mpart">${lbl}<div class="stem">${p.q}</div><textarea data-p="${key}" rows="6" spellcheck="false" ${review?'readonly':''}>${esc(v||'')}</textarea>${review?`<span class="lab">Model answer</span><div class="solbox">${p.s}</div>`:''}</div>`;}
const stepTargets=tr=>({first:tr.steps[1],second:tr.steps[2],final:tr.error?null:tr.steps[tr.steps.length-1]});
function stepOK(p,tr,w,txt){txt=(txt||'').trim();if(!txt)return false;const t=stepTargets(tr);const target=t[w];
 if(w==='final'&&tr.error)return /^error/i.test(txt);
 if(!target)return /^error/i.test(txt)&&((w==='first'&&tr.steps.length===1)||(w==='second'&&tr.steps.length<=2));
 try{const f=BSL.read(txt);return f.length===1&&BSL.sameExpr(BSL.stepper(p.defs||'').fold(f[0]),target);}catch(e){return false;}}
function mockRun(pane,k){
 const m=MOCKS[k],r=S.mock[k];pane.dataset.open=k;
 pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mocks</button><span class="clock" id="mclock"></span><button class="btn primary" id="msubmit">Submit and mark</button></div>${m.intro}`+m.qs.map(q=>`<div class="mq"><div class="mq-h"><span>Problem ${q.n}${q.title?' · '+esc(q.title):''}</span><span>${mqPts(q)} marks</span></div>${q.q?`<div class="stem">${q.q}</div>`:''}${q.defs?defsBlock(q):''}${q.parts.map((p,i)=>partUI(q,p,i,r,false)).join('')}</div>`).join('')+`<div class="row-btns"><button class="btn primary" id="msubmit2">Submit and mark</button></div>`;
 const tick=()=>{const left=110*60000-(Date.now()-r.start);const c=$('#mclock');if(!c)return;if(left<=0){c.textContent='Time is up';c.classList.add('low');return;}const mm=Math.floor(left/60000),ss=Math.floor(left/1000)%60;c.textContent=`${mm}:${String(ss).padStart(2,'0')} left`;c.classList.toggle('low',left<10*60000);};tick();mockTimer=setInterval(tick,1000);
 $$('.opt[data-p]',pane).forEach(b=>b.onclick=()=>{const key=b.dataset.p,j=+b.dataset.j;r.ans[key]=j;$$(`.opt[data-p="${key}"]`,pane).forEach(o=>o.classList.toggle('chosen',+o.dataset.j===j));save();});
 $$('input.tin[data-p],textarea[data-p]',pane).forEach(t=>{if(t.classList.contains('code-ed'))edKeys(t);t.oninput=()=>{const key=t.dataset.p;if(t.dataset.w){r.ans[key]=r.ans[key]||{};r.ans[key][t.dataset.w]=t.value;}else r.ans[key]=t.value;clearTimeout(t._t);t._t=setTimeout(save,600);};});
 $('#mexit').onclick=()=>{pane.dataset.open='';renderMock();};
 const sub=()=>{clearInterval(mockTimer);r.done=Date.now();markMock(k);save();mockReview(pane,k);};
 $('#msubmit').onclick=e=>confirm2(e.currentTarget,sub,'Tap again to submit');$('#msubmit2').onclick=e=>confirm2(e.currentTarget,sub,'Tap again to submit');paint(pane);}
function markMock(k){const m=MOCKS[k],r=S.mock[k];r.res={};r.auto={};
 m.qs.forEach(q=>q.parts.forEach((p,pi)=>{const key=q.n+'.'+pi;const v=r.ans[key];
  if(p.k==='mc')r.auto[key]=v===p.a?p.pts:0;
  else if(p.k==='val')r.auto[key]=checkTyped(v||'',valAnswer(p))?p.pts:0;
  else if(p.k==='step'){const tr=traceOf(p);const vv=v||{};const w=['first','second','final'].filter(x=>stepOK(p,tr,x,vv[x])).length;r.auto[key]=Math.round(p.pts*w/3*2)/2;}
  else if(p.k==='tests'){const res=v?gradeTests(p,v):null;r.auto[key]=res&&!res.fatal?Math.round(p.pts*res.frac*2)/2:0;}
  else if(p.k==='code'){const src=v||'';const ln=lint(src,p,(q.defs||'')+'\n'+(p.defs||''));const h=ln.fatal?{fatal:ln.fatal,pass:0,total:1}:runHidden((q.defs||'')+'\n'+src,p);h.lint=ln.notes||[];r.res[key]=h;const corr=p.pts-(p.r?p.r.reduce((s,x)=>s+x[1],0):0);r.auto[key]=h.fatal||!h.total?0:Math.round(corr*h.pass/h.total*2)/2;}}));
 r.score=mockScore(k);}
const mockScore=k=>{const m=MOCKS[k],r=S.mock[k];let s=0;m.qs.forEach(q=>q.parts.forEach((p,pi)=>{const key=q.n+'.'+pi;s+=(r.auto&&r.auto[key])||0;(p.r||[]).forEach((x,i)=>{if((r.rub[key]||[])[i])s+=x[1];});}));return Math.round(s*2)/2;};
function mockReview(pane,k){
 clearInterval(mockTimer);const m=MOCKS[k],r=S.mock[k],tot=mockTot(m);pane.dataset.open='';if(!r.auto)markMock(k);
 pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mocks</button><span class="score" id="mscore">${r.score} / ${tot}</span><button class="btn" id="mretake">Retake</button></div><p class="note">Marked for you: multiple choice, values, the first/second/final steps, and code correctness (share of hidden tests passed). For the rest, tick the marking guide under each part. Be strict: only tick what you actually wrote.</p>`+m.qs.map(q=>`<div class="mq"><div class="mq-h"><span>Problem ${q.n}${q.title?' · '+esc(q.title):''}</span><span>${q.parts.reduce((s,p,pi)=>s+((r.auto[q.n+'.'+pi])||0)+(p.r||[]).reduce((t,x,i)=>t+((r.rub[q.n+'.'+pi]||[])[i]?x[1]:0),0),0)} / ${mqPts(q)}</span></div>${q.q?`<div class="stem">${q.q}</div>`:''}${q.defs?defsBlock(q):''}${q.parts.map((p,pi)=>partUI(q,p,pi,r,true)+(p.r?`<ul class="rubric">${p.r.map((x,i)=>`<li><input type="checkbox" data-p="${q.n}.${pi}" data-i="${i}" ${(r.rub[q.n+'.'+pi]||[])[i]?'checked':''}><label>${esc(x[0])} <span class="pts">${x[1]}</span></label></li>`).join('')}</ul>`:'')).join('')}</div>`).join('')+`<div class="row-btns"><button class="btn" id="mexit2">← Back to mocks</button></div>`;
 $$('.rubric input',pane).forEach(c=>c.onchange=()=>{const key=c.dataset.p;r.rub[key]=r.rub[key]||[];r.rub[key][+c.dataset.i]=c.checked;r.score=mockScore(k);$('#mscore').textContent=`${r.score} / ${tot}`;save();});
 $('#mexit').onclick=$('#mexit2').onclick=()=>renderMock();
 $('#mretake').onclick=e=>confirm2(e.currentTarget,()=>{S.mock[k]={start:Date.now(),ans:{},txt:{},rub:{}};save();mockRun(pane,k);},'Tap again: clears answers');
 paint(pane);scrollTo({top:0});}

/* ================= CARDS ================= */
const CP={f:'all',i:0,flip:false};
const BOXDAYS=[0,0.0007,0.4,1.5,4];
function renderCards(){
 const pane=$('#pane-cards');const now=Date.now();
 const pool=CARDS.filter(c=>CP.f==='all'||c.t===CP.f);
 const due=pool.filter(c=>{const s=S.cards[c.id];return !s||s.due<=now;});
 const learned=pool.filter(c=>(S.cards[c.id]||{}).b>=3).length;
 const deck=due.length?due:pool;if(CP.i>=deck.length)CP.i=0;const c=deck[CP.i];
 pane.innerHTML=`<div class="bar"><div><h2 style="margin:0;font-size:24px">Flashcards</h2><p class="small">${CARDS.length} cards: rules, built-ins and what they produce, error cases, contract types and templates.</p></div><span class="progress">${due.length} due · ${learned}/${pool.length} solid</span></div><div class="chips"><button class="chip" data-f="all" aria-pressed="${CP.f==='all'}">All<span class="n">${CARDS.length}</span></button>${CORE.map(u=>{const n=CARDS.filter(c=>c.t===u.id).length;return n?`<button class="chip" data-f="${u.id}" aria-pressed="${CP.f===u.id}">L${u.lec}. ${esc(u.short)}<span class="n">${n}</span></button>`:'';}).join('')}</div>
 ${c?`<div class="card" id="card" tabindex="0" role="button" aria-label="Flip card"><div class="meta"><span class="tag">L${UNIT(c.t).lec}</span><span class="side">${CP.flip?'Answer':'Prompt'}</span><span class="num">${CP.i+1}/${deck.length}${due.length?'':' · all caught up, reviewing'}</span></div><div class="q">${c.f}</div>${CP.flip?`<div class="a">${c.b}</div>`:'<p class="hint">Say it or write it, then tap to check.</p>'}</div><div class="grade"><button class="btn" id="cprev">←</button><button class="btn again" id="cagain" ${CP.flip?'':'disabled'}>Again</button><button class="btn got" id="cgot" ${CP.flip?'':'disabled'}>Got it</button><button class="btn" id="cnext">→</button></div><p class="keys"><kbd>Space</kbd> flip · <kbd>1</kbd> again · <kbd>2</kbd> got it · <kbd>←</kbd><kbd>→</kbd> move</p>`:'<p class="empty">No cards.</p>'}`;
 $$('[data-f]',pane).forEach(b=>b.onclick=()=>{CP.f=b.dataset.f;CP.i=0;CP.flip=false;renderCards();});
 if(!c)return;
 const flip=()=>{CP.flip=!CP.flip;renderCards();};
 const grade=ok=>{const s=S.cards[c.id]||{b:0,due:0};s.b=ok?Math.min(4,s.b+1):1;s.due=Date.now()+BOXDAYS[s.b]*864e5;S.cards[c.id]=s;save();CP.flip=false;if(!due.length)CP.i++;renderCards();};
 $('#card').onclick=flip;$('#cagain').onclick=e=>{e.stopPropagation();grade(false);};$('#cgot').onclick=e=>{e.stopPropagation();grade(true);};
 $('#cprev').onclick=()=>{CP.i=(CP.i-1+deck.length)%deck.length;CP.flip=false;renderCards();};$('#cnext').onclick=()=>{CP.i=(CP.i+1)%deck.length;CP.flip=false;renderCards();};
 paint(pane);}
document.addEventListener('keydown',e=>{if(tab!=='cards'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key;if(k===' '){e.preventDefault();$('#card')&&$('#card').click();}else if(k==='1'&&CP.flip)$('#cagain').click();else if(k==='2'&&CP.flip)$('#cgot').click();else if(k==='ArrowRight')$('#cnext')&&$('#cnext').click();else if(k==='ArrowLeft')$('#cprev')&&$('#cprev').click();});

/* ================= NOTES ================= */
function renderNotes(){
 const pane=$('#pane-notes');
 pane.innerHTML=`<nav class="toc"><p class="toc-h">Notes</p><button class="btn" id="nprint" style="margin:0 0 10px">Print or save as PDF</button><ol>${NOTES.map((s,i)=>`<li><button class="toc-i" data-s="${s[0]}"><span class="toc-n">${i+1}</span><span>${s[1]}</span></button></li>`).join('')}</ol></nav><div class="notes-main"><div class="ntnav">${NOTES.map(s=>`<button class="btn" data-s="${s[0]}">${s[1]}</button>`).join('')}</div><article class="notes">${NOTES.map(s=>`<section class="ns" id="ns-${s[0]}"><div class="sl">${s[2]}</div></section>`).join('')}</article></div>`;
 $('#nprint').onclick=()=>{document.documentElement.classList.add('print-notes');setTimeout(()=>{print();setTimeout(()=>document.documentElement.classList.remove('print-notes'),500);},50);};
 $$('[data-s]',pane).forEach(b=>b.onclick=()=>{setHash('notes/'+b.dataset.s);$('#ns-'+b.dataset.s).scrollIntoView({behavior:'smooth'});});
 wireLesson(pane);}

/* ================= PROGRESS ================= */
function unitMastery(u){
 const parts=[];parts.push(S.ls[u.id]?1:0);
 const w=(u.worked||[]);parts.push(w.length?w.filter((x,i)=>S.wk[u.id+':'+i]).length/w.length:1);
 const ch=u.checks||[];parts.push(ch.length?ch.filter((c,i)=>S.ck[u.id]&&S.ck[u.id][i]===1).length/ch.length:1);
 parts.push(unitPerf(u)||(unitBank(u.id).length?0:parts[0]));
 return Math.round((parts[0]*0.15+parts[1]*0.15+parts[2]*0.2+parts[3]*0.5)*100);}
function unitPerf(u){const items=unitBank(u.id);const sc=items.reduce((s,b)=>s+(S.pr[b.id]==='got'?1:S.pr[b.id]==='shaky'?0.5:0),0);return items.length?Math.min(1,sc/Math.min(8,items.length)):0;}
function readiness(){
 const core=CORE.filter(u=>u.id!=='u0');
 const um=CORE.map(unitMastery);
 const perf=core.map(unitPerf).reduce((s,x)=>s+x,0)/core.length;
 const learn=core.map(u=>((S.ls[u.id]?1:0)+((u.checks||[]).length?u.checks.filter((c,i)=>S.ck[u.id]&&S.ck[u.id][i]===1).length/u.checks.length:1))/2).reduce((s,x)=>s+x,0)/core.length;
 const kinds=['mc','val','step','code','tests'].map(k=>{const a=BANK.filter(b=>b.k===k);return Math.min(1,a.filter(b=>S.pr[b.id]==='got').length/Math.min(12,a.length||1));});const skills=kinds.reduce((s,x)=>s+x,0)/kinds.length;
 const ms=Object.entries(S.mock).filter(([k,r])=>r.done&&MOCKS[k]).map(([k,r])=>r.score/mockTot(MOCKS[k]));const mock=ms.length?Math.max(...ms):0;
 let pct=Math.round(100*(perf*0.35+learn*0.15+skills*0.2+mock*0.3));if(!ms.length)pct=Math.min(pct,70);
 return {pct,um,mock,perf,learn,skills,mocks:ms.length,kinds};}
function renderProgress(){
 const pane=$('#pane-progress');const R0=readiness();
 const got=BANK.filter(b=>S.pr[b.id]==='got').length,due=dueList().length;
 const weak=CORE.map((u,i)=>[u,R0.um[i]]).filter(x=>x[0].id!=='u0'&&x[1]<70&&!S.done[x[0].id]).sort((a,b)=>(a[0].p==='must'?0:1)-(b[0].p==='must'?0:1)||a[1]-b[1]).slice(0,3);
 const todo=[];
 if(due)todo.push([`Clear today's review (${due})`,'Questions you got wrong earlier, back for another try.',()=>goPractice('review')]);
 weak.forEach(([u,m])=>todo.push([`L${u.lec}: ${u.short} (${m}%)`,u.p==='must'?'Heavily tested.':'Quick marks.',()=>goLearn(u.id,0)]));
 const sk=[['mc','Multiple-choice sprint','34 of the 77 marks.','sprint'],['step','Stepping trainer','A full question on the sample.','step'],['code','Write the function','Most of the written marks.','code'],['tests','Write the tests','Asked for on the sample and graded on every assignment.','tests']];
 sk.forEach(([k,n,d,m],i)=>{if(R0.kinds[['mc','val','step','code','tests'].indexOf(k)]<0.5)todo.push([n,d,()=>m==='sprint'?goPractice('sprint'):openBank({k})]);});
 if(!Object.values(S.mock).some(r=>r.done)&&R0.pct>=30)todo.push(['Write Mock A, timed','110 minutes, no notes. Then redo every part you lost marks on.',()=>showTab('mock')]);
 const tally={};Object.entries(S.err).forEach(([id,a])=>{if(BYID[id])a.forEach(k=>tally[k]=(tally[k]||0)+1);});
 const fixes=ERR.filter(e=>tally[e[0]]).sort((a,b)=>tally[b[0]]-tally[a[0]]);
 const sp=S.sprint.slice(-5);
 pane.innerHTML=`<div class="pg-hero"><div class="pg-ready"><span class="pg-l">Midterm readiness</span><span class="pg-big">${R0.pct}%</span><div class="meter"><i style="width:${R0.pct}%"></i></div><p class="small">From results, not time spent: practice questions by lecture ${Math.round(R0.perf*100)}% (35%), best timed mock ${R0.mocks?Math.round(R0.mock*100)+'%':'not yet'} (30%), skills across MC, values, stepping, code and tests ${Math.round(R0.skills*100)}% (20%), lessons and checks ${Math.round(R0.learn*100)}% (15%).${!R0.mocks?' Stays at 70% or below until you finish a timed mock.':''}</p><p class="small" id="syncNote">${esc(syncNote)}</p></div><div class="pg-kpis"><div class="tile"><span class="tile-v">${Object.keys(S.done).filter(k=>UNIT(k)).length}/${CORE.length}</span><span class="tile-s">lectures done</span></div><div class="tile"><span class="tile-v">${got}</span><span class="tile-s">questions right</span></div><div class="tile"><span class="tile-v">${due}</span><span class="tile-s">due for review</span></div><div class="tile"><span class="tile-v">${sp.length?sp.map(x=>x.s).join(', '):'–'}</span><span class="tile-s">recent MC sprints (/17)</span></div></div></div>
 ${todo.length?`<p class="pg-h">Do these next</p><div class="mrows">${todo.map((t,i)=>`<button class="mrow" data-todo="${i}"><span class="mrow-h"><b>${esc(t[0])}</b><span class="mpct">→</span></span><span class="msub">${esc(t[1])}</span></button>`).join('')}</div>`:''}
 ${fixes.length?`<p class="pg-h">Your fix list</p><p class="small">From the “what went wrong” tags on questions you missed.</p><div class="mrows">${fixes.map((e,i)=>`<button class="mrow" data-fix="${i}"><span class="mrow-h"><b>${esc(e[1])}</b><span class="mpct">${tally[e[0]]}×</span></span><span class="msub">${esc(e[2])} →</span></button>`).join('')}</div>`:''}
 <p class="pg-h">Every lecture</p><div class="mrows">${CORE.map((u,i)=>`<button class="mrow" data-u="${u.id}"><span class="mrow-h"><b>${u.id==='u0'?'':'L'+u.lec+'. '}${esc(u.short)}</b>${S.done[u.id]?'<span class="st got">done</span>':''}<span class="mpct">${R0.um[i]}%</span></span><span class="meter2"><i style="width:${R0.um[i]}%"></i></span><span class="msub">${unitBank(u.id).length} questions · ${u.p==='must'?'heavily tested':u.p==='light'?'lighter coverage':'quick marks'}</span></button>`).join('')}</div>
 <div class="row-btns"><button class="btn again" id="preset">Reset all progress</button></div>`;
 $$('[data-u]',pane).forEach(b=>b.onclick=()=>goLearn(b.dataset.u,0));
 $$('[data-todo]',pane).forEach(b=>b.onclick=()=>todo[+b.dataset.todo][2]());
 $$('[data-fix]',pane).forEach(b=>b.onclick=()=>{const f=fixes[+b.dataset.fix][3];f();});
 $('#preset').onclick=e=>confirm2(e.currentTarget,()=>{const th=S.theme;S=fresh();S.theme=th;save();renderProgress();},'Tap again to erase everything');}

/* ---------- start ---------- */
applyTheme();updateTopBar();
(()=>{const [t,sub]=(location.hash||'').slice(1).split('/');
 if(t==='practice'&&sub&&['review','mixed','bank','sprint'].includes(sub)){PM.mode=sub;}
 if(t==='learn'&&sub&&UNIT(sub)){LP.u=sub;LP.step=0;}
 if(t==='notes'&&sub){goNotes(sub);return;}
 showTab(TABS.includes(t)?t:'learn');})();
