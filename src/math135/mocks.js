const MOCKS={
A:{short:'Mock Midterm A',title:'Mock Midterm A',
intro:R`<p class="lede">Same layout as the Fall 2025 midterm: four true/false, three multiple choice, a truth table, then proofs. Every question is new.</p>`,
qs:[
{n:1,pts:1,kind:'tf',q:R`For all $a,b,c\in\mathbb{Z}$, if $18\mid a$ and $a\mid b$ and $b\mid c$, then $3\mid c$.`,a:0,sol:R`<b>True.</b> $3\mid18$, $18\mid a$, $a\mid b$, $b\mid c$: TD applied three times gives $3\mid c$.`},
{n:2,pts:1,kind:'tf',q:R`For all $n\in\mathbb{Z}$, $n^2$ is odd if and only if $n$ is odd.`,a:0,sol:R`<b>True.</b> Odd squared is odd; if $n$ is even, $n^2=4k^2$ is even (contrapositive of ⇒).`},
{n:3,pts:1,kind:'tf',q:R`There exists a unique integer $n$ such that $n^2=2n$.`,a:1,sol:R`<b>False.</b> $n=0$ and $n=2$ both work.`},
{n:4,pts:1,kind:'tf',q:R`For all integers $x$ and $y$, $5\nmid(10x-35y)$.`,a:1,sol:R`<b>False.</b> $10x-35y=5(2x-7y)$, so $5$ always divides it.`},
{n:5,pts:1,kind:'mc',q:R`What is $\displaystyle\sum_{i=0}^{3}(i^2+1)$?`,o:['14','15','18','20','24'],a:2,sol:R`$1+2+5+10=18$.`},
{n:6,pts:1,kind:'mc',q:R`Let $\mathcal U=\{1,2,3,4,5,6,7\}$, $S=\{1,3,5\}$, $T=\{3,4,5,6\}$. Which set is $\overline{S\cup T}$?`,o:[R`$\{2,7\}$`,R`$\{3,5\}$`,R`$\{1,2,4,6,7\}$`,R`$\{2,4,6,7\}$`,R`$\{7\}$`],a:0,sol:R`$S\cup T=\{1,3,4,5,6\}$, so the complement is $\{2,7\}$.`},
{n:7,pts:1,kind:'mc',q:R`Let $P(n):\ \displaystyle\prod_{i=1}^{n}(2i-1)\leq n^n$. Which open sentence is $P(k+1)$?`,o:[R`$\displaystyle\prod_{i=1}^{k+1}(2i-1)\leq(k+1)^{k+1}$`,R`$\displaystyle\prod_{i=1}^{k}(2i-1)\leq(k+1)^{k+1}$`,R`$\displaystyle\prod_{i=1}^{k+1}(2k+1)\leq(k+1)^{k+1}$`,R`$\displaystyle\prod_{i=1}^{k+1}(2i-1)\leq k^k$`,R`$\displaystyle\prod_{i=1}^{k+1}(2i+1)\leq(k+1)^{k+1}$`],a:0,sol:R`Replace every $n$ with $k+1$; the index $i$ and the factor $2i-1$ stay.`},
{n:8,pts:3,kind:'proof',q:R`Let $P,Q$ be statement variables.<br>(a) Complete a truth table with columns $P$, $Q$, $\neg Q$, $P\Rightarrow(\neg Q)$, $P\wedge Q$, $\neg(P\wedge Q)$.<br>(b) Are $P\Rightarrow(\neg Q)$ and $\neg(P\wedge Q)$ logically equivalent? No justification needed.`,
sol:R`<div class="scroll"><table><thead><tr><th>P</th><th>Q</th><th>¬Q</th><th>P⇒¬Q</th><th>P∧Q</th><th>¬(P∧Q)</th></tr></thead><tbody>
<tr><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td><td>F</td></tr><tr><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td></tr>
<tr><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td></tr><tr><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td></tr></tbody></table></div><p>(b) <b>Yes.</b> The two columns match in every row.</p>`,
rubric:[[1,'¬Q and P∧Q columns correct'],[1,'P⇒¬Q and ¬(P∧Q) columns correct'],[1,'(b) Yes']]},
{n:9,pts:6,kind:'proof',q:R`For each statement, indicate whether it is true or false, then prove or disprove it.<br>(a) For all sets $A$ and $B$, if $|A|=3$ and $|B|=3$, then $|A\cap B|\geq1$.<br>(b) $\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x^2+y^2=2xy$.<br>(c) $\exists x\in\mathbb{N},\ \forall y\in\mathbb{N},\ x^y=x$.`,
sol:R`<p>(a) <b>False.</b> $A=\{1,2,3\}$ and $B=\{4,5,6\}$ have 3 elements each, but $A\cap B=\emptyset$, so $|A\cap B|=0$.</p>
<p>(b) <b>True.</b> Let $x\in\mathbb{R}$ be arbitrary and choose $y=x$. Then $x^2+y^2=2x^2=2xy$.</p>
<p>(c) <b>True.</b> Choose $x=1\in\mathbb{N}$. For every $y\in\mathbb{N}$, $1^y=1=x$.</p>`,
rubric:[[1,'(a) False'],[1,'(a) explicit sets with the check'],[1,'(b) True'],[1,'(b) arbitrary x, then y = x, verified'],[1,'(c) True'],[1,'(c) x = 1 chosen before an arbitrary y']]},
{n:10,pts:8,kind:'proof',q:R`Consider the implication<br>$S(m,n)$: If $m^2+3n$ is odd, then $m$ is odd or $n$ is odd.<br>(a) State the hypothesis. (b) State the conclusion. (c) State the converse. (d) State the contrapositive. (e) Write the negation of $S(m,n)$ without the $\neg$ symbol or the word “not”. (f) Prove: for all $m,n\in\mathbb{Z}$, $S(m,n)$.`,
sol:R`<p>(a) $m^2+3n$ is odd. (b) $m$ is odd or $n$ is odd. (c) If $m$ is odd or $n$ is odd, then $m^2+3n$ is odd. (d) If $m$ is even and $n$ is even, then $m^2+3n$ is even. (e) $\big(2\nmid(m^2+3n)\big)\wedge(2\mid m)\wedge(2\mid n)$.</p>
<p>(f) We prove the contrapositive. Let $m,n\in\mathbb{Z}$ be even: $m=2a$, $n=2b$ with $a,b\in\mathbb{Z}$. Then $m^2+3n=4a^2+6b=2(2a^2+3b)$, which is even since $2a^2+3b\in\mathbb{Z}$. Since the contrapositive holds, $S(m,n)$ holds for all integers $m,n$. <span class="qed">□</span></p>`,
rubric:[[1,'(a) hypothesis'],[1,'(b) conclusion'],[1,'(c) converse'],[1,'(d) contrapositive with “and”'],[1,'(e) negation as hypothesis ∧ m even ∧ n even, no words'],[1,'(f) announces contrapositive'],[1,'(f) unpacks m, n even with different letters'],[1,'(f) 2(integer) and conclusion']]},
{n:11,pts:4,kind:'proof',q:R`Let $S=\{n\in\mathbb{Z}:12\mid(n+4)\}$ and $T=\{4k:k\in\mathbb{Z}\}$. Prove that $S\subsetneq T$.`,
sol:R`<p>Let $x\in S$. Then $12\mid(x+4)$, so $x+4=12j$ for some $j\in\mathbb{Z}$, and $x=12j-4=4(3j-1)$. Since $3j-1\in\mathbb{Z}$, $x\in T$. So $S\subseteq T$.</p><p>Also $0=4\cdot0\in T$, but $0+4=4$ and $12\nmid4$, so $0\notin S$. Hence $S\subsetneq T$. <span class="qed">□</span></p>`,
rubric:[[1,'Arbitrary x ∈ S unpacked'],[1,'x = 4(integer), so x ∈ T'],[1,'Element of T not in S, checked'],[1,'Conclusion']]},
{n:12,pts:4,kind:'proof',q:R`Prove that there exists a <b>unique</b> $x\in\mathbb{R}$ such that for all $y\in\mathbb{R}$, $xy+2x=5y+10$.`,
sol:R`<p><b>Existence.</b> Let $x=5$. For every $y\in\mathbb{R}$, $5y+10=5y+10$.</p><p><b>Uniqueness.</b> Suppose $x\in\mathbb{R}$ satisfies $xy+2x=5y+10$ for all $y\in\mathbb{R}$. With $y=0$: $2x=10$, so $x=5$. <span class="qed">□</span></p>`,
rubric:[[1,'Existence value'],[1,'Existence verified for arbitrary y'],[1,'Uniqueness starts from an arbitrary x with the property'],[1,'Specific y forces x = 5']]},
{n:13,pts:5,kind:'proof',q:R`Let $x_1=3$, $x_2=7$ and $x_m=3x_{m-1}-2x_{m-2}$ for $m\geq3$. Use induction to prove that $x_n=2^{n+1}-1$ for all $n\in\mathbb{N}$.`,
sol:R`<p>Strong induction on $n$, with $P(n):\ x_n=2^{n+1}-1$.</p><p><b>Base cases.</b> $x_1=3=2^2-1$; $x_2=7=2^3-1$.</p>
<p><b>Inductive step.</b> Let $k\geq2$ and assume $P(i)$ for $1\leq i\leq k$. Since $k+1\geq3$,
$$x_{k+1}=3x_k-2x_{k-1}=3(2^{k+1}-1)-2(2^k-1)=3\cdot2^{k+1}-2^{k+1}-1=2^{k+2}-1.$$ By POSI, $P(n)$ holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Two base cases'],[1,'k ≥ 2, strong hypothesis stated'],[1,'Recurrence used with k + 1 ≥ 3'],[1,'Algebra to 2^(k+2) − 1'],[1,'POSI conclusion']]},
{n:14,pts:3,kind:'proof',q:R`Prove that for all integers $m$, if there exists an integer $b\geq2$ such that $m=b^3+1$, then $m$ is not prime.<br><span class="paper-note">Note: an integer $p\gt1$ is prime if and only if its only positive divisors are 1 and $p$. Hint: $b^3+1=(b+1)(b^2-b+1)$.</span>`,
sol:R`<p>Let $m\in\mathbb{Z}$ and suppose $m=b^3+1$ for some integer $b\geq2$. Then $m=(b+1)(b^2-b+1)$. Since $b\geq2$, $b+1\geq3\gt1$, and $b^2-b+1=b(b-1)+1\geq3\gt1$. So $b+1$ is a positive divisor of $m$ with $1\lt b+1$, and $b+1\lt m$ because the other factor is greater than 1. Thus $m$ has a positive divisor other than 1 and $m$, so $m$ is not prime. <span class="qed">□</span></p>`,
rubric:[[1,'Uses the factorization'],[1,'Shows both factors are greater than 1'],[1,'Concludes from the definition of prime']]}
]},
B:{short:'Mock Midterm B',title:'Mock Midterm B',
intro:R`<p class="lede">Same layout as the official Fall 2026 sample, with Fall 2024 question types mixed in: five true/false, three multiple choice, a truth table, then proofs.</p>`,
qs:[
{n:1,pts:1,kind:'tf',q:R`For statement variables $P,Q,R$: $\ P\Rightarrow(Q\vee R)\equiv(P\wedge\neg R)\Rightarrow Q$.`,a:0,sol:R`<b>True.</b> Both are false exactly when $P$ = T, $Q$ = F, $R$ = F.`},
{n:2,pts:1,kind:'tf',q:R`$\forall a\in\mathbb{Z},\ \exists b\in\mathbb{Z},\ a+b$ is odd.`,a:0,sol:R`<b>True.</b> Given $a$, take $b=a+1$: $a+b=2a+1$.`},
{n:3,pts:1,kind:'tf',q:R`$\{x^2+3:x\in\mathbb{R}\}\subseteq\{y\in\mathbb{R}:y\gt3\}$.`,a:1,sol:R`<b>False.</b> $x=0$ gives $3$, and $3\not\gt3$.`},
{n:4,pts:1,kind:'tf',q:R`For all sets $A,B\subseteq\mathbb{Z}$, $(A-B)\cup B=A$.`,a:1,sol:R`<b>False.</b> $A=\emptyset$, $B=\{1\}$: the left side is $\{1\}\neq\emptyset$.`},
{n:5,pts:1,kind:'tf',q:R`There exists a unique integer $x$ such that $x\mid7$ and $x\gt1$.`,a:0,sol:R`<b>True.</b> The divisors of 7 are $\pm1,\pm7$; only 7 exceeds 1.`},
{n:6,pts:1,kind:'mc',q:R`Let $R=\{1,5\}$, $S=\{2,3,4,5\}$, $T=\{1,2,3\}$. Which set is $(S-T)\cup R$?`,o:[R`$\{1,4,5\}$`,R`$\{4,5\}$`,R`$\{1,2,3,5\}$`,R`$\{1,5\}$`,R`$\{1,2,3,4,5\}$`],a:0,sol:R`$S-T=\{4,5\}$, and adding $R$ gives $\{1,4,5\}$.`},
{n:7,pts:1,kind:'mc',q:R`Evaluate $\displaystyle\prod_{k=-2}^{1}(k+3)$.`,o:['0','6','10','24','120'],a:3,sol:R`$1\cdot2\cdot3\cdot4=24$.`},
{n:8,pts:1,kind:'mc',q:R`Let $x_1,x_2,\dots$ be a sequence and $P(n):\ x_{2n}\gt x_n+n$. Which is $P(k+1)$?`,o:[R`$x_{2k+2}\gt x_{k+1}+k+1$`,R`$x_{2k+1}\gt x_{k+1}+k+1$`,R`$x_{2k+2}\gt x_{k+1}+k$`,R`$x_{2k}\gt x_k+k$`,R`$x_{2(k+1)}\gt x_k+1$`],a:0,sol:R`Replace each $n$ by $k+1$: $2n\to2k+2$.`},
{n:9,pts:3,kind:'proof',q:R`Let $A,B$ be statement variables.<br>(a) Complete a truth table with columns $A$, $B$, $\neg A$, $A\wedge B$, $(\neg A)\vee(A\wedge B)$, $A\Rightarrow B$.<br>(b) Are $(\neg A)\vee(A\wedge B)$ and $A\Rightarrow B$ logically equivalent?`,
sol:R`<div class="scroll"><table><thead><tr><th>A</th><th>B</th><th>¬A</th><th>A∧B</th><th>¬A∨(A∧B)</th><th>A⇒B</th></tr></thead><tbody>
<tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td>T</td><td>F</td><td>T</td><td>T</td></tr></tbody></table></div><p>(b) <b>Yes.</b></p>`,
rubric:[[1,'¬A and A∧B columns'],[1,'Last two columns'],[1,'(b) Yes']]},
{n:10,pts:3,kind:'proof',q:R`Let $n\in\mathbb{Z}$. Prove that $3n^2+5n=2$ if and only if $n=-2$.`,
sol:R`<p>(⇒) Assume $3n^2+5n=2$. Then $3n^2+5n-2=0$, i.e. $(3n-1)(n+2)=0$, so $n=\tfrac13$ or $n=-2$. Since $n\in\mathbb{Z}$, $n=-2$.</p><p>(⇐) If $n=-2$: $3(4)+5(-2)=12-10=2$. <span class="qed">□</span></p>`,
rubric:[[1,'(⇒) factors correctly'],[1,'(⇒) uses n ∈ ℤ to rule out 1/3'],[1,'(⇐) verification']]},
{n:11,pts:7,kind:'proof',q:R`Consider, for real numbers $a$ and $b$, the implication<br>$S(a,b)$: If $a+b$ is irrational, then $a$ is irrational or $b$ is irrational.<br>(a) State the hypothesis. (b) State the conclusion. (c) State the converse. (d) State the contrapositive. (e) State the negation without words or the $\neg$ symbol. (f) Prove $\forall a,b\in\mathbb{R},\ S(a,b)$.`,
sol:R`<p>(a) $a+b$ is irrational. (b) $a$ is irrational or $b$ is irrational. (c) If $a$ is irrational or $b$ is irrational, then $a+b$ is irrational. (d) If $a$ is rational and $b$ is rational, then $a+b$ is rational. (e) $(a+b\notin\mathbb{Q})\wedge(a\in\mathbb{Q})\wedge(b\in\mathbb{Q})$.</p>
<p>(f) We prove the contrapositive. Assume $a=\tfrac pq$ and $b=\tfrac rs$ with $p,q,r,s\in\mathbb{Z}$, $q,s\neq0$. Then $a+b=\tfrac{ps+qr}{qs}$, where $ps+qr\in\mathbb{Z}$ and $qs$ is a nonzero integer. So $a+b\in\mathbb{Q}$. Hence $S(a,b)$ holds for all real $a,b$. <span class="qed">□</span></p>`,
rubric:[[1,'(a)'],[1,'(b)'],[1,'(c) converse'],[1,'(d) contrapositive with “and”'],[1,'(e) negation using ∉ and ∈'],[2,'(f) contrapositive proof with fractions and nonzero denominator']]},
{n:12,pts:4,kind:'proof',q:R`Indicate true or false, then prove or disprove.<br>(a) For all integers $a,b$: if $a\mid(2b+3)$ and $a\mid(2b+9)$, then $a\mid6$.<br>(b) For all integers $a,b,c$: if $a\mid bc$, then $a\mid b$ or $a\mid c$.`,
sol:R`<p>(a) <b>True.</b> Assume both. By DIC with $x=-1$, $y=1$: $a\mid\big((2b+9)-(2b+3)\big)=6$.</p><p>(b) <b>False.</b> $a=6,b=2,c=3$: $6\mid6$, but $6\nmid2$ and $6\nmid3$.</p>`,
rubric:[[1,'(a) True'],[1,'(a) DIC with the combination shown'],[1,'(b) False'],[1,'(b) counterexample fully checked']]},
{n:13,pts:3,kind:'proof',q:R`Prove that for all integers $m$ and $n$, if $m^2n+n$ is odd, then $n$ is odd and $m$ is even.`,
sol:R`<p>We prove the contrapositive: if $n$ is even or $m$ is odd, then $m^2n+n$ is even. Note $m^2n+n=n(m^2+1)$.</p>
<p>Case 1, $n$ even: $n=2k$, so $n(m^2+1)=2k(m^2+1)$ is even.</p>
<p>Case 2, $m$ odd: $m=2j+1$, so $m^2+1=4j^2+4j+2=2(2j^2+2j+1)$ is even, and so is $n(m^2+1)$.</p>
<p>So the contrapositive holds, and the statement is true. <span class="qed">□</span></p>`,
rubric:[[1,'Correct contrapositive (“or”)'],[1,'Case n even'],[1,'Case m odd']]},
{n:14,pts:5,kind:'proof',q:R`Use induction to prove that for all $n\in\mathbb{N}$, $\displaystyle\sum_{i=1}^{n}\frac{1}{i^2}\leq2-\frac1n$.`,
sol:R`<p>Let $P(n)$ be the inequality. <b>Base case.</b> $n=1$: $1\leq2-1=1$.</p>
<p><b>Inductive step.</b> Let $k\in\mathbb{N}$ and assume $\sum_{i=1}^{k}\tfrac1{i^2}\leq2-\tfrac1k$. Then
$$\sum_{i=1}^{k+1}\frac1{i^2}=\sum_{i=1}^{k}\frac1{i^2}+\frac1{(k+1)^2}\leq2-\frac1k+\frac1{(k+1)^2}.$$
Now $\displaystyle\frac1k-\frac1{k+1}-\frac1{(k+1)^2}=\frac{(k+1)^2-k(k+1)-k}{k(k+1)^2}=\frac{1}{k(k+1)^2}\gt0$, so $-\tfrac1k+\tfrac1{(k+1)^2}\lt-\tfrac1{k+1}$. Hence $\sum_{i=1}^{k+1}\tfrac1{i^2}\lt2-\tfrac1{k+1}$, which gives $P(k+1)$. By POMI, $P(n)$ holds for all $n\in\mathbb{N}$. <span class="qed">□</span></p>`,
rubric:[[1,'Base case'],[1,'Hypothesis and goal stated'],[1,'Splits off last term and uses hypothesis'],[1,'Proves the extra inequality 1/k ≥ 1/(k+1) + 1/(k+1)²'],[1,'POMI conclusion']]},
{n:15,pts:2,kind:'proof',q:R`Let $A,B,C$ be sets. Prove: if $A\subseteq C$ and $B\subseteq C$, then $A\cup B\subseteq C$.`,
sol:R`<p>Assume $A\subseteq C$ and $B\subseteq C$. Let $x\in A\cup B$. Then $x\in A$ or $x\in B$. If $x\in A$, then $x\in C$ since $A\subseteq C$; if $x\in B$, then $x\in C$ since $B\subseteq C$. Either way $x\in C$, so $A\cup B\subseteq C$. <span class="qed">□</span></p>`,
rubric:[[1,'Arbitrary element of A ∪ B, split into cases'],[1,'Both cases land in C']]},
{n:16,pts:5,kind:'proof',q:R`Let $S=\{x\in\mathbb{Z}:\forall y\in\mathbb{Z},\ \exists z\in\mathbb{Z},\ xy=2z\}$ and $T=\{x\in\mathbb{Z}:\exists z\in\mathbb{Z},\ \forall y\in\mathbb{Z},\ x+yz=y\}$.<br>(a) Prove $6\in S$. (b) Prove $0\in T$. (c) Determine $|S\cap T|$, with justification.`,
sol:R`<p>(a) For any $y\in\mathbb{Z}$, take $z=3y\in\mathbb{Z}$: $6y=2(3y)$. So $6\in S$.</p>
<p>(b) Take $z=1$: for every $y$, $0+y\cdot1=y$. So $0\in T$.</p>
<p>(c) If $x\in T$, some $z$ satisfies $x+yz=y$ for all $y$; with $y=0$ this gives $x=0$. So $T\subseteq\{0\}$, and with (b), $T=\{0\}$. Also $0\in S$ (for any $y$, $0\cdot y=0=2\cdot0$). So $S\cap T=\{0\}$ and $|S\cap T|=1$.</p>`,
rubric:[[1,'(a) z chosen in terms of y'],[1,'(b) z = 1 for every y'],[1,'(c) y = 0 shows T ⊆ {0}'],[1,'(c) 0 ∈ S'],[1,'(c) |S ∩ T| = 1']]}
]}
};
