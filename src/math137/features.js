/* ===== Unit 0: how MATH 137 thinks ===== */
UNITS.unshift({id:'u0',n:0,short:'How 137 thinks',title:'How MATH 137 thinks (read this first)',sec:'All of chapters 1–2',time:'15 min',p:'must',
k:['show your reasoning','scratch work ≠ proof','make it bigger to make it simpler','for all vs there exists','read every hypothesis','one counterexample kills a "for all"','name the theorem'],
lesson:R`
<p class="lede">Most people who struggle with 137 already know how to find limits from high school. What's new is that you now have to <b>justify</b> every step, in a specific way. These seven habits are what the markers are looking for. Every unit comes back to them.</p>
<h2>1. An answer is not enough. Say why.</h2>
<p>On Ed, when a student asked if a squeeze argument would get full marks, the instructor's answer was: cite the Triangle Inequality and the Squeeze Theorem, and write $|\sin n|\leq1$ so it's clear why the inequality holds. A correct number with no reason gets part marks at best on a long answer.</p>
<p>So when you use a big result, <b>name it</b>: "by the Squeeze Theorem", "by the MCT", "by the FTL", "by the FLL", "by Sequential Characterization".</p>
<h2>2. Scratch work and the proof are two different things</h2>
<p>To prove a limit you first work <i>backwards</i> on scrap paper to figure out what $N$ or $\delta$ should be. Then you write the proof <i>forwards</i>, starting from "Let $\varepsilon\gt0$". One instructor calls these "in our brain" and "formal proof". Writing only the backwards version is one of the most common ways to lose marks.</p>
<h2>3. To make something small, make it bigger first</h2>
<p>You'll constantly want to show some messy expression is less than $\varepsilon$. You almost never solve that exactly. You replace it with something simpler and <b>bigger</b>, like $\frac{8}{9n+12}\lt\frac8{9n}$, and make <i>that</i> less than $\varepsilon$. If the bigger thing is less than $\varepsilon$, so is the original. (For limits to $\infty$, you go the other way: replace with something smaller that still goes to $\infty$.)</p>
<h2>4. "For all" and "there exists" are not interchangeable</h2>
<p>"For every $\varepsilon\gt0$ there exists $N$" means: someone else picks ε, then you pick $N$. Swap the order and the statement means something completely different (and usually false). Many multiple choice questions are just this swap in disguise.</p>
<h2>5. Read every word of a theorem</h2>
<p>The MCT needs <i>increasing</i> and bounded <i>above</i>. The quotient rule needs the bottom limit to be <i>non-zero</i>. Sequential Characterization needs <i>every</i> sequence with $x_n\neq a$. Most true/false questions drop one of these words or flip the theorem around. The instructors' advice on Ed: for each theorem, ask whether the converse is true and what happens if you drop a hypothesis.</p>
<h2>6. One counterexample is a complete answer</h2>
<p>To show "for all..." is false, you need one example where it fails, and it has to satisfy every hypothesis in the statement. You don't need a proof beyond that. Keep a small collection of go-to examples ($\frac1n$, $(-1)^n$, $n$, $\sin\frac1x$, a jump function). The Counterexample library in Notes has them.</p>
<h2>7. "Close to" means "within a distance"</h2>
<p>An instructor's line: approximations control the error. Every definition in this course says the same thing with absolute values: $|a_n-L|\lt\varepsilon$ means "$a_n$ is within ε of $L$". If you can read absolute value inequalities as distances on a number line, the definitions stop looking scary.</p>
<div class="why"><span class="lab">How to use this deck</span>Go through the units in order. For each one: read the lesson, step through the worked examples, do the quick check, then do the exam questions on paper before you look at solutions. The Start here page in Notes has the full plan.</div>`,
worked:[],checks:[
{q:R`You found $N=\frac{8}{9\varepsilon}$ in scratch work. What should the first line of your written proof be?`,o:[R`"Let $\varepsilon\gt0$."`,R`"We want $|a_n-L|\lt\varepsilon$."`,R`"Choose $N=\frac{8}{9\varepsilon}$."`,R`"Assume $n\gt N$ and $|a_n-L|\lt\varepsilon$."`],a:0,why:'The proof starts by letting the opponent pick ε. Then you choose N, then let n > N.'},
{q:R`Which is the right way to show "for all $x\gt0$, $x^2\gt x$" is false?`,o:[R`Show it fails for $x=\frac12$`,R`Show it works for $x=2$`,R`Prove it's false for every $x$`,R`Draw a graph`],a:0,why:R`One counterexample that satisfies the hypothesis ($\frac12\gt0$) is enough: $\frac14\not\gt\frac12$.`},
{q:R`To show $\frac{1}{4n+10}\lt\varepsilon$ for large $n$, a good first move is to`,o:[R`Replace it with the bigger, simpler $\frac1{4n}$`,R`Replace it with the smaller $\frac1{4n+20}$`,R`Solve $\frac1{4n+10}=\varepsilon$ exactly`],a:0,why:'Bigger and simpler. If the bigger one is under ε, so is the original.'}
]});

/* ===== Start here ===== */
const START=R`
<h2>Start here</h2>
<div class="facts">
<div><span class="fl">Format</span><p><b>110 minutes.</b> 7 multiple choice, 7 true/false, 4 short answer, 7 long answer. Long answer is about half the marks.</p></div>
<div><span class="fl">Covers</span><p>Course notes chapters 0, 1 and 2 up to the end of <b>2.8 Continuity</b>. Not IVT, not derivatives.</p></div>
<div><span class="fl">Aids</span><p>None. No calculator, no notes, no formula sheet. Check your room and seat on Odyssey.</p></div>
</div>
<h3>How this deck works</h3>
<ol>
<li><b>Learn</b> each unit in order: the lesson, worked examples you step through one line at a time, a quick check, then the exam questions for that unit.</li>
<li><b>Do every exam question on paper first.</b> If you're stuck, open one hint at a time. Each hint you don't open is practice for the real thing.</li>
<li><b>Mark yourself honestly.</b> "Got it" means you'd have got full marks without peeking. If you opened a hint, it's "Almost" at best. When you miss, tag what went wrong; Progress turns those tags into your list of fixes.</li>
<li><b>Practice</b> once a few units are done: clear your review queue (misses come back the next day), then do a mixed set with the topic hidden.</li>
<li><b>Tools for the parts people find hardest:</b> the N and δ checker tests your scratch work, the definition builder drills the exact wording, Break the theorem and the T/F traps cover the tricky true/false, Spot the mistake trains you to see what graders take marks for.</li>
<li><b>Mock midterms</b> near the end, timed, then redo everything you lost marks on.</li>
</ol>
<h3>If you only have a few hours</h3>
<ul>
<li>Units 3, 6, 7, 11–13 first: ε–N proofs, recursive sequences, ε–δ proofs, asymptotes, ∞-limit proofs and continuity. They carry most of the long-answer marks.</li>
<li>Then the memorize sheet and the definition builder (you may have to state definitions).</li>
<li>Then one mock, timed.</li></ul>
<h3>Where this deck's content comes from</h3>
<p>The MATH 137 course notes and their solutions manual, the lecture notes of all seven instructors on LEARN, Quizzes 1–4 and the five practice quizzes, the Fall 2022–2025 midterms, the Quiz 3 common-errors sheet, Crowdmark class statistics for Fall 2025, the course's Ed Discussion board, and 239 UW Flow reviews. Past midterms covered slightly different topics (Ed, thread 66), so this deck follows the Oct 19 LEARN announcement for what's in scope.</p>`;

/* ===== What instructors said on Ed (paraphrased) ===== */
const INSTR=R`
<h2>What the course team said on Ed</h2>
<p class="lede">Answers from MATH 137 instructors and tutors on the course's Ed Discussion board this term, summarized and grouped by topic. They tell you what markers accept. Thread numbers are there so you can read the full answer.</p>
<h3>What's on the midterm</h3>
<ul>
<li>Coverage is up to the end of <b>2.8 Continuity</b>, as on LEARN. Past midterms covered slightly different topics, so don't treat them as a guide to what's in scope. (Threads 64, 66)</li>
<li>Questions are designed to be done with what's been taught so far, so avoid derivatives. (Thread 63)</li>
<li>You won't be asked to reproduce the proof of a theorem from the notes (like the FTL or the limit laws), but the techniques in those proofs can help on other questions. (Threads 19, 47)</li>
<li>Any end-of-section practice problem (not the ones marked challenge) is fair game for quizzes, and the midterm post on LEARN lists those problems first for midterm prep. The practice quizzes are basically last fall's real quizzes. (Threads 6, 27)</li></ul>
<h3>What markers want to see</h3>
<ul>
<li>Justify, don't just compute. For a squeeze argument, cite the Triangle Inequality and the Squeeze Theorem, and write $|\sin n|\leq1$. In their words, math "is not only about calculations, it's about communicating and justifying how you got your results." (Thread 42)</li>
<li>You can generally use variations of the log limit (like $\frac{\ln x}{x^p}\to0$). In a long answer, cite it: "by FLL", or "by FTL" for $\frac{\sin x}x$. (Thread 57)</li>
<li>Stick to the techniques from the course notes and lectures. The marking solutions follow those, so that's what the TAs will be looking for. (Thread 33)</li>
<li>Writing $\delta\leq a$ and $\delta\leq b$ (with $\delta\gt0$) is fine instead of $\delta=\min\{a,b\}$. (Thread 54)</li>
<li>For one-sided limits, writing $0\lt|x-a|\lt\delta$ together with $x\gt a$, or just $a\lt x\lt a+\delta$, are both fine. (Thread 55)</li>
<li>In an "$\infty\cdot1$" situation, you can argue it goes to $\infty$, but include a justification (for example, for large $n$, the factor is more than $\frac12$). (Thread 30)</li>
<li>Don't use a curly bracket to mean "and". It looks like a piecewise function to the TA. (Thread 10)</li>
<li>If $x\lt0$, don't say "substitute $x=0$". Argue directly, e.g. "since $x\lt0$, $-2x\gt0$". (Thread 5)</li></ul>
<h3>Proof technique</h3>
<ul>
<li>When you replace an expression with a bigger, simpler one in scratch work, you're not claiming they have the same limit. If $|a_n-L|\leq b_n$ and $b_n\lt\varepsilon$, then $|a_n-L|\lt\varepsilon$ too. (Thread 26)</li>
<li>You're always allowed to choose a bigger $N$ than you need. (Threads 14, 28)</li>
<li>A counterexample has to satisfy all the hypotheses of the statement. (Thread 20)</li>
<li>To show a function limit doesn't exist using the definition, the contradiction is that one number $L$ can't be in two intervals that don't overlap. (Thread 53)</li>
<li>To show a sequence like "1 on perfect squares, 1/n otherwise" diverges, use proof by contradiction like the $(-1)^n$ example. (Thread 33)</li>
<li>Rule 6 ($a_n\geq0$, then $a_n^\alpha\to a^\alpha$) is a sufficient condition. For whole-number powers, just use the product rule. (Thread 32)</li>
<li>For limits of rational functions at $\pm\infty$, don't memorize the theorem. Factor out the fastest-growing term. (Thread 58)</li></ul>
<h3>Studying</h3>
<ul>
<li>True/false questions are more abstract. Know the definitions and theorems inside out. For each theorem, ask: is the converse true? What if I drop a hypothesis? (Thread 38)</li>
<li>Do the examples in the course notes and lecture notes, then the end-of-section problems, then the practice quiz under real conditions, and compare to the solutions. (Thread 3)</li>
<li>For more problems: any calculus textbook, such as Stewart. You can ask an AI to make practice problems, but be careful: you might get problems beyond what this course covers. (Thread 23)</li>
<li>Only use the course notes on LEARN. Forrest's older MATH 137 notes online are out of date. (Thread 11)</li>
<li>More complicated trig identities will be given if the intended solution needs them. (Thread 17)</li></ul>
<h3>Filling in the answer sheet</h3>
<ul><li><b>Shade the bubbles, don't circle them.</b> Circled answers have been read as blank by the scanner (one student lost 8 marks this way). If you change an answer, cross out the wrong one and shade the right one; it gets sent for manual review. (Thread 41)</li></ul>`;

/* ===== Which limit method? flowchart ===== */
const FLOW=R`
<h2>Which limit method? A flowchart</h2>
<p class="lede">Ask these questions in order. The first "yes" tells you the method.</p>
<ol class="flow">
<li><b>Is it a recursive sequence ($a_{n+1}=$ something with $a_n$)?</b><br>→ Prove monotone and bounded by induction, use the MCT, then solve $L=f(L)$. (Unit 6)</li>
<li><b>Can you just plug in?</b> (Nothing divides by 0, no $\infty-\infty$.)<br>→ Plug in. Polynomials, sin, cos, eˣ, ln, roots are continuous. (Unit 13)</li>
<li><b>Is there a $\sin(\square)$ or $\tan(\square)$ with $\square\to0$?</b><br>→ Make $\frac{\sin\square}{\square}$ blocks: FTL. (Unit 10)</li>
<li><b>Is there a bounded wiggle ($\sin$, $\cos$, $(-1)^n$) whose inside does NOT go to 0?</b><br>→ Squeeze Theorem. (Units 5, 8)</li>
<li><b>Is there $|\cdot|$ or a piecewise formula that changes at the point?</b><br>→ Do each side separately. (Unit 9)</li>
<li><b>$\frac00$ with polynomials?</b> → Factor and cancel. <b>$\frac00$ with a square root?</b> → Conjugate. (Units 4, 8)</li>
<li><b>Nonzero over 0?</b><br>→ It blows up. Check the sign on each side to decide $+\infty$ or $-\infty$. (Unit 12)</li>
<li><b>$x\to\pm\infty$ or $n\to\infty$?</b><br>→ Divide by the fastest-growing term. Remember $\ln x\ll x^p\ll e^x$ and $\sqrt{x^2}=|x|$. (Units 4, 11)</li>
<li><b>$\infty-\infty$ with roots?</b> → Conjugate. <b>Difference of logs?</b> → Combine into one log, then move the limit inside. (Units 4, 13)</li>
<li><b>Asked to show it does not exist?</b><br>→ Two sequences going to the point (never equal to it) with different limits. (Unit 8)</li>
</ol>
<p class="paper-note">Never allowed on this midterm: L'Hôpital's rule and derivatives.</p>`;

/* ===== Outside resources ===== */
const RES=R`
<h2>Other resources</h2>
<ul>
<li><b>Mobius practice</b> (LEARN → Content → Practice Mobius Modules): repeatable problems with feedback, added Oct 22.</li>
<li><b>Course notes solutions manual</b> (LEARN → Content → Course Information): full solutions to every end-of-section problem. Every non-challenge problem is fair game.</li>
<li><b>Instructor notes</b> (LEARN → Instructor Specific Content): Bembenek's slides have in-class multiple choice that's very close to the real MC; Payne's typed notes are the cleanest read.</li>
<li><b>MathSoc review</b>: Sat Oct 24, 10 am–12 pm, M3 1006 (Fall 2024 paper).</li>
<li><b>Math Tutoring Centre</b>: MC 3022, drop in. <b>ISA office hours</b>: Mon and Fri 11–12, MC 4018A.</li>
<li><b>Extra ε–δ examples</b>: <a href="https://tutorial.math.lamar.edu/Classes/CalcI/DefnOfLimit.aspx" target="_blank" rel="noopener">Paul's Online Notes, "The Definition of the Limit"</a>. Its notation is slightly different but the method matches.</li>
<li><b>More problems</b>: Stewart's Calculus (any edition), chapter on limits. The instructors suggested it on Ed.</li>
<li><b>Don't use</b>: Forrest's older MATH 137 course notes that turn up in searches. They're out of date (Ed, thread 11).</li></ul>`;

/* ===== Counterexample library ===== */
const COUNTER=[
['$a_n=\\frac1n$','Positive terms with limit 0, so "$a_n\\gt0\\Rightarrow L\\gt0$" is false. Also: a convergent sequence that never equals its limit.'],
['$a_n=(-1)^n$','Bounded but divergent. Has convergent subsequences. $|a_n|$ converges but $a_n$ doesn\'t. Infinitely many terms near 1, yet no limit.'],
['$a_n=n$','Increasing and bounded below, but diverges. Unbounded.'],
['$a_n=(-1)^n n$','Unbounded but does not go to $\\infty$ (or $-\\infty$).'],
['$a_n=\\frac{(-1)^n}{n}$','Converges (to 0) but is not monotonic, and no tail is monotonic.'],
['$a_n=1$, $b_n=\\frac1n$','Both converge, $b_n\\neq0$, but $\\frac{a_n}{b_n}=n$ diverges.'],
['$a_n=0$, $b_n=(-1)^n$','$a_nb_n$ and $a_n$ converge, $b_n$ doesn\'t.'],
['$a_n=-n$, $b_n=0$, $c_n=n$','$a_n\\leq b_n\\leq c_n$ with both outer sequences divergent, yet $b_n$ converges.'],
['$f(x)=\\frac{|x|}{x}$','Both one-sided limits at 0 exist ($\\pm1$) but the limit doesn\'t. A jump, not a vertical asymptote.'],
['$f(x)=\\sin\\frac1x$','Bounded, but no limit at 0 (oscillates). $f(\\frac1{n\\pi})\\to0$ along one sequence, so one sequence proves nothing.'],
['$f(x)=x\\sin\\frac1x$','Has limit 0 at 0 (squeeze), even though $\\sin\\frac1x$ alone doesn\'t.'],
['$f(x)=\\frac{x^2-1}{x-1}$','Denominator is 0 at $x=1$ but it\'s a hole, not a vertical asymptote. The limit exists (2) though $f(1)$ is undefined.'],
['$f(x)=\\frac{\\sin x}{x}$','Crosses its horizontal asymptote $y=0$ infinitely often.'],
['$f(x)=e^x$','Has a horizontal asymptote ($y=0$) on the left only.'],
['$f(x)=\\frac1x$ for $x\\lt0$, $0$ for $x\\geq0$','Has a vertical asymptote at 0 even though the right side is fine. Left limit diverges, right limit exists.'],
['$f=\\frac1{x^2}$, $g=-\\frac1{x^2}$ at 0','Both blow up, but $f+g=0$: "$\\infty-\\infty$" can be anything.'],
['$f=1$ for $x\\geq0$, $-1$ for $x\\lt0$','$|f|$ is continuous but $f$ isn\'t. Also $f+(-f)$ is continuous though neither is.']
];

/* ===== Break the theorem (converse and dropped hypotheses) ===== */
const BREAK=[
{t:'u6',name:'Monotone Convergence Theorem',stmt:R`If $\{a_n\}$ is increasing and bounded above, then it converges.`,v:[
[R`If $\{a_n\}$ is bounded, it converges.`,1,R`$(-1)^n$. You need monotone too.`],
[R`If $\{a_n\}$ converges, it is monotonic.`,1,R`$\frac{(-1)^n}{n}$. That's the converse; it's false.`],
[R`If $\{a_n\}$ converges, it is bounded.`,0,R`True. A tail sits within 1 of $L$; finitely many other terms have a max and min.`],
[R`If $\{a_n\}$ is increasing and bounded below, it converges.`,1,R`$a_n=n$. Bounded <i>below</i> is automatic for increasing sequences and says nothing.`],
[R`If $\{a_n\}$ is increasing and converges, its limit is its least upper bound.`,0,R`True: that's part of the MCT.`]]},
{t:'u5',name:'Squeeze Theorem',stmt:R`If $a_n\leq b_n\leq c_n$ and $a_n\to L$ and $c_n\to L$, then $b_n\to L$.`,v:[
[R`If $a_n\leq b_n\leq c_n$, $a_n\to1$ and $c_n\to3$, then $b_n$ converges to something in $[1,3]$.`,1,R`Take $a_n=1$, $c_n=3$, $b_n=2+\frac{(-1)^n}2$. It bounces between 1.5 and 2.5 forever, so it never converges.`],
[R`If $|b_n|\leq c_n$ and $c_n\to0$, then $b_n\to0$.`,0,R`True: $-c_n\leq b_n\leq c_n$.`],
[R`If $|b_n|\leq c_n$ and $c_n\to1$, then $b_n\to1$.`,1,R`$b_n=(-1)^n$, $c_n=1$.`],
[R`If $a_n\leq b_n$ and $a_n\to\infty$, then $b_n\to\infty$.`,0,R`True: this one-sided squeeze works for $\infty$.`],
[R`If $a_n\lt b_n$ for all $n$ and both converge, then $\lim a_n\lt\lim b_n$.`,1,R`$-\frac1n\lt\frac1n$, both limits 0. Only $\leq$ survives a limit.`]]},
{t:'u4',name:'Arithmetic rules for limits',stmt:R`If $a_n\to a$ and $b_n\to b$, then $a_n+b_n\to a+b$, $a_nb_n\to ab$, and $\frac{a_n}{b_n}\to\frac ab$ if $b\neq0$.`,v:[
[R`If $a_n+b_n$ converges, then $a_n$ and $b_n$ both converge.`,1,R`$a_n=(-1)^n$, $b_n=-(-1)^n$.`],
[R`If $a_n\to a$, $b_n\to b$ and $b_n\neq0$ for all $n$, then $\frac{a_n}{b_n}$ converges.`,1,R`$a_n=1$, $b_n=\frac1n$: the limit $b$ is 0.`],
[R`If $a_n\to a$ then $|a_n|\to|a|$.`,0,R`True: $\big||a_n|-|a|\big|\leq|a_n-a|$.`],
[R`If $|a_n|\to|a|$ then $a_n\to a$.`,1,R`$(-1)^n$ with $a=1$.`],
[R`If $b_n\to0$ and $\frac{a_n}{b_n}$ converges, then $a_n\to0$.`,0,R`True (Theorem 1.3.3).`]]},
{t:'u3',name:'Limits and inequalities',stmt:R`If $a_n\geq0$ for all $n$ and $a_n\to L$, then $L\geq0$.`,v:[
[R`If $a_n\gt0$ for all $n$ and $a_n\to L$, then $L\gt0$.`,1,R`$\frac1n$. Strict inequalities become non-strict in the limit.`],
[R`If $a_n\lt3$ for all $n$ and $a_n\to L$, then $L\leq3$.`,0,'True.'],
[R`If $a_n\lt3$ for all $n$ and $a_n\to L$, then $L\lt3$.`,1,R`$3-\frac1n$.`],
[R`If $a_n\to L$ then infinitely many terms lie in $(L-1,L+1)$.`,0,'True (in fact all but finitely many do).']]},
{t:'u8',name:'Sequential Characterization',stmt:R`$\lim_{x\to a}f(x)=L$ iff $f(x_n)\to L$ for every sequence $x_n\to a$ with $x_n\neq a$.`,v:[
[R`If $f(\frac1n)\to L$, then $\lim_{x\to0}f(x)=L$.`,1,R`$\sin\frac\pi x$: zero at every $\frac1n$, but no limit.`],
[R`If $\lim_{x\to2}f(x)=5$ then $f(2+\frac1{n^2})\to5$.`,0,R`True: that sequence goes to 2 and never equals 2.`],
[R`If $x_n\to a$, $y_n\to a$ (never equal to $a$) and $f(x_n)$, $f(y_n)$ have different limits, then $\lim_{x\to a}f$ doesn't exist.`,0,'True. That is the standard DNE method.'],
[R`If $\lim f(x_n)$ exists for every sequence $x_n\to a$ ($x_n\neq a$), then $\lim_{x\to a}f(x)$ exists.`,0,R`True. (A slightly harder fact: if every such sequence gives a limit, they all give the same one.)`]]},
{t:'u9',name:'One-sided limits',stmt:R`$\lim_{x\to a}f(x)=L$ iff both one-sided limits exist and equal $L$.`,v:[
[R`If both one-sided limits at $a$ exist, then $\lim_{x\to a}f$ exists.`,1,R`$\frac{|x|}{x}$ at 0: they're $1$ and $-1$.`],
[R`If $\lim_{x\to a^-}f$ diverges, then so does $\lim_{x\to a^+}f$.`,1,R`$\frac1x$ on the left, $0$ on the right.`],
[R`If $\lim_{x\to a}f$ exists, then $f(a)$ exists.`,1,R`$\frac{x^2-1}{x-1}$ at 1.`]]},
{t:'u10',name:'Fundamental Trig Limit',stmt:R`$\lim_{x\to0}\frac{\sin x}{x}=1$.`,v:[
[R`$\lim_{x\to0}\frac{\sin(f(x))}{f(x)}=1$ for every function $f$.`,1,R`Only if $f(x)\to0$ (and $f\neq0$ near 0). $f(x)=\pi$ gives 0.`],
[R`$\lim_{x\to\infty}\frac{\sin x}{x}=1$.`,1,R`It's 0 (squeeze).`],
[R`If $f(x)\to0$ as $x\to a$ and $f(x)\neq0$ near $a$, then $\frac{\sin f(x)}{f(x)}\to1$.`,0,'True. This is how you use the FTL on anything.']]},
{t:'u13',name:'Continuity',stmt:R`If $f$ and $g$ are continuous at $a$, then so are $f+g$, $fg$, and $\frac fg$ (if $g(a)\neq0$).`,v:[
[R`If $f+g$ is continuous at $a$, then $f$ and $g$ are.`,1,R`A jump $f$ and $g=-f$.`],
[R`If $f$, $g$ are continuous at $a$, then $\frac fg$ is continuous at $a$.`,1,'Fails when g(a) = 0.'],
[R`If $f$ is continuous at $a$, then $|f|$ is.`,0,'True: composition with |x|.'],
[R`If $|f|$ is continuous at $a$, then $f$ is.`,1,R`$f=\pm1$ jumping at 0.`],
[R`If $\lim_{x\to a}f(x)$ exists, then $f$ is continuous at $a$.`,1,R`Need $f(a)$ defined and equal to the limit.`],
[R`If $f$ is continuous at $a$, then $\lim_{x\to a^-}f=\lim_{x\to a^+}f$.`,0,'True: both equal f(a).']]},
{t:'u12',name:'Limits involving ∞',stmt:R`If $f\to\infty$ and $g\to k\in\mathbb{R}$, then $f+g\to\infty$; if also $k\gt0$, then $fg\to\infty$.`,v:[
[R`If $f\to\infty$ and $g\to\infty$ then $f-g\to0$.`,1,R`$f=\frac2{x^2}$, $g=\frac1{x^2}$ at 0.`],
[R`If $f\to\infty$ and $g\to0$ then $fg\to0$.`,1,R`$f=\frac1{x^2}$, $g=x^2$: product 1.`],
[R`If $f\to\infty$ and $g\to-3$ then $fg\to-\infty$.`,0,'True: negative constant flips the sign.'],
[R`If $f\to-\infty$ and $g\to-\infty$ then $f+g\to-\infty$.`,0,'True.']]},
{t:'u11',name:'Asymptotes',stmt:R`$x=a$ is a VA if a one-sided limit at $a$ is $\pm\infty$; $y=L$ is an HA if $f\to L$ as $x\to\infty$ or $x\to-\infty$.`,v:[
[R`If $x=a$ is a vertical asymptote, $f(a)$ is undefined.`,1,R`Define $f(0)=5$ for $\frac1x$.`],
[R`A function can't cross its horizontal asymptote.`,1,R`$\frac{\sin x}{x}$.`],
[R`A function has at most two horizontal asymptotes.`,0,'True: one each way.'],
[R`If $q(a)=0$ then $\frac{p(x)}{q(x)}$ has a vertical asymptote at $a$.`,1,'Could be a hole if p(a) = 0 too.']]}
];

/* ===== Spot the mistake ===== */
const SPOT=[
{t:'u3',q:R`Prove $\lim\frac{n+3}{2n+5}=\frac12$.`,lines:[R`Let $\varepsilon\gt0$.`,R`Choose $N=\frac1{4\varepsilon}$.`,R`Then $\left|\frac{n+3}{2n+5}-\frac12\right|=\frac1{4n+10}\lt\frac1{4n}\lt\varepsilon$.`,R`So the limit is $\frac12$.`],bad:2,why:R`It never says "Let $n\gt N$", and the step $\frac1{4n}\lt\varepsilon$ is only true because $n\gt N$. On a real Fall 2025 paper this cost a full mark out of 4.`,fix:R`Add "Let $n\gt N$." Then write $\frac1{4n}\lt\frac1{4N}=\varepsilon$.`},
{t:'u7',q:R`Prove $\lim_{x\to1}(x^2+3x)=4$.`,lines:[R`Let $\varepsilon\gt0$.`,R`Let $\delta=\dfrac{\varepsilon}{|x+4|}$.`,R`If $0\lt|x-1|\lt\delta$, then $|x^2+3x-4|=|x-1||x+4|\lt\delta|x+4|=\varepsilon$.`],bad:1,why:R`δ depends on $x$. δ has to be chosen before $x$, using only ε.`,fix:R`Restrict $\delta\leq1$ to get $|x+4|\lt6$, then $\delta=\min\{1,\frac\varepsilon6\}$.`},
{t:'u7',q:R`Prove $\lim_{x\to2}(2x^2-3x+1)=3$.`,lines:[R`Let $\varepsilon\gt0$ and $\delta=\frac\varepsilon7$.`,R`Suppose $0\lt|x-2|\lt\delta$.`,R`Then $1\lt x\lt3$, so $|2x+1|\lt7$.`,R`So $|2x^2-3x-2|=|x-2||2x+1|\lt7\delta=\varepsilon$.`],bad:2,why:R`$1\lt x\lt3$ needs $|x-2|\lt1$, but nothing says $\delta\leq1$. If $\varepsilon=70$, $\delta=10$ and $x=11$ is allowed.`,fix:R`Use $\delta=\min\{1,\frac\varepsilon7\}$ and say which half of the min you're using.`},
{t:'u7',q:R`Prove $\lim_{x\to-3}(5x+2)=-13$.`,lines:[R`Suppose $|5x+2-(-13)|\lt\varepsilon$.`,R`Then $5|x+3|\lt\varepsilon$, so $|x+3|\lt\frac\varepsilon5$.`,R`So $\delta=\frac\varepsilon5$ works.`],bad:0,why:R`It starts by assuming the conclusion and works backwards. That's scratch work, not a proof (Quiz 3 common errors).`,fix:R`"Let $\varepsilon\gt0$. Let $\delta=\frac\varepsilon5$. Suppose $0\lt|x+3|\lt\delta$. Then $|5x+15|=5|x+3|\lt5\delta=\varepsilon$."`},
{t:'u4',q:R`Find $\lim\frac{\sin n}{n}$.`,lines:[R`$\lim\frac{\sin n}{n}=\lim\frac1n\cdot\lim\sin n$`,R`$=0\cdot\lim\sin n$`,R`$=0$.`],bad:0,why:R`The product rule only works when both limits exist. $\lim\sin n$ doesn't. (Bembenek's Week 3 T/F asks exactly this.)`,fix:R`Squeeze: $-\frac1n\leq\frac{\sin n}{n}\leq\frac1n$, both $\to0$.`},
{t:'u6',q:R`$a_1=1$, $a_{n+1}=2a_n$. Find $\lim a_n$.`,lines:[R`Let $L=\lim a_n$.`,R`Then $L=\lim a_{n+1}=\lim 2a_n=2L$.`,R`So $L=0$.`],bad:0,why:R`The limit was never shown to exist. In fact $1,2,4,8,\dots$ diverges.`,fix:'Prove monotone and bounded first (MCT), or be told it converges, before solving L = f(L).'},
{t:'u13',q:R`Find all $k$ with $k^2=k$ (continuity condition).`,lines:[R`$k^2=k$.`,R`Divide both sides by $k$: $k=1$.`],bad:1,why:R`Dividing by $k$ assumes $k\neq0$, which loses $k=0$. A real F25 paper lost a mark with the comment "k = 0 as well".`,fix:R`$k^2-k=0\Rightarrow k(k-1)=0\Rightarrow k=0$ or $k=1$.`},
{t:'u8',q:R`Show $\lim_{x\to2}f(x)$ DNE for $f=\frac{x^2-4}{|x-2|}$.`,lines:[R`Let $x_n=2$. Then $f(x_n)=f(2)$...`,R`Let $y_n=2+\frac1n$. Then $f(y_n)=y_n+2\to4$.`,R`Different limits, so DNE.`],bad:0,why:R`The sequences must never equal 2 (and $f(2)$ isn't even defined).`,fix:R`Use $x_n=2-\frac1n$: $f(x_n)=-(x_n+2)\to-4$.`},
{t:'u11',q:R`Find all horizontal asymptotes of $\frac{\sqrt{x^2+1}}{x+3}$.`,lines:[R`For $x\gt0$, divide by $x$: $\frac{\sqrt{1+1/x^2}}{1+3/x}$.`,R`As $x\to\infty$ this $\to1$.`,R`So the only horizontal asymptote is $y=1$.`],bad:2,why:R`Never checked $x\to-\infty$. There, $\sqrt{x^2}=|x|=-x$, giving $y=-1$ as well.`,fix:R`Do $x\to-\infty$ separately with $\sqrt{x^2}=-x$.`},
{t:'u10',q:R`Find $\lim_{x\to0}x\sin\frac1x$.`,lines:[R`$x\sin\frac1x=\dfrac{\sin(1/x)}{1/x}$.`,R`By the FTL, this $\to1$.`],bad:1,why:R`The FTL needs the inside to go to 0. Here $\frac1x\to\infty$.`,fix:R`Squeeze: $-|x|\leq x\sin\frac1x\leq|x|$, so the limit is 0.`},
{t:'u12',q:R`$f\to\infty$, $g\to k\gt0$. Prove $fg\to\infty$.`,lines:[R`Let $M\gt0$.`,R`Since $f\to\infty$, $|f(x)-\infty|\lt\varepsilon$ near $a$.`,R`...`],bad:1,why:R`"$|f(x)-\infty|$" means nothing. The definition of $f\to\infty$ is "for every $M\gt0$ there's δ with $f(x)\gt M$". (F25 grader: "Incorrect statement for f(x)".)`,fix:R`Start "Let $M\gt0$" and use $f(x)\gt\frac{2M}{k}$ and $g(x)\gt\frac k2$.`},
{t:'u12',q:R`Find all vertical asymptotes of $\frac{x^2-1}{x-1}$.`,lines:[R`The denominator is 0 at $x=1$.`,R`So $x=1$ is a vertical asymptote.`],bad:1,why:R`It's $x+1$ with a hole. The limit at 1 is 2, finite.`,fix:'Check the limit: only nonzero/0 blows up.'},
{t:'u8',q:R`Find $\lim_{x\to0^-}x\sin\frac1x$.`,lines:[R`$-1\leq\sin\frac1x\leq1$.`,R`Multiply by $x$: $-x\leq x\sin\frac1x\leq x$.`,R`Both sides $\to0$, so the limit is 0.`],bad:1,why:R`For $x\lt0$, multiplying by $x$ flips the inequalities.`,fix:R`Use $|x\sin\frac1x|\leq|x|$, i.e. $-|x|\leq x\sin\frac1x\leq|x|$.`},
{t:'u4',q:R`$a_n\to L$, $b_n\to M$. Prove $a_n+b_n\to L+M$.`,lines:[R`Let $\varepsilon\gt0$. Pick $N_1$ with $|a_n-L|\lt\frac\varepsilon2$ for $n\gt N_1$, and $N_2$ with $|b_n-M|\lt\frac\varepsilon2$ for $n\gt N_2$.`,R`Let $N=N_1$ and $n\gt N$.`,R`Then $|(a_n+b_n)-(L+M)|\leq|a_n-L|+|b_n-M|\lt\varepsilon$.`],bad:1,why:R`With $N=N_1$, the bound on $b_n$ isn't guaranteed.`,fix:R`$N=\max\{N_1,N_2\}$.`},
{t:'u6',q:R`$a_1=2$, $a_{n+1}=\sqrt{2a_n+5}$. Show $a_n\leq4$ for all $n$.`,lines:[R`Base case: $a_1=2\leq4$.`,R`Assume $a_n\leq4$ for all $n$.`,R`Then $a_{n+1}=\sqrt{2a_n+5}\leq\sqrt{13}\leq4$.`,R`So $a_n\leq4$ for all $n$ by induction.`],bad:1,why:R`That assumes the thing you're trying to prove. The induction hypothesis is about one fixed $k$, not all $n$. (Quiz 3 common error: "incorrect or missing induction hypothesis".)`,fix:R`"Assume $a_k\leq4$ for some $k\geq1$. Then $a_{k+1}=\sqrt{2a_k+5}\leq\sqrt{13}\leq4$."`}
];

/* ===== Definition builder ===== */
const DEFS=[
{t:'u3',name:R`$\lim_{n\to\infty}a_n=L$`,parts:['For every ε > 0','there exists N ∈ ℝ','such that if n > N,','then |aₙ − L| < ε.'],decoys:['There exists ε > 0','for every N ∈ ℝ','such that if n < N,','then |aₙ − L| > ε.']},
{t:'u3',name:R`$\lim_{n\to\infty}a_n=\infty$`,parts:['For every M > 0','there exists N ∈ ℝ','such that if n > N,','then aₙ > M.'],decoys:['There exists M > 0','then aₙ < M.','then |aₙ − M| < ε.']},
{t:'u3',name:R`$\lim_{n\to\infty}a_n=-\infty$`,parts:['For every M < 0','there exists N ∈ ℝ','such that if n > N,','then aₙ < M.'],decoys:['For every M > 0','then aₙ > M.']},
{t:'u7',name:R`$\lim_{x\to a}f(x)=L$`,parts:['For every ε > 0','there exists δ > 0','such that if 0 < |x − a| < δ,','then |f(x) − L| < ε.'],decoys:['such that if |f(x) − L| < ε,','then 0 < |x − a| < δ.','there exists δ < 0','such that if |x − a| > δ,']},
{t:'u9',name:R`$\lim_{x\to a^+}f(x)=L$`,parts:['For every ε > 0','there exists δ > 0','such that if a < x < a + δ,','then |f(x) − L| < ε.'],decoys:['such that if a − δ < x < a,','then |f(x) − a| < ε.']},
{t:'u11',name:R`$\lim_{x\to\infty}f(x)=L$`,parts:['For every ε > 0','there exists N ∈ ℝ','such that if x > N,','then |f(x) − L| < ε.'],decoys:['there exists δ > 0','such that if 0 < |x − N| < δ,']},
{t:'u12',name:R`$\lim_{x\to a^+}f(x)=\infty$`,parts:['For every M > 0','there exists δ > 0','such that if a < x < a + δ,','then f(x) > M.'],decoys:['then |f(x) − M| < ε.','such that if x > M,','For every ε > 0']},
{t:'u13',name:R`$f$ is continuous at $a$ (ε–δ)`,parts:['For every ε > 0','there exists δ > 0','such that if |x − a| < δ,','then |f(x) − f(a)| < ε.'],decoys:['then |f(x − a)| < ε.','then |f(x) − L| < ε.','there exists ε > 0']},
{t:'u13',name:R`$f$ is continuous at $a$ (three conditions)`,parts:['f(a) is defined,','lim x→a f(x) exists,','and lim x→a f(x) = f(a).'],decoys:['lim x→a⁺ f(x) exists,','f is differentiable at a,','and f(a) = 0.']},
{t:'u6',name:'Monotone Convergence Theorem',parts:['If {aₙ} is increasing','and bounded above,','then {aₙ} converges','to its least upper bound.'],decoys:['and bounded below,','to its greatest lower bound.','then {aₙ} diverges to ∞']},
{t:'u5',name:'Squeeze Theorem (sequences)',parts:['If aₙ ≤ bₙ ≤ cₙ for all n > M','and lim aₙ = L = lim cₙ,','then lim bₙ = L.'],decoys:['and lim aₙ ≤ lim cₙ,','then bₙ is bounded.']},
{t:'u8',name:'Sequential Characterization',parts:['lim x→a f(x) = L if and only if','for every sequence xₙ → a','with xₙ ≠ a for all n,','we have f(xₙ) → L.'],decoys:['for some sequence xₙ → a','with xₙ = a for all n,']},
{t:'u12',name:'Vertical asymptote',parts:['x = a is a vertical asymptote of f if','lim x→a⁺ f(x) = ±∞','or lim x→a⁻ f(x) = ±∞.'],decoys:['and lim x→a⁻ f(x) = ±∞.','f(a) is undefined.']},
{t:'u11',name:'Horizontal asymptote',parts:['y = L is a horizontal asymptote of f if','lim x→∞ f(x) = L','or lim x→−∞ f(x) = L.'],decoys:['and lim x→−∞ f(x) = L.','f(x) never equals L.']}
];

/* ===== N and δ checker problems =====
   kind: 'N' (sequence to L), 'M' (sequence to ∞), 'd' (function limit). f is evaluated in JS. */
const CHECK=[
{t:'u3',kind:'N',tex:R`\lim_{n\to\infty}\frac{2n}{3n+4}=\frac23`,f:n=>2*n/(3*n+4),L:2/3,hint:R`$\left|a_n-\frac23\right|=\frac8{9n+12}$. Try $N=\frac{8}{9\varepsilon}$.`},
{t:'u3',kind:'N',tex:R`\lim_{n\to\infty}\frac{n+3}{2n+5}=\frac12`,f:n=>(n+3)/(2*n+5),L:0.5,hint:R`$\frac1{4n+10}\lt\frac1{4n}$.`},
{t:'u3',kind:'N',tex:R`\lim_{n\to\infty}\frac{n^2+1}{2n^2+3}=\frac12`,f:n=>(n*n+1)/(2*n*n+3),L:0.5,hint:R`$\frac1{4n^2+6}\lt\frac1{4n^2}$, so $N=\sqrt{\frac1{4\varepsilon}}$.`},
{t:'u3',kind:'N',tex:R`\lim_{n\to\infty}\frac{3n-1}{n+2}=3`,f:n=>(3*n-1)/(n+2),L:3,hint:R`$\frac7{n+2}\lt\frac7n$.`},
{t:'u3',kind:'N',tex:R`\lim_{n\to\infty}\frac{2n}{4n+3}=\frac12`,f:n=>2*n/(4*n+3),L:0.5,hint:R`$\left|a_n-\frac12\right|=\frac{3}{2(4n+3)}\lt\frac3{8n}$.`},
{t:'u3',kind:'N',tex:R`\lim_{n\to\infty}\frac{\sin n}{n^2+6}=0`,f:n=>Math.sin(n)/(n*n+6),L:0,hint:R`$\leq\frac{1}{n^2}\leq\frac1n$.`},
{t:'u3',kind:'M',tex:R`\lim_{n\to\infty}\frac{n^2}{3n+1}=\infty`,f:n=>n*n/(3*n+1),hint:R`For $n\geq1$, $\frac{n^2}{3n+1}\geq\frac n4$. Try $N=4M$.`},
{t:'u3',kind:'M',tex:R`\lim_{n\to\infty}(1+n^2)=\infty`,f:n=>1+n*n,hint:R`$1+n^2\gt n^2$. Try $N=\sqrt M$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to-3}(5x+2)=-13`,f:x=>5*x+2,a:-3,L:-13,hint:R`Linear: $\delta=\frac\varepsilon5$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to2}(2x^2-3x+1)=3`,f:x=>2*x*x-3*x+1,a:2,L:3,hint:R`$|x-2||2x+1|$, with $|2x+1|\lt7$ when $|x-2|\lt1$. Try $\min(1,\varepsilon/7)$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to1}(x^2+3x)=4`,f:x=>x*x+3*x,a:1,L:4,hint:R`$|x-1||x+4|$; try $\min(1,\varepsilon/6)$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to2}\frac1{x^3}=\frac18`,f:x=>1/(x*x*x),a:2,L:1/8,hint:R`Try $\min(1,\frac{8\varepsilon}{19})$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to3}\frac2{x+3}=\frac13`,f:x=>2/(x+3),a:3,L:1/3,hint:R`Try $\min(1,15\varepsilon)$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to1}x^3=1`,f:x=>x*x*x,a:1,L:1,hint:R`Try $\min(1,\varepsilon/7)$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to4}\sqrt x=2`,f:x=>Math.sqrt(x),a:4,L:2,hint:R`$|\sqrt x-2|=\frac{|x-4|}{\sqrt x+2}\leq\frac{|x-4|}2$. Keep $x\geq0$: try $\min(4,2\varepsilon)$.`},
{t:'u7',kind:'d',tex:R`\lim_{x\to3}\frac1{x^2}=\frac19`,f:x=>1/(x*x),a:3,L:1/9,hint:R`Try $\min(1,\frac{36\varepsilon}{7})$.`}
];

/* ===== Error tags (shared idea with the MATH 135 deck) ===== */
const ERR=[
['start','Didn’t know how to start','Read “How 137 thinks” and the flowchart',()=>goLearn('u0',0)],
['method','Picked the wrong method','Do the “Which method?” drill',()=>goPractice('tools')],
['def','Got a definition or theorem wrong','Definition builder and flashcards',()=>goPractice('defs')],
['scratch','Scratch work / choosing N or δ','Test your N or δ in the checker',()=>goPractice('checker')],
['proof','Proof structure (no “let n > N”, worked backwards, δ not min)','Do Spot the mistake',()=>goPractice('spot')],
['justify','Didn’t justify a step or name the theorem','Re-read the answers from Ed in Notes',()=>goNotes('instr')],
['case','Missed a case, a side, or a direction (±∞)','Re-read the unit’s traps box',null],
['hyp','Used a theorem whose conditions weren’t met','Do Break the theorem',()=>goPractice('break')],
['alg','Algebra or sign slip','Slow down and check each line',null]
];

/* ===== More questions: Bembenek's in-class polls and homework (Fall 2026 slides) ===== */
B({src:'Bembenek W1',t:'u1',k:'tf',q:R`Any function $f(x)=x^{2k}$ with $k\in\mathbb{N}$ is even.`,a:0,s:R`TRUE: $(-x)^{2k}=x^{2k}$.`});
B({src:'Bembenek W1',t:'u1',k:'mc',q:R`$f(x)=\frac1{x^2}$, $g(x)=\sqrt x$. The domain of $f(g(x))$ is`,o:[R`$\mathbb{R}$`,R`$\mathbb{R}\setminus\{0\}$`,R`$(0,\infty)$`,'None of the above'],a:2,s:R`Need $x\geq0$ for $\sqrt x$, and $\sqrt x\neq0$ for $\frac1{(\sqrt x)^2}$. So $x\gt0$. Simplifying to $\frac1x$ first and answering $\mathbb{R}\setminus\{0\}$ is the trap.`});
B({src:'Bembenek W1',t:'u1',k:'tf',q:R`For all functions $f$ and $g$, $f\circ g=g\circ f$.`,a:1,s:R`FALSE: $f=x^2$, $g=x+1$: $(x+1)^2\neq x^2+1$.`});
B({src:'Bembenek W1',t:'u2',k:'tf',q:R`If $a\lt b$ and $c\lt d$, then $a+c\lt b+d$.`,a:0,s:'TRUE: add the inequalities.'});
B({src:'Bembenek W1',t:'u2',k:'tf',q:R`If $|x|\gt|y|$ then $x\gt y$.`,a:1,s:R`FALSE: $x=-5$, $y=1$.`});
B({src:'Bembenek W1',t:'u2',k:'sa',q:R`Find all $x$ with $|2x-1|+|x+3|\leq3$.`,s:R`Cases at $-3$ and $\frac12$. $x\lt-3$: $-3x-2\leq3\Rightarrow x\geq-\frac53$, none. $-3\leq x\lt\frac12$: $-x+4\leq3\Rightarrow x\geq1$, none. $x\geq\frac12$: $3x+2\leq3\Rightarrow x\leq\frac13$, none. <b>No solutions.</b> (The smallest the left side gets is $3.5$, at $x=\frac12$.) Don't panic when a case analysis gives the empty set.`});
B({src:'Bembenek W1',t:'u2',k:'sa',q:R`Solve $|3-x|\lt6$.`,s:R`$|x-3|\lt6\iff-3\lt x\lt9$.`});
B({src:'Bembenek W2',t:'u3',k:'tf',q:R`We showed that for $n\geq4$, $\left|\frac1{n^2}-0\right|\lt\varepsilon$ when $\varepsilon=\frac1{10}$. Therefore we have proven $\frac1{n^2}\to0$.`,a:1,s:R`FALSE: the definition needs it for <b>every</b> $\varepsilon\gt0$, not one value.`});
B({src:'Bembenek W2',t:'u3',k:'tf',q:R`The sequence $a_n=(-1)^n$ has a limit of 1.`,a:1,s:R`FALSE: it diverges. Every tail contains $-1$, which is outside $(0,2)$.`});
B({src:'Bembenek W2',t:'u3',k:'la',pts:4,q:R`Prove with the ε–N definition that $\displaystyle\lim_{n\to\infty}\frac{2n}{4n+3}=\frac12$.`,s:R`$\left|\frac{2n}{4n+3}-\frac12\right|=\frac{3}{2(4n+3)}\lt\frac3{8n}$. Let $\varepsilon\gt0$, $N=\frac3{8\varepsilon}$, $n\gt N$: $\frac{3}{2(4n+3)}\lt\frac3{8n}\lt\frac3{8N}=\varepsilon$. □`,r:[['Let ε > 0, N stated',1],['Let n > N',1],['Correct simplification',1],['Chain < ε',1]]});
B({src:'Bembenek W2',t:'u3',k:'la',pts:4,q:R`Prove with the definition that $\lim_{n\to\infty}(1-n^2)=-\infty$.`,s:R`Let $M\lt0$. Choose $N=\sqrt{1-M}$. If $n\gt N$ then $n^2\gt1-M$, so $1-n^2\lt M$. □`,r:[['Let M < 0 (correct definition)',1],['N = √(1 − M) found',1.5],['Chain to 1 − n² < M',1.5]]});
B({src:'Bembenek W2',t:'u4',k:'la',pts:3,q:R`$a_n\to L$. Using only the definition, prove $5a_n+2\to5L+2$.`,s:R`Let $\varepsilon\gt0$. Take $N$ with $n\gt N\Rightarrow|a_n-L|\lt\frac\varepsilon5$. For $n\gt N$: $|(5a_n+2)-(5L+2)|=5|a_n-L|\lt\varepsilon$. □`});
B({src:'Bembenek W2',t:'u4',k:'sa',q:R`Find (a) $\lim\frac{3n+2}{2n-1}$ (b) $\lim\frac{4n^2+5n}{n^3-1}$ (c) $\lim\frac{7-n^4}{1+n^3}$.`,s:R`(a) $\frac32$ (b) $0$ (c) $-\infty$ (top degree bigger, leading coefficients have opposite signs).`});
B({src:'Bembenek W3',t:'u5',k:'tf',q:R`$\displaystyle\lim\frac{\sin n}{n}=\lim\frac1n\cdot\lim\sin n=0$. This calculation is valid.`,a:1,s:R`FALSE: $\lim\sin n$ doesn't exist, so the product rule doesn't apply. The answer 0 is right, but the reason is the Squeeze Theorem.`});
B({src:'Bembenek W3',t:'u5',k:'tf',q:R`$a_n\leq b_n\leq c_n$, $a_n\to\alpha$, $c_n\to\beta$ with $\alpha\lt\beta$. Then $b_n\to L$ for some $L$ with $\alpha\lt L\lt\beta$.`,a:1,s:R`FALSE: $b_n$ might not converge at all (wiggle between them).`});
B({src:'Bembenek W3',t:'u5',k:'sa',q:R`$\displaystyle\lim_{n\to\infty}\frac{2n+(-1)^n}{n+1}$`,s:R`$\frac{2n-1}{n+1}\leq a_n\leq\frac{2n+1}{n+1}$, both $\to2$. Limit $2$.`});
B({src:'Bembenek W3',t:'u6',k:'tf',q:R`If $\{a_n\}$ is increasing and bounded below, then it diverges.`,a:1,s:R`FALSE: $1-\frac1n$ is increasing, bounded below, and converges. For an increasing sequence, "bounded below" tells you nothing: it could converge ($1-\frac1n$) or diverge ($n$). The MCT needs bounded <b>above</b>.`});
B({src:'Bembenek W3',t:'u6',k:'mc',q:R`Which sequence is NOT monotone?`,o:[R`$\frac1n$`,R`$0$`,R`$(-3)^n$`,R`$n^2$`],a:2,s:R`$(-3)^n$ alternates sign. A constant sequence counts as monotone.`});
B({src:'Bembenek W3',t:'u6',k:'la',pts:6,q:R`$a_1=2$, $a_{n+1}=\sqrt{7+a_n}$. Prove it converges and find its limit.`,s:R`Fixed point: $L^2=7+L$, $L=\frac{1+\sqrt{29}}2\approx3.19$, so use bound $4$. Bound: $a_1\leq4$; $a_k\leq4\Rightarrow a_{k+1}\leq\sqrt{11}\leq4$. Increasing: $a_2=3\geq2$; $a_k\leq a_{k+1}\Rightarrow\sqrt{7+a_k}\leq\sqrt{7+a_{k+1}}$. MCT. $L=\frac{1+\sqrt{29}}2$ (the other root is negative).`,r:[['Bound by induction',2],['Increasing by induction',2],['MCT',1],['Correct L, negative root rejected',1]]});
B({src:'Bembenek W3',t:'u6',k:'la',pts:6,q:R`$a_1=1$, $a_{n+1}=\frac13a_n+2$. (a) Show $a_n\leq3$. (b) Show it's increasing. (c) Converges? (d) Limit.`,s:R`(a) $a_1\leq3$; $a_k\leq3\Rightarrow a_{k+1}\leq1+2=3$. (b) $a_2=\frac73\geq1$; $a_k\leq a_{k+1}\Rightarrow\frac{a_k}3+2\leq\frac{a_{k+1}}3+2$. (c) MCT. (d) $L=\frac L3+2\Rightarrow L=3$.`});
B({src:'Bembenek W3',t:'u7',k:'mc',q:R`$\delta=\frac\varepsilon8$ works in an ε–δ proof. Which other choice is also guaranteed to work?`,o:[R`$\frac\varepsilon4$`,R`$\varepsilon$`,R`$\min\{10,\frac\varepsilon8\}$`,'None of them'],a:2,s:R`Any smaller positive δ works. $\min\{10,\frac\varepsilon8\}\leq\frac\varepsilon8$. (So does $\frac\varepsilon9$.)`});
B({src:'Bembenek W3',t:'u7',k:'la',pts:4,q:R`ε–δ: prove $\lim_{x\to5}x^2=25$.`,s:R`$|x^2-25|=|x-5||x+5|$. If $|x-5|\lt1$ then $4\lt x\lt6$, $|x+5|\lt11$. $\delta=\min\{1,\frac\varepsilon{11}\}$: $|x^2-25|\lt11\cdot\frac\varepsilon{11}=\varepsilon$. □`});
B({src:'Bembenek W4',t:'u8',k:'mc',q:R`$\displaystyle\lim_{x\to1}\frac{x^3+10x^2+13x-24}{x-1}=$`,o:[R`$0$`,R`$36$`,'DNE','None of the above'],a:1,s:R`Numerator is 0 at $x=1$, so factor: $(x-1)(x^2+11x+24)$. Limit $1+11+24=36$.`});
B({src:'Bembenek W4',t:'u8',k:'mc',q:R`$\displaystyle\lim_{x\to2}\frac{x^2-4}{x^2+3x+1}=$`,o:[R`$0$`,'DNE',R`$1$`,R`$-1$`],a:0,s:R`Bottom is $11\neq0$, so plug in: $\frac0{11}=0$. Not every $x^2-4$ is a 0/0 problem.`});
B({src:'Bembenek W4',t:'u9',k:'sa',q:R`$f=-100$ ($x\leq0$), $0$ ($0\lt x\leq1$), $x^2+1$ ($x\gt1$). Find $\lim_{x\to0^-}f$, $\lim_{x\to0^+}f$, $\lim_{x\to1^-}f$, $\lim_{x\to1^+}f$.`,s:R`$-100$, $0$, $0$, $2$.`});
B({src:'Bembenek W4',t:'u9',k:'mc',q:R`$f=x^2+1$ ($x\lt-1$), $\sqrt x$ ($0\leq x\lt4$), $|x-2|$ ($x\gt4$). Which statements are true? (i) $\lim_{x\to0^-}f=1$ (ii) $\lim_{x\to0^+}f=0$ (iii) $\lim_{x\to0}f=0$ (iv) $\lim_{x\to4}f=2$`,o:['(ii) only','(ii) and (iv) only','(ii), (iii) and (iv)','All four'],a:1,s:R`$f$ isn't defined on $(-1,0)$, so there's no left limit at 0, and the two-sided limit at 0 doesn't exist (the definition needs $f$ defined on both sides). At 4: $\sqrt4=2$ and $|4-2|=2$.`});
B({src:'Bembenek W4',t:'u11',k:'tf',q:R`Assume $\lim_{x\to\infty}\frac{\sin x}{x}=0$. Then $y=0$ is a horizontal asymptote of $\frac{\sin x}{x}$.`,a:0,s:'TRUE, even though the graph crosses y = 0 infinitely often.'});
B({src:'Bembenek W4',t:'u11',k:'mc',q:R`$\displaystyle\lim_{x\to-\infty}\frac{x^2+2x+1}{x-7}=$`,o:[R`$\infty$`,R`$-\infty$`,R`$0$`,R`$1$`],a:1,s:R`$\approx\frac{x^2}{x}=x\to-\infty$.`});
B({src:'Bembenek W4',t:'u11',k:'mc',q:R`$\displaystyle\lim_{x\to\infty}\frac{\sin(3x^2+7)}{x}=$`,o:[R`$\infty$`,R`$-\infty$`,R`$0$`,R`$1$`],a:2,s:R`Squeeze between $\pm\frac1x$. Not the FTL: the inside doesn't go to 0.`});
B({src:'Bembenek W4',t:'u11',k:'sa',q:R`Find (a) $\lim_{x\to\infty}\frac{\ln x}{x^{1/1000}}$ (b) $\lim_{x\to\infty}\frac{\ln(x^{100})}{x}$ (c) $\lim_{x\to\infty}\frac{\ln(x^{200})}{\sqrt x}$ (d) $\lim_{x\to0^+}x^p\ln x$ for $p\gt0$.`,s:R`All are $0$. (b),(c): $\ln(x^k)=k\ln x$, then FLL. (d): powers beat logs near 0 too.`});
B({src:'Bembenek MT',t:'u12',k:'sa',q:R`$\displaystyle\lim_{x\to1^-}\frac{x^2+1}{x-1}$`,s:R`Top $\to2$, bottom $\to0^-$: $-\infty$.`});
B({src:'Bembenek MT',t:'u12',k:'mc',q:R`How many vertical asymptotes does $f=\frac{x^2-3x+2}{x^2-5x+6}$ have?`,o:['0','1','2'],a:1,s:R`$\frac{(x-1)(x-2)}{(x-2)(x-3)}$: hole at 2, VA at $x=3$ only.`});
B({src:'Bembenek MT',t:'u12',k:'tf',q:R`$f=0$ for $x\leq0$ and $\frac1x$ for $x\gt0$ has a vertical asymptote at $x=0$.`,a:0,s:R`TRUE: the right-hand limit is $\infty$.`});
B({src:'Bembenek MT',t:'u12',k:'sa',q:R`Find all vertical and horizontal asymptotes of $f=\frac{x-3}{x+1}$.`,s:R`VA $x=-1$; HA $y=1$ (both directions).`});
B({src:'Bembenek MT',t:'u13',k:'mc',q:R`Which is continuous at $x=0$?`,o:[R`$|x|$`,R`$\frac{x^3-x}{x}$`,R`$x$ for $x\geq0$, $2$ for $x\lt0$`,R`$\sin\frac1x$ with $f(0)=0$`],a:0,s:R`(b) isn't defined at 0. (c) jumps. (d) has no limit at 0.`});
B({src:'Bembenek MT',t:'u13',k:'mc',q:R`Where is $f(x)=\frac{x^2+x-2}{x^2-4x+3}$ continuous?`,o:[R`$(-\infty,\infty)$`,R`$(-\infty,1)\cup(1,3)\cup(3,\infty)$`,R`$(-\infty,3)\cup(3,\infty)$`,R`$(-\infty,1)\cup(1,\infty)$`],a:1,s:R`A rational function is continuous where its denominator isn't 0: $x\neq1,3$. A hole at 1 still means $f$ isn't defined there.`});
B({src:'Bembenek MT',t:'u13',k:'sa',q:R`For which $x$ is $\cos(\ln x)$ continuous?`,s:R`$x\gt0$: $\ln$ is continuous on $(0,\infty)$ and $\cos$ everywhere, so the composition is continuous on $(0,\infty)$.`});
