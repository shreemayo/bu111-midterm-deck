"""Builds bu111.html (final exam deck) from base_midterm.html plus the final-exam content in this folder.
Run from the repo root: python3 src/bu111/build.py"""
import json, re, hashlib, os, sys
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0,HERE)
from cards_final import CARDS as FC
from mcq_final import MCQ as FM
from practice_final import PRACTICE as FP, LECTURE_Q as FLQ, KEYWORDS as FK
from practice_sa import EXTRA as FX
rd=lambda f:open(os.path.join(HERE,f),encoding="utf-8").read()
s=rd("base_midterm.html")
def rep(old,new,count=1):
    global s
    n=s.count(old)
    assert n>=1, "missing: "+old[:90]
    if count==1: assert n==1, f"not unique ({n}): "+old[:90]
    s=s.replace(old,new)
hid=lambda p,x: p+hashlib.md5(x.encode()).hexdigest()[:10]
NEW_T=["Estimation","Social & Demographics","Investments","TVM","Political & Ownership","Globalization & Entry","Ansoff Matrix","Technology"]
NEW_SEC={"Estimation":"n-est","Social & Demographics":"n-soc","Investments":"n-fin","TVM":"n-tvm","Political & Ownership":"n-pol","Globalization & Entry":"n-intl","Ansoff Matrix":"n-ansoff","Technology":"n-tech"}

# ---------- data arrays ----------
def arr(name):
    m=re.search(r"^const "+name+r" = (.*);$",s,re.M); assert m, name
    return m, json.loads(m.group(1))
def setarr(name,val):
    global s
    m,_=arr(name); s=s[:m.start(1)]+json.dumps(val,ensure_ascii=False)+s[m.end(1):]
_,cards=arr("CARDS"); _,mcq=arr("MCQ"); _,prac=arr("PRACTICE"); _,lq=arr("LECTURE_Q"); _,kw=arr("KEYWORDS")
newc=[{"t":t,"s":src,"q":q,"a":a,"n":n,"id":hid("c",t+q)} for (t,src,q,a,n) in FC]
newm=[{"id":hid("m",t+st),"t":t,"s":st,"o":o,"c":0,"e":e} for (t,st,o,e) in FM]
for c in newc: assert len(c["q"])>5
for m in newm: assert len(m["o"])==4 and len(set(m["o"]))==4, m["s"]
assert len({c["id"] for c in newc})==len(newc) and len({m["id"] for m in newm})==len(newm)
# short answers, in three groups: asked on past finals/reviews, written in the final's style, longer applied cases
def _set(p): return p.get("set") or ("past" if p["id"].startswith("pf") else "final" if p["id"] in ("lm1","lm2") else "applied")
_all=[p for p in FP if p["id"].startswith("pf")]+list(FX)+[p for p in FP if not p["id"].startswith("pf")]
_ord=[p for g in ("past","final","applied") for p in _all if _set(p)==g]
newp=[{"id":p["id"],"set":_set(p),"title":p["title"],"topics":p["topics"],"scenario":p["scenario"],"parts":[list(x) for x in p["parts"]]} for p in _ord]
assert len({p["id"] for p in newp})==len(newp)
for p in newp:
    for x in p["parts"]: assert 1<=x[2]<=6 and len(x[3])>=1, (p["id"],x[0])
# Final-only deck: the guide says the midterm models are applied, not tested, so keep only short
# refresher flashcards for the three models it names; the midterm MC, scenarios and lecture questions
# stay in the separate midterm deck (bu111-midterm.html).
APPLIED=["Diamond-E","KSFs & KPIs","Five Forces","Which framework?"]
cards=[c for c in cards if c["t"] in APPLIED]; mcq=[]; prac=[]; lq=[]
setarr("CARDS",newc+cards); setarr("MCQ",newm+mcq); setarr("PRACTICE",newp+prac); setarr("LECTURE_Q",FLQ+lq)
kw.update(FK); setarr("KEYWORDS",kw)
print("cards",len(newc),"+",len(cards),"| mcq",len(newm),"+",len(mcq),"| practice",len(newp),"+",len(prac),"| lq",sum(len(x[2]) for x in FLQ),"+",sum(len(x[2]) for x in lq))
rep('const TOPICS=["All","Key terms",','const TOPICS=["All",'+",".join(json.dumps(t) for t in NEW_T)+',"Key terms",')
rep('const MASTERY_TOPICS=["Diamond-E",','const MASTERY_TOPICS=['+",".join(json.dumps(t) for t in NEW_T)+',"Diamond-E",')
rep('const SEC_OF={','const SEC_OF={'+",".join(f'{json.dumps(k)}:{json.dumps(v)}' for k,v in NEW_SEC.items())+',')
# final topics count more toward readiness: midterm topics are applied, not tested directly
rep('function level(s){','const WEIGHT=t=>NEW_T.includes(t)?(t==="TVM"?3:1.5):0.5;\nconst NEW_T='+json.dumps(NEW_T)+';\nfunction readiness(ms){const w=ms.reduce((a,m)=>a+WEIGHT(m.t),0);return ms.reduce((a,m)=>a+WEIGHT(m.t)*m.score,0)/w}\nfunction level(s){')
rep('  const ready=ms.reduce((s,m)=>s+m.score,0)/ms.length;','  const ready=readiness(ms);')
rep('function summary(){try{const ms=MASTERY_TOPICS.map(mastery);return {ready:Math.round(100*ms.reduce((s,m)=>s+m.score,0)/ms.length),at:Date.now()}}catch(e){return null}}',
    'function summary(){try{const ms=MASTERY_TOPICS.map(mastery);return {ready:Math.round(100*readiness(ms)),at:Date.now()}}catch(e){return null}}')
rep('  const avg=ms.reduce((s,m)=>s+m.score,0)/ms.length;','  const avg=readiness(ms);')
# TVM lab counts toward TVM mastery
rep('  let n=0, ok=0; MCQ.forEach(q=>{if(q.t!==t)return; const m=D.mc[q.id]; if(m){n+=m.n; ok+=m.ok}});',
    '  let n=0, ok=0; MCQ.forEach(q=>{if(q.t!==t)return; const m=D.mc[q.id]; if(m){n+=m.n; ok+=m.ok}});\n  if(t==="TVM"&&D.tvm) Object.values(D.tvm).forEach(x=>{n+=x.n; ok+=x.ok});')
rep('const sec=SEC_OF[t], read=notesReady&&doneSet.has(sec);','const sec=SEC_OF[t], read=notesReady&&typeof doneSet!=="undefined"&&doneSet.has(sec);')
# learning engine: TVM lab records
rep('d.v=1; d.cards=d.cards||{}; d.mc=d.mc||{};','d.v=1; d.tvm=d.tvm||{}; d.exams=d.exams||[]; d.cards=d.cards||{}; d.mc=d.mc||{};')
rep('    tick(sec,s){','    tvmSave(){act(); save(true)},\n    tvmExam(g,t){d.exams.push({at:Date.now(),score:g,total:t}); act(); save(true)},\n    tick(sec,s){')
rep('clear(){d={v:1,cards:{},mc:{},time:{},days:{},mocks:[]}; save(true)}','clear(){d={v:1,cards:{},mc:{},time:{},days:{},mocks:[],tvm:{},exams:[]}; save(true)}')
rep('const out={v:1,cards:{...(a.cards||{})},mc:{...(a.mc||{})},time:{...(a.time||{})},days:{...(a.days||{})},mocks:[]};',
    'const out={v:1,cards:{...(a.cards||{})},mc:{...(a.mc||{})},time:{...(a.time||{})},days:{...(a.days||{})},mocks:[],tvm:{...(a.tvm||{})},exams:[]};\n    for (const [k,v] of Object.entries(b.tvm||{})){const x=out.tvm[k];if(!x||(v.last||0)>(x.last||0))out.tvm[k]=v}\n    {const seen2=new Set();[...(a.exams||[]),...(b.exams||[])].sort((x,y)=>x.at-y.at).forEach(m=>{if(!seen2.has(m.at)){seen2.add(m.at);out.exams.push(m)}})}')

# ---------- header, title, countdown ----------
rep('<title>BU111 Midterm Deck</title>','<title>BU111 Final Exam Deck</title>')
rep('<span class="eyebrow">BU111 · Midterm Fri Oct 9 · 4:00 pm<span class="cd" id="countdown"></span></span>','<span class="eyebrow"><span id="examLine">BU111 · Final Sat Dec 12 · 12:00 pm</span><span class="cd" id="countdown"></span></span>')
rep('<h1>BU111 Midterm Deck</h1>','<h1>BU111 Final Exam Deck</h1>\n      <p class="sub deck-switch" style="margin-top:6px">Preparing for the midterm instead? Open the <a href="/bu111-midterm" style="color:var(--accent);font-weight:600">BU111 midterm deck</a>. Your progress is shared between the two.</p>')
rep('<p class="sub">Study notes with the course diagrams built in, plus <b id="total">0</b> flashcards, <b id="mctotal">0</b> multiple-choice questions and <b id="ptotal">0</b> short-answer questions. Limited to what the midterm covers.</p>',
    '<p class="sub">Every final-exam topic with the course diagrams built in, plus <b id="total">0</b> flashcards, <b id="mctotal">0</b> multiple-choice questions, <b id="ptotal">0</b> short-answer questions and a TVM lab that writes new problems and checks them to the cent. The midterm topics are still here, because the final applies them.</p>')
rep('Date.UTC(2026,9,9,20,0,0)','EXAM_AT',count=2)
# exam dates and times come from /courses.js (one place to update each term)
DECK_JS="""<script src="/courses.js"></script>
<script>window.DECK_INFO=(window.SD_DECK&&SD_DECK("bu111","%s"))||{exam:%s,examText:"%s"};var EXAM_AT=DECK_INFO.exam;
document.addEventListener("DOMContentLoaded",()=>{const a=document.getElementById("examLine"),b=document.getElementById("examLine2");if(a)a.textContent="BU111 · "+DECK_INFO.examText;if(b)b.textContent=DECK_INFO.examText})</script>"""
rep('<meta charset="utf-8">','<meta charset="utf-8">\n'+DECK_JS%("Final","Date.UTC(2026,11,12,17,0,0)","Final Sat Dec 12 · 12:00 to 2:30 pm"))
rep('body=JSON.stringify({data:{...collect(),__summary:summary()},answers});','body=JSON.stringify({data:{...collect(),__summary:summary(),__summary_m:window.__otherSum},answers});')
rep('const server=me.data||{}, local=collect();','const server=me.data||{}, local=collect(); window.__otherSum=server.__summary_m;')
rep('/* exam countdown (Fri Oct 9, 4:00 pm Toronto = 20:00 UTC) */','/* exam countdown (Sat Dec 12, 12:00 pm Toronto = 17:00 UTC) */')
rep('<span class="pg-l">Midterm readiness</span>','<span class="pg-l">Final readiness</span>')
rep('+(dl?` Midterm ${$("countdown").textContent||"soon"}.`:"");','+(dl?` Final ${$("countdown").textContent||"soon"}.`:"");')
rep('<p class="small">Mastery blends how well you recall the topic\'s flashcards (40%), how many of its multiple-choice questions you get right (45%, counted fully after 6 answers) and whether you\'ve read and marked the notes done (15%). Tap a topic to open its notes.</p>',
    '<p class="small">Mastery blends how well you recall the topic\'s flashcards (40%), how many of its questions you get right (45%, counted fully after 6 answers; TVM lab problems count for TVM) and whether you\'ve read and marked the notes done (15%). Final readiness weights TVM 3×, the other final topics 1.5×, and the midterm models 0.5×, since the final only applies them. Tap a topic to open its notes.</p>')

# ---------- tabs: add the TVM lab ----------
rep('<button class="tab" role="tab" id="tabMC" aria-selected="false"><span class="tl">Multiple choice</span><span class="ts">Quiz</span></button>',
    '<button class="tab" role="tab" id="tabTVM" aria-selected="false"><span class="tl">TVM lab</span><span class="ts">TVM</span></button>\n      <button class="tab" role="tab" id="tabMC" aria-selected="false"><span class="tl">Multiple choice</span><span class="ts">Quiz</span></button>')
rep('const PANES={notes:"paneNotes",cards:"paneCards",mc:"paneMC",practice:"panePractice",progress:"paneProgress"};','const PANES={notes:"paneNotes",tvm:"paneTVM",cards:"paneCards",mc:"paneMC",practice:"panePractice",progress:"paneProgress"};')
rep('const TABS={notes:"tabNotes",cards:"tabCards",mc:"tabMC",practice:"tabPractice",progress:"tabProgress"};','const TABS={notes:"tabNotes",tvm:"tabTVM",cards:"tabCards",mc:"tabMC",practice:"tabPractice",progress:"tabProgress"};')
rep('  <div id="paneMC" class="pane-narrow"',rd("tvm_pane.html")+'\n  <div id="paneMC" class="pane-narrow"')
rep('showTab(store.get("bu111-tab2","notes"));','showTab(store.get("bu111-tab2","notes"));\n'+rd("tvm.js")+'\nTVM.init();\n'+rd("drill.js"))
# focus panel on Start here: exam weight x readiness, refreshed whenever the notes tab is shown
rep('function level(s){',rd("focus.js")+'\nfunction level(s){')
rep('  if(notesReady){onScroll(); if(which==="progress") renderProgress();}','  if(notesReady){onScroll(); if(which==="progress") renderProgress(); if(which==="notes") renderFocus();}')
rep('notesReady=true;','notesReady=true; try{renderFocus()}catch(e){}')
# plan: rank by marks at stake, not raw score
rep('  const order=[...ms].sort((a,b)=>a.score-b.score||MASTERY_TOPICS.indexOf(a.t)-MASTERY_TOPICS.indexOf(b.t));','  const order=[...ms].sort((a,b)=>WEIGHT(b.t)*(1-b.score)-WEIGHT(a.t)*(1-a.score)||MASTERY_TOPICS.indexOf(a.t)-MASTERY_TOPICS.indexOf(b.t));')

# ---------- notes ----------
i=s.index('    <section class="ns" id="n-start"'); j=s.index('    <section class="ns" id="n-env"')
s=s[:i]+rd("notes_0.html")+rd("notes_1.html")+rd("notes_2.html")+rd("notes_3.html")+rd("notes_mid.html")+s[j:]
rep('<p class="ns-eye"><span class="pri well">Know well</span><span>Lectures · Course Introduction, Intro to Environmental Analysis</span></p>','<p class="ns-eye"><span class="pri skim">Midterm topic</span><span>Lectures · Course Introduction, Intro to Environmental Analysis</span></p>')
for sec in ["n-diamond","n-ksf","n-generic","n-pest","n-five","n-together","n-analytical","n-cite"]:
    k=s.index(f'id="{sec}"'); e=s.index('<p class="ns-eye">',k); e2=s.index('</span>',e)
    seg=s[e:e2+7]
    s=s[:e]+'<p class="ns-eye"><span class="pri skim">Midterm topic · applied on the final</span>'+s[e2+7:]
# How to answer section: refresh for the final
rep('<p class="ns-eye"><span class="pri well">Know well</span><span>Lab manual · How to Ace Your Exams, and the midterm guide</span></p>','<p class="ns-eye"><span class="pri must">Must know</span><span>Lab manual · How to Ace Your Exams, and the exam guides</span></p>')
rep('''          <li>Study in three stages: learn the what (concepts, key words, components), understand the why and how (significance, applications, connections between models), then apply and practise answers.</li>
        </ul>
      </div>''','''          <li>Study in three stages: learn the what (concepts, key words, components), understand the why and how (significance, applications, connections between models), then apply and practise answers.</li>
        </ul>
        <h3>For the final specifically</h3>
        <ul>
          <li><b>Budget your time.</b> 150 minutes for 66 marks is about 2 minutes a mark: roughly 40 minutes for the 30 MC, 35 for the short answers, 45 for the problems, and 30 to check. Don't let one TVM problem eat 20 minutes; move on and come back.</li>
          <li><b>Problem-based answers:</b> draw the timeline, write the formula you're using, list the variables (PMT, r, n) with r to four decimals, substitute, and finish with a one-line "therefore" sentence that answers the question. Method marks are given for this even if the arithmetic slips.</li>
          <li><b>Carry every decimal</b> in your calculator's memory and round only the final answer to the cent.</li>
          <li><b>Short answers:</b> past finals ask directly ("describe the components of…", "explain cannibalization and the strategy where it's most likely", "compare a sales office with franchising on production capacity"). Give about one fully explained point per mark, in bullets under a heading for each part, using the slide terms. When asked to compare on a criterion, state where each option stands on it, then the difference. For threat/opportunity questions, name a specific business and the force, KSF or KPI that moves.</li>
          <li><b>Multiple choice:</b> look for the scenario cue (who buys? what changes? existing or new?), eliminate the two clearly wrong options, then choose the one the slides would say. In two-step questions, write the chain in the margin (rates up → price down → yield up).</li>
          <li><b>Scantron:</b> fill in your name and student number. Answers only count on the card, and past guides warn that a missing name or number scores zero.</li>
        </ul>
      </div>''')

# ---------- flashcards, MC, practice wording ----------
rep('Past students say the midterm comes mainly from the lecture slides and IAs want near-exact slide wording, so start with <b>Lecture slides only</b> and <b>Key terms</b>, and practise saying answers in those exact words.',
    'The final, like the midterm, comes mainly from the lecture slides, and IAs reward near-exact slide wording. Start with the final topics (the first eight chips), and practise saying answers in those exact words.')
rep('<p class="sub">The midterm has 30 multiple-choice questions worth 1 mark each. Past students say they test definitions and how to apply key terms, and most here are short real-world scenarios. Pick an answer to see the explanation.</p>',
    '<p class="sub">The final has 30 multiple-choice questions worth 1 mark each, and they\'re harder than the midterm\'s: mostly short scenarios where you must spot the concept, follow a two-step effect, or pick the best of two partly-true answers. Pick an answer to see the explanation.</p>')
rep('<button class="btn" id="mcMock">Mock midterm: 30 mixed questions</button>','<button class="btn" id="mcMock">Mock final: 30 mixed questions</button>')
rep('<button class="btn primary" id="mcAgain">New mock midterm</button>','<button class="btn primary" id="mcAgain">New mock final</button>')
MOCK='mockSet()'
rep('$("mcAgain").onclick=()=>{mcMode="mock";mcStart(shuf(MCQ).slice(0,30))};','$("mcAgain").onclick=()=>{mcMode="mock";mcStart(mockSet())};')
rep('$("mcMock").onclick=()=>{mcMode="mock";mcStart(shuf(MCQ).slice(0,30))};','$("mcMock").onclick=()=>{mcMode="mock";mcStart(mockSet())};')
rep('mcChips(); mcSave(); mcStart(shuf(MCQ).slice(0,30));','mcChips(); mcSave(); mcStart(mockSet());')
rep('/* ---------- multiple choice ---------- */','''/* ---------- multiple choice ---------- */
/* mock final: 30 questions, weighted like the final (TVM and investments heavy, midterm models applied only) */
function mockSet(){
  const quota={"TVM":9,"Investments":4,"Technology":4,"Globalization & Entry":3,"Political & Ownership":3,"Ansoff Matrix":2,"Social & Demographics":3,"Estimation":2};
  let out=[]; for(const [t,n] of Object.entries(quota)) out.push(...shuf(MCQ.filter(q=>q.t===t)).slice(0,n));
  const rest=shuf(MCQ.filter(q=>!out.includes(q))).slice(0,30-out.length);
  return shuf([...out,...rest]).slice(0,30);
}''')
rep('if(out.length<4&&avg>.4&&!L.data.mocks.length) out.push({t:"Take a 30-question mock midterm",w:"Everything mixed together, like the real thing.",go:()=>{showTab("mc");$("mcMock").click()}});',
    'if(out.length<4&&avg>.4&&!L.data.mocks.length) out.push({t:"Take a 30-question mock final",w:"Weighted like the final: TVM and investments heavy.",go:()=>{showTab("mc");$("mcMock").click()}});\n  if(out.length<4&&avg>.3&&!(L.data.exams||[]).length) out.push({t:"Do a timed TVM exam set",w:"Three multi-part problems (mortgage, retirement, bond), checked to the cent.",go:()=>{showTab("tvm");$("tvExamBtn").click()}});')
rep('if(!out.length) out.push({t:"Take a mock midterm",w:"Every topic looks strong. Keep it fresh.",go:()=>{showTab("mc");$("mcMock").click()}});','if(!out.length) out.push({t:"Take a mock final",w:"Every topic looks strong. Keep it fresh.",go:()=>{showTab("mc");$("mcMock").click()}});')
rep('h+=`<div class="pat-b"><h4>Mock midterms</h4>${mocks.length?','h+=`<div class="pat-b"><h4>Mock exams</h4>${(L.data.exams||[]).length?`<p class="small">TVM exam sets: ${(L.data.exams||[]).slice(-3).reverse().map(x=>x.score+"/"+x.total).join(", ")}</p>`:""}${mocks.length?')
rep('$("setIntro").textContent=s==="scen"?"Nine scenarios written like the midterm: vague real-world situations, parts a/b/c, frameworks not named. Each has a model answer.":`All ${LQ.length} "Questions to think about" from the end of the midterm lecture decks. Past students call these the best prep for the short answers. Claude marks them against the course content, and "Show related flashcards" lists the cards that answer each one.`;',
    '$("setIntro").textContent=s==="scen"?`${PRACTICE.length} scenarios written like the exam: vague real-world situations, parts a/b/c, frameworks not named. All of them cover the final\\\'s topics, and several make you apply the Diamond-E, Five Forces or KSFs inside a final topic. Each has a model answer.`:`All ${LQ.length} "Questions to think about" from the end of every lecture deck. The final exam guide lists them as prep, and past students call them the best practice for the short answers. "Show related flashcards" lists the cards that answer each one.`;')
rep('const LQ=[]; LECTURE_Q.forEach(','const FINAL_N='+str(len(newp))+';\nconst LQ=[]; LECTURE_Q.forEach(')

# ---------- marking: more forgiving keyword check + free AI marking prompt ----------
rep('function kwToks(s){return [...new Set((String(s).toLowerCase().match(/[a-z][a-z\'-]{3,}/g)||[]).filter(w=>!STOPW.has(w)).map(w=>w.slice(0,6)))]}',
    'const SYN={"tariff":"tax","levy":"tax","cheaper":"lower","cheap":"lower","decrease":"lower","reduce":"lower","drop":"lower","falls":"lower","increase":"raise","rises":"raise","higher":"raise","boost":"raise","customer":"buyer","consumer":"buyer","client":"buyer","worker":"employ","staff":"employ","hire":"employ","firm":"compa","business":"compa","organization":"compa","rival":"compet"};\nfunction stem(w){w=w.replace(/(ies|es|s|ing|ed|ly|ment|ness)$/,"");return (SYN[w]||w).slice(0,5)}\nfunction kwToks(s){return [...new Set((String(s).toLowerCase().replace(/-/g," ").match(/[a-z][a-z\']{2,}/g)||[]).filter(w=>w.length>3&&!STOPW.has(w)).map(stem))]}')
rep('const hit=pt=>{const t=kwToks(pt); if(!t.length) return false; const n=t.filter(w=>A.has(w)).length; return n>=Math.min(2,t.length)&&n/t.length>=0.3};',
    'const ptKw=pt=>kws.filter(k=>k.length>3&&pt.toLowerCase().includes(k.toLowerCase()));\n  const hit=pt=>{const t=kwToks(pt); if(!t.length) return false; const n=t.filter(w=>A.has(w)).length; const kk=ptKw(pt), kh=kk.filter(k=>low.includes(k.toLowerCase())).length; return (n>=Math.min(2,t.length)&&n/t.length>=0.25)||(kh>=2)||(kh>=1&&kk.length===1&&n>=1)};')
rep('<button class="btn" id="modelBtn">Show model answer</button>','<button class="btn" id="modelBtn">Show model answer</button>\n        <button class="btn" id="aiBtn" type="button">Mark with AI (free)</button>')
rep('<div class="fb model" id="model" hidden></div>','<div class="fb model" id="model" hidden></div>\n      <div id="aiBox"></div>')
rep('$("stopBtn").onclick=()=>ctl&&ctl.abort();','$("stopBtn").onclick=()=>ctl&&ctl.abort();\n'+rd("aimark.js"))
rep('  $("feedback").hidden=true; $("model").hidden=true;','  $("feedback").hidden=true; $("model").hidden=true; $("aiBox").innerHTML="";')
rep('<p class="small">${r._local?"The keyword check looks for the model points and slide terms in your answer. It can\'t judge how well you explain them, so read the model answer too.":','<p class="small">${r._local?"The keyword check looks for the model points and slide terms in your answer, allowing for different word forms. It can\'t judge how well you explain a point, so a missed ✗ doesn\'t always mean you lost the mark. For a real read of your answer, use <b>Mark with AI (free)</b>.":')

# ---------- short answers: match the final's written section ----------
_g0=s.index('<span class="side">How the IAs mark short answers</span>'); _g0=s.rindex('<div class="guide">',0,_g0); _g1=s.index('</div>',_g0)+6
s=s[:_g0]+"""<div class="guide">
      <span class="side">What the written part of the final looks like</span>
      <ul>
        <li><b>17 marks of short answers</b> in parts worth 1 to 6 marks, plus <b>19 marks of problems</b> in parts worth 2 to 6. Practise the problems with the exam set in the TVM tab.</li>
        <li><b>Past finals ask directly and name the concept.</b> Fall 2025 asked students to describe the virtuous/vicious cycle and how each part affects the next, explain cannibalization and the Ansoff strategy where it's most likely, compare a sales office with franchising and licensing on production capacity and branding, and compare market and product development on production efficiency and distribution synergies.</li>
        <li><b>Comparisons come with a criterion.</b> Say where each option stands on that criterion, then state the difference. Two separate descriptions miss the comparison marks.</li>
        <li><b>About one fully explained point per mark.</b> A 1-mark part wants a correct identification; 2 or 3 marks want a description plus why it matters; 4 to 6 marks want several connected points or a full comparison.</li>
        <li><b>The midterm models are applied here.</b> Use the Diamond-E when choosing an entry strategy or growth mode, the Five Forces for how technology or government changes profitability, and a KSF with its KPI for technology and cohort questions.</li>
        <li><b>Layout:</b> label each part (a, b, c), write short bullets under it, use the slides' exact terms, and budget about 2 minutes a mark.</li>
      </ul>
    </div>"""+s[_g1:]
rep('<button class="tab" role="tab" id="setScen" aria-selected="true">Exam-style scenarios</button>','<button class="tab" role="tab" id="setScen" aria-selected="true">Exam questions</button>')
rep('- Questions do not name the framework. The student must identify and name the relevant framework(s) themselves and apply them to the scenario.',
    '- If the question doesn\'t name the framework, the student must identify and name the relevant framework(s) themselves and apply them. When the question names the concept directly (as BU111 final questions usually do), mark on accuracy, completeness and course terminology, one fully explained point at a time.')
rep('"Doesn\'t name a framework. Questions won\'t name it, so you must."','(p.set&&p.set!=="applied"?"No framework named. Where it fits, link the concept to the Diamond-E, Five Forces or a KSF and its KPI.":"Doesn\'t name a framework. Questions won\'t name it, so you must.")')

# the post-midterm survey pop-up is retired on the final deck (the survey page itself stays up)
rep('\n<script src="/survey-prompt.js" defer></script>','')

# ---------- survey-driven: no MC repeats until the pool is used, random practice question, hint ladder ----------
rep('function mockSet(){','function fresh(pool){const seen=L.data.mc||{};const a=shuf(pool.filter(q=>!seen[q.id])),b=shuf(pool.filter(q=>seen[q.id]));return [...a,...b]}\nfunction mockSet(){')
rep('for(const [t,n] of Object.entries(quota)) out.push(...shuf(MCQ.filter(q=>q.t===t)).slice(0,n));','for(const [t,n] of Object.entries(quota)) out.push(...fresh(MCQ.filter(q=>q.t===t)).slice(0,n));')
rep('const rest=shuf(MCQ.filter(q=>!out.includes(q))).slice(0,30-out.length);','const rest=fresh(MCQ.filter(q=>!out.includes(q))).slice(0,30-out.length);')
rep('$("mcTopic").onclick=()=>{mcMode="topic";mcStart(shuf(mcT==="All"?MCQ:MCQ.filter(q=>q.t===mcT)))};','$("mcTopic").onclick=()=>{mcMode="topic";mcStart(fresh(mcT==="All"?MCQ:MCQ.filter(q=>q.t===mcT)))};')
rep('<p class="sub" id="setIntro"></p>','<p class="sub" id="setIntro"></p>\n    <div class="row-btns"><button class="btn" id="pRand" type="button">Random question</button></div>')
rep('$("setScen").onclick=()=>setPset("scen"); $("setLect").onclick=()=>setPset("lect");','$("setScen").onclick=()=>setPset("scen"); $("setLect").onclick=()=>setPset("lect");\n'+rd("sa2.js"))
rep('$("setScen").onclick=()=>setPset("scen"); $("setLect").onclick=()=>setPset("lect");','$("setScen").onclick=()=>setPset("scen"); $("setLect").onclick=()=>setPset("lect");\n'+rd("survey_patch.js"))
rep('<button class="btn" id="modelBtn">','<button class="btn" id="hintBtn" type="button">Hint</button>\n        <button class="btn" id="modelBtn">')
rep('$("feedback").hidden=true; $("model").hidden=true; $("aiBox").innerHTML="";','hintLv=0; $("hintBtn").textContent="Hint"; $("feedback").hidden=true; $("model").hidden=true; $("aiBox").innerHTML="";')
# ---------- MC upgrades: not-sure flag, exam conditions, keys ----------
rep('<button class="btn" id="mcMock">Mock final: 30 mixed questions</button>','<button class="btn" id="mcMock">Mock final: 30 mixed questions</button>\n      <button class="btn" id="mcExam" title="No feedback until you submit, 40-minute clock, flag questions to come back to">Exam conditions: 30 questions, 40 min</button>')
rep('<div class="meta"><span class="tag" id="mcTag"></span><span class="num" id="mcProg"></span></div>','<div class="meta"><span class="tag" id="mcTag"></span><span class="num" id="mcProg"></span><button type="button" class="mc-unsure" id="mcUnsure" aria-pressed="false" title="Tick before answering if you\'d be guessing. A lucky guess comes back for review. Key: F">Not sure</button></div>')
rep('<div class="row-btns"><button class="btn primary" id="mcNext" hidden>Next question</button><span class="small" id="mcScore"></span></div>\n    </section>',
    '<div class="row-btns"><button class="btn primary" id="mcNext" hidden>Next question</button><span class="small" id="mcScore"></span></div>\n      <div id="mcExamNav" hidden><div class="row-btns"><button class="btn" id="mcPrev" type="button">← Back</button><button class="btn" id="mcFwd" type="button">Next →</button><button class="btn primary" id="mcSubmit" type="button">Submit exam</button></div><div class="mcgrid" id="mcGrid"></div><p class="small" style="margin-top:8px">You can change answers until you submit. A gold dot marks a flagged question.</p></div>\n      <p class="kbd-hint">Keys: 1 to 4 or A to D to answer, F for not sure, Enter for next.</p>\n    </section>')
rep('mcChips(); mcSave(); mcStart(mockSet());','mcChips(); mcSave();\n'+rd("mc2.js"))
rep("if(m.lastOk&&m.n>=2&&Date.now()-m.last<6*3600e3) w*=.35}","if(m.lastOk&&m.n>=2&&Date.now()-m.last<6*3600e3&&!m.sh) w*=.35; if(m.sh) w+=2.5}")

# ---------- dock: search + formulas on every tab ----------
rep("if(!$(\"paneProgress\").hidden) renderProgress();",rd("dock.js")+"\nif(!$(\"paneProgress\").hidden) renderProgress();")

# ---------- cram sheet section (after How to answer), not counted as a topic ----------
k=s.index('    <section class="ns" id="n-ace"'); k=s.index('</section>',k)+len('</section>\n')
s=s[:k]+rd("notes_cram.html")+s[k:]
rep('const TOPIC_SECS=SECS.filter(s=>s.id!=="n-start");','const TOPIC_SECS=SECS.filter(s=>s.id!=="n-start"&&s.id!=="n-cram");')
rep(rd("dock.js"),rd("dock.js")+"\n"+rd("extras.js"))

# ---------- styles ----------
rep('</style>\n<style>body{margin:0}',rd("final.css")+'</style>\n<style>body{margin:0}')

# ---------- final-only notes, chips and mastery ----------
for sec in ["n-env","n-generic","n-pest","n-together","n-analytical","n-cite"]:
    i=s.index(f'    <section class="ns" id="{sec}"'); j=s.index('</section>',i)+len('</section>')
    while s[j] in '\n': j+=1
    s=s[:i]+s[j:]
for sec in ["n-env","n-generic","n-pest","n-together","n-analytical","n-cite"]:
    assert f'id="{sec}"' not in s, sec
rep('const TOPICS=["All",'+",".join(json.dumps(t) for t in NEW_T)+',"Key terms","KSFs & KPIs","Diamond-E","Generic Strategies","Five Forces","PEST","Connections","Which framework?","Analytical Thinking","Research & Citing","Exam Skills"]',
    'const TOPICS=["All",'+",".join(json.dumps(t) for t in NEW_T)+',"Diamond-E","KSFs & KPIs","Five Forces","Which framework?"]')
rep('const MASTERY_TOPICS=['+",".join(json.dumps(t) for t in NEW_T)+',"Diamond-E","KSFs & KPIs","Generic Strategies","PEST","Five Forces","Connections","Analytical Thinking","Research & Citing"]',
    'const MASTERY_TOPICS='+json.dumps(NEW_T))
for k in ['"Generic Strategies":"n-generic",','"PEST":"n-pest",','"Connections":"n-together",','"Analytical Thinking":"n-analytical",','"Research & Citing":"n-cite"']:
    rep(k,'')
open(os.path.join(ROOT,"bu111.html"),"w",encoding="utf-8").write(s)
print("final-only:",len(re.findall(r'<section class="ns"',s)),"note sections")

# ---------- midterm deck (/bu111-midterm) ----------
# The original midterm deck. It shares BU111 progress with the final deck (same account data), so
# flashcards for the models both exams use carry over; only its page state (open tab, chips) is separate.
m=rd("base_midterm.html")
def mrep(old,new,count=1):
    global m
    assert m.count(old)==count,(old[:70],m.count(old)); m=m.replace(old,new)
m=re.sub(r'bu111-(tab2|topic|pset|pq|lqtopic|view)\b',r'bu111m-\1',m)
mrep('/login?next=/bu111','/login?next=/bu111-midterm',count=m.count('/login?next=/bu111'))
mrep('body=JSON.stringify({data:{...collect(),__summary:summary()},answers});','body=JSON.stringify({data:{...collect(),__summary_m:summary(),__summary:window.__otherSum},answers});')
mrep('const server=me.data||{}, local=collect();','const server=me.data||{}, local=collect(); window.__otherSum=server.__summary;')
mrep('Date.UTC(2026,9,9,20,0,0)','EXAM_AT',count=2)
mrep('<meta charset="utf-8">','<meta charset="utf-8">\n'+DECK_JS%("Midterm","Date.UTC(2026,9,9,20,0,0)","Midterm Fri Oct 9 · 4:00 to 5:30 pm"))
mrep('<span class="eyebrow">BU111 · Midterm Fri Oct 9 · 4:00 pm<span class="cd" id="countdown"></span></span>','<span class="eyebrow"><span id="examLine">BU111 · Midterm Fri Oct 9 · 4:00 pm</span><span class="cd" id="countdown"></span></span>')
mrep('<p class="ns-eye"><span>Midterm · Fri Oct 9 · 4:00 to 5:30 pm</span></p>','<p class="ns-eye"><span id="examLine2">Midterm · Fri Oct 9 · 4:00 to 5:30 pm</span></p>')
mrep('<h1>BU111 Midterm Deck</h1>','<h1>BU111 Midterm Deck</h1>\n      <p class="sub deck-switch" style="margin-top:6px">Preparing for the final instead? Open the <a href="/bu111" style="color:var(--accent);font-weight:600">BU111 final deck</a>. Your progress is shared between the two.</p>')
mrep('\n<script src="/survey-prompt.js" defer></script>','')
open(os.path.join(ROOT,"bu111-midterm.html"),"w",encoding="utf-8").write(m)
print("wrote bu111-midterm.html",len(m))
