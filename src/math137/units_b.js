/* ---------- UNIT 5: squeeze theorem (1.4) ---------- */
UNITS.push({id:'u5',n:5,short:'Squeeze Theorem',title:'The Squeeze Theorem: limits of things that wiggle',sec:'Notes 1.4',time:'35 min',p:'must',
k:['−1 ≤ sin, cos ≤ 1','both bounds → same L','eventually is enough','|aₙ| → 0 ⇒ aₙ → 0','bounded × (→ 0) → 0'],
lesson:R`
<p class="lede">Use the Squeeze Theorem whenever a limit contains something that wiggles but stays bounded: $\sin(n)$, $\cos(\text{anything})$, $(-1)^n$, $\sin(1/x)$. The limit laws don't work here, because the wiggly part has no limit of its own.</p>
<div class="thm"><span class="lab">Theorem 1.4.2 · Squeeze Theorem for sequences</span>If $a_n\leq b_n\leq c_n$ for all $n\gt M$ (for some $M$), and $\lim a_n=L=\lim c_n$, then $\lim b_n=L$ as well.</div>
<p>Three things must be true, and you should write all three: the inequality, the left limit, the right limit (and that they're equal).</p>
<div class="tmpl"><span class="lab">Steps</span><ol>
<li>Isolate the bounded wiggly piece: $-1\leq\sin(\cdot)\leq1$, $-1\leq\cos(\cdot)\leq1$, $-1\leq(-1)^n\leq1$, $0\leq\sin^2(\cdot)\leq1$.</li>
<li>Build the rest of the expression around it, one operation at a time. Multiplying or dividing by a <b>positive</b> quantity keeps the direction.</li>
<li>Take the limits of the two outer sequences. If they agree, you're done.</li></ol></div>
<div class="ex"><span class="lab">Example · Practice Quiz 3 LA 1</span>
<p>$\displaystyle\lim_{n\to\infty}\frac{(-1)^n\cos n}{n}$. Since $-1\leq(-1)^n\cos n\leq1$ and $n\gt0$, $-\frac1n\leq\frac{(-1)^n\cos n}{n}\leq\frac1n$. Both outside limits are $0$, so the limit is $0$ by the Squeeze Theorem.</p></div>
<h2>Two shortcuts the notes prove</h2>
<ul>
<li><b>$|b_n|\to0\Rightarrow b_n\to0$</b>, because $-|b_n|\leq b_n\leq|b_n|$.</li>
<li><b>Bounded times something going to 0 goes to 0.</b> If $|b_n|\leq K$ and $a_n\to0$, then $a_nb_n\to0$, since $-K|a_n|\leq a_nb_n\leq K|a_n|$. (On an exam, write out the squeeze; don't just cite this.)</li></ul>
<p>Only the <i>eventual</i> behaviour matters: "$|a_n|\leq\frac5{13}b_n$ for all $n\geq3000$ and $b_n\to0$" is enough to conclude $a_n\to0$ (Quiz 3 T/F 4: TRUE).</p>
<h2>Squeeze with a dominant term</h2>
<div class="ex"><span class="lab">Example · notes 1.4 problem 4</span><p>$\lim(2^n+3^n)^{1/n}$. Since $3^n\leq2^n+3^n\leq2\cdot3^n$, taking $n$-th roots: $3\leq(2^n+3^n)^{1/n}\leq2^{1/n}\cdot3$. And $2^{1/n}\to1$, so both sides go to $3$. Limit $=3$.</p></div>
<h2>What the Squeeze Theorem does NOT say</h2>
<p>If $a_n\leq b_n\leq c_n$ and the outer limits <b>differ</b>, you learn nothing about $b_n$ (take $a_n=-1$, $c_n=1$, $b_n=(-1)^n$). If one or both outer sequences diverge, you also learn nothing ($a_n=-n$, $b_n=0$, $c_n=n$). That's why the answer to F25 MC 4 was "None of the above".</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Squeezing $\frac{\sin n}{n}$ but writing $\frac{-1}{n}\leq\sin n\leq\frac1n$. Bound $\sin n$ first, then divide.</li>
<li>Dividing an inequality by a quantity that might be negative.</li>
<li>Not stating that both outer limits equal the same $L$.</li>
<li>Trying to use the product rule on $\frac1n\cdot\sin n$: $\lim\sin n$ doesn't exist, so the product rule doesn't apply.</li></ul></div>`,
worked:[
{t:'Squeeze with sin',q:R`Evaluate $\displaystyle\lim_{n\to\infty}\frac{n+\sin n\cos n}{n}$.`,steps:[
{s:R`Split: $\dfrac{n+\sin n\cos n}{n}=1+\dfrac{\sin n\cos n}{n}$.`,w:'Separate the tame part from the wiggly part.'},
{s:R`$|\sin n\cos n|\leq1$, so $-\dfrac1n\leq\dfrac{\sin n\cos n}{n}\leq\dfrac1n$.`,w:'Bound the wiggle, then divide by n > 0.'},
{s:R`Both outer limits are $0$, so $\dfrac{\sin n\cos n}{n}\to0$ by the Squeeze Theorem.`,w:'State the theorem by name.'},
{s:R`Limit $=1+0=1$.`,w:'Sum rule, now that both pieces converge. (Notes 1.4 problem 1b.)'}]},
{t:'Pick b and c for a squeeze',q:R`For $a_n=\dfrac{3n^2+5(2^{-n})+4}{4n^2}$, find $b,c$ with $\dfrac{3n^2+b}{4n^2}\lt a_n\lt\dfrac{3n^2+c}{4n^2}$ for all $n\geq1$.`,steps:[
{s:R`For $n\geq1$: $0\lt2^{-n}\leq\frac12$, so $0\lt5(2^{-n})\leq\frac52$.`,w:'Bound the only non-polynomial piece.'},
{s:R`So $4\lt5(2^{-n})+4\leq\frac{13}{2}$, and $3n^2+4\lt3n^2+5(2^{-n})+4\leq3n^2+\frac{13}2$.`,w:'Add the rest.'},
{s:R`Any $b\leq4$ and $c\gt\frac{13}2$ work, for example $b=4$, $c=7$.`,w:'Quiz 3 SA 2 (2026). With strict inequalities on both sides, c must be strictly bigger than 13/2.'}]}
],
checks:[
{q:R`$\displaystyle\lim_{n\to\infty}\frac{\cos(n^2)}{\sqrt n}=$`,o:[R`$0$`,R`$1$`,'does not exist','cannot be determined'],a:0,why:R`$-\frac1{\sqrt n}\leq\frac{\cos(n^2)}{\sqrt n}\leq\frac1{\sqrt n}$, both sides $\to0$.`},
{q:R`$a_n\leq b_n\leq c_n$ for all $n$. Which is always true?`,o:[R`If $a_n$ and $c_n$ converge, $b_n$ converges`,R`If one of $a_n,c_n$ diverges, $b_n$ diverges`,R`If both $a_n$ and $c_n$ diverge, $b_n$ diverges`,'None of the above'],a:3,why:R`Counterexamples: $(-1)^n$ between $-1$ and $1$; $0$ between $-n$ and $n$. (Fall 2025 MC 4.)`},
{q:R`True or false: if $|a_n|\to0$ then $a_n\to0$.`,o:['True','False'],a:0,why:R`$-|a_n|\leq a_n\leq|a_n|$ and squeeze.`}
]});

/* ---------- UNIT 6: bounds, MCT, induction, recursive sequences (1.5) ---------- */
UNITS.push({id:'u6',n:6,short:'Recursive sequences & MCT',title:'Recursive sequences: induction, bounds and the Monotone Convergence Theorem',sec:'Notes 1.5',time:'70 min',p:'must',
k:['compute a few terms','guess the bound','base case','inductive hypothesis','inductive step','MCT','L = f(L)','reject the impossible root'],
lesson:R`
<p class="lede">Every midterm since 2023 has a 6–7 mark recursive-sequence question with the same three parts: show it's monotone and bounded, conclude it converges, find the limit. It's the most predictable question on the paper, so learn the steps.</p>
<h2>Bounds, lub and glb</h2>
<div class="def"><span class="lab">Definition 1.5.1 · bounds</span>$\alpha$ is an <b>upper bound</b> of $S$ if $x\leq\alpha$ for all $x\in S$. $\beta$ is a <b>lower bound</b> if $x\geq\beta$ for all $x\in S$. $S$ is <b>bounded</b> if it has both.</div>
<div class="def"><span class="lab">Definitions 1.5.3, 1.5.4 · lub and glb</span>The <b>least upper bound</b> (supremum) is the smallest upper bound. The <b>greatest lower bound</b> (infimum) is the largest lower bound. They need not be elements of the set: $\text{lub}[0,1)=1$.</div>
<div class="thm"><span class="lab">Completeness axiom</span>Every non-empty set of real numbers that is bounded above has a lub in $\mathbb{R}$ (and bounded below ⇒ has a glb). This is what makes the MCT work. It fails for the rationals: $\{q\in\mathbb{Q}:q^2\lt2\}$ is bounded above but its lub, $\sqrt2$, isn't rational (Lee L8).</div>
<p>For an <b>increasing</b> sequence, the glb is the first term $a_1$ (F25 LA 1(b)). For $\{1+\frac{(-1)^n}{n}\}$: the terms are $0,\frac32,\frac23,\frac54,\frac45,\dots$, so glb $=0$ and lub $=\frac32$ (Quiz 3 MC 3).</p>
<div class="def"><span class="lab">Definition 1.5.6 · monotone</span>$\{a_n\}$ is <b>increasing</b> if $a_n\leq a_{n+1}$ for all $n$, <b>strictly increasing</b> if $a_n\lt a_{n+1}$, <b>decreasing</b> if $a_n\geq a_{n+1}$, <b>strictly decreasing</b> if $a_n\gt a_{n+1}$. <b>Monotonic</b> means increasing or decreasing.</div>
<p>Note: in this course "increasing" allows ties. A constant sequence is both increasing and decreasing.</p>
<h2>The Monotone Convergence Theorem</h2>
<div class="thm"><span class="lab">Theorem 1.5.7 · MCT (you may be asked to state it)</span>Let $\{a_n\}$ be increasing. If it is bounded above, it converges to $\text{lub}\{a_n\}$. If it is not bounded above, it diverges to $\infty$.<br>Let $\{b_n\}$ be decreasing. If it is bounded below, it converges to $\text{glb}\{b_n\}$. If not, it diverges to $-\infty$.</div>
<p>Short version: <b>bounded and monotone ⇒ convergent</b>. The converse is false: $\frac{(-1)^n}{n}\to0$ but isn't monotone. (A convergent sequence <i>is</i> always bounded, though.)</p>
<h2>Induction</h2>
<div class="tmpl"><span class="lab">Template · prove $P(n)$ for all $n\geq1$</span><ol>
<li><b>Base case:</b> check $P(1)$ explicitly with numbers.</li>
<li><b>Inductive hypothesis:</b> "Assume $P(k)$ is true for some $k\in\mathbb{N}$."</li>
<li><b>Inductive step:</b> using $P(k)$, show $P(k+1)$.</li>
<li><b>Conclusion:</b> "By induction, $P(n)$ holds for all $n\in\mathbb{N}$."</li></ol></div>
<h2>The recursive-sequence script</h2>
<div class="tmpl"><span class="lab">Steps · $a_1$ given, $a_{n+1}=f(a_n)$</span><ol>
<li><b>Explore.</b> Compute $a_1,a_2,a_3$. Is it going up or down? Solve $L=f(L)$ in scratch to guess the limit: that's your bound.</li>
<li><b>Bounded (induction).</b> Base: $a_1\leq U$. Step: assume $a_k\leq U$, then $a_{k+1}=f(a_k)\leq f(U)=\dots\leq U$.</li>
<li><b>Monotone (induction).</b> Base: $a_1\leq a_2$ (compute both). Step: assume $a_k\leq a_{k+1}$; apply $f$ to both sides to get $a_{k+1}\leq a_{k+2}$. This works when $f$ is increasing (add, multiply by positive, square root...).</li>
<li><b>Converges</b> by the MCT (increasing + bounded above, or decreasing + bounded below). Say "Let $L=\lim a_n$."</li>
<li><b>Limit.</b> Since $a_{n+1}\to L$ too, take limits in the recursion: $L=f(L)$. Solve. <b>Reject</b> roots that are impossible (negative when every term is $\geq a_1\gt0$, or outside your bounds).</li></ol></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 1 (7 marks)</span>
<p>$a_1=\sqrt6$, $a_{n+1}=\sqrt{6+a_n}$.</p>
<p><b>Bounded by 3.</b> Base: $a_1=\sqrt6\lt3$. Step: if $a_k\lt3$ then $a_{k+1}=\sqrt{6+a_k}\lt\sqrt{9}=3$.</p>
<p><b>Increasing.</b> Base: $a_2=\sqrt{6+\sqrt6}\gt\sqrt6=a_1$. Step: if $a_k\lt a_{k+1}$ then $6+a_k\lt6+a_{k+1}$, so $\sqrt{6+a_k}\lt\sqrt{6+a_{k+1}}$, i.e. $a_{k+1}\lt a_{k+2}$.</p>
<p><b>Bounded below?</b> Yes: increasing, so glb $=a_1=\sqrt6$.</p>
<p><b>Converges</b> by MCT (increasing, bounded above). <b>Limit:</b> $L=\sqrt{6+L}\Rightarrow L^2-L-6=0\Rightarrow L=3$ or $L=-2$. All terms are $\geq\sqrt6\gt0$, so $L\geq\sqrt6$ and $L=3$.</p></div>
<h2>"Given that it converges, find the possible limits"</h2>
<p>If a question <i>tells</i> you the sequence converges, skip straight to $L=f(L)$. F22 SA 3: $a_{n+1}=\frac{2+a_n^2}{3}$ converges ⇒ $L=\frac{2+L^2}3$ ⇒ $L^2-3L+2=0$ ⇒ $L\in\{1,2\}$. Quiz 3 SA 1: $a_{n+1}=\frac13(a_n+\frac p{a_n})$ with limit 2 ⇒ $2=\frac13(2+\frac p2)$ ⇒ $p=8$.</p>
<p>But never solve $L=f(L)$ <b>before</b> knowing the limit exists: $a_{n+1}=2a_n$ "gives" $L=0$, yet $1,2,4,8,\dots$ diverges.</p>
<div class="trap"><span class="lab">Exam traps (from the Quiz 3 common-errors sheet)</span><ul>
<li>Proving increasing when the question asked for bounded above. An increasing sequence can still be bounded above; they're separate facts.</li>
<li>Not naming a specific upper bound $U$.</li>
<li>Missing or wrong inductive hypothesis; not checking the base case.</li>
<li>In the step, assuming $a_{k+1}\leq U$ (what you're proving) instead of $a_k\leq U$.</li>
<li>Forgetting to justify which root of $L=f(L)$ is the limit.</li>
<li>T/F: "if $a_n\to137$ and $a_n\leq137$ for all $n$ then $a_n$ is increasing": FALSE (wiggle up and down below 137).</li></ul></div>`,
worked:[
{t:'Full recursive sequence',proof:true,q:R`$a_1=1$, $a_{n+1}=\dfrac{3+a_n}{2}$. Prove it is increasing and bounded above, decide whether it converges, and find the limit.`,steps:[
{s:R`<i>Scratch.</i> $a_1=1,\ a_2=2,\ a_3=2.5,\ a_4=2.75$. Going up. If $L=\frac{3+L}2$ then $L=3$, so guess the bound $U=3$.`,w:'Explore first: terms + fixed point tell you what to prove.',scratch:true},
{s:R`<b>Bounded above by 3.</b> Base: $a_1=1\leq3$. Assume $a_k\leq3$ for some $k\in\mathbb{N}$. Then $a_{k+1}=\dfrac{3+a_k}{2}\leq\dfrac{3+3}2=3$. By induction $a_n\leq3$ for all $n$.`,w:'Induction with the bound in both the hypothesis and conclusion.'},
{s:R`<b>Increasing.</b> Base: $a_1=1\leq2=a_2$. Assume $a_k\leq a_{k+1}$. Then $3+a_k\leq3+a_{k+1}$, so $\dfrac{3+a_k}{2}\leq\dfrac{3+a_{k+1}}2$, i.e. $a_{k+1}\leq a_{k+2}$. By induction it's increasing.`,w:'Apply the recursion to both sides of the hypothesis.',ask:{q:'Alternative for this step: what else could you show?',o:[R`$a_{n+1}-a_n=\frac{3-a_n}{2}\geq0$ using the bound`,R`$a_n\leq a_{n+1}$ for $n=1,2,3$ only`,R`$a_n\to3$`],a:0,why:R`Since $a_n\leq3$ is already proven, $a_{n+1}-a_n=\frac{3-a_n}{2}\geq0$ directly. Checking finitely many terms proves nothing.`}},
{s:R`<b>Converges:</b> increasing and bounded above, so by the MCT, $\{a_n\}$ converges. Let $L=\lim a_n$.`,w:'Name the theorem.'},
{s:R`<b>Limit:</b> $\lim a_{n+1}=L$ as well, so $L=\dfrac{3+L}{2}$, giving $L=3$. □`,w:'Fall 2024 LA 3 (6 marks).'}]},
{t:'Bounded above, with a square root',proof:true,q:R`$a_1=2$, $a_{n+1}=\sqrt{2a_n+5}$. Find $U$ with $a_n\leq U$ for all $n$ and prove it.`,steps:[
{s:R`<i>Scratch.</i> $a_2=\sqrt9=3$, $a_3=\sqrt{11}\approx3.3$. Fixed point: $L^2=2L+5\Rightarrow L=1+\sqrt6\approx3.45$. A clean bound above that: $U=4$.`,w:'Any valid U earns full marks; pick one that makes the algebra clean.',scratch:true},
{s:R`Base: $a_1=2\leq4$.`,w:'State it.'},
{s:R`Assume $a_k\leq4$ for some $k\in\mathbb{N}$. Then $a_{k+1}=\sqrt{2a_k+5}\leq\sqrt{2(4)+5}=\sqrt{13}\leq\sqrt{16}=4$.`,w:'The square root is increasing, so a bigger input gives a bigger output.'},
{s:R`By induction, $a_n\leq4$ for all $n\geq1$. □`,w:'Quiz 3 LA 2 (2026). The common error was proving increasing instead.'}]}
],
checks:[
{q:R`Let $\{a_n\}$ be increasing and bounded below by 0. Then`,o:[R`$a_n\to0$`,R`$a_n$ converges`,R`$a_n$ does not converge`,'None of the above'],a:3,why:R`Bounded <i>below</i> is useless for an increasing sequence: $a_n=n$ diverges, $a_n=1-\frac1n$ converges. (Fall 2023 MC 5.)`},
{q:R`A sequence is given to converge and satisfies $a_{n+1}=\frac{2+a_n^2}{3}$. The possible limits are`,o:[R`$1$ only`,R`$2$ only`,R`$1$ or $2$`,R`$-1$ or $-2$`],a:2,why:R`$L=\frac{2+L^2}3\iff L^2-3L+2=0$. (Fall 2022 SA 3.)`},
{q:R`Which sequence is NOT monotonic?`,o:[R`$\sin(5\pi n)$`,R`$(-1)^n+5^n$`,R`$5-\frac1n$`,R`$\frac{(-1)^n}{5n}$`],a:3,why:R`(a) is the constant 0. (b) increases. (d) alternates sign. (Fall 2024 MC 4.)`},
{q:R`True or false: every bounded, monotonic sequence converges.`,o:['True','False'],a:0,why:'That is the MCT.'}
]});

/* ---------- UNIT 7: epsilon-delta function limits (2.1) ---------- */
UNITS.push({id:'u7',n:7,short:'Function limits (ε–δ)',title:'Function limits and ε–δ proofs (linear, nonlinear, and "does not exist")',sec:'Notes 2.1',time:'80 min',p:'must',
k:['0 < |x − a| < δ','δ depends on ε','linear: δ = ε/|m|','δ = min{1, ε/K}','factor out |x − a|','δ > 0 for every ε','DNE: ε = half the gap'],
lesson:R`
<p class="lede">The function version of Unit 3. The midterm has had an ε–δ proof every year (F24 LA 5: $\frac1{x^3}\to\frac18$; F23 LA 2: $\frac2{x+3}\to\frac13$; Quiz 4: a quadratic). Once you know the "$\min\{1,\ \cdot\ \}$" trick, they're all the same proof.</p>
<h2>The definition</h2>
<div class="def"><span class="lab">Definition 2.1.2 · function limit</span>$\displaystyle\lim_{x\to a}f(x)=L$ if <b>for all $\varepsilon\gt0$ there exists $\delta\gt0$ such that if $0\lt|x-a|\lt\delta$, then $|f(x)-L|\lt\varepsilon$.</b></div>
<p>Compare to sequences: ε is still the output tolerance; δ replaces $N$; "$n\gt N$" (far out in the sequence) becomes "$0\lt|x-a|\lt\delta$" (close to $a$, but not equal). Because $x\neq a$, the value $f(a)$ is irrelevant: it can be undefined or anything.</p>
<h2>Type 1 · linear functions: δ = ε / |slope|</h2>
<div class="ex"><span class="lab">Example · Quiz 3 LA 1 (2026)</span><p>Prove $\lim_{x\to-3}(5x+2)=-13$.</p>
<p>Let $\varepsilon\gt0$. Let $\delta=\frac\varepsilon5$. Suppose $0\lt|x+3|\lt\delta$. Then $|(5x+2)-(-13)|=|5x+15|=5|x+3|\lt5\delta=\varepsilon$. □</p></div>
<h2>Type 2 · nonlinear: bound the "other factor" by restricting δ ≤ 1</h2>
<p>For $\lim_{x\to2}(2x^2-3x+1)=3$: $|f(x)-3|=|2x^2-3x-2|=|x-2|\cdot|2x+1|$. The good factor $|x-2|$ is small. The other factor $|2x+1|$ is not constant, so you can't just divide by it. Fix: <b>insist $\delta\leq1$</b>. Then $|x-2|\lt1$, so $1\lt x\lt3$, so $3\lt2x+1\lt7$: the other factor is less than $7$.</p>
<div class="tmpl"><span class="lab">Template · nonlinear ε–δ</span>
<p><b>Scratch:</b> factor $|f(x)-L|=|x-a|\cdot|g(x)|$. Assume $|x-a|\lt1$, turn that into an interval for $x$, and bound $|g(x)|\lt K$. Then $|f(x)-L|\lt K|x-a|$. Want $K|x-a|\lt\varepsilon$: need $|x-a|\lt\frac\varepsilon K$.</p>
<p><b>Proof:</b></p><ol>
<li>Let $\varepsilon\gt0$. Choose $\delta=\min\{1,\frac\varepsilon K\}$.</li>
<li>Suppose $0\lt|x-a|\lt\delta$.</li>
<li>Since $\delta\leq1$: $|x-a|\lt1$, so (interval), so $|g(x)|\lt K$.</li>
<li>Since $\delta\leq\frac\varepsilon K$: $|f(x)-L|=|x-a||g(x)|\lt\frac\varepsilon K\cdot K=\varepsilon$. □</li></ol></div>
<p>Why min? δ has to do two jobs at once: be at most 1 (so the bound $K$ is valid) and be at most $\frac\varepsilon K$ (so the product is below ε). The minimum does both.</p>
<h2>Type 3 · fractions: also bound the denominator away from 0</h2>
<div class="ex"><span class="lab">Example · Fall 2024 LA 5 (5 marks)</span><p>Prove $\lim_{x\to2}\frac{1}{x^3}=\frac18$.</p>
<p><b>Scratch.</b> $\left|\frac1{x^3}-\frac18\right|=\frac{|8-x^3|}{8|x|^3}=\frac{|x-2|\,|x^2+2x+4|}{8|x|^3}$. If $|x-2|\lt1$ then $1\lt x\lt3$, so $x^2+2x+4\lt9+6+4=19$ and $|x|^3\gt1$. So the expression is $\lt\frac{19}{8}|x-2|$. Want $\lt\varepsilon$: $|x-2|\lt\frac{8\varepsilon}{19}$.</p>
<p><b>Proof.</b> Let $\varepsilon\gt0$, $\delta=\min\{1,\frac{8\varepsilon}{19}\}$, and $0\lt|x-2|\lt\delta$. Since $\delta\leq1$, $1\lt x\lt3$, so $|x^2+2x+4|\lt19$ and $8|x|^3\gt8$. Then $\left|\frac1{x^3}-\frac18\right|=\frac{|x-2||x^2+2x+4|}{8|x|^3}\lt\frac{19}{8}|x-2|\lt\frac{19}8\cdot\frac{8\varepsilon}{19}=\varepsilon$. □</p></div>
<p>Making a fraction bigger: bigger numerator, <b>smaller</b> denominator. For the denominator you need a <b>lower</b> bound ($|x|^3\gt1$), not an upper bound.</p>
<h2>Which δ choices are valid?</h2>
<p>If $\delta$ works, <b>any smaller positive δ also works</b> (fewer $x$ values to check). So if $\frac\varepsilon7$ is valid, so are $\frac\varepsilon9$ and $\min\{7,\frac\varepsilon7\}$, but $\frac\varepsilon5$ (bigger) isn't guaranteed (Fall 2024 MC 6). And δ must be positive for <b>every</b> ε: $\delta=1-\varepsilon$ fails when $\varepsilon\geq1$ (Quiz 3 common error).</p>
<h2>Proving a limit does NOT exist (from the definition)</h2>
<p>For a jump, e.g. $f=-2$ for $x\lt0$ and $f=5$ for $x\geq0$: suppose $\lim_{x\to0}f=L$. Take $\varepsilon=\frac72$ (half the gap of 7). Some δ works. Pick $x_1=\frac\delta2$ and $x_2=-\frac\delta2$: then $|5-L|\lt\frac72$ and $|-2-L|\lt\frac72$, so $7=|5-(-2)|\leq|5-L|+|L-(-2)|\lt7$. Contradiction. (Usually easier: use two sequences, Unit 8.)</p>
<div class="trap"><span class="lab">Exam traps (Quiz 3 common errors)</span><ul>
<li>Not writing the condition $0\lt|x-a|\lt\delta$ explicitly.</li>
<li>A δ that isn't positive for every ε.</li>
<li>Starting from $|f(x)-L|\lt\varepsilon$ and working backwards as the "proof". Scratch work goes first and is labelled; the proof goes forward.</li>
<li>Bounding the other factor using $|x-a|\lt\delta$ <i>before</i> you've said $\delta\leq1$.</li>
<li>Using limit laws when told "use the formal definition, you may not use the arithmetic rules".</li></ul></div>`,
worked:[
{t:'Quadratic ε–δ',proof:true,q:R`Use the definition to prove $\displaystyle\lim_{x\to2}(2x^2-3x+1)=3$.`,steps:[
{s:R`<i>Scratch.</i> $|2x^2-3x+1-3|=|2x^2-3x-2|=|x-2|\,|2x+1|$.`,w:'Factor. (x − a) must be a factor; if it isn’t, the claimed L is wrong.',scratch:true},
{s:R`<i>Scratch.</i> If $|x-2|\lt1$ then $1\lt x\lt3$, so $3\lt2x+1\lt7$, so $|2x+1|\lt7$.`,w:'Restrict to δ ≤ 1 to tame the other factor.',scratch:true,ask:{q:'What δ do we choose?',o:[R`$\delta=\frac\varepsilon7$`,R`$\delta=\min\{1,\frac\varepsilon7\}$`,R`$\delta=\min\{1,7\varepsilon\}$`],a:1,why:R`We need $\delta\leq1$ (for the bound 7) and $7\delta\leq\varepsilon$.`}},
{s:R`Let $\varepsilon\gt0$. Let $\delta=\min\{1,\frac\varepsilon7\}$. Suppose $0\lt|x-2|\lt\delta$.`,w:'Proof begins.'},
{s:R`Since $\delta\leq1$, $|x-2|\lt1$, so $1\lt x\lt3$ and $|2x+1|\lt7$. Since $\delta\leq\frac\varepsilon7$, $|x-2|\lt\frac\varepsilon7$.`,w:'Use each half of the min separately and say which.'},
{s:R`So $|(2x^2-3x+1)-3|=|x-2||2x+1|\lt\frac\varepsilon7\cdot7=\varepsilon$. Hence the limit is 3. □`,w:'Quiz 4 LA 1 (2026, 4 marks).'}]},
{t:'Rational ε–δ',proof:true,q:R`Use the definition to prove $\displaystyle\lim_{x\to3}\frac{2}{x+3}=\frac13$.`,steps:[
{s:R`<i>Scratch.</i> $\left|\dfrac2{x+3}-\dfrac13\right|=\dfrac{|6-(x+3)|}{3|x+3|}=\dfrac{|x-3|}{3|x+3|}$.`,w:'Common denominator.',scratch:true},
{s:R`<i>Scratch.</i> If $|x-3|\lt1$ then $2\lt x\lt4$, so $x+3\gt5$, so $\dfrac{1}{3|x+3|}\lt\dfrac1{15}$. Then the expression is $\lt\dfrac{|x-3|}{15}$; want $\lt\varepsilon$: $|x-3|\lt15\varepsilon$.`,w:'Lower bound on the denominator gives an upper bound on the fraction.',scratch:true},
{s:R`Let $\varepsilon\gt0$, $\delta=\min\{1,15\varepsilon\}$, and suppose $0\lt|x-3|\lt\delta$.`,w:'Proof.'},
{s:R`As $\delta\leq1$: $2\lt x\lt4$ so $|x+3|\gt5$. Then $\left|\dfrac2{x+3}-\dfrac13\right|=\dfrac{|x-3|}{3|x+3|}\lt\dfrac{|x-3|}{15}\lt\dfrac{15\varepsilon}{15}=\varepsilon$. □`,w:'Fall 2023 LA 2 (4 marks).'}]}
],
checks:[
{q:R`In a proof, $\delta=\frac\varepsilon7$ is valid. Which is NOT guaranteed valid?`,o:[R`$\frac\varepsilon5$`,R`$\min\{7,\frac\varepsilon7\}$`,R`$\frac\varepsilon9$`,'All are valid'],a:0,why:'Smaller δ always still works; bigger might not. (Fall 2024 MC 6.)'},
{q:R`The condition in the ε–δ definition is`,o:[R`$|x-a|\lt\delta$`,R`$0\lt|x-a|\lt\delta$`,R`$|f(x)-L|\lt\delta$`,R`$0\lt|f(x)-L|\lt\varepsilon$`],a:1,why:R`The $0\lt$ excludes $x=a$: the limit ignores $f(a)$.`},
{q:R`For $\lim_{x\to5}(3x-1)=14$, the cleanest δ is`,o:[R`$\varepsilon$`,R`$\frac\varepsilon3$`,R`$3\varepsilon$`,R`$\min\{1,\varepsilon\}$`],a:1,why:R`$|3x-15|=3|x-5|\lt3\delta=\varepsilon$.`}
]});

/* ---------- UNIT 8: sequential characterization + limit laws (2.2) ---------- */
UNITS.push({id:'u8',n:8,short:'Sequential characterization',title:'Sequential characterization, limit laws and the Squeeze Theorem for functions',sec:'Notes 2.2',time:'60 min',p:'must',
k:['every sequence xₙ → a with xₙ ≠ a','two sequences, two limits ⇒ DNE','plug in for polynomials','0/0 ⇒ factor (x − a)','nonzero/0 ⇒ DNE','squeeze for functions'],
lesson:R`
<p class="lede">This unit links function limits back to sequence limits, which gives you the fastest way to prove a function limit <b>doesn't</b> exist. That proof (with $\frac{x^2-4}{|x-2|}$) was on Fall 2025 and averaged only 62%, mostly from sloppy sequence choices.</p>
<div class="thm"><span class="lab">Theorem 2.2.1 · Sequential Characterization of Function Limits</span>Let $f$ be defined on an open interval containing $a$, except possibly at $a$. Then $\lim_{x\to a}f(x)=L$ <b>if and only if</b> for <b>every</b> sequence $\{x_n\}$ with $x_n\to a$ and $x_n\neq a$ for all $n$, we have $f(x_n)\to L$.</div>
<h2>Using it to show a limit does not exist</h2>
<div class="tmpl"><span class="lab">Template · DNE with two sequences</span><ol>
<li>Pick $x_n\to a$ and $y_n\to a$, with $x_n\neq a$ and $y_n\neq a$ for all $n$. (Usually one from each side: $a+\frac1n$ and $a-\frac1n$.)</li>
<li>Compute $\lim f(x_n)=L_1$ and $\lim f(y_n)=L_2$.</li>
<li>Since $L_1\neq L_2$, by the Sequential Characterization of Function Limits, $\lim_{x\to a}f(x)$ does not exist.</li></ol>
<p>(Or: one sequence for which $\lim f(x_n)$ doesn't exist at all.)</p></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 4 (4 marks, class average 62%)</span><p>$f(x)=\dfrac{x^2-4}{|x-2|}=\dfrac{(x-2)(x+2)}{|x-2|}$.</p>
<p>Let $x_n=2+\frac1n$: $x_n\to2$, $x_n\neq2$, $x_n-2\gt0$, so $f(x_n)=x_n+2\to4$.</p>
<p>Let $y_n=2-\frac1n$: $y_n\to2$, $y_n\neq2$, $y_n-2\lt0$, so $f(y_n)=-(y_n+2)\to-4$.</p>
<p>$4\neq-4$, so by the Sequential Characterization, $\lim_{x\to2}f(x)$ does not exist.</p></div>
<div class="ex"><span class="lab">Example · oscillation, Practice Quiz 4 SA 2</span><p>$\cos^2(\frac1x)$ at $0$: $x_n=\frac1{2\pi n}$ gives $\cos^2(2\pi n)=1$; $y_n=\frac{1}{2\pi n+\pi/2}$ gives $\cos^2(2\pi n+\frac\pi2)=0$. Different, so DNE.</p></div>
<div class="thm"><span class="lab">Theorem 2.2.2 · uniqueness of function limits</span>If $\lim_{x\to a}f(x)$ exists, it is unique. It comes free from Sequential Characterization, because sequence limits are unique.</div>
<h2>Reading the theorem correctly (T/F favourites)</h2>
<ul>
<li>"$f(\frac1n)\to2$, so $\lim_{x\to0}f(x)=2$": FALSE. One sequence isn't every sequence.</li>
<li>"$f(\frac1n)\to L$ and $f(-\frac1n)\to L$, so $\lim_{x\to0}f=L$": FALSE (Quiz 4 T/F 5). Still just two sequences.</li>
<li>"$\lim_{x\to3}f(x)=4$, so $f(3-\frac1{n^2})\to4$": TRUE. If the limit exists, <i>every</i> qualifying sequence works.</li>
<li>"$f(1+\frac1{n^2})\to1$, so $f(1)=1$": FALSE (F25 T/F 12). Limits never tell you $f(a)$.</li>
<li>Sequences used must satisfy $x_n\neq a$: "$x_n=4$" can't be used at $a=4$ (Practice Quiz 4 MC 2).</li></ul>
<h2>Limit laws for functions</h2>
<div class="thm"><span class="lab">Theorem 2.2.5 · if $f\to L$ and $g\to M$ as $x\to a$</span>$cf\to cL$; $\ f\pm g\to L\pm M$; $\ fg\to LM$; $\ \frac fg\to\frac LM$ if $M\neq0$; $\ f^\alpha\to L^\alpha$ for $\alpha\gt0,L\gt0$; and if $M=0$ and $\lim\frac fg$ exists then $L=0$.</div>
<div class="thm"><span class="lab">Theorems 2.2.6, 2.2.7 · polynomials and rational functions</span>$\lim_{x\to a}p(x)=p(a)$ for polynomials. For $\frac{p}{q}$: if $q(a)\neq0$, plug in. If $q(a)=0$ but $p(a)\neq0$, the limit doesn't exist (it blows up). If $p(a)=q(a)=0$, then $(x-a)$ is a common factor: cancel it and try again.</div>
<div class="ex"><span class="lab">Example · Fall 2024 LA 2(a)</span><p>$\displaystyle\lim_{x\to3}\frac{2x^2-3x-9}{x^2-x-6}=\lim_{x\to3}\frac{(2x+3)(x-3)}{(x+2)(x-3)}=\lim_{x\to3}\frac{2x+3}{x+2}=\frac95.$</p></div>
<div class="thm"><span class="lab">Theorem 2.2.10 · Squeeze Theorem for functions</span>If $g(x)\leq f(x)\leq h(x)$ on an open interval around $a$ (except possibly at $a$) and $\lim g=L=\lim h$, then $\lim f=L$.</div>
<p>Classic: $\lim_{x\to0}x^2\sin(\frac1x)=0$ from $-x^2\leq x^2\sin\frac1x\leq x^2$. Same for $(x-3)^2\sin\frac1{x-3}$ at 3 (F22 SA 4).</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Choosing $x_n$ that hits $a$ (like $x_n=2+\frac{(-1)^n-1}{n}$ when it can equal 2), or that doesn't converge to $a$.</li>
<li>Forgetting to say <i>why</i> the two limits imply DNE: name the theorem.</li>
<li>Squeeze inequality that only holds on one side of $a$ when you need both (or vice versa: for $\sqrt{x}$-type functions only $x\gt0$ matters).</li>
<li>"$\lim_{x\to0}g(x)=0$ so $\lim\frac fg$ never exists": FALSE, take $f=g=x$ (Practice Quiz 3 SA 1).</li></ul></div>`,
worked:[
{t:'Two sequences at a sign change',q:R`Use the Sequential Characterization to show $\displaystyle\lim_{x\to-5}\frac{|x+5|}{x+5}$ does not exist.`,steps:[
{s:R`$x_n=-5+\frac1n$: $x_n\to-5$, $x_n\neq-5$, and $x_n+5=\frac1n\gt0$, so $f(x_n)=1\to1$.`,w:'Approach from the right.'},
{s:R`$y_n=-5-\frac1n$: $y_n\to-5$, $y_n\neq-5$, $y_n+5\lt0$, so $f(y_n)=-1\to-1$.`,w:'Approach from the left.'},
{s:R`$1\neq-1$, so by the Sequential Characterization of Function Limits, the limit does not exist.`,w:'Fall 2024 SA 4.'}]},
{t:'Using arbitrary sequences to compute a limit',q:R`Assuming nothing, use Sequential Characterization to find $\displaystyle\lim_{x\to4}\frac{\sqrt x}{1+x}$.`,steps:[
{s:R`Let $\{x_n\}$ be any sequence with $x_n\to4$, $x_n\neq4$.`,w:'Don’t choose a specific one: the theorem needs EVERY sequence.'},
{s:R`By the arithmetic rules for sequences, $\sqrt{x_n}\to\sqrt4=2$ and $1+x_n\to5\neq0$, so $\dfrac{\sqrt{x_n}}{1+x_n}\to\dfrac25$.`,w:'Sequence limit laws do the work.'},
{s:R`Since this holds for every such sequence, $\lim_{x\to4}\dfrac{\sqrt x}{1+x}=\dfrac25$.`,w:'Notes 2.2 problem 2.'}]}
],
checks:[
{q:R`Which pair of sequences shows $\lim_{x\to0}\cos^2(1/x)$ does not exist?`,o:[R`$x_n=\frac1n$, $y_n=-\frac1n$`,R`$x_n=\frac1{2\pi n}$, $y_n=\frac1{2\pi n+\pi/2}$`,R`$x_n=0$, $y_n=\frac1n$`,R`$x_n=2\pi n$, $y_n=\pi n$`],a:1,why:R`They give $1$ and $0$. Option (c) uses $x_n=0=a$ (not allowed); (d) doesn't go to 0.`},
{q:R`True or false: if $\lim_{n\to\infty}f(\frac1n)=2$ then $\lim_{x\to0}f(x)=2$.`,o:['True','False'],a:1,why:'One sequence is not enough. f could be 2 at 1/n and 0 everywhere else.'},
{q:R`$\displaystyle\lim_{x\to3}\frac{2x^2-3x-9}{x^2-x-6}=$`,o:[R`$\frac95$`,R`$\frac32$`,'DNE',R`$0$`],a:0,why:R`Cancel $(x-3)$: $\frac{2x+3}{x+2}\to\frac95$.`}
]});
