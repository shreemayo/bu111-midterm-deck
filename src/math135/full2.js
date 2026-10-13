/* Full exam-format write-ups: divisibility, contrapositive, contradiction (units 5–6). */
(function(){
const F=(s,a,r)=>{FULL[s]={a,r};};

F('Course notes 3.3.P1',R`<p><b>(a)</b> Let $k$ be an odd integer, so $k=2m+1$ for some $m\in\mathbb{Z}$. Then $4k+7=8m+4+7=8m+11=2(4m+5)+1$. Since $4m+5\in\mathbb{Z}$, $4k+7$ is odd.</p>
<p><b>(b)</b> With $k=2m+1$ as above, $k^2+1=4m^2+4m+2=2(2m^2+2m+1)$. Since $2m^2+2m+1\in\mathbb{Z}$, $k^2+1$ is even.</p>
<p><b>(c)</b> Let $a,b\in\mathbb{Z}$ and assume $ab=4$. Factor:
$$(a-b)^3-9(a-b)=(a-b)\big((a-b)^2-9\big)=(a-b)(a-b-3)(a-b+3).$$
Since $a,b$ are integers with $ab=4$, $a$ divides 4, so $(a,b)$ is one of $(1,4),(2,2),(4,1),(-1,-4),(-2,-2),(-4,-1)$. Then $a-b$ is $-3,0,3,3,0,-3$ respectively. In every case one of the three factors is 0, so $(a-b)^3-9(a-b)=0$.</p>
<p><b>(d)</b> Let $a,b\in\mathbb{N}$. Then
$$a^2(b+1)+b^2(a+1)=ab(a+b)+a^2+b^2.$$
Since $a,b\geq1$, $a+b\geq2$ and $ab\gt0$, so $ab(a+b)\geq2ab$. Also $a^2+b^2-2ab=(a-b)^2\geq0$, so $a^2+b^2\geq2ab$. Adding, $a^2(b+1)+b^2(a+1)\geq4ab$. <span class="qed">□</span></p>`,
[[1,R`(a) $k=2m+1$ and $4k+7=2(4m+5)+1$`],[1,R`(b) $k^2+1=2(\text{integer})$`],[1,R`(c) Factors and checks every integer pair with $ab=4$`],[1,R`(d) Splits the left side and bounds both parts by $2ab$`]]);

F('Course notes 3.3.P2',R`<p>Let $a,b,c,d\in\mathbb{N}$ and assume $\tfrac ab\lt\tfrac cd$. Multiplying by $bd\gt0$ gives $ad\lt bc$, so $bc-ad\gt0$.</p>
<p>Left inequality:
$$\frac{a+c}{b+d}-\frac ab=\frac{b(a+c)-a(b+d)}{b(b+d)}=\frac{bc-ad}{b(b+d)}\gt0,$$
since the numerator and denominator are positive. So $\tfrac ab\lt\tfrac{a+c}{b+d}$.</p>
<p>Right inequality:
$$\frac cd-\frac{a+c}{b+d}=\frac{c(b+d)-d(a+c)}{d(b+d)}=\frac{bc-ad}{d(b+d)}\gt0.$$
So $\tfrac{a+c}{b+d}\lt\tfrac cd$. <span class="qed">□</span></p>`,
[[1,R`Turns the hypothesis into $ad\lt bc$, using $bd\gt0$`],[1,R`Left inequality by subtracting and simplifying`],[1,R`Right inequality by subtracting and simplifying`],[1,R`Justifies the signs of numerators and denominators`]]);

F('Course notes 3.3.P3',R`<p>Let $n\in\mathbb{Z}$ and assume $1-n^2\gt0$. Then $n^2\lt1$. Since $n$ is an integer, $n^2$ is a non-negative integer less than 1, so $n^2=0$ and $n=0$. Then $3n-2=-2=2(-1)$, and since $-1\in\mathbb{Z}$, $3n-2$ is even. <span class="qed">□</span></p>`,
[[1,R`Assumes the hypothesis and gets $n^2\lt1$`],[1,R`Uses $n\in\mathbb{Z}$ to conclude $n=0$`],[1,R`Shows $3n-2=2(-1)$`]]);

F('Course notes 3.4.P1',R`<p>Let $a,b\in\mathbb{Z}$ and assume $a\mid(2b+3)$ and $a\mid(3b+5)$. By Divisibility of Integer Combinations with $x=-39$ and $y=26$,
$$a\mid\big(-39(2b+3)+26(3b+5)\big).$$
Now $-39(2b+3)+26(3b+5)=-78b-117+78b+130=13$. Hence $a\mid13$. <span class="qed">□</span></p>
<p class="paper-note">Also fine: $x=-3$, $y=2$ gives $a\mid1$, and then $1\mid13$ with Transitivity of Divisibility gives $a\mid13$. Choose coefficients that cancel the $b$ terms.</p>`,
[[1,R`Assumes both divisibilities`],[1,R`Chooses coefficients that cancel the $b$ terms`],[1,R`Computes the combination ($13$, or $1$ then TD)`],[1,R`Cites DIC (and TD if used) by name`]]);

F('Course notes 3.4.P2',R`<p>Let $n$ be an odd integer, so $n=2k+1$ for some $k\in\mathbb{Z}$. Then
$$n^2-1=4k^2+4k=4k(k+1).$$
We show $k(k+1)$ is even. If $k$ is even, $k=2j$ and $k(k+1)=2\big(j(k+1)\big)$. If $k$ is odd, $k+1=2j$ and $k(k+1)=2(kj)$. Either way $k(k+1)=2m$ for some $m\in\mathbb{Z}$. Hence $n^2-1=4(2m)=8m$, so $8\mid(n^2-1)$. <span class="qed">□</span></p>`,
[[1,R`$n=2k+1$`],[1,R`$n^2-1=4k(k+1)$`],[1,R`Proves $k(k+1)$ is even with two cases`],[1,R`Writes $n^2-1=8m$ with $m$ an integer`]]);

F('Course notes 3.4.P3',R`<p>Let $a,b,c,d\in\mathbb{Z}$ and assume $a\mid b$, $b\mid c$ and $c\mid d$. Since $a\mid b$ and $b\mid c$, Transitivity of Divisibility gives $a\mid c$. Since $a\mid c$ and $c\mid d$, Transitivity of Divisibility again gives $a\mid d$. <span class="qed">□</span></p>`,
[[1,R`Applies TD to $a\mid b$ and $b\mid c$`],[1,R`Applies TD again to reach $a\mid d$`]]);

F('Lecture 6',R`<p><b>(a)</b> Let $m\in\mathbb{Z}$ and assume $14\mid m$. Then $m=14k$ for some $k\in\mathbb{Z}$, so $m=7(2k)$. Since $2k\in\mathbb{Z}$, $7\mid m$.</p>
<p><b>(b)</b> Let $a,b,c\in\mathbb{Z}$ and assume $a\mid b$ or $a\mid c$.</p>
<p>Case 1: $a\mid b$. Then $b=ka$ for some $k\in\mathbb{Z}$, so $bc=(kc)a$ with $kc\in\mathbb{Z}$. Hence $a\mid bc$.</p>
<p>Case 2: $a\mid c$. Then $c=\ell a$ for some $\ell\in\mathbb{Z}$, so $bc=(b\ell)a$ with $b\ell\in\mathbb{Z}$. Hence $a\mid bc$.</p>
<p>In both cases $a\mid bc$. <span class="qed">□</span></p>`,
[[1,R`(a) $m=14k=7(2k)$`],[1,R`(b) Two cases from the “or” in the hypothesis`],[1,R`(b) Each case writes $bc=(\text{integer})\cdot a$`]]);

F('OCE.4',R`<p><b>(a)</b> The negation of “If $A$ then $B$” is “$A$ and not $B$”: $c\neq2$ and $d$ is odd and $\dfrac{3cd+15c-6d-30}{c-2}$ is not an even integer.</p>
<p><b>(b)</b> Let $c,d\in\mathbb{Z}$. Assume $c\neq2$ and $d$ is odd, so $d=2k+1$ for some $k\in\mathbb{Z}$. Factoring the numerator by grouping,
$$3cd+15c-6d-30=3d(c-2)+15(c-2)=(c-2)(3d+15).$$
Since $c-2\neq0$,
$$\frac{3cd+15c-6d-30}{c-2}=3d+15=3(2k+1)+15=6k+18=2(3k+9).$$
Since $3k+9\in\mathbb{Z}$, the quotient is an even integer. <span class="qed">□</span></p>`,
[[1,R`(a) Negation as hypothesis AND not-conclusion`],[1,R`(b) Factors the numerator as $(c-2)(3d+15)$`],[1,R`(b) Cancels using $c\neq2$`],[1,R`(b) Writes $2(\text{integer})$`]]);

F('OCE.6a, 6b',R`<p><b>(a) True.</b> Let $x,y,z,w\in\mathbb{Z}$ and assume $x\mid y$ and $z\mid w$. Then $y=kx$ and $w=\ell z$ for some $k,\ell\in\mathbb{Z}$. So $yw=(kx)(\ell z)=(k\ell)(xz)$. Since $k\ell\in\mathbb{Z}$, $xz\mid yw$.</p>
<p><b>(b) False.</b> Take $m=8$ and $n=p=q=2$. Then $npq=8$ and $8\mid8$, so the hypothesis holds. But $8\nmid2$, so $m$ divides none of $n,p,q$, and the conclusion fails.</p>`,
[[2,R`(a) Definitions with different letters $k,\ell$, then $yw=(k\ell)(xz)$`],[2,R`(b) Counterexample with the hypothesis checked true and the conclusion checked false`]]);

F('OCE.7b',R`<p>Let $p\in\mathbb{Z}$ and assume $2\mid(5p-p^2+4)$. We show $2\mid p$ or $2\mid(5-p)$.</p>
<p>Case 1: $p$ is even. Then $2\mid p$.</p>
<p>Case 2: $p$ is odd, so $p=2k+1$ for some $k\in\mathbb{Z}$. Then $5-p=4-2k=2(2-k)$, so $2\mid(5-p)$.</p>
<p>In both cases the conclusion holds. <span class="qed">□</span></p>
<p class="paper-note">The hypothesis was never used: the conclusion is true for every integer, so the implication is true. That is allowed, and worth noticing.</p>`,
[[1,R`Sets up the implication (assumes the hypothesis or notes it is not needed)`],[1,R`Case $p$ even`],[1,R`Case $p$ odd: $5-p=2(2-k)$`]]);

F('Assignment W3 Q3',R`<p>Let $p,q,r\in\mathbb{Z}$. Write $A$: $p^2q\mid(r^2-q)$, $B$: $pq\mid\big(q(7+5r)-7r^2\big)$, $C$: $pq^3\mid qr$. The statement is $(A\wedge\neg B)\Rightarrow\neg C$, whose contrapositive is $C\Rightarrow\neg(A\wedge\neg B)\equiv C\Rightarrow(\neg A\vee B)$, which is equivalent to $(A\wedge C)\Rightarrow B$. So we prove: if $p^2q\mid(r^2-q)$ and $pq^3\mid qr$, then $pq\mid\big(q(7+5r)-7r^2\big)$.</p>
<p>Assume $p^2q\mid(r^2-q)$ and $pq^3\mid qr$. Since $p^2q=p(pq)$, we have $pq\mid p^2q$, so by Transitivity of Divisibility $pq\mid(r^2-q)$. Since $pq^3=(pq)q^2$, we have $pq\mid pq^3$, so by Transitivity of Divisibility $pq\mid qr$. Now
$$q(7+5r)-7r^2=7q+5qr-7r^2=-7(r^2-q)+5(qr).$$
By Divisibility of Integer Combinations with $x=-7$ and $y=5$, $pq\mid\big(q(7+5r)-7r^2\big)$. Hence the original statement is true. <span class="qed">□</span></p>`,
[[1,R`Identifies the form and an equivalent statement, $(A\wedge C)\Rightarrow B$`],[1,R`$pq\mid p^2q$ and TD give $pq\mid(r^2-q)$`],[1,R`$pq\mid pq^3$ and TD give $pq\mid qr$`],[1,R`Rewrites the target as $-7(r^2-q)+5(qr)$`],[1,R`Cites DIC and concludes`]]);

F('Assignment W3 Q4',R`<p><b>(a) True.</b> Let $x\in\mathbb{Z}$ and assume $x\in F$, so $42\mid(x+18)$. Since $3\mid42$, Transitivity of Divisibility gives $3\mid(x+18)$. Since also $3\mid18$, Divisibility of Integer Combinations gives $3\mid\big((x+18)-18\big)=x$, so $x=3k$ for some $k\in\mathbb{Z}$ and $x\in K$. Since $7\mid42$, Transitivity of Divisibility gives $7\mid(x+18)$, so $x\in P$. Hence $x\in K\cap P$.</p>
<p><b>(b) False.</b> Take $x=3$. Then $3=3(1)\in K$, and $3+18=21=7(3)$, so $3\in P$. So $3\in K\cap P$. But $42\nmid21$ (since $0\lt21\lt42$), so $3\notin F$. The hypothesis $3\notin F$ is true and the conclusion $3\notin K\cap P$ is false.</p>`,
[[1,R`(a) TD to get $3\mid(x+18)$`],[1,R`(a) DIC to get $3\mid x$`],[1,R`(a) TD to get $7\mid(x+18)$`],[2,R`(b) Counterexample $x=3$ checked in $K$, in $P$, and not in $F$`]]);

F('Assignment W3 Q5',R`<p><b>(a)</b> Take $s=3456$, which satisfies $3000\leq s\leq4000$. Since $3456=2\cdot12^3$,
$$(2s)^2=4s^2=4\cdot4\cdot12^6=2\cdot8\cdot12^6=2\big(2\cdot12^2\big)^3=2\cdot288^3.$$
So $(2s)^2\in K$, and with $u=288\in\mathbb{Z}$ it equals $2u^3$, so it is in $L$. Hence $K\cap L\neq\emptyset$: the sets are not disjoint.</p>
<p><b>(b) True.</b> Suppose $n\in K\cap L$, so $n=4s^2=2u^3$ with $3000\leq s\leq4000$ and $u\in\mathbb{Z}$. Then $u^3=2s^2$ is even, so $u$ is even (an odd number cubed is odd); write $u=2v$. Then $8v^3=2s^2$, so $s^2=4v^3$ is even and $s$ is even; write $s=2w$. Then $4w^2=4v^3$, so $v^3=w^2$ is a perfect square. By the given fact, $v=t^2$ for some integer $t\geq0$. Then $w^2=t^6$, so $w=\pm t^3$, and since $s=2w\gt0$, $s=2t^3$. Now $3000\leq2t^3\leq4000$ gives $1500\leq t^3\leq2000$. Since $11^3=1331$, $12^3=1728$ and $13^3=2197$, $t=12$ and $s=3456$. Different $s$ in the range give different $(2s)^2$, so $K\cap L$ has exactly one element. <span class="qed">□</span></p>`,
[[2,R`(a) An explicit common element with both forms verified`],[1,R`(b) Shows $u$ even, then $s$ even`],[1,R`(b) Reduces to $v^3=w^2$ and applies the given fact`],[1,R`(b) Bounds $t^3$ and finds only $t=12$`]]);

F('Sample Midterm SM.12',R`<p><b>(a) True.</b> Let $a,b\in\mathbb{Z}$ and assume $a\mid(b+2)$ and $a\mid(b+7)$. By Divisibility of Integer Combinations with $x=-1$ and $y=1$, $a\mid\big((b+7)-(b+2)\big)=5$. Since $5\mid10$, Transitivity of Divisibility gives $a\mid10$.</p>
<p><b>(b) False.</b> Take $a=3$, $b=1$, $c=1$. Then $2b+7c=9$ and $3\mid9$, so the hypothesis holds. But $2b=2$ and $3\nmid2$, so the conclusion “$a\mid2b$ and $a\mid7c$” is false.</p>`,
[[2,R`(a) DIC to $a\mid5$, then TD (or DIC straight to 10)`],[2,R`(b) Counterexample with every check written out`]]);

F('Fall 2024 Q6',R`<p><b>(a) False.</b> Take $a=3$ and $b=2$. Then $3\mid3$, so the hypothesis holds. But $3\nmid2$ and $2\nmid3$, so the conclusion “$3\mid b$ or $b\mid a$” is false.</p>
<p><b>(b) True.</b> Let $a,b\in\mathbb{Z}$. We prove the contrapositive: if $3\mid b$ and $b\mid a$, then $3\mid a$. Assume $3\mid b$ and $b\mid a$. By Transitivity of Divisibility, $3\mid a$. Since the contrapositive is true, the original statement is true. <span class="qed">□</span></p>`,
[[2,R`(a) Counterexample: hypothesis true and both parts of the conclusion false`],[1,R`(b) States the contrapositive correctly (the “or” becomes “and”)`],[1,R`(b) TD finishes, with the conclusion about the original statement`]]);

F('Fall 2025 Q14',R`<p>Let $m\in\mathbb{Z}$ and assume there is a natural number $b$ with $b^3=m-8$. Then
$$m=b^3+8=(b+2)(b^2-2b+4).$$
Since $b\geq1$, $b+2\geq3\gt1$. Also $b^2-2b+4=(b-1)^2+3\geq3\gt1$. So $m\geq9$, and $b+2$ is a positive divisor of $m$ with $1\lt b+2\lt(b+2)(b^2-2b+4)=m$, because the second factor is greater than 1. A number with a positive divisor other than 1 and itself is not prime, so $m$ is not prime. <span class="qed">□</span></p>`,
[[1,R`Writes $m=b^3+8$ and factors`],[1,R`Shows $b+2\gt1$`],[1,R`Shows $b^2-2b+4\gt1$ by completing the square`],[1,R`Concludes $m$ has a divisor strictly between 1 and $m$, so it is not prime`]]);

F('Course notes 3.5.P1',R`<p>Let $x,y\in\mathbb{R}$. We prove the contrapositive: if $x\geq3$ and $y\geq-2$, then $xy+2x-3y-6\geq0$.</p>
<p>Assume $x\geq3$ and $y\geq-2$. Then $x-3\geq0$ and $y+2\geq0$, so
$$xy+2x-3y-6=(x-3)(y+2)\geq0,$$
as a product of non-negative numbers. Since the contrapositive is true, the original statement is true. <span class="qed">□</span></p>`,
[[1,R`Correct contrapositive (“or” becomes “and”, $\lt$ becomes $\geq$)`],[1,R`Factors as $(x-3)(y+2)$`],[1,R`Product of non-negatives is non-negative; concludes about the original`]]);

F('Course notes 3.5.P2–P3',R`<p><b>(a)</b> Let $x,y\in\mathbb{Z}$. We prove the contrapositive: if $x\neq0$ and $y\neq0$, then $xy\neq0$. Assume $x\neq0$ and $y\neq0$. Since they are integers, $|x|\geq1$ and $|y|\geq1$, so $|xy|=|x||y|\geq1$ and $xy\neq0$.</p>
<p><b>(b)</b> Let $n\in\mathbb{N}$. We prove the contrapositive: if $n$ is even, then $n^2+3n+5$ is odd. Assume $n=2k$ for some $k\in\mathbb{Z}$. Then $n^2+3n+5=4k^2+6k+5=2(2k^2+3k+2)+1$, and since $2k^2+3k+2\in\mathbb{Z}$, it is odd. <span class="qed">□</span></p>`,
[[1,R`(a) States the contrapositive`],[1,R`(a) Uses $|x|,|y|\geq1$ for non-zero integers`],[1,R`(b) States the contrapositive`],[1,R`(b) Writes $2(\text{integer})+1$`]]);

F('Course notes 3.5.P4',R`<p>Let $x\in\mathbb{R}$. We prove the contrapositive: if $x\geq0.4$, then $x^5+4x^2\geq1-x$.</p>
<p>Assume $x\geq0.4$. Since $x\gt0$, $x^5\gt0$ and $4x^2\geq4(0.4)^2=0.64$. So
$$x^5+4x^2+x\gt0+0.64+0.4=1.04\gt1,$$
which gives $x^5+4x^2\gt1-x$, and in particular $x^5+4x^2\geq1-x$. Since the contrapositive is true, the original statement is true. <span class="qed">□</span></p>`,
[[1,R`Contrapositive with $\geq$ correctly negating $\lt$`],[1,R`Bounds each term using $x\geq0.4\gt0$`],[1,R`Adds to get more than 1 and concludes`]]);

F('Course notes 3.5.P5 · Lecture 7 Ex 2',R`<p>Let $a,b\in\mathbb{R}$. We prove the contrapositive: if $a$ and $b$ are both rational, then $ab$ is rational.</p>
<p>Assume $a=\tfrac pq$ and $b=\tfrac rs$ with $p,q,r,s\in\mathbb{Z}$ and $q,s\neq0$. Then $ab=\tfrac{pr}{qs}$, where $pr,qs\in\mathbb{Z}$ and $qs\neq0$ because $q\neq0$ and $s\neq0$. So $ab$ is rational. Since the contrapositive is true, the original statement is true. <span class="qed">□</span></p>`,
[[1,R`Contrapositive: “$a$ or $b$ irrational” negates to “both rational”`],[1,R`Writes $a,b$ as fractions with non-zero denominators`],[1,R`$ab=\tfrac{pr}{qs}$ with $qs\neq0$`]]);

F('Lecture 7, Ex 1 and Homework',R`<p><b>(a)</b> Let $x\in\mathbb{Z}$. We prove the contrapositive: if $x$ is even, then $x^2+4x-2$ is even. Assume $x=2k$ with $k\in\mathbb{Z}$. Then $x^2+4x-2=4k^2+8k-2=2(2k^2+4k-1)$, and $2k^2+4k-1\in\mathbb{Z}$, so it is even.</p>
<p><b>(b)</b> Let $x\in\mathbb{R}$. We prove the contrapositive: if $x\geq1.1$, then $x^3+7x^2\geq9$. Assume $x\geq1.1$. Since $x\gt0$, $x^3\geq1.331$ and $x^2\geq1.21$, so $7x^2\geq8.47$. Hence $x^3+7x^2\geq9.801\geq9$. <span class="qed">□</span></p>`,
[[1,R`(a) Contrapositive`],[1,R`(a) $2(\text{integer})$`],[1,R`(b) Contrapositive`],[1,R`(b) Bounds both terms and sums to at least 9`]]);

F('Lecture 7, Ex 3',R`<p>Let $x\in\mathbb{R}$ and assume $x^2-7x+12\geq0$, that is, $(x-3)(x-4)\geq0$. We prove “$x\leq3$ or $x\geq4$” by elimination: we also assume $x\gt3$ (the negation of $x\leq3$) and show $x\geq4$.</p>
<p>Since $x\gt3$, $x-3\gt0$. Dividing $(x-3)(x-4)\geq0$ by the positive number $x-3$ gives $x-4\geq0$, so $x\geq4$. Hence $x\leq3$ or $x\geq4$. <span class="qed">□</span></p>
<p class="paper-note">The method of elimination uses $A\Rightarrow(B\vee C)\equiv(A\wedge\neg B)\Rightarrow C$.</p>`,
[[1,R`Factors the quadratic`],[1,R`Elimination: assumes the hypothesis and $x\gt3$`],[1,R`Divides by $x-3\gt0$ to get $x\geq4$`]]);

F('Course notes 3.6.P1',R`<p>Suppose, for the sake of contradiction, that there exist $x,y\in\mathbb{Z}$ with $2x+4y=3$. Then $3=2(x+2y)$, and since $x+2y\in\mathbb{Z}$, 3 is even. But $3=2(1)+1$ is odd, and no integer is both even and odd. This is a contradiction, so no such integers exist. <span class="qed">□</span></p>`,
[[1,R`Assumes such integers exist (contradiction set-up)`],[1,R`Writes $3=2(x+2y)$, so 3 is even`],[1,R`States the contradiction and concludes`]]);

F('Course notes 3.6.P3',R`<p>Suppose, for the sake of contradiction, that $\sqrt[3]2$ is rational. Then $\sqrt[3]2=\tfrac ab$ for some $a,b\in\mathbb{Z}$ with $b\gt0$, where the fraction is in lowest terms (no integer greater than 1 divides both $a$ and $b$). Cubing, $a^3=2b^3$, so $a^3$ is even.</p>
<p>Then $a$ is even: if $a$ were odd, say $a=2k+1$, then $a^3=8k^3+12k^2+6k+1=2(4k^3+6k^2+3k)+1$ would be odd. Write $a=2c$ with $c\in\mathbb{Z}$. Then $8c^3=2b^3$, so $b^3=4c^3=2(2c^3)$ is even, and by the same argument $b$ is even.</p>
<p>So 2 divides both $a$ and $b$, contradicting lowest terms. Hence $\sqrt[3]2$ is irrational. <span class="qed">□</span></p>`,
[[1,R`Assumes rational, in lowest terms`],[1,R`Gets $a^3=2b^3$, so $a^3$ is even`],[1,R`Justifies “$a^3$ even implies $a$ even”`],[1,R`Shows $b$ is even too`],[1,R`Contradiction with lowest terms; conclusion`]]);

F('Lecture 8, Ex 1–3',R`<p><b>(a)</b> Suppose, for the sake of contradiction, that $N$ is the greatest positive integer. Then $N+1$ is a positive integer and $N+1\gt N$, contradicting that $N$ is the greatest. So there is no greatest positive integer.</p>
<p><b>(b)</b> Let $a,b\in\mathbb{Z}$ with $a\geq2$. Suppose, for the sake of contradiction, that $a\mid b$ and $a\mid(b+1)$. By Divisibility of Integer Combinations, $a\mid\big((b+1)-b\big)=1$, so $1=ka$ for some $k\in\mathbb{Z}$. Since $a\gt0$ and $1\gt0$, $k\gt0$, so $k\geq1$ and $ka\geq a\geq2\gt1$. This is a contradiction, so $a\nmid b$ or $a\nmid(b+1)$.</p>
<p><b>(c)</b> Suppose, for the sake of contradiction, that $\sqrt2=\tfrac ab$ with $a,b\in\mathbb{Z}$, $b\gt0$, in lowest terms. Then $a^2=2b^2$, so $a^2$ is even, so $a$ is even (an odd number squared is odd). Write $a=2c$: $4c^2=2b^2$, so $b^2=2c^2$ is even and $b$ is even. Then 2 divides both $a$ and $b$, a contradiction. Hence $\sqrt2$ is irrational. <span class="qed">□</span></p>`,
[[1,R`(a) Contradiction using $N+1$`],[1,R`(b) Assumes the negation of the “or”: $a\mid b$ and $a\mid(b+1)$`],[1,R`(b) DIC gives $a\mid1$, contradicting $a\geq2$`],[2,R`(c) Complete lowest-terms argument`]]);

F('Extra Proof Practice EPM.4, EPM.8',R`<p><b>(a)</b> Let $r$ be irrational. Then $r\neq0$ (0 is rational), so $\tfrac1r$ is defined. Suppose, for the sake of contradiction, that $\tfrac1r$ is rational: $\tfrac1r=\tfrac pq$ with $p,q\in\mathbb{Z}$, $q\neq0$. Since $\tfrac1r\neq0$, $p\neq0$. Then $r=\tfrac qp$ with $p\neq0$, so $r$ is rational, a contradiction. Hence $\tfrac1r$ is irrational.</p>
<p><b>(b)</b> Let $a,b,c\in\mathbb{Z}$. Assume $a\nmid b$ and $a\mid(b+c)$. Suppose, for the sake of contradiction, that $a\mid c$. By Divisibility of Integer Combinations, $a\mid\big((b+c)-c\big)=b$, contradicting $a\nmid b$. Hence $a\nmid c$. <span class="qed">□</span></p>`,
[[1,R`(a) Notes $r\neq0$, so $\tfrac1r$ is defined`],[1,R`(a) Writes $\tfrac1r=\tfrac pq$ with $p\neq0$ and inverts`],[1,R`(b) Assumes $a\mid c$ for contradiction`],[1,R`(b) DIC gives $a\mid b$, a contradiction`]]);

F('Extra Proof Practice EPM.5 · EP4.R7',R`<p><b>(a)</b> Suppose, for the sake of contradiction, that $p,q\in\mathbb{Z}$ satisfy $p^2-q^2=10$. Then $(p-q)(p+q)=10$. The factors differ by $(p+q)-(p-q)=2q$, which is even, so they have the same parity. If both are odd, their product is odd, but 10 is even. If both are even, write $p-q=2s$ and $p+q=2t$ with $s,t\in\mathbb{Z}$; then $4st=10$, so $4\mid10$, which is false. Either way we reach a contradiction, so no such integers exist.</p>
<p><b>(b)</b> Suppose, for the sake of contradiction, that $a\in\mathbb{N}$ and $a^2-10=m^2$ for some $m\in\mathbb{Z}$. Then $a^2-m^2=10$ with $a,m$ integers, contradicting (a). So no such $a$ exists. <span class="qed">□</span></p>`,
[[1,R`(a) Factors as a difference of squares`],[1,R`(a) Same-parity argument`],[1,R`(a) Both parity cases give contradictions`],[1,R`(b) Reduces to (a)`]]);

F('Quiz W4 Q6',R`<p><b>True.</b> Let $x,y\in\mathbb{Z}$. We prove the contrapositive: if $xy$ is odd, then $(x+2)^{100}(y-4)^{2026}$ is odd.</p>
<p>Assume $xy$ is odd. Then $x$ and $y$ are both odd: if, say, $x=2k$, then $xy=2(ky)$ would be even. Write $x=2a+1$ and $y=2b+1$. Then $x+2=2(a+1)+1$ and $y-4=2(b-2)+1$ are odd. A product of odd integers is odd, since $(2s+1)(2t+1)=2(2st+s+t)+1$; applying this repeatedly, $(x+2)^{100}$ and $(y-4)^{2026}$ are odd, and so is their product. Since the contrapositive is true, the statement is true. <span class="qed">□</span></p>`,
[[1,R`States the contrapositive`],[1,R`$xy$ odd implies $x$ and $y$ both odd, with a reason`],[1,R`$x+2$ and $y-4$ are odd`],[1,R`A product of odd integers is odd, so the power product is odd`]]);

F('Sample Quiz 4 SQ4.8',R`<p>Let $a,b,c\in\mathbb{Z}$ and assume $a+b^2+c^3=2024$. Suppose, for the sake of contradiction, that $7\mid a$, $7\mid b$ and $7\mid c$. Since $b\mid b^2$ and $c\mid c^3$, Transitivity of Divisibility gives $7\mid b^2$ and $7\mid c^3$. By Divisibility of Integer Combinations, $7\mid(a+b^2+c^3)=2024$. But $7\cdot289=2023$ and $7\cdot290=2030$, so 2024 is not a multiple of 7. This is a contradiction, so at least one of $a,b,c$ is not a multiple of 7. <span class="qed">□</span></p>`,
[[1,R`Negates “at least one is not a multiple” to “all three are multiples”`],[1,R`TD for $b^2$ and $c^3$`],[1,R`DIC to get $7\mid2024$`],[1,R`Shows $7\nmid2024$ and concludes`]]);

F('Sample Midterm SM.13',R`<p>Let $m,n\in\mathbb{Z}$. We prove the contrapositive: if $m$ is odd and $n$ is even, then $3m^2+6m+5n^2+3$ is even.</p>
<p>Assume $m=2a+1$ and $n=2b$ for some $a,b\in\mathbb{Z}$. Then
$$\begin{aligned}3m^2+6m+5n^2+3&=3(4a^2+4a+1)+(12a+6)+20b^2+3\\&=12a^2+24a+20b^2+12=2(6a^2+12a+10b^2+6).\end{aligned}$$
Since $6a^2+12a+10b^2+6\in\mathbb{Z}$, the expression is even. Since the contrapositive is true, the original statement is true. <span class="qed">□</span></p>`,
[[1,R`Contrapositive (“$m$ even or $n$ odd” negates to “$m$ odd and $n$ even”)`],[1,R`Substitutes $m=2a+1$, $n=2b$ with different letters`],[1,R`Expands correctly`],[1,R`Writes $2(\text{integer})$ and concludes`]]);

F('Fall 2024 Q7',null,
[[1,R`Contradiction set-up: suppose integers $x,y$ satisfy the equation`],[1,R`Splits into the four parity cases`],[2,R`In each case reaches a false statement like $4\mid6$, $4\mid10$ or $4\mid9$`],[1,R`Concludes no such integers exist`]]);

F('Fall 2025 Q10',R`<p>Hypothesis: $5a^2b-3b+2a^3b$ is even. Conclusion: $a$ is odd or $b$ is even.<br>Converse: If $a$ is odd or $b$ is even, then $5a^2b-3b+2a^3b$ is even.<br>Contrapositive: If $a$ is even and $b$ is odd, then $5a^2b-3b+2a^3b$ is odd.<br>Negation: $5a^2b-3b+2a^3b$ is even, $a$ is even, and $b$ is odd.</p>
<p>Proof. Let $a,b\in\mathbb{N}$. We prove the contrapositive. Assume $a=2k$ and $b=2\ell+1$ for some integers $k,\ell$. Then
$$5a^2b+2a^3b=20k^2b+16k^3b=2(10k^2b+8k^3b),\qquad 3b=6\ell+3,$$
so
$$5a^2b-3b+2a^3b=2(10k^2b+8k^3b)-6\ell-3=2(10k^2b+8k^3b-3\ell-2)+1,$$
which is odd. Since the contrapositive is true, $S(a,b)$ is true for all $a,b\in\mathbb{N}$. <span class="qed">□</span></p>`,
[[1,R`Hypothesis and conclusion`],[1,R`Converse`],[1,R`Contrapositive`],[1,R`Negation without “not” or $\neg$`],[2,R`Proof: substitutes, writes $2(\text{integer})+1$, and concludes`]]);
})();
