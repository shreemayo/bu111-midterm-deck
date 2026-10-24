/* ---------- UNIT 1: functions toolkit (Ch 0) ---------- */
UNITS.push({id:'u1',n:1,short:'Functions toolkit',title:'The functions toolkit: domains, composition, inverses, polynomials',sec:'Notes 0.1–0.5',time:'35 min',p:'well',
k:['domain = where it is defined','g∘f means g(f(x))','inverse: swap and solve','f(−x) test','remainder = p(a)','ln rules','sin² + cos² = 1'],
lesson:R`
<p class="lede">Chapter 0 is review, but it shows up on every paper as 2-point multiple choice and short answer: a domain of a composition, an inverse, an odd/even check, a polynomial remainder. They're the easiest marks on the paper, so practise until you don't have to think about them.</p>
<h2>Functions, domain and range</h2>
<div class="def"><span class="lab">Definition 0.1.1 · function</span>A function $f:X\to Y$ assigns to each $x\in X$ <b>exactly one</b> $y=f(x)\in Y$.</div>
<div class="def"><span class="lab">Definitions 0.1.3, 0.1.4 · domain, range</span>The <b>domain</b> $D(f)$ is the set of inputs where $f(x)$ is well defined. The <b>range</b> $R(f)=\{f(x):x\in D(f)\}$ is the set of outputs it actually hits.</div>
<p>To find a domain, list every "danger" and remove the $x$ values that trigger it:</p>
<ul>
<li><b>Division:</b> denominator $\neq 0$.</li>
<li><b>Even roots</b> ($\sqrt{\ }$, $\sqrt[4]{\ }$): the inside must be $\geq 0$.</li>
<li><b>Logarithms:</b> the inside must be $\gt 0$ (strictly).</li>
<li><b>$\tan$:</b> $\cos\neq 0$, so $x\neq\tfrac{\pi}{2}+k\pi$.</li>
</ul>
<h2>Composition</h2>
<div class="def"><span class="lab">Definition 0.1.9 · composition</span>$(g\circ f)(x)=g(f(x))$. Apply $f$ first, then $g$.</div>
<p>The domain of $g\circ f$ needs <b>two</b> things: $x$ must be in $D(f)$, <i>and</i> $f(x)$ must be in $D(g)$. Students forget the first condition all the time.</p>
<div class="ex"><span class="lab">Example · Fall 2024 MC style</span>
<p>$f(x)=\sqrt{x-1}$, $g(x)=\dfrac{1}{x-2}$. Find the domain of $f\circ g$.</p>
<p>Step 1: $x\in D(g)$ means $x\neq 2$.</p>
<p>Step 2: $g(x)\in D(f)$ means $\dfrac{1}{x-2}-1\geq 0$, i.e. $\dfrac{1}{x-2}\geq 1$. A fraction $\geq 1$ must be positive, so $x-2\gt0$, and then $1\geq x-2$. So $2\lt x\leq 3$.</p>
<p>Domain: $(2,3]$. On the actual paper this wasn't one of the listed options, so the answer was "None of the above". Don't talk yourself into a nearby option.</p></div>
<h2>Inverses</h2>
<div class="def"><span class="lab">Definition 0.1.12 · inverse</span>$f^{-1}$ undoes $f$: $f^{-1}(f(x))=x$ for all $x$ in the domain of $f$, and $f(f^{-1}(y))=y$ for all $y$ in the range of $f$. It exists exactly when $f$ is one-to-one (passes the <b>horizontal line test</b>).</div>
<div class="thm"><span class="lab">Theorems 0.1.2 and 0.1.15 · line tests</span><b>Vertical line test:</b> a graph is a function if every vertical line hits it at most once (one output per input). <b>Horizontal line test:</b> a function is invertible if every horizontal line hits it at most once (no output is reused).</div>
<div class="tmpl"><span class="lab">Steps · find $f^{-1}$</span><ol><li>Write $y=f(x)$.</li><li>Solve for $x$ in terms of $y$.</li><li>Swap the names: $f^{-1}(x)=\dots$</li></ol></div>
<div class="ex"><span class="lab">Example · Quiz 1 (2026)</span>
<p>$f(x)=\dfrac{x+3}{3x+1}$. From $y=\dfrac{x+3}{3x+1}$: $3xy+y=x+3$, so $x(3y-1)=3-y$, so $x=\dfrac{3-y}{3y-1}$. Therefore $f^{-1}(x)=\dfrac{3-x}{3x-1}$.</p>
<p>Shortcut for a single value: to find $f^{-1}(2)$, solve $f(a)=2$ for $a$. You never need the full inverse formula.</p></div>
<p>If $f$ fails the horizontal line test (like $(x-1)^2+2$), restrict the domain to a piece where it's one-to-one, e.g. $[1,\infty)$.</p>
<h2>Even and odd functions</h2>
<div class="def"><span class="lab">Definition 0.1.6 · even, odd</span>$f$ is <b>even</b> if $f(-x)=f(x)$ for all $x$ in the domain. $f$ is <b>odd</b> if $f(-x)=-f(x)$ for all $x$ in the domain.</div>
<p>Always test by computing $f(-x)$ and simplifying. Useful facts: $\sin$, $x^3$, $x$ are odd; $\cos$, $x^2$, $|x|$ are even. odd·odd = even, even·even = even, <b>odd·even = odd</b>.</p>
<div class="ex"><span class="lab">Example · Quiz 1 (2026)</span><p>$f$ odd, $h(x)=xf(x)+x\sin x$. Then $h(-x)=(-x)f(-x)+(-x)\sin(-x)=(-x)(-f(x))+(-x)(-\sin x)=xf(x)+x\sin x=h(x)$. So $h$ is even.</p></div>
<h2>Polynomials and long division</h2>
<div class="thm"><span class="lab">Remainder theorem</span>The remainder when $p(x)$ is divided by $x-a$ is the number $p(a)$. In particular $p(a)=0$ exactly when $(x-a)$ is a factor.</div>
<p>So "remainder of $x^3-5x^2+9x-3$ divided by $x-1$" is $p(1)=1-5+9-3=2$ (Fall 2025 MC 1). To factor a cubic, guess a root among the divisors of the constant term, divide it out with long division, then use the quadratic formula on what's left.</p>
<h2>Exponentials, logarithms, power functions</h2>
<div class="def"><span class="lab">Lemma 0.3.1 · rules</span>$e^xe^y=e^{x+y}$, $(e^x)^y=e^{xy}$, $\ln(e^x)=x$, $e^{\ln x}=x$ for $x\gt0$, $\ln(xy)=\ln x+\ln y$, $\ln(x/y)=\ln x-\ln y$, $\ln(x^a)=a\ln x$. Change of base: $\log_a x=\dfrac{\ln x}{\ln a}$, and $a^x=e^{x\ln a}$.</div>
<p>$e^x$ has domain $\mathbb{R}$ and range $(0,\infty)$; $\ln x$ has domain $(0,\infty)$ and range $\mathbb{R}$. Note $\ln x\lt0$ for $0\lt x\lt1$ and $\ln x\to-\infty$ as $x\to0^+$.</p>
<h2>Power functions (0.4)</h2>
<p>$f(x)=x^p$. The domain depends on $p$: whole-number powers are defined everywhere; negative powers exclude $0$ ($x^{-2}=\frac1{x^2}$); even roots like $x^{1/2}=\sqrt x$ and $x^{1/4}$ need $x\geq0$; odd roots like $x^{1/3}=\sqrt[3]x$ are defined for all real $x$. Rules: $x^px^q=x^{p+q}$, $(x^p)^q=x^{pq}$, $x^{-p}=\frac1{x^p}$.</p>
<h2>Trig you must know cold</h2>
<ul>
<li>$\sin^2\theta+\cos^2\theta=1$; $\sin(-\theta)=-\sin\theta$; $\cos(-\theta)=\cos\theta$; period $2\pi$.</li>
<li>$-1\leq\sin\theta\leq1$ and $-1\leq\cos\theta\leq1$ always. Almost every Squeeze Theorem question starts from this bound.</li>
<li>$\sin(k\pi)=0$, $\cos(k\pi)=(-1)^k$, $\sin(\tfrac{\pi}{2}+2k\pi)=1$, $\cos(2k\pi)=1$ for integers $k$.</li>
<li>$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$.</li>
</ul>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Domain of $g\circ f$: forgetting that $x$ must first be in the domain of $f$.</li>
<li>Writing $\ln$'s domain as $x\geq0$. It's $x\gt0$.</li>
<li>Claiming a function is odd after checking one value. You must show $f(-x)=-f(x)$ for <i>every</i> $x$, or give one $x$ where it fails to show it's <i>not</i> odd.</li>
<li>Multiple choice "None of the above" is the right answer surprisingly often on this course's papers. Compute, then compare.</li>
</ul></div>`,
worked:[
{t:'Domain of a composition',q:R`$f(x)=\sqrt{x}$ and $g(x)=x^2-4$. Find the domain of $f\circ g$.`,steps:[
{s:R`$f\circ g$ means $f(g(x))=\sqrt{x^2-4}$.`,w:'Apply g first, then f.'},
{s:R`$x$ must be in $D(g)=\mathbb{R}$: no restriction.`,w:'Condition 1: x is a legal input to the inner function.'},
{s:R`$g(x)$ must be in $D(f)=[0,\infty)$: need $x^2-4\geq0$, i.e. $|x|\geq2$.`,w:'Condition 2: the inner output is a legal input to the outer function.'},
{s:R`Domain $=(-\infty,-2]\cup[2,\infty)$.`,w:'This was Quiz 1 MC 1 (answer c).'}]},
{t:'Inverse of a log function',q:R`Find the inverse of $f(x)=\ln(x-2)$.`,steps:[
{s:R`$y=\ln(x-2)$.`,w:'Write y = f(x).'},
{s:R`Exponentiate both sides: $e^y=x-2$, so $x=e^y+2$.`,w:'e and ln undo each other.'},
{s:R`Swap names: $f^{-1}(x)=e^x+2$.`,w:'Fall 2024 SA 1. Check: f(e^x+2) = ln(e^x) = x.'}]},
{t:'Odd, even or neither?',q:R`Is $f(x)=\dfrac{x^3+x^2}{x^2+1}$ odd?`,steps:[
{s:R`$f(-x)=\dfrac{-x^3+x^2}{x^2+1}$.`,w:'Substitute −x everywhere.'},
{s:R`$-f(x)=\dfrac{-x^3-x^2}{x^2+1}$. These differ (the $x^2$ term has the wrong sign).`,w:'Compare with −f(x), not with f(x).'},
{s:R`Concrete witness: $f(1)=1$ but $f(-1)=0\neq-1$. So $f$ is <b>not</b> odd (and not even, since $f(-1)\neq f(1)$).`,w:'Quiz 1 T/F 5: FALSE. One failing x is a full disproof.'}]}
],
checks:[
{q:R`What is the remainder when $p(x)=x^3-5x^2+9x-3$ is divided by $x-1$?`,o:[R`$2$`,R`$x-1$`,R`$x^2$`,R`$x^2-4x+5$`],a:0,why:R`Remainder theorem: $p(1)=1-5+9-3=2$. (Fall 2025 MC 1.)`},
{q:R`The domain of $\ln(x)$ is`,o:[R`$[0,\infty)$`,R`$(0,\infty)$`,R`$\mathbb{R}$`,R`$(1,\infty)$`],a:1,why:R`The log needs a strictly positive input.`},
{q:R`If $f$ is odd and $g$ is even, $f\cdot g$ is`,o:['always even','always odd','neither, in general'],a:1,why:R`$(fg)(-x)=f(-x)g(-x)=-f(x)g(x)$. Fall 2024 T/F 9 asked if it must be even: FALSE.`},
{q:R`Let $f(x)=x^5+2x+2$ (invertible). What is $f^{-1}(2)$?`,o:[R`$0$`,R`$\tfrac12$`,R`$34$`,R`$1$`],a:0,why:R`Solve $f(a)=2$: $a^5+2a=0$, so $a(a^4+2)=0$, so $a=0$. (Quiz 1 SA 1.)`}
]});

/* ---------- UNIT 2: absolute values (1.1) ---------- */
UNITS.push({id:'u2',n:2,short:'Absolute values',title:'Absolute values, inequalities and the triangle inequality',sec:'Notes 1.1',time:'50 min',p:'must',
k:['|x−a| = distance','|x−a| < r ⇔ a−r < x < a+r','split at each zero','triangle inequality','reverse triangle inequality','flip the sign when multiplying by a negative'],
lesson:R`
<p class="lede">Every ε–N and ε–δ proof later in the course is built out of absolute value inequalities. If this unit is shaky, every proof will be shaky. Learn to read $|x-a|\lt r$ as a picture.</p>
<h2>The definition</h2>
<div class="def"><span class="lab">Definition 1.1.1 · absolute value</span>$|x|=\begin{cases}x & x\geq0\\ -x & x\lt0\end{cases}$</div>
<p>So $|x|\geq0$ always, $|-x|=|x|$, and $|cx|=|c|\,|x|$ (Lemma 1.1.2). Also $\sqrt{x^2}=|x|$, not $x$. That one fact comes back in Unit 11.</p>
<h2>The picture: absolute value is distance</h2>
<p>$|x-a|$ is the <b>distance between $x$ and $a$</b> on the number line. So:</p>
<div class="tmpl"><span class="lab">The translation table (memorize)</span>
<ul>
<li>$|x-a|\lt r\iff a-r\lt x\lt a+r$, the open interval $(a-r,a+r)$ centred at $a$.</li>
<li>$|x-a|\leq r\iff a-r\leq x\leq a+r$.</li>
<li>$|x-a|\gt r\iff x\lt a-r$ <b>or</b> $x\gt a+r$. Two pieces!</li>
<li>$0\lt|x-a|\lt\delta\iff x\in(a-\delta,a+\delta)$ <b>and</b> $x\neq a$. This is the "punctured" interval that appears in every ε–δ definition.</li>
</ul></div>
<div id="nlDemo"></div>
<div class="ex"><span class="lab">Example · Fall 2025 SA 1</span><p>Find all $x$ with $|x-3|\lt2$ and $|x-5|\lt1$.</p><p>$|x-3|\lt2\iff1\lt x\lt5$. $|x-5|\lt1\iff4\lt x\lt6$. Both at once: $\mathbf{4\lt x\lt5}$, i.e. $(4,5)$.</p></div>
<h2>Solving harder inequalities: split at the zeros</h2>
<p>When there are several absolute values, or the inequality isn't of the form $|x-a|\lt r$, use cases. Each absolute value changes formula at the point where its inside is $0$.</p>
<div class="tmpl"><span class="lab">Steps · case splitting</span><ol>
<li>Find where each inside is zero. These points cut $\mathbb{R}$ into intervals.</li>
<li>On each interval, replace every $|\cdot|$ by $+(\cdot)$ or $-(\cdot)$.</li>
<li>Solve the plain inequality, then <b>intersect with the interval</b> you assumed.</li>
<li>Union all the cases.</li></ol></div>
<div class="ex"><span class="lab">Example · Quiz 1 LA 2 (2026)</span><p>Solve $2|x-3|+|2x+1|\leq11$. The zeros are $x=3$ and $x=-\tfrac12$.</p>
<p><b>Case $x\lt-\tfrac12$:</b> $-2(x-3)-(2x+1)\leq11\Rightarrow-4x+5\leq11\Rightarrow x\geq-\tfrac32$. With the case: $-\tfrac32\leq x\lt-\tfrac12$.</p>
<p><b>Case $-\tfrac12\leq x\lt3$:</b> $-2(x-3)+(2x+1)\leq11\Rightarrow7\leq11$, always true. So the whole case works: $-\tfrac12\leq x\lt3$.</p>
<p><b>Case $x\geq3$:</b> $2(x-3)+(2x+1)\leq11\Rightarrow4x\leq16\Rightarrow x\leq4$. With the case: $3\leq x\leq4$.</p>
<p><b>Answer:</b> $-\tfrac32\leq x\leq4$.</p></div>
<h2>The triangle inequality</h2>
<div class="thm"><span class="lab">Theorem 1.1.4 · Triangle Inequality</span>For all $a,b\in\mathbb{R}$: $\ |a+b|\leq|a|+|b|$.</div>
<div class="thm"><span class="lab">Theorem 1.1.3 · Triangle Inequality, distance form</span>For all $x,y,z$: $\ |x-y|\leq|x-z|+|z-y|$. (Going from $x$ to $y$ directly is never longer than going via $z$.)</div>
<div class="thm"><span class="lab">Reverse Triangle Inequality (notes problem 1.1.6)</span>$|x|-|y|\leq|x-y|$, and even $\big||x|-|y|\big|\leq|x-y|$.</div>
<p>Applying the triangle inequality twice gives $|a+b+c|\leq|a|+|b|+|c|$ (asked as T/F on F24, F22, Quiz 1: TRUE).</p>
<div class="why"><span class="lab">Why you care</span>In limit proofs you will constantly write $|\text{(something)}-L|$ as a sum of pieces you control, then use the triangle inequality to bound each piece. Fall 2025 T/F 10 is the purest version: if $|a-5|\lt\tfrac12$ and $|b-8|\lt\tfrac12$ then $|(a+b)-13|=|(a-5)+(b-8)|\leq|a-5|+|b-8|\lt1$. TRUE.</div>
<h2>Manipulating inequalities safely</h2>
<ul>
<li>Adding the same number to both sides: always fine.</li>
<li>Multiplying by $c\gt0$: fine. By $c\lt0$: <b>flip the inequality</b>. By an unknown $c$: not allowed without cases.</li>
<li>$x\gt y$ does <b>not</b> imply $|x|\gt|y|$ (try $x=1$, $y=-5$) and does not imply $\tfrac1x\lt\tfrac1y$ (try $x=1$, $y=-1$). If $0\lt a\lt b$ then $\tfrac1a\gt\tfrac1b$.</li>
<li><b>Making a fraction bigger:</b> make the numerator bigger or the denominator <b>smaller (but still positive)</b>. This is the main move in every ε proof: $\dfrac{8}{9n+12}\lt\dfrac{8}{9n}$.</li>
</ul>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>$|x-y|\leq|x|-|y|$ is FALSE (it's backwards; $x=0,y=1$ gives $1\leq-1$). It appeared on F25 MC 2, F23 T/F 10.</li>
<li>Forgetting to intersect a case's answer with the case's own range.</li>
<li>$|x-a|\gt r$ is two rays, not an interval.</li>
<li>"If $|x+1|\lt2$ then..." questions: turn it into an interval ($-3\lt x\lt1$) and test each option. $|x|\lt3$ follows; $|x+1|\lt1$ does not.</li>
</ul></div>`,
worked:[
{t:'Implication from an absolute value inequality',q:R`If $|x-2|\lt1$, which must be true? (a) $|x+3|\lt4$ (b) $|x|\lt1$ (c) $|x-2|\lt3$ (d) none`,steps:[
{s:R`$|x-2|\lt1\iff1\lt x\lt3$.`,w:'Translate to an interval first.'},
{s:R`(a): $x+3\in(4,6)$, so $|x+3|\gt4$. False. (b): $x\in(1,3)$ so $|x|\gt1$. False.`,w:'Push the interval through each expression.'},
{s:R`(c): $|x-2|\lt1\lt3$. True. Answer (c).`,w:'Fall 2022 MC 1. A smaller distance bound always implies a bigger one.'}]},
{t:'Prove or disprove',q:R`Prove or disprove: $|a+b+c|\leq|a+b|+|b+c|$ for all real $a,b,c$.`,steps:[
{s:R`Try to break it. The right side has $b$ twice, and $b$ can cancel inside each piece.`,w:'When an inequality looks "almost" like the triangle inequality but not quite, hunt for a counterexample.'},
{s:R`Take $a=1,\ b=-1,\ c=1$: left side $|1|=1$; right side $|0|+|0|=0$.`,w:'Make both right-hand pieces zero.'},
{s:R`$1\leq0$ is false, so the statement is <b>false</b>.`,w:'Fall 2023 LA 1(a). One counterexample is a complete disproof. Part (b), with |a|+|b|+|c|, is true by the triangle inequality twice.'}]},
{t:'Two absolute values, three cases',q:R`Solve $|x|\gt2-|x|$.`,steps:[
{s:R`Rearrange: $2|x|\gt2$, so $|x|\gt1$.`,w:'No cases needed when both bars contain the same thing.'},
{s:R`$|x|\gt1\iff x\lt-1$ or $x\gt1$.`,w:'Greater-than gives two rays.'},
{s:R`Answer: $(-\infty,-1)\cup(1,\infty)$.`,w:'Fall 2023 SA 1.'}]}
],
checks:[
{q:R`$|x-4|\lt3$ is the same as`,o:[R`$-3\lt x\lt3$`,R`$1\lt x\lt7$`,R`$x\lt1$ or $x\gt7$`,R`$-7\lt x\lt-1$`],a:1,why:R`Distance from 4 is less than 3: the interval $(4-3,4+3)$.`},
{q:R`Which inequality is FALSE in general?`,o:[R`$|x|-|y|\leq|x-y|$`,R`$|x-y|\leq|x|-|y|$`,R`$|x+y|\leq|x|+|y|$`,R`$|x+y+z|\leq|x|+|y|+|z|$`],a:1,why:R`$x=0,y=1$: $1\leq-1$ is false. The others are the triangle inequality and its relatives. (Fall 2025 MC 2.)`},
{q:R`True or false: if $x\gt y$ then $|x|\gt|y|$.`,o:['True','False'],a:1,why:R`$x=1\gt y=-5$ but $|1|\lt|-5|$.`},
{q:R`$0\lt|x-a|\lt\delta$ describes`,o:[R`$(a-\delta,a+\delta)$`,R`$(a-\delta,a+\delta)$ without the point $a$`,R`$(a,a+\delta)$`,R`$[a-\delta,a+\delta]$`],a:1,why:R`The "$0\lt$" removes $x=a$ itself. Every function-limit definition uses this.`}
]});

/* ---------- UNIT 3: sequences and the epsilon-N definition (1.2) ---------- */
UNITS.push({id:'u3',n:3,short:'Sequence limits (ε–N)',title:'Sequences and the formal ε–N definition of a limit',sec:'Notes 1.2',time:'75 min',p:'must',
k:['for all ε > 0 there exists N','n > N ⇒ |aₙ − L| < ε','scratch work, then proof','tail','finitely many outside','subsequence','diverges to ∞'],
lesson:R`
<p class="lede">This is the most important topic before the midterm. The midterm asks you to (1) <b>state</b> the definition word-for-word, (2) <b>use</b> it in a proof worth about 4 marks, and (3) recognize its equivalent forms in multiple choice. In Fall 2025 the class averaged 87% on the ε–N proof, one of the best-scored questions on the paper. Once you know the template, these are reliable marks.</p>
<h2>Sequences</h2>
<div class="def"><span class="lab">Definition 1.2.1 · sequence</span>A sequence is an infinite list $a_1,a_2,a_3,\dots$ of real numbers, written $\{a_n\}$ or $\{a_n\}_{n=1}^\infty$. In MATH 137, $\mathbb{N}=\{1,2,3,\dots\}$.</div>
<div class="def"><span class="lab">Definition 1.2.8 · subsequence</span>Pick indices $n_1\lt n_2\lt n_3\lt\cdots$. Then $\{a_{n_k}\}$ is a subsequence. Example: the even terms $a_2,a_4,a_6,\dots$</div>
<div class="def"><span class="lab">Definition 1.2.10 · tail</span>The tail with cutoff $k$ is $\{a_k,a_{k+1},a_{k+2},\dots\}$: the sequence with the first $k-1$ terms deleted.</div>
<h2>The definition (memorize it exactly)</h2>
<div class="def"><span class="lab">Definition 1.2.11 · limit of a sequence</span>$\displaystyle\lim_{n\to\infty}a_n=L$ if <b>for all $\varepsilon\gt0$ there exists a real number $N$ such that if $n\gt N$, then $|a_n-L|\lt\varepsilon$.</b><br>If such an $L$ exists, $\{a_n\}$ <b>converges</b> to $L$. Otherwise it <b>diverges</b>.</div>
<p>Think of it like this. Someone else picks a tolerance $\varepsilon$ (any positive number, as tiny as they like). You must answer with a cutoff $N$ so that <i>every</i> term after the cutoff is within $\varepsilon$ of $L$. If you can always win, the limit is $L$. Your $N$ is allowed to depend on $\varepsilon$, and it usually does: smaller tolerance, later cutoff.</p>
<div id="epsDemo"></div>
<h2>Equivalent forms (a multiple choice favourite)</h2>
<div class="thm"><span class="lab">Theorem 1.2.16 · these all mean $a_n\to L$</span><ol>
<li>The ε–N definition.</li>
<li>For every $\varepsilon\gt0$, the interval $(L-\varepsilon,L+\varepsilon)$ contains <b>a tail</b> of $\{a_n\}$.</li>
<li>For every $\varepsilon\gt0$, only <b>finitely many</b> terms lie outside $(L-\varepsilon,L+\varepsilon)$.</li>
<li>Every open interval $(a,b)$ containing $L$ contains a tail.</li>
<li>Every open interval containing $L$ excludes only finitely many terms.</li></ol></div>
<p>Common wrong versions they'll offer you: "contains <b>every</b> tail" (false: the early part of the sequence can be anywhere), "the number of terms outside is <b>infinite</b>", "contains infinitely many terms" (too weak: $(-1)^n$ has infinitely many terms near $1$ but doesn't converge). Changing finitely many terms never changes a limit.</p>
<h2>The ε–N proof: scratch work first, then the proof</h2>
<p>The main idea: <b>you find $N$ by working backwards in scratch work, then you write the proof forwards</b>. Markers want to see the forward proof. The Quiz 3 common-errors sheet specifically penalized "starting with $|f(x)-L|\lt\varepsilon$ and working backwards without completing the formal proof".</p>
<div class="tmpl"><span class="lab">Template · prove $\lim a_n=L$</span>
<p><b>Scratch (not part of the proof):</b> simplify $|a_n-L|$ into one fraction. Bound it above by something simple like $\dfrac{c}{n}$ (make the numerator bigger or the denominator smaller). Solve $\dfrac{c}{n}\lt\varepsilon$ for $n$: $n\gt\dfrac{c}{\varepsilon}$. That's your $N$.</p>
<p><b>Proof:</b></p>
<ol><li>Let $\varepsilon\gt0$ be given.</li>
<li>Choose $N=\dots$ (your scratch answer).</li>
<li>Let $n\gt N$. <i>(Write this line. Fall 2025 graders took a full mark off for leaving it out.)</i></li>
<li>Then $|a_n-L|=\dots\leq\dots\lt\dots\lt\varepsilon$ (the chain from your scratch work, ending with the step that uses $n\gt N$).</li>
<li>Therefore $\lim_{n\to\infty}a_n=L$ by definition.</li></ol></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 2</span><p>Prove $\displaystyle\lim_{n\to\infty}\frac{2n}{3n+4}=\frac23$.</p>
<p><b>Scratch.</b> $\left|\dfrac{2n}{3n+4}-\dfrac23\right|=\left|\dfrac{6n-2(3n+4)}{3(3n+4)}\right|=\dfrac{8}{9n+12}\lt\dfrac{8}{9n}$. Want $\dfrac{8}{9n}\lt\varepsilon\iff n\gt\dfrac{8}{9\varepsilon}$.</p>
<p><b>Proof.</b> Let $\varepsilon\gt0$. Choose $N=\dfrac{8}{9\varepsilon}$. Let $n\gt N$. Then
$$\left|\frac{2n}{3n+4}-\frac23\right|=\frac{8}{9n+12}\lt\frac{8}{9n}\lt\frac{8}{9N}=\varepsilon.$$
Hence $\lim\frac{2n}{3n+4}=\frac23$. <span class="qed">□</span></p></div>
<p>Your $N$ doesn't have to be the smallest one. $N=\frac1\varepsilon$ also works here since $\frac{8}{9n}\lt\frac1n$. Any valid $N$ gets full marks. Also, the course's definition says $N$ is a <b>real number</b>, so $N=\frac{8}{9\varepsilon}$ is fine without rounding.</p>
<h2>Finding a concrete $N$ for a concrete $\varepsilon$</h2>
<p>Short-answer version: "$a_n=\frac{1}{\sqrt n}\to0$. Give an $N$ so that $n\gt N\Rightarrow|a_n|\lt0.1$." Solve $\frac1{\sqrt n}\lt0.1\iff\sqrt n\gt10\iff n\gt100$. So $N=100$. Watch whether the question says $n\gt N$ or $n\geq N$: with $n\geq N$ you need $N=101$ (F23 SA 2 had $\frac1{\sqrt{n^3}}$ and "$n\geq N$", $\varepsilon=10^{-3}$: $n^{3/2}\gt1000\iff n\gt100$, so $N=101$).</p>
<h2>Uniqueness and divergence</h2>
<div class="thm"><span class="lab">Theorem 1.2.18 · uniqueness</span>A sequence has at most one limit.</div>
<p>To show $(-1)^n$ diverges: if it converged to $L$, then with $\varepsilon=1$ a tail would sit inside $(L-1,L+1)$, an interval of length 2 that would have to contain both $1$ and $-1$ (both appear in every tail). That forces $L-1\lt-1$ and $1\lt L+1$, i.e. $L\lt0$ and $L\gt0$. Contradiction.</p>
<div class="def"><span class="lab">Definition 1.2.19 · divergence to ∞</span>$\lim a_n=\infty$ if for all $M\gt0$ there exists $N$ such that $n\gt N\Rightarrow a_n\gt M$. Equivalently, every interval $(M,\infty)$ contains a tail. ($-\infty$: for all $M\lt0$, $n\gt N\Rightarrow a_n\lt M$.)</div>
<p>"$=\infty$" is a description of <i>how</i> it diverges. The limit still does not exist as a real number.</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Stating the definition with "there exists ε" or "for all N". The order is: <b>for all ε, there exists N</b>.</li>
<li>Writing $|a_n-L|\leq\varepsilon$ or $n\geq N$ is accepted in some sections, but write exactly $n\gt N$ and $\lt\varepsilon$ to be safe.</li>
<li>If $a_n\gt0$ for all $n$ and $a_n\to L$, then $L\geq0$, <b>not</b> $L\gt0$ ($a_n=\frac1n$). Asked as T/F on F25, F24: FALSE.</li>
<li>If $a_n\to1$, it does <b>not</b> follow that some tail equals $1$ exactly (F25 T/F 11: FALSE).</li>
<li>Unbounded does not mean $\to\infty$: $\{(-1)^nn\}$ is unbounded and goes to neither (F23 T/F 12: FALSE).</li>
</ul></div>`,
worked:[
{t:'Full ε–N proof',proof:true,q:R`Prove that $\displaystyle\lim_{n\to\infty}\frac{n+3}{2n+5}=\frac12$ using the definition.`,steps:[
{s:R`<i>Scratch.</i> $\left|\dfrac{n+3}{2n+5}-\dfrac12\right|=\left|\dfrac{2(n+3)-(2n+5)}{2(2n+5)}\right|=\dfrac{1}{4n+10}$.`,w:'Combine into one fraction. The n terms in the numerator should cancel; if they don’t, check your algebra or your L.',scratch:true,ask:{q:'Which simpler upper bound should we use?',o:[R`$\dfrac{1}{4n}$`,R`$\dfrac{1}{4n+20}$`,R`$\dfrac{1}{10}$`],a:0,why:R`Dropping the $+10$ makes the denominator smaller, so the fraction gets bigger: a valid upper bound. $\frac{1}{10}$ doesn’t go to 0, so it can’t be made less than every ε.`}},
{s:R`<i>Scratch.</i> $\dfrac{1}{4n}\lt\varepsilon\iff n\gt\dfrac{1}{4\varepsilon}$. So choose $N=\dfrac1{4\varepsilon}$.`,w:'Solve for n. That threshold is N.',scratch:true},
{s:R`Let $\varepsilon\gt0$ be given. Choose $N=\dfrac{1}{4\varepsilon}$.`,w:'Proof starts here. Introduce ε, then name N.'},
{s:R`Let $n\gt N$. Then $\dfrac1{4n}\lt\dfrac{1}{4N}=\varepsilon$.`,w:'Say the words "let n > N". The marks are in the structure.'},
{s:R`So $\left|\dfrac{n+3}{2n+5}-\dfrac12\right|=\dfrac{1}{4n+10}\lt\dfrac1{4n}\lt\varepsilon$.`,w:'Forward chain, every step an equality or a strict bound you can justify.'},
{s:R`Therefore $\lim\limits_{n\to\infty}\dfrac{n+3}{2n+5}=\dfrac12$. □`,w:'Quiz 2 LA 2(b), 2026. Conclude by naming the definition.'}]},
{t:'ε–N with a square',proof:true,q:R`Prove $\displaystyle\lim_{n\to\infty}\frac{n^2+1}{2n^2+3}=\frac12$.`,steps:[
{s:R`<i>Scratch.</i> $\left|\dfrac{n^2+1}{2n^2+3}-\dfrac12\right|=\dfrac{|2n^2+2-2n^2-3|}{2(2n^2+3)}=\dfrac{1}{4n^2+6}\lt\dfrac1{4n^2}$.`,w:'Same moves: one fraction, then drop positive terms in the denominator.',scratch:true},
{s:R`<i>Scratch.</i> $\dfrac{1}{4n^2}\lt\varepsilon\iff n^2\gt\dfrac1{4\varepsilon}\iff n\gt\sqrt{\dfrac1{4\varepsilon}}$.`,w:'Take square roots (n > 0).',scratch:true},
{s:R`Let $\varepsilon\gt0$. Choose $N=\sqrt{\dfrac1{4\varepsilon}}$. Let $n\gt N$.`,w:'Proof setup.'},
{s:R`Then $\left|\dfrac{n^2+1}{2n^2+3}-\dfrac12\right|=\dfrac1{4n^2+6}\lt\dfrac1{4n^2}\lt\dfrac1{4N^2}=\varepsilon$. □`,w:'Practice Quiz 2 LA 2 (Fall 2025).'}]},
{t:'Concrete N',q:R`$a_n=\dfrac{1}{\sqrt n}$ converges to $0$. Give a positive integer $N$ with $n\gt N\Rightarrow|a_n-0|\lt0.1$.`,steps:[
{s:R`Want $\dfrac1{\sqrt n}\lt0.1$.`,w:'Plug in L and ε.'},
{s:R`$\iff\sqrt n\gt10\iff n\gt100$.`,w:'Flip the fraction (both sides positive), then square.'},
{s:R`$N=100$ works (any larger integer too).`,w:'Fall 2022 SA 2.'}]}
],
checks:[
{q:R`Which is the definition of $\lim a_n=L$?`,o:[R`There exists $\varepsilon\gt0$ such that for all $N$, $n\gt N\Rightarrow|a_n-L|\lt\varepsilon$`,R`For all $\varepsilon\gt0$ there exists $N$ such that $n\gt N\Rightarrow|a_n-L|\lt\varepsilon$`,R`For all $N$ there exists $\varepsilon\gt0$ such that $n\gt N\Rightarrow|a_n-L|\lt\varepsilon$`,R`For all $\varepsilon\gt0$, $|a_n-L|\lt\varepsilon$ for infinitely many $n$`],a:1,why:'Opponent picks ε first, you answer with N.'},
{q:R`Which is NOT equivalent to $\lim a_n=L$?`,o:[R`Every $(L-\varepsilon,L+\varepsilon)$ contains a tail`,R`Every interval $(a,b)\ni L$ contains a tail`,R`For every $\varepsilon\gt0$ infinitely many terms lie outside $(L-\varepsilon,L+\varepsilon)$`,R`For every $\varepsilon\gt0$ finitely many terms lie outside $(L-\varepsilon,L+\varepsilon)$`],a:2,why:'Practice Quiz 2 MC 2. Converging means only finitely many escape.'},
{q:R`True or false: if $a_n\gt0$ for all $n$ and $a_n\to L$, then $L\gt0$.`,o:['True','False'],a:1,why:R`$a_n=\frac1n\to0$. You only get $L\geq0$. Appeared on F25 and F24.`},
{q:R`In an ε–N proof, after choosing $N$, the next line should be`,o:[R`"Let $n\gt N$."`,R`"Assume $|a_n-L|\lt\varepsilon$."`,R`"Let $\varepsilon=N$."`],a:0,why:'Fall 2025 graders deducted a full mark for not stating n > N.'}
]});

/* ---------- UNIT 4: limit laws for sequences (1.3) ---------- */
UNITS.push({id:'u4',n:4,short:'Computing sequence limits',title:'Limit laws: computing sequence limits fast (and proving the laws)',sec:'Notes 1.3',time:'55 min',p:'must',
k:['divide by the highest power','multiply by the conjugate','sum, product, quotient rules','b ≠ 0 for quotients','bₙ → 0 and aₙ/bₙ exists ⇒ aₙ → 0','ε/2 trick'],
lesson:R`
<p class="lede">Once you have the definition, you almost never use it to <i>compute</i> a limit. You use the arithmetic rules. The midterm tests both: compute limits quickly (short answer), and prove a rule from the definition (long answer, F24 LA 4 and F23 LA 3).</p>
<h2>The arithmetic rules</h2>
<div class="thm"><span class="lab">Theorem 1.3.1 · if $a_n\to a$ and $b_n\to b$ (both real)</span><ul>
<li>$ca_n\to ca$; $\ a_n+b_n\to a+b$; $\ a_nb_n\to ab$</li>
<li>$\dfrac{a_n}{b_n}\to\dfrac ab$ <b>provided $b\neq0$</b></li>
<li>If $a_n\geq0$ and $\alpha\gt0$: $a_n^\alpha\to a^\alpha$ (so $\sqrt{a_n}\to\sqrt a$)</li>
<li>$a_{n+k}\to a$ (shifting the index doesn't matter)</li>
<li>$n^\alpha\to\infty$ if $\alpha\gt0$; $\ n^\alpha\to0$ if $\alpha\lt0$</li></ul></div>
<p>These only apply when the pieces <b>converge to real numbers</b>. "$\infty-\infty$", "$0\cdot\infty$", "$\frac00$", "$\frac\infty\infty$" are not answers. They are signals to rewrite the expression.</p>
<h2>Technique 1 · rational expressions: divide by the highest power of the denominator</h2>
<div class="ex"><span class="lab">Example · Fall 2024 SA 2</span>
$$\lim_{n\to\infty}\frac{3n^4+n^2}{(2n^2+1)^2}=\lim\frac{n^4(3+\frac1{n^2})}{n^4(2+\frac1{n^2})^2}=\frac{3+0}{(2+0)^2}=\frac34.$$</div>
<p>Don't memorize a rule for this (the instructors said so on Ed): divide top and bottom by the fastest-growing term and see what's left. You'll find that equal degrees give the ratio of leading coefficients, a bigger top gives $\pm\infty$, and a bigger bottom gives $0$. With roots, count "effective degree": $\sqrt{n^2-16}$ behaves like $n$, so $\dfrac{\sqrt{n^2-16}}{5n-6}\to\dfrac15$ (F23 SA 3).</p>
<h2>Technique 2 · "$\infty-\infty$" with a root: multiply by the conjugate</h2>
<div class="ex"><span class="lab">Example · Quiz 2 LA 1 (2026)</span>
$$\sqrt{n^2+9}-n=\frac{(\sqrt{n^2+9}-n)(\sqrt{n^2+9}+n)}{\sqrt{n^2+9}+n}=\frac{9}{\sqrt{n^2+9}+n}\to0.$$</div>
<h2>Technique 3 · combine first</h2>
<p>F22 LA 3(b): $n+\frac1n-\frac{n^2}{n+1}$. Combine $n-\frac{n^2}{n+1}=\frac{n(n+1)-n^2}{n+1}=\frac{n}{n+1}\to1$, and $\frac1n\to0$. Limit $=1$.</p>
<h2>When the denominator goes to 0</h2>
<div class="thm"><span class="lab">Theorem 1.3.3</span>If $b_n\to0$ and $\lim\dfrac{a_n}{b_n}$ exists (as a real number), then $a_n\to0$.</div>
<div class="thm"><span class="lab">Theorem 1.3.4</span>If $b_n\to\pm\infty$ and $a_n\to k\in\mathbb{R}$, then $\dfrac{a_n}{b_n}\to0$.</div>
<p>When $b_n\to0$, $\frac{a_n}{b_n}$ can do anything: $\frac{1/n}{1/n}\to1$, $\frac{1/n}{1/n^2}\to\infty$, $\frac{1/n^2}{1/n}\to0$. Two sequences converging to 0 with a quotient not going to 0: $a_n=\frac1n$, $b_n=\frac1{n^2}$.</p>
<h2>Counterexample shapes you need ready</h2>
<ul>
<li>$a_nb_n$ and $a_n$ converge but $b_n$ doesn't: $a_n=0$ (or $\frac1{n^2}$), $b_n=(-1)^n$ (or $n$). (F24 SA 3.)</li>
<li>$a_n\to$ finite, $b_n\to\infty$, $a_nb_n$ converges: $a_n=\frac1{n^2}$, $b_n=n$. (Quiz 2 SA 2.)</li>
<li>$a_n$, $b_n$ converge, $b_n\neq0$, but $a_n/b_n$ diverges: $a_n=1$, $b_n=\frac1n$. (Quiz 2 T/F 4: FALSE.)</li>
<li>$a_n\to L$ forces $a_n^2\to L^2$ (product rule). The converse fails: $(-1)^n$.</li></ul>
<h2>Proving a rule from the definition: the ε/2 trick</h2>
<p>Long answers ask you to prove things like "$a_n\to L$, $b_n\to M$ ⇒ $3a_n-5b_n\to3L-5M$" <b>without</b> the arithmetic rules. The idea: you control each sequence separately with its own $N$, then take the larger cutoff.</p>
<div class="tmpl"><span class="lab">Template · combination of two limits</span><ol>
<li>Let $\varepsilon\gt0$.</li>
<li>Since $a_n\to L$, there is $N_1$ with $n\gt N_1\Rightarrow|a_n-L|\lt$ <i>(a fraction of ε you choose)</i>.</li>
<li>Since $b_n\to M$, there is $N_2$ with $n\gt N_2\Rightarrow|b_n-M|\lt$ <i>(a fraction of ε)</i>.</li>
<li>Let $N=\max\{N_1,N_2\}$ and $n\gt N$. Then both bounds hold.</li>
<li>Triangle inequality: $|(3a_n-5b_n)-(3L-5M)|\leq3|a_n-L|+5|b_n-M|\lt\dots=\varepsilon$.</li></ol></div>
<p>Pick the fractions so the final sum is exactly ε: with $|a_n-L|\lt\frac{\varepsilon}{8}$ and $|b_n-M|\lt\frac\varepsilon8$ you get $3\cdot\frac\varepsilon8+5\cdot\frac\varepsilon8=\varepsilon$. (Using $\frac{\varepsilon}{6}$ and $\frac{\varepsilon}{10}$ works too.) Products need one more idea, a bound on the size of the terms: see the worked example.</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Using the arithmetic rules when the question says "using ONLY the formal definition". Zero marks for that part.</li>
<li>Writing "$\infty-\infty=0$" or "$\frac\infty\infty=1$".</li>
<li>Forgetting $N=\max\{N_1,N_2\}$, so only one bound is guaranteed.</li>
<li>$\lim\frac{p(n)}{q(n)}$ for polynomials can be any real number, $0$, or $\pm\infty$ (Quiz 2 MC 3: all of the above are possible).</li>
</ul></div>`,
worked:[
{t:'Conjugate limit',q:R`Evaluate $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)$.`,steps:[
{s:R`Form $\infty-\infty$ with a root: multiply and divide by the conjugate $\sqrt{n^2+n}+n$.`,w:'Recognize the signal.'},
{s:R`$=\dfrac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}=\dfrac{n}{\sqrt{n^2+n}+n}$.`,w:'Difference of squares kills the root on top.'},
{s:R`Divide top and bottom by $n$: $=\dfrac{1}{\sqrt{1+\frac1n}+1}\to\dfrac{1}{1+1}=\dfrac12$.`,w:'Inside the root, dividing by n means dividing by n² under the root.'}]},
{t:'Prove a product law from the definition',proof:true,q:R`Suppose $1\leq a_n\leq8$ for all $n$ and $a_n\to L$. Using only the definition, prove $3a_n^2\to3L^2$.`,steps:[
{s:R`<i>Scratch.</i> $|3a_n^2-3L^2|=3|a_n-L|\,|a_n+L|$.`,w:'Factor the difference of squares so |a_n − L| appears.',scratch:true},
{s:R`<i>Scratch.</i> Since $1\leq a_n\leq8$ for all $n$, the limit satisfies $1\leq L\leq8$, so $|a_n+L|\leq16$. Hence $|3a_n^2-3L^2|\leq48|a_n-L|$.`,w:'The extra factor must be bounded by a constant. The given bounds on a_n do exactly that.',scratch:true,ask:{q:'So how close should a_n be to L?',o:[R`$|a_n-L|\lt\varepsilon$`,R`$|a_n-L|\lt\dfrac{\varepsilon}{48}$`,R`$|a_n-L|\lt48\varepsilon$`],a:1,why:R`Then $48|a_n-L|\lt48\cdot\frac{\varepsilon}{48}=\varepsilon$.`}},
{s:R`Let $\varepsilon\gt0$. Since $a_n\to L$, there is $N$ such that $n\gt N\Rightarrow|a_n-L|\lt\dfrac{\varepsilon}{48}$.`,w:'Apply the definition of a_n → L with the tolerance ε/48.'},
{s:R`Let $n\gt N$. Since $1\leq a_n\leq 8$ and $1\leq L\leq8$, $|a_n+L|\leq16$.`,w:'Justify the bound inside the proof too.'},
{s:R`Then $|3a_n^2-3L^2|=3|a_n-L||a_n+L|\leq48|a_n-L|\lt48\cdot\dfrac{\varepsilon}{48}=\varepsilon$. So $3a_n^2\to3L^2$. □`,w:'Fall 2023 LA 3 (5 marks).'}]}
],
checks:[
{q:R`$\displaystyle\lim_{n\to\infty}\frac{3n^2+10^7}{5n^2-10^6}=$`,o:[R`$-10$`,R`$\tfrac35$`,R`$0$`,R`$\infty$`],a:1,why:'Equal degrees: ratio of leading coefficients. The huge constants are irrelevant. (Quiz 2 LA 2a.)'},
{q:R`If $a_n\to4$ and $b_n\to-2$, then $3a_n-4b_n\to$`,o:[R`$-22$`,R`$20$`,R`$4$`,R`$\infty$`],a:1,why:R`$3(4)-4(-2)=20$. (Quiz 2 MC 1.)`},
{q:R`True or false: if $a_n$ and $b_n$ converge and $b_n\neq0$ for all $n$, then $a_n/b_n$ converges.`,o:['True','False'],a:1,why:R`$b_n=\frac1n\neq0$ but $b_n\to0$: $\frac{1}{1/n}=n$ diverges.`},
{q:R`True or false: if $a_n\to0$ then $a_n^2\to0$.`,o:['True','False'],a:0,why:'Product rule: 0·0 = 0. (Quiz 2 T/F 5.)'}
]});
