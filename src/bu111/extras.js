/* ---------- cram sheet links + print, continue reading ---------- */
document.querySelectorAll("#n-cram [data-go], #n-start [data-go]").forEach(a=>a.onclick=e=>{e.preventDefault(); goNotes(a.dataset.go)});
if($("cramPrint")) $("cramPrint").onclick=()=>{let pc=$("printCram"); if(!pc){pc=document.createElement("div"); pc.id="printCram"; document.body.appendChild(pc)}
  pc.innerHTML=$("n-cram").innerHTML; document.body.classList.add("print-cram"); setTimeout(()=>window.print(),50)};
addEventListener("afterprint",()=>document.body.classList.remove("print-cram"));
(function(){
  const SKIP=new Set(["n-start","n-cram"]);
  setInterval(()=>{ if(document.hidden||$("paneNotes").hidden||!activeId||SKIP.has(activeId)) return;
    const sec=$(activeId); if(!sec) return; store.set("bu111-resume",{id:activeId,off:Math.max(0,Math.round(scrollY-(sec.getBoundingClientRect().top+scrollY))),at:Date.now()}) },4000);
  function renderResume(){
    const box=$("resumeBox"); if(!box) return; const r=store.get("bu111-resume",null);
    if(!r||!$(r.id)){box.hidden=true;return}
    const name=$(r.id).dataset.nav||r.id; box.hidden=false;
    box.innerHTML=`<span class="small">You were reading <b>${esc(name)}</b>.</span><button class="btn primary mini" type="button">Continue where you left off →</button>`;
    box.querySelector("button").onclick=()=>{goNotes(r.id); setTimeout(()=>scrollBy(0,r.off),60)};
  }
  const rf=renderFocus; renderFocus=function(){rf(); renderResume()};
  renderResume();
})();
