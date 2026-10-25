const PLAN=[
 {date:'2026-10-24',label:'Sat Oct 24',what:'Unit 0 first (15 min). Then Units 1–6: functions, absolute values, ε–N, limit laws, squeeze, recursive sequences. Test every N you find in the N and δ checker. Optional: MathSoc review 10 am–12 pm in M3 1006 (they do the F24 paper). End with 15 minutes of Pick the method.'},
 {date:'2026-10-25',label:'Sun Oct 25',what:'Clear your review first. Units 7–13: ε–δ, sequential characterization, one-sided limits, FTL, asymptotes, ∞-limit proofs, continuity. Check every δ in the checker. Finish with Spot the mistake and the definition builder.'},
 {date:'2026-10-26',label:'Mon Oct 26',what:'Morning: clear your review, then Mock A timed (110 min) and mark it. Redo whatever lost marks. Afternoon: memorize sheet, Break the theorem, true/false traps. Check your room and seat on Odyssey. Exam 7:00 pm.'}
];

const CHEAT=R`
<h2>The memorize sheet</h2>
<p class="lede">No formula sheet is provided, and the announcement says you may need to <b>state</b> a definition or theorem. Short answer has asked for the sequence limit definition (F25), the ε–δ idea, and the MCT (F23). Cover each box and write it from memory.</p>
<div class="def"><span class="lab">Limit of a sequence (1.2.11)</span>$\lim a_n=L$: for all $\varepsilon\gt0$ there exists $N\in\mathbb{R}$ such that if $n\gt N$ then $|a_n-L|\lt\varepsilon$.</div>
<div class="def"><span class="lab">Divergence to ∞ (1.2.19)</span>$\lim a_n=\infty$: for all $M\gt0$ there exists $N$ such that if $n\gt N$ then $a_n\gt M$. ($-\infty$: for all $M\lt0$, $a_n\lt M$.)</div>
<div class="def"><span class="lab">Equivalent forms (1.2.16)</span>Every $(L-\varepsilon,L+\varepsilon)$ contains a tail · only finitely many terms outside $(L-\varepsilon,L+\varepsilon)$ · every open interval containing $L$ contains a tail.</div>
<div class="def"><span class="lab">Bounds, lub, glb (1.5.1–1.5.4)</span>Upper bound: $x\leq\alpha$ for all $x\in S$. lub: an upper bound that is $\leq$ every other upper bound. glb similarly.</div>
<div class="def"><span class="lab">Increasing / decreasing (1.5.6)</span>Increasing: $a_n\leq a_{n+1}$ for all $n$ (strictly: $\lt$). Monotonic: increasing or decreasing.</div>
<div class="thm"><span class="lab">Monotone Convergence Theorem (1.5.7)</span>Increasing and bounded above ⇒ converges to the lub; increasing and not bounded above ⇒ $\to\infty$. Decreasing and bounded below ⇒ converges to the glb; not bounded below ⇒ $\to-\infty$.</div>
<div class="thm"><span class="lab">Squeeze Theorem (1.4.2 / 2.2.10)</span>If $a_n\leq b_n\leq c_n$ for all $n\gt M$ and $a_n\to L$, $c_n\to L$, then $b_n\to L$. (Functions: $g\leq f\leq h$ near $a$, except possibly at $a$.)</div>
<div class="thm"><span class="lab">Arithmetic rules (1.3.1 / 2.2.5)</span>Sums, constant multiples, products; quotients if the bottom limit $\neq0$; $a_n^\alpha\to a^\alpha$ for $a_n\geq0$, $\alpha\gt0$.</div>
<div class="thm"><span class="lab">Theorems 1.3.3, 1.3.4</span>$b_n\to0$ and $\frac{a_n}{b_n}$ converges ⇒ $a_n\to0$. $b_n\to\pm\infty$ and $a_n\to k$ ⇒ $\frac{a_n}{b_n}\to0$.</div>
<div class="def"><span class="lab">Function limit (2.1.2)</span>$\lim_{x\to a}f=L$: for all $\varepsilon\gt0$ there exists $\delta\gt0$ such that if $0\lt|x-a|\lt\delta$ then $|f(x)-L|\lt\varepsilon$.</div>
<div class="thm"><span class="lab">Sequential Characterization (2.2.1)</span>$\lim_{x\to a}f=L$ iff for every sequence $x_n\to a$ with $x_n\neq a$, $f(x_n)\to L$.</div>
<div class="def"><span class="lab">One-sided limits (2.3.1)</span>$x\to a^+$: same as 2.1.2 with $a\lt x\lt a+\delta$. $x\to a^-$: $a-\delta\lt x\lt a$. The two-sided limit exists iff both exist and are equal (2.3.4).</div>
<div class="thm"><span class="lab">FTL (2.4.1) and FLL (2.6.1)</span>$\lim_{x\to0}\frac{\sin x}x=1$. $\ \lim_{x\to\infty}\frac{\ln x}x=0$ (and $\frac{\ln x}{x^p}\to0$, $\frac{e^x}{x^p}\to\infty$ for $p\gt0$).</div>
<div class="def"><span class="lab">Limit at ∞, HA (2.5.1, 2.5.3)</span>$\lim_{x\to\infty}f=L$: for all $\varepsilon\gt0$ there is $N$ with $x\gt N\Rightarrow|f(x)-L|\lt\varepsilon$. $y=L$ is an HA if $f\to L$ as $x\to\infty$ or as $x\to-\infty$.</div>
<div class="def"><span class="lab">Diverging at ∞ (2.5.4)</span>$\lim_{x\to\infty}f=\infty$: for all $M\gt0$ there is $N$ with $x\gt N\Rightarrow f(x)\gt M$.</div>
<div class="def"><span class="lab">Infinite limit, VA (2.7.1)</span>$\lim_{x\to a^+}f=\infty$: for all $M\gt0$ there is $\delta\gt0$ with $a\lt x\lt a+\delta\Rightarrow f(x)\gt M$. $x=a$ is a VA if either one-sided limit is $\pm\infty$.</div>
<div class="def"><span class="lab">Continuity (2.8.1–2.8.3)</span>$f(a)$ defined, $\lim_{x\to a}f$ exists, and they're equal. ε–δ: for all $\varepsilon\gt0$ there's $\delta\gt0$ with $|x-a|\lt\delta\Rightarrow|f(x)-f(a)|\lt\varepsilon$. Sequential: $x_n\to a\Rightarrow f(x_n)\to f(a)$.</div>
<div class="thm"><span class="lab">Continuity rules (2.8.7–2.8.14)</span>Polynomials, sin, cos, $e^x$ continuous everywhere; inverses of continuous functions continuous; sums, products, quotients (bottom $\neq0$), compositions continuous.</div>
<div class="thm"><span class="lab">Triangle inequality (1.1.3, 1.1.4)</span>$|a+b|\leq|a|+|b|$; $|x-y|\leq|x-z|+|z-y|$; reverse: $\big||x|-|y|\big|\leq|x-y|$.</div>`;

const MARKS=R`
<h2>Where marks are actually lost</h2>
<p class="lede">From the Fall 2025 midterm (Crowdmark class statistics, 1,322 students, average 66%) plus grader comments and the Quiz 3 common-errors sheet. These are the places where the deck spends extra time.</p>
<div class="stat"><span class="big">26%</span><div><span class="lab">LA 7 · formal proof that fg → ∞</span>Using two definitions at once with a clever target. Grader comment: "Incorrect statement for $f(x)$". See Unit 12 and the proof walkthroughs.</div></div>
<div class="stat"><span class="big">33%</span><div><span class="lab">LA 5 · asymptotes of ln(x²−1)/x</span>Missed VAs at the domain edge and the $x\to-\infty$ direction. Grader comment: "Need to consider $\pm\infty$". Unit 12.</div></div>
<div class="stat"><span class="big">59%</span><div><span class="lab">LA 3(c) · x⁵ sin(2/x) / sin(2x)</span>Applying FTL to $\sin(2/x)$, whose inside doesn't go to 0. Unit 10.</div></div>
<div class="stat"><span class="big">62%</span><div><span class="lab">LA 4 · sequential characterization</span>Sequences that equal $a$, or limits computed with the wrong sign of $|x-2|$. Unit 8.</div></div>
<div class="stat"><span class="big">−1</span><div><span class="lab">LA 2 · "Does not state n &gt; N"</span>A full mark (of 4) for leaving out one line of the ε–N template. Unit 3.</div></div>
<div class="stat"><span class="big">−1</span><div><span class="lab">SA 4 · "k = 0 as well"</span>Dividing $k^2=k$ by $k$. Unit 13.</div></div>
<h3>Quiz 3 common errors (official sheet)</h3>
<ul><li>δ not positive for every ε; not writing $0\lt|x+3|\lt\delta$; working backwards from $|f(x)-L|\lt\varepsilon$ without a forward proof; absolute value slips.</li>
<li>Proving increasing instead of bounded above; no specific $U$; missing or wrong inductive hypothesis; base case not verified.</li></ul>
<h3>From student reviews (UW Flow)</h3>
<p>The recurring theme: the multiple choice and true/false are tricky and depend on knowing definitions exactly, and the midterm feels harder than the final. That's what the true/false traps, Break the theorem and the flashcards are for.</p>`;

const PATTERNS=R`
<h2>The paper's blueprint</h2>
<p class="lede">Four past midterms, side by side. The long-answer menu barely changes.</p>
<div class="scroll"><table><thead><tr><th class="l">Question type</th><th>F22</th><th>F23</th><th>F24</th><th>F25</th><th>Unit</th></tr></thead><tbody>
<tr><td class="l">Absolute values, inequalities, triangle inequality</td><td>5</td><td>10</td><td>3</td><td>5</td><td>2</td></tr>
<tr><td class="l">Domain, inverse, odd/even, remainder</td><td>·</td><td>·</td><td>5</td><td>2</td><td>1</td></tr>
<tr><td class="l">Definitions and equivalent forms (MC, T/F)</td><td>3</td><td>3</td><td>3</td><td>6</td><td>3, 13</td></tr>
<tr><td class="l">State a definition or theorem (SA)</td><td>·</td><td>2 (MCT)</td><td>·</td><td>2 (ε–N)</td><td>3, 6</td></tr>
<tr><td class="l">ε–N proof (LA)</td><td>6</td><td>5</td><td>4</td><td>4</td><td>3, 4</td></tr>
<tr><td class="l">ε–δ proof (LA)</td><td>·</td><td>4</td><td>5</td><td>·</td><td>7</td></tr>
<tr><td class="l">Recursive sequences, bounds, MCT</td><td>6</td><td>4</td><td>10</td><td>7</td><td>6</td></tr>
<tr><td class="l">Compute limits (sequences and functions)</td><td>11</td><td>13</td><td>11</td><td>9</td><td>4, 8–11</td></tr>
<tr><td class="l">Sequential characterization</td><td>·</td><td>·</td><td>2</td><td>5</td><td>8</td></tr>
<tr><td class="l">Asymptotes</td><td>4</td><td>1</td><td>4</td><td>8</td><td>11, 12</td></tr>
<tr><td class="l">Formal proofs with ∞ or squeeze</td><td>·</td><td>3</td><td>·</td><td>5</td><td>8, 12</td></tr>
<tr><td class="l">Continuity</td><td>8</td><td>9</td><td>5</td><td>2</td><td>13</td></tr>
</tbody></table></div>
<p class="paper-note">Numbers are approximate points per paper (a few questions fit two rows; F22 and F23 had slightly different totals). Fall 2026 format (Oct 19 announcement): 7 MC, 7 T/F, 4 short answer, 7 long answer; long answer ≈ 50% of the points.</p>`;

const EXAMDAY=R`
<h2>Exam day</h2>
<div class="facts">
<div><span class="fl">When</span><p>Monday Oct 26, 7:00–8:50 pm (110 minutes).</p></div>
<div><span class="fl">Where</span><p>Your assigned room and seat on Odyssey. Many rooms across campus; you must sit in yours, and lateness isn't compensated.</p></div>
<div><span class="fl">Aids</span><p>None. No calculator, no notes, <b>no formula sheet provided</b>.</p></div>
</div>
<h3>Time budget (110 min)</h3>
<ul><li>MC + T/F (14 questions): about 25 min. Bubble on the last page as you go.</li>
<li>Short answer (4): about 10 min. A correct answer gets full marks with no work, but write work anyway for part marks.</li>
<li>Long answer (7, ≈ 50% of points): about 65 min. Start with the ones you have a template for (ε–N, recursive, limits), then asymptotes, then the formal proofs.</li>
<li>10 min to check: every ε–N proof says "Let $n\gt N$", every limit question checked both $\pm\infty$, every "find $k$" kept all roots.</li></ul>
<h3>Filling in the answer sheet</h3>
<ul><li><b>Shade the bubbles completely. Don't circle or tick them.</b> On a quiz this term, circled answers were read as blank by the scanner and one student lost 8 marks before it was fixed (Ed, thread 41).</li>
<li>Pen is fine. If you change an answer, cross out the wrong bubble and shade the right one. That sends it for a person to check.</li>
<li>Fill in the bubble sheet as you go, not in the last two minutes.</li></ul>
<h3>Things that earn (or lose) marks</h3>
<ul><li>Label scratch work as scratch. Then write the proof forwards.</li>
<li>Name the theorem you use: "by the Squeeze Theorem", "by the MCT", "by Sequential Characterization", "by the FTL".</li>
<li>When a part says "you may use part (a)", use it even if you didn't finish (a).</li>
<li>Rough work pages: write "see page 12" on the question's page, or it won't be marked.</li>
<li>No derivatives and no L'Hôpital's rule anywhere (Ed, thread 63).</li>
<li>Don't use a curly bracket to mean "and". It looks like a piecewise function (Ed, thread 10).</li></ul>
<p class="small">More places to get help are under Other resources.</p>`;

const OUTOFSCOPE=R`
<h2>Not on this midterm</h2>
<div class="why"><span class="lab">The cutoff</span>Coverage is Chapters 0, 1 and 2 up to the end of <b>section 2.8 (continuity)</b>. Not included: 2.9 types of discontinuities, 2.10 IVT and bisection, and everything in Chapter 3 (derivatives). L'Hôpital's rule is never allowed on this midterm.</div>
<p>Old papers include IVT and bisection questions because the cutoff used to be later. The deck leaves those questions out, so everything you practise here is fair game.</p>
<p>You also don't need to memorize the <b>proofs</b> of the big theorems (MCT, Squeeze, Sequential Characterization). You do need to state and use them, and the exam has other proofs (ε–N, ε–δ, induction, ∞ limits).</p>`;

const CNMAP=String.raw`<h2>Course notes map</h2><p>Every numbered definition and theorem in the course notes from 0.1 to 2.8, in order, with the unit that teaches it. Use it to check you haven't skipped anything, or to find the deck's version of a result your instructor quoted by number.</p><div class="tablewrap"><table class="cnmap"><thead><tr><th>Notes</th><th>Type</th><th>What it says</th><th>Learn it</th></tr></thead><tbody><tr><td class="l">0.1.1</td><td>Definition</td><td>Function: each input gets exactly one output</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.2</td><td>Theorem</td><td>Vertical line test</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.3–0.1.4</td><td>Definition</td><td>Domain and range</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.6</td><td>Definition</td><td>Even and odd functions</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.8</td><td>Definition</td><td>Root of a function</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.9</td><td>Definition</td><td>Composition $g\circ f$</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.12</td><td>Definition</td><td>Inverse function</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.1.15</td><td>Theorem</td><td>Horizontal line test</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.2.1–0.2.2</td><td>Definition</td><td>Polynomial and degree; long and synthetic division</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.3.1–0.3.2</td><td>Lemma</td><td>Exponent and log rules; $\log_a x=\frac{\ln x}{\ln a}$</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">0.5.1–0.5.2</td><td>Def. / Thm</td><td>sin, cos, tan and their properties</td><td><a href="#learn/u1">Unit 1</a></td></tr><tr><td class="l">1.1.1–1.1.2</td><td>Def. / Lemma</td><td>Absolute value; $|cx|=|c||x|$</td><td><a href="#learn/u2">Unit 2</a></td></tr><tr><td class="l">1.1.3</td><td>Theorem</td><td>Triangle Inequality I: $|x-y|\leq|x-z|+|z-y|$</td><td><a href="#learn/u2">Unit 2</a></td></tr><tr><td class="l">1.1.4</td><td>Theorem</td><td>Triangle Inequality II: $|a+b|\leq|a|+|b|$</td><td><a href="#learn/u2">Unit 2</a></td></tr><tr><td class="l">1.2.1, 1.2.8, 1.2.10</td><td>Definition</td><td>Sequence, subsequence, tail</td><td><a href="#learn/u3">Unit 3</a></td></tr><tr><td class="l">1.2.11</td><td>Definition</td><td>Limit of a sequence (ε–N)</td><td><a href="#learn/u3">Unit 3</a></td></tr><tr><td class="l">1.2.15–1.2.16</td><td>Def. / Thm</td><td>Equivalent definitions (tails, finitely many outside)</td><td><a href="#learn/u3">Unit 3</a></td></tr><tr><td class="l">1.2.18</td><td>Theorem</td><td>Sequence limits are unique</td><td><a href="#learn/u3">Unit 3</a></td></tr><tr><td class="l">1.2.19</td><td>Definition</td><td>Divergence to $\pm\infty$</td><td><a href="#learn/u3">Unit 3</a></td></tr><tr><td class="l">1.3.1</td><td>Theorem</td><td>Arithmetic rules for sequence limits (including $\lim a_{n+k}=\lim a_n$)</td><td><a href="#learn/u4">Unit 4</a></td></tr><tr><td class="l">1.3.3</td><td>Theorem</td><td>$b_n\to0$ and $\frac{a_n}{b_n}$ converges ⇒ $a_n\to0$</td><td><a href="#learn/u4">Unit 4</a></td></tr><tr><td class="l">1.3.4</td><td>Theorem</td><td>$b_n\to\pm\infty$, $a_n\to k$ ⇒ $\frac{a_n}{b_n}\to0$</td><td><a href="#learn/u4">Unit 4</a></td></tr><tr><td class="l">1.4.2</td><td>Theorem</td><td>Squeeze Theorem for sequences</td><td><a href="#learn/u5">Unit 5</a></td></tr><tr><td class="l">1.5.1, 1.5.3–1.5.4</td><td>Definition</td><td>Bounds, lub (sup), glb (inf); completeness axiom</td><td><a href="#learn/u6">Unit 6</a></td></tr><tr><td class="l">1.5.6</td><td>Definition</td><td>Increasing, decreasing, monotonic</td><td><a href="#learn/u6">Unit 6</a></td></tr><tr><td class="l">1.5.7</td><td>Theorem</td><td>Monotone Convergence Theorem</td><td><a href="#learn/u6">Unit 6</a></td></tr><tr><td class="l">§1.5.1</td><td>Method</td><td>Mathematical induction</td><td><a href="#learn/u6">Unit 6</a></td></tr><tr><td class="l">2.1.2</td><td>Definition</td><td>Function limit (ε–δ)</td><td><a href="#learn/u7">Unit 7</a></td></tr><tr><td class="l">2.2.1–2.2.2</td><td>Theorem</td><td>Sequential characterization; function limits are unique</td><td><a href="#learn/u8">Unit 8</a></td></tr><tr><td class="l">2.2.5–2.2.7</td><td>Theorem</td><td>Limit laws; polynomials; rational functions (3 cases)</td><td><a href="#learn/u8">Unit 8</a></td></tr><tr><td class="l">§2.2.2</td><td>Theorem</td><td>Squeeze Theorem for functions</td><td><a href="#learn/u8">Unit 8</a></td></tr><tr><td class="l">2.3.1, 2.3.4</td><td>Def. / Thm</td><td>One-sided limits; limit exists iff both sides agree</td><td><a href="#learn/u9">Unit 9</a></td></tr><tr><td class="l">2.4.1</td><td>Theorem</td><td>Fundamental Trigonometric Limit</td><td><a href="#learn/u10">Unit 10</a></td></tr><tr><td class="l">2.5.1, 2.5.3–2.5.4</td><td>Definition</td><td>Limits at $\pm\infty$, horizontal asymptote, divergence at $\infty$</td><td><a href="#learn/u11">Unit 11</a></td></tr><tr><td class="l">2.5.5</td><td>Theorem</td><td>Squeeze at $\pm\infty$ (also for $L=\pm\infty$)</td><td><a href="#learn/u11">Unit 11</a></td></tr><tr><td class="l">2.5.7</td><td>Theorem</td><td>Rational functions at $\pm\infty$</td><td><a href="#learn/u11">Unit 11</a></td></tr><tr><td class="l">2.6.1</td><td>Theorem</td><td>Fundamental Log Limit</td><td><a href="#learn/u11">Unit 11</a></td></tr><tr><td class="l">2.7.1</td><td>Definition</td><td>Infinite limits, vertical asymptote</td><td><a href="#learn/u12">Unit 12</a></td></tr><tr><td class="l">2.8.1–2.8.3</td><td>Definition</td><td>Continuity: three conditions, ε–δ, sequences</td><td><a href="#learn/u13">Unit 13</a></td></tr><tr><td class="l">2.8.7–2.8.9</td><td>Theorem</td><td>Polynomials, sin, cos, $e^x$ are continuous</td><td><a href="#learn/u13">Unit 13</a></td></tr><tr><td class="l">2.8.10</td><td>Theorem</td><td>Inverse of a continuous function is continuous (so $\ln$ is)</td><td><a href="#learn/u13">Unit 13</a></td></tr><tr><td class="l">2.8.12, 2.8.14</td><td>Theorem</td><td>Arithmetic rules and composition for continuity</td><td><a href="#learn/u13">Unit 13</a></td></tr><tr><td class="l">2.8.16</td><td>Lemma</td><td>Move a limit inside a continuous function</td><td><a href="#learn/u13">Unit 13</a></td></tr><tr><td class="l">2.8.18, 2.8.20</td><td>Definition</td><td>Continuous on $(a,b)$, on $\mathbb{R}$, on $[a,b]$</td><td><a href="#learn/u13">Unit 13</a></td></tr></tbody></table></div><p class="small">Not on this midterm: 2.9 (types of discontinuity) and 2.10 (IVT). Kotecha's and Lee's notes both mark the end of midterm material right after 2.8.</p>`;
