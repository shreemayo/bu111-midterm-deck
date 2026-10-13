/* Full exam-format write-ups and marking checklists for the practice bank (units 1–4).
   Keyed by the bank item's source label. Points are the deck's estimate of how markers split the marks. */
const FULL={};
const TT=(h,rows)=>'<div class="scroll"><table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.split(' ').map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
(function(){
const F=(s,a,r)=>{FULL[s]={a,r};};

F('Lecture 1 · OCE.1',R`<p><b>Part 1: true.</b> Let $n\in\mathbb{N}$ be arbitrary. Since $n\geq1$, we have $2n\gt0$, so
$$n^2\lt n^2+1\lt n^2+2n+1=(n+1)^2.$$
Suppose, for the sake of contradiction, that $n^2+1=m^2$ for some integer $m$. Replacing $m$ by $|m|$, we may assume $m\geq0$. Then $n^2\lt m^2\lt(n+1)^2$, and since $n$, $m$ and $n+1$ are non-negative, $n\lt m\lt n+1$. There is no integer strictly between $n$ and $n+1$, which is a contradiction. Hence $n^2+1$ is not a perfect square. <span class="qed">□</span></p>
<p><b>Part 2: false.</b> The statement “for every $n\in\mathbb{N}$, $n^2+13$ is not a perfect square” has the counterexample $n=6$: $6^2+13=49=7^2$, which is a perfect square.</p>
<p class="paper-note">Lecture 1 also mentions $1141n^2+1$: it is not a square for any $n$ anyone would check by hand, yet a huge counterexample exists. Checking examples never proves a “for all” statement.</p>`,
[[1,R`Lets $n\in\mathbb{N}$ be arbitrary`],[2,R`Shows $n^2\lt n^2+1\lt(n+1)^2$, justifying $2n\gt0$`],[1,R`Concludes: no integer lies strictly between $n$ and $n+1$, so not a perfect square`],[1,R`Counterexample $n=6$ for $n^2+13$, with the arithmetic shown`]]);

F('OCE.2b',R`<p>First, for all real $x,y$: $x^2+y^2-2xy-1=(x-y)^2-1$.</p>
<p><b>$B$ is false.</b> We prove its negation, $\forall y\in\mathbb{R},\ \exists x\in\mathbb{R},\ x^2+y^2-2xy-1\gt0$. Let $y\in\mathbb{R}$ be arbitrary and choose $x=y+2$. Then
$$x^2+y^2-2xy-1=(x-y)^2-1=2^2-1=3\gt0.$$
Since $y$ was arbitrary, the negation is true, so $B$ is false.</p>
<p><b>$C$ is true.</b> Let $x\in\mathbb{R}$ be arbitrary and choose $y=x$. Then $x^2+y^2-2xy-1=(x-x)^2-1=-1\leq0$. Since $x$ was arbitrary, $C$ is true. <span class="qed">□</span></p>`,
[[1,R`Rewrites the expression as $(x-y)^2-1$`],[1,R`States $B$ is false and writes its negation correctly ($\forall y\ \exists x$, with $\gt$)`],[1,R`For an arbitrary $y$, chooses $x$ in terms of $y$ and checks the expression is positive`],[1,R`$C$: for an arbitrary $x$, chooses $y=x$ and checks $\leq0$`]]);

F('Fall 2025 Q9(b)(c)',R`<p><b>(b) False.</b> Its negation is $\exists x\in\mathbb{N},\ \forall y\in\mathbb{R},\ x^y\neq7$. Choose $x=1$. Let $y\in\mathbb{R}$ be arbitrary. Then $1^y=1\neq7$. So the negation is true and (b) is false.</p>
<p><b>(c) True.</b> Let $x\in\mathbb{Z}$ be arbitrary. Choose $y=x$, which is an integer. Then $(y-x)(x-y)=0\cdot0=0\geq0$. Since $x$ was arbitrary, the statement is true. <span class="qed">□</span></p>
<p class="paper-note">The student whose paper this is lost 2 points on (c) by fixing $x=1$ and concluding no $y$ works. In “$\forall x\ \exists y$”, $x$ is given to you and you pick $y$ after seeing it.</p>`,
[[1,R`(b) States false and writes the negation $\exists x\in\mathbb{N}\ \forall y\in\mathbb{R},\ x^y\neq7$`],[1,R`(b) Chooses $x=1$ and argues $1^y=1\neq7$ for every real $y$`],[1,R`(c) States true; lets $x$ be arbitrary, then chooses $y$ (e.g. $y=x$)`],[1,R`(c) Checks $(y-x)(x-y)=0\geq0$`]]);

F('Course notes 2.3.P2',R`<p><b>(a)</b> Starting from the right side,
$$\begin{aligned}\neg(A\wedge\neg B)&\equiv\neg A\vee\neg(\neg B)&&\text{De Morgan's Law}\\&\equiv\neg A\vee B&&\text{Double Negation.}\end{aligned}$$
Hence $\neg A\vee B\equiv\neg(A\wedge\neg B)$.</p>
<p><b>(b)</b> We compare truth tables.</p>`+TT(['$A$','$B$','$A\\vee B$','$A\\wedge(A\\vee B)$'],['T T T T','T F T T','F T T F','F F F F'])+R`<p>The column for $A\wedge(A\vee B)$ is T, T, F, F, which is identical to the column for $A$. Hence $A\wedge(A\vee B)\equiv A$. <span class="qed">□</span></p>`,
[[1,R`(a) Correct chain from one side to the other`],[1,R`(a) Names each law used (De Morgan, Double Negation)`],[1,R`(b) Complete four-row truth table`],[1,R`(b) States that the final column matches the column for $A$, so the statements are equivalent`]]);

F('Course notes 2.4.P2',R`<p><b>(a)</b> We compare truth tables.</p>`+TT(['$A$','$B$','$A\\Rightarrow B$','$\\neg A$','$\\neg A\\vee B$'],['T T T F T','T F F F F','F T T T T','F F T T T'])+R`<p>The columns for $A\Rightarrow B$ and $\neg A\vee B$ are identical, so $A\Rightarrow B\equiv\neg A\vee B$.</p>
<p><b>(b)</b>
$$\begin{aligned}\neg\big((A\vee B)\Rightarrow\neg C\big)&\equiv(A\vee B)\wedge\neg(\neg C)&&\text{negation of an implication}\\&\equiv(A\vee B)\wedge C&&\text{Double Negation}\\&\equiv C\wedge(A\vee B)&&\text{Commutative Law}\\&\equiv(C\wedge A)\vee(C\wedge B)&&\text{Distributive Law}\\&\equiv(A\wedge C)\vee(B\wedge C)&&\text{Commutative Law.}\end{aligned}$$
Hence the two statements are logically equivalent. <span class="qed">□</span></p>`,
[[2,R`(a) Full truth table, with the two final columns compared`],[1,R`(b) Negates the implication correctly: $\neg(P\Rightarrow Q)\equiv P\wedge\neg Q$`],[1,R`(b) Uses Double Negation and the Distributive Law, naming each`]]);

F('Course notes 2.6.P2',R`<p><b>(a)</b></p>`+TT(['$A$','$B$','$A\\Leftrightarrow B$','$\\neg(A\\Leftrightarrow B)$','$\\neg B$','$A\\Leftrightarrow\\neg B$'],['T T T F F F','T F F T T T','F T F T F T','F F T F T F'])+R`<p>The columns for $\neg(A\Leftrightarrow B)$ and $A\Leftrightarrow\neg B$ are identical (both true exactly when $A$ and $B$ differ), so the statements are equivalent.</p>
<p><b>(b)</b></p>`+TT(['$A$','$B$','$C$','$A\\Leftrightarrow B$','$(A\\Leftrightarrow B)\\Leftrightarrow C$','$B\\Leftrightarrow C$','$A\\Leftrightarrow(B\\Leftrightarrow C)$'],['T T T T T T T','T T F T F F F','T F T F F F F','T F F F T T T','F T T F F T F','F T F F T F T','F F T T T F T','F F F T F T F'])+R`<p>The fifth and seventh columns are identical (true exactly in rows TTT, TFF, FTF, FFT), so $(A\Leftrightarrow B)\Leftrightarrow C\equiv A\Leftrightarrow(B\Leftrightarrow C)$. <span class="qed">□</span></p>`,
[[2,R`(a) Truth table with the two final columns matching`],[1,R`(b) All eight rows listed systematically`],[1,R`(b) Correct intermediate and final columns, with the conclusion stated`]]);

F('Lecture 3, Homework',R`<p>
$$\begin{aligned}\neg\big(A\wedge(\neg B\wedge C)\big)&\equiv\neg A\vee\neg(\neg B\wedge C)&&\text{De Morgan's Law}\\&\equiv\neg A\vee(\neg\neg B\vee\neg C)&&\text{De Morgan's Law}\\&\equiv\neg A\vee(B\vee\neg C)&&\text{Double Negation}\\&\equiv(\neg A\vee\neg C)\vee B&&\text{Commutative and Associative Laws}\\&\equiv\neg(A\wedge C)\vee B&&\text{De Morgan's Law.}\end{aligned}$$
Hence the two statements are logically equivalent. <span class="qed">□</span></p>`,
[[1,R`First De Morgan on the outer negation`],[1,R`Second De Morgan, then Double Negation`],[1,R`Rearranges with the Commutative and Associative Laws`],[1,R`Final De Morgan; every step names its law`]]);

F('Extra Lecture 1, Ex 2',TT(['$A$','$B$','$C$','$A\\vee B$','$(A\\vee B)\\Rightarrow C$','$A\\Rightarrow C$','$B\\Rightarrow C$','$(A\\Rightarrow C)\\wedge(B\\Rightarrow C)$'],['T T T T T T T T','T T F T F F F F','T F T T T T T T','T F F T F F T F','F T T T T T T T','F T F T F T F F','F F T F T T T T','F F F F T T T T'])+R`<p>The columns for $(A\vee B)\Rightarrow C$ and $(A\Rightarrow C)\wedge(B\Rightarrow C)$ are identical in all eight rows, so the statements are logically equivalent. <span class="qed">□</span></p>
<p class="paper-note">Without a table: $(A\vee B)\Rightarrow C\equiv\neg(A\vee B)\vee C\equiv(\neg A\wedge\neg B)\vee C\equiv(\neg A\vee C)\wedge(\neg B\vee C)\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$, using $P\Rightarrow Q\equiv\neg P\vee Q$, De Morgan and the Distributive Law.</p>`,
[[1,R`All eight rows listed systematically`],[2,R`Correct intermediate and final columns`],[1,R`States the final columns are identical, so the statements are equivalent`]]);

F('Workbook X1.20–21',R`<p><b>False.</b> To disprove a “for all” biconditional we need one integer $x$ for which one side is true and the other is false.</p>
<p>Take $x=1$. Then $x^2+5x+6=1+5+6=12=2(6)$ is even, but $x=1$ is odd. So for $x=1$ the statement “$x$ is even if and only if $x^2+5x+6$ is even” is false, and the universal statement is false.</p>
<p class="paper-note">Why it fails: $x^2+5x+6=(x+2)(x+3)$ is a product of consecutive integers, so it is always even. The (⇒) direction is true; only (⇐) breaks.</p>`,
[[1,R`States the statement is false`],[1,R`Gives a specific integer (e.g. $x=1$) and computes $x^2+5x+6$`],[1,R`Explains that one side is true and the other false for that $x$`]]);

F('Assignment W2 Q1',R`<p><b>(a)</b> A conjunction is true only when both parts are true.</p>
<p>Since $\neg L$ is true, $L$ is false.</p>
<p>Since $\neg\big([L\vee\neg M]\Rightarrow\neg K\big)$ is true, the implication $[L\vee\neg M]\Rightarrow\neg K$ is false. An implication is false only when its hypothesis is true and its conclusion is false, so $L\vee\neg M$ is true and $\neg K$ is false. Hence $K$ is true.</p>
<p>Since $L$ is false and $L\vee\neg M$ is true, $\neg M$ is true, so $M$ is false.</p>
<p>The only possibility is $K$ true, $L$ false, $M$ false.</p>
<p><b>(b)</b>
$$\begin{aligned}&[G\wedge(H\wedge J)]\vee\neg[H\Rightarrow(G\vee J)]\\
&\equiv[G\wedge H\wedge J]\vee[H\wedge\neg(G\vee J)]&&\text{negation of an implication}\\
&\equiv[G\wedge H\wedge J]\vee[H\wedge\neg G\wedge\neg J]&&\text{De Morgan's Law}\\
&\equiv H\wedge\big[(G\wedge J)\vee(\neg G\wedge\neg J)\big]&&\text{Commutative and Distributive Laws}\\
&\equiv H\wedge(G\Leftrightarrow J),\end{aligned}$$
since $(G\wedge J)\vee(\neg G\wedge\neg J)$ is true exactly when $G$ and $J$ have the same truth value. <span class="qed">□</span></p>
<p class="paper-note">With a truth table (as the assignment asked), both sides are true in exactly the two rows $(G,H,J)=(\text{T},\text{T},\text{T})$ and $(\text{F},\text{T},\text{F})$ and false in the other six.</p>`,
[[1,R`(a) $L$ false from $\neg L$`],[1,R`(a) False implication means true hypothesis and false conclusion, giving $K$ true`],[1,R`(a) $M$ false, and says this is the only possibility`],[2,R`(b) Correct chain of named laws or a complete 8-row truth table`]]);

F('Fall 2024 Q5',R`<p>(a) Hypothesis: $\forall k\in\mathbb{N},\ a\leq6k-4$.<br>(b) Conclusion: $a=1$ or $a=2$.<br>(c) Converse: If $a=1$ or $a=2$, then for all $k\in\mathbb{N}$, $a\leq6k-4$.<br>(d) Contrapositive: If $a\neq1$ and $a\neq2$, then there exists $k\in\mathbb{N}$ such that $a\gt6k-4$.<br>(e) Negation: $(\forall k\in\mathbb{N},\ a\leq6k-4)\wedge(a\neq1)\wedge(a\neq2)$.</p>
<p>(f) Let $a\in\mathbb{N}$ be arbitrary. Assume that $a\leq6k-4$ for all $k\in\mathbb{N}$. In particular, taking $k=1$ gives $a\leq6(1)-4=2$. Since $a\in\mathbb{N}$, we also have $a\geq1$. The only natural numbers with $1\leq a\leq2$ are $1$ and $2$, so $a=1$ or $a=2$. Since $a$ was arbitrary, $\forall a\in\mathbb{N},\ S(a)$ is true. <span class="qed">□</span></p>`,
[[1,R`(a)(b) Hypothesis keeps its quantifier; conclusion correct`],[1,R`(c) Converse`],[1,R`(d) Contrapositive: “or” becomes “and”, $\forall$ becomes $\exists$, $\leq$ becomes $\gt$`],[1,R`(e) Negation: hypothesis $\wedge$ $a\neq1$ $\wedge$ $a\neq2$, no $\neg$`],[1,R`(f) Assumes the hypothesis and uses $k=1$ to get $a\leq2$`],[1,R`(f) Uses $a\in\mathbb{N}$ ($a\geq1$) to finish`]]);

F('Course notes 3.1.P1',R`<p><b>(a)</b> Let $n\in\mathbb{N}$ be arbitrary. Since $n\geq1$, $n+1\geq1+1=2$.</p>
<p><b>(b)</b> Let $x\in\mathbb{R}$ be arbitrary. Then
$$x^2+6-2x=(x^2-2x+1)+5=(x-1)^2+5.$$
Since $(x-1)^2\geq0$, we get $x^2+6-2x\geq5\gt0$, so $x^2+6\geq2x$.</p>
<p><b>(c)</b> Let $x\in\mathbb{R}$ be such that both sides are defined. Using $\sin2x=2\sin x\cos x$ and $\cos2x=2\cos^2x-1$,
$$\frac{\sin2x}{1+\cos2x}=\frac{2\sin x\cos x}{1+2\cos^2x-1}=\frac{2\sin x\cos x}{2\cos^2x}=\frac{\sin x}{\cos x}=\tan x.$$
(Both sides are defined exactly when $\cos x\neq0$, since $1+\cos2x=2\cos^2x$.)</p>
<p><b>(d)</b> Let $x\in\mathbb{R}$ be arbitrary. The absolute values change form at $x=-5$ and $x=\tfrac32$, so we use three cases.</p>
<p>Case 1: $x\geq\tfrac32$. Then $x+5\gt0$ and $2x-3\geq0$, so $|x+5|+|2x-3|=(x+5)+(2x-3)=3x+2\geq3\cdot\tfrac32+2=\tfrac{13}2\geq6$.</p>
<p>Case 2: $-5\leq x\lt\tfrac32$. Then $x+5\geq0$ and $2x-3\lt0$, so $|x+5|+|2x-3|=(x+5)-(2x-3)=8-x\gt8-\tfrac32=\tfrac{13}2\geq6$.</p>
<p>Case 3: $x\lt-5$. Then $x+5\lt0$ and $2x-3\lt0$, so $|x+5|+|2x-3|=-(x+5)-(2x-3)=-3x-2\gt15-2=13\geq6$.</p>
<p>In every case $|x+5|+|2x-3|\geq6$. <span class="qed">□</span></p>`,
[[1,R`(a) Uses $n\geq1$`],[1,R`(b) Completes the square and uses $(x-1)^2\geq0$`],[1,R`(c) Correct double-angle identities; notes where both sides are defined`],[1,R`(d) Three cases split at $-5$ and $\tfrac32$ that cover every real $x$`],[1,R`(d) Each case removes the absolute values with the right signs and bounds the result by 6`]]);

F('Course notes 3.1.P2',R`<p>Let $r\in\mathbb{R}$ with $r\neq-1$ and $r\neq-2$, so all denominators are non-zero. Then
$$\begin{aligned}\frac{2^{r+1}}{r+2}-\frac{2^r}{r+1}&=\frac{2^{r+1}(r+1)-2^r(r+2)}{(r+1)(r+2)}\\&=\frac{2^r\big(2(r+1)-(r+2)\big)}{(r+1)(r+2)}\\&=\frac{2^r\cdot r}{(r+1)(r+2)}=\frac{r\,2^r}{(r+1)(r+2)},\end{aligned}$$
which is the right side. <span class="qed">□</span></p>`,
[[1,R`Lets $r$ be arbitrary with $r\neq-1,-2$ (denominators non-zero)`],[1,R`Combines over the common denominator $(r+1)(r+2)$`],[1,R`Factors out $2^r$ and simplifies to $r\,2^r$`]]);

F('Course notes 3.1.P3–P4',R`<p><b>Sum of two odd integers.</b> Let $m$ and $n$ be odd integers. Then $m=2k+1$ and $n=2\ell+1$ for some $k,\ell\in\mathbb{Z}$. So
$$m+n=2k+2\ell+2=2(k+\ell+1).$$
Since $k+\ell+1\in\mathbb{Z}$, $m+n$ is even.</p>
<p><b>Even plus odd.</b> Let $m$ be even and $n$ be odd. Then $m=2k$ and $n=2\ell+1$ for some $k,\ell\in\mathbb{Z}$, so $m+n=2(k+\ell)+1$. Since $k+\ell\in\mathbb{Z}$, $m+n$ is odd. <span class="qed">□</span></p>
<p class="paper-note">Use different letters ($k$ and $\ell$). Writing both odd numbers as $2k+1$ secretly assumes they are equal, and markers take marks off for it.</p>`,
[[1,R`Uses the definitions of even and odd with integer parameters`],[1,R`Uses different letters for the two numbers`],[1,R`Writes the result as $2(\text{integer})$ or $2(\text{integer})+1$ and says the bracket is an integer`]]);

F('Course notes 3.1.P5',R`<p>Let $n\in\mathbb{Z}$ be arbitrary. Four consecutive integers are $n$, $n+1$, $n+2$, $n+3$. Pairing the outer and inner factors,
$$n(n+1)(n+2)(n+3)=\big[n(n+3)\big]\big[(n+1)(n+2)\big]=(n^2+3n)(n^2+3n+2).$$
Let $m=n^2+3n$, an integer. Then the product is
$$m(m+2)=m^2+2m=(m+1)^2-1.$$
Since $m+1=n^2+3n+1$ is an integer, $(m+1)^2$ is a perfect square, so the product is one less than a perfect square. <span class="qed">□</span></p>`,
[[1,R`Names the four consecutive integers with one variable`],[1,R`Pairs $n(n+3)$ and $(n+1)(n+2)$`],[1,R`Substitutes $m$ and rewrites as $(m+1)^2-1$`],[1,R`Notes $m+1$ is an integer`]]);

F('Course notes 3.2.P1',R`<p><b>(a)</b> Choose $x=3$. Then $x^2-6x+11=9-18+11=2\leq2$. Hence there exists such an $x$.</p>
<p><b>(b)</b> Choose $n=3$. Then $\tfrac{5n-6}{3}=\tfrac{15-6}{3}=3\in\mathbb{Z}$.</p>
<p><b>(c)</b> Choose $x=\tfrac{3\pi}4$. Then $\cos x=-\tfrac{\sqrt2}2$ and $\sin x=\tfrac{\sqrt2}2$, so $\cos x=-\sin x$. <span class="qed">□</span></p>`,
[[1,R`(a) Explicit value with the check written out`],[1,R`(b) Explicit value with the check`],[1,R`(c) Explicit value with both trig values`]]);

F('Lecture 4, Ex 1–2',R`<p><b>(a)</b> Let $\theta\in\mathbb{R}$ be arbitrary. Then
$$\begin{aligned}\sin3\theta&=\sin(2\theta+\theta)=\sin2\theta\cos\theta+\cos2\theta\sin\theta\\&=2\sin\theta\cos^2\theta+(1-2\sin^2\theta)\sin\theta\\&=2\sin\theta(1-\sin^2\theta)+\sin\theta-2\sin^3\theta\\&=3\sin\theta-4\sin^3\theta.\end{aligned}$$</p>
<p><b>(b)</b> Let $x,y\in\mathbb{R}$ be arbitrary. Then
$$\big(x^4+x^2y+y^2\big)-\big(5x^2y-3y^2\big)=x^4-4x^2y+4y^2=(x^2-2y)^2\geq0.$$
Hence $x^4+x^2y+y^2\geq5x^2y-3y^2$. <span class="qed">□</span></p>`,
[[1,R`(a) Compound-angle expansion of $\sin(2\theta+\theta)$`],[1,R`(a) Double-angle and $\cos^2\theta=1-\sin^2\theta$ to reach the right side`],[1,R`(b) Moves everything to one side`],[1,R`(b) Recognises $(x^2-2y)^2\geq0$`]]);

F('Lecture 4, Ex 3–5',R`<p><b>(a)</b> Let $x\in\mathbb{R}$ be arbitrary. We split at $x=3$ and $x=-2$.</p>
<p>Case 1: $x\geq3$. Then $|x-3|+2|x+2|=(x-3)+2(x+2)=3x+1\geq10\geq5$.</p>
<p>Case 2: $-2\leq x\lt3$. Then $|x-3|+2|x+2|=(3-x)+2(x+2)=x+7\geq5$.</p>
<p>Case 3: $x\lt-2$. Then $|x-3|+2|x+2|=(3-x)-2(x+2)=-3x-1\gt6-1=5$.</p>
<p>In every case the expression is at least 5.</p>
<p><b>(b)</b> Let $x,y\in\mathbb{R}$. Case $x\geq y$: $|x-y|=x-y$, so $\tfrac{x+y+|x-y|}2=\tfrac{2x}2=x=\max\{x,y\}$. Case $x\lt y$: $|x-y|=y-x$, so $\tfrac{x+y+|x-y|}2=\tfrac{2y}2=y=\max\{x,y\}$.</p>
<p><b>(c)</b> The negation is $\exists x\in\mathbb{R},\ (x^2-1)^2\leq0$. Take $x=1$: $(1-1)^2=0\leq0$. So the statement is false. <span class="qed">□</span></p>`,
[[2,R`(a) Three cases covering all reals, each with correct signs and the bound`],[1,R`(b) Two cases $x\geq y$ and $x\lt y$`],[1,R`(c) Counterexample $x=1$ (or $x=-1$)`]]);

F('Lecture 5, Ex 6',R`<p>Let $k\in\mathbb{Z}$ be arbitrary. Assume $k^5$ is a perfect square, so $k^5=m^2$ for some $m\in\mathbb{Z}$. Then
$$9k^{19}=9\cdot k^5\cdot k^{14}=9m^2k^{14}=(3mk^7)^2.$$
Since $3mk^7\in\mathbb{Z}$, $9k^{19}$ is a perfect square. <span class="qed">□</span></p>`,
[[1,R`Uses the definition: $k^5=m^2$ for some integer $m$`],[1,R`Splits $9k^{19}=9\,k^5\,k^{14}$`],[1,R`Writes it as $(3mk^7)^2$ and notes $3mk^7$ is an integer`]]);

F('OCE.2a',R`<p><b>$T$ is true.</b> Choose $x=4\in\mathbb{N}$: $4^2+20=36=6^2$.</p>
<p><b>$S$ is false.</b> We prove that for every $x\in\mathbb{N}$, $x^2+10$ is not a perfect square. Suppose, for the sake of contradiction, that $x\in\mathbb{N}$ and $x^2+10=y^2$ for some $y\in\mathbb{Z}$. Then
$$(y-x)(y+x)=y^2-x^2=10.$$
The two factors differ by $(y+x)-(y-x)=2x$, which is even, so they are both even or both odd.</p>
<p>If both are odd, their product is odd, but 10 is even. Contradiction.</p>
<p>If both are even, write $y-x=2s$ and $y+x=2t$ with $s,t\in\mathbb{Z}$. Then $4st=10$, so $4\mid10$, which is false. Contradiction.</p>
<p>Hence no such $x$ exists, and $S$ is false. <span class="qed">□</span></p>`,
[[1,R`$T$: $x=4$ with the check`],[1,R`$S$: sets up a contradiction with $y^2-x^2=10$`],[1,R`Factors and shows the two factors have the same parity`],[1,R`Rules out both parity cases`]]);

F('Extra Proof Practice EPM.1',R`<p>Let $a,b\in\mathbb{R}$ be arbitrary.</p>
<p>Case 1: $a\leq b$. Then $\min\{a,b\}=a=\tfrac{a+a}2\leq\tfrac{a+b}2$, since $a\leq b$.</p>
<p>Case 2: $a\gt b$. Then $\min\{a,b\}=b=\tfrac{b+b}2\lt\tfrac{a+b}2$, since $b\lt a$.</p>
<p>In both cases $\min\{a,b\}\leq\tfrac{a+b}2$. <span class="qed">□</span></p>`,
[[1,R`Cases $a\leq b$ and $a\gt b$ (covering everything)`],[1,R`Identifies $\min$ correctly in each case`],[1,R`Justifies the inequality in each case`]]);

F('Extra Proof Practice EPM.6',R`<p>We show that $(x,y)$ is a real solution if and only if $(x,y)=(0,1)$.</p>
<p>(⇐) $(0,1)$ is a solution: $0^2+1^2-2(1)=-1$.</p>
<p>(⇒) Let $x,y\in\mathbb{R}$ satisfy $x^2+y^2-2y=-1$. Adding 1 to both sides gives
$$x^2+(y-1)^2=0.$$
Since $x^2\geq0$ and $(y-1)^2\geq0$, if either were positive the sum would be positive. So $x^2=0$ and $(y-1)^2=0$, giving $x=0$ and $y=1$. <span class="qed">□</span></p>`,
[[1,R`Checks that $(0,1)$ is a solution`],[1,R`Completes the square: $x^2+(y-1)^2=0$`],[1,R`Argues both squares must be 0, so $(0,1)$ is the only solution`]]);

F('Assignment W2 Q3',R`<p><b>(a) False.</b> Any five consecutive integers can be written $n-2,\ n-1,\ n,\ n+1,\ n+2$ for some $n\in\mathbb{Z}$. Their average is $\tfrac{5n}{5}=n$, while the second largest is $n+1\neq n$. So no five consecutive integers have this property, and the statement is false.</p>
<p><b>(b) True.</b> Three consecutive perfect squares are $(n-1)^2,\ n^2,\ (n+1)^2$ for some $n\in\mathbb{Z}$. Their average is
$$\frac{(n^2-2n+1)+n^2+(n^2+2n+1)}{3}=\frac{3n^2+2}{3}=n^2+\frac23.$$
If this were an integer $m$, then $\tfrac23=m-n^2$ would be an integer, which is false. So the average is never an integer. <span class="qed">□</span></p>`,
[[1,R`(a) General form $n-2,\dots,n+2$ (not one example)`],[1,R`(a) Average $n$ versus second largest $n+1$`],[1,R`(b) General form $(n-1)^2,n^2,(n+1)^2$`],[1,R`(b) Average $n^2+\tfrac23$ and why it is not an integer`]]);

F('Assignment W2 Q4',R`<p>Let $x\in\mathbb{R}$ be arbitrary. Since $|5x+15|=5|x+3|$ and $|3x-18|=3|x-6|$, the left side is $10|x+3|-12|x-6|$. We split at $x=-3$ and $x=6$.</p>
<p>Case 1: $x\geq6$. Then $10(x+3)-12(x-6)=102-2x\leq102-12=90$.</p>
<p>Case 2: $-3\leq x\lt6$. Then $10(x+3)-12(6-x)=22x-42\lt22(6)-42=90$.</p>
<p>Case 3: $x\lt-3$. Then $-10(x+3)-12(6-x)=2x-102\lt-108\leq90$.</p>
<p>In every case $2|5x+15|-4|3x-18|\leq90$. <span class="qed">□</span></p>`,
[[1,R`Factors the constants out of the absolute values`],[1,R`Splits at $-3$ and $6$ so the cases cover all reals`],[2,R`Each case: correct sign for each absolute value and a correct bound $\leq90$`],[1,R`Concludes for all $x$`]]);

F('Assignment W2 Q5',R`<p>Let $p,q,r\in\mathbb{R}$ be arbitrary. Moving $2pr$ to the left side, we must show
$$2p^2+5q^2+26r^2+4pq-10qr-2pr\geq0.$$
We claim this expression equals $(p+2q-r)^2+p^2+(q-3r)^2+16r^2$. Expanding, $(p+2q-r)^2=p^2+4q^2+r^2+4pq-2pr-4qr$ and $(q-3r)^2=q^2-6qr+9r^2$, so the sum is
$$2p^2+5q^2+26r^2+4pq-2pr-10qr,$$
as claimed. Each of the four terms is non-negative, so the expression is $\geq0$, and the inequality holds. <span class="qed">□</span></p>`,
[[1,R`Moves everything to one side and expands`],[2,R`Writes the result as a sum of squares and checks it by expanding`],[1,R`Concludes since each square is non-negative`]]);

F('Assignment W3 Q2',R`<p>Let $x\in\mathbb{N}$ be arbitrary. Choose $y=x^2+1$. Since $x\in\mathbb{N}$, $y$ is a natural number. Then
$$x^2+2-y=x^2+2-(x^2+1)=1.$$
Since $10-x^2-y^2$ is an integer and $10-x^2-y^2=(10-x^2-y^2)\cdot1$, we have $1\mid(10-x^2-y^2)$. Hence $(x^2+2-y)\mid(10-x^2-y^2)$. Since $x$ was arbitrary, the statement is true. <span class="qed">□</span></p>`,
[[1,R`Lets $x$ be arbitrary, then chooses $y$ in terms of $x$`],[1,R`Checks $y\in\mathbb{N}$`],[1,R`Shows the divisor is 1 and that 1 divides every integer`]]);

F('Fall 2024 Q9',R`<p>Choose $c=2\in\mathbb{N}$. Let $x,y\in\mathbb{R}$ be arbitrary. Then
$$\big(x^2+2y+y^2\big)-\big(2x+2xy-1\big)=x^2+y^2+1-2xy-2x+2y=(x-y-1)^2\geq0.$$
Hence $x^2+cy+y^2\geq2x+cxy-1$ for all real $x,y$, so such a $c$ exists. <span class="qed">□</span></p>
<p class="paper-note">Order matters: $c$ is chosen first, before $x$ and $y$, so $c$ may not depend on them.</p>`,
[[1,R`Chooses $c=2$ first`],[1,R`Then lets $x,y$ be arbitrary`],[1,R`Shows the difference is $(x-y-1)^2$`],[1,R`Concludes it is $\geq0$`]]);
})();
