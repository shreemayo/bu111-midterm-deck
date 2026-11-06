/* ================= CS135 deck engine ================= */
/* The exam this deck was written for. Change these lines for a later term; nothing else in the code has a date in it. */
const EXAM={term:'Fall 2026',when:'Mon Nov 9, 2026',time:'7:00 to 8:50 pm',start:Date.UTC(2026,10,10,0,0,0),coverage:'L01 to L12',marks:77,minutes:110};
const META_EXAM=EXAM.start;
const examAhead=()=>EXAM.start>Date.now();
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
const fresh=()=>({done:{},ls:{},ck:{},pr:{},draft:{},code:{},rub:{},cards:{},wk:{},mock:{},rev:{},err:{},sprint:[],know:{},lpos:null,theme:'auto',sbx:'',plan:{},pre:{},exam:false});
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
const eb=$('.eyebrow');if(eb&&eb.firstChild&&eb.firstChild.nodeType===3)eb.firstChild.textContent=examAhead()?`CS 135 · Midterm ${EXAM.when.replace(/, \d{4}$/,'')} · ${EXAM.time.split(' to ')[0]}`:`CS 135 · Written for the ${EXAM.term} midterm`;
countdown();setInterval(countdown,60000);
const updateTopBar=()=>{const r=$('#rprog');if(r)r.style.width=readiness().pct+'%';};

/* ---------- review queue ---------- */
function sched(id,g){
 const now=Date.now(),cap=t=>examAhead()&&EXAM.start-12*36e5>now+36e5?Math.max(now+36e5,Math.min(t,EXAM.start-12*36e5)):t;const r=S.rev[id];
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
const TABS=['home','learn','practice','mock','cards','notes','lab'];
let tab='home',rendered={};
const setHash=h=>{try{history.replaceState(null,'','#'+h);}catch(e){}};
const showTab=(t,sub)=>{tab=t;document.documentElement.dataset.tab=t;$$('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t?'true':'false'));TABS.forEach(p=>{const el=$('#pane-'+p);if(el)el.hidden=p!==t;});
 if(t==='home')renderHome();if(t==='learn')renderLearn();if(t==='practice')renderPractice();if(t==='lab')renderLab();if(t==='mock')renderMock();if(t==='cards')renderCards();if(t==='notes'&&!rendered.notes){renderNotes();rendered.notes=1;}
 setHash(t+(t==='practice'&&PM.mode?'/'+PM.mode:t==='learn'?'/'+LP.u:sub?'/'+sub:''));scrollTo({top:0});};
$$('.tab').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='practice'&&tab==='practice')PM.mode=null;showTab(b.dataset.tab);});
const goLearn=(u,step=0)=>{LP.u=u;LP.step=step;S.lpos={u,step};save();showTab('learn');};
const goPractice=m=>{PM.mode=m;PM.sel=null;if(m==='mixed')PM.mix=null;if(m==='sprint')PM.sp=null;showTab('practice');};
const goNotes=id=>{showTab('notes',id);setTimeout(()=>{const s=$('#ns-'+id);if(s)s.scrollIntoView({behavior:'smooth'});},60);};

/* ================= LEARN ================= */
const STEPS=[['Lesson','Read it'],['Worked examples','Step through'],['Quick check','A few questions'],['Practice','Exam-style questions'],['Checklist','What you can do']];
const LP={u:(S.lpos&&S.lpos.u&&UNITS.some(x=>x.id===S.lpos.u))?S.lpos.u:'u0',step:(S.lpos&&S.lpos.step)||0};
const unitStatus=u=>S.done[u.id]?'done':(S.ls[u.id]||S.ck[u.id])?'part':'';
const unitBank=uid=>BANK.filter(b=>b.t===uid);
const avail=u=>[0,1,2,3,4].filter(i=>i===0||(i===1&&(u.worked||[]).length)||(i===2&&(u.checks||[]).length)||(i===3&&unitBank(u.id).length)||(i===4&&(u.know||[]).length));
function renderLearn(){
 const pane=$('#pane-learn');const u=UNIT(LP.u)||UNITS[0];const av=avail(u);if(!av.includes(LP.step))LP.step=0;
 const toc=`<nav class="toc" aria-label="Lessons"><p class="toc-h">Lessons</p><ol>${UNITS.map(x=>`<li><button class="toc-i ${x.id===u.id?'on':''} ${unitStatus(x)}" data-u="${x.id}"><span class="toc-n">${S.done[x.id]?'✓':x.n}</span><span>${esc(x.short)}</span></button></li>`).join('')}</ol><p class="toc-p">${Object.keys(S.done).filter(k=>UNIT(k)&&!UNIT(k).bonus&&k!=='u0').length} of ${CORE.length-1} lectures done</p></nav>`;
 const ui=UNITS.indexOf(u);
 const nav=`<div class="lsel"><button class="btn" data-uj="-1" ${ui===0?'disabled':''} aria-label="Previous lesson">‹</button><label class="lsel-l"><span class="vh">Lesson</span><select id="lselect">${UNITS.map(x=>`<option value="${x.id}" ${x.id===u.id?'selected':''}>${S.done[x.id]?'✓ ':''}${x.id==='u0'?'':'L'+esc(x.lec)+'. '}${esc(x.short)}</option>`).join('')}</select></label><button class="btn" data-uj="1" ${ui===UNITS.length-1?'disabled':''} aria-label="Next lesson">›</button><span class="lsel-p">${Object.keys(S.done).filter(k=>UNIT(k)&&!UNIT(k).bonus&&k!=='u0').length} of ${CORE.length-1} done</span></div>`;
 const pri=u.p==='must'?'<span class="pri must">Heavily tested</span>':u.p==='well'?'<span class="pri well">Easy marks</span>':u.p==='light'?'<span class="pri out">Less weight</span>':'';
 const nb=unitBank(u.id).length;
 const okStep=i=>i===0?S.ls[u.id]>=1:i===1?((u.worked||[]).length&&(u.worked||[]).every((w,j)=>S.wk[u.id+':'+j])):i===2?((u.checks||[]).length&&u.checks.every((c,j)=>S.ck[u.id]&&S.ck[u.id][j]===1)):i===3?(nb&&unitBank(u.id).filter(b=>S.pr[b.id]==='got').length>=Math.min(5,nb)):i===4?((u.know||[]).length&&u.know.every((k,j)=>S.know[u.id+':'+j])):false;
 const steps=av.map((i,k)=>{const sub=i===1?`${(u.worked||[]).length} examples`:i===2?`${u.checks.length} questions`:i===3?`${nb} questions`:i===4?`${(u.know||[]).filter((k,j)=>S.know[u.id+':'+j]).length} of ${u.know.length} ticked`:STEPS[i][1];
  return `<button class="lstep ${okStep(i)?'ok':''}" role="tab" aria-selected="${LP.step===i}" data-step="${i}"><b>${k+1}. ${STEPS[i][0]}</b><span>${sub}</span></button>`;}).join('');
  pane.innerHTML=`${toc}<div class="notes-main">${nav}${!S.ls.u0&&u.id!=='u0'?`<p class="note">First time here? <button class="linkbtn" data-u0>Read About the exam</button> before you start. It takes 8 minutes and tells you what's on the paper and how it's marked.</p>`:''}<div class="lhead"><p class="ns-eye"><span>${u.id==='u0'?'Before you start':'Lecture '+esc(u.lec)}</span><span>·</span><span>${esc(u.time)}</span>${pri}</p><h2>${esc(u.title)}</h2>${u.k?`<div class="kws"><span class="kws-l">Key ideas</span>${u.k.map(k=>`<span class="kwc">${esc(k)}</span>`).join('')}</div>`:''}${av.length>1?`<div class="lsteps" role="tablist">${steps}</div>`:''}</div><div class="lstage" id="lstage"></div><div class="bar lnav"><button class="btn" id="lprev">← Back</button><button class="btn done-btn" id="ldone" aria-pressed="${!!S.done[u.id]}">${S.done[u.id]?'✓ Done':'Mark done'}</button><button class="btn primary" id="lnext">Next →</button></div></div>`;
 const b0=$('[data-u0]',pane);if(b0)b0.onclick=()=>goLearn('u0');
 const jump=id=>{LP.u=id;LP.step=0;S.lpos={u:id,step:0};save();setHash('learn/'+id);renderLearn();scrollTo({top:0});};
 $('#lselect').onchange=e=>jump(e.target.value);
 $$('[data-uj]',pane).forEach(b=>b.onclick=()=>{const j=UNITS[ui+(+b.dataset.uj)];if(j)jump(j.id);});
 $$('[data-u]',pane).forEach(b=>b.onclick=()=>{LP.u=b.dataset.u;LP.step=0;S.lpos={u:LP.u,step:0};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});});
 $$('[data-step]',pane).forEach(b=>b.onclick=()=>{LP.step=+b.dataset.step;S.lpos={u:LP.u,step:LP.step};save();renderLearn();});
 $('#ldone').onclick=()=>{if(S.done[u.id])delete S.done[u.id];else S.done[u.id]=1;save();renderLearn();};
 const idx=UNITS.indexOf(u),k=av.indexOf(LP.step);
 $('#lprev').disabled=idx===0&&k===0;
 $('#lprev').onclick=()=>{if(k>0)LP.step=av[k-1];else if(idx>0){const p=UNITS[idx-1],pa=avail(p);LP.u=p.id;LP.step=pa[pa.length-1];}S.lpos={u:LP.u,step:LP.step};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});};
 $('#lnext').onclick=()=>{if(LP.step===0)S.ls[u.id]=1;if(k<av.length-1)LP.step=av[k+1];else{if(!S.done[u.id]&&!u.bonus)S.done[u.id]=1;if(idx<UNITS.length-1){LP.u=UNITS[idx+1].id;LP.step=0;}}S.lpos={u:LP.u,step:LP.step};save();setHash('learn/'+LP.u);renderLearn();scrollTo({top:0});};
 if(idx===UNITS.length-1&&k===av.length-1)$('#lnext').disabled=true;
 $('#lnext').textContent=k<av.length-1?`Next: ${STEPS[av[k+1]][0]} →`:idx<UNITS.length-1?'Next lesson →':'Next →';
 $('#lprev').textContent=k>0?`← ${STEPS[av[k-1]][0]}`:'← Previous lesson';
 const st=$('#lstage');
 if(LP.step===0){st.innerHTML=`${u.id==='u0'&&!examAhead()?`<p class="note">This page describes the ${esc(EXAM.term)} midterm. If you're taking CS 135 in a later term, the format, dates and allowed constructs may have changed, so check the course website and Piazza. The lessons, rules and practice still match the course as it ran in ${esc(EXAM.term)}.</p>`:''}<article class="notes"><section class="ns"><div class="sl">${u.lesson}</div></section></article>`;wireLesson(st);if(!S.ls[u.id]){S.ls[u.id]=1;save();}}
 else if(LP.step===1){st.innerHTML=(u.worked||[]).map((w,i)=>`<div class="qpanel" id="wk${i}"></div>`).join('');(u.worked||[]).forEach((w,i)=>player($('#wk'+i),w,u.id+':'+i));}
 else if(LP.step===2){st.innerHTML=u.checks.map((c,i)=>`<div class="qpanel" id="ck${i}"></div>`).join('');u.checks.forEach((c,i)=>checkQ($('#ck'+i),c,u.id,i));}
 else if(LP.step===4){knowList(st,u);}
 else{const items=unitBank(u.id);st.innerHTML=`<p class="small">All the practice questions for this lecture. Try each one before you open the answer.</p><div class="practice"><div class="plist" id="lplist"></div><div id="lpanel"></div></div>`;listAndPanel($('#lplist'),$('#lpanel'),items);}
 paint(pane);
}
/* 'you should know' checklist: tick only what you can do on paper without notes */
function knowList(st,u){st.innerHTML=`<div class="qpanel"><span class="lab">Can you do each of these on paper, without notes?</span><p class="small">Tick an item only if you could do it on the exam right now. Anything left unticked is what to practise next.</p><ul class="rubric know">${u.know.map((k,j)=>`<li><input type="checkbox" id="kn${u.id}${j}" ${S.know[u.id+':'+j]?'checked':''}><label for="kn${u.id}${j}">${k}</label></li>`).join('')}</ul><p class="small" id="knsum"></p><div class="row-btns"><button class="btn" data-kp>Practice this lecture</button></div></div>`;
 const upd=()=>{const n=u.know.filter((k,j)=>S.know[u.id+':'+j]).length;$('#knsum').textContent=n===u.know.length?'All ticked. Today\'s review will keep them fresh.':`${n} of ${u.know.length} ticked.`;};
 $$('.know input',st).forEach((c,j)=>c.onchange=()=>{if(c.checked)S.know[u.id+':'+j]=1;else delete S.know[u.id+':'+j];save();upd();});upd();
 $('[data-kp]',st).onclick=()=>openBank({u:u.id});paint(st);}
/* lessons can contain <div class="tryit" data-defs data-expr> blocks that turn into live steppers, and links to other parts */
function wireLesson(root){
 $$('.tryit',root).forEach(el=>{const defs=el.dataset.defs||'',expr=el.dataset.expr||'';miniStepper(el,defs,expr);});
 $$('[data-go]',root).forEach(a=>a.onclick=e=>{e.preventDefault();const g=a.dataset.go.split(':');if(g[0]==='practice')goPractice(g[1]);else if(g[0]==='notes')goNotes(g[1]);else if(g[0]==='lab')showTab('lab');else if(g[0]==='learn')goLearn(g[1]);else if(g[0]==='mock')showTab('mock');else if(g[0]==='home')showTab('home');});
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
 const u=UNIT(b.t);const st=S.pr[b.id];const blind=!!o.blind;const ex=!!S.exam;
 const head=`<div class="meta">${blind?'<span class="tag">Topic hidden</span>':`<span class="tag">${esc(b.src&&b.src!=='Deck original'?b.src:'Original question')}</span>`}<span class="tag gold">${kindLabel[b.k]}${b.pts?` · ${b.pts} mark${b.pts>1?'s':''}`:''}</span><span class="num">${o.pos?esc(o.pos):blind?'':`L${esc(u.lec)} · ${esc(u.short)}`}</span></div>`;
 const fin=g=>{setPr(b,g);onGrade&&onGrade(g);};
 const nextBtn=()=>next?`<button class="btn primary" data-next>Next question →</button>`:'';
 const wireNext=box=>{const n=$('[data-next]',box);if(n)n.onclick=()=>next();reportUI(box,b);};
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
  const check=()=>{if(done)return;const r=checkTyped(inp.value,ans);if(r===null){fb.textContent='Type an answer first.';return;}tries++;if(r){fb.innerHTML='<span class="ok">Right.</span>';reveal(tries===1?'got':'shaky');}else{const maxT=ex?1:2;fb.innerHTML=tries<maxT?'<span class="miss">Not quite.</span> Check list notation, quotes on symbols, and whether something errors. One more try.':'<span class="miss">Not quite.</span>';if(tries>=maxT)reveal('miss');}};
  $('[data-chk]',el).onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check();};$('[data-show]',el).onclick=()=>{if(!done)reveal('miss');};
  paint(el);return;}
 if(b.k==='step'){stepQ(el,b,head,fin,nextBtn,wireNext,errUI,ex);return;}
 if(b.k==='code'){codeQ(el,b,head,fin,nextBtn,wireNext,errUI,o,ex);return;}
 if(b.k==='tests'){testsQ(el,b,head,fin,nextBtn,wireNext,errUI,ex);return;}
 /* written answer with rubric */
 el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${b.defs?defsBlock(b):''}<p class="small">Write your answer on paper or in the box below before you open the model answer.</p><details class="draft" ${S.draft[b.id]?'open':''}><summary>Answer box (saved as you type)</summary><textarea spellcheck="false" placeholder="Type your answer">${esc(S.draft[b.id]||'')}</textarea></details><div class="row-btns">${b.h&&b.h.length?'<button class="btn" data-hint>Hint</button>':''}<button class="btn primary" data-sol>Show model answer</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="ladder"></div><div class="reveal" hidden></div></div>`;
 let peek=0;const rv=$('.reveal',el);
 const ta=$('textarea',el);ta.oninput=()=>{S.draft[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 const hb=$('[data-hint]',el);if(hb)hb.onclick=()=>{$('.ladder',el).insertAdjacentHTML('beforeend',`<p class="note"><span class="lab">Hint ${peek+1}</span><br>${b.h[peek]}</p>`);peek++;if(peek>=b.h.length)hb.remove();paint(el);};
 $('[data-sol]',el).onclick=e=>{e.currentTarget.remove();rv.hidden=false;const tot=b.r?b.r.reduce((s,r)=>s+r[1],0):0;
  const rubric=b.r?`<span class="lab">Mark yourself</span><p class="small">Tick a point only if your answer says it in writing. If you'd have to explain what you meant, leave it unticked.</p><ul class="rubric">${b.r.map((r,i)=>`<li><input type="checkbox" id="r${b.id}${i}" ${(S.rub[b.id]||[])[i]?'checked':''}><label for="r${b.id}${i}">${esc(r[0])} <span class="pts">${r[1]}</span></label></li>`).join('')}</ul><p class="small" id="rs${b.id}"></p><div class="row-btns"><button class="btn primary" data-rdone>Save my mark</button></div>`:`<span class="lab">How did it go?</span>${peek?'<p class="small">You opened a hint, so “Almost” is the honest choice.</p>':''}<div class="row-btns"><button class="btn again" data-g="miss">Missed</button><button class="btn" data-g="shaky">Almost</button><button class="btn got" data-g="got">Got it</button></div>`;
  rv.innerHTML=`<span class="lab">Model answer</span><div class="solbox">${b.s}</div>${rubric}<p class="small gnote"></p><div class="perr"></div><div class="row-btns"><button class="btn" data-ai>Mark with AI</button>${nextBtn()}</div><div class="aibox"></div>`;
  if(b.r){const arr0=()=>b.r.map((r,i)=>$('#r'+b.id+i).checked);const upd=()=>{const arr=arr0();S.rub[b.id]=arr;const sc=b.r.reduce((s,r,i)=>s+(arr[i]?r[1]:0),0);$('#rs'+b.id).textContent=`${sc} out of ${tot}`;save();};$$('.rubric input',rv).forEach(x=>x.onchange=upd);upd();
   $('[data-rdone]',rv).onclick=()=>{const arr=arr0();const sc=b.r.reduce((s,r,i)=>s+(arr[i]?r[1]:0),0);let g=sc>=tot?'got':sc>=tot*0.6?'shaky':'miss';if(g==='got'&&peek)g='shaky';fin(g);$('.gnote',rv).innerHTML=`Saved as <span class="st ${g}">${stLabel[g]}</span>${g==='got'?'.':'. It will come back in Today\'s review.'}${peek&&sc>=tot?' (You used a hint, so it counts as Almost.)':''}`;errUI(rv);};}
  $$('[data-g]',rv).forEach(x=>x.onclick=()=>{let g=x.dataset.g;if(g==='got'&&peek)g='shaky';fin(g);$$('[data-g]',rv).forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.g===g)));errUI(rv);});
  aiButton($('[data-ai]',rv),b);
  $('[data-ai]',rv).onclick=async()=>{const box=$('.aibox',rv);if(box.innerHTML){box.innerHTML='';return;}if(b.r&&await aiCheck())aiMarkRubric(box,b,S.draft[b.id]||'',tickFrom(rv,b));else aiPanel(box,aiPrompt(b,S.draft[b.id]||''));};
  wireNext(rv);paint(rv);};
 paint(el);}

/* ---------- stepping trainer ---------- */
function stepQ(el,b,head,fin,nextBtn,wireNext,errUI,ex){
 const tr=traceOf(b);const steps=tr.steps,total=steps.length-1+(tr.error?1:0);
 let at=0,miss=0,reveals=0,done=false;
 const mode=b.exam?'exam':'all';
 const draw=()=>{
  const lines=steps.slice(0,at+1).map((s,i)=>`<div class="sline"><span class="pb-n">${i?'⇒':''}</span><code>${hl(BSL.fmt(s))}</code></div>`).join('')+(done&&tr.error?`<div class="sline err"><span class="pb-n">⇒</span><code>error: ${esc(tr.error)}</code></div>`:'');
  el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q||'Show every substitution step until you reach a value. If the evaluation would cause an error, type <b>error</b> at the step where it happens.'}</div>${defsBlock(b)}<div class="strace">${lines}</div>${done?'':`<div class="ans-row"><span class="arrow">⇒</span><input class="tin" type="text" spellcheck="false" autocomplete="off" placeholder="Type the next step (or error)"><button class="btn primary" data-chk>Check</button></div><p class="small fbk" aria-live="polite"></p><div class="row-btns"><button class="btn" data-rev>Show this step</button><button class="btn" data-all>Show all</button>${at===0?'<button class="btn" data-paper>Switch to exam format</button>':''}<span class="small">Step ${at+1} of ${total}</span></div>`}<div class="reveal" ${done?'':'hidden'}></div></div>`;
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
 const paperMode=()=>{el.innerHTML=`<div class="qpanel">${head}<div class="stem">As on the exam, give the <b>first</b> step, the <b>second</b> step and the <b>final</b> value. If it stops with an error, write error.</div>${defsBlock(b)}<pre class="rk expr">${hl(b.expr)}</pre>${['first','second','final'].map(w=>`<div class="ans-row"><span class="arrow">${w} ⇒</span><input class="tin" data-w="${w}" spellcheck="false" autocomplete="off"></div>`).join('')}<div class="row-btns"><button class="btn primary" data-pchk>Check</button></div><div class="reveal" hidden></div></div>`;
  $('[data-pchk]',el).onclick=()=>{const ok=['first','second','final'].map(w=>stepOK(b,tr,w,$(`[data-w="${w}"]`,el).value));const n=ok.filter(Boolean).length;fin(n===3?'got':n===2?'shaky':'miss');const rv=$('.reveal',el);rv.hidden=false;rv.innerHTML=`<p class="note">${['first','second','final'].map((w,i)=>`${w}: ${ok[i]?'<span class="ok">✓</span>':'<span class="miss">✗</span>'}`).join(' · ')}</p>${traceHTML(tr)}${b.s?`<div class="solbox">${b.s}</div>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};paint(el);};
 const finish=()=>{done=true;at=steps.length-1;const g=reveals?'miss':miss>2?'shaky':'got';fin(g);draw();const rv=$('.reveal',el);rv.hidden=false;rv.innerHTML=`<p class="note">${g==='got'?'<span class="ok">All steps right.</span>':g==='shaky'?'<span class="miss">Done, with a few wrong tries.</span> Redo it on paper.':'<span class="miss">You revealed some steps.</span> It comes back in your review.'} ${total} step${total===1?'':'s'} in total.</p>${b.s?`<div class="solbox">${b.s}</div>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};
 if(ex)paperMode();else draw();}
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
/* the design-recipe parts a marker checks that hidden tests can't: contract format, purpose, tests */
const BAD_TYPES={num:'Num',nat:'Nat',int:'Int',rat:'Rat',bool:'Bool',str:'Str',sym:'Sym',char:'Char',any:'Any',number:'Num',integer:'Int',natural:'Nat',boolean:'Bool',string:'Str',symbol:'Sym',Number:'Num',Integer:'Int',Natural:'Nat',Boolean:'Bool',String:'Str',Symbol:'Sym',Character:'Char',character:'Char'};
const mentions=(e,n)=>Array.isArray(e)?e.some(x=>mentions(x,n)):!!(e&&e.t==='id'&&e.name===n);
function styleNotes(src,b){
 const out=[];const want=(b.recipe||'').toLowerCase();if(!want||!b.name)return out;
 const name=b.name,lines=String(src).split('\n');
 const reC=new RegExp('^\\s*;+\\s*'+name.replace(/[-?!*+/<>=]/g,m=>'\\'+m)+'\\s*:(.*)$');
 const cl=lines.find(l=>reC.test(l));
 if(/contract/.test(want)){
  if(!cl)out.push(`No contract for <code>${esc(name)}</code>. Write it as a comment, like <code>;; ${esc(name)}: Num -> Bool</code>.`);
  else{const body=cl.match(reC)[1];
   if(!/->/.test(body))out.push('Your contract has no <code>-></code> between the parameter types and the result type.');
   if(/,/.test(body))out.push('Contracts have no commas: write <code>Num Num -> Num</code>.');
   const bad=[...new Set((body.match(/[A-Za-z]+/g)||[]).filter(w=>BAD_TYPES[w]))];
   if(bad.length)out.push(`Use the course's type names: ${bad.map(w=>`<code>${esc(BAD_TYPES[w])}</code> for <code>${esc(w)}</code>`).join(', ')}.`);
   if(/requires/i.test(b.sol||'')&&!/requires/i.test(src))out.push('The model solution has a <b>Requires</b> line. Does your contract need one too?');}}
 if(/purpose/.test(want)){
  const isP=l=>/^\s*;/.test(l)&&!reC.test(l)&&!/requires/i.test(l)&&l.replace(/^\s*;+/,'').trim().split(/\s+/).length>=3;
  const words=lines.filter(l=>/^\s*;/.test(l)&&!reC.test(l)&&!/requires/i.test(l)).map(l=>l.replace(/^\s*;+/,'').trim()).join(' ').split(/\s+/).filter(Boolean);
  if(words.length<4)out.push(`No purpose statement. Add a comment saying what <code>${esc(name)}</code> produces, using its parameter names.`);
  else if(cl){const ci=lines.indexOf(cl),pi=lines.findIndex(isP);if(pi>ci)out.push('The purpose goes above the contract. The style guide wants the purpose first, then the contract right above the define.');}}
 if(/test|example/.test(want)){
  let forms=[];try{forms=BSL.read(src);}catch(e){}
  const tests=forms.filter(f=>Array.isArray(f)&&f[0]&&/^check-(expect|within)$/.test(f[0].name)&&mentions(f,name));
  const exN=new Set((()=>{try{return BSL.read(b.ex||'').map(f=>BSL.fmt(f));}catch(e){return [];}})());
  if(!tests.length)out.push(`No tests. Add <code>check-expect</code>s for <code>${esc(name)}</code>, including a base case.`);
  else if(tests.every(f=>exN.has(BSL.fmt(f))))out.push('Your tests are the same as the examples in the question. On the exam they have to be different.');
  else if(tests.length<2)out.push('Only one test. A marker expects at least the base case and each cond case.');}
 return out;}
/* layout advice from the style guide; shown, but it doesn't change the grade */
function layoutNotes(src,b){
 const out=[];const lines=String(src).split('\n');
 if(/\[\s*else\s+\(\s*cond\b/.test(src))out.push('An <code>else</code> whose answer is another <code>cond</code> is poor style. Move the inner questions up into the outer cond.');
 if(lines.some(l=>l.length>102))out.push('A line is longer than 102 characters. Break it at a sensible place.');
 if(lines.some(l=>/^\s*[)\]]+\s*$/.test(l)))out.push('Closing brackets belong at the end of the last line, not on lines of their own.');
 let forms=[];try{forms=BSL.read(src);}catch(e){}
 const names=new Set();forms.forEach(f=>{if(Array.isArray(f)&&f[0]&&f[0].name==='define'){const h=f[1];(Array.isArray(h)?h:[h]).forEach(x=>{if(x&&x.t==='id')names.add(x.name);});}});
 const bad=[...names].filter(n=>/_/.test(n)||(n.length>1&&/[A-Z]/.test(n)));
 if(bad.length)out.push(`Racket names are lowercase words joined by hyphens: ${bad.map(n=>`<code>${esc(n)}</code>`).join(', ')}.`);
 return out;}
function runHidden(src,b){
 const res={pass:0,total:0,lines:[],fatal:null};
 let prog;try{prog=BSL.read(src+'\n'+b.tests);}catch(e){res.fatal='Your code could not be read: '+e.message;return res;}
 const userForms=BSL.read(src).filter(f=>!(Array.isArray(f)&&f[0]&&/^check-/.test(f[0].name)));
 let r;try{r=BSL.evaluate(userForms.concat(BSL.read(b.tests)));}catch(e){if(!e.bsl)throw e;res.fatal=e.message;return res;}
 res.total=r.tests.length;res.pass=r.tests.filter(t=>t.ok).length;res.lines=r.tests;return res;}
function codeQ(el,b,head,fin,nextBtn,wireNext,errUI,o,ex){
 const st=S.pr[b.id];const saved=S.code[b.id];
 el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${b.defs?`<p class="small">Already defined for you (you can use these):</p>${defsBlock(b)}`:''}${b.ex?`<span class="lab">Examples from the question</span><pre class="rk">${hl(b.ex.trim())}</pre>`:''}<p class="small">${b.recipe?`<b>Include:</b> ${esc(b.recipe)}. `:''}${ex?'Exam conditions: write it on paper first, type it in, and submit once. There\'s no Run button.':'Write it on paper first if you can, then type it here. <b>Run my tests</b> runs your own check-expects. <b>Submit</b> runs hidden tests too and checks the parts of the design recipe the question asks for.'}</p><textarea class="code-ed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.max(8,(b.starter||'').split('\n').length+4)}">${esc(saved!=null?saved:(b.starter||''))}</textarea><div class="row-btns">${ex?'':'<button class="btn" data-run>Run my tests</button>'}<button class="btn primary" data-sub>Submit</button><button class="btn" data-sol>Show model solution</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="out" aria-live="polite"></div><div class="reveal" hidden></div></div>`;
 const ta=$('.code-ed',el),out=$('.out',el),rv=$('.reveal',el);let peeked=false;
 edKeys(ta);ta.oninput=()=>{S.code[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 const extra=(o.extraDefs||b.defs||'');
 const rb=$('[data-run]',el);if(rb)rb.onclick=()=>{out.innerHTML=runBox(extra+'\n'+ta.value,true);paint(out);};
 $('[data-sub]',el).onclick=()=>{const src=ta.value;const ln=lint(src,b,extra);if(ln.fatal){out.innerHTML=`<p class="note"><span class="miss">Can't read your code.</span> ${esc(ln.fatal)}</p>`;return;}
  const h=runHidden(extra+'\n'+src,b);let html='';
  if(h.fatal)html+=`<p class="note"><span class="miss">Your code stopped with an error:</span> ${esc(h.fatal)}</p>`;
  else html+=`<p class="note">${h.pass===h.total?'<span class="ok">All hidden tests pass.</span>':`<span class="miss">${h.pass} of ${h.total} hidden tests pass.</span>`}</p><ul class="tests">${h.lines.map(t=>`<li class="${t.ok?'ok':'bad'}">${t.ok?'✓':'✗'} <code>${hl(t.src)}</code>${t.ok?'':t.error?`<br><span class="small">error: ${esc(t.error)}</span>`:`<br><span class="small">got <code>${esc(BSL.fmt(t.got))}</code>, expected <code>${esc(BSL.fmt(t.want))}</code>${t.note?' · '+esc(t.note):''}</span>`}</li>`).join('')}</ul>`;
  if(ln.notes.length)html+=`<p class="note"><span class="miss">Not allowed on this exam:</span></p><ul class="tests">${ln.notes.map(n=>`<li class="bad">${n}</li>`).join('')}</ul><p class="small">These cost marks on the exam even when the code works.</p>`;
  const sn=styleNotes(src,b),lo=layoutNotes(src,b);
  if(sn.length||lo.length)html+=`<div class="style-notes"><b>What a marker would also look at</b><ul>${sn.concat(lo).map(n=>`<li>${n}</li>`).join('')}</ul></div>`;
  else if(b.recipe)html+=`<p class="small"><span class="ok">✓</span> Your ${esc(b.recipe)} ${/,/.test(b.recipe)?'are':'is'} there. Compare them with the model solution to check the details.</p>`;
  const ok=!h.fatal&&h.pass===h.total&&!ln.notes.length;
  out.innerHTML=html;paint(out);
  if(!peeked){fin(ok&&!sn.length?'got':ok||(h.pass>=h.total*0.6&&!h.fatal)?'shaky':'miss');}
  if(ex){ta.readOnly=true;$('[data-sub]',el).remove();peeked=true;}
  if(ok||ex)showSol(ok);};
 const showSol=ok=>{rv.hidden=false;rv.innerHTML=`<span class="lab">Model solution</span><pre class="rk">${hl(b.sol.trim())}</pre>${b.s?`<div class="solbox">${b.s}</div>`:''}${b.r?`<span class="lab">Marking guide</span><ul class="rubric">${b.r.map((r,i)=>`<li><input type="checkbox" id="r${b.id}${i}" ${(S.rub[b.id]||[])[i]?'checked':''}><label for="r${b.id}${i}">${esc(r[0])} <span class="pts">${r[1]}</span></label></li>`).join('')}</ul>`:''}<div class="perr"></div><div class="row-btns"><button class="btn" data-ai>Mark with AI</button>${nextBtn()}</div><div class="aibox"></div>`;
  if(b.r)$$('.rubric input',rv).forEach((x,i)=>x.onchange=()=>{const arr=S.rub[b.id]||[];arr[i]=x.checked;S.rub[b.id]=arr;save();});
  aiButton($('[data-ai]',rv),b);
  $('[data-ai]',rv).onclick=async()=>{const box=$('.aibox',rv);if(box.innerHTML){box.innerHTML='';return;}if(b.r&&await aiCheck())aiMarkRubric(box,b,ta.value,tickFrom(rv,b));else aiPanel(box,aiPrompt(b,ta.value));};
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
function testsQ(el,b,head,fin,nextBtn,wireNext,errUI,ex){
 const st=S.pr[b.id];const saved=S.code[b.id];
 el.innerHTML=`<div class="qpanel">${head}<div class="stem">${b.q}</div>${defsBlock(b)}${b.ex?`<span class="lab">Examples given in the question (don't reuse these)</span><pre class="rk">${hl(b.ex.trim())}</pre>`:''}<p class="small">Write <code>check-expect</code> tests only. They run against the real function, every cond question is checked for coverage, and they're tried on ${(b.mut||[]).length} buggy versions that a good set of tests should catch.${ex?' Exam conditions: you get one check.':''}</p><textarea class="code-ed" spellcheck="false" rows="8">${esc(saved!=null?saved:';; Tests\n(check-expect ')}</textarea><div class="row-btns"><button class="btn primary" data-sub>Check my tests</button><button class="btn" data-sol>Show a model test set</button>${st?`<span class="st ${st}">Last time: ${stLabel[st]}</span>`:''}</div><div class="out" aria-live="polite"></div><div class="reveal" hidden></div></div>`;
 const ta=$('.code-ed',el),out=$('.out',el),rv=$('.reveal',el);let peeked=false,tries=0;edKeys(ta);
 ta.oninput=()=>{S.code[b.id]=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,600);};
 $('[data-sub]',el).onclick=()=>{tries++;const res=gradeTests(b,ta.value);out.innerHTML=testsReport(res,b,peeked);paint(out);
  if(ex&&!res.fatal){if(!peeked)fin(res.full?'got':res.frac>=0.6?'shaky':'miss');peeked=true;ta.readOnly=true;$('[data-sub]',el).remove();show();return;}
  if(!peeked&&!res.fatal){if(res.full)fin(tries===1?'got':'shaky');else if(tries>=3)fin('miss');}if(res.full)show();};
 const show=()=>{rv.hidden=false;rv.innerHTML=`<span class="lab">A model test set</span><pre class="rk">${hl(b.sol.trim())}</pre>${b.s?`<div class="solbox">${b.s}</div>`:''}<div class="perr"></div><div class="row-btns">${nextBtn()}</div>`;errUI(rv);wireNext(rv);paint(rv);};
 $('[data-sol]',el).onclick=()=>{peeked=true;if(!S.pr[b.id])fin('miss');show();out.innerHTML=out.innerHTML?testsReport(gradeTests(b,ta.value),b,true):'';paint(out);};
 paint(el);}

/* ---------- report a mistake (signed-in site only) ---------- */
function reportUI(box,b,ref,title){
 if(!H||!H.user||!box||$('.rep',box))return;const id=ref||b.id;
 box.insertAdjacentHTML('beforeend',`<div class="rep"><button class="linkbtn" data-rep>Think something here is wrong? Report it</button></div>`);
 const r=$('.rep',box);
 const open=()=>{r.innerHTML=`<label class="small" for="rp${id}">What looks wrong? The question is sent along with your note.</label><textarea id="rp${id}" maxlength="600" placeholder="For example: the answer to part b should be 6, because..."></textarea><div class="row-btns"><button class="btn primary" data-rs>Send</button><button class="btn" data-rc>Cancel</button></div><p class="small rmsg" aria-live="polite"></p>`;
  const ta=$('textarea',r),msg=$('.rmsg',r);ta.focus();
  $('[data-rc]',r).onclick=()=>{r.remove();reportUI(box,b,ref,title);};
  $('[data-rs]',r).onclick=async e=>{const note=ta.value.trim();if(note.length<5){msg.textContent='Add a few words about what looks wrong.';return;}e.currentTarget.disabled=true;msg.textContent='Sending…';
   try{const res=await fetch('/api/suggest',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({report:{course:'cs135',ref:id,title:(title||plainStem(b.q||b.expr||'')).slice(0,300),answer:String(S.code[b.id]||S.draft[b.id]||'').slice(0,1500),note}})});
    const j=await res.json().catch(()=>({}));if(!res.ok)throw new Error(j.error||'Could not send it.');r.innerHTML='<p class="small"><span class="ok">Thanks, it\'s been sent.</span> It will be checked and fixed if it\'s wrong.</p>';}
   catch(err){msg.textContent=(err&&err.message)||'Could not send it. Try again in a minute.';e.currentTarget.disabled=false;}};};
 $('[data-rep]',r).onclick=open;}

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
/* ---------- on-page AI marking: only when the site has an AI key; otherwise the copy-a-prompt panel ---------- */
const AI_PREFIX='You are a strict CS 135 marker';
let AIOK=null;
const aiCheck=async()=>{if(AIOK!==null)return AIOK;if(!H||!H.user){AIOK=false;return false;}try{const r=await fetch('/api/mark',{credentials:'same-origin'});const j=await r.json();AIOK=!!j.ai;}catch(e){AIOK=false;}return AIOK;};
function aiJudgePrompt(b,answer){
 return `${AI_PREFIX} marking one answer to a CS 135 midterm practice question.\n\n${AI_RULES}\n\nQUESTION:\n${toPlain(b.q||'')}\n${b.defs?'\nGiven code:\n'+b.defs+'\n':''}\nMODEL SOLUTION (for reference; a different correct answer earns full marks):\n${b.sol?b.sol+'\n':''}${b.s?toPlain(b.s):''}\n\nMARKING GUIDE:\n${b.r.map((r,i)=>`${i}. [${r[1]} mark${r[1]>1?'s':''}] ${r[0]}`).join('\n')}\n\nSTUDENT ANSWER:\n${String(answer||'').trim()||'(blank)'}\n\nFor each guide item, decide whether the answer clearly earns it. Give no credit for anything the answer doesn't actually say. Reply with only this JSON, no other text: {"items":[{"i":0,"met":true,"why":"one short sentence"}],"comment":"one or two sentences on the most important thing to fix"}`;}
async function aiMarkRubric(box,b,answer,apply){
 box.innerHTML='<p class="small">Marking…</p>';
 try{const r=await fetch('/api/mark',{method:'POST',headers:{'content-type':'application/json'},credentials:'same-origin',body:JSON.stringify({prompt:aiJudgePrompt(b,answer)})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Marking failed. Try again in a moment.');
  const items=(j.result&&Array.isArray(j.result.items))?j.result.items:[];const f=i=>items.find(y=>+y.i===i)||{};
  const met=b.r.map((x,i)=>f(i).met===true),tot=b.r.reduce((s,x)=>s+x[1],0),sc=b.r.reduce((s,x,i)=>s+(met[i]?x[1]:0),0);
  box.innerHTML=`<div class="aip"><span class="lab">AI marking: ${sc} out of ${tot}</span><ul class="tests">${b.r.map((x,i)=>`<li class="${met[i]?'ok':'bad'}">${met[i]?'✓':'✗'} ${esc(x[0])}${f(i).why?`<br><span class="small">${esc(String(f(i).why))}</span>`:''}</li>`).join('')}</ul>${j.result&&j.result.comment?`<p class="small">${esc(String(j.result.comment))}</p>`:''}<div class="row-btns"><button class="btn primary" data-apply>Tick the guide to match</button></div><p class="small">AI marking can be wrong, so check each point against the model answer.${j.remaining!=null?` ${j.remaining} AI marking${j.remaining===1?'':'s'} left today.`:''}</p></div>`;
  $('[data-apply]',box).onclick=()=>{apply(met);$('[data-apply]',box).textContent='Ticked';};}
 catch(e){box.innerHTML=`<p class="small"><span class="miss">${esc(e.message||'Marking failed.')}</span></p>`;}}
const aiButton=(btn,b)=>{if(!btn||!b.r)return;aiCheck().then(ok=>{if(ok)btn.textContent='Mark it for me (AI)';});};
const tickFrom=(root,b)=>met=>met.forEach((m,i)=>{const c=$('#r'+b.id+i,root);if(c&&c.checked!==m){c.checked=m;c.dispatchEvent(new Event('change'));}});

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
const ST_OPTS=[['all','Any status'],['new','Not tried yet'],['redo','Missed or almost'],['got','Got it']];
const K_OPTS=[['all','Any type'],['mc','Multiple choice'],['val','Value or ERROR'],['step','Stepping'],['code','Write the function'],['tests','Write the tests'],['sa','Written answer']];
const SRC_OPTS=[['all','Any source'],['sample','Sample midterm style'],['course','Based on course material'],['orig','Written for this site']];
const srcG=b=>/sample/i.test(b.src||'')?'sample':/^(L\d|A\d|Lecture|Tutorial|Post-mortem|Quiz|Style guide|HtDP|Course stepping)/i.test(b.src||'')?'course':'orig';
const passFL=(b,f)=>{f=f||FL;if(f.u!=='all'&&b.t!==f.u)return false;if(f.k!=='all'&&b.k!==f.k)return false;if(f.src!=='all'&&srcG(b)!==f.src)return false;const s=S.pr[b.id];if(f.st==='new'&&s)return false;if(f.st==='redo'&&!(s==='miss'||s==='shaky'))return false;if(f.st==='got'&&s!=='got')return false;return true;};
const missCount=()=>BANK.filter(b=>S.pr[b.id]==='miss'||S.pr[b.id]==='shaky').length;
const openBank=(preset={})=>{Object.assign(FL,{u:'all',k:'all',st:'all',src:'all'},preset);PM.mode='bank';PM.sel=null;setHash('practice/bank');renderPractice();scrollTo({top:0});};
/* exam conditions: one attempt, no Run button, stepping in paper format */
const examSwitch=()=>`<div class="xswitch ${S.exam?'on':''}"><div><b>Exam conditions ${S.exam?'are on':'are off'}</b><p class="small">${S.exam?'One attempt per question, no Run button for code, and stepping asks for the first step, second step and final value, like the paper.':'Turn this on when you want practice to feel like the real paper: one attempt, no running your code first.'}</p></div><button class="btn ${S.exam?'':'primary'}" data-exam>${S.exam?'Turn off':'Turn on'}</button></div>`;
const wireExam=(root,redraw)=>{const b=$('[data-exam]',root);if(b)b.onclick=()=>{S.exam=!S.exam;save();redraw();};};
function renderPractice(){
 const pane=$('#pane-practice');
 if(!PM.mode){
  const due=dueList().length,redo=missCount();
  const prog=(arr)=>{const n=arr.filter(b=>S.pr[b.id]==='got').length,d=arr.length;return `<span class="mc-prog"><i style="width:${d?Math.round(n/d*100):0}%"></i></span><span class="mc-n">${n} / ${d}</span>`;};
  const of=k=>BANK.filter(b=>b.k===k);
  const card=(attrs,title,desc,foot='')=>`<button class="mockcard" ${attrs}><b>${title}</b><span class="small">${desc}</span>${foot?`<span class="mc-foot">${foot}</span>`:''}</button>`;
  pane.innerHTML=`<div class="phead"><h2>Practice</h2><p class="small">${BANK.length} questions in the style of the CS 135 midterm (Fall 2026 format), grouped by the part of the paper they train.</p></div>
  ${examSwitch()}
  <section class="psec"><p class="mgroup">Start each session with one of these</p><div class="modes three">
   ${card('data-m="review"',`Today's review${due?`<span class="badge">${due}</span>`:''}`,due?`${due} question${due>1?'s':''} to redo. A question you miss comes back later the same day or the next.`:`Nothing to redo${upcoming()?` right now. ${upcoming()} more come back later`:' yet'}. Questions you miss will show up here.`)}
   ${card('data-m="mixed"','Mini exam','Six questions in the paper\'s order, with the lecture hidden: multiple choice, then stepping, then code. Picks more from your weaker lectures.')}
   ${card('data-bank="redo"',`My mistakes${redo?`<span class="badge">${redo}</span>`:''}`,'Every question you missed or nearly got, in one list.')}
  </div></section>
  <section class="psec"><p class="mgroup">Practise one part of the paper</p><div class="modes">
   ${card('data-m="sprint"','Multiple-choice sprint','Question 1 is 17 multiple choice, worth 34 of the 77 marks. You get 17 random ones and see your score at the end.',prog(of('mc')))}
   ${card('data-bank="step"','Stepping','Type each substitution step and it\'s checked against the CS 135 rules. Exam format asks for the first step, second step and final value.',prog(of('step')))}
   ${card('data-bank="val"','Value or ERROR','What does the expression produce? Lists, cons, first and rest, symbols, strings.',prog(of('val')))}
   ${card('data-bank="code"','Write the function','From short Boolean functions to two-list recursion. Your code runs against hidden tests and is checked for constructs the exam doesn\'t allow.',prog(of('code')))}
   ${card('data-bank="tests"','Write the tests','You get a function and write its check-expects. They\'re checked for correctness, for covering every cond case, and against buggy versions of the function.',prog(of('tests')))}
   ${card('data-m="pattern"','Spot the pattern','Read the wording of a question and pick the shape of the answer before writing any code.',prog(BANK.filter(b=>b.pat)))}
   ${card('data-bank="sa"','Contracts and data definitions','Written answers with a marking guide: precise contracts, Requires lines, data definitions and test sets.',prog(of('sa')))}
   ${card('data-bank="all"','All questions','Filter by lecture, type, source and whether you\'ve got it yet.',prog(BANK))}
  </div></section>
  <section class="psec"><p class="mgroup">Done everything?</p><div class="modes three">${card('data-m="gen"','A new problem from AI','Copies a prompt you paste into any AI chat to get a fresh problem in the Fall 2026 style, with the course rules included. Paste your answer back into the same chat to have it marked.')}</div></section>`;
  wireExam(pane,renderPractice);
  $$('[data-m]',pane).forEach(b=>b.onclick=()=>{PM.mode=b.dataset.m;PM.sel=null;if(PM.mode==='mixed')PM.mix=null;if(PM.mode==='sprint')PM.sp=null;setHash('practice/'+PM.mode);renderPractice();scrollTo({top:0});});
  $$('[data-bank]',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.bank;openBank(k==='redo'?{st:'redo'}:k==='all'?{}:{k});});
  return;}
 const back=`<button class="btn" id="pback">← Practice</button>${S.exam?'<span class="xbadge">Exam conditions</span>':''}`;
 const wireBack=()=>{const b=$('#pback',pane);if(b)b.onclick=()=>{PM.mode=null;setHash('practice');renderPractice();};};
 if(PM.mode==='mixed'){mixedSet(pane,back,wireBack);return;}
 if(PM.mode==='gen'){genPanel(pane,back,wireBack);return;}
 if(PM.mode==='pattern'){const items=BANK.filter(b=>b.pat);pane.innerHTML=`<div class="bar">${back}<span class="small">Name the shape first and the code mostly follows. The full pattern library is in Notes.</span></div><div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>`;wireBack();listAndPanel($('#plist'),$('#ppanel'),items);return;}
 if(PM.mode==='sprint'){sprint(pane,back,wireBack);return;}
 if(PM.mode==='review'){const items=dueList().map(id=>BYID[id]);
  pane.innerHTML=`<div class="bar">${back}<span class="small">${items.length?'Answer each one again before you look at the solution.':''}</span></div>${items.length?'<div class="practice"><div class="plist" id="plist"></div><div id="ppanel"></div></div>':`<p class="empty">Nothing to redo right now.${upcoming()?` ${upcoming()} question${upcoming()>1?'s':''} will come back later.`:''} Questions you miss show up here.</p>`}`;
  wireBack();if(items.length)listAndPanel($('#plist'),$('#ppanel'),items);return;}
 if(['bank','step','val','code','sa','tests'].includes(PM.mode)&&PM.mode!=='bank'){FL.k=PM.mode;PM.mode='bank';}
 const items=BANK.filter(b=>passFL(b));
 const sel=(id,label,opts,val)=>`<label class="fsel"><span>${label}</span><select id="${id}">${opts.map(([v,l])=>`<option value="${v}" ${v===val?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
 const unitOpts=[['all','All lectures'],...CORE.filter(u=>u.id!=='u0').map(u=>[u.id,`L${u.lec}. ${u.short}`])];
 const active=['u','k','st','src'].filter(k=>FL[k]!=='all').length;
 pane.innerHTML=`<div class="bar">${back}<span class="small">Try each one before you open the answer.</span></div>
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
 if(PM.mi>=ids.length){pane.innerHTML=`<div class="bar">${back}</div><div class="pane-narrow"><div class="qpanel"><span class="lab">Mini exam done</span><ul class="plain">${ids.map((id,i)=>{const b=BYID[id],u=UNIT(b.t),g=S.pr[id];return `<li><b>${i+1}.</b> ${kindLabel[b.k]} · L${u.lec} ${esc(u.short)} · ${g?`<span class="st ${g}">${stLabel[g]}</span>`:'not marked'}</li>`;}).join('')}</ul><p class="small">Anything you missed is now in Today's review.</p><div class="row-btns"><button class="btn primary" id="mxnew">Another mini exam</button></div></div></div>`;wireBack();$('#mxnew').onclick=()=>{PM.mix=null;mixedSet(pane,back,wireBack);};return;}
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
const LAB_START=`;; Scratchpad: Beginning Student with List Abbreviations.
;; Write definitions and check-expects, then press Run.
;; To see every substitution step, put an expression in the stepper box below.

(define (count-up-to n)
  (cond [(zero? n) empty]
        [else (cons n (count-up-to (sub1 n)))]))

(check-expect (count-up-to 3) (list 3 2 1))
(count-up-to 5)`;
function renderLab(){
 const pane=$('#pane-lab');
 pane.innerHTML=`<div class="phead"><h2>Scratchpad</h2><p class="small">Run Beginning Student code (with List Abbreviations) right in the page, using only what's allowed on the midterm. Handy when you want to check what an expression does. It's a copy of the language written for this site, so its error messages are close to DrRacket's but not word for word. If the two ever disagree, DrRacket is right.</p></div>
 <textarea class="code-ed" id="sbx" rows="16" spellcheck="false" autocapitalize="off">${esc(S.sbx||LAB_START)}</textarea>
 <div class="row-btns"><button class="btn primary" id="sbrun">Run</button><button class="btn" id="sbreset">Start over</button></div><div id="sbout"></div>
 <div class="qpanel"><span class="lab">Stepper (CS 135 substitution rules)</span><p class="small">Uses your definitions above. Constants count as already simplified, as on the exam.</p><div class="ans-row"><input class="tin" id="sbexpr" type="text" spellcheck="false" value="(count-up-to 2)"><button class="btn primary" id="sbstep">Step</button></div><div id="sbtrace"></div></div>
 <div class="qpanel"><span class="lab">Everything you're allowed to use on the midterm</span><p class="small">${[...ALLOWED].filter(x=>!['char<=?','char>?','char>=?','string<=?','string>?','string>=?'].includes(x)).map(x=>`<code>${esc(x)}</code>`).join(' ')} · types <code>listof Any anyof Bool Char Int Nat Num Rat Str Sym</code></p></div>`;
 const ta=$('#sbx');edKeys(ta);ta.oninput=()=>{S.sbx=ta.value;clearTimeout(ta._t);ta._t=setTimeout(save,800);};
 $('#sbrun').onclick=()=>{$('#sbout').innerHTML=runBox(ta.value,false);paint($('#sbout'));};
 $('#sbreset').onclick=e=>confirm2(e.currentTarget,()=>{S.sbx='';save();renderLab();},'Tap again: erases your code');
 $('#sbstep').onclick=()=>{const box=$('#sbtrace');try{const tr=BSL.stepper(ta.value).trace($('#sbexpr').value,300);box.innerHTML=traceHTML(tr)+(tr.steps.length>=300?'<p class="small">Stopped after 300 steps.</p>':`<p class="small">${tr.steps.length-1} step${tr.steps.length===2?'':'s'}.</p>`);}catch(e){box.innerHTML=`<p class="note"><span class="miss">Error:</span> ${esc(e.message)}</p>`;}paint(box);};
 $('#sbexpr').onkeydown=e=>{if(e.key==='Enter')$('#sbstep').click();};}

/* ================= MOCKS ================= */
let mockTimer=null;
const mqPts=q=>q.parts?q.parts.reduce((s,p)=>s+p.pts,0):q.pts;
const mockTot=m=>m.qs.reduce((s,q)=>s+mqPts(q),0);
/* ---------- a new paper built from the question bank, in the same layout ---------- */
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const GEN_Q=[
 {n:2,title:'Stepping',parts:[['step',['u1','u2','u3'],3],['step',['u4','u6','u7','u8','u9','u10','u11'],3]]},
 {n:3,title:'Data and lists',parts:[['sa',['u5'],0],['code',['u5','u6','u7'],0]],total:10},
 {n:4,title:'Short functions and tests',parts:[['code',['u3','u4'],3],['tests',['u3','u4','u6','u7'],3],['sa',['u3'],0]],total:8},
 {n:5,title:'Recursion on two lists',parts:[['code',['u9'],6],['code',['u7','u8','u10'],4]]},
 {n:6,title:'Newest material',parts:[['code',['u11'],5],['code',['u12'],4]]}];
function buildGen(){
 const n=((S.gen&&S.gen.n)||0)+1;const R0=rng((Date.now()%2147483647)|0);
 const used=new Set(S.genUsed||[]);
 const score=b=>(S.pr[b.id]==='got'?2:0)+(used.has(b.id)?1:0)+R0();
 const got=new Set();
 const take=(pool,k)=>{const xs=pool.filter(b=>!got.has(b.id)).map(b=>[score(b),b]).sort((a,b)=>a[0]-b[0]).slice(0,k).map(x=>x[1]);xs.forEach(b=>got.add(b.id));return xs;};
 const ok=b=>!(b.k==='code'&&(b.defs||b.r));
 const picks={},pts={};
 const units=CORE.filter(u=>u.id!=='u0').map(u=>u.id).map(u=>[R0(),u]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 picks[1]=[];for(let i=0;i<17;i++){const u=units[i%units.length];let x=take(BANK.filter(b=>b.k==='mc'&&b.t===u),1);if(!x.length)x=take(BANK.filter(b=>b.k==='mc'),1);picks[1].push(x[0].id);pts[x[0].id]=2;}
 GEN_Q.forEach(q=>{picks[q.n]=[];const total=q.total||q.parts.reduce((s,p)=>s+p[2],0);
  q.parts.forEach(([k,us,pp])=>{let pool=BANK.filter(b=>b.k===k&&us.includes(b.t)&&ok(b));if(k==='sa')pool=pool.filter(b=>b.pts>=2&&b.pts<=(q.n===4?3:4));
   const x=take(pool,1)[0];if(!x)return;picks[q.n].push(x.id);pts[x.id]=k==='sa'?x.pts:pp;});
  /* a code part absorbs whatever the written part didn't use, so every problem keeps its marks */
  const ids=picks[q.n],fill=ids.map(id=>BYID[id]).find(b=>b&&b.k==='code'&&(q.total||!pts[b.id]));
  if(fill&&q.total){const others=ids.filter(id=>id!==fill.id).reduce((s,id)=>s+pts[id],0);pts[fill.id]=Math.max(2,total-others);}});
 S.genUsed=[...used,...Object.values(picks).flat()].slice(-400);
 return {n,picks,pts,at:Date.now()};}
function genMock(g){
 if(!g||!g.picks)return null;const part=id=>{const b=BYID[id];return b?Object.assign({},b,{pts:g.pts[id]||b.pts||2}):null;};
 const qs=[{n:1,title:'Multiple choice',parts:(g.picks[1]||[]).map(part)}].concat(GEN_Q.map(q=>({n:q.n,title:q.title,parts:(g.picks[q.n]||[]).map(part)})));
 if(qs.some(q=>!q.parts.length||q.parts.some(p=>!p)))return null;
 const lecs=[...new Set(qs.slice(1).flatMap(q=>q.parts.map(p=>'L'+UNIT(p.t).lec)))].sort();
 return {title:`New paper ${g.n}`,blurb:`Made from the question bank, with questions you haven't got right yet chosen first. The written questions cover ${lecs.join(', ')}.`,intro:MOCK_INTRO,qs,gen:true};}
function installGen(){const m=genMock(S.gen);if(m)MOCKS.G=m;else delete MOCKS.G;}
function newGenPaper(){
 const old=S.mock.G;if(old&&old.done&&MOCKS.G)S.genHist=(S.genHist||[]).concat([{n:S.gen.n,s:old.score,t:mockTot(MOCKS.G),at:Date.now()}]).slice(-30);
 delete S.mock.G;S.gen=buildGen();installGen();save();}
function renderMock(){
 const pane=$('#pane-mock');clearInterval(mockTimer);installGen();
 const cur=Object.keys(MOCKS).find(k=>S.mock[k]&&S.mock[k].start&&!S.mock[k].done);
 if(cur&&pane.dataset.open===cur)return mockRun(pane,cur);
 pane.dataset.open='';setHash('mock');
 pane.innerHTML=`<div class="phead"><h2>Mock exams</h2><p class="small">Three full papers, plus as many new ones as you like, in the Fall 2026 layout: 6 questions, 77 marks, 110 minutes, no aids. Question 1 is 17 multiple choice worth 34 marks, and questions 2 to 6 are worth 6, 10, 8, 10 and 9. Multiple choice, values, steps and tests are marked for you, and code runs against hidden tests. For contracts and other design-recipe parts you tick a marking guide.</p></div><div class="mocks">${Object.entries(MOCKS).map(([k,m])=>{const r=S.mock[k];const tot=mockTot(m);return `<button class="mockcard" data-k="${k}"><b>${esc(m.title)}</b><span class="small">${esc(m.blurb)}</span><span class="small">${m.qs.length} questions · ${tot} marks · 110 min</span>${r&&r.done?`<span class="score" style="font-size:22px">${r.score} / ${tot}</span><span class="small">Open to review or retake</span>`:r&&r.start?`<span class="small"><b>In progress${r.paper&&!r.typed?', writing on paper':''}.</b> Open to carry on.</span>`:'<span class="small">Not started</span>'}</button>`;}).join('')}<button class="mockcard" id="mgen"><b>${MOCKS.G?'Build another new paper':'Build a new paper'}</b><span class="small">A fresh 77-mark paper in the same layout, made from the question bank, with questions you haven't got right yet chosen first.${MOCKS.G?' It replaces the new paper above; that one\'s score still counts toward readiness.':''}</span>${(S.genHist||[]).length?`<span class="small">Earlier new papers: ${(S.genHist||[]).slice(-5).map(h=>h.s+' / '+h.t).join(', ')}</span>`:''}</button></div><div class="qpanel"><span class="lab" style="color:var(--accent)">Do the official sample too</span><p class="small" style="margin:0">The Fall 2026 sample midterm is on the course site under Assessment, then Solutions. Write it on paper with a timer. The instructors said the real paper won't have the material from the sample's Question 1 (Big-O true or false and the check-within part), and that it covers two more lectures (L11 and L12). Staff will look over your answers in office hours.</p></div>`;
 $('#mgen',pane).onclick=e=>{const go=()=>{newGenPaper();mockStart(pane,'G');scrollTo({top:0});};if(S.mock.G&&S.mock.G.start&&!S.mock.G.done)confirm2(e.currentTarget,go,'Tap again: drops the unfinished new paper');else go();};
 $$('[data-k]',pane).forEach(b=>b.onclick=()=>{const k=b.dataset.k,r=S.mock[k];if(r&&r.done){mockReview(pane,k);return;}if(!r||!r.start){mockStart(pane,k);return;}pane.dataset.open=k;mockRun(pane,k);});}
/* before a mock: paper or screen */
function mockStart(pane,k){
 const m=MOCKS[k];setHash('mock/'+k);
 pane.innerHTML=`<div class="bar"><button class="btn" id="mexit">← Mock exams</button></div><div class="phead"><h2>${esc(m.title)}</h2><p class="small">${esc(m.blurb)} ${mockTot(m)} marks, 110 minutes. Put your notes away before you start.</p></div>
 <div class="mchoice"><div class="hm-box hm-next"><b style="font-size:18px">On paper</b><span class="small">Closest to the real exam. Print the paper or save it as a PDF, start the clock and write by hand. The answer boxes stay hidden while you write. When you're done, type your answers in to have them marked.</span><div class="row-btns"><button class="btn" data-print>Print the paper</button><button class="btn primary" data-go="paper">Start the clock</button></div></div>
 <div class="hm-box"><b style="font-size:18px">On screen</b><span class="small">Type your answers straight into the page while the clock runs. Quicker to mark, but you get no practice writing code by hand.</span><div class="row-btns"><button class="btn primary" data-go="screen">Start the clock</button></div></div></div>`;
 $('#mexit').onclick=()=>renderMock();
 $('[data-print]',pane).onclick=()=>printMock(k);
 $$('[data-go]',pane).forEach(b=>b.onclick=()=>{S.mock[k]={start:Date.now(),ans:{},txt:{},rub:{},paper:b.dataset.go==='paper'};save();pane.dataset.open=k;mockRun(pane,k);scrollTo({top:0});});}
/* the paper itself, for writing by hand and for printing */
function paperHTML(m){
 const space=(cls,t)=>`<div class="paperspace ${cls}">${t}</div>`;
 return m.intro+m.qs.map(q=>`<div class="mq"><div class="mq-h"><span>Problem ${q.n}${q.title?' · '+esc(q.title):''}</span><span>${mqPts(q)} marks</span></div>${q.q?`<div class="stem">${q.q}</div>`:''}${q.defs?defsBlock(q):''}${q.parts.map((p,pi)=>{const lbl=q.parts.length>1?`<span class="plab">${q.n===1?(pi+1)+'.':String.fromCharCode(97+pi)+')'}</span> `:'';
  if(p.k==='mc')return `<div class="mpart">${lbl}<div class="stem">${p.q}</div>${p.defs?defsBlock(p):''}<ol class="mopts">${p.o.map((o,j)=>`<li><b>${L[j]}</b><span>${o}</span></li>`).join('')}</ol></div>`;
  if(p.k==='val')return `<div class="mpart">${lbl}<span class="small">${p.pts} mark${p.pts>1?'s':''}. Give the final value, or write ERROR.</span><pre class="rk expr">${hl(p.expr)}</pre>${space('','')}</div>`;
  if(p.k==='step')return `<div class="mpart">${lbl}<span class="small">${p.pts} marks. Give the first step, the second step and the final value (or error).</span><pre class="rk expr">${hl(p.expr)}</pre>${space('tall','first ⇒ &nbsp; second ⇒ &nbsp; final ⇒')}</div>`;
  if(p.k==='code')return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><div class="stem">${p.q}</div>${p.ex?`<pre class="rk">${hl(p.ex.trim())}</pre>`:''}${p.recipe?`<p class="small"><b>Include:</b> ${esc(p.recipe)}</p>`:''}${space('tall','')}</div>`;
  if(p.k==='tests')return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><div class="stem">${p.q}</div>${p.defs?defsBlock(p):''}${space('tall','')}</div>`;
  return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><div class="stem">${p.q}</div>${space('','')}</div>`;}).join('')}</div>`).join('');}
function printMock(k){
 const m=MOCKS[k];let pa=$('#printArea');if(!pa){pa=document.createElement('div');pa.id='printArea';document.body.appendChild(pa);}
 pa.innerHTML=`<h1 style="font-size:20pt;margin:0 0 4px">CS 135 ${esc(m.title)}</h1><p>Name: ______________________ &nbsp; Time: 110 minutes &nbsp; Total: ${mockTot(m)} marks</p>${paperHTML(m)}`;
 paint(pa);document.documentElement.classList.add('print-mock');
 setTimeout(()=>{print();setTimeout(()=>document.documentElement.classList.remove('print-mock'),500);},50);}
/* question parts: mc (option), val (typed value), step (first/second/final), code (editor), sa (text + rubric) */
function partUI(q,p,pi,r,review){
 const key=q.n+'.'+pi;const v=r.ans[key];const lbl=q.parts.length>1?`<span class="plab">${String.fromCharCode(97+pi)})</span> `:'';
 if(p.k==='mc')return `<div class="mpart">${lbl}<div class="stem">${p.q}</div>${p.defs?defsBlock(p):''}<div class="opts">${p.o.map((o,j)=>`<button class="opt ${review?(j===p.a?'right':j===v?'wrong':''):(v===j?'chosen':'')}" ${review?'disabled':''} data-p="${key}" data-j="${j}"><b>${L[j]}</b><span>${o}</span></button>`).join('')}</div>${review?`<div class="solbox">${p.s}</div>`:''}</div>`;
 if(p.k==='val'){const ans=valAnswer(p);const ok=review&&checkTyped(v||'',ans);return `<div class="mpart">${lbl}<span class="small">${p.pts} mark${p.pts>1?'s':''}</span><pre class="rk expr">${hl(p.expr)}</pre><input class="tin" data-p="${key}" ${review?'disabled':''} value="${esc(v||'')}" placeholder="Final value or ERROR">${review?`<p class="small">${ok?'<span class="ok">✓</span>':'<span class="miss">✗</span>'} Answer: <code>${ans.err?'ERROR':hl(BSL.fmt(ans.v))}</code></p>${p.s?`<div class="solbox">${p.s}</div>`:''}`:''}</div>`;}
 if(p.k==='step'){const tr=traceOf(p);const n=tr.steps.length-1+(tr.error?1:0);const want=stepTargets(tr);const vv=v||{};
  return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><pre class="rk expr">${hl(p.expr)}</pre>${['first','second','final'].map(w=>`<div class="ans-row"><span class="arrow">${w} ⇒</span><input class="tin" data-p="${key}" data-w="${w}" ${review?'disabled':''} value="${esc(vv[w]||'')}" placeholder="${w==='final'?'final value, or error':'step'}"></div>`).join('')}${review?`<p class="small">${['first','second','final'].map(w=>`${w}: ${stepOK(p,tr,w,vv[w])?'<span class="ok">✓</span>':'<span class="miss">✗</span>'}`).join(' · ')}</p>${traceHTML(tr)}`:''}</div>`;}
 if(p.k==='code'){const res=review?(r.res&&r.res[key]):null;return `<div class="mpart">${lbl}<div class="stem">${p.q}</div>${p.ex?`<pre class="rk">${hl(p.ex.trim())}</pre>`:''}${p.recipe?`<p class="small"><b>Include:</b> ${esc(p.recipe)}</p>`:''}<textarea class="code-ed" data-p="${key}" rows="10" spellcheck="false" ${review?'readonly':''}>${esc(v||p.starter||'')}</textarea>${review?`<p class="small">${res?(res.fatal?`<span class="miss">Error:</span> ${esc(res.fatal)}`:`Hidden tests: <b>${res.pass} / ${res.total}</b>${res.lint&&res.lint.length?` · <span class="miss">${res.lint.length} allowed-constructs issue${res.lint.length>1?'s':''}</span>`:''}`):''}</p>${(()=>{const sn=styleNotes(v||'',p).concat(layoutNotes(v||'',p));return sn.length?`<div class="style-notes"><b>For the marking guide below</b><ul>${sn.map(n=>`<li>${n}</li>`).join('')}</ul></div>`:'';})()}<span class="lab">Model solution</span><pre class="rk">${hl(p.sol.trim())}</pre>`:''}</div>`;}
 if(p.k==='tests'){const res=review&&v?gradeTests(p,v):null;return `<div class="mpart">${lbl}<span class="small">${p.pts} marks</span><div class="stem">${p.q}</div>${p.defs?defsBlock(p):''}<textarea class="code-ed" data-p="${key}" rows="7" spellcheck="false" ${review?'readonly':''}>${esc(v||'(check-expect ')}</textarea>${review?(res?testsReport(res,p,true):'<p class="small">No tests written.</p>')+`<span class="lab">A model test set</span><pre class="rk">${hl(p.sol.trim())}</pre>`:''}</div>`;}
 return `<div class="mpart">${lbl}<div class="stem">${p.q}</div><textarea data-p="${key}" rows="6" spellcheck="false" ${review?'readonly':''}>${esc(v||'')}</textarea>${review?`<span class="lab">Model answer</span><div class="solbox">${p.s}</div>`:''}</div>`;}
const stepTargets=tr=>({first:tr.steps[1],second:tr.steps[2],final:tr.error?null:tr.steps[tr.steps.length-1]});
function stepOK(p,tr,w,txt){txt=(txt||'').trim();if(!txt)return false;const t=stepTargets(tr);const target=t[w];
 if(w==='final'&&tr.error)return /^error/i.test(txt);
 if(!target)return /^error/i.test(txt)&&((w==='first'&&tr.steps.length===1)||(w==='second'&&tr.steps.length<=2));
 try{const f=BSL.read(txt);return f.length===1&&BSL.sameExpr(BSL.stepper(p.defs||'').fold(f[0]),target);}catch(e){return false;}}
function mockRun(pane,k){
 const m=MOCKS[k],r=S.mock[k];pane.dataset.open=k;setHash('mock/'+k);clearInterval(mockTimer);
 const writing=r.paper&&!r.typed;
 const tick=()=>{const c=$('#mclock');if(!c){clearInterval(mockTimer);return;}if(r.typed){const used=Math.round((r.typed-r.start)/60000);c.textContent=`Written in ${used} min`;c.classList.remove('low');return;}const left=110*60000-(Date.now()-r.start);if(left<=0){c.textContent='Time is up';c.classList.add('low');return;}const mm=Math.floor(left/60000),ss=Math.floor(left/1000)%60;c.textContent=`${mm}:${String(ss).padStart(2,'0')} left`;c.classList.toggle('low',left<10*60000);};
 if(writing){
  pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mock exams</button><span class="clock big" id="mclock"></span><button class="btn" id="mprint">Print</button><button class="btn primary" id="mtype">I'm done writing</button></div><p class="note">Write your answers on paper. When the time is up, or you're finished, press <b>I'm done writing</b> and type them in here to have them marked. Type in what you actually wrote, without fixing anything.</p>${paperHTML(m)}<div class="row-btns"><button class="btn primary" id="mtype2">I'm done writing: type my answers in</button></div>`;
  tick();mockTimer=setInterval(tick,1000);
  $('#mexit').onclick=()=>{pane.dataset.open='';renderMock();};$('#mprint').onclick=()=>printMock(k);
  const go=()=>{r.typed=Date.now();save();mockRun(pane,k);scrollTo({top:0});};
  $('#mtype').onclick=e=>confirm2(e.currentTarget,go,'Tap again: stop the clock');$('#mtype2').onclick=e=>confirm2(e.currentTarget,go,'Tap again: stop the clock');
  paint(pane);return;}
 pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mock exams</button><span class="clock" id="mclock"></span><button class="btn primary" id="msubmit">Submit and mark</button></div>${r.typed?'<p class="note">Type in what you wrote on paper, exactly as you wrote it. Then submit to see your mark.</p>':m.intro}`+m.qs.map(q=>`<div class="mq"><div class="mq-h"><span>Problem ${q.n}${q.title?' · '+esc(q.title):''}</span><span>${mqPts(q)} marks</span></div>${q.q?`<div class="stem">${q.q}</div>`:''}${q.defs?defsBlock(q):''}${q.parts.map((p,i)=>partUI(q,p,i,r,false)).join('')}</div>`).join('')+`<div class="row-btns"><button class="btn primary" id="msubmit2">Submit and mark</button></div>`;
 tick();mockTimer=setInterval(tick,1000);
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
 pane.innerHTML=`<div class="timer"><button class="btn" id="mexit">← Mock exams</button><span class="score" id="mscore">${r.score} / ${tot}</span><button class="btn" id="mretake">Retake</button></div><p class="note">The site marked the multiple choice, values, steps, tests and how much of your code passes the hidden tests. For everything else, tick the marking guide under each part, counting only what you actually wrote.${r.typed?` You wrote it on paper in ${Math.round((r.typed-r.start)/60000)} minutes.`:''}</p>`+m.qs.map(q=>`<div class="mq"><div class="mq-h"><span>Problem ${q.n}${q.title?' · '+esc(q.title):''}</span><span>${q.parts.reduce((s,p,pi)=>s+((r.auto[q.n+'.'+pi])||0)+(p.r||[]).reduce((t,x,i)=>t+((r.rub[q.n+'.'+pi]||[])[i]?x[1]:0),0),0)} / ${mqPts(q)}</span></div>${q.q?`<div class="stem">${q.q}</div>`:''}${q.defs?defsBlock(q):''}${q.parts.map((p,pi)=>partUI(q,p,pi,r,true)+(p.r?`<ul class="rubric">${p.r.map((x,i)=>`<li><input type="checkbox" data-p="${q.n}.${pi}" data-i="${i}" ${(r.rub[q.n+'.'+pi]||[])[i]?'checked':''}><label>${esc(x[0])} <span class="pts">${x[1]}</span></label></li>`).join('')}</ul><div class="row-btns" data-aim="${q.n}.${pi}" hidden><button class="btn" data-aimb>Mark this part with AI</button></div><div class="aibox"></div>`:'')).join('')}</div>`).join('')+`<div class="row-btns"><button class="btn" id="mexit2">← Back to mock exams</button></div>`;
 $$('.mq',pane).forEach((el,i)=>{const q=m.qs[i];if(q)reportUI(el,{id:'mock'+k+q.n,q:''},'mock'+k+'.'+q.n,`${m.title}, problem ${q.n}${q.title?' ('+q.title+')':''}`);});
 $$('.rubric input',pane).forEach(c=>c.onchange=()=>{const key=c.dataset.p;r.rub[key]=r.rub[key]||[];r.rub[key][+c.dataset.i]=c.checked;r.score=mockScore(k);$('#mscore').textContent=`${r.score} / ${tot}`;save();});
 aiCheck().then(ok=>{if(!ok)return;$$('[data-aim]',pane).forEach(row=>{row.hidden=false;const key=row.dataset.aim;const [qn,pi]=key.split('.');const q=m.qs.find(x=>String(x.n)===qn),p=q&&q.parts[+pi];const box=row.nextElementSibling;
  $('[data-aimb]',row).onclick=()=>aiMarkRubric(box,Object.assign({},p,{q:(q.q||'')+' '+(p.q||'')}),r.ans[key]||'',met=>{$$(`.rubric input[data-p="${key}"]`,pane).forEach(c=>{const m2=met[+c.dataset.i];if(c.checked!==m2){c.checked=m2;c.dispatchEvent(new Event('change'));}});});});});
 $('#mexit').onclick=$('#mexit2').onclick=()=>renderMock();
 $('#mretake').onclick=e=>confirm2(e.currentTarget,()=>{S.mock[k]=null;delete S.mock[k];save();mockStart(pane,k);},'Tap again: clears answers');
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
 pane.innerHTML=`<div class="bar"><div class="phead"><h2>Flashcards</h2><p class="small">${CARDS.length} cards on the stepping rules, what built-ins produce, error cases, contract types and templates. Good for ten spare minutes.</p></div><span class="progress">${due.length} to go · ${learned} of ${pool.length} learned</span></div><div class="chips"><button class="chip" data-f="all" aria-pressed="${CP.f==='all'}">All<span class="n">${CARDS.length}</span></button>${CORE.map(u=>{const n=CARDS.filter(c=>c.t===u.id).length;return n?`<button class="chip" data-f="${u.id}" aria-pressed="${CP.f===u.id}">L${u.lec}. ${esc(u.short)}<span class="n">${n}</span></button>`:'';}).join('')}</div>
 ${c?`<div class="card" id="card" tabindex="0" role="button" aria-label="Flip card"><div class="meta"><span class="tag">L${UNIT(c.t).lec}</span><span class="side">${CP.flip?'Answer':'Prompt'}</span><span class="num">${CP.i+1} of ${deck.length}${due.length?'':' · all done for now, going round again'}</span></div><div class="q">${c.f}</div>${CP.flip?`<div class="a">${c.b}</div>`:'<p class="hint">Answer out loud or on paper, then tap the card to check.</p>'}</div><div class="grade"><button class="btn" id="cprev">←</button><button class="btn again" id="cagain" ${CP.flip?'':'disabled'}>Again</button><button class="btn got" id="cgot" ${CP.flip?'':'disabled'}>Got it</button><button class="btn" id="cnext">→</button></div><p class="keys"><kbd>Space</kbd> flip · <kbd>1</kbd> again · <kbd>2</kbd> got it · <kbd>←</kbd><kbd>→</kbd> move</p>`:'<p class="empty">No cards.</p>'}`;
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

/* ================= READINESS ================= */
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
 installGen();const ms=Object.entries(S.mock).filter(([k,r])=>r&&r.done&&MOCKS[k]).map(([k,r])=>r.score/mockTot(MOCKS[k])).concat((S.genHist||[]).map(h=>h.s/h.t));const mock=ms.length?Math.max(...ms):0;
 let pct=Math.round(100*(perf*0.35+learn*0.15+skills*0.2+mock*0.3));if(!ms.length)pct=Math.min(pct,70);
 return {pct,um,mock,perf,learn,skills,mocks:ms.length,kinds};}
/* ================= HOME ================= */
const firstUndone=(a,b)=>{const xs=UNITS.filter(u=>u.n>=a&&u.n<=b);return (xs.find(u=>!S.done[u.id])||xs[0]).id;};
function goAct(a){const [k,v]=a.split(':');
 if(k==='learn')goLearn(v==='a'?firstUndone(1,6):v==='b'?firstUndone(7,12):v);
 else if(k==='practice'){if(v)goPractice(v);else{PM.mode=null;showTab('practice');}}
 else if(k==='bank'){showTab('practice');openBank(v==='redo'?{st:'redo'}:{k:v});}
 else if(k==='mock')showTab('mock');
 else if(k==='notes')goNotes(v);
 else showTab(k);}
function nextSteps(){
 const R0=readiness();const due=dueList().length;const out=[];
 if(!S.ls.u0)out.push(['Read About the exam','What is on the paper, how it is marked, and the rules the instructors gave. 8 minutes.','learn:u0']);
 if(due)out.push([`Do today's review (${due})`,'Questions you got wrong before, back for another try.','practice:review']);
 const weak=CORE.map((u,i)=>[u,R0.um[i]]).filter(x=>x[0].id!=='u0'&&x[1]<70&&!S.done[x[0].id]);
 const firstW=weak[0];
 if(firstW)out.push([`L${firstW[0].lec}: ${firstW[0].short}`,`${firstW[1]}% so far. ${firstW[0].p==='must'?'Heavily tested.':firstW[0].p==='light'?'Lighter on the exam.':'Easy marks.'} It's the next lecture in order.`,'learn:'+firstW[0].id]);
 weak.filter(x=>x!==firstW&&x[0].p==='must').sort((a,b)=>a[1]-b[1]).slice(0,2).forEach(([u,m])=>out.push([`L${u.lec}: ${u.short}`,`${m}% so far. Heavily tested.`,'learn:'+u.id]));
 [['mc','Multiple-choice sprint','Question 1 is 17 multiple choice, 34 of the 77 marks.','practice:sprint'],['step','Stepping in exam format','Stepping was a full question on the sample.','bank:step'],['code','Write the function','Most of the written marks are code.','bank:code'],['tests','Write the tests','The sample asked for a full set of tests.','bank:tests']].forEach(([k,n,d,a])=>{if(R0.kinds[['mc','val','step','code','tests'].indexOf(k)]<0.5)out.push([n,d,a]);});
 if(!Object.values(S.mock).some(r=>r.done)&&R0.pct>=30)out.push(['Write a mock exam on paper','110 minutes, no notes. Then type your answers in to mark it.','mock']);
 if(!out.length)out.push(['Write another mock exam','You have covered everything. Full papers are the best use of the time left.','mock']);
 return out;}
function renderHome(){
 const pane=$('#pane-home');const R0=readiness();const ms=EXAM.start-Date.now();
 const hrs=Math.max(0,Math.floor(ms/3.6e6)),dd=Math.floor(hrs/24);
 const when=ms<=0?`Written for the ${EXAM.term} midterm`:dd>=1?`${dd} day${dd>1?'s':''}, ${hrs%24} hour${hrs%24===1?'':'s'} to go`:`${hrs} hour${hrs===1?'':'s'}, ${Math.max(0,Math.floor(ms/6e4)%60)} min to go`;
 const steps=nextSteps();const nx=steps[0];
 const lp=S.lpos&&UNIT(S.lpos.u)&&S.lpos.u!=='u0'?UNIT(S.lpos.u):null;
 const fresh0=!Object.keys(S.pr).length&&!Object.keys(S.ls).length;
 const tally={};Object.entries(S.err).forEach(([id,a])=>{if(BYID[id])a.forEach(k=>tally[k]=(tally[k]||0)+1);});
 const fixes=ERR.filter(e=>tally[e[0]]).sort((a,b)=>tally[b[0]]-tally[a[0]]);
 const got=BANK.filter(b=>S.pr[b.id]==='got').length,due=dueList().length,sp=S.sprint.slice(-5);
 pane.innerHTML=`<div class="hm-hero"><div class="hm-box"><p class="hm-when">CS 135 midterm · ${esc(EXAM.when)} · ${esc(EXAM.time)}</p><p class="hm-big">${when}</p><p class="small" style="margin:0">${ms>0?`${esc(EXAM.coverage)}, ${EXAM.marks} marks, ${EXAM.minutes} minutes, no aids. Your room is on Odyssey.`:`This site follows the ${esc(EXAM.term)} lectures and exam rules. If you're in a later term, check your own exam's dates, coverage and allowed constructs on the course website and Piazza.`}</p><div class="row-btns"><button class="btn" data-act="learn:u0">About the exam</button>${lp?`<button class="btn" data-act="learn:${lp.id}">Back to L${esc(lp.lec)}: ${esc(lp.short)}</button>`:''}</div></div>
 <div class="hm-box hm-next"><p class="hm-when">${fresh0?'Start here':'Next up'}</p><b style="font-size:19px">${esc(nx[0])}</b><span class="small">${esc(nx[1])}</span><button class="btn primary" data-act="${nx[2]}">${fresh0?'Start':'Go'} →</button></div></div>
 ${fresh0?`<p class="hm-h">How this site works</p><div class="howto"><div><b>Lessons</b><span class="small">One per lecture, L01 to L12. Read the lesson, step through the worked examples, answer the quick check, then do the practice. Starting from zero? Go in order.</span></div><div><b>Practice</b><span class="small">${BANK.length} questions sorted by the part of the paper they train. Steps are checked as you type them, and code is run against hidden tests.</span></div><div><b>Mock exams</b><span class="small">Three full papers in the Fall 2026 layout, and a button that builds a new one from the question bank whenever you want another. Write at least one on paper with the clock running.</span></div><div><b>Flashcards and Notes</b><span class="small">Rules, built-ins and templates for short gaps, and a printable summary to read the day before.</span></div><div><b>Scratchpad</b><span class="small">Run any Beginning Student code and watch it step. Useful when you're not sure what something does.</span></div><div><b>Your progress</b><span class="small" id="syncNote">${esc(syncNote)}</span></div></div>`:''}
 ${steps.length>1?`<p class="hm-h">Also worth doing</p><div class="mrows">${steps.slice(1,6).map((t,i)=>`<button class="mrow" data-act="${t[2]}"><span class="mrow-h"><b>${esc(t[0])}</b><span class="mpct">→</span></span><span class="msub">${esc(t[1])}</span></button>`).join('')}</div>`:''}
 <p class="hm-h">How ready you are</p><div class="pg-hero"><div class="pg-ready"><span class="pg-l">Readiness</span><span class="pg-big">${R0.pct}%</span><div class="meter"><i style="width:${R0.pct}%"></i></div><details class="hm-more"><summary>How this is worked out</summary><p class="small">It's based on your results. Practice questions by lecture: ${Math.round(R0.perf*100)}% (35% of the score). Best mock exam: ${R0.mocks?Math.round(R0.mock*100)+'%':'none yet'} (30%). Each kind of question, from multiple choice to tests: ${Math.round(R0.skills*100)}% (20%). Lessons and quick checks: ${Math.round(R0.learn*100)}% (15%).${!R0.mocks?' It stays at 70% or lower until you finish a mock exam.':''}</p></details>${fresh0?'':`<p class="small" id="syncNote">${esc(syncNote)}</p>`}</div><div class="pg-kpis"><div class="tile"><span class="tile-v">${Object.keys(S.done).filter(k=>UNIT(k)&&k!=='u0').length}/${CORE.length-1}</span><span class="tile-s">lectures done</span></div><div class="tile"><span class="tile-v">${got}</span><span class="tile-s">questions right</span></div><div class="tile"><span class="tile-v">${due}</span><span class="tile-s">due for review</span></div><div class="tile"><span class="tile-v">${sp.length?sp.map(x=>x.s).join(', '):'none yet'}</span><span class="tile-s">recent MC sprints (out of 17)</span></div></div></div>
 ${fixes.length?`<p class="hm-h">Your most common mistakes</p><p class="small">From the tags you added on questions you missed.</p><div class="mrows">${fixes.map((e,i)=>`<button class="mrow" data-fix="${i}"><span class="mrow-h"><b>${esc(e[1])}</b><span class="mpct">${tally[e[0]]}×</span></span><span class="msub">${esc(e[2])} →</span></button>`).join('')}</div>`:''}
 <details class="hm-more"><summary>Progress by lecture</summary><div class="mrows" style="margin-top:8px">${CORE.map((u,i)=>`<button class="mrow" data-u="${u.id}"><span class="mrow-h"><b>${u.id==='u0'?'':'L'+u.lec+'. '}${esc(u.short)}</b>${S.done[u.id]?'<span class="st got">done</span>':''}<span class="mpct">${R0.um[i]}%</span></span><span class="meter2"><i style="width:${R0.um[i]}%"></i></span><span class="msub">${unitBank(u.id).length} questions · ${u.p==='must'?'heavily tested':u.p==='light'?'less weight':'easy marks'}</span></button>`).join('')}</div></details>
 <div class="row-btns" style="margin-top:22px"><button class="btn again" id="preset">Reset all progress</button></div>`;
 $$('[data-act]',pane).forEach(b=>b.onclick=()=>goAct(b.dataset.act));
 $$('[data-u]',pane).forEach(b=>b.onclick=()=>goLearn(b.dataset.u,0));
 $$('[data-fix]',pane).forEach(b=>b.onclick=()=>{const f=fixes[+b.dataset.fix][3];f();});
 $('#preset').onclick=e=>confirm2(e.currentTarget,()=>{const th=S.theme;S=fresh();S.theme=th;save();renderHome();},'Tap again to erase everything');}

/* ---------- start ---------- */
applyTheme();updateTopBar();
(()=>{const [t,sub]=(location.hash||'').slice(1).split('/');
 if(t==='practice'&&sub&&['review','mixed','bank','sprint'].includes(sub)){PM.mode=sub;}
 if(t==='learn'&&sub&&UNIT(sub)){LP.u=sub;LP.step=0;}
 if(t==='notes'&&sub){goNotes(sub);return;}
 installGen();
 if(t==='mock'&&sub&&MOCKS[sub]){showTab('mock');return;}
 showTab(TABS.includes(t)?t:'home');})();
