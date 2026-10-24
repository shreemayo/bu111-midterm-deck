/* ===== More flashcards: everything on the memorize sheet and in the definitions/theorems list that didn't have a card ===== */
/* Chapter 0 */
C('u1',R`Definition: function, domain, range`,R`A function assigns each input <b>exactly one</b> output. Domain: inputs where it's defined. Range: the outputs it actually hits.`);
C('u1',R`Domain "dangers" to check`,R`Denominator $\neq0$; even root: inside $\geq0$; $\ln$: inside $\gt0$ (strict); $\tan$: $\cos\neq0$.`);
C('u1',R`When does $f^{-1}$ exist?`,R`Exactly when $f$ is one-to-one (passes the horizontal line test). Otherwise restrict the domain.`);
C('u1',R`Shortcut for $f^{-1}(c)$`,R`Solve $f(a)=c$ for $a$. You don't need the whole inverse formula.`);
C('u1',R`Log rules`,R`$\ln(xy)=\ln x+\ln y$, $\ln\frac xy=\ln x-\ln y$, $\ln(x^a)=a\ln x$, $\ln(e^x)=x$, $e^{\ln x}=x$ ($x\gt0$), $a^x=e^{x\ln a}$.`);
C('u1',R`Domain and range of $e^x$ and $\ln x$`,R`$e^x$: domain $\mathbb{R}$, range $(0,\infty)$. $\ln x$: domain $(0,\infty)$, range $\mathbb{R}$; $\ln x\lt0$ on $(0,1)$, $\ln x\to-\infty$ as $x\to0^+$.`);
C('u1',R`Domain of $x^p$`,R`Whole numbers: all $x$. Negative powers: $x\neq0$. Even roots ($x^{1/2}$, $x^{1/4}$): $x\geq0$. Odd roots ($x^{1/3}$): all $x$.`);
C('u1',R`Trig facts you need cold`,R`$\sin^2\theta+\cos^2\theta=1$; $-1\leq\sin,\cos\leq1$; $\sin(-\theta)=-\sin\theta$ (odd); $\cos(-\theta)=\cos\theta$ (even); period $2\pi$; $\tan=\frac{\sin}{\cos}$.`);
C('u1',R`$\sin(k\pi)$, $\cos(k\pi)$, $\sin(\frac\pi2+2k\pi)$`,R`$0$, $(-1)^k$, $1$ (for integers $k$).`);
C('u1',R`Double angle and sum identities`,R`$\sin2\theta=2\sin\theta\cos\theta$; $\cos2\theta=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta$; $\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$; $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$. (Harder identities are given on the exam if needed.)`);
/* 1.1 */
C('u2',R`Definition: $|x|$`,R`$|x|=x$ if $x\geq0$, and $-x$ if $x\lt0$. Also $|ab|=|a||b|$ and $|-x|=|x|$.`);
C('u2',R`Multiplying an inequality by $c$`,R`$c\gt0$: keep the direction. $c\lt0$: <b>flip</b> it. Unknown sign: split into cases.`);
C('u2',R`$0\lt a\lt b$ ⇒ ?`,R`$\frac1a\gt\frac1b$. (Needs both positive: $-1\lt1$ but $\frac1{-1}\lt\frac11$.)`);
C('u2',R`How to make a fraction bigger`,R`Bigger numerator, or smaller (still positive) denominator. E.g. $\frac{8}{9n+12}\lt\frac8{9n}$.`);
C('u2',R`Solving with several $|\cdot|$`,R`Split at each zero, drop the bars on each piece, solve, <b>intersect with that piece</b>, then union.`);
/* 1.2 */
C('u3',R`Definition: $\lim a_n=-\infty$`,R`For all $M\lt0$ there exists $N$ such that if $n\gt N$ then $a_n\lt M$.`);
C('u3',R`Definition: subsequence`,R`Pick indices $n_1\lt n_2\lt\cdots$; then $\{a_{n_k}\}$ is a subsequence (e.g. the even terms).`);
C('u3',R`Definition: tail`,R`$\{a_k,a_{k+1},\dots\}$: the sequence with the first $k-1$ terms removed.`);
C('u3',R`Equivalent forms of $a_n\to L$ (1.2.16)`,R`For every $\varepsilon\gt0$: $(L-\varepsilon,L+\varepsilon)$ contains a tail · only finitely many terms are outside it. Every open interval containing $L$ contains a tail / misses only finitely many terms.`);
C('u3',R`Wrong versions of the equivalent forms`,R`"Contains <b>every</b> tail" (false), "infinitely many terms inside" (too weak: $(-1)^n$), "infinitely many outside" (false).`);
C('u3',R`Uniqueness of limits`,R`A sequence has at most one limit.`);
C('u3',R`Changing finitely many terms`,R`Never changes whether a sequence converges or what its limit is.`);
C('u3',R`Convergent ⇒ ?`,R`Bounded. (Converse false: $(-1)^n$.)`);
C('u3',R`$a_n\leq b_n$, both converge ⇒ ?`,R`$\lim a_n\leq\lim b_n$. Strict $\lt$ becomes $\leq$ in the limit.`);
C('u3',R`Proving $a_n$ diverges from the definition`,R`Assume $a_n\to L$, pick a specific ε (like 1), use two kinds of terms past $N$ and the triangle inequality to get a contradiction.`);
/* 1.3 */
C('u4',R`Arithmetic rules (1.3.1)`,R`If $a_n\to a$, $b_n\to b$: $ca_n\to ca$, $a_n\pm b_n\to a\pm b$, $a_nb_n\to ab$, $\frac{a_n}{b_n}\to\frac ab$ if $b\neq0$, $a_n^\alpha\to a^\alpha$ if $a_n\geq0$, $\alpha\gt0$. <b>Both limits must exist.</b>`);
C('u4',R`Theorem 1.3.4`,R`If $b_n\to\pm\infty$ and $a_n\to k\in\mathbb{R}$, then $\frac{a_n}{b_n}\to0$.`);
C('u4',R`Limits of rational expressions at ∞`,R`Don't memorize a rule: divide top and bottom by the fastest-growing term. (Instructors' advice on Ed.)`);
C('u4',R`$a^{1/n}$ as $n\to\infty$ ($a\gt0$)`,R`$\to1$. Used in squeezes like $3\leq(2^n+3^n)^{1/n}\leq2^{1/n}\cdot3$.`);
/* 1.4 */
C('u5',R`Squeeze Theorem (functions)`,R`If $g(x)\leq f(x)\leq h(x)$ near $a$ (except possibly at $a$) and $g,h\to L$, then $f\to L$.`);
C('u5',R`$|b_n|\leq c_n$ and $c_n\to0$ ⇒ ?`,R`$b_n\to0$ (squeeze $-c_n\leq b_n\leq c_n$). If $c_n\to1$ instead, you can't conclude that $b_n$ converges.`);
/* 1.5 */
C('u6',R`Definitions: upper bound, bounded`,R`$\alpha$ is an upper bound of $S$ if $x\leq\alpha$ for all $x\in S$. Bounded = bounded above <b>and</b> below.`);
C('u6',R`Greatest lower bound`,R`A lower bound that is $\geq$ every other lower bound. (Doesn't have to be in the set: glb of $(0,1)$ is $0$.)`);
C('u6',R`Monotonic`,R`Increasing ($a_n\leq a_{n+1}$ for all $n$) or decreasing. A constant sequence counts as both.`);
C('u6',R`MCT, the full version`,R`Increasing + bounded above ⇒ converges to the lub. Increasing + not bounded above ⇒ $\to\infty$. Decreasing + bounded below ⇒ converges to the glb. Decreasing + not bounded below ⇒ $\to-\infty$.`);
C('u6',R`When can you solve $L=f(L)$?`,R`Only after you know the limit exists (usually from the MCT). Then reject roots that break your bounds.`);
/* 2.1–2.3 */
C('u7',R`Function-limit DNE with ε–δ: the contradiction`,R`One number $L$ can't lie in two intervals that don't overlap (e.g. $(4,6)$ and $(-3,-1)$).`);
C('u7',R`Choosing δ as a min`,R`$\delta=\min\{1,\frac\varepsilon c\}$, or say $\delta\leq1$ and $\delta\leq\frac\varepsilon c$ (both accepted).`);
C('u8',R`Limit laws for functions (2.2.5)`,R`Same as for sequences: sums, products, constant multiples, quotients if the bottom limit $\neq0$. Polynomials: just plug in.`);
C('u8',R`Using Sequential Characterization to compute a limit`,R`Leave $x_n\to a$ ($x_n\neq a$) arbitrary and use the sequence rules. One specific sequence only works if you already know the limit exists.`);
C('u9',R`Definition: $\lim_{x\to a^+}f=L$ and $\lim_{x\to a^-}f=L$`,R`Same as 2.1.2 but with $a\lt x\lt a+\delta$ (right) or $a-\delta\lt x\lt a$ (left).`);
/* 2.4–2.6 */
C('u10',R`Limits that come from the FTL`,R`$\frac{x}{\sin x}\to1$, $\frac{\tan x}{x}\to1$, $\frac{\sin(ax)}{x}\to a$, $\frac{\cos x-1}{x}\to0$ (all as $x\to0$).`);
C('u10',R`When can you use the FTL on $\frac{\sin\square}{\square}$?`,R`Only when $\square\to0$ (and $\square\neq0$ near the point). $\frac{\sin x}{x}\to0$ as $x\to\infty$.`);
C('u11',R`Definition: $\lim_{x\to\infty}f=L$ and $\lim_{x\to-\infty}f=L$`,R`For all $\varepsilon\gt0$ there is $N$ with $x\gt N\Rightarrow|f(x)-L|\lt\varepsilon$. For $-\infty$: $x\lt N$.`);
C('u11',R`Definition: $\lim_{x\to\infty}f=\infty$ (2.5.4)`,R`For all $M\gt0$ there is $N$ with $x\gt N\Rightarrow f(x)\gt M$.`);
C('u11',R`$\sqrt{x^2}$ as $x\to-\infty$`,R`$|x|=-x$. This is where the sign flips for HAs like $\frac{\sqrt{x^2+1}}{x+3}\to-1$.`);
C('u11',R`FLL family (2.6)`,R`For $p\gt0$: $\frac{\ln x}{x^p}\to0$ and $\frac{e^x}{x^p}\to\infty$ as $x\to\infty$; $x^p\ln x\to0$ as $x\to0^+$. Cite "by FLL" in long answers.`);
/* 2.7–2.8 */
C('u12',R`Definition: $\lim_{x\to a}f=-\infty$`,R`For all $M\lt0$ there is $\delta\gt0$ with $0\lt|x-a|\lt\delta\Rightarrow f(x)\lt M$.`);
C('u12',R`Nonzero over 0`,R`Blows up. Check the sign of the top and of the bottom on each side to decide $+\infty$ or $-\infty$.`);
C('u12',R`Slant asymptote`,R`$y=mx+b$ with $f(x)-(mx+b)\to0$ as $x\to\infty$ or $-\infty$. Find it by long division.`);
C('u13',R`Continuity rules (2.8)`,R`Sums, differences, products, constant multiples, quotients (bottom $\neq0$) and compositions of continuous functions are continuous. The inverse of a function that is continuous and one-to-one on an open interval is continuous (2.8.10, which gives $\ln$ from $e^x$).`);
C('u13',R`Continuous everywhere on their domains`,R`Polynomials, $\sin$, $\cos$, $e^x$, $|x|$; $\ln x$ on $(0,\infty)$; $\sqrt x$ on $[0,\infty)$; rational functions wherever the bottom $\neq0$.`);
C('u13',R`Continuity at $a$ via $h\to0$`,R`$f$ is continuous at $a$ iff $\lim_{h\to0}f(a+h)=f(a)$.`);
C('u13',R`"Find $k$ so $f$ is continuous" recipe`,R`Set left limit = right limit = $f(a)$ at each break point, solve, and keep every root.`);
/* From the instructors' lecture notes */
C('u11',R`The growth ladder (as $x\to\infty$)`,R`$(\ln x)^a\ll x^b\ll c^x\ll x^x$ for $a,b\gt0$, $c\gt1$. "$\ll$" means the ratio left/right $\to0$. Also $x^p\ln x\to0$ as $x\to0^+$.`);
C('u6',R`Solving $L=f(L)$ for a recursive sequence`,R`Only gives a CANDIDATE. It assumes the limit exists. $a_{n+1}=2a_n-1$, $a_1=2$ "gives" $L=1$ but goes to $\infty$. No real solution means it can't converge. Prove convergence (MCT) first.`);
C('u13',R`Four equivalent ways to say "continuous at $a$"`,R`(1) $\lim_{x\to a}f(x)=f(a)$. (2) ε–δ with $|x-a|\lt\delta$ (no "$0\lt$"). (3) every $x_n\to a$ has $f(x_n)\to f(a)$. (4) $\lim_{h\to0}f(a+h)=f(a)$.`);
C('u12',R`Crossing asymptotes`,R`A graph can cross a horizontal asymptote (even infinitely often: $\frac{\sin x}x$). It meets a vertical line $x=a$ at most once, because a function has one output at $a$.`);
C('u5',R`Squeeze with $x\cos\frac1x$`,R`Use $-|x|\leq x\cos\frac1x\leq|x|$, not $-x\leq\dots\leq x$ (that flips when $x\lt0$).`);
