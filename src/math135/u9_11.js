UNITS.push({id:'u9',n:9,short:'Σ and Π notation',title:'Sums, products and recurrences',los:'LO 14 · Φ 4.1',time:'35 min',
lesson:R`
<p class="lede">Σ and Π show up as 1-point multiple choice and inside every induction proof. The skill that matters most is splitting off the last term.</p>
<h2>Reading the notation</h2>
<div class="def"><span class="lab">Definitions</span>
$\displaystyle\sum_{i=m}^{k}x_i=x_m+x_{m+1}+\dots+x_k$ and $\displaystyle\prod_{i=m}^{k}x_i=x_m\cdot x_{m+1}\cdots x_k$, for integers $k\geq m$.<br>
The index $i$ runs over integers from $m$ to $k$ inclusive, so there are $k-m+1$ terms. The letter $i$ is a dummy: $\sum_{i=1}^3 i^2=\sum_{j=1}^3 j^2$.</div>
<div class="ex"><span class="lab">Evaluate by writing out the terms</span>
<p>$\displaystyle\sum_{i=2}^{4}i^2=4+9+16=29\qquad\prod_{k=-1}^{2}(k+2)=1\cdot2\cdot3\cdot4=24\qquad\sum_{i=1}^{100}i^2-\sum_{j=1}^{99}j^2=100^2=10000$</p>
<p>The last one is a Fall 2024 midterm question: everything cancels except the $i=100$ term.</p></div>
<h2>Properties of Summation (PS)</h2>
<div class="tmpl"><span class="lab">Rules</span>
<ol><li>Constant factor: $\sum_{i=m}^{k}c\,x_i=c\sum_{i=m}^{k}x_i$</li>
<li>Add or subtract sums with the <b>same bounds</b>: $\sum x_i\pm\sum y_i=\sum(x_i\pm y_i)$</li>
<li>Shift the index: $\sum_{i=m}^{k}x_i=\sum_{i=m+r}^{k+r}x_{i-r}$</li>
<li>Split: $\sum_{i=m}^{k}x_i=\sum_{i=m}^{r}x_i+\sum_{i=r+1}^{k}x_i$, especially to <b>pull off the last term</b>: $\sum_{i=1}^{k+1}x_i=\Big(\sum_{i=1}^{k}x_i\Big)+x_{k+1}$</li></ol>
Products work the same way, with one difference: a constant comes out raised to the number of terms, $\prod_{i=1}^{n}c\,x_i=c^n\prod_{i=1}^{n}x_i$.</div>
<p>Useful product facts: $n!=\prod_{i=1}^{n}i$, and $\prod_{i=1}^{n}i(i+1)=n!\,(n+1)!$. A sum of a constant counts terms: $\sum_{i=2}^{6}5=5\cdot5=25$.</p>
<h2>Writing $P(k+1)$</h2>
<p>Given an open sentence $P(n)$, $P(k+1)$ replaces <b>every</b> $n$ with $(k+1)$: in the bounds and in the formula. The index variable stays as it is.</p>
<div class="ex"><span class="lab">Example</span>
<p>$P(n):\ \displaystyle\sum_{j=1}^{n}j^3=\frac{n^2(n+1)^2}{4}\qquad P(k+1):\ \displaystyle\sum_{j=1}^{k+1}j^3=\frac{(k+1)^2(k+2)^2}{4}$</p>
<p>For a sequence statement $P(n):\ (3\mid x_{n-1})\wedge(2\mid x_n)$, $P(k+1)$ is $(3\mid x_k)\wedge(2\mid x_{k+1})$.</p></div>
<h2>Recurrences</h2>
<p>A recurrence gives starting terms and a rule for each later term from earlier ones, like $x_1=1,\ x_2=1,\ x_m=x_{m-1}+x_{m-2}$ for $m\geq3$ (Fibonacci). Compute the first few terms by hand before any proof: $1,1,2,3,5,8,13,\dots$</p>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Miscounting terms: $\sum_{i=3}^{7}$ has 5 terms, not 4.</li>
<li>Pulling a constant out of a product without the power.</li>
<li>Writing $P(k+1)$ by changing only the right side, or changing the index variable.</li>
<li>Starting at the wrong index after a shift (check by writing out the first term).</li></ul></div>`,
checks:[
{q:R`Evaluate $\displaystyle\sum_{i=1}^{4}(2i-1)$.`,o:['10','16','20','25'],a:1,why:R`$1+3+5+7=16$.`},
{q:R`Evaluate $\displaystyle\prod_{k=0}^{3}(2k+1)$.`,o:['16','105','15','945'],a:1,why:R`$1\cdot3\cdot5\cdot7=105$.`},
{q:R`Evaluate $\displaystyle\sum_{i=1}^{50}i-\sum_{j=1}^{49}j$.`,o:['1','49','50','99'],a:2,why:R`Everything cancels except the $i=50$ term.`},
{q:R`True or false: $\displaystyle\sum_{i=3}^{7}i^2=\Big(\sum_{i=2}^{5}i^2\Big)+6^2+7^2$.`,o:['True','False'],a:1,why:R`The right side includes the extra term $2^2$. (Left $=135$, right $=139$.)`},
{q:R`Evaluate $\displaystyle\prod_{i=1}^{4}3i$.`,o:[R`$3\cdot4!=72$`,R`$3^4\cdot4!=1944$`,R`$12$`,R`$3\cdot10=30$`],a:1,why:R`$3\cdot6\cdot9\cdot12=1944=3^4\cdot24$. The constant comes out once per term.`},
{q:R`Evaluate $\displaystyle\sum_{i=2}^{6}5$.`,o:['5','25','30','20'],a:1,why:R`There are $6-2+1=5$ terms, each equal to 5.`},
{q:R`Let $P(n):\ \displaystyle\sum_{j=1}^{n}j(j+1)=\frac{n(n+1)(n+2)}{3}$. Which is $P(k+1)$?`,o:[R`$\displaystyle\sum_{j=1}^{k+1}j(j+1)=\frac{(k+1)(k+2)(k+3)}{3}$`,R`$\displaystyle\sum_{j=1}^{k}j(j+1)=\frac{(k+1)(k+2)(k+3)}{3}$`,R`$\displaystyle\sum_{j=1}^{k+1}(k+1)(k+2)=\frac{(k+1)(k+2)(k+3)}{3}$`,R`$\displaystyle\sum_{j=1}^{k+1}j(j+1)=\frac{k(k+1)(k+2)}{3}$`],a:0,why:R`Replace every $n$ (upper bound and right side) by $k+1$; leave the index $j$ alone.`},
{q:R`True or false: $\displaystyle\sum_{i=1}^{5}(i+1)^2=\sum_{j=2}^{6}j^2$.`,o:['True','False'],a:0,why:R`Shift with $j=i+1$: when $i$ runs 1 to 5, $j$ runs 2 to 6.`},
{q:R`For a sequence, let $P(n):\ x_n\lt x_{n+1}\lt 2x_n$. Which is $P(k+1)$?`,o:[R`$x_{k+1}\lt x_{k+2}\lt2x_{k+1}$`,R`$x_{k}\lt x_{k+1}\lt2x_{k}$`,R`$x_{k+1}\lt x_{k+1}\lt2x_{k+1}$`,R`$x_{n+k}\lt x_{n+k+1}\lt2x_{n+k}$`],a:0,why:R`Every $n$ becomes $k+1$, so $n+1$ becomes $k+2$.`},
{q:R`Evaluate $\displaystyle\prod_{i=1}^{3}\Big(1+\frac1i\Big)$.`,o:['3','4','11/6','6'],a:1,why:R`$\tfrac21\cdot\tfrac32\cdot\tfrac43=4$. It telescopes: in general the product is $n+1$.`}
],
proofs:[
{q:R`(a) Evaluate $\displaystyle\sum_{i=1}^{5}\big(i^3-(i-1)^3\big)$ without computing each cube separately.<br>(b) Rewrite $\displaystyle\sum_{i=1}^{k+1}(2i+1)3^i$ as a sum up to $k$ plus one extra term.`,
hints:[R`(a) Write out the terms: $(1^3-0^3)+(2^3-1^3)+\dots$ What cancels?`],
sol:R`<p>(a) The sum telescopes: $(1^3-0^3)+(2^3-1^3)+(3^3-2^3)+(4^3-3^3)+(5^3-4^3)=5^3-0^3=125$.</p>
<p>(b) $\displaystyle\sum_{i=1}^{k+1}(2i+1)3^i=\Big(\sum_{i=1}^{k}(2i+1)3^i\Big)+(2k+3)3^{k+1}$.</p>`,
rubric:[[1,'(a) 125 via telescoping'],[1,'(b) correct last term (2k + 3)·3^(k+1)']]}
]});

UNITS.push({id:'u10',n:10,short:'Induction (POMI)',title:'Proof by mathematical induction',los:'LO 16 · Φ 4.2',time:'60 min',
lesson:R`
<p class="lede">An induction proof is worth about 5 points on every midterm, and markers grade it against a fixed structure. Learn the structure word for word and you'll keep most of the marks even when the algebra fights back.</p>
<h2>The idea</h2>
<p>To prove $P(n)$ for all $n\in\mathbb{N}$: show $P(1)$ is true, and show that whenever $P(k)$ is true, $P(k+1)$ is true. Then $P(1)$ gives $P(2)$, which gives $P(3)$, and so on, like dominoes. This is the <b>Principle of Mathematical Induction (POMI)</b>.</p>
<div class="tmpl"><span class="lab">Template (write every labelled line)</span>
<ol>
<li>“We prove this by induction on $n$. Let $P(n)$ be the open sentence: …” (write it out)</li>
<li><b>Base case.</b> Check $P(1)$ (or $P(b)$ if it starts at $b$): compute the left side and the right side separately and compare.</li>
<li><b>Inductive step.</b> “Let $k\in\mathbb{N}$ be arbitrary (with $k\geq b$). Assume $P(k)$, that is, … [write it]. We show $P(k+1)$, that is, … [write it].”</li>
<li>Start from the left side of $P(k+1)$. Split off the last term or factor, apply the inductive hypothesis (say “by the inductive hypothesis”), and simplify to the right side.</li>
<li>“Hence $P(k+1)$ is true. By POMI, $P(n)$ is true for all $n\in\mathbb{N}$.”</li></ol></div>
<div class="ex"><span class="lab">Worked example · a sum</span>
<p>Prove: for all $n\in\mathbb{N}$, $\displaystyle\sum_{i=1}^{n}i(i+1)=\frac{n(n+1)(n+2)}{3}$.</p>
<p>Let $P(n)$ be the statement above.<br>
<b>Base case.</b> $n=1$: left side $1\cdot2=2$, right side $\tfrac{1\cdot2\cdot3}{3}=2$. Equal, so $P(1)$ holds.<br>
<b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $\sum_{i=1}^{k}i(i+1)=\tfrac{k(k+1)(k+2)}{3}$. We show $\sum_{i=1}^{k+1}i(i+1)=\tfrac{(k+1)(k+2)(k+3)}{3}$.
$$\sum_{i=1}^{k+1}i(i+1)=\sum_{i=1}^{k}i(i+1)+(k+1)(k+2)=\frac{k(k+1)(k+2)}{3}+(k+1)(k+2)$$
by the inductive hypothesis, and this equals $(k+1)(k+2)\Big(\tfrac k3+1\Big)=\tfrac{(k+1)(k+2)(k+3)}{3}$.<br>
So $P(k+1)$ holds, and by POMI, $P(n)$ holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p></div>
<div class="ex"><span class="lab">Worked example · an inequality starting later</span>
<p>Prove: for all integers $n\geq5$, $2^n\gt n^2$.</p>
<p><b>Base case.</b> $2^5=32\gt25=5^2$.<br>
<b>Inductive step.</b> Let $k\geq5$ and assume $2^k\gt k^2$. Then $2^{k+1}=2\cdot2^k\gt2k^2$ by the inductive hypothesis. We need $2k^2\geq(k+1)^2$, that is, $k^2-2k-1\geq0$, that is, $(k-1)^2\geq2$, which is true since $k\geq5$. So $2^{k+1}\gt2k^2\geq(k+1)^2$.<br>
By POMI, the inequality holds for all $n\geq5$. <span class="qed">□</span></p>
<p class="paper-note">In inequality inductions, you usually need one extra fact that uses $k\geq b$. Find it in rough work by asking “what do I still need?”.</p></div>
<h3>Divisibility by induction</h3>
<p>Write the $(k+1)$ case in terms of the $k$ case, then use DIC. For example, $7^{k+1}-1=7(7^k-1)+6$, and if $6\mid(7^k-1)$ then $6\mid7(7^k-1)+6\cdot1$ by DIC.</p>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li><b>Assuming $P(k+1)$</b> or working on both sides of the $P(k+1)$ equation at once. Start from one side.</li>
<li>Assuming “$P(k)$ for all $k$”. That's the conclusion. Assume it for one arbitrary $k$.</li>
<li>Not writing out $P(k)$ and $P(k+1)$ explicitly.</li>
<li>Not saying where the inductive hypothesis is used.</li>
<li>Base case at the wrong starting value.</li>
<li>Forgetting the closing sentence “by POMI …”.</li></ul></div>`,
checks:[
{q:R`In the inductive step of a POMI proof, what do you assume?`,o:[R`$P(k)$ for an arbitrary $k$`,R`$P(k+1)$`,R`$P(n)$ for all $n\in\mathbb{N}$`,R`$P(1)$ only`],a:0,why:R`You assume $P(k)$ (the inductive hypothesis) and prove $P(k+1)$.`},
{q:R`Let $P(n):\ \displaystyle\sum_{i=1}^{n}\frac{1}{i(i+1)}=\frac{n}{n+1}$. Which is $P(k+1)$?`,o:[R`$\displaystyle\sum_{i=1}^{k+1}\frac{1}{i(i+1)}=\frac{k+1}{k+2}$`,R`$\displaystyle\sum_{i=1}^{k+1}\frac{1}{i(i+1)}=\frac{k}{k+1}$`,R`$\displaystyle\sum_{i=1}^{k}\frac{1}{i(i+1)}=\frac{k+1}{k+2}$`,R`$\displaystyle\frac{1}{(k+1)(k+2)}=\frac{k+1}{k+2}$`],a:0,why:R`Replace every $n$ by $k+1$.`},
{q:R`For “for all integers $n\geq4$, $2^n\geq n^2$”, what is the base case?`,o:[R`$n=4$: $16\geq16$`,R`$n=1$: $2\geq1$`,R`$n=0$`,R`$n=5$: $32\geq25$`],a:0,why:R`The base case is the smallest value in the domain, here 4.`},
{q:R`Let $P(n):\ 3\mid(4^n-1)$. Which line correctly starts the algebra for $P(k+1)$?`,o:[R`$4^{k+1}-1=4(4^k-1)+3$`,R`$4^{k+1}-1=4^k-1+4$`,R`$4^{k+1}-1=(4-1)^{k+1}$`,R`Assume $3\mid(4^{k+1}-1)$`],a:0,why:R`$4(4^k-1)+3=4^{k+1}-4+3=4^{k+1}-1$. Then use $3\mid(4^k-1)$ and DIC.`},
{q:R`A proof says: “Assume $P(k+1)$ is true. Then … so $P(k)$ is true.” What's wrong?`,o:['It assumes what it should prove','Nothing','It forgot the base case only','It should assume P(n) for all n'],a:0,why:R`The inductive step must go from $P(k)$ to $P(k+1)$, not the reverse.`},
{q:R`In the worked inequality $2^n\gt n^2$ for $n\geq5$, why is “$k\geq5$” needed in the inductive step?`,o:[R`To guarantee $2k^2\geq(k+1)^2$`,R`It isn't needed`,R`To make $2^k$ positive`,R`To use DIC`],a:0,why:R`$2k^2\geq(k+1)^2$ fails for small $k$ (e.g. $k=2$: $8\lt9$).`}
],
proofs:[
{q:R`Prove by induction: for all $n\in\mathbb{N}$, $\displaystyle\sum_{i=1}^{n}(2i-1)=n^2$.`,
hints:[R`Base case $n=1$: both sides are 1.`,R`Split off the term $i=k+1$, which is $2k+1$.`],
sol:R`<p>Let $P(n)$ be the statement $\sum_{i=1}^{n}(2i-1)=n^2$.</p>
<p><b>Base case.</b> $n=1$: left side $=1$, right side $=1^2=1$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $\sum_{i=1}^{k}(2i-1)=k^2$. We show $\sum_{i=1}^{k+1}(2i-1)=(k+1)^2$.
$$\sum_{i=1}^{k+1}(2i-1)=\sum_{i=1}^{k}(2i-1)+(2k+1)=k^2+2k+1=(k+1)^2,$$ using the inductive hypothesis. By POMI, $P(n)$ holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'P(n) stated, base case checked with both sides'],[1,'Inductive hypothesis P(k) and goal P(k+1) written out'],[1,'Last term split off, hypothesis used and labelled'],[1,'Algebra reaches (k + 1)²'],[1,'Conclusion citing POMI']]},
{q:R`Prove by induction: for all $n\in\mathbb{N}$, $\displaystyle\sum_{i=1}^{n}i\,2^i=(n-1)2^{n+1}+2$.`,
hints:[R`Base: $n=1$ gives $2$ on both sides.`,R`After the hypothesis you get $(k-1)2^{k+1}+2+(k+1)2^{k+1}$. Combine the $2^{k+1}$ terms.`],
sol:R`<p>Let $P(n)$ be the statement. <b>Base case.</b> $n=1$: left $=1\cdot2=2$; right $=0\cdot4+2=2$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $\sum_{i=1}^{k}i2^i=(k-1)2^{k+1}+2$. We show $\sum_{i=1}^{k+1}i2^i=k\,2^{k+2}+2$.
$$\sum_{i=1}^{k+1}i2^i=(k-1)2^{k+1}+2+(k+1)2^{k+1}=2k\cdot2^{k+1}+2=k\,2^{k+2}+2,$$ using the inductive hypothesis. This is $((k+1)-1)2^{(k+1)+1}+2$, so $P(k+1)$ holds. By POMI, $P(n)$ holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Base case both sides'],[1,'P(k) and P(k+1) written out'],[1,'Split and use of hypothesis'],[1,'Combines to k·2^(k+2) + 2'],[1,'POMI conclusion']]},
{q:R`Prove by induction: for all $n\in\mathbb{N}$, $6\mid(7^n-1)$.`,
hints:[R`Write $7^{k+1}-1=7(7^k-1)+6$.`],
sol:R`<p><b>Base case.</b> $7^1-1=6$ and $6\mid6$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $6\mid(7^k-1)$. We show $6\mid(7^{k+1}-1)$. Note $7^{k+1}-1=7(7^k-1)+6$. Since $6\mid(7^k-1)$ and $6\mid6$, DIC gives $6\mid\big(7(7^k-1)+1\cdot6\big)$, that is, $6\mid(7^{k+1}-1)$. By POMI, $6\mid(7^n-1)$ for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Base case'],[1,'Correct rewrite of 7^(k+1) − 1 in terms of 7^k − 1'],[1,'Uses hypothesis with DIC, named'],[1,'Structure and POMI conclusion']]},
{q:R`Prove by induction: for all integers $n\geq4$, $n!\gt2^n$.`,
hints:[R`Base case $n=4$: $24\gt16$.`,R`$(k+1)!=(k+1)\cdot k!$. Use the hypothesis, then $k+1\gt2$.`],
sol:R`<p><b>Base case.</b> $4!=24\gt16=2^4$.</p>
<p><b>Inductive step.</b> Let $k\geq4$ be an integer and assume $k!\gt2^k$. Then
$$(k+1)!=(k+1)\,k!\gt(k+1)2^k\gt2\cdot2^k=2^{k+1},$$ using the inductive hypothesis (and $k+1\gt0$) and then $k+1\geq5\gt2$. By POMI, $n!\gt2^n$ for all $n\geq4$. <span class="qed">□</span></p>`,
rubric:[[1,'Base case at n = 4'],[1,'Hypothesis with k ≥ 4 stated'],[2,'Chain of inequalities with justification for each step'],[1,'POMI conclusion']]},
{q:R`Prove by induction: for all $n\in\mathbb{N}$, $\displaystyle\prod_{i=1}^{n}\frac{i+2}{i}=\frac{(n+1)(n+2)}{2}$.`,
hints:[R`Pull off the last factor $\tfrac{k+3}{k+1}$.`],
sol:R`<p><b>Base case.</b> $n=1$: left $=\tfrac31=3$; right $=\tfrac{2\cdot3}{2}=3$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $\prod_{i=1}^{k}\tfrac{i+2}{i}=\tfrac{(k+1)(k+2)}{2}$. Then
$$\prod_{i=1}^{k+1}\frac{i+2}{i}=\Big(\prod_{i=1}^{k}\frac{i+2}{i}\Big)\cdot\frac{k+3}{k+1}=\frac{(k+1)(k+2)}{2}\cdot\frac{k+3}{k+1}=\frac{(k+2)(k+3)}{2},$$ which is the formula for $n=k+1$. By POMI the statement holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Base case'],[1,'Hypothesis and goal stated'],[2,'Splits off last factor, uses hypothesis, simplifies'],[1,'POMI conclusion']]}
]});

UNITS.push({id:'u11',n:11,short:'Strong induction (POSI)',title:'Strong induction and recurrences',los:'LO 17 · Φ 4.3',time:'50 min',
lesson:R`
<p class="lede">Strong induction was not on Quiz W4, but it is on the midterm: the Fall 2024, Fall 2025 and Fall 2026 sample papers each have a 5-point recurrence question, and strong induction is the safe way to write every one of them.</p>
<h2>When you need it</h2>
<p>If proving $P(k+1)$ needs $P(k)$ <i>and</i> an earlier case like $P(k-1)$, ordinary induction isn't enough. The <b>Principle of Strong Induction (POSI)</b> lets you assume $P(1),P(2),\dots,P(k)$ all at once. The typical trigger: a recurrence like $x_m=5x_{m-1}-4x_{m-2}$ that looks back two steps.</p>
<div class="tmpl"><span class="lab">Template for a two-step recurrence ($x_1,x_2$ given, rule for $m\geq3$)</span>
<ol>
<li>“We prove this by strong induction on $n$. Let $P(n)$ be …”</li>
<li><b>Base cases.</b> Check $P(1)$ <b>and</b> $P(2)$. (One base case per step the recurrence looks back.)</li>
<li><b>Inductive step.</b> “Let $k\in\mathbb{N}$ with $k\geq2$. Assume $P(1)\wedge P(2)\wedge\dots\wedge P(k)$. We show $P(k+1)$.”</li>
<li>“Since $k+1\geq3$, the recurrence gives $x_{k+1}=\dots x_k\dots x_{k-1}$.” Then use $P(k)$ and $P(k-1)$, which are in the hypothesis because $1\leq k-1\lt k$.</li>
<li>“By POSI, $P(n)$ holds for all $n\in\mathbb{N}$.”</li></ol></div>
<p><b>Why $k\geq2$?</b> The step must only be used where the recurrence applies ($k+1\geq3$) and where $k-1$ is still a valid index ($k-1\geq1$). The largest base case is 2, so the step starts at $k=2$.</p>
<div class="ex"><span class="lab">Worked example · closed form</span>
<p>Let $a_1=3$, $a_2=5$, and $a_m=3a_{m-1}-2a_{m-2}$ for $m\geq3$. Prove $a_n=2^n+1$ for all $n\in\mathbb{N}$.</p>
<p><b>Base cases.</b> $a_1=3=2^1+1$ and $a_2=5=2^2+1$.<br>
<b>Inductive step.</b> Let $k\geq2$ and assume $a_i=2^i+1$ for all $1\leq i\leq k$. Since $k+1\geq3$,
$$a_{k+1}=3a_k-2a_{k-1}=3(2^k+1)-2(2^{k-1}+1)=3\cdot2^k-2^k+1=2^{k+1}+1,$$
using the hypothesis for $i=k$ and $i=k-1$ (valid since $1\leq k-1\leq k$). By POSI, $a_n=2^n+1$ for all $n\in\mathbb{N}$. <span class="qed">□</span></p></div>
<div class="ex"><span class="lab">Worked example · divisibility in a recurrence (Fall 2024 style)</span>
<p>Let $x_1=3$, $x_2=9$, $x_m=5x_{m-1}-4x_{m-2}$ for $m\geq3$. Prove $3\mid x_n$ for all $n$.</p>
<p>Base cases: $3\mid3$ and $3\mid9$. Inductive step: for $k\geq2$, assuming $3\mid x_i$ for $1\leq i\leq k$, we have $3\mid x_k$ and $3\mid x_{k-1}$, so by DIC $3\mid(5x_k-4x_{k-1})=x_{k+1}$. By POSI, done. <span class="qed">□</span></p></div>
<h3>Not every recurrence needs POSI</h3>
<p>Fall 2025 asked: with Fibonacci numbers $f_n$, prove $f_{3n}$ is even. Since $f_{3k+3}=f_{3k+2}+f_{3k+1}=2f_{3k+1}+f_{3k}$, only $P(k)$ ($2\mid f_{3k}$) is needed, so plain induction works. Strong induction is still correct, so if unsure, use POSI. It never hurts.</p>
<h3>Postage-stamp style</h3>
<p>“Every integer $n\geq8$ can be written as $3a+5b$ with $a,b\geq0$”: base cases $8,9,10$, and for $k\geq10$, $k+1=(k-2)+3$ where $k-2\geq8$ is covered by the hypothesis. The step jumps back 3, so 3 base cases.</p>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Only one base case for a two-step recurrence. The proof then breaks at $k=1$.</li>
<li>Letting $k\geq1$ in the step: then $x_{k-1}=x_0$ doesn't exist.</li>
<li>Not saying the recurrence applies because $k+1\geq3$.</li>
<li>Messy powers: $(-2)^{k+1}=4(-2)^{k-1}$ and $2\cdot3^k=6\cdot3^{k-1}$ are the moves you'll need. Factor out the lowest power.</li></ul></div>`,
checks:[
{q:R`A sequence is defined by $x_1,x_2$ and $x_m=x_{m-1}+2x_{m-2}$ for $m\geq3$. How many base cases does a strong induction proof about $x_n$ need?`,o:['1','2','3','None'],a:1,why:R`The rule looks back two steps, so check $P(1)$ and $P(2)$.`},
{q:R`With base cases $P(1)$ and $P(2)$, the inductive step should let $k$ be an integer with:`,o:[R`$k\geq2$`,R`$k\geq1$`,R`$k\geq3$`,R`$k\geq0$`],a:0,why:R`Start at the largest base case, so that $k-1\geq1$ and $k+1\geq3$.`},
{q:R`A sequence is defined for $n\geq0$ by $a_0,a_1$ and a rule for $m\geq2$. Which base cases?`,o:[R`$P(0)$ and $P(1)$`,R`$P(1)$ and $P(2)$`,R`$P(0)$ only`,R`$P(1)$ only`],a:0,why:R`Base cases start at the first index of the sequence.`},
{q:R`In the step for $x_{k+1}=2x_k+x_{k-1}$, which parts of the hypothesis are used?`,o:[R`$P(k)$ and $P(k-1)$`,R`$P(k+1)$`,R`$P(1)$ only`,R`$P(k)$ only`],a:0,why:R`The recurrence involves $x_k$ and $x_{k-1}$.`},
{q:R`Simplify $(-2)^{k}+6(-2)^{k-1}$.`,o:[R`$(-2)^{k+1}$`,R`$7(-2)^{k}$`,R`$-4(-2)^{k-1}$`,R`$5(-2)^{k}$`],a:0,why:R`Factor out the lowest power: $(-2)^k=-2(-2)^{k-1}$, so the total is $(-2+6)(-2)^{k-1}=4(-2)^{k-1}=(-2)^2(-2)^{k-1}=(-2)^{k+1}$.`,hint:'Factor out (−2)^(k−1) from both terms.'}
],
proofs:[
{q:R`Let $x_1=2$, $x_2=8$ and $x_m=4x_{m-1}-4x_{m-2}$ for $m\geq3$. Prove that $x_n=n\,2^n$ for all $n\in\mathbb{N}$.`,
hints:[R`Base cases: $1\cdot2=2$ and $2\cdot4=8$.`,R`In the step, factor out $2^{k+1}$ from $4k2^k-4(k-1)2^{k-1}$.`],
sol:R`<p>We use strong induction. Let $P(n)$ be $x_n=n2^n$.</p>
<p><b>Base cases.</b> $x_1=2=1\cdot2^1$ and $x_2=8=2\cdot2^2$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$, $k\geq2$, and assume $P(i)$ for all $1\leq i\leq k$. Since $k+1\geq3$,
$$x_{k+1}=4x_k-4x_{k-1}=4k2^k-4(k-1)2^{k-1}=2^{k+1}\big(2k-(k-1)\big)=(k+1)2^{k+1},$$ using $P(k)$ and $P(k-1)$ (valid as $1\leq k-1\lt k$). By POSI, $P(n)$ holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Both base cases'],[1,'k ≥ 2 and strong hypothesis stated'],[1,'Recurrence applied with reason (k + 1 ≥ 3)'],[1,'Algebra reaches (k + 1)2^(k+1)'],[1,'POSI conclusion']]},
{q:R`Let $a_0=4$, $a_1=9$ and $a_m=5a_{m-1}-6a_{m-2}$ for $m\geq2$. Prove $a_n=3\cdot2^n+3^n$ for all integers $n\geq0$.`,
hints:[R`Base cases are $n=0$ and $n=1$; the step uses $k\geq1$.`,R`Group the $2$-powers and the $3$-powers separately.`],
sol:R`<p><b>Base cases.</b> $a_0=4=3\cdot1+1$ and $a_1=9=6+3$.</p>
<p><b>Inductive step.</b> Let $k\geq1$ and assume the formula for all $0\leq i\leq k$. Since $k+1\geq2$,
$$a_{k+1}=5(3\cdot2^k+3^k)-6(3\cdot2^{k-1}+3^{k-1})=15\cdot2^k-9\cdot2^k+5\cdot3^k-2\cdot3^k=6\cdot2^k+3\cdot3^k=3\cdot2^{k+1}+3^{k+1}.$$
By POSI the formula holds for all $n\geq0$. <span class="qed">□</span></p>`,
rubric:[[1,'Base cases n = 0 and n = 1'],[1,'Strong hypothesis with k ≥ 1'],[2,'Algebra (6·3·2^(k−1) = 9·2^k, 6·3^(k−1) = 2·3^k)'],[1,'POSI conclusion']]},
{q:R`Let $y_1=4$, $y_2=22$ and $y_m=y_{m-1}+6y_{m-2}$ for $m\geq3$. Prove $y_n=2\cdot3^n+(-2)^n$ for all $n\in\mathbb{N}$.`,
hints:[R`$6\cdot2\cdot3^{k-1}=4\cdot3^k$.`,R`$(-2)^k+6(-2)^{k-1}=4(-2)^{k-1}=(-2)^{k+1}$.`],
sol:R`<p><b>Base cases.</b> $y_1=6-2=4$ and $y_2=18+4=22$.</p>
<p><b>Inductive step.</b> Let $k\geq2$ and assume the formula for all $1\leq i\leq k$. Since $k+1\geq3$,
$$y_{k+1}=\big(2\cdot3^k+(-2)^k\big)+6\big(2\cdot3^{k-1}+(-2)^{k-1}\big)=2\cdot3^k+4\cdot3^k+(-2)^{k-1}(-2+6)$$
$$=6\cdot3^k+4(-2)^{k-1}=2\cdot3^{k+1}+(-2)^{k+1}.$$ By POSI the formula holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Base cases'],[1,'Strong hypothesis, k ≥ 2'],[2,'Handles both power families correctly'],[1,'POSI conclusion']]},
{q:R`Let $x_1=2$, $x_2=10$ and $x_m=3x_{m-1}+4x_{m-2}$ for $m\geq3$. Prove that $x_n$ is even for all $n\in\mathbb{N}$.`,
hints:[R`Use DIC with $2\mid x_k$ and $2\mid x_{k-1}$.`],
sol:R`<p><b>Base cases.</b> $x_1=2$ and $x_2=10$ are even.</p>
<p><b>Inductive step.</b> Let $k\geq2$ and assume $2\mid x_i$ for all $1\leq i\leq k$. In particular $2\mid x_k$ and $2\mid x_{k-1}$. Since $k+1\geq3$, $x_{k+1}=3x_k+4x_{k-1}$, so by DIC $2\mid x_{k+1}$. By POSI, $x_n$ is even for all $n$. <span class="qed">□</span></p>`,
rubric:[[1,'Both base cases'],[1,'Strong hypothesis, k ≥ 2'],[2,'Recurrence + DIC named'],[1,'POSI conclusion']]},
{q:R`Prove that every integer $n\geq8$ can be written as $n=3a+5b$ for some non-negative integers $a,b$.`,
hints:[R`Base cases 8, 9, 10.`,R`For $k\geq10$: $k+1=(k-2)+3$.`],
sol:R`<p><b>Base cases.</b> $8=3\cdot1+5\cdot1$, $9=3\cdot3+5\cdot0$, $10=3\cdot0+5\cdot2$.</p>
<p><b>Inductive step.</b> Let $k\geq10$ and assume every integer $i$ with $8\leq i\leq k$ can be written this way. Since $8\leq k-2\leq k$, write $k-2=3a+5b$ with $a,b\geq0$. Then $k+1=3(a+1)+5b$ with $a+1,b\geq0$. By POSI the claim holds for all $n\geq8$. <span class="qed">□</span></p>`,
rubric:[[1,'Three base cases'],[1,'k ≥ 10 and strong hypothesis'],[1,'Uses k − 2 (in range) to build k + 1'],[1,'POSI conclusion']]},
{q:R`Let $f_1=f_2=1$ and $f_n=f_{n-1}+f_{n-2}$ for $n\geq3$ (Fibonacci). Prove that $3\mid f_{4n}$ for all $n\in\mathbb{N}$.`,
hints:[R`Base case: $f_4=3$.`,R`Expand $f_{4k+4}$ down to $f_{4k+1}$ and $f_{4k}$: you should get $3f_{4k+1}+2f_{4k}$.`],
sol:R`<p><b>Base case.</b> $f_1,\dots,f_4=1,1,2,3$, so $f_4=3$ and $3\mid f_4$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $3\mid f_{4k}$ (this works with POMI; assuming all earlier cases with POSI is also fine). Using the recurrence repeatedly,
$$f_{4k+4}=f_{4k+3}+f_{4k+2}=(f_{4k+2}+f_{4k+1})+f_{4k+2}=2(f_{4k+1}+f_{4k})+f_{4k+1}=3f_{4k+1}+2f_{4k}.$$
Since $3\mid3$ and $3\mid f_{4k}$, DIC gives $3\mid(3f_{4k+1}+2f_{4k})=f_{4(k+1)}$. By induction, $3\mid f_{4n}$ for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Base case f₄ = 3'],[1,'Hypothesis stated'],[2,'Expands f_(4k+4) in terms of f_(4k+1) and f_(4k)'],[1,'DIC and conclusion']]}
]});
