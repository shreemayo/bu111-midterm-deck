/* Mark with AI: copies a marking prompt to paste into any AI chat. No API key, nothing to pay for. */
function aiPromptFor(p,ans){
  const kws=[...new Set(topicsOf(p).flatMap(t=>(KEYWORDS[t]||"").split(/,\s*/)).filter(Boolean))].join(", ");
  const head=`You are a strict but fair teaching assistant (IA) marking my answer to a short-answer question from BU111 (Understanding the Business Environment, Wilfrid Laurier University). Mark it the way a BU111 final exam marker would.\n\nHow BU111 IAs mark:\n- Marks go only to concrete, fully explained points. A point that is only listed, vague, or "mostly explained" earns nothing.\n- Reward the course's own terms from the lecture slides. A correct idea in vague everyday words earns at most half credit for that point, but don't refuse credit just because I used a synonym for a slide word.\n- Questions don't name the framework. I must identify and apply the right model(s) myself.\n- Good answers explain the "so what" (why it matters, what happens if a condition isn't met) and connect frameworks where relevant.\n- Award marks in steps of 0.5, never above the maximum.\n\n`;
  let body;
  if(p.kind==="lq"){
    const ref=refCards(p).map(c=>`- ${c.q} ${c.a}`).join("\n").slice(0,9000);
    body=`QUESTION (end-of-lecture question from the ${p.deck} slides, mark out of 5):\n${p.q}\n\nCOURSE CONTENT (the answer key; credit accurate points beyond it if they use course terms):\n${ref}\n`;
  } else {
    body=`SCENARIO:\n${p.scenario}\n\n`+p.parts.map(x=>`PART ${x[0]} (${x[2]} mark${x[2]>1?"s":""}): ${x[1]}\nModel points (one mark each, roughly):\n- ${x[3].join("\n- ")}`).join("\n\n")+"\n";
  }
  return head+body+`\nSLIDE TERMS I SHOULD BE USING: ${kws}\n\nMY ANSWER:\n${ans?ans:"(I'll paste or type my answer here, or attach a photo of it.)"}\n\nReply with:\n1. A mark for each part, and the total out of ${maxOf(p)}.\n2. For each part: the points I earned (quote my words) and the points I missed.\n3. Slide terms I should have used.\n4. The single change that would earn me the most marks.\nDon't give marks for effort, and don't rewrite my whole answer.`;
}
$("aiBtn").onclick=()=>{
  const box=$("aiBox"); if(box.innerHTML){box.innerHTML="";return}
  const text=aiPromptFor(cur,$("answer").value.trim());
  box.innerHTML=`<div class="aip"><span class="side">Mark with AI · free</span><p class="small">This copies a marking prompt with the question, the model points and your answer. Paste it into any AI chat (Claude, ChatGPT, Gemini…) and send. It runs in your own chat account, so the deck needs no paid AI service. It reads your actual explanation, which the keyword check can't.</p>
  <div class="row-btns"><button class="btn primary" type="button" data-copy>Copy marking prompt</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude ↗</a><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT ↗</a><a class="btn" href="https://gemini.google.com/app" target="_blank" rel="noopener">Open Gemini ↗</a></div>
  <p class="small" data-msg hidden></p><details><summary class="small">See the prompt</summary><textarea rows="7" spellcheck="false" readonly></textarea></details>
  <p class="small">AI markers make mistakes too. If its verdict disagrees with the model answer, trust the model answer and ask it to point to the exact line.</p></div>`;
  const ta=box.querySelector("textarea"), msg=box.querySelector("[data-msg]"); ta.value=text;
  box.querySelector("[data-copy]").onclick=()=>{
    const done=()=>{msg.hidden=false;msg.innerHTML="<b>Copied.</b> Open a chat, paste and send."};
    const fallback=()=>{box.querySelector("details").open=true;ta.focus();ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}msg.hidden=false;msg.innerHTML=ok?"<b>Copied.</b> Open a chat, paste and send.":"Your browser blocked copying. The prompt is selected below: press Ctrl+C (⌘+C on a Mac), or tap and choose Copy."};
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done,fallback); else fallback();
  };
};
