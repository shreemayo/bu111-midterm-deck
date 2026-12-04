/* ---------- MC upgrades: "not sure" flag, exam conditions, keyboard ---------- */
let mcUnsure=false, mcEx=null;
function mcSetUnsure(v){mcUnsure=v; const b=$("mcUnsure"); b.setAttribute("aria-pressed",v); b.textContent=mcEx?(v?"Flagged":"Flag for review"):(v?"Not sure ✓":"Not sure")}
$("mcUnsure").onclick=()=>{ if(mcEx){mcEx.flag[mcI]=!mcEx.flag[mcI]; mcSetUnsure(mcEx.flag[mcI]); mcGrid()} else if(!mcAnswered) mcSetUnsure(!mcUnsure) };
mcStart=function(set,exam){
  if(!set.length){$("mcScore").textContent="No questions in this set yet.";return}
  if(mcEx&&mcEx.timer) clearInterval(mcEx.timer);
  mcSet=set.map(q=>({q,order:shuf([0,1,2,3])})); mcI=0; mcRight=0; mcLog=[];
  mcEx=exam?{ans:Array(set.length).fill(null),flag:Array(set.length).fill(false),start:Date.now(),dur:exam*60e3,armed:false,timer:null}:null;
  $("mcCard").hidden=false; $("mcDone").hidden=true; $("mcCard").classList.toggle("exam",!!mcEx); $("mcExamNav").hidden=!mcEx;
  if(mcEx){mcEx.timer=setInterval(mcTick,1000)}
  mcShow();
};
function mcLeft(){return Math.max(0,mcEx.dur-(Date.now()-mcEx.start))}
function mcTick(){
  if(!mcEx) return; const ms=mcLeft(), m=Math.floor(ms/60e3), s=Math.floor(ms/1e3)%60;
  const done=mcEx.ans.filter(x=>x!=null).length;
  $("mcProg").textContent=`Question ${mcI+1} of ${mcSet.length} · ${done} answered · ${m}:${String(s).padStart(2,"0")} left`;
  $("mcProg").classList.toggle("late",ms<5*60e3);
  if(ms<=0) mcSubmit(true);
}
function mcGrid(){
  if(!mcEx) return;
  $("mcGrid").innerHTML=mcSet.map((x,i)=>`<button type="button" class="g${mcEx.ans[i]!=null?" a":""}${mcEx.flag[i]?" f":""}${i===mcI?" c":""}" data-i="${i}" aria-label="Question ${i+1}${mcEx.ans[i]!=null?", answered":""}${mcEx.flag[i]?", flagged":""}">${i+1}</button>`).join("");
  $("mcGrid").querySelectorAll("button").forEach(b=>b.onclick=()=>{mcI=+b.dataset.i;mcShow()});
  const un=mcEx.ans.filter(x=>x==null).length;
  $("mcSubmit").textContent=mcEx.armed?(un?`${un} unanswered. Tap again to submit`:"Tap again to submit"):"Submit exam";
}
mcShow=function(){
  const {q,order}=mcSet[mcI]; mcAnswered=false;
  $("mcTag").textContent=mcEx?"Exam conditions":q.t;
  $("mcStem").textContent=q.s; $("mcExp").hidden=true; $("mcNext").hidden=true; $("mcScore").textContent="";
  $("mcOpts").innerHTML="";
  order.forEach((oi,k)=>{const b=document.createElement("button");b.className="opt";b.innerHTML=`<b>${"ABCD"[k]}</b><span>${esc(q.o[oi])}</span>`;b.dataset.oi=oi;
    if(mcEx&&mcEx.ans[mcI]===oi) b.classList.add("sel");
    b.onclick=()=>mcPick(b);$("mcOpts").appendChild(b)});
  if(mcEx){mcSetUnsure(mcEx.flag[mcI]); $("mcPrev").disabled=mcI===0; $("mcFwd").textContent=mcI===mcSet.length-1?"Review grid ↓":"Next →"; mcGrid(); mcTick()}
  else {mcSetUnsure(false); $("mcProg").classList.remove("late"); $("mcProg").textContent=`Question ${mcI+1} of ${mcSet.length} · ${mcRight} right so far`}
};
mcPick=function(b){
  if(mcEx){ mcEx.ans[mcI]=Number(b.dataset.oi); mcEx.armed=false;
    [...$("mcOpts").children].forEach(x=>x.classList.toggle("sel",x===b)); mcGrid(); mcTick(); return }
  if(mcAnswered)return; mcAnswered=true;
  const {q}=mcSet[mcI]; const ok=Number(b.dataset.oi)===q.c, unsure=mcUnsure;
  [...$("mcOpts").children].forEach(x=>{x.disabled=true; if(Number(x.dataset.oi)===q.c)x.classList.add("right")});
  if(!ok){b.classList.add("wrong");mcMissed.add(q.id)}else{mcRight++; if(unsure) mcMissed.add(q.id); else mcMissed.delete(q.id)}
  L.mc(q.id,ok); { const m=L.data.mc[q.id]; if(m){ m.sh=ok&&unsure; } } mcSave(); mcLog.push({q,ok,unsure,pick:Number(b.dataset.oi)});
  $("mcExp").innerHTML=`<b>${ok?(unsure?"Correct, but you weren't sure, so it will come back.":"Correct."):"Not quite."}</b> ${esc(q.e)}`; $("mcExp").hidden=false;
  $("mcNext").hidden=false; $("mcNext").textContent=mcI===mcSet.length-1?"See results":"Next question";
  $("mcProg").textContent=`Question ${mcI+1} of ${mcSet.length} · ${mcRight} right so far`;
  $("mcNext").focus();
};
function mcSubmit(force){
  if(!mcEx) return;
  if(!force&&!mcEx.armed){mcEx.armed=true; mcGrid(); setTimeout(()=>{if(mcEx){mcEx.armed=false;mcGrid()}},4000); return}
  clearInterval(mcEx.timer);
  mcSet.forEach(({q},i)=>{const a=mcEx.ans[i], ok=a===q.c; if(ok){mcRight++;mcMissed.delete(q.id)} else mcMissed.add(q.id);
    L.mc(q.id,ok); { const m=L.data.mc[q.id]; if(m) m.sh=ok&&mcEx.flag[i]; if(ok&&mcEx.flag[i]) mcMissed.add(q.id) }
    mcLog.push({q,ok,unsure:mcEx.flag[i],pick:a})});
  mcSave(); mcEx.used=Date.now()-mcEx.start; mcFinish();
}
$("mcPrev").onclick=()=>{if(mcI>0){mcI--;mcShow()}};
$("mcFwd").onclick=()=>{if(mcI<mcSet.length-1){mcI++;mcShow()} else $("mcGrid").scrollIntoView({block:"center",behavior:"smooth"})};
$("mcSubmit").onclick=()=>mcSubmit(false);
$("mcExam").onclick=()=>{mcMode="mock";mcStart(mockSet(),40)};
mcFinish=function(){
  $("mcCard").hidden=true; const d=$("mcDone"); d.hidden=false;
  if(mcMode==="mock"&&mcSet.length>=30) L.mock(mcRight,mcSet.length);
  const ex=mcEx; mcEx=null; $("mcCard").classList.remove("exam"); $("mcExamNav").hidden=true;
  const by={}; mcLog.forEach(({q,ok})=>{by[q.t]=by[q.t]||[0,0];by[q.t][1]++;if(ok)by[q.t][0]++});
  const wrong=mcLog.filter(x=>!x.ok), shaky=mcLog.filter(x=>x.ok&&x.unsure);
  const optTxt=(q,i)=>i==null?"no answer":esc(q.o[i]);
  const rows=Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);
  d.innerHTML=`<span class="side">${ex?"Exam conditions · results":"Results"}</span><div class="score">${mcRight} / ${mcSet.length}</div>
  ${ex?`<p class="small">Time used: ${Math.floor(ex.used/60e3)} min ${Math.floor(ex.used/1e3)%60} s of 40. On the real final, about 40 minutes for the 30 MC leaves time for the written parts.</p>`:""}
  ${shaky.length?`<p class="small"><b>${shaky.length>1?shaky.length+" right answers were guesses":"1 right answer was a guess"}.</b> ${shaky.length>1?"They stay":"It stays"} in your retry list until you get ${shaky.length>1?"them":"it"} right while sure.</p>`:""}
  <div class="tablewrap"><table class="kt" style="min-width:0"><thead><tr><th>Topic</th><th>Score</th><th></th></tr></thead><tbody>${rows.map(([t,[r,n]])=>`<tr><th>${esc(t)}</th><td>${r} / ${n}</td><td>${r<n?`<button class="btn mini" type="button" data-t="${esc(t)}">Practise</button>`:"✓"}</td></tr>`).join("")}</tbody></table></div>
  ${wrong.length||shaky.length?`<h4 style="margin:6px 0 0">Review</h4>`+[...wrong,...shaky].map(({q,ok,pick})=>`<div class="fbpart"><p><b>${esc(q.s)}</b></p>${ok?`<p class="small">You guessed this one right.</p>`:`<p class="bad">✗ You chose: ${optTxt(q,pick)}</p>`}<p class="ok">✓ ${esc(q.o[q.c])}</p><p class="small">${esc(q.e)}</p></div>`).join(""):`<p>Perfect run.</p>`}
  <div class="row-btns"><button class="btn primary" id="mcAgain">${ex?"New exam-conditions mock":"New mock final"}</button>${wrong.length||shaky.length?'<button class="btn" id="mcRetryW">Retry these</button>':''}</div>`;
  $("mcAgain").onclick=()=>{mcMode="mock";mcStart(mockSet(),ex?40:0)};
  d.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>startSmartMC(b.dataset.t,10));
  if(wrong.length||shaky.length) $("mcRetryW").onclick=()=>{mcMode="missed";mcStart(shuf([...wrong,...shaky].map(x=>x.q)))};
  d.scrollIntoView({block:"start"});
};
document.addEventListener("keydown",e=>{
  if($("paneMC").hidden||$("mcCard").hidden||e.metaKey||e.ctrlKey||e.altKey)return;
  if(["TEXTAREA","INPUT","SELECT"].includes(e.target.tagName))return;
  const k=e.key.toLowerCase(), idx="1234".indexOf(k)>=0?"1234".indexOf(k):"abcd".indexOf(k);
  const opts=$("mcOpts").children;
  if(idx>=0&&opts[idx]){e.preventDefault();mcPick(opts[idx])}
  else if(k==="f"||k==="?"){e.preventDefault();$("mcUnsure").click()}
  else if(mcEx&&k==="arrowright"){e.preventDefault();$("mcFwd").click()}
  else if(mcEx&&k==="arrowleft"){e.preventDefault();$("mcPrev").click()}
  else if(!mcEx&&(k==="enter"||k==="arrowright")&&mcAnswered&&e.target.id!=="mcNext"){e.preventDefault();$("mcNext").click()}
});
mcStart(mockSet());
