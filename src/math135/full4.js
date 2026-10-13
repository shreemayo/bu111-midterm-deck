/* Full exam-format write-ups: sums, induction, strong induction, plus remaining items.
   Induction write-ups follow the course notes' standard format (Base Case / Inductive Step / POMI or POSI sentence). */
(function(){
const F=(s,a,r)=>{FULL[s]={a,r};};
const POMI=R`The result is true for $n=k+1$, and hence holds for all $n\geq1$ by the Principle of Mathematical Induction.`;
const POSI=R`The result is true for $n=k+1$, and hence holds for all $n\geq1$ by the Principle of Strong Induction.`;

F('Lecture 9, Ex 4–5',R`<p><b>(a)</b> $\sum_{i=1}^5i^3=1+8+27+64+125=225$. $\ \prod_{i=1}^3i!=1!\cdot2!\cdot3!=1\cdot2\cdot6=12$. $\ \sum_{i=m}^{m}x_i=x_m$ (one term).</p>
<p><b>(b)</b> Let $m\geq2$. For each $i\geq2$, $\ln\big(1-\tfrac1i\big)=\ln\tfrac{i-1}{i}=\ln(i-1)-\ln i$. So
$$\sum_{i=2}^{m}\ln\Big(1-\frac1i\Big)=(\ln1-\ln2)+(\ln2-\ln3)+\dots+\big(\ln(m-1)-\ln m\big)=\ln1-\ln m=\ln\frac1m.$$
<span class="qed">□</span></p>`,
[[1,R`(a) All three values`],[1,R`(b) Rewrites each term as $\ln(i-1)-\ln i$`],[1,R`(b) Telescopes to $\ln1-\ln m=\ln\tfrac1m$`]]);

F('Course notes 4.2.P1(b)',R`<p>We prove this by induction on $n$, where $P(n)$ is the statement $\sum_{i=1}^{n}\frac{i}{(i+1)!}=1-\frac1{(n+1)!}$.</p>
<p><b>Base Case.</b> $P(1)$: the left side is $\tfrac1{2!}=\tfrac12$ and the right side is $1-\tfrac1{2!}=\tfrac12$. They are equal, so $P(1)$ is true.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary natural number and assume $P(k)$: $\sum_{i=1}^{k}\frac{i}{(i+1)!}=1-\frac1{(k+1)!}$. We prove $P(k+1)$: $\sum_{i=1}^{k+1}\frac{i}{(i+1)!}=1-\frac1{(k+2)!}$.
$$\begin{aligned}\sum_{i=1}^{k+1}\frac{i}{(i+1)!}&=\sum_{i=1}^{k}\frac{i}{(i+1)!}+\frac{k+1}{(k+2)!}\\&=1-\frac1{(k+1)!}+\frac{k+1}{(k+2)!}&&\text{by the inductive hypothesis}\\&=1-\frac{k+2}{(k+2)!}+\frac{k+1}{(k+2)!}=1-\frac1{(k+2)!}.\end{aligned}$$
@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[1,R`Base case with both sides computed`],[1,R`States the inductive hypothesis for an arbitrary $k\in\mathbb{N}$`],[1,R`Splits off the last term and says where the IH is used`],[1,R`Algebra reaches the right side of $P(k+1)$`],[1,R`Concludes by POMI`]]);

F('Course notes 4.2.P1(c)(d)',R`<p><b>(c)</b> Induction with base case 6, where $P(n)$ is $n!\gt n^3$.</p>
<p>Base Case. $6!=720\gt216=6^3$.</p>
<p>Inductive Step. Let $k$ be an arbitrary integer with $k\geq6$ and assume $k!\gt k^3$. Then
$$(k+1)!=(k+1)\,k!\gt(k+1)k^3.$$
Since $k\geq6$, $k^3=k\cdot k^2\geq4k^2=(2k)^2\geq(k+1)^2$, because $2k\geq k+1$. So $(k+1)k^3\geq(k+1)(k+1)^2=(k+1)^3$, and $(k+1)!\gt(k+1)^3$. The result is true for $n=k+1$, and hence holds for all $n\geq6$ by the Principle of Mathematical Induction.</p>
<p><b>(d)</b> Induction with base case 9, where $P(n)$ is $n!\geq4^n$.</p>
<p>Base Case. $9!=362880\geq262144=4^9$.</p>
<p>Inductive Step. Let $k\geq9$ and assume $k!\geq4^k$. Then $(k+1)!=(k+1)\,k!\geq(k+1)4^k\geq10\cdot4^k\gt4\cdot4^k=4^{k+1}$. The result is true for $n=k+1$, and hence holds for all $n\geq9$ by the Principle of Mathematical Induction. <span class="qed">□</span></p>`,
[[1,R`(c) Base case $n=6$`],[1,R`(c) IH for an arbitrary $k\geq6$`],[1,R`(c) Shows $k^3\geq(k+1)^2$ to finish`],[1,R`(d) Base case $n=9$ computed`],[1,R`(d) Step using $k+1\geq4$; POMI with the right starting point`]]);

F('Course notes 4.2.P1(e)',R`<p>We prove this by induction on $n$, where $P(n)$ is the statement $7\mid(2^{3n}-1)$.</p>
<p><b>Base Case.</b> $2^3-1=7$ and $7\mid7$, so $P(1)$ is true.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $7\mid(2^{3k}-1)$. Then
$$2^{3(k+1)}-1=8\cdot2^{3k}-1=8\big(2^{3k}-1\big)+7.$$
By the inductive hypothesis $7\mid(2^{3k}-1)$, and $7\mid7$, so by Divisibility of Integer Combinations $7\mid\big(2^{3(k+1)}-1\big)$.
@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[1,R`Base case`],[1,R`Inductive hypothesis`],[1,R`Rewrites $2^{3k+3}-1=8(2^{3k}-1)+7$`],[1,R`Cites DIC and POMI`]]);

F('Course notes 4.2.P2',R`<p>Let $x\in\mathbb{R}$ be fixed. We prove by induction on $n$ that $P(n)$: $(1+x)^{2n}\geq1+2nx$.</p>
<p><b>Base Case.</b> $(1+x)^2=1+2x+x^2\geq1+2x$, since $x^2\geq0$.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $(1+x)^{2k}\geq1+2kx$. We prove $(1+x)^{2k+2}\geq1+2(k+1)x$.</p>
<p>Case 1: $1+2kx\lt0$. Then $2kx\lt-1$, so $x\lt0$ and $2x\lt0$. Hence $1+2(k+1)x=(1+2kx)+2x\lt0\leq(1+x)^{2k+2}$, since an even power is non-negative.</p>
<p>Case 2: $1+2kx\geq0$. Multiplying the inductive hypothesis by $(1+x)^2\geq0$,
$$(1+x)^{2k+2}\geq(1+2kx)(1+x)^2=1+2(k+1)x+x^2\big(4k+(1+2kx)\big)\geq1+2(k+1)x,$$
since $4k+(1+2kx)\gt0$ and $x^2\geq0$.</p>
<p>@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[1,R`Fixes $x$; base case`],[1,R`Inductive hypothesis`],[1,R`Case $1+2kx\lt0$ handled`],[1,R`Case $1+2kx\geq0$: multiplies by $(1+x)^2\geq0$ and expands`],[1,R`Shows the extra term is non-negative; POMI`]]);

F('Lecture 10, Ex 1–2 · OCE.10',R`<p><b>(a)</b> Let $P(n)$ be $\sum_{i=1}^ni=\tfrac{n(n+1)}2$.</p>
<p>Base Case. $1=\tfrac{1\cdot2}2$, so $P(1)$ is true.</p>
<p>Inductive Step. Let $k\in\mathbb{N}$ and assume $\sum_{i=1}^ki=\tfrac{k(k+1)}2$. Then
$$\sum_{i=1}^{k+1}i=\frac{k(k+1)}2+(k+1)=\frac{(k+1)(k+2)}2.$$
@POMI@</p>
<p><b>(b)</b> Let $P(n)$ be $6\mid(2n^3+3n^2+n)$.</p>
<p>Base Case. $2+3+1=6$ and $6\mid6$.</p>
<p>Inductive Step. Let $k\in\mathbb{N}$ and assume $6\mid(2k^3+3k^2+k)$. Then
$$\begin{aligned}2(k+1)^3+3(k+1)^2+(k+1)&=2k^3+9k^2+13k+6\\&=(2k^3+3k^2+k)+6(k^2+2k+1).\end{aligned}$$
The first bracket is divisible by 6 by the inductive hypothesis, and $6\mid6(k+1)^2$, so by Divisibility of Integer Combinations $6\mid\big(2(k+1)^3+3(k+1)^2+(k+1)\big)$. @POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[2,R`(a) Base, IH, step and POMI`],[1,R`(b) Base and IH`],[1,R`(b) Expands and splits off $6(k+1)^2$`],[1,R`(b) DIC and POMI`]]);

F('Extra Proof Practice EPM.9',R`<p>We prove this by induction with base case 2, where $P(n)$ is $\prod_{j=2}^{n}\big(1-\tfrac1{j^2}\big)=\tfrac{n+1}{2n}$.</p>
<p><b>Base Case.</b> $n=2$: $1-\tfrac14=\tfrac34=\tfrac{2+1}{2\cdot2}$.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer with $k\geq2$ and assume $\prod_{j=2}^{k}\big(1-\tfrac1{j^2}\big)=\tfrac{k+1}{2k}$. Then
$$\prod_{j=2}^{k+1}\Big(1-\frac1{j^2}\Big)=\frac{k+1}{2k}\cdot\frac{(k+1)^2-1}{(k+1)^2}=\frac{k+1}{2k}\cdot\frac{k(k+2)}{(k+1)^2}=\frac{k+2}{2(k+1)}.$$
The result is true for $n=k+1$, and hence holds for all $n\geq2$ by the Principle of Mathematical Induction. <span class="qed">□</span></p>`,
[[1,R`Base case $n=2$`],[1,R`IH for an arbitrary $k\geq2$`],[1,R`Splits off the last factor`],[1,R`Uses $(k+1)^2-1=k(k+2)$ to reach $\tfrac{k+2}{2(k+1)}$`],[1,R`POMI with starting point 2`]]);

F('Extra Practice EP4.R4, R8',R`<p><b>(a)</b> Let $P(n)$ be $\sum_{i=1}^{n}\frac1{(2i-1)(2i+1)}=\frac{n}{2n+1}$.</p>
<p>Base Case. $\tfrac1{1\cdot3}=\tfrac13=\tfrac1{2+1}$.</p>
<p>Inductive Step. Let $k\in\mathbb{N}$ and assume $P(k)$. Then
$$\sum_{i=1}^{k+1}\frac1{(2i-1)(2i+1)}=\frac k{2k+1}+\frac1{(2k+1)(2k+3)}=\frac{2k^2+3k+1}{(2k+1)(2k+3)}=\frac{(2k+1)(k+1)}{(2k+1)(2k+3)}=\frac{k+1}{2(k+1)+1}.$$
@POMI@</p>
<p><b>(b)</b> Let $P(n)$ be $\sum_{i=1}^{n}(-1)^ii^2=\frac{(-1)^nn(n+1)}{2}$.</p>
<p>Base Case. Left: $(-1)^1\cdot1=-1$. Right: $\tfrac{(-1)\cdot1\cdot2}2=-1$.</p>
<p>Inductive Step. Let $k\in\mathbb{N}$ and assume $P(k)$. Then
$$\sum_{i=1}^{k+1}(-1)^ii^2=\frac{(-1)^kk(k+1)}2+(-1)^{k+1}(k+1)^2=(-1)^{k+1}(k+1)\Big(k+1-\frac k2\Big)=\frac{(-1)^{k+1}(k+1)(k+2)}2.$$
@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[1,R`(a) Base case and IH`],[1,R`(a) Common denominator and factoring $2k^2+3k+1$`],[1,R`(b) Base case and IH`],[1,R`(b) Factors out $(-1)^{k+1}(k+1)$`],[1,R`POMI stated for both`]]);

F('Sample Quiz 4 SQ4.6',R`<p>We prove this by induction with base case 2, where $P(n)$ is $3^n\gt3n+2$.</p>
<p><b>Base Case.</b> $3^2=9\gt8=3(2)+2$.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer with $k\geq2$ and assume $3^k\gt3k+2$. Then
$$3^{k+1}=3\cdot3^k\gt3(3k+2)=9k+6=(3k+5)+(6k+1)\gt3k+5=3(k+1)+2,$$
since $6k+1\gt0$. The result is true for $n=k+1$, and hence holds for all $n\geq2$ by the Principle of Mathematical Induction. <span class="qed">□</span></p>`,
[[1,R`Base case $n=2$`],[1,R`IH for an arbitrary $k\geq2$`],[1,R`Multiplies the IH by 3`],[1,R`Shows $9k+6\gt3(k+1)+2$ and concludes by POMI`]]);

F('Quiz W4 Q8',R`<p>We prove this by induction on $n$, where $P(n)$ is $\prod_{i=1}^{n}i(i+2)\lt[(n+1)!]^2$.</p>
<p><b>Base Case.</b> $1\cdot3=3\lt4=(2!)^2$.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $\prod_{i=1}^{k}i(i+2)\lt[(k+1)!]^2$. Then
$$\prod_{i=1}^{k+1}i(i+2)=\Big(\prod_{i=1}^{k}i(i+2)\Big)(k+1)(k+3)\lt[(k+1)!]^2(k+1)(k+3),$$
using the inductive hypothesis and $(k+1)(k+3)\gt0$. Since $(k+1)(k+3)=k^2+4k+3\lt k^2+4k+4=(k+2)^2$,
$$\prod_{i=1}^{k+1}i(i+2)\lt[(k+1)!]^2(k+2)^2=[(k+2)!]^2.$$
@POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[1,R`Base case`],[1,R`Inductive hypothesis`],[1,R`Splits off $(k+1)(k+3)$, multiplying the IH by a positive number`],[1,R`Shows $(k+1)(k+3)\lt(k+2)^2$`],[1,R`Reaches $[(k+2)!]^2$; POMI`]]);

F('Course notes 4.3.P1',R`<p>We prove this by strong induction on $n$, where $P(n)$ is $x_n=2(-1)^n+10\cdot3^{n-1}$.</p>
<p><b>Base Cases.</b> $P(1)$: $2(-1)+10=8=x_1$. $P(2)$: $2+30=32=x_2$.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer with $k\geq2$. Assume $P(1)\wedge P(2)\wedge\dots\wedge P(k)$, that is, $x_i=2(-1)^i+10\cdot3^{i-1}$ for $i=1,2,\dots,k$. Since $k+1\geq3$, the recurrence applies:
$$\begin{aligned}x_{k+1}&=2x_k+3x_{k-1}\\&=2\big[2(-1)^k+10\cdot3^{k-1}\big]+3\big[2(-1)^{k-1}+10\cdot3^{k-2}\big]&&\text{by the IH with }i=k,\,k-1\\&=(-1)^{k-1}(-4+6)+3^{k-2}(60+30)\\&=2(-1)^{k+1}+10\cdot3^k,\end{aligned}$$
using the IH for $i=k-1$, which is valid since $k-1\geq1$. @POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Two base cases, $n=1$ and $n=2$`],[1,R`IH: $P(1),\dots,P(k)$ for an arbitrary $k\geq2$`],[1,R`Uses the recurrence, noting $k+1\geq3$`],[1,R`Algebra reaches $2(-1)^{k+1}+10\cdot3^k$`],[1,R`Concludes by POSI`]]);

F('Course notes 4.3.P2',R`<p>We prove this by induction on $n$, where $P(n)$ is $t_n=5\cdot2^{n-1}-2-n$.</p>
<p><b>Base Case.</b> $5\cdot2^0-2-1=2=t_1$.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $t_k=5\cdot2^{k-1}-2-k$. Since $k+1\gt1$, the recurrence gives
$$t_{k+1}=2t_k+(k+1)=2\big(5\cdot2^{k-1}-2-k\big)+k+1=5\cdot2^k-3-k=5\cdot2^k-2-(k+1).$$
@POMI@ <span class="qed">□</span></p>
<p class="paper-note">Only $P(k)$ is used, so ordinary induction is enough. Strong induction would also be marked correct.</p>`.split('@POMI@').join(POMI),
[[1,R`Base case`],[1,R`Inductive hypothesis`],[1,R`Applies the recurrence for $k+1\gt1$`],[1,R`Algebra and conclusion`]]);

F('Course notes 4.3.P3',R`<p><b>(a)</b> Induction with base case 2, where $P(n)$ is $f_1+\dots+f_{n-1}=f_{n+1}-1$.</p>
<p>Base Case. $f_1=1=2-1=f_3-1$.</p>
<p>Inductive Step. Let $k\geq2$ and assume $\sum_{i=1}^{k-1}f_i=f_{k+1}-1$. Then $\sum_{i=1}^{k}f_i=(f_{k+1}-1)+f_k=f_{k+2}-1$, by the recurrence $f_{k+2}=f_{k+1}+f_k$. The result is true for $n=k+1$, and hence holds for all $n\geq2$ by the Principle of Mathematical Induction.</p>
<p><b>(b)</b> Note that $a=\tfrac{1+\sqrt5}2$ and $b=\tfrac{1-\sqrt5}2$ satisfy $t^2=t+1$ (for example $a^2=\tfrac{6+2\sqrt5}4=\tfrac{3+\sqrt5}2=a+1$), so $a^{m+1}=a^m+a^{m-1}$ and $b^{m+1}=b^m+b^{m-1}$ for every $m\geq1$. Also $a-b=\sqrt5$ and $a+b=1$.</p>
<p>Base Cases. $\tfrac{a-b}{\sqrt5}=1=f_1$ and $\tfrac{a^2-b^2}{\sqrt5}=\tfrac{(a-b)(a+b)}{\sqrt5}=1=f_2$.</p>
<p>Inductive Step. Let $k\geq2$ and assume $f_i=\tfrac{a^i-b^i}{\sqrt5}$ for $i=1,\dots,k$. Since $k+1\geq3$,
$$f_{k+1}=f_k+f_{k-1}=\frac{(a^k+a^{k-1})-(b^k+b^{k-1})}{\sqrt5}=\frac{a^{k+1}-b^{k+1}}{\sqrt5}.$$
@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[2,R`(a) Base case, IH, step using the recurrence, POMI`],[1,R`(b) Shows $a^2=a+1$ and $b^2=b+1$`],[1,R`(b) Two base cases`],[1,R`(b) Step and POSI`]]);

F('Lecture 11, Ex 1 and Homework',R`<p><b>(a)</b> Strong induction, where $P(n)$ is $x_n=2(-3)^n+10\cdot5^{n-1}$.</p>
<p>Base Cases. $2(-3)+10=4=x_1$ and $2\cdot9+50=68=x_2$.</p>
<p>Inductive Step. Let $k\geq2$ and assume $P(1)\wedge\dots\wedge P(k)$. Since $k+1\geq3$,
$$\begin{aligned}x_{k+1}&=2x_k+15x_{k-1}=2\big[2(-3)^k+10\cdot5^{k-1}\big]+15\big[2(-3)^{k-1}+10\cdot5^{k-2}\big]\\&=(-3)^{k-1}(-12+30)+5^{k-2}(100+150)=2(-3)^{k+1}+10\cdot5^k.\end{aligned}$$
@POSI@</p>
<p><b>(b)</b> Strong induction, where $P(n)$ is $x_n\lt4^n$.</p>
<p>Base Cases. $x_1=3\lt4$ and $x_2=5\lt16$.</p>
<p>Inductive Step. Let $k\geq2$ and assume $x_i\lt4^i$ for $i=1,\dots,k$. Since $k+1\geq3$, and the coefficients 3 and 2 are positive,
$$x_{k+1}=3x_k+2x_{k-1}\lt3\cdot4^k+2\cdot4^{k-1}=14\cdot4^{k-1}\lt16\cdot4^{k-1}=4^{k+1}.$$
@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`(a) Two base cases`],[1,R`(a) Step algebra and POSI`],[1,R`(b) Two base cases`],[1,R`(b) Uses the IH for both $x_k$ and $x_{k-1}$ with positive coefficients`],[1,R`(b) $14\cdot4^{k-1}\lt4^{k+1}$ and POSI`]]);

F('Lecture 11, Ex 2 · OCE.11',R`<p>We prove this by strong induction on $n$, where $P(n)$ is “$n$ can be written as a sum of distinct non-negative integer powers of 2”.</p>
<p><b>Base Case.</b> $1=2^0$, so $P(1)$ is true.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $P(1)\wedge P(2)\wedge\dots\wedge P(k)$. We prove $P(k+1)$, splitting into two cases.</p>
<p>Case 1: $k+1$ is odd. Then $k$ is even (and $k\geq2$). By the inductive hypothesis $k$ is a sum of distinct non-negative powers of 2. This sum does not include $2^0$, since $2^0$ is the only odd power of 2 and $k$ is even. Adding $2^0$ gives $k+1$ as a sum of distinct powers of 2.</p>
<p>Case 2: $k+1$ is even. Then $\tfrac{k+1}2$ is a positive integer less than $k+1$, so by the inductive hypothesis it is a sum of distinct powers of 2. Multiplying each term by 2 gives $k+1$ as a sum of powers of 2 that are still distinct.</p>
<p>@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Base case`],[1,R`Strong IH: $P(1),\dots,P(k)$`],[1,R`Even case: halve, apply the IH, double`],[1,R`Odd case: $k$ even so no $2^0$ term, then add $2^0$`],[1,R`Concludes by POSI`]]);

F('Extra Practice EP4.R10–R12',R`<p><b>(R10)</b> $P(n)$: $a_n=n3^{n-1}$. Base Cases: $a_1=1=1\cdot3^0$, $a_2=6=2\cdot3^1$. Inductive Step: let $k\geq2$ and assume $P(1),\dots,P(k)$. Since $k+1\geq3$,
$$a_{k+1}=6a_k-9a_{k-1}=6k3^{k-1}-9(k-1)3^{k-2}=2k\cdot3^k-(k-1)3^k=(k+1)3^k.$$
The result holds for all $n\geq1$ by the Principle of Strong Induction.</p>
<p><b>(R11)</b> $P(n)$: $a_n=3\cdot2^n+4\cdot5^n$ for $n\geq0$. Base Cases: $a_0=3+4=7$, $a_1=6+20=26$. Inductive Step: let $k\geq1$ and assume $P(0),\dots,P(k)$. Since $k+1\geq2$,
$$a_{k+1}=7a_k-10a_{k-1}=(21-15)2^k+(28-8)5^k=6\cdot2^k+20\cdot5^k=3\cdot2^{k+1}+4\cdot5^{k+1}.$$
The result holds for all $n\geq0$ by the Principle of Strong Induction.</p>
<p><b>(R12)</b> $P(n)$: $a_n\geq n$ for $n\geq3$. Base Cases: $a_3=1+1-3+4=3\geq3$ and $a_4=3+1-4+4=4\geq4$. Inductive Step: let $k\geq4$ and assume $P(3),\dots,P(k)$. Since $k-1\geq3$, the IH applies to $a_k$ and $a_{k-1}$:
$$a_{k+1}=a_k+a_{k-1}-(k+1)+4\geq k+(k-1)-k-1+4=k+2\gt k+1.$$
The result holds for all $n\geq3$ by the Principle of Strong Induction. <span class="qed">□</span></p>`,
[[1,R`R10 base cases and step`],[1,R`R10 conclusion`],[1,R`R11 base cases start at $n=0$`],[1,R`R11 step`],[2,R`R12 base cases $n=3,4$ and step using $k-1\geq3$`]]);

F('Extra Proof Practice EPM.10',R`<p>We prove this by strong induction on $n$, where $P(n)$ is $f_n\lt(7/4)^n$.</p>
<p><b>Base Cases.</b> $f_1=1\lt\tfrac74$ and $f_2=1\lt\tfrac{49}{16}$.</p>
<p><b>Inductive Step.</b> Let $k\geq2$ and assume $f_i\lt(7/4)^i$ for $i=1,\dots,k$. Since $k+1\geq3$,
$$f_{k+1}=f_k+f_{k-1}\lt\Big(\frac74\Big)^k+\Big(\frac74\Big)^{k-1}=\Big(\frac74\Big)^{k-1}\cdot\frac{11}4=\Big(\frac74\Big)^{k-1}\cdot\frac{44}{16}\lt\Big(\frac74\Big)^{k-1}\cdot\frac{49}{16}=\Big(\frac74\Big)^{k+1}.$$
@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Two base cases`],[1,R`Strong IH`],[1,R`Uses the recurrence and the IH for both terms`],[1,R`Factors out $(7/4)^{k-1}$ and compares $\tfrac{11}4$ with $\tfrac{49}{16}$`],[1,R`POSI`]]);

F('Extra Practice EP4.C15 (challenge)',R`<p>Let $s_n=c^n+\tfrac1{c^n}$. For $k\geq2$,
$$s_1s_k=\Big(c+\frac1c\Big)\Big(c^k+\frac1{c^k}\Big)=c^{k+1}+c^{k-1}+\frac1{c^{k-1}}+\frac1{c^{k+1}}=s_{k+1}+s_{k-1}.$$
We prove $s_n\in\mathbb{Z}$ by strong induction.</p>
<p><b>Base Cases.</b> $s_1\in\mathbb{Z}$ is given. $s_2=c^2+\tfrac1{c^2}=\big(c+\tfrac1c\big)^2-2=s_1^2-2\in\mathbb{Z}$.</p>
<p><b>Inductive Step.</b> Let $k\geq2$ and assume $s_1,\dots,s_k\in\mathbb{Z}$. Then $s_{k+1}=s_1s_k-s_{k-1}$, which is an integer because integers are closed under multiplication and subtraction.</p>
<p>@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Two base cases ($s_2=s_1^2-2$)`],[1,R`The identity $s_1s_k=s_{k+1}+s_{k-1}$`],[1,R`Strong IH and closure of the integers`],[1,R`POSI`]]);

F('Fall 2024 Q8',R`<p>We prove this by strong induction on $n$, where $P(n)$ is $3\mid x_n$.</p>
<p><b>Base Cases.</b> $x_1=3$ and $3\mid3$; $x_2=9$ and $3\mid9$.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer with $k\geq2$ and assume $3\mid x_i$ for $i=1,2,\dots,k$. Since $k+1\geq3$, $x_{k+1}=5x_k-4x_{k-1}$. By the inductive hypothesis $3\mid x_k$ and $3\mid x_{k-1}$ (valid since $k-1\geq1$), so by Divisibility of Integer Combinations $3\mid(5x_k-4x_{k-1})=x_{k+1}$.</p>
<p>@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Two base cases`],[1,R`Strong IH for an arbitrary $k\geq2$`],[1,R`Recurrence valid because $k+1\geq3$`],[1,R`DIC`],[1,R`POSI conclusion`]]);

F('Fall 2025 Q13',R`<p>We prove this by induction on $n$, where $P(n)$ is “$f_{3n}$ is even”.</p>
<p><b>Base Case.</b> $f_3=f_2+f_1=2$, which is even.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $f_{3k}$ is even. Using the recurrence twice,
$$f_{3k+3}=f_{3k+2}+f_{3k+1}=(f_{3k+1}+f_{3k})+f_{3k+1}=2f_{3k+1}+f_{3k}.$$
Since $2\mid2f_{3k+1}$ and $2\mid f_{3k}$ by the inductive hypothesis, Divisibility of Integer Combinations gives $2\mid f_{3k+3}$. @POMI@ <span class="qed">□</span></p>
<p class="paper-note">POMI is enough here; a strong-induction write-up is also accepted.</p>`.split('@POMI@').join(POMI),
[[1,R`Base case $f_3=2$`],[1,R`Inductive hypothesis`],[1,R`Expands $f_{3k+3}=2f_{3k+1}+f_{3k}$`],[1,R`DIC and POMI`]]);

F('Sample Midterm SM.14',R`<p>We prove this by strong induction on $n$, where $P(n)$ is $x_n=-3(-1)^n+(-2)^n$.</p>
<p><b>Base Cases.</b> $P(1)$: $-3(-1)+(-2)=1=x_1$. $P(2)$: $-3(1)+4=1=x_2$.</p>
<p><b>Inductive Step.</b> Let $k$ be an arbitrary integer with $k\geq2$ and assume $P(1)\wedge\dots\wedge P(k)$. Since $k+1\geq3$,
$$\begin{aligned}x_{k+1}&=-3x_k-2x_{k-1}=-3\big[-3(-1)^k+(-2)^k\big]-2\big[-3(-1)^{k-1}+(-2)^{k-1}\big]\\&=(-1)^{k-1}(-9+6)+(-2)^{k-1}(6-2)=-3(-1)^{k+1}+(-2)^{k+1}.\end{aligned}$$
@POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Base case $n=1$`],[1,R`Base case $n=2$`],[1,R`Strong IH for an arbitrary $k\geq2$`],[1,R`Recurrence ($k+1\geq3$) and correct algebra`],[1,R`POSI`]]);

F('Assignment W2 Q6',null,
[[1,R`Solution set of each open sentence`],[1,R`(a) A correct fill`],[1,R`(b) A correct fill`],[1,R`(c) Symbolic form with $\exists$ and $\neq$, no words`],[1,R`(d) Proves (c) with an explicit $x$ such as $x=-6$`]]);

F('Sample Midterm SM.11',R`<p>(a) Hypothesis: $a\lt b$.<br>(b) Conclusion: there exists $c\in\mathbb{Q}$ such that $a\lt c\lt b$.<br>(c) Converse: if there exists a rational number $c$ with $a\lt c\lt b$, then $a\lt b$.<br>(d) Contrapositive: if for every rational number $c$, $c\leq a$ or $c\geq b$, then $a\geq b$.<br>(e) Negation: $(a\lt b)\wedge(\forall c\in\mathbb{Q},\ c\leq a\vee c\geq b)$.</p>
<p>(f) Let $a,b\in\mathbb{Q}$ and assume $a\lt b$. Choose $c=\tfrac{a+b}2$. Writing $a=\tfrac pq$ and $b=\tfrac rs$ with $q,s\neq0$, we get $c=\tfrac{ps+rq}{2qs}$ with $2qs\neq0$, so $c\in\mathbb{Q}$. Since $a\lt b$,
$$a=\frac{a+a}2\lt\frac{a+b}2=c\qquad\text{and}\qquad c=\frac{a+b}2\lt\frac{b+b}2=b.$$
So $a\lt c\lt b$, and $S(a,b)$ is true. <span class="qed">□</span></p>`,
[[1,R`(a)(b) Hypothesis and conclusion`],[1,R`(c) Converse`],[1,R`(d) Contrapositive: $\exists$ becomes $\forall$, “and” becomes “or”`],[1,R`(e) Negation`],[2,R`(f) Chooses $c=\tfrac{a+b}2$, shows it is rational and $a\lt c\lt b$`]]);

F('Extra Practice EP4.C14 (challenge)',R`<p>We prove by induction on $n$ that $P(n)$: for all $a_1,\dots,a_n\in[0,1]$, $1-\sum_{i=1}^na_i\leq\prod_{j=1}^n(1-a_j)$.</p>
<p><b>Base Case.</b> $n=1$: $1-a_1\leq1-a_1$.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $P(k)$. Let $a_1,\dots,a_{k+1}\in[0,1]$. Since $1-a_{k+1}\geq0$, multiplying the inductive hypothesis by it keeps the inequality:
$$\begin{aligned}\prod_{j=1}^{k+1}(1-a_j)&=(1-a_{k+1})\prod_{j=1}^{k}(1-a_j)\geq(1-a_{k+1})\Big(1-\sum_{i=1}^ka_i\Big)\\&=1-\sum_{i=1}^{k+1}a_i+a_{k+1}\sum_{i=1}^ka_i\ \geq\ 1-\sum_{i=1}^{k+1}a_i,\end{aligned}$$
since every $a_i\geq0$. @POMI@ <span class="qed">□</span></p>`.split('@POMI@').join(POMI),
[[1,R`Base case`],[1,R`Inductive hypothesis`],[1,R`Splits off the last factor and multiplies the IH by $1-a_{k+1}\geq0$`],[1,R`Expands and drops a non-negative term`],[1,R`POMI`]]);

F('Extra Practice EP4.C16 (challenge)',R`<p>We prove by strong induction that $P(n)$: $n=\sum a_i3^i$ for some coefficients $a_i\in\{-1,0,1\}$ (distinct powers of 3).</p>
<p><b>Base Case.</b> $1=3^0$.</p>
<p><b>Inductive Step.</b> Let $k\in\mathbb{N}$ and assume $P(1),\dots,P(k)$. Let $n=k+1\geq2$. Write $n=3m+r$ with $m\in\mathbb{Z}$ and $r\in\{-1,0,1\}$. Then $m=\tfrac{n-r}3\geq\tfrac{n-1}3\gt0$, so $m\geq1$; and $m\leq\tfrac{n+1}3\lt n$ because $n\geq2$. So $1\leq m\leq k$, and by the inductive hypothesis $m=\sum a_i3^i$ with $a_i\in\{-1,0,1\}$. Then
$$n=3m+r=\sum a_i3^{i+1}+r\cdot3^0.$$
The powers $3^{i+1}$ are distinct and all at least 3, so together with $3^0$ they are distinct, and every coefficient is in $\{-1,0,1\}$. @POSI@ <span class="qed">□</span></p>`.split('@POSI@').join(POSI),
[[1,R`Base case`],[1,R`Strong IH`],[1,R`Writes $n=3m+r$ and shows $1\leq m\leq k$`],[1,R`Multiplies $m$'s representation by 3 and adds $r$`],[1,R`Checks the powers are distinct; POSI`]]);
})();
