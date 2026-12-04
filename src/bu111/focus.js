/* ---------- focus: where the marks are x how ready you are ---------- */
const SHARE={"TVM":20,"Investments":8,"Technology":8,"Globalization & Entry":7,"Ansoff Matrix":6,"Political & Ownership":6,"Social & Demographics":6,"Estimation":5};
function focusList(){
  return NEW_T.map(t=>{const m=mastery(t); return {...m,share:SHARE[t]||4,stake:(SHARE[t]||4)*(1-m.score)}}).sort((a,b)=>b.stake-a.stake);
}
function focusAct(m){
  if(!m.read&&m.mins<4) return {t:`Read the ${m.t} notes`,go:()=>goNotes(SEC_OF[m.t])};
  if(m.t==="TVM"&&m.n<20) return {t:"Do 10 problems in the TVM lab",go:()=>showTab("tvm")};
  if(m.n<6) return {t:`Quick check: 10 ${m.t} questions`,go:()=>startSmartMC(m.t,10)};
  if(m.acc<.8) return {t:`Practise the ${m.t} questions you miss`,go:()=>startSmartMC(m.t,10)};
  return {t:`Flashcards: ${m.t}`,go:()=>startSmartCards(m.t)};
}
function renderFocus(){
  const box=$("focusBox"); if(!box) return;
  const fl=focusList(), tot=Object.values(SHARE).reduce((a,b)=>a+b,0), secured=fl.reduce((a,m)=>a+m.share*m.score,0);
  box.innerHTML=`<div class="fx-h"><span class="fx-hd">Your focus right now</span><span class="small">About ${Math.round(secured)} of ${tot} topic marks look secure so far. The list ranks topics by marks still at stake: exam weight × how much you still have to learn.</span></div>`+
    `<ol class="fx-l">${fl.map((m,i)=>`<li class="${i<3?"fx-top":""}"><span class="fx-t"><span class="fx-n">${esc(m.t)}</span><span class="small">~${m.share} marks · ${level(m.score)} (${pct(m.score)})</span></span><span class="fx-bar" role="img" aria-label="${Math.round(m.stake)} marks at stake"><i style="width:${(100*m.stake/20).toFixed(1)}%"></i></span><span class="fx-s">${Math.round(m.stake)} at stake</span>${i<3?`<button class="btn fx-go" type="button" data-i="${i}"></button>`:""}</li>`).join("")}</ol>`;
  box.querySelectorAll(".fx-go").forEach(b=>{const a=focusAct(fl[+b.dataset.i]); b.textContent=a.t+" →"; b.onclick=a.go});
}
