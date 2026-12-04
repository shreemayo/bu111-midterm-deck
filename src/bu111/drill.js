/* ---------- TVM setup drill: choose the formula and the rate method, fast ---------- */
(function(){
  const OPTS=["FV of a single amount","PV of a single amount","FV of an ordinary annuity","FV of an annuity due","PV of an ordinary annuity","PV of an annuity due","PV of a perpetuity","NPV: PV each cash flow and add","Bond price: PV OA (coupons) + PV SA (face)"];
  const KEYS=["sa_fv","sa_pv","oa_fv","ad_fv","save_pmt","loan_pmt","pv_oa","ad_pv","perp","npv","bond"];
  const strip=h=>h.replace(/<sup>(.*?)<\/sup>/g,"^$1").replace(/<[^>]+>/g,"");
  function answer(key,pr){
    if(key==="npv") return 7; if(key==="bond") return 8;
    const s=strip(pr.sol[0]);
    const order=[[/perpetuity/,6],[/PV of an annuity due/,5],[/FV of an annuity due/,3],[/PV of an ordinary annuity/,4],[/FV of an ordinary annuity/,2],[/PV of a single amount/,1],[/FV of a single amount/,0]];
    for(const [re,i] of order) if(re.test(s)) return i; return -1;
  }
  let st={n:0,ok:0,streak:0,best:+(store.get("bu111-drillbest",0))||0}, cur=null, step=0;
  const box=$("tvDrill");
  function next(){
    for(let tries=0;tries<20;tries++){const key=KEYS[Math.floor(Math.random()*KEYS.length)]; const pr=TVM.G[key].gen(); const a=answer(key,pr); if(a>=0){cur={key,pr,a,eff:/effective rate/i.test(pr.sol.map(strip).join(" ")),rateQ:!["perp","npv"].includes(key)};break}}
    step=0; render();
  }
  function head(){return `<div class="dr-h"><span class="side">Setup drill</span><span class="small">${st.ok}/${st.n} right · streak ${st.streak} · best ${st.best}</span><button class="btn mini" type="button" id="drBack">Back to full problems</button></div>`}
  function render(){
    const {pr}=cur;
    let h=head()+`<p class="scenario">${pr.text}</p>`;
    if(step===0){h+=`<p class="dr-q"><b>1. Which formula sets this up?</b> <span class="small">(don't calculate)</span></p><div class="opts dr-o">${OPTS.map((o,i)=>`<button class="opt" type="button" data-i="${i}"><b>${i+1}</b><span>${o}</span></button>`).join("")}</div>`}
    else if(step===1){h+=`<p class="dr-ok">✓ ${OPTS[cur.a]}</p><p class="dr-q"><b>2. How do you get r?</b></p><div class="opts dr-o"><button class="opt" type="button" data-r="0"><b>1</b><span>Divide: r = annual rate ÷ periods a year (compounding matches payments)</span></button><button class="opt" type="button" data-r="1"><b>2</b><span>Effective rate line: compounding ≠ payments</span></button></div>`}
    else {h+=`<div class="note dr-sol">${pr.sol.slice(0,cur.key==="npv"?1:2).map(x=>`<p>${x}</p>`).join("")}</div><div class="row-btns"><button class="btn primary" type="button" id="drNext">Next scenario →</button><button class="btn" type="button" id="drSolve">Solve this one fully</button></div>`}
    box.innerHTML=h;
    $("drBack").onclick=()=>toggle(false);
    box.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>pickF(+b.dataset.i,b));
    box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>pickR(+b.dataset.r,b));
    if(step===2){$("drNext").onclick=next; $("drNext").focus(); $("drSolve").onclick=()=>{toggle(false); TVM.show(cur.key,cur.pr)}}
  }
  function score(ok){st.n++; if(ok){st.ok++;st.streak++; if(st.streak>st.best){st.best=st.streak;store.set("bu111-drillbest",st.best)}} else st.streak=0}
  function pickF(i,b){
    const ok=i===cur.a;
    if(!ok){score(false); box.querySelectorAll("[data-i]").forEach(x=>{x.disabled=true; if(+x.dataset.i===cur.a)x.classList.add("right")}); b.classList.add("wrong");
      const why=document.createElement("div"); why.className="note dr-sol"; why.innerHTML=`<p>${cur.pr.sol[0]}</p><div class="row-btns"><button class="btn primary" type="button" id="drNext2">Next scenario →</button></div>`; box.appendChild(why); $("drNext2").onclick=next; $("drNext2").focus(); return}
    if(cur.rateQ){step=1; render()} else {score(true); step=2; render()}
  }
  function pickR(r,b){
    const ok=(r===1)===cur.eff; score(ok);
    if(!ok){box.querySelectorAll("[data-r]").forEach(x=>{x.disabled=true; if((+x.dataset.r===1)===cur.eff)x.classList.add("right")}); b.classList.add("wrong")}
    step=2; render();
    if(!ok){const p=document.createElement("p"); p.className="dr-bad"; p.textContent="Rate method was wrong: check whether compounding matches the payment frequency."; box.querySelector(".dr-sol").prepend(p)}
  }
  function toggle(on){
    box.hidden=!on; ["tvBox","tvCats","tvStats"].forEach(id=>{const e=$(id); if(e) e.hidden=on});
    $("tvDrillBtn").setAttribute("aria-pressed",on);
    if(on){ if(!cur) next(); else render(); box.scrollIntoView({block:"start",behavior:smooth()}) }
  }
  $("tvDrillBtn").onclick=()=>toggle(box.hidden);
  document.addEventListener("keydown",e=>{
    if(box.hidden||$("paneTVM").hidden||e.metaKey||e.ctrlKey||e.altKey||["TEXTAREA","INPUT"].includes(e.target.tagName)) return;
    const n=parseInt(e.key,10); if(n>=1&&n<=9){const b=box.querySelector(`[data-i="${n-1}"]:not(:disabled), [data-r="${n-1}"]:not(:disabled)`); if(b){e.preventDefault(); b.click()}}
  });
})();
