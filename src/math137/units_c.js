/* ---------- UNIT 9: one-sided limits (2.3) ---------- */
UNITS.push({id:'u9',n:9,short:'One-sided limits',title:'One-sided limits, absolute values and piecewise functions',sec:'Notes 2.3',time:'40 min',p:'must',
k:['x → a⁺ means x > a','limit exists ⇔ both sides agree','|x − a| = ±(x − a)','piecewise: check each side','f(a) is irrelevant'],
lesson:R`
<p class="lede">Whenever an absolute value or a piecewise formula changes at $a$, the left and right sides of $a$ behave differently, and you must look at them separately. These show up as multiple choice, short answer and inside asymptote questions.</p>
<div class="def"><span class="lab">Definition 2.3.1 · one-sided limits</span>$\lim_{x\to a^+}f(x)=L$ if for all $\varepsilon\gt0$ there is $\delta\gt0$ such that $a\lt x\lt a+\delta\Rightarrow|f(x)-L|\lt\varepsilon$. (Right side: only $x$ <b>bigger</b> than $a$.)<br>$\lim_{x\to a^-}f(x)=L$: same with $a-\delta\lt x\lt a$.</div>
<div class="thm"><span class="lab">Theorem 2.3.4</span>$\lim_{x\to a}f(x)=L\iff\lim_{x\to a^+}f(x)=L$ <b>and</b> $\lim_{x\to a^-}f(x)=L$.</div>
<p>So both one-sided limits existing is <b>not</b> enough: they must also be equal (F25 T/F 15, Quiz 4 MC 1: FALSE). And one side diverging tells you nothing about the other side.</p>
<h2>Absolute values: replace the bars on each side</h2>
<p>Near $a$: if $x\gt a$ then $|x-a|=x-a$; if $x\lt a$ then $|x-a|=-(x-a)$.</p>
<div class="ex"><span class="lab">Example · Fall 2023 LA 5(a)</span><p>$\displaystyle\lim_{x\to1^-}\frac{|x-1|}{x^2-1}$. For $x\lt1$, $|x-1|=-(x-1)$, so the fraction is $\dfrac{-(x-1)}{(x-1)(x+1)}=\dfrac{-1}{x+1}\to-\dfrac12$.</p></div>
<div class="ex"><span class="lab">Example · Fall 2024 MC 7</span><p>$f(x)=\dfrac{x^2-25}{|x-5|}$: right side $x+5\to10$; left side $-(x+5)\to-10$. So $\lim_{x\to5^+}=10$, $\lim_{x\to5^-}=-10$, and $\lim_{x\to5}$ does not exist. The FALSE statement was "$\lim_{x\to5}f(x)=10$".</p></div>
<h2>Piecewise functions: when does the limit exist?</h2>
<div class="ex"><span class="lab">Example · Quiz 4 SA 2 (2026)</span><p>$f=\dfrac{x^2-a}{x-1}$ for $x\lt1$, $f=\dfrac{bx+3}{x+1}$ for $x\gt1$. Find all $(a,b)$ with $\lim_{x\to1}f$ existing.</p>
<p>Left side: the denominator $\to0$, so for a finite limit the numerator must also $\to0$: $1-a=0$, $a=1$. Then $\frac{x^2-1}{x-1}=x+1\to2$. Right side: $\frac{b+3}{2}$. Equal: $b=1$. Answer: $(a,b)=(1,1)$.</p></div>
<p>Useful principle (Theorem 2.2.5 #7): if the denominator $\to0$ and the limit exists, the numerator must $\to0$ too.</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Writing $|x-a|=x-a$ on the left side.</li>
<li>Thinking $f(a)$ defined means the limit exists, or vice versa (Quiz 4 MC 1d: FALSE).</li>
<li>"Both one-sided limits are 0, so $\lim f=f(0)=0$": the limit is 0, but $f(0)$ could be anything (Practice Quiz 4 T/F 4: FALSE).</li>
<li>One-sided limit with sign: $\lim_{x\to0^-}f(x^2-x)$. For $x\lt0$, $x^2-x\gt0$ and $\to0$, so this is the <b>right</b>-hand limit of $f$ at 0 (F23 T/F 14).</li></ul></div>`,
worked:[
{t:'Absolute value, both sides',q:R`Evaluate $\displaystyle\lim_{x\to-6^-}\left[\frac{2x+12}{|x+6|}-\frac{|x-6|}{2x-12}\right]$.`,steps:[
{s:R`Near $x=-6$ from the left: $x+6\lt0$ so $|x+6|=-(x+6)$, and $\frac{2x+12}{|x+6|}=\frac{2(x+6)}{-(x+6)}=-2$.`,w:'Handle each absolute value separately.'},
{s:R`Near $-6$, $x-6\approx-12\lt0$, so $|x-6|=-(x-6)$ and $\frac{|x-6|}{2x-12}=\frac{-(x-6)}{2(x-6)}=-\frac12$.`,w:'This one doesn’t change sign at −6; it’s negative on both sides.'},
{s:R`Limit $=-2-(-\frac12)=-\frac32$.`,w:'Practice Quiz 4 MC 1: answer (a).'}]}
],
checks:[
{q:R`If $\lim_{x\to a^+}f(x)$ and $\lim_{x\to a^-}f(x)$ both exist, then $\lim_{x\to a}f(x)$ exists.`,o:['True','False'],a:1,why:'They also have to be equal. Appeared on F25 and Quiz 4.'},
{q:R`$\displaystyle\lim_{x\to2^-}\frac{x-2}{\sqrt{x^2-4x+4}}=$`,o:[R`$1$`,R`$-1$`,R`$0$`,'DNE'],a:1,why:R`$\sqrt{(x-2)^2}=|x-2|=-(x-2)$ for $x\lt2$.`},
{q:R`If $\lim_{x\to a}f(x)=L$, then`,o:[R`$f(a)=L$`,R`$\lim_{x\to a^\pm}f(x)=L$`,R`$f$ is continuous at $a$`,R`$f(a)$ exists`],a:1,why:'Theorem 2.3.4. Nothing about f(a). (Quiz 4 MC 1.)'}
]});

/* ---------- UNIT 10: fundamental trig limit (2.4) ---------- */
UNITS.push({id:'u10',n:10,short:'Fundamental Trig Limit',title:'The Fundamental Trig Limit: sin(□)/□ → 1',sec:'Notes 2.4',time:'35 min',p:'must',
k:['sin(□)/□ → 1 when □ → 0','match the inside','multiply and divide','tan = sin/cos','combine with squeeze'],
lesson:R`
<div class="thm"><span class="lab">Theorem 2.4.1 · Fundamental Trigonometric Limit (FTL)</span>$$\lim_{x\to0}\frac{\sin x}{x}=1.$$</div>
<p class="lede">The trick: <b>whatever is inside the sine, put exactly the same thing in the denominator</b>. If $\square\to0$, then $\frac{\sin\square}{\square}\to1$. Then fix the constants you introduced.</p>
<div class="tmpl"><span class="lab">Steps</span><ol>
<li>For each $\sin(\square)$ with $\square\to0$, multiply and divide by $\square$.</li>
<li>Group into $\frac{\sin\square}{\square}$ blocks (each $\to1$) times a leftover.</li>
<li>Take the limit of the leftover with the usual rules. Use $\cos0=1$ for $\tan$.</li></ol></div>
<div class="ex"><span class="lab">Example · Fall 2024 LA 2(b)</span><p>$\displaystyle\frac{\sin2x}{5x}=\frac{\sin2x}{2x}\cdot\frac{2x}{5x}=\frac{\sin2x}{2x}\cdot\frac25\to1\cdot\frac25=\frac25.$</p></div>
<div class="ex"><span class="lab">Example · Fall 2023 LA 5(b)</span><p>$\displaystyle\lim_{x\to2}\frac{\sin(x^2-4)}{x-2}=\lim\frac{\sin(x^2-4)}{x^2-4}\cdot(x+2)=1\cdot4=4$, since $x^2-4\to0$.</p></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 3(c) (3 marks, class average 59%)</span><p>$\displaystyle\lim_{x\to0}\frac{x^5\sin(2/x)}{\sin(2x)}$. Here $\sin(\frac2x)$ does <b>not</b> have its inside going to 0, so it is not an FTL piece. It's a bounded wiggle: use the squeeze.</p>
<p>Write it as $\dfrac{2x}{\sin2x}\cdot\dfrac{x^4\sin(2/x)}{2}$. First factor $\to1$ (FTL, flipped). For the second: $-\frac{x^4}2\leq\frac{x^4\sin(2/x)}2\leq\frac{x^4}2$, both $\to0$, so it $\to0$ by squeeze. Product: $1\cdot0=0$.</p></div>
<p>More forms you'll meet: $\frac{\tan(ax)}{\tan(bx)}\to\frac ab$, $\frac{\sin(ax)}{\sin(bx)}\to\frac ab$, $\frac{x}{\sin x}\to1$, $\frac{\sin(f(x))}{f(x)}\to1$ <b>only if</b> $f(x)\to0$. And $\frac{\sin(x^2)}{x}=x\cdot\frac{\sin x^2}{x^2}\to0$, not 1.</p>
<p>Continuity question (F22 MC 7): $f=\frac{\sin(ax)}{bx}$ for $x\neq0$, $f(0)=c$. Continuous at 0 iff $c=\lim\frac{\sin ax}{bx}=\frac ab$.</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Using FTL on $\sin(\frac1x)$ as $x\to0$. The inside goes to ∞. That's a squeeze problem.</li>
<li>Using FTL as $x\to\infty$: $\frac{\sin x}{x}\to0$ there (squeeze), not 1.</li>
<li>Not matching exactly: $\frac{\sin(3x)}{x}$ is not 1, it's 3.</li>
<li>$\sin^2(2|x-1|)$: write it as $\left(\frac{\sin(2|x-1|)}{2|x-1|}\right)^2\cdot4(x-1)^2$.</li></ul></div>`,
worked:[
{t:'Mixed FTL pieces',q:R`Evaluate $\displaystyle\lim_{x\to1}\frac{\sin\big((x-1)^2\big)}{\sin^2\big(2|x-1|\big)}$.`,steps:[
{s:R`Inside the top sine: $(x-1)^2\to0$. Inside the bottom: $2|x-1|\to0$. Both are FTL pieces.`,w:'Check the insides go to 0 first.'},
{s:R`Rewrite: $\dfrac{\sin((x-1)^2)}{(x-1)^2}\cdot\left(\dfrac{2|x-1|}{\sin(2|x-1|)}\right)^2\cdot\dfrac{(x-1)^2}{4|x-1|^2}$.`,w:'Multiply and divide to create matching blocks.'},
{s:R`The last factor is $\frac14$ since $|x-1|^2=(x-1)^2$. Limit $=1\cdot1^2\cdot\frac14=\frac14$.`,w:'Quiz 4 SA 1 (2026).'}]},
{t:'FTL plus conjugate',q:R`Evaluate $\displaystyle\lim_{x\to0}\frac{\sin2x}{\sqrt{x+1}-1}$.`,steps:[
{s:R`Rationalize: multiply by $\frac{\sqrt{x+1}+1}{\sqrt{x+1}+1}$: denominator becomes $(x+1)-1=x$.`,w:'Get a plain x in the denominator.'},
{s:R`$=\dfrac{\sin 2x}{x}(\sqrt{x+1}+1)=\dfrac{\sin2x}{2x}\cdot2(\sqrt{x+1}+1)$.`,w:'Match the inside of the sine.'},
{s:R`$\to1\cdot2\cdot2=4$.`,w:'Practice Quiz 4 SA 1.'}]}
],
checks:[
{q:R`$\displaystyle\lim_{x\to0}\frac{\sin 3x}{x}=$`,o:[R`$1$`,R`$3$`,R`$\frac13$`,R`$0$`],a:1,why:R`$\frac{\sin3x}{3x}\cdot3$.`},
{q:R`$\displaystyle\lim_{x\to0}\frac{\sin(x^2)}{x}=$`,o:[R`$1$`,R`$0$`,R`$\infty$`,'DNE'],a:1,why:R`$x\cdot\frac{\sin x^2}{x^2}\to0\cdot1$.`},
{q:R`For which $c$ is $f(x)=\frac{\sin(ax)}{bx}$ ($x\neq0$), $f(0)=c$ continuous at 0?`,o:[R`$c=1$`,R`$c=\frac ab$`,R`$c=\frac1b$`,'None'],a:1,why:'Fall 2022 MC 7.'}
]});

/* ---------- UNIT 11: limits at infinity, HA, FLL (2.5, 2.6) ---------- */
UNITS.push({id:'u11',n:11,short:'Limits at ∞ & log limit',title:'Limits at infinity, horizontal asymptotes and the Fundamental Log Limit',sec:'Notes 2.5–2.6',time:'60 min',p:'must',
k:['check x → ∞ AND x → −∞','√(x²) = |x| = −x when x < 0','divide by the dominant term','ln x ≪ xᵖ ≪ eˣ','FLL: ln x / x → 0','a graph can cross its HA'],
lesson:R`
<div class="def"><span class="lab">Definition 2.5.1 · limit at ∞</span>$\lim_{x\to\infty}f(x)=L$ if for all $\varepsilon\gt0$ there exists $N$ such that $x\gt N\Rightarrow|f(x)-L|\lt\varepsilon$. (For $-\infty$: $x\lt N$.)</div>
<div class="def"><span class="lab">Definition 2.5.3 · horizontal asymptote</span>If $\lim_{x\to\infty}f(x)=L$ <b>or</b> $\lim_{x\to-\infty}f(x)=L$ (with $L$ real), then $y=L$ is a horizontal asymptote.</div>
<div class="def"><span class="lab">Definition 2.5.4 · diverging at ∞</span>$\lim_{x\to\infty}f(x)=\infty$ if for all $M\gt0$ there exists $N$ such that $x\gt N\Rightarrow f(x)\gt M$. (Similarly for $-\infty$ and for $x\to-\infty$.) If the limit is $\pm\infty$ there is <b>no</b> horizontal asymptote in that direction.</div>
<div class="thm"><span class="lab">Theorem 2.5.5 · Squeeze Theorem at ±∞</span>If $g(x)\leq f(x)\leq h(x)$ for all $x\geq N$ and $g,h\to L$ as $x\to\infty$, then $f\to L$. It also works with $L=\pm\infty$ (for $\infty$ you only need the lower bound $g\to\infty$). Example: $\frac{\cos(3x+2)+2}{x^3+1}$ is between $\frac{1}{x^3+1}$ and $\frac{3}{x^3+1}$ for $x\gt0$, so $\to0$.</div>
<p class="lede">The most common way marks were lost on F25's asymptote question (class average 33%): checking only $x\to\infty$. <b>Always do both directions</b>, and treat them as two separate computations.</p>
<p>A function can have <b>two</b> different horizontal asymptotes (one each way), never more. The graph <b>can</b> cross a horizontal asymptote ($\frac{\sin x}{x}$ crosses $y=0$ infinitely often).</p>
<h2>Technique · divide by the dominant term</h2>
<p>Same as sequences: factor out the fastest-growing term in the denominator. Rational functions (Theorem 2.5.7): equal degree → ratio of leading coefficients; top degree smaller → 0; top bigger → $\pm\infty$ (sign depends on the coefficients and, as $x\to-\infty$, on the parity of the degree gap).</p>
<h2>The $\sqrt{x^2}$ trap</h2>
<p>$\sqrt{x^2}=|x|$, which is $-x$ when $x\lt0$. So factoring $x$ out of a square root as $x\to-\infty$ introduces a minus sign.</p>
<div class="ex"><span class="lab">Example · Quiz 4 LA 2 (2026)</span>
<p>$f(x)=\dfrac{\sqrt{x^2+1}}{x+3}=\dfrac{|x|\sqrt{1+\frac1{x^2}}}{x(1+\frac3x)}$.</p>
<p>$x\to\infty$: $|x|=x$, limit $\frac{\sqrt{1}}{1}=1$. $\ x\to-\infty$: $|x|=-x$, limit $-1$. Horizontal asymptotes: $y=1$ and $y=-1$.</p></div>
<h2>Exponentials: what dominates depends on direction</h2>
<p>As $x\to\infty$: $e^x\to\infty$, $e^{-x}\to0$. As $x\to-\infty$: $e^x\to0$, $e^{-x}\to\infty$. Divide by whichever exponential is biggest <i>in that direction</i>.</p>
<div class="ex"><span class="lab">Example · Fall 2024 LA 1</span><p>$f=\dfrac{2e^x+e^{-x}}{e^x-e^{-x}}$. As $x\to\infty$, divide by $e^x$: $\dfrac{2+e^{-2x}}{1-e^{-2x}}\to2$. As $x\to-\infty$, divide by $e^{-x}$: $\dfrac{2e^{2x}+1}{e^{2x}-1}\to\dfrac{1}{-1}=-1$. HAs: $y=2$ and $y=-1$.</p></div>
<h2>The Fundamental Log Limit and the growth ladder</h2>
<div class="thm"><span class="lab">Theorem 2.6.1 · Fundamental Logarithmic Limit (FLL)</span>$$\lim_{x\to\infty}\frac{\ln x}{x}=0.$$ More generally, for every $p\gt0$: $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x^p}=0$ and $\displaystyle\lim_{x\to\infty}\frac{e^x}{x^p}=\infty$. This also works for $\log_b$ and $(\ln x)^k$.</div>
<div class="tmpl"><span class="lab">Growth ladder (eventually, for large $x$)</span>$\ln x\ \lt\ x^p\ \lt\ e^x$ for any $p\gt0$ (Quiz 4 MC 3: answer "$\ln x\lt x^p\lt e^x$"). Even $(\ln x)^{100}\lt x^{0.01}$ eventually.</div>
<div class="ex"><span class="lab">Example · Fall 2024 LA 2(c)</span><p>$\dfrac{\ln(x^2+x-2)-\ln(x-1)}{x+2}=\dfrac{\ln\frac{(x+2)(x-1)}{x-1}}{x+2}=\dfrac{\ln(x+2)}{x+2}\to0$ by the FLL (substitute $t=x+2\to\infty$).</p></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 3(b)</span><p>$\dfrac{1+x+x^2}{1+e^x+e^{x^2}}$: the bottom contains $e^{x^2}$, which beats every polynomial. Divide top and bottom by $e^{x^2}$: top $\to0$, bottom $\to1$. Limit $0$.</p></div>
<p>Related: $\lim_{x\to0^+}x^2\ln x=0$ (the power wins against the log near 0 too).</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Only checking $x\to\infty$ (F25 grader comment: "Need to consider $\pm\infty$").</li>
<li>$\sqrt{x^2}=x$ when $x\lt0$.</li>
<li>"A function can never intersect its HA": FALSE (F25 MC 8, Quiz 4 T/F 4).</li>
<li>$e^x$ has HA $y=0$ (as $x\to-\infty$). "$e^x$ has no horizontal asymptote" is FALSE.</li>
<li>Saying "$\infty$" is a horizontal asymptote. If the limit is infinite in that direction, there's <b>no</b> HA that way: say so.</li></ul></div>`,
worked:[
{t:'Both directions with exponentials',q:R`Find all horizontal asymptotes of $f(x)=\dfrac{e^{2x}+1}{e^x+1}$.`,steps:[
{s:R`$x\to\infty$: divide by $e^x$: $\dfrac{e^x+e^{-x}}{1+e^{-x}}\to\dfrac{\infty+0}{1}=\infty$. No HA as $x\to\infty$.`,w:'Say explicitly that there is none in this direction.'},
{s:R`$x\to-\infty$: $e^{2x}\to0$, $e^x\to0$, so $f\to\frac{0+1}{0+1}=1$.`,w:'Nothing blows up going left; just plug in the limits.'},
{s:R`Only HA: $y=1$ (as $x\to-\infty$).`,w:'Practice Quiz 4 LA 1 / notes 2.5 problem 6.'}]},
{t:'FLL with roots and squares',q:R`Evaluate $\displaystyle\lim_{x\to\infty}\frac{\sqrt[3]{x}-\ln x}{(\ln x)^2}$.`,steps:[
{s:R`Split: $\dfrac{x^{1/3}}{(\ln x)^2}-\dfrac{1}{\ln x}$.`,w:'Separate the competing pieces.'},
{s:R`By the FLL (generalized), $\dfrac{(\ln x)^2}{x^{1/3}}\to0^+$, so its reciprocal $\dfrac{x^{1/3}}{(\ln x)^2}\to\infty$.`,w:'Powers beat logs.'},
{s:R`$\dfrac1{\ln x}\to0$. So the limit is $\infty-0=\infty$.`,w:'Practice Quiz 4 LA 2.'}]}
],
checks:[
{q:R`For $p\gt0$ and large $x$, which order holds?`,o:[R`$e^x\lt x^p\lt\ln x$`,R`$\ln x\lt e^x\lt x^p$`,R`$x^p\lt\ln x\lt e^x$`,R`$\ln x\lt x^p\lt e^x$`],a:3,why:'Quiz 4 MC 3.'},
{q:R`How many horizontal asymptotes can a function have at most?`,o:['1','2','3','infinitely many'],a:1,why:R`At most one for $x\to\infty$ and one for $x\to-\infty$.`},
{q:R`$\displaystyle\lim_{x\to-\infty}\frac{\sqrt{x^2+1}}{x+3}=$`,o:[R`$1$`,R`$-1$`,R`$0$`,R`$-\infty$`],a:1,why:R`$\sqrt{x^2}=|x|=-x$ for $x\lt0$.`}
]});

/* ---------- UNIT 12: infinite limits and VAs (2.7) ---------- */
UNITS.push({id:'u12',n:12,short:'Infinite limits & VAs',title:'Infinite limits, vertical asymptotes, and the "→ ∞" proofs',sec:'Notes 2.7',time:'65 min',p:'must',
k:['nonzero/0 ⇒ ±∞','sign analysis on each side','one side is enough for a VA','holes are not VAs','ln → −∞ at the domain edge','for all M > 0 there exists δ'],
lesson:R`
<p class="lede">This unit contains the two lowest-scoring questions on the Fall 2025 midterm: the asymptote question (33%) and the formal proof that $fg\to\infty$ (26%). Get comfortable with this unit and you pick up marks most of the class loses.</p>
<div class="def"><span class="lab">Definition 2.7.1 · infinite limits and VA</span>$\lim_{x\to a^+}f(x)=\infty$ if for all $M\gt0$ there exists $\delta\gt0$ such that $a\lt x\lt a+\delta\Rightarrow f(x)\gt M$. (Left side: $a-\delta\lt x\lt a$.) $\lim_{x\to a}f(x)=\infty$ means both sides are $\infty$: for all $M\gt0$ there is $\delta\gt0$ with $0\lt|x-a|\lt\delta\Rightarrow f(x)\gt M$.<br>If <b>either</b> one-sided limit at $a$ is $\pm\infty$, the line $x=a$ is a <b>vertical asymptote</b>.</div>
<h2>Finding vertical asymptotes: the checklist</h2>
<div class="tmpl"><span class="lab">Finding vertical asymptotes</span><ol>
<li>Write the domain.</li>
<li><b>Candidates:</b> zeros of denominators; edges of the domain where a $\ln$ input $\to0^+$; zeros of $\cos$ under a $\tan$.</li>
<li>For each candidate, compute the one-sided limit(s) <b>from inside the domain</b>. If a factor cancels and the limit is finite, it's a hole, <b>not</b> a VA.</li>
<li>Get the sign of $\pm\infty$ by checking the sign of each factor just to that side.</li></ol></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 5 (4 marks, class average 33%)</span><p>$f(x)=\dfrac{\ln(x^2-1)}{x}$. Domain: $x^2-1\gt0$, i.e. $|x|\gt1$. ($x=0$ isn't in the domain or near it, so no VA there.)</p>
<p><b>VA:</b> as $x\to1^+$, $x^2-1\to0^+$, $\ln(x^2-1)\to-\infty$, denominator $\to1$: $f\to-\infty$. So $x=1$ is a VA. As $x\to-1^-$, $\ln(x^2-1)\to-\infty$ and denominator $\to-1$: $f\to+\infty$. So $x=-1$ is a VA.</p>
<p><b>HA:</b> as $x\to\infty$, $\ln(x^2-1)=\ln(x^2)+\ln(1-\frac1{x^2})=2\ln x+\ln(1-\frac{1}{x^2})$, so $f=\frac{2\ln x}{x}+\frac{\ln(1-1/x^2)}x\to0+0$ by the FLL. As $x\to-\infty$: $f(-x)=-f(x)$ (it's odd), so $f\to0$ as well. HA: $y=0$.</p></div>
<div class="ex"><span class="lab">Example · Fall 2025 LA 3(a)</span><p>$\displaystyle\lim_{x\to2^+}\frac{x^2-2x-8}{x^2-5x+6}$. Numerator $\to-8$. Denominator $=(x-2)(x-3)$: for $x$ just above 2, $(x-2)\gt0$ small and $(x-3)\approx-1$, so denominator $\to0^-$. $\frac{-8}{0^-}\to+\infty$.</p></div>
<h2>Arithmetic with infinities (what you may and may not do)</h2>
<ul>
<li>$\infty+k=\infty$, $\ \infty+\infty=\infty$, $\ -\infty+(-\infty)=-\infty$ (F25 T/F 13, F24 T/F 13: TRUE).</li>
<li>$\infty\cdot k=\infty$ if $k\gt0$; $-\infty$ if $k\lt0$. $\ \frac{k}{\pm\infty}=0$.</li>
<li>$\frac{k}{0^+}=\pm\infty$ by the sign of $k$ (if $k\neq0$).</li>
<li><b>Indeterminate:</b> $\infty-\infty$, $0\cdot\infty$, $\frac00$, $\frac\infty\infty$. Rewrite first.</li>
<li>Two functions with VAs at 0 can add to something with no VA ($\frac1x+(-\frac1x)=0$).</li></ul>
<h2>Formal proofs with infinite limits (the 26% question)</h2>
<p>The definition swaps the "ε target" for an "$M$ target": you must make $f(x)$ <b>bigger than any $M$</b>. When combining two limits, apply each definition with a cleverly chosen target, then take $\delta=\min$.</p>
<div class="tmpl"><span class="lab">Template · $f\to\infty$, $g\to k\gt0$ ⇒ $fg\to\infty$ (Fall 2025 LA 7)</span>
<p><b>Scratch idea:</b> near $a$, $g$ is at least $\frac k2$ (it's close to $k$). So $fg\geq f\cdot\frac k2$. To get $fg\gt M$ it's enough that $f\gt\frac{2M}k$.</p><ol>
<li>Let $M\gt0$.</li>
<li>Since $g\to k$, using $\varepsilon=\frac k2$: there is $\delta_1\gt0$ with $0\lt|x-a|\lt\delta_1\Rightarrow|g(x)-k|\lt\frac k2$, so $g(x)\gt\frac k2\gt0$.</li>
<li>Since $f\to\infty$, using the target $\frac{2M}{k}\gt0$: there is $\delta_2\gt0$ with $0\lt|x-a|\lt\delta_2\Rightarrow f(x)\gt\frac{2M}k$.</li>
<li>Let $\delta=\min\{\delta_1,\delta_2\}$ and $0\lt|x-a|\lt\delta$. Both hold, both factors are positive, so $f(x)g(x)\gt\frac{2M}k\cdot\frac k2=M$.</li>
<li>Hence $\lim_{x\to a}f(x)g(x)=\infty$. □</li></ol></div>
<p>F25 graders flagged "incorrect statement for $f(x)$": writing $|f(x)-\infty|\lt\varepsilon$ is meaningless. The ∞ definition is "$f(x)\gt M$".</p>
<div class="tmpl"><span class="lab">Template · sum version: $f\to\infty$, $g\to k$ ⇒ $f+g\to\infty$</span><p>Let $M\gt0$. From $g\to k$ with $\varepsilon=1$: $g\gt k-1$ near $a$ ($\delta_1$). From $f\to\infty$ with target $M-k+1$ (use $\max\{1,M-k+1\}$ so the target is positive): $f\gt M-k+1$ near $a$ ($\delta_2$). With $\delta=\min$: $f+g\gt(M-k+1)+(k-1)=M$.</p></div>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Calling a hole a VA ($\frac{x^2+x-2}{x-1}$ at $x=1$ is a hole: F25 MC 5c).</li>
<li>A VA needs only <b>one</b> side to blow up (notes 2.7 problem 7b).</li>
<li>A piecewise function with $\frac1x$ on the left of 0 <b>does</b> have a VA at 0 even if it's $0$ on the right (F25 MC 8b).</li>
<li>A function with a VA at $x=1$ can still have $f(1)$ defined.</li>
<li>Writing $|f(x)-\infty|$ in a proof.</li></ul></div>`,
worked:[
{t:'Formal ∞ limit from the definition',proof:true,q:R`Using the definition, prove $\displaystyle\lim_{x\to1^+}\frac{1}{(x-1)^2}=\infty$.`,steps:[
{s:R`<i>Scratch.</i> Want $\dfrac1{(x-1)^2}\gt M\iff(x-1)^2\lt\dfrac1M\iff|x-1|\lt\dfrac1{\sqrt M}$.`,w:'Solve f(x) > M for the distance to a.',scratch:true},
{s:R`Let $M\gt0$. Let $\delta=\dfrac{1}{\sqrt M}\gt0$.`,w:'M is the target, δ is your answer.'},
{s:R`Suppose $1\lt x\lt1+\delta$. Then $0\lt x-1\lt\dfrac1{\sqrt M}$, so $(x-1)^2\lt\dfrac1M$.`,w:'Right-hand version: only x bigger than 1.'},
{s:R`Therefore $\dfrac1{(x-1)^2}\gt M$. By definition, $\lim_{x\to1^+}\dfrac1{(x-1)^2}=\infty$. □`,w:'Notes 2.7 problem 1.'}]},
{t:'VA hunt with a log',q:R`State all horizontal and vertical asymptotes of $f(x)=\dfrac{\ln x}{x^2-4}$.`,steps:[
{s:R`Domain: $x\gt0$, $x\neq2$. Candidates: $x=2$ (denominator zero) and $x=0^+$ (edge of the log's domain).`,w:'List candidates from the domain.'},
{s:R`$x\to2$: numerator $\to\ln2\neq0$, denominator $\to0$: blows up, so $x=2$ is a VA.`,w:'nonzero/0.'},
{s:R`$x\to0^+$: $\ln x\to-\infty$, denominator $\to-4$: $f\to+\infty$. So $x=0$ is a VA.`,w:'Easy to miss. The log blows up at the edge of its domain.'},
{s:R`$x\to\infty$: $\frac{\ln x}{x^2-4}\to0$ (FLL). $x\to-\infty$: not in the domain. HA: $y=0$. VAs: $x=0$, $x=2$.`,w:'Fall 2022 SA 6.'}]}
],
checks:[
{q:R`Which has a vertical asymptote?`,o:[R`$\ln(2+\cos x)$`,R`$\dfrac{e^x+1}{e^{-x}-1}$`,R`$\dfrac{x^2+x-2}{x-1}$`,'None of the above'],a:1,why:R`(b): denominator 0 at $x=0$, numerator 2. (a) is bounded; (c) is a hole. (Fall 2025 MC 5.)`},
{q:R`If $\lim_{x\to a}f=\infty$ and $\lim_{x\to a}g=k\in\mathbb{R}$, then $\lim(f+g)=$`,o:[R`$\infty$`,R`$k$`,'DNE, no conclusion',R`$\infty+k$, undefined`],a:0,why:'Fall 2025 T/F 13: TRUE.'},
{q:R`The definition of $\lim_{x\to a}f(x)=\infty$ starts with`,o:[R`For all $\varepsilon\gt0$`,R`For all $M\gt0$`,R`There exists $M\gt0$`,R`For all $\delta\gt0$`],a:1,why:'The target is a height M, not a tolerance ε.'}
]});

/* ---------- UNIT 13: continuity (2.8) ---------- */
UNITS.push({id:'u13',n:13,short:'Continuity',title:'Continuity: three definitions, piecewise functions, and moving limits inside',sec:'Notes 2.8 (the cutoff)',time:'55 min',p:'must',
k:['defined, limit exists, equal','ε–δ with |x − a| < δ','sequential definition','sums, products, quotients, compositions','lim g(f(x)) = g(lim f(x))','left = right = value'],
lesson:R`
<p class="lede">Section 2.8 is the last section on this midterm. Expect a "find the constant that makes it continuous" short answer (F25 SA 4, F24 SA 6, F23 LA 6) and a multiple choice testing the equivalent definitions.</p>
<div class="def"><span class="lab">Definition 2.8.1 · continuous at $a$</span>$f$ is continuous at $x=a$ if: (1) $f(a)$ is defined, (2) $\lim_{x\to a}f(x)$ exists, and (3) $\lim_{x\to a}f(x)=f(a)$.</div>
<div class="def"><span class="lab">Definition 2.8.2 · ε–δ version</span>For all $\varepsilon\gt0$ there exists $\delta\gt0$ such that $|x-a|\lt\delta\Rightarrow|f(x)-f(a)|\lt\varepsilon$. (No "$0\lt$" needed, since at $x=a$ the difference is 0.)</div>
<div class="def"><span class="lab">Definition 2.8.3 · sequential version</span>Whenever $x_n\to a$, we have $f(x_n)\to f(a)$.</div>
<p>Equivalent rewrites: $\lim_{h\to0}f(a+h)=f(a)$; restricting to $\varepsilon\in(0,1)$ changes nothing (small ε are the hard ones). The tempting wrong version: "$|f(x-a)|\lt\varepsilon$" (F25 MC 7c).</p>
<h2>What's continuous where</h2>
<ul>
<li>Polynomials, $\sin$, $\cos$, $e^x$: everywhere (Theorems 2.8.7–2.8.9). $\ln$, $\sqrt{\ }$, $|x|$, rational functions, $\tan$: everywhere on their domains. Inverses of continuous functions are continuous (2.8.10).</li>
<li>Sums, differences, products of continuous functions are continuous; quotients too where the denominator $\neq0$ (Theorem 2.8.12).</li>
<li><b>Composition</b> (Theorem 2.8.14): if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\circ f$ is continuous at $a$.</li></ul>
<div class="why"><span class="lab">Moving a limit inside a continuous function</span>If $\lim_{x\to a}f(x)=L$ and $g$ is continuous at $L$, then $\lim_{x\to a}g(f(x))=g(L)$. Example: $\lim_{x\to\infty}\big(\ln(3x+1)-\ln(x+1)\big)=\lim\ln\frac{3x+1}{x+1}=\ln\big(\lim\frac{3x+1}{x+1}\big)=\ln3$.</div>
<h2>Continuity on intervals</h2>
<div class="def"><span class="lab">Definitions 2.8.18, 2.8.20</span>Continuous on $(a,b)$: continuous at every point inside. Continuous on $[a,b]$: continuous on $(a,b)$, plus $\lim_{x\to a^+}f=f(a)$ and $\lim_{x\to b^-}f=f(b)$ (one-sided at the ends).</div>
<p>So "continuous on $(0,2)$" tells you $\lim_{x\to1}f$ exists (it equals $f(1)$), but says nothing about $f$ at $0$ or $2$ (F24 MC 8: answer c).</p>
<h2>Find the constant (piecewise)</h2>
<div class="tmpl"><span class="lab">Steps</span><ol>
<li>Each piece is continuous on its own interval (polynomials, etc.); say so.</li>
<li>At the joining point $a$: compute the left limit, the right limit, and $f(a)$.</li>
<li>Set them all equal and solve. <b>Don't divide by an unknown</b>: factor instead.</li></ol></div>
<div class="ex"><span class="lab">Example · Fall 2025 SA 4</span><p>$f=\dfrac{k^2+x^2}{1+x}$ for $x\leq0$, $f=k+x$ for $x\gt0$. Left limit and $f(0)$: $k^2$. Right limit: $k$. Need $k^2=k$, i.e. $k(k-1)=0$, so $\mathbf{k=0}$ <b>or</b> $\mathbf{k=1}$. The grader comment on this one: "$k=0$ as well". Dividing by $k$ loses a solution.</p></div>
<div class="ex"><span class="lab">Example · Fall 2023 LA 6(a)</span><p>$f=x^2+1$ for $x\geq a$, $x+3$ for $x\lt a$. Continuous on $\mathbb{R}$ iff $a^2+1=a+3$, i.e. $a^2-a-2=0$, so $a=2$ or $a=-1$.</p></div>
<h2>Listing discontinuities</h2>
<p>Go through each "suspicious" point: where a formula switches, where a denominator is 0, where $f$ is separately defined. F22 SA 7: $f=\frac{(x-3)(x-2)}{(x-1)(x-2)}|x-1|$ for $x\neq1,2$, $f(2)=-1$, $f(1)=0$. At $x=2$: limit $=\frac{(-1)}{1}\cdot1=-1=f(2)$, continuous. At $x=1$: $\frac{x-3}{x-1}|x-1|$ is $x-3\to-2$ from the right and $-(x-3)\to2$ from the left, so no limit: discontinuous. Answer: only $x=1$.</p>
<div class="trap"><span class="lab">Exam traps</span><ul>
<li>Dividing by $k$ when solving $k^2=k$.</li>
<li>Equal one-sided limits do not make $f$ continuous (also need $f(a)$ to match) (notes 2.8 problem 8b: FALSE).</li>
<li>$g\leq f\leq h$ with $g,h$ continuous does not make $f$ continuous (F24 T/F 12: FALSE).</li>
<li>$f,g$ continuous on $[0,1]$ doesn't make $g(f(x))$ continuous on $[0,1]$: $f$ might send points outside $[0,1]$ where $g$ isn't continuous (F23 T/F 15: FALSE).</li>
<li>"Bounded on $[a,b]$" or "has a max and min" does not imply continuous (F22 T/F 11: FALSE).</li></ul></div>`,
worked:[
{t:'Two constants',q:R`Find all $c$ such that $f(x)=\begin{cases}x^2+cx & x\leq3\\ c^2x+3c & x\gt3\end{cases}$ is continuous.`,steps:[
{s:R`Each piece is a polynomial in $x$, so $f$ is continuous everywhere except possibly at $x=3$.`,w:'Say this; it’s part of the justification.'},
{s:R`Left limit and $f(3)$: $9+3c$. Right limit: $3c^2+3c$.`,w:'Plug x = 3 into each piece.'},
{s:R`Set equal: $9+3c=3c^2+3c\iff c^2=3\iff c=\pm\sqrt3$.`,w:'Fall 2024 SA 6. Both signs.'}]},
{t:'Pick a pair (a, b)',q:R`State one pair $a,b$ so $f$ is continuous at $\pi$: $f=\sin(ax)$ for $x\lt\pi$, $f(\pi)=1$, $f=\cos(bx)$ for $x\gt\pi$.`,steps:[
{s:R`Need $\sin(a\pi)=1$ and $\cos(b\pi)=1$.`,w:'Left limit, right limit and value all equal 1.'},
{s:R`$\sin(a\pi)=1$: $a=\frac12$ works. $\cos(b\pi)=1$: $b=2$ (any even integer).`,w:'Any valid pair gets full marks.'},
{s:R`Answer: $a=\frac12$, $b=2$.`,w:'Fall 2022 SA 5.'}]}
],
checks:[
{q:R`Given $f(a)$ exists, which is NOT equivalent to $f$ continuous at $a$?`,o:[R`$\lim_{h\to0}f(a+h)=f(a)$`,R`For all $\varepsilon\in(0,1)$ there is $\delta\in(0,1)$ with $|x-a|\lt\delta\Rightarrow|f(x)-f(a)|\lt\varepsilon$`,R`For all $\varepsilon\gt0$ there is $\delta\gt0$ with $|x-a|\lt\delta\Rightarrow|f(x-a)|\lt\varepsilon$`,R`$x_n\to a\Rightarrow f(x_n)\to f(a)$`],a:2,why:'Fall 2025 MC 7.'},
{q:R`$f$ is continuous on $(0,2)$. Which must be true?`,o:[R`$f$ continuous on $[0,2]$`,R`$f$ defined on $[0,2]$`,R`$\lim_{x\to1}f(x)$ exists`,R`$f(c)=0$ for some $c\in(0,2)$`],a:2,why:'Fall 2024 MC 8.'},
{q:R`If $f$ is continuous at $0$, then $\lim_{n\to\infty}f(e^{-n})=f(0)$.`,o:['True','False'],a:0,why:R`$e^{-n}\to0$; sequential definition of continuity.`}
]});

/* ---------- UNIT 14 (bonus): past the cutoff ---------- */
UNITS.push({id:'u14',n:14,short:'Past the cutoff (bonus)',title:'Past the cutoff: discontinuity types and the IVT (read only if you have time)',sec:'Notes 2.9–2.10 · not on this midterm',time:'15 min',p:'out',bonus:true,
k:['removable','jump','infinite','oscillatory','IVT needs continuity','bisection'],
lesson:R`
<div class="why"><span class="lab">Why this unit is marked "bonus"</span>The Oct 19 announcement says the midterm covers <b>up to and including continuity, section 2.8</b>. Kotecha's L15 notes mark "MT CUTOFF" right after continuity, and Lee's L16 notes say "End of Midterm Coverage" right after 2.8.4 (continuity on an interval). But every past midterm (F22–F25) had IVT or bisection questions, because the cutoff used to be later. When you practise old papers, <b>skip</b> questions that need the IVT. This page exists so you aren't confused by them, and because you'll need it for the final.</div>
<h2>Types of discontinuities (2.9)</h2>
<ul>
<li><b>Removable:</b> $\lim_{x\to a}f$ exists but $\neq f(a)$ (or $f(a)$ undefined). Fixable by redefining one point.</li>
<li><b>Jump:</b> both one-sided limits exist (finite) but differ.</li>
<li><b>Infinite:</b> at least one one-sided limit is $\pm\infty$.</li>
<li><b>Oscillatory:</b> bounded but oscillating infinitely often, like $\sin\frac1x$ at 0.</li></ul>
<h2>Intermediate Value Theorem (2.10)</h2>
<div class="thm"><span class="lab">IVT</span>If $f$ is continuous on $[a,b]$ and $k$ is strictly between $f(a)$ and $f(b)$, then there is $c\in(a,b)$ with $f(c)=k$.</div>
<p>Root-finding version: continuous and $f(a)$, $f(b)$ have opposite signs ⇒ a root in $(a,b)$. Typical proof: build $g(x)=$ (difference of the two sides), <b>state $g$ is continuous</b> (F25 grader took marks for missing this), show a sign change, apply IVT. Bisection: check the midpoint's sign and keep the half with the sign change; each step halves the interval.</p>`,
worked:[],checks:[]});
