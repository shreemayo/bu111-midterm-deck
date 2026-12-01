$("pRand").onclick=()=>{const pool=pset==="scen"?PRACTICE:LQ;const un=pool.filter(p=>marked[p.id]==null&&p!==cur);const pk=(un.length?un:pool.filter(p=>p!==cur));cur=pk[Math.floor(Math.random()*pk.length)];if(cur.kind==="lq"){lqTopic=cur.topic;store.set("bu111-lqtopic",lqTopic);lqChips()}store.set("bu111-pq",cur.id);plist();showQ();$("qpanel").scrollIntoView({block:"start"})};
/* hint ladder: 1 = which models to use, 2 = how to start each point, then the model answer */
let hintLv=0;
$("hintBtn").onclick=()=>{
  hintLv++; const m=$("model"); const ts=topicsOf(cur);
  if(hintLv===1){m.innerHTML=`<span class="side">Hint 1 of 2 · which models?</span><p>This question uses <b>${ts.map(esc).join("</b>, <b>")}</b>. ${cur.kind==="lq"?"Open the slide terms above and pick the ones that fit.":"Name the model in your answer, then apply it to the scenario's details."}</p>`;$("hintBtn").textContent="Hint 2"}
  else if(hintLv===2){m.innerHTML=cur.kind==="lq"?`<span class="side">Hint 2 of 2 · how to start</span><p>Start from the cards that answer it:</p><ul>${refCards(cur).filter(c=>c.t===cur.topic).slice(0,6).map(c=>`<li>${esc(c.q)}</li>`).join("")}</ul>`:`<span class="side">Hint 2 of 2 · how to start each point</span>`+cur.parts.map(x=>`<div><h4>${x[0]}) ${x[2]} mark${x[2]>1?"s":""}</h4><ul>${x[3].map(pt=>`<li>${esc(pt.split(/[:,;(]/)[0].split(" ").slice(0,5).join(" "))}…</li>`).join("")}</ul></div>`).join("");$("hintBtn").textContent="Hide hints"}
  else {hintLv=0;m.hidden=true;$("hintBtn").textContent="Hint";return}
  m.hidden=false;
};
