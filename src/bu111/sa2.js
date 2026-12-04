/* ---------- short answers: groups that match the final, and a timed mock of the written section ---------- */
const SA_GROUPS=[["past","Past finals & reviews"],["final","Final-style"],["applied","Longer cases"]];
const SA_INTRO={
  past:"Questions asked on earlier BU111 finals: four recalled by students from the Fall 2025 final, four from an older final, and three from the SI final review. They're short and direct, and they name the concept, so expect the same format on December 12.",
  final:"Written to match the final: direct questions that name the concept, split into parts worth 1 to 4 marks, about 5 to 7 marks each. Together they cover every short-answer topic in the exam guide.",
  applied:"Longer cases with a scenario to apply. The final's short answers are shorter, but these are good practice for linking a topic to the Diamond-E, Five Forces and KSFs."};
let pgrp=store.get("bu111-pgrp","past"); if(!SA_GROUPS.some(g=>g[0]===pgrp)) pgrp="past";
let saMock=store.get("bu111-samock",null), saTimer=null;
if(saMock&&!(saMock.ids||[]).every(id=>PRACTICE.some(p=>p.id===id))) saMock=null;
const saList=()=>saMock?saMock.ids.map(id=>PRACTICE.find(p=>p.id===id)):PRACTICE.filter(p=>p.set===pgrp);
(function(){
  const chips=document.createElement("div"); chips.className="chips"; chips.id="saGroups"; chips.setAttribute("role","group"); chips.setAttribute("aria-label","Short-answer group");
  $("lqTopics").after(chips);
  const bar=document.createElement("div"); bar.id="saMock"; bar.className="samock"; bar.hidden=true; chips.after(bar);
  const b=document.createElement("button"); b.className="btn primary"; b.type="button"; b.id="saMockBtn"; b.textContent="Mock written section: 3 questions, 17 marks";
  $("pRand").before(b); b.onclick=startSaMock;
})();
function saChips(){
  const box=$("saGroups"); box.innerHTML="";
  SA_GROUPS.forEach(([k,lab])=>{const n=PRACTICE.filter(p=>p.set===k).length; if(!n) return;
    const b=document.createElement("button"); b.className="chip"; b.type="button"; b.setAttribute("aria-pressed",k===pgrp);
    b.innerHTML=`<span>${lab}</span><span class="n">${n}</span>`;
    b.onclick=()=>{pgrp=k; store.set("bu111-pgrp",k); const l=saList(); if(!l.includes(cur)){cur=l[0]; store.set("bu111-pq",cur.id)} setPset("scen")};
    box.appendChild(b)});
}
setPset=function(s){
  pset=s; store.set("bu111-pset",s);
  $("setScen").setAttribute("aria-selected",s==="scen"); $("setLect").setAttribute("aria-selected",s==="lect");
  $("lqTopics").hidden=s!=="lect"; $("saGroups").hidden=s!=="scen"||!!saMock;
  $("setIntro").textContent=s==="scen"?(saMock?"":SA_INTRO[pgrp]):`All ${LQ.length} "Questions to think about" from the end of every lecture deck. The final exam guide lists them as prep, and past students call them the best practice for the short answers. "Show related flashcards" lists the cards that answer each one.`;
  $("setIntro").hidden=s==="scen"&&!!saMock;
  const list=s==="scen"?saList():LQ.filter(x=>x.topic===lqTopic);
  if(!list.includes(cur)){cur=list[0]; store.set("bu111-pq",cur.id)}
  saChips(); lqChips(); plist(); showQ(); renderSaMock();
};
plist=function(){
  $("plist").innerHTML="";
  const list=pset==="scen"?saList():LQ.filter(x=>x.topic===lqTopic);
  list.forEach((p,i)=>{
    const b=document.createElement("button"); b.className="pitem"; b.setAttribute("aria-pressed",p.id===cur.id);
    const label=p.kind==="lq"?esc(p.q.length>90?p.q.slice(0,88)+"…":p.q):esc(p.title);
    const sub=p.kind==="lq"?esc(p.deck):`${esc(p.topics)} · ${maxOf(p)} marks`;
    const done=saMock&&pset==="scen"?(saMock.done[p.id]!=null?`<span class="done">Marked: ${saMock.done[p.id]}/${maxOf(p)}</span>`:""):(marked[p.id]!=null?`<span class="done">Last mark: ${marked[p.id]}/${maxOf(p)}</span>`:"");
    b.innerHTML=`<span><b>Q${i+1}.</b> ${label}</span><small>${sub}</small>${done}`;
    b.onclick=()=>{cur=p; store.set("bu111-pq",p.id); plist(); showQ()};
    $("plist").appendChild(b);
  });
};
$("pRand").onclick=()=>{
  if(pset==="scen"&&saMock) return;
  const pool=pset==="scen"?saList():LQ; const un=pool.filter(p=>marked[p.id]==null&&p!==cur); const pk=un.length?un:pool.filter(p=>p!==cur);
  cur=pk[Math.floor(Math.random()*pk.length)];
  if(cur.kind==="lq"){lqTopic=cur.topic; store.set("bu111-lqtopic",lqTopic); lqChips()}
  store.set("bu111-pq",cur.id); plist(); showQ(); $("qpanel").scrollIntoView({block:"start"});
};
/* a mock written section: one technology question, one Ansoff or international question, one from the other topics, about 17 marks */
function pickSaMock(){
  const pool=PRACTICE.filter(p=>p.set!=="applied"), top=p=>p.topics.split(/,\s*/)[0];
  const A=pool.filter(p=>top(p)==="Technology"), B=pool.filter(p=>["Ansoff Matrix","Globalization & Entry"].includes(top(p))), C=pool.filter(p=>!["Technology","Ansoff Matrix","Globalization & Entry"].includes(top(p)));
  const pref=a=>{const u=a.filter(p=>marked[p.id]==null); return u.length>=2?u:a};
  let best=null;
  for(let t=0;t<500;t++){const q=[A,B,C].map(a=>{const x=pref(a); return x[Math.floor(Math.random()*x.length)]}); const d=Math.abs(q.reduce((s,p)=>s+maxOf(p),0)-17); if(!best||d<best.d) best={q,d}; if(!d) break}
  return shuf(best.q);
}
function startSaMock(){
  const q=pickSaMock(), tot=q.reduce((s,p)=>s+maxOf(p),0);
  saMock={ids:q.map(p=>p.id),start:Date.now(),mins:Math.round(tot*2.2),tot,done:{}}; store.set("bu111-samock",saMock);
  q.forEach(p=>{delete drafts[p.id]}); store.set("bu111-drafts",drafts);
  cur=q[0]; store.set("bu111-pq",cur.id); setPset("scen");
  setTimeout(()=>$("saMock").scrollIntoView({block:"start",behavior:smooth()}),30);
}
function endSaMock(){saMock=null; store.set("bu111-samock",null); clearInterval(saTimer); setPset("scen")}
function renderSaMock(){
  const bar=$("saMock"); clearInterval(saTimer);
  $("saMockBtn").hidden=pset!=="scen"||!!saMock; $("pRand").hidden=pset==="scen"&&!!saMock;
  if(!saMock||pset!=="scen"){bar.hidden=true; return}
  bar.hidden=false;
  const qs=saList(), n=qs.filter(p=>saMock.done[p.id]!=null).length, got=qs.reduce((s,p)=>s+(saMock.done[p.id]||0),0);
  if(n===qs.length){
    const pct=Math.round(got/saMock.tot*100), took=Math.round(((saMock.end||Date.now())-saMock.start)/60000);
    if(!saMock.end){saMock.end=Date.now(); store.set("bu111-samock",saMock)}
    bar.innerHTML=`<div class="samock-h"><b>Mock written section done</b><span class="num">${got} / ${saMock.tot} · ${pct}%</span></div>
      <p class="small">${took} min used of the suggested ${saMock.mins}. ${pct>=75?"That's exam-ready for these topics.":pct>=50?"Open each question's model answer and add the points you missed to your notes.":"Read the model answers, then reread those topics' notes before trying another mock."} The keyword check is strict about slide wording, so use <b>Mark with AI (free)</b> for a closer read of any answer.</p>
      <ul class="small samock-l">${qs.map(p=>`<li>${esc(p.title)}: ${saMock.done[p.id]}/${maxOf(p)}</li>`).join("")}</ul>
      <div class="row-btns"><button class="btn primary" type="button" id="saAgain">New mock</button><button class="btn" type="button" id="saEnd">Back to all questions</button></div>`;
    $("saAgain").onclick=startSaMock; $("saEnd").onclick=endSaMock; return;
  }
  bar.innerHTML=`<div class="samock-h"><b>Mock written section</b><span class="num" id="saClock"></span></div>
    <p class="small">${qs.length} questions · ${saMock.tot} marks, like the 17-mark short-answer part of the final · suggested time ${saMock.mins} min (about 2 minutes a mark). Answer each one without notes, then check it with the button under the answer box. Marked so far: ${n} of ${qs.length}${n?` (${got} marks)`:""}.</p>
    <div class="row-btns"><button class="btn" type="button" id="saEnd">End mock</button></div>`;
  $("saEnd").onclick=endSaMock;
  const tick=()=>{const el=$("saClock"); if(!el){clearInterval(saTimer); return} const s=Math.floor((Date.now()-saMock.start)/1000), left=saMock.mins*60-s;
    el.textContent=left>=0?`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")} left`:`${Math.floor(-left/60)} min over`; el.classList.toggle("late",left<0)};
  tick(); saTimer=setInterval(tick,1000);
}
{const _sf=showFeedback; showFeedback=function(r,p){
  if(saMock&&!saMock.end&&saMock.ids.includes(p.id)){saMock.done[p.id]=Math.min(Number(r.total)||0,maxOf(p)); store.set("bu111-samock",saMock)}
  _sf(r,p); if(saMock&&pset==="scen") renderSaMock();
}}
