/* Practice bank, part 6: course-notes examples from Chapter 4, other sections' extra lectures (Alvir, Leung, Ramírez),
   and in-scope problems from an old MATH 135 practice set. Every proof has a full write-up and a marking checklist. */
(function(){
const POMI=R`The result is true for $n=k+1$, and hence holds for all $n\geq1$ by the Principle of Mathematical Induction.`;

/* ---------- Chapter 4 course-notes examples (u10, u11) ---------- */
B('u10','Course notes 4.2.P1(a)','proof',R`Prove by induction: for all $n\in\mathbb{N}$, $\sum_{i=1}^{n}(2i-1)=n^2$.`,
R`<p>We prove this by induction on $n$, where $P(n)$ is the statement $\sum_{i=1}^{n}(2i-1)=n^2$.</p>
<p><b>Base Case.</b> $P(1)$: the left side is $2(1)-1=1$ and the right side is $1^2=1$. So $P(1)$ is true.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary natural number. Assume $P(k)$: $\sum_{i=1}^{k}(2i-1)=k^2$. We wish to prove $P(k+1)$: $\sum_{i=1}^{k+1}(2i-1)=(k+1)^2$.
$$\begin{aligned}\sum_{i=1}^{k+1}(2i-1)&=\sum_{i=1}^{k}(2i-1)+\big(2(k+1)-1\big)&&\text{by properties of summation}\\&=k^2+2k+1&&\text{by the inductive hypothesis}\\&=(k+1)^2.\end{aligned}$$
@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),[],
[[1,R`Base case with both sides computed`],[1,R`IH for an arbitrary $k\in\mathbb{N}$`],[1,R`Pulls off the last term and uses the IH`],[1,R`Reaches $(k+1)^2$; POMI`]]);

B('u10','Course notes 4.2, Proposition 2','proof',R`Prove: for every $n\in\mathbb{N}$, $\sum_{i=1}^{n}i^2=\dfrac{n(n+1)(2n+1)}{6}$.`,
R`<p>We prove this by induction on $n$, where $P(n)$ is $\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6}$.</p>
<p><b>Base Case.</b> The left side of $P(1)$ is $1^2=1$ and the right side is $\tfrac{1\cdot2\cdot3}6=1$. Since both sides are equal, $P(1)$ is true.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary natural number. Assume $P(k)$: $\sum_{i=1}^{k}i^2=\frac{k(k+1)(2k+1)}{6}$. We wish to prove $\sum_{i=1}^{k+1}i^2=\frac{(k+1)(k+2)(2k+3)}{6}$.
$$\begin{aligned}\sum_{i=1}^{k+1}i^2&=\Big(\sum_{i=1}^{k}i^2\Big)+(k+1)^2&&\text{by properties of summation}\\&=\frac{k(k+1)(2k+1)}6+(k+1)^2&&\text{by the inductive hypothesis}\\&=\frac{(k+1)\big(k(2k+1)+6(k+1)\big)}6=\frac{(k+1)(2k^2+7k+6)}6\\&=\frac{(k+1)(k+2)(2k+3)}6.\end{aligned}$$
@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),[R`Factor out $k+1$ before expanding anything.`],
[[1,R`Base case`],[1,R`IH stated`],[1,R`Splits off $(k+1)^2$ and uses the IH`],[1,R`Factors out $k+1$ and factors $2k^2+7k+6=(k+2)(2k+3)$`],[1,R`POMI`]]);

B('u10','Course notes 4.2, Propositions 3–4','proof',R`Prove: (a) for every integer $n\geq3$, $n^2\gt2n+1$; (b) for every integer $n\geq5$, $2^n\gt n^2$.`,
R`<p><b>(a)</b> Induction with base case 3, where $P(n)$ is $n^2\gt2n+1$.</p>
<p>Base Case. $3^2=9\gt7=2(3)+1$.</p>
<p>Inductive Step. Let $k$ be an arbitrary integer with $k\geq3$, and assume $k^2\gt2k+1$. Then
$$(k+1)^2=k^2+2k+1\gt(2k+1)+(2k+1)\geq2k+1+7\gt2k+3=2(k+1)+1,$$
where the first “$\gt$” is the inductive hypothesis and the “$\geq$” uses $2k+1\geq7$ since $k\geq3$. The result is true for $n=k+1$, and hence holds for all $n\geq3$ by the Principle of Mathematical Induction.</p>
<p><b>(b)</b> Induction with base case 5, where $P(n)$ is $2^n\gt n^2$.</p>
<p>Base Case. $2^5=32\gt25=5^2$.</p>
<p>Inductive Step. Let $k\geq5$ and assume $2^k\gt k^2$. Then
$$2^{k+1}=2\cdot2^k\gt2k^2=k^2+k^2\gt k^2+2k+1=(k+1)^2,$$
where the first inequality is the inductive hypothesis and the second uses part (a), since $k\geq5\geq3$. The result is true for $n=k+1$, and hence holds for all $n\geq5$ by the Principle of Mathematical Induction. <span class="qed">□</span></p>`,[R`For (b), you will need $k^2\gt2k+1$. That is exactly part (a).`],
[[1,R`(a) Base case $n=3$`],[1,R`(a) Step using $2k+1\geq7$`],[1,R`(b) Base case $n=5$`],[1,R`(b) Step using the IH and part (a)`],[1,R`Both conclude with the right starting point`]]);

B('u10','Course notes 4.2, Proposition 5','proof',R`A triomino is an L-shaped tile made of three unit squares. Prove: for all $n\in\mathbb{N}$, every $2^n\times2^n$ grid of squares with one square removed can be covered by triominoes (each square covered exactly once).`,
R`<p>We prove this by induction on $n$, where $P(n)$ is the statement “all $2^n\times2^n$ grids with one square removed can be covered by triominoes”.</p>
<p><b>Base Case.</b> A $2\times2$ grid with one square removed is exactly the shape of one triomino (rotated by a multiple of $\tfrac\pi2$), whichever square is removed. So $P(1)$ is true.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary natural number and assume $P(k)$: all $2^k\times2^k$ grids with one square removed can be covered, wherever the missing square is. Consider any $2^{k+1}\times2^{k+1}$ grid with one square removed. Split it down the middle both ways into four $2^k\times2^k$ subgrids. The missing square lies in exactly one of them. Place one triomino at the centre so that it covers the corner square of each of the other three subgrids. Now each of the four subgrids is a $2^k\times2^k$ grid with exactly one square unavailable, so by the inductive hypothesis each can be covered. Together with the centre triomino, the whole grid is covered.</p>
<p>The result is true for $n=k+1$, and hence holds for all $n\geq1$ by the Principle of Mathematical Induction. <span class="qed">□</span></p>
<p class="paper-note">Induction is not only for formulas. The key is that the inductive hypothesis covers every position of the missing square.</p>`,[R`Cut the big grid into four quarters. Where can you put one tile so that every quarter has exactly one square already taken?`],
[[1,R`Base case: any $2\times2$ grid minus a square is one triomino`],[1,R`IH covers every position of the missing square`],[1,R`Splits into four $2^k\times2^k$ subgrids`],[1,R`Centre triomino covers one corner of each of the other three`],[1,R`Applies the IH to all four and concludes by POMI`]]);

B('u11','Course notes 4.3, Proposition 6','proof',R`Let $x_1=0$, $x_2=30$, and $x_m=x_{m-1}+6x_{m-2}$ for $m\geq3$. Prove that for all $n\geq1$, $x_n=2\cdot3^n+3\cdot(-2)^n$.`,
R`<p>We prove this result by strong induction on $n$, where $P(n)$ is $x_n=2\cdot3^n+3\cdot(-2)^n$.</p>
<p><b>Base Cases.</b> $P(1)$: $2\cdot3+3\cdot(-2)=6-6=0=x_1$. $\ P(2)$: $2\cdot9+3\cdot4=18+12=30=x_2$.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer where $k\geq2$. Assume $P(1)\wedge P(2)\wedge\dots\wedge P(k)$; that is, $x_i=2\cdot3^i+3(-2)^i$ for all $i=1,2,\dots,k$. Since $k+1\geq3$,
$$\begin{aligned}x_{k+1}&=x_k+6x_{k-1}&&\text{by the recurrence}\\&=\big(2\cdot3^k+3(-2)^k\big)+6\big(2\cdot3^{k-1}+3(-2)^{k-1}\big)&&\text{by the IH with }i=k,\,k-1\\&=(2\cdot3+6\cdot2)3^{k-1}+\big(3(-2)+6\cdot3\big)(-2)^{k-1}\\&=18\cdot3^{k-1}+12(-2)^{k-1}=2\cdot3^{k+1}+3\cdot(-2)^{k+1},\end{aligned}$$
where using the IH with $i=k-1$ is valid since $k-1\geq1$. The result is true for $n=k+1$, and so holds for all $n\geq1$ by the Principle of Strong Induction. <span class="qed">□</span></p>`,[],
[[1,R`Base cases $n=1$ and $n=2$, each checked against the given values`],[1,R`IH: $P(1),\dots,P(k)$ for an arbitrary $k\geq2$`],[1,R`Uses the recurrence, noting $k+1\geq3$`],[1,R`Collects $3^{k-1}$ and $(-2)^{k-1}$ terms correctly`],[1,R`POSI conclusion`]]);

B('u11','Course notes 4.3, Proposition 7','proof',R`Prove: for all integers $n\geq6$, there exist non-negative integers $x$ and $y$ such that $3x+4y=n$.`,
R`<p>We prove this result by strong induction on $n$, where $P(n)$ is “there exist non-negative integers $x,y$ with $3x+4y=n$”.</p>
<p><b>Base Cases.</b> $3(2)+4(0)=6$, $3(1)+4(1)=7$, $3(0)+4(2)=8$, so $P(6)$, $P(7)$ and $P(8)$ are true.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer where $k\geq8$. Assume $P(6)\wedge P(7)\wedge\dots\wedge P(k)$. Note that $k+1=3+(k-2)$. Since $k\geq8$, we have $6\leq k-2\lt k$, so by the inductive hypothesis there exist non-negative integers $x_0,y_0$ with $3x_0+4y_0=k-2$. Then
$$k+1=3+3x_0+4y_0=3(x_0+1)+4y_0,$$
where $x_0+1\geq1$ and $y_0\geq0$ are non-negative integers. The result is true for $n=k+1$, and hence holds for all $n\geq6$ by the Principle of Strong Induction. <span class="qed">□</span></p>
<p class="paper-note">Why three base cases: the step reaches back 3 (from $k+1$ to $k-2$), so 6, 7 and 8 must all be checked directly before the step can take over at 9.</p>`,[R`Write $k+1=3+(k-2)$. How far back does that reach, and how many base cases does that need?`],
[[1,R`Three base cases 6, 7, 8 with explicit $x,y$`],[1,R`IH: $P(6),\dots,P(k)$ for an arbitrary $k\geq8$`],[1,R`Writes $k+1=3+(k-2)$ and checks $6\leq k-2\lt k$`],[1,R`Gives non-negative $x_0+1$ and $y_0$`],[1,R`POSI with starting point 6`]]);

B('u11','Course notes 4.3, Exercise after Proposition 7','proof',R`Give a different proof of Proposition 7 by strong induction, this time using $k+1=4+(k-3)$. Be careful that you have enough base cases.`,
R`<p>Let $P(n)$ be “there exist non-negative integers $x,y$ with $3x+4y=n$”.</p>
<p><b>Base Cases.</b> $6=3(2)+4(0)$, $7=3(1)+4(1)$, $8=3(0)+4(2)$, $9=3(3)+4(0)$. So $P(6),P(7),P(8),P(9)$ are true.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer with $k\geq9$, and assume $P(6)\wedge\dots\wedge P(k)$. Since $k\geq9$, $6\leq k-3\lt k$, so there exist non-negative integers $x_0,y_0$ with $3x_0+4y_0=k-3$. Then $k+1=4+(k-3)=3x_0+4(y_0+1)$ with $x_0\geq0$ and $y_0+1\geq1$. The result is true for $n=k+1$, and hence holds for all $n\geq6$ by the Principle of Strong Induction. <span class="qed">□</span></p>
<p class="paper-note">The step reaches back 4, so four base cases (6, 7, 8, 9) are needed. With only 6, 7, 8 checked, the step would try to get $P(9)$ from $P(5)$, and 5 is not covered (it is not even true).</p>`,[],
[[2,R`Four base cases 6, 7, 8, 9`],[1,R`IH for an arbitrary $k\geq9$ and checks $6\leq k-3\lt k$`],[1,R`Writes $k+1=3x_0+4(y_0+1)$ with non-negative coefficients`],[1,R`POSI with starting point 6`]]);

/* ---------- Extra lectures from other sections ---------- */
B('u3','Extra Lecture X1 (Alvir), Extra Practice','quick',R`(a) Negate the converse of $(A\vee B)\Rightarrow C$. (b) Negate the contrapositive of $A\Rightarrow(B\wedge C)$. (c) Write a statement equivalent to $(\neg B\wedge C)\Rightarrow A$ that does not use $\Rightarrow$.`,
R`<p>(a) The converse is $C\Rightarrow(A\vee B)$. Its negation is $C\wedge\neg(A\vee B)$, which simplifies to $C\wedge\neg A\wedge\neg B$.</p>
<p>(b) The contrapositive is $\neg(B\wedge C)\Rightarrow\neg A$. Its negation is $\neg(B\wedge C)\wedge\neg\neg A\equiv\neg(B\wedge C)\wedge A$, or $A\wedge(\neg B\vee\neg C)$.</p>
<p>(c) $\neg(\neg B\wedge C)\vee A$, which simplifies to $B\vee\neg C\vee A$.</p>`);

B('u7','Extra Lecture X1 (Alvir)','quick',R`True or false: for all real numbers $x$, $x\gt4$ if and only if $x^2\gt9$.`,
R`<p><b>False.</b> The (⇒) direction is true ($x\gt4$ gives $x^2\gt16\gt9$), but (⇐) fails: $x=4$ has $4^2=16\gt9$ while $4\gt4$ is false. One $x$ that makes the biconditional false disproves the universal statement.</p>`);

B('u8','Extra Lecture X2 (Alvir)','quick',R`(a) Which of $\tfrac23$, $\pi$, $\tfrac18$ belong to $S=\{q^3:q\in\mathbb{Q}\}$? (b) Let $T=\{\tfrac ab:a,b\in\mathbb{Z},\ (b\neq0)\wedge(b\nmid a)\}$. Is $\tfrac32\in T$? Is $\tfrac42\in T$? Is $0\in T$?`,
R`<p>(a) $\tfrac18=\big(\tfrac12\big)^3\in S$. $\ \pi\notin S$: every element of $S$ is rational and $\pi$ is not. $\ \tfrac23\notin S$: if $\big(\tfrac ab\big)^3=\tfrac23$ in lowest terms, then $3a^3=2b^3$, so $a$ is even; $a=2c$ gives $b^3=12c^3$, so $b$ is even too, contradicting lowest terms.</p>
<p>(b) $\tfrac32\in T$ ($a=3$, $b=2$, $2\nmid3$). $\ \tfrac42=2\notin T$: any $\tfrac ab=2$ has $a=2b$, so $b\mid a$. $\ 0\notin T$: $\tfrac ab=0$ forces $a=0$, and every $b$ divides 0. In fact $T=\mathbb{Q}-\mathbb{Z}$.</p>
<p class="paper-note">Membership in $\{f(x):x\in U\}$ means “equals $f(x)$ for SOME $x\in U$”. To show something is not a member, you must rule out every $x$.</p>`);

B('u8','Extra Lectures X2 (Alvir, Leung, Ramírez)','quick',R`Write each set in set-builder notation: (a) all multiples of 7; (b) all odd perfect squares; (c) the positive multiples of 7 less than 2026 (two ways); (d) the points on the circle of radius 8 centred at the origin; (e) the points where $y=x^3+2x+1$ meets $y=3x+1$; (f) the divisors of 24.`,
R`<p>(a) $\{x\in\mathbb{Z}:7\mid x\}$, or $\{7k:k\in\mathbb{Z}\}$.<br>(b) $\{(2k+1)^2:k\in\mathbb{Z}\}$, or $\{n\in\mathbb{Z}:\exists k\in\mathbb{Z},\ n=(2k+1)^2\}$.<br>(c) $\{n\in\mathbb{Z}:7\mid n\wedge0\lt n\lt2026\}$, or $\{7k:k\in\mathbb{N},\ 7k\lt2026\}$.<br>(d) $\{(x,y):x,y\in\mathbb{R},\ x^2+y^2=64\}$.<br>(e) $\{(x,y):x,y\in\mathbb{R},\ (y=x^3+2x+1)\wedge(y=3x+1)\}$.<br>(f) $\{d\in\mathbb{Z}:d\mid24\}$.</p>
<p class="paper-note">Two forms: $\{x\in U:P(x)\}$ (filter a universe by a condition) and $\{f(k):k\in U\}$ (everything of a given form). Both are accepted.</p>`);

B('u8','Extra Lecture X2 (Alvir, Ramírez)','quick',R`$U=\{1,2,\dots,10\}$, $C=\{3,5,7,10\}$, $D=\{1,3,6,7,8\}$. Find (a) $(C\cup D)\cap\overline C$ and (b) $|C-\overline D|$.`,
R`<p>(a) $C\cup D=\{1,3,5,6,7,8,10\}$ and $\overline C=\{1,2,4,6,8,9\}$, so $(C\cup D)\cap\overline C=\{1,6,8\}$.</p>
<p>(b) $\overline D=\{2,4,5,9,10\}$, so $C-\overline D=\{3,7\}$ and $|C-\overline D|=2$. (Note $C-\overline D=C\cap D$.)</p>`);

B('u8','Extra Lecture X2 (Alvir), group exercise','quick',R`Let $S\subseteq U$. Each of these equals $S$, $\emptyset$ or $U$. Which? $S\cup\emptyset$, $S\cup U$, $S\cup S$, $S\cap U$, $S\cap\emptyset$, $S\cap S$, $S-\emptyset$, $\emptyset-S$, $S-S$, $\overline U$, $\overline\emptyset$, $S\cup\overline S$, $S\cap\overline S$.`,
R`<p>$S\cup\emptyset=S$, $S\cup U=U$, $S\cup S=S$, $S\cap U=S$, $S\cap\emptyset=\emptyset$, $S\cap S=S$, $S-\emptyset=S$, $\emptyset-S=\emptyset$, $S-S=\emptyset$, $\overline U=\emptyset$, $\overline\emptyset=U$, $S\cup\overline S=U$, $S\cap\overline S=\emptyset$.</p>`);

B('u8','Extra Lecture X3 (Alvir)','proof',R`Let $S=\{n\in\mathbb{Z}:(2\mid n)\wedge(6\mid n)\}$ and $T=\{n\in\mathbb{Z}:12\mid n^2\}$. Prove $S\subseteq T$.`,
R`<p>Let $n$ be an arbitrary element of $S$. By definition of $S$, $2\mid n$ and $6\mid n$, so $n=2k$ and $n=6\ell$ for some $k,\ell\in\mathbb{Z}$. Multiplying these equations,
$$n^2=(2k)(6\ell)=12(k\ell).$$
Since $k\ell\in\mathbb{Z}$, $12\mid n^2$, so $n\in T$ by definition of $T$. Hence $S\subseteq T$. <span class="qed">□</span></p>`,[R`Write $n$ in two ways and multiply.`],
[[1,R`Lets $n\in S$ and unpacks both divisibilities with different letters`],[1,R`Multiplies to get $n^2=12k\ell$`],[1,R`Concludes $n\in T$, so $S\subseteq T$`]]);

B('u8','Extra Lecture X3 (Alvir), basic subset facts','proof',R`Prove, for all sets $A,B,C,S,T$: (a) $\emptyset\subseteq S$ (b) $S\subseteq S\cup T$ (c) $S\cap T\subseteq S$ (d) if $A\subseteq B$ and $B\subseteq C$, then $A\subseteq C$.`,
R`<p><b>(a)</b> We must show: for all $x$, if $x\in\emptyset$ then $x\in S$. The hypothesis $x\in\emptyset$ is always false, so the implication is (vacuously) true for every $x$. Hence $\emptyset\subseteq S$.</p>
<p><b>(b)</b> Let $x\in S$. Then “$x\in S$ or $x\in T$” is true, so $x\in S\cup T$.</p>
<p><b>(c)</b> Let $x\in S\cap T$. By definition of intersection, $x\in S$ and $x\in T$; in particular $x\in S$.</p>
<p><b>(d)</b> Assume $A\subseteq B$ and $B\subseteq C$. Let $x\in A$. Since $A\subseteq B$, $x\in B$. Since $B\subseteq C$, $x\in C$. Hence $A\subseteq C$. <span class="qed">□</span></p>`,[],
[[1,R`(a) Vacuous truth explained`],[1,R`(b) and (c) element chases`],[1,R`(d) Chains the two inclusions`]]);

B('u8','Extra Lecture X3 (Alvir), set identity','proof',R`Prove: for all sets $A,B,C$, $\ C-(A\cup B)=(C-A)\cap(C-B)$, using two inclusions.`,
R`<p>(⊆) Let $x\in C-(A\cup B)$. Then $x\in C$ and $x\notin A\cup B$, that is, $\neg(x\in A\vee x\in B)$. By De Morgan's Law, $x\notin A$ and $x\notin B$. Since $x\in C$ and $x\notin A$, $x\in C-A$. Since $x\in C$ and $x\notin B$, $x\in C-B$. So $x\in(C-A)\cap(C-B)$.</p>
<p>(⊇) Let $x\in(C-A)\cap(C-B)$. Then $x\in C-A$, so $x\in C$ and $x\notin A$; and $x\in C-B$, so $x\notin B$. Since $x\notin A$ and $x\notin B$, $\neg(x\in A\vee x\in B)$, so $x\notin A\cup B$. With $x\in C$, $x\in C-(A\cup B)$.</p>
<p>Since each side is a subset of the other, the sets are equal. <span class="qed">□</span></p>`,[],
[[2,R`(⊆) element chase using De Morgan`],[2,R`(⊇) element chase`],[1,R`States that two inclusions give equality`]]);

B('u8','Extra Lecture X3 (Alvir), harder','proof',R`Let $A,B$ be sets in a universe $U$. Prove that $A$ and $B$ are disjoint if and only if $A\subseteq\overline B$.`,
R`<p>(⇒) Assume $A\cap B=\emptyset$. Let $x\in A$. If $x\in B$, then $x\in A\cap B=\emptyset$, which is impossible. So $x\notin B$, and since $x\in U$, $x\in\overline B$. Hence $A\subseteq\overline B$.</p>
<p>(⇐) Assume $A\subseteq\overline B$. Suppose, for the sake of contradiction, that $A\cap B\neq\emptyset$, and let $x\in A\cap B$. Then $x\in A\subseteq\overline B$, so $x\notin B$; but also $x\in B$. Contradiction. So $A\cap B=\emptyset$, and $A$ and $B$ are disjoint. <span class="qed">□</span></p>`,[],
[[1,R`(⇒) Lets $x\in A$ and shows $x\notin B$`],[1,R`(⇒) Concludes $x\in\overline B$`],[1,R`(⇐) Assumes an element of $A\cap B$ and reaches a contradiction`],[1,R`(⇐) Concludes $A\cap B=\emptyset$`]]);

B('u3','Extra Lecture X1 (Leung), Exercises 1–2','quick',R`(a) Prove $(A\vee B)\Rightarrow C\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$ without a truth table. (b) Express $(A\wedge B)\Rightarrow C$, $A\Rightarrow(B\wedge C)$ and $A\Rightarrow(B\vee C)$ in terms of simpler implications.`,
R`<p>(a) $(A\vee B)\Rightarrow C\equiv\neg(A\vee B)\vee C$ (since $P\Rightarrow Q\equiv\neg P\vee Q$) $\equiv(\neg A\wedge\neg B)\vee C$ (De Morgan) $\equiv(\neg A\vee C)\wedge(\neg B\vee C)$ (Distributive) $\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$.</p>
<p>(b) $(A\wedge B)\Rightarrow C\equiv\neg A\vee\neg B\vee C\equiv(A\Rightarrow C)\vee(B\Rightarrow C)$.<br>$A\Rightarrow(B\wedge C)\equiv\neg A\vee(B\wedge C)\equiv(\neg A\vee B)\wedge(\neg A\vee C)\equiv(A\Rightarrow B)\wedge(A\Rightarrow C)$.<br>$A\Rightarrow(B\vee C)\equiv\neg A\vee B\vee C\equiv(\neg A\vee B)\vee(\neg A\vee C)\equiv(A\Rightarrow B)\vee(A\Rightarrow C)$.</p>
<p class="paper-note">Watch the first one: an “and” in the hypothesis becomes an “or” of implications. This is the logic behind proof by cases.</p>`);

B('u3','Extra Lecture X1 (Leung), Exercises 3 and 6','proof',R`Prove that each is a tautology (true in every row): (a) $\big[(A\Rightarrow B)\wedge(B\Rightarrow C)\big]\Rightarrow(A\Rightarrow C)$ (b) $\big[(A\Leftrightarrow B)\wedge(B\Leftrightarrow C)\big]\Rightarrow(A\Leftrightarrow C)$.`,
R`<p><b>(a)</b></p>`+TT(['$A$','$B$','$C$','$A\\Rightarrow B$','$B\\Rightarrow C$','$(A\\Rightarrow B)\\wedge(B\\Rightarrow C)$','$A\\Rightarrow C$','whole'],['T T T T T T T T','T T F T F F F T','T F T F T F T T','T F F F T F F T','F T T T T T T T','F T F T F F T T','F F T T T T T T','F F F T T T T T'])+R`<p>The final column is T in every row, so (a) is a tautology. (The whole implication could only fail in a row where $A\Rightarrow C$ is F, which means $A$ true and $C$ false: rows TTF and TFF. In both of those rows the hypothesis is F.)</p>
<p><b>(b)</b> The implication fails only if the hypothesis is true and $A\Leftrightarrow C$ is false. If $A\Leftrightarrow B$ and $B\Leftrightarrow C$ are both true, then $A$ and $B$ have the same truth value and $B$ and $C$ have the same truth value, so $A$ and $C$ have the same truth value and $A\Leftrightarrow C$ is true. So that row never occurs, and (b) is a tautology. (An 8-row table also works.) <span class="qed">□</span></p>`,[],
[[2,R`(a) Complete 8-row table with every final entry T`],[2,R`(b) Table or a correct argument that the hypothesis forces $A\Leftrightarrow C$`]]);

B('u3','Extra Lecture X1 (Leung), Exercise 5','quick',R`Negate each statement, then decide which is true: (a) If 7 is odd and $5\leq6$, then 24 is a perfect square. (b) If 7 is odd, then $5\leq6$ or 24 is a perfect square.`,
R`<p>(a) Negation: 7 is odd and $5\leq6$ and 24 is not a perfect square. This is true, so (a) is <b>false</b>.</p>
<p>(b) Negation: 7 is odd and $5\gt6$ and 24 is not a perfect square. This is false (since $5\gt6$ is false), so (b) is <b>true</b>.</p>
<p class="paper-note">The negation of an implication is an “and”, never another implication: $\neg(P\Rightarrow Q)\equiv P\wedge\neg Q$.</p>`);

B('u3','Extra Lecture X1 (Leung), Exercises 6–8','quick',R`For each, give the converse and contrapositive and say which of the three statements are true. (a) $\forall a,b\in\mathbb{R}$, if $a\lt b$ then $a\leq b$. (b) For $x\in\mathbb{R}$, if $|x|=3$ then $x^2=9$. (c) $\forall x\in\mathbb{R}$, if $x\gt0$ then $x^2\gt0$. (d) $\forall a,b\in\mathbb{R}$, if $ab=0$ then $a=0$. (e) $\forall x,y\in\mathbb{Z}$, if $x+y$ is odd then $x$ is odd or $y$ is odd.`,
R`<p>(a) Statement true. Converse “if $a\leq b$ then $a\lt b$”: false ($a=b=1$). Contrapositive “if $a\gt b$ then $a\geq b$”: true.</p>
<p>(b) Statement true. Converse “if $x^2=9$ then $|x|=3$”: true. Contrapositive “if $x^2\neq9$ then $|x|\neq3$”: true.</p>
<p>(c) Statement true. Converse “if $x^2\gt0$ then $x\gt0$”: false ($x=-1$). Contrapositive “if $x^2\leq0$ then $x\leq0$”: true.</p>
<p>(d) Statement false ($a=1$, $b=0$). Contrapositive “if $a\neq0$ then $ab\neq0$”: false (same example). Converse “if $a=0$ then $ab=0$”: true.</p>
<p>(e) Statement true: its contrapositive “if $x$ and $y$ are both even, then $x+y$ is even” is true ($2k+2\ell=2(k+\ell)$). Converse “if $x$ is odd or $y$ is odd, then $x+y$ is odd”: false ($x=y=1$).</p>
<p class="paper-note">A statement and its contrapositive always have the same truth value. The converse can go either way.</p>`);

B('u7','Extra Lecture X1 (Leung), Example 10','proof',R`Prove: for all integers $x$, $x$ is odd if and only if $x^2-1$ is a multiple of 4.`,
R`<p>Let $x\in\mathbb{Z}$.</p>
<p>(⇒) Assume $x$ is odd, so $x=2k+1$ for some $k\in\mathbb{Z}$. Then $x^2-1=4k^2+4k=4(k^2+k)$, and $k^2+k\in\mathbb{Z}$, so $4\mid(x^2-1)$.</p>
<p>(⇐) We prove the contrapositive: if $x$ is even, then $x^2-1$ is not a multiple of 4. Let $x=2k$. Then $x^2-1=4k^2-1=2(2k^2-1)+1$ is odd. An odd number is not a multiple of 4 (a multiple of 4 is $4m=2(2m)$, which is even). Hence $4\nmid(x^2-1)$. <span class="qed">□</span></p>`,[],
[[1,R`(⇒) $x=2k+1$ and $x^2-1=4(k^2+k)$`],[1,R`(⇐) States the contrapositive`],[1,R`(⇐) Shows $x^2-1$ is odd for even $x$`],[1,R`(⇐) Explains why an odd number is not a multiple of 4`]]);

B('u8','Extra Lecture X2 (Leung)','quick',R`$U=\{x\in\mathbb{Z}:0\leq x\leq10\}$, $A=\{0,1,4,9\}$, $B=\{1,3,5,7,9\}$. Find $A\cup B$, $|A\cup B|$, $A\cap B$, $\overline A$, $A-B$, $B-A$.`,
R`<p>$A\cup B=\{0,1,3,4,5,7,9\}$, so $|A\cup B|=7$. $\ A\cap B=\{1,9\}$. $\ \overline A=\{2,3,5,6,7,8,10\}$. $\ A-B=\{0,4\}$. $\ B-A=\{3,5,7\}$.</p>
<p class="paper-note">Write $A-B$, not $A\backslash B$, in this course. And keep $\cup,\cap$ (for sets) separate from $\vee,\wedge$ (for statements).</p>`);

B('u8','Extra Lecture X2 (Leung), subsets','quick',R`List all subsets of $S=\{1,2,3\}$. How many subsets does a set with $n$ elements have, and why?`,
R`<p>$\emptyset,\ \{1\},\ \{2\},\ \{3\},\ \{1,2\},\ \{1,3\},\ \{2,3\},\ \{1,2,3\}$: eight subsets, $2^3$.</p>
<p>In general a set with $|S|=n$ elements has $2^n$ subsets: building a subset means deciding, for each of the $n$ elements, “in” or “out”, which is 2 choices per element, so $2\times2\times\dots\times2=2^n$ subsets. Don't forget $\emptyset$ and $S$ itself.</p>`);

B('u8','Extra Lecture X2 (Leung), set difference','proof',R`For sets $A,B$ in a universe $U$, prove: (a) $A-B=A\cap\overline B$; (b) $A-B$, $B-A$ and $A\cap B$ are pairwise disjoint; (c) $(A-B)\cup(B-A)\cup(A\cap B)=A\cup B$.`,
R`<p><b>(a)</b> For any $x\in U$: $x\in A-B\iff(x\in A\wedge x\notin B)\iff(x\in A\wedge x\in\overline B)\iff x\in A\cap\overline B$.</p>
<p><b>(b)</b> An element of $A-B$ is not in $B$, so it is in neither $B-A$ nor $A\cap B$ (both are subsets of $B$). An element of $B-A$ is not in $A$, so it is not in $A\cap B$. Hence the three sets are pairwise disjoint.</p>
<p><b>(c)</b> (⊆) Each of the three sets is a subset of $A\cup B$, so their union is too. (⊇) Let $x\in A\cup B$. If $x\in A$ and $x\in B$, then $x\in A\cap B$. If $x\in A$ and $x\notin B$, then $x\in A-B$. If $x\notin A$, then $x\in B$ (as $x\in A\cup B$), so $x\in B-A$. In every case $x$ is in the union. <span class="qed">□</span></p>`,[],
[[1,R`(a) Chain of equivalences`],[1,R`(b) Explains why each pair has no common element`],[1,R`(c) (⊆)`],[1,R`(c) (⊇) with cases covering everything`]]);

B('u8','Extra Lecture X3 (Leung), Example 1','proof',R`Let $A=\{n\in\mathbb{N}:8\mid(n-5)\}$ and $B=\{4k+1:k\in\mathbb{Z}\}$. Prove $A\subseteq B$. Is $A=B$?`,
R`<p>Let $n\in A$. Then $n\in\mathbb{N}$ and $8\mid(n-5)$, so $n-5=8\ell$ for some $\ell\in\mathbb{Z}$. Then
$$n=8\ell+5=4(2\ell+1)+1,$$
and $2\ell+1\in\mathbb{Z}$, so $n\in B$ with $k=2\ell+1$. Hence $A\subseteq B$.</p>
<p>$A\neq B$: $1=4(0)+1\in B$, but $1-5=-4$ and $8\nmid-4$, so $1\notin A$. So $A\subsetneq B$. <span class="qed">□</span></p>`,[],
[[1,R`Lets $n\in A$ and unpacks $8\mid(n-5)$`],[1,R`Writes $n=4(2\ell+1)+1$`],[1,R`An element of $B$ not in $A$, both checks shown`]]);

B('u8','Extra Lecture X3 (Leung), Exercise','proof',R`Let $n\in\mathbb{Z}$ and $A=\{m\in\mathbb{Z}:3m\mid n\}$. Prove: if $\{-20,21\}\subseteq A$, then $\{10,-20,21\}\subsetneq A$.`,
R`<p>Assume $\{-20,21\}\subseteq A$. Then $3(-20)\mid n$ and $3(21)\mid n$, so $n=-60\ell$ and $n=63k$ for some $\ell,k\in\mathbb{Z}$.</p>
<p><b>$10\in A$:</b> $n=-60\ell=30(-2\ell)=3(10)(-2\ell)$, so $3(10)\mid n$ and $10\in A$. Together with $-20,21\in A$, this gives $\{10,-20,21\}\subseteq A$.</p>
<p><b>Proper:</b> $n=63k=3(7)(3k)$, so $3(7)\mid n$ and $7\in A$. Since $7\notin\{10,-20,21\}$, the subset is proper: $\{10,-20,21\}\subsetneq A$. <span class="qed">□</span></p>
<p class="paper-note">$n$ is given to you, so you cannot choose it. Every claim must follow from the assumption alone.</p>`,[],
[[1,R`Unpacks both memberships as divisibilities`],[1,R`Shows $30\mid n$, so $10\in A$`],[1,R`Concludes $\{10,-20,21\}\subseteq A$`],[1,R`Finds an extra element of $A$ (such as 7) to make it proper`]]);

/* ---------- Old MATH 135 practice set (same chapters, earlier course version) ---------- */
B('u7','Old MATH 135 practice #7','proof',R`Prove: for all integers $n$, $2\mid(n^4-3)$ if and only if $4\mid(n^2+3)$.`,
R`<p>Let $n\in\mathbb{Z}$. We show both sides are true exactly when $n$ is odd.</p>
<p>(⇒) Assume $2\mid(n^4-3)$. Then $n$ is odd: if $n=2k$, then $n^4-3=2(8k^4-2)+1$ is odd, a contradiction. So $n=2k+1$, and $n^2=4(k^2+k)+1$. Hence $n^2+3=4(k^2+k+1)$, and $4\mid(n^2+3)$.</p>
<p>(⇐) Assume $4\mid(n^2+3)$. Then $n$ is odd: if $n=2k$, then $n^2+3=4k^2+3$, and since $4\mid4k^2$, Divisibility of Integer Combinations would give $4\mid3$, which is false. So $n$ is odd, so $n^4$ is odd (a product of odd numbers), and $n^4-3$ is odd minus odd, which is even: $2\mid(n^4-3)$. <span class="qed">□</span></p>`,[R`Find the parity of $n$ that each side forces.`],
[[1,R`(⇒) Shows the hypothesis forces $n$ odd`],[1,R`(⇒) $n^2+3=4(\text{integer})$`],[1,R`(⇐) Shows the hypothesis forces $n$ odd (DIC to $4\mid3$)`],[1,R`(⇐) Concludes $n^4-3$ is even`]]);

B('u8','Old MATH 135 practice #17','proof',R`Let $A$ be the set of even integers and $B$ the set of multiples of 4. Describe $A-B$ and prove your answer.`,
R`<p>Claim: $A-B=\{4k+2:k\in\mathbb{Z}\}$.</p>
<p>(⊆) Let $x\in A-B$. Then $x=2m$ for some $m\in\mathbb{Z}$, and $4\nmid x$. If $m$ were even, $m=2j$, then $x=4j$ and $4\mid x$, a contradiction. So $m$ is odd, $m=2k+1$, and $x=4k+2$.</p>
<p>(⊇) Let $x=4k+2$ with $k\in\mathbb{Z}$. Then $x=2(2k+1)$ is even, so $x\in A$. If $4\mid x$, then since $4\mid4k$, Divisibility of Integer Combinations gives $4\mid(x-4k)=2$, which is false. So $x\notin B$, and $x\in A-B$. <span class="qed">□</span></p>`,[],
[[1,R`States the set $\{4k+2:k\in\mathbb{Z}\}$`],[1,R`(⊆) Shows $m$ must be odd`],[1,R`(⊇) Shows $x$ even`],[1,R`(⊇) Shows $4\nmid x$`]]);

B('u10','Old MATH 135 practice #26 (find the error)','quick',R`Find the error in each “proof”. (a) Claim: for all $n\in\mathbb{N}$, $n=n+1$. “Assume $k=k+1$. Adding 1 to both sides, $k+1=k+2$. So $P(k)\Rightarrow P(k+1)$, and by induction the claim holds.” (b) Claim: for all $n\in\mathbb{N}$, $2^n\geq n^2$. “Base case: $2^1\geq1$. Assume $2^k\geq k^2$. Then $2^{k+1}=2\cdot2^k\geq2k^2\geq(k+1)^2$. Done by POMI.”`,
R`<p>(a) There is no base case, and none exists: $P(1)$ says $1=2$, which is false. A correct inductive step is worthless without a true base case.</p>
<p>(b) The step uses $2k^2\geq(k+1)^2$, which is false for $k=2$ ($8\lt9$). The claim itself is false at $n=3$ ($8\lt9$). The claim fails at $n=3$ and holds again from $n=4$ on, so a correct proof uses base case $n=4$ and an inductive step for $k\geq4$, where $2k^2\geq(k+1)^2$ really is true.</p>
<p class="paper-note">Every inequality in an inductive step must hold for every $k$ the step covers. Check the smallest $k$ by hand.</p>`);

B('u8','Old MATH 135 practice #35, #44','quick',R`(a) Give sets $A,B,C$ with $B\neq C$ but $B-A=C-A$. (b) Prove that if $S\cap T=S$ then $S\subseteq T$. Is the converse true?`,
R`<p>(a) $A=\{1\}$, $B=\{1\}$, $C=\emptyset$: $B-A=\emptyset=C-A$, but $B\neq C$.</p>
<p>(b) Assume $S\cap T=S$ and let $x\in S$. Then $x\in S\cap T$, so $x\in T$. Hence $S\subseteq T$. The converse is also true: if $S\subseteq T$, then $S\cap T\subseteq S$ always, and every $x\in S$ is in $T$, so $x\in S\cap T$; so $S\cap T=S$.</p>`);

B('u3','Old MATH 135 practice #36','quick',R`Is $A\Rightarrow\neg B$ logically equivalent to $\neg(A\Rightarrow B)$?`,
R`<p><b>No.</b> $\neg(A\Rightarrow B)\equiv A\wedge\neg B$. In the row $A$ false, $B$ true: $A\Rightarrow\neg B$ is true (false hypothesis), but $A\wedge\neg B$ is false. One row where they differ is enough.</p>
<p class="paper-note">A common slip: “not (if $A$ then $B$)” is not “if $A$ then not $B$”.</p>`);

B('u5','Old MATH 135 practice #41, #42','proof',R`Let $a,b,c\in\mathbb{Z}$. (a) Prove the converse of DIC: if $a\mid(bx+cy)$ for all integers $x,y$, then $a\mid b$ and $a\mid c$. (b) True or false: $a\mid b$ if and only if $ac\mid bc$.`,
R`<p><b>(a)</b> Assume $a\mid(bx+cy)$ for all $x,y\in\mathbb{Z}$. Taking $x=1$, $y=0$ gives $a\mid b$. Taking $x=0$, $y=1$ gives $a\mid c$.</p>
<p><b>(b) False.</b> The (⇒) direction is true: if $b=ka$ then $bc=k(ac)$. But (⇐) fails when $c=0$: take $a=2$, $b=1$, $c=0$. Then $ac=0$ and $bc=0$, and $0\mid0$ (since $0=1\cdot0$), but $2\nmid1$. (For $c\neq0$ the biconditional is true: $bc=k(ac)$ gives $b=ka$ after dividing by $c$.) <span class="qed">□</span></p>`,[R`For (a), the hypothesis holds for ALL $x,y$, so pick convenient ones.`],
[[1,R`(a) Chooses $x=1,y=0$ and $x=0,y=1$`],[1,R`(b) Proves the true direction`],[2,R`(b) Counterexample with $c=0$, checking $0\mid0$ and $2\nmid1$`]]);

B('u5','Old MATH 135 practice #40 (style)','quick',R`True or false? (a) $\forall a\in\mathbb{Z},\ \exists b\in\mathbb{Z},\ a\mid b$ (b) $\exists a\in\mathbb{Z},\ \forall b\in\mathbb{Z},\ a\mid b$ (c) $\exists b\in\mathbb{Z},\ \forall a\in\mathbb{Z},\ a\mid b$ (d) $\forall a\in\mathbb{Z},\ \forall b\in\mathbb{Z},\ a\mid b$`,
R`<p>(a) True: given $a$, take $b=0$ (or $b=a$). (b) True: $a=1$ divides everything. (c) True: $b=0$, since $0=0\cdot a$ for every $a$. (d) False: $a=2$, $b=1$.</p>
<p class="paper-note">$a\mid0$ for every integer $a$, including $0\mid0$. Zero is the most-forgotten example in quantifier questions.</p>`);

B('u7','Old MATH 135 practice #23','proof',R`Prove that there is a unique real number $x$ with $x^2-6x+9=0$.`,
R`<p><b>Existence.</b> $x=3$: $9-18+9=0$.</p>
<p><b>Uniqueness.</b> Suppose $x\in\mathbb{R}$ satisfies $x^2-6x+9=0$. Then $(x-3)^2=0$, so $x-3=0$ and $x=3$. Hence every solution equals 3. <span class="qed">□</span></p>`,[],
[[1,R`Existence with the check`],[1,R`Uniqueness: assumes a solution and factors`],[1,R`Concludes it must equal 3`]]);
})();
