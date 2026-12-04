/* ---------- dock: search everything + formula sheet, from any tab ---------- */
(function(){
  const dock=document.createElement("div"); dock.className="dock";
  dock.innerHTML=`<button class="dock-b" type="button" id="dkSearch" title="Search notes, flashcards and questions (key: /)"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Search</span></button><button class="dock-b" type="button" id="dkForm" title="Formula sheet and what to memorize"><span class="fx">f(x)</span><span>Formulas</span></button>`;
  document.body.appendChild(dock);
  const dlg=document.createElement("dialog"); dlg.className="dk-dlg"; document.body.appendChild(dlg);
  const close=()=>{if(dlg.open)dlg.close()};
  dlg.addEventListener("click",e=>{if(e.target===dlg)close()});
  /* ----- search index ----- */
  let IDX=null;
  const norm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/\s+/g," ");
  function build(){
    IDX=[];
    SECS.forEach(sec=>{
      const title=sec.dataset.nav||(sec.querySelector("h2")||{}).textContent||"";
      sec.querySelectorAll("h3, h4, .sl p, .sl li, .dg p, .dg li, .dg .cell, .dg .box, td, .rd p, .rd li, .cx p, .cx li, dd").forEach(el=>{
        if(el.closest(".kws")||el.querySelector("p, li, td")) return;
        const t=el.textContent.replace(/\s+/g," ").trim(); if(t.length<3) return;
        IDX.push({k:"n",sec:title,t,el,s:norm(t)});
      });
    });
    CARDS.forEach(c=>IDX.push({k:"c",sec:c.t,t:c.q,a:c.a,x:c.n,s:norm(c.q+" "+c.a+" "+(c.n||""))}));
    MCQ.forEach(q=>IDX.push({k:"m",sec:q.t,t:q.s,a:q.o[q.c],x:q.e,s:norm(q.s+" "+q.o[q.c]+" "+q.e)}));
    PRACTICE.forEach(p=>IDX.push({k:"p",sec:"Short answers",t:p.title,a:p.scenario,s:norm(p.title+" "+p.scenario+" "+p.parts.map(x=>x.join(" ")).join(" ")),p}));
  }
  const esc2=s=>esc(String(s));
  function hl(text,words){let h=esc2(text); words.forEach(w=>{if(w.length<2)return; const re=new RegExp("("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig"); h=h.replace(re,"<mark>$1</mark>")}); return h}
  function snip(text,words,n=170){const s=text.toLowerCase(); let i=Math.max(0,s.indexOf(words[0])-50); if(i>0){const sp=text.indexOf(" ",i); if(sp>0&&sp-i<20) i=sp+1} const out=text.slice(i,i+n); return (i>0?"… ":"")+out+(i+n<text.length?" …":"")}
  function run(qs){
    const box=dlg.querySelector(".dk-res"); const words=norm(qs).trim().split(" ").filter(Boolean);
    if(!words.length||(words.length===1&&words[0].length<2)){box.innerHTML=`<p class="small dk-tip">Try: <button class="dk-try" type="button">margin call</button> <button class="dk-try" type="button">annuity due</button> <button class="dk-try" type="button">franchising</button> <button class="dk-try" type="button">Gen Z</button> <button class="dk-try" type="button">disruptive</button> <button class="dk-try" type="button">TAM</button></p>`; box.querySelectorAll(".dk-try").forEach(b=>b.onclick=()=>{const i=dlg.querySelector("input");i.value=b.textContent;run(i.value)}); return}
    if(!IDX) build();
    const hits=IDX.filter(x=>words.every(w=>x.s.includes(w)));
    const score=x=>{let s=0; const tl=x.t.toLowerCase(); words.forEach(w=>{if(tl.includes(w))s+=2}); if(tl.startsWith(words[0]))s+=1; if(x.el&&/^H[34]$/.test(x.el.tagName))s+=3; return s-x.t.length/2000};
    const G={n:["In the notes",[]],c:["Flashcards",[]],m:["Multiple choice",[]],p:["Short-answer scenarios",[]]};
    hits.sort((a,b)=>score(b)-score(a)).forEach(x=>G[x.k][1].push(x));
    if(!hits.length){box.innerHTML=`<p class="small">Nothing matches “${esc2(qs)}”. Try fewer or shorter words (e.g. “margin” instead of “margin buying rules”).</p>`;return}
    let h=""; const shown=[];
    for(const k of ["n","c","m","p"]){const [lab,arr]=G[k]; if(!arr.length) continue;
      h+=`<h4 class="dk-g">${lab} <span class="small">${arr.length}</span></h4><ul class="dk-l">`;
      arr.slice(0,k==="n"?10:6).forEach(x=>{const i=shown.push(x)-1;
        if(k==="n") h+=`<li><button type="button" class="dk-hit" data-i="${i}"><span class="dk-sec">${esc2(x.sec)}</span><span>${hl(snip(x.t,words),words)}</span></button></li>`;
        else h+=`<li><details class="dk-hit2"><summary><span class="dk-sec">${esc2(x.sec)}</span><span>${hl(x.t,words)}</span></summary><div class="dk-ans">${k==="p"?hl(snip(x.a,words,400),words)+`<p><button type="button" class="btn mini dk-open" data-i="${i}">Open in Short answers</button></p>`:`<p><b>${k==="m"?"Answer: ":""}${hl(x.a,words)}</b></p>${x.x?`<p class="small">${hl(x.x,words)}</p>`:""}`}</div></details></li>`});
      if(arr.length>(k==="n"?10:6)) h+=`<li class="small dk-more">${arr.length-(k==="n"?10:6)} more. Add a word to narrow it down.</li>`;
      h+=`</ul>`}
    box.innerHTML=h;
    box.querySelectorAll(".dk-hit").forEach(b=>b.onclick=()=>{const x=shown[+b.dataset.i]; close(); showTab("notes");
      if((view==="diagrams"&&!x.el.closest(".dg"))||(view==="slides"&&x.el.closest(".rd,.cx"))) setView("full");
      setTimeout(()=>{x.el.scrollIntoView({behavior:smooth(),block:"center"}); x.el.classList.remove("flash"); void x.el.getBoundingClientRect(); x.el.classList.add("flash"); setTimeout(()=>x.el.classList.remove("flash"),2200)},60)});
    box.querySelectorAll(".dk-open").forEach(b=>b.onclick=()=>{const x=shown[+b.dataset.i]; close(); showTab("practice"); setPset("scen"); cur=PRACTICE.find(q=>q.id===x.p.id)||cur; store.set("bu111-pq",cur.id); plist(); showQ(); setTimeout(()=>$("qpanel").scrollIntoView({block:"start"}),50)});
  }
  function openSearch(){
    dlg.innerHTML=`<form method="dialog" class="dk-top"><input type="search" placeholder="Search notes, flashcards, questions…" aria-label="Search the deck" autocomplete="off"><button class="btn" value="x" aria-label="Close">Close</button></form><div class="dk-res"></div>`;
    const inp=dlg.querySelector("input"); let t=null; inp.oninput=()=>{clearTimeout(t);t=setTimeout(()=>run(inp.value),120)};
    inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const f=dlg.querySelector(".dk-hit");if(f)f.click()}};
    dlg.className="dk-dlg dk-s"; dlg.showModal(); run(""); inp.focus();
  }
  function openForm(){
    const sheet=document.querySelector("#tvSheet tbody"), mem=[...document.querySelectorAll("#notesBody aside.rd")].find(a=>a.textContent.includes("memorize these"));
    dlg.innerHTML=`<form method="dialog" class="dk-top"><h3 style="margin:0">Formula sheet</h3><button class="btn" value="x">Close</button></form>
      <p class="small">The exam gives you these eight lines and nothing else. It won't say which one to use or what the symbols mean.</p>
      <div class="tablewrap"><table class="kt" style="min-width:0"><tbody>${sheet?[...sheet.rows].filter(r=>!r.textContent.includes("Not on the sheet")).map(r=>r.outerHTML).join(""):""}</tbody></table></div>
      <p class="small"><b>Pick the line:</b> today's value → PV; later value → FV. One cash flow → SA; equal payments → annuity (end = ordinary, start = due); forever → perpetuity. n = years × payments a year. If compounding ≠ payments, use the rate line.</p>
      <h3 style="margin:14px 0 4px">Not on the sheet: memorize</h3>${mem?[...mem.querySelectorAll("ul")].map(u=>u.outerHTML).join(""):""}`;
    dlg.className="dk-dlg dk-f"; dlg.showModal();
  }
  $("dkSearch").onclick=openSearch; $("dkForm").onclick=openForm;
  document.addEventListener("keydown",e=>{
    if(dlg.open||e.metaKey||e.ctrlKey||e.altKey) { if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault(); openSearch()} return }
    if(["TEXTAREA","INPUT","SELECT"].includes(e.target.tagName)||e.target.isContentEditable) return;
    if(e.key==="/"){e.preventDefault();openSearch()}
  });
  window.DK={openSearch,openForm};
})();
