UNITS.push({id:'u5',n:5,short:'Implications and divisibility',title:'Direct proofs, parity and divisibility',los:'LO 8–9 · Φ 3.3–3.4',time:'60 min',
lesson:R`
<p class="lede">Divisibility shows up on every MATH 135 assessment. The good news: almost every divisibility proof uses the same three-step routine, and the two results you need (TD and DIC) are printed on the reference sheet.</p>
<h2>Proving an implication directly</h2>
<div class="tmpl"><span class="lab">Template · direct proof of $\forall x\in S,\ A(x)\Rightarrow B(x)$</span>
<ol><li>Let $x\in S$ be arbitrary.</li><li>Assume $A(x)$ (the hypothesis).</li><li>Use definitions and known results to reach $B(x)$.</li></ol></div>
<ul>
<li>Hypothesis with “and”: you get to use both parts.</li>
<li>Hypothesis with “or”: split into cases, one for each part.</li>
<li>Conclusion with “or”: assume the hypothesis <b>and</b> that the first part is false, then prove the second part. (That's $A\Rightarrow(B\vee C)\equiv(A\wedge\neg B)\Rightarrow C$.) Cases work too.</li>
</ul>
<div class="ex"><span class="lab">Worked example · parity</span>
<p>Prove: for all integers $a$, if $a$ is odd then $3a^2+4a-1$ is even.</p>
<p>Let $a\in\mathbb{Z}$ and assume $a$ is odd, so $a=2k+1$ for some $k\in\mathbb{Z}$. Then
$$3a^2+4a-1=3(4k^2+4k+1)+4(2k+1)-1=12k^2+20k+6=2(6k^2+10k+3).$$ Since $6k^2+10k+3\in\mathbb{Z}$, the expression is even. <span class="qed">□</span></p></div>
<p>Useful parity facts you can prove in one line each (and may need to): even ± even = even, odd ± odd = even, even + odd = odd, odd × odd = odd, even × anything = even. For a proof, show the algebra rather than just quoting them; a short phrase like “the product of odd integers is odd” is generally accepted on quizzes, as the official W4 solutions show.</p>
<h2>Divisibility</h2>
<div class="def"><span class="lab">Definition · divides (memorize exactly)</span>For integers $m$ and $n$, $m\mid n$ means there exists an integer $k$ such that $n=km$. Then $m$ is a divisor (factor) of $n$, and $n$ is a multiple of $m$.</div>
<ul>
<li>$m\mid n$ is a <b>statement</b> (true or false), not a number. Never write $3\mid 12=4$.</li>
<li>Every integer divides 0 ($0=0\cdot m$). $0\mid n$ only when $n=0$. $1\mid n$ and $n\mid n$ always.</li>
<li>$m\nmid n$ means “does not divide”.</li>
</ul>
<div class="tmpl"><span class="lab">The three-step routine for divisibility</span>
<ol><li><b>Unpack</b> every hypothesis with the definition: $a\mid b$ becomes $b=ka$ for some $k\in\mathbb{Z}$. Use a different letter each time.</li>
<li><b>Substitute and rearrange</b> the expression in the conclusion.</li>
<li><b>Repack:</b> show it equals (the divisor) × (an integer), and say why that bracket is an integer.</li></ol></div>
<h3>The two results on your reference sheet</h3>
<div class="def"><span class="lab">TD · Transitivity of Divisibility</span>If $a\mid b$ and $b\mid c$, then $a\mid c$.<br><i>Example:</i> if $12\mid a$, $a\mid b$ and $b\mid c$, then $12\mid c$ by TD (twice), and since $2\mid12$, TD again gives $2\mid c$, so $c$ is even.</div>
<div class="def"><span class="lab">DIC · Divisibility of Integer Combinations</span>If $a\mid b$ and $a\mid c$, then $a\mid(bx+cy)$ for all integers $x,y$.<br><i>Example:</i> if $a\mid(b+2)$ and $a\mid(b+7)$, then by DIC with $x=-1$, $y=1$: $a\mid\big((b+7)-(b+2)\big)$, so $a\mid5$.</div>
<p>When you use DIC, say which $x$ and $y$ you chose. When you use either result, name it.</p>
<h2>Disproving divisibility claims</h2>
<p>Many “prove or disprove” parts are false. Try small numbers. Classic false claims:</p>
<ul>
<li>“If $a\mid bc$ then $a\mid b$ or $a\mid c$.” False: $6\mid 2\cdot3$, but $6\nmid2$ and $6\nmid3$.</li>
<li>“If $a\mid(b+c)$ then $a\mid b$ and $a\mid c$.” False: $2\mid(1+1)$ but $2\nmid1$. (This is the converse of DIC, which fails.)</li>
<li>“If $a\mid(2b+7c)$ then $a\mid2b$.” False: $a=3,b=1,c=1$ gives $3\mid9$ but $3\nmid2$.</li>
</ul>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Using the same letter $k$ for two different hypotheses ($b=ka$ and $c=ka$ secretly says $b=c$).</li>
<li>Writing $\tfrac{n}{m}$ instead of $n=km$. Division takes you out of the integers.</li>
<li>Forgetting to say why the final bracket is an integer.</li>
<li>Applying DIC without naming it or without checking both hypotheses $a\mid b$ and $a\mid c$.</li></ul></div>`,
checks:[
{q:R`What does $7\mid n$ mean?`,o:[R`There exists $k\in\mathbb{Z}$ with $n=7k$`,R`$\tfrac{n}{7}$`,R`There exists $k\in\mathbb{Z}$ with $7=kn$`,R`$n$ divided by 7 has remainder 7`],a:0,why:R`$m\mid n$ means $n=km$ for some integer $k$. It's a true/false statement, not a fraction.`},
{q:R`Which of these is true?`,o:[R`$0\mid 5$`,R`$5\mid 0$`,R`$0\mid 0$ is false`,R`$5\mid 0$ is false`],a:1,why:R`$0=0\cdot5$, so $5\mid0$. And $0\mid5$ would need $5=k\cdot0$, impossible. ($0\mid0$ is true: $0=1\cdot0$.)`},
{q:R`True or false: for all integers $a,b$, if $15\mid a$ and $a\mid b$, then $5\mid b$.`,o:['True','False'],a:0,why:R`$5\mid15$ and $15\mid a$ give $5\mid a$ by TD; with $a\mid b$, TD again gives $5\mid b$.`},
{q:R`True or false: for all integers $x,y$, $6\mid(12x-18y)$.`,o:['True','False'],a:0,why:R`$12x-18y=6(2x-3y)$ and $2x-3y\in\mathbb{Z}$. (On Fall 2025, a similar “$4\nmid(8x-24y)$” statement was false for the same reason.)`},
{q:R`True or false: for all integers $a,b$, if $a\mid(b+3)$ and $a\mid(b+10)$, then $a\mid7$.`,o:['True','False'],a:0,why:R`DIC with $x=-1,y=1$: $a\mid\big((b+10)-(b+3)\big)=7$.`},
{q:R`True or false: for all integers $a,b,c$, if $a\mid(b+c)$ then $a\mid b$.`,o:['True','False'],a:1,why:R`Counterexample: $a=2,b=1,c=1$. $2\mid2$ but $2\nmid1$.`},
{q:R`True or false: for all integers $a,b,c$, if $a\mid bc$ then $a\mid b$ or $a\mid c$.`,o:['True','False'],a:1,why:R`$a=6,b=2,c=3$: $6\mid6$, but $6\nmid2$ and $6\nmid3$.`},
{q:R`True or false: for all integers $a,b$, if $a\mid b$ then $a^2\mid b^2$.`,o:['True','False'],a:0,why:R`$b=ka$ gives $b^2=k^2a^2$, and $k^2\in\mathbb{Z}$.`},
{q:R`True or false: for every integer $n$, $n^2+n$ is even.`,o:['True','False'],a:0,why:R`$n^2+n=n(n+1)$, a product of two consecutive integers, one of which is even. (Or check the cases $n$ even and $n$ odd.)`},
{q:R`Which is a correct use of DIC?`,o:[R`Since $a\mid b$ and $a\mid c$, by DIC $a\mid(3b-5c)$.`,R`Since $a\mid(b+c)$, by DIC $a\mid b$.`,R`Since $a\mid b$, by DIC $a\mid(b+1)$.`,R`Since $a\mid b$ and $b\mid c$, by DIC $a\mid c$.`],a:0,why:R`DIC needs $a$ to divide both $b$ and $c$, then gives any integer combination. Option D is TD, not DIC.`}
],
proofs:[
{q:R`Prove: for all integers $a$, if $a$ is odd, then $a^2+3a+5$ is odd.`,
hints:[R`Write $a=2k+1$ and expand.`,R`You want the result in the form $2(\text{integer})+1$.`],
sol:R`<p>Let $a\in\mathbb{Z}$ and assume $a$ is odd. Then $a=2k+1$ for some $k\in\mathbb{Z}$, and
$$a^2+3a+5=(4k^2+4k+1)+(6k+3)+5=4k^2+10k+9=2(2k^2+5k+4)+1.$$
Since $2k^2+5k+4\in\mathbb{Z}$, $a^2+3a+5$ is odd. <span class="qed">□</span></p>`,
rubric:[[1,'Assumes a odd and writes a = 2k + 1 with k an integer'],[1,'Correct expansion'],[1,'Writes as 2(integer) + 1 and says the bracket is an integer']]},
{q:R`Indicate true or false, then prove or disprove.<br>(a) For all integers $a$ and $b$, if $a\mid(b+4)$ and $a\mid(b+11)$, then $a\mid7$.<br>(b) For all integers $a,b,c$, if $a\mid(3b+5c)$, then $a\mid3b$.`,
hints:[R`(a) DIC with a well-chosen $x$ and $y$.`,R`(b) Try $a=2$ and small $b,c$ that make $3b+5c$ even.`],
sol:R`<p>(a) <b>True.</b> Let $a,b\in\mathbb{Z}$ and assume $a\mid(b+4)$ and $a\mid(b+11)$. By DIC with $x=-1$ and $y=1$, $a\mid\big(-(b+4)+(b+11)\big)$, that is, $a\mid7$. <span class="qed">□</span></p>
<p>(b) <b>False.</b> Take $a=2$, $b=1$, $c=1$. Then $3b+5c=8$ and $2\mid8$, so the hypothesis holds. But $3b=3$ and $2\nmid3$. So the implication fails for these values.</p>`,
rubric:[[1,'(a) True, cites DIC'],[1,'(a) states x and y and the resulting combination'],[1,'(b) False with specific values'],[1,'(b) verifies hypothesis true AND conclusion false']]},
{q:R`Prove: for all integers $a,b,c$, if $a\mid b$ and $b\mid c$, then $a^2\mid bc$.`,
hints:[R`Unpack: $b=ka$ and $c=\ell b$ with different letters.`,R`Write $bc$ entirely in terms of $a$.`],
sol:R`<p>Let $a,b,c\in\mathbb{Z}$ and assume $a\mid b$ and $b\mid c$. Then $b=ka$ and $c=\ell b$ for some $k,\ell\in\mathbb{Z}$. So $c=\ell ka$ and
$$bc=(ka)(\ell ka)=(k^2\ell)a^2.$$ Since $k^2\ell\in\mathbb{Z}$, $a^2\mid bc$. <span class="qed">□</span></p>`,
rubric:[[1,'Unpacks both hypotheses with different integer letters'],[1,'Substitutes to express bc in terms of a²'],[1,'Concludes with “k²ℓ is an integer, so a² | bc”']]},
{q:R`Prove: for all integers $n$, if $3\mid(n-1)$, then $3\mid(n^2+n+1)$.`,
hints:[R`$n-1=3k$, so $n=3k+1$.`],
sol:R`<p>Let $n\in\mathbb{Z}$ and assume $3\mid(n-1)$. Then $n-1=3k$ for some $k\in\mathbb{Z}$, so $n=3k+1$ and
$$n^2+n+1=(9k^2+6k+1)+(3k+1)+1=9k^2+9k+3=3(3k^2+3k+1).$$ Since $3k^2+3k+1\in\mathbb{Z}$, $3\mid(n^2+n+1)$. <span class="qed">□</span></p>`,
rubric:[[1,'Unpacks the hypothesis'],[1,'Correct algebra'],[1,'Repacks as 3 × integer with justification']]}
]});

UNITS.push({id:'u6',n:6,short:'Contrapositive and contradiction',title:'Proof by contrapositive and by contradiction',los:'LO 8, 11 · Φ 3.5–3.6',time:'50 min',
lesson:R`
<p class="lede">When a direct proof gets stuck, these are the two moves that rescue it. The question is usually not “can I do it?” but “which one makes it easy?”.</p>
<h2>Contrapositive</h2>
<p>Since $A\Rightarrow B\equiv\neg B\Rightarrow\neg A$, proving the contrapositive proves the original.</p>
<div class="tmpl"><span class="lab">Template</span>
<ol><li>Write: “We prove the contrapositive: for all …, if $\neg B$ then $\neg A$.” Write out $\neg B$ and $\neg A$ explicitly, with no “not”.</li>
<li>Let the variables be arbitrary, assume $\neg B$, deduce $\neg A$ directly.</li>
<li>Conclude: “Since the contrapositive is true, the original statement is true.”</li></ol></div>
<p><b>When to choose it:</b> the conclusion has “not” in it ($\nmid$, odd, irrational, $\neq$), or the hypothesis is a messy expression while the conclusion is about simple variables. Turning it around lets you start from the simple, usable information.</p>
<div class="ex"><span class="lab">Worked example</span>
<p>Prove: for all integers $n$, if $n^2$ is even, then $n$ is even.</p>
<p>Directly, $n^2=2k$ gives nothing useful about $n$. So we prove the contrapositive: if $n$ is odd, then $n^2$ is odd. Let $n$ be odd, $n=2k+1$. Then $n^2=4k^2+4k+1=2(2k^2+2k)+1$ is odd. Since the contrapositive holds, so does the original. <span class="qed">□</span></p></div>
<div class="ex"><span class="lab">Exam pattern (Fall 2025, 8 points)</span>
<p>“If [big expression in $a$ and $b$] is even, then $a$ is odd or $b$ is even.” The contrapositive is “if $a$ is even <b>and</b> $b$ is odd, then [expression] is odd”. Substitute $a=2k$, $b=2\ell+1$ and simplify to $2(\dots)+1$.</p></div>
<h2>Contradiction</h2>
<div class="tmpl"><span class="lab">Template</span>
<ol><li>“Suppose, for the sake of contradiction, that [the negation of the statement].”</li>
<li>Reason until you reach something impossible: a statement and its negation both true, or $1=0$, or “$7\mid 3$”.</li>
<li>“This is a contradiction, so the original statement is true.”</li></ol></div>
<p>To prove $\forall x,\ A(x)\Rightarrow B(x)$ by contradiction, assume <b>there exists</b> $x$ with $A(x)$ <b>and</b> $\neg B(x)$.</p>
<p><b>When to choose it:</b> statements of non-existence (“there are no integers with …”), irrationality, “at least one of … is not …”, and anything where assuming the opposite hands you a concrete equation to work with.</p>
<div class="ex"><span class="lab">Worked example · non-existence by parity</span>
<p>Prove: there are no integers $p,q$ with $p^2-q^2=14$.</p>
<p>Suppose, for a contradiction, that $p,q\in\mathbb{Z}$ satisfy $p^2-q^2=14$. Then $(p-q)(p+q)=14$. Now $p+q$ and $p-q$ differ by $2q$, which is even, so they have the same parity.<br>
If both are odd, their product is odd, but 14 is even.<br>
If both are even, write $p-q=2s$, $p+q=2t$; their product is $4st$, so $4\mid14$, which is false.<br>
Either way we have a contradiction, so no such integers exist. <span class="qed">□</span></p></div>
<div class="ex"><span class="lab">Worked example · irrationality</span>
<p>Prove: if $r$ is irrational, then $\tfrac1r$ is irrational.</p>
<p>Suppose for a contradiction that $r$ is irrational and $\tfrac1r$ is rational, say $\tfrac1r=\tfrac ab$ with $a,b\in\mathbb{Z}$, $b\neq0$. Since $\tfrac1r\neq0$, also $a\neq0$, so $r=\tfrac ba$ is rational, contradicting that $r$ is irrational. <span class="qed">□</span></p></div>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Proving the converse by accident (assuming the conclusion and deriving the hypothesis).</li>
<li>Negating “or” without switching to “and” in the contrapositive.</li>
<li>In a contradiction proof, assuming “for all $x$, not …” instead of “there exists $x$ with …”.</li>
<li>Not saying which technique you're using. Markers want the announcement line.</li>
<li>Dividing by something that might be 0 (check it isn't, like $a\neq0$ above).</li></ul></div>`,
checks:[
{q:R`What is the contrapositive of “if $3\nmid n^2$, then $3\nmid n$”?`,o:[R`If $3\mid n$, then $3\mid n^2$.`,R`If $3\nmid n$, then $3\nmid n^2$.`,R`If $3\mid n^2$, then $3\mid n$.`,R`$3\nmid n^2$ and $3\mid n$.`],a:0,why:R`Swap and negate: $\neg(3\nmid n)$ is $3\mid n$. “If $3\nmid n$, then $3\nmid n^2$” is the converse and “If $3\mid n^2$, then $3\mid n$” is the inverse; neither is equivalent to the original. (The negation is “$3\nmid n^2$ and $3\mid n$”.)`},
{q:R`To prove “for all $x\in S$, if $A(x)$ then $B(x)$” by contradiction, what do you assume?`,o:[R`There exists $x\in S$ with $A(x)$ and $\neg B(x)$.`,R`For all $x\in S$, $\neg A(x)$.`,R`There exists $x\in S$ with $\neg A(x)$.`,R`For all $x\in S$, $A(x)$ and $\neg B(x)$.`],a:0,why:R`The negation of $\forall x,(A\Rightarrow B)$ is $\exists x,(A\wedge\neg B)$.`},
{q:R`Best technique for: “for all integers $n$, if $n^2$ is odd then $n$ is odd”?`,o:['Contrapositive','Direct proof','Counterexample','Induction'],a:0,why:R`Assuming $n^2$ is odd tells you little about $n$. The contrapositive starts from $n$ even, $n=2k$, which is easy.`},
{q:R`To prove $\sqrt3$ is irrational by contradiction, you start with:`,o:[R`Suppose $\sqrt3=\tfrac ab$ for some integers $a,b$ with $b\neq0$.`,R`Suppose $\sqrt3$ is irrational.`,R`Let $a,b$ be arbitrary integers.`,R`Suppose $\sqrt3\neq\tfrac ab$ for all integers.`],a:0,why:R`Assume the opposite of what you want, which is that $\sqrt3$ is rational.`},
{q:R`What is the negation of “at least one of $a,b,c$ is not a multiple of 7”?`,o:[R`$7\mid a$ and $7\mid b$ and $7\mid c$.`,R`$7\mid a$ or $7\mid b$ or $7\mid c$.`,R`$7\nmid a$ and $7\nmid b$ and $7\nmid c$.`,R`Exactly one of them is a multiple of 7.`],a:0,why:R`“At least one is not” is negated by “all are”.`},
{q:R`What is the contrapositive of “if $xy$ is odd, then $x$ is odd and $y$ is odd”?`,o:[R`If $x$ is even or $y$ is even, then $xy$ is even.`,R`If $x$ is even and $y$ is even, then $xy$ is even.`,R`If $x$ and $y$ are odd, then $xy$ is odd.`,R`If $xy$ is even, then $x$ is even or $y$ is even.`],a:0,why:R`$\neg(\text{odd}\wedge\text{odd})$ is “even or even”. “If $xy$ is even, then $x$ is even or $y$ is even” is the inverse, which is not equivalent. “If $x$ is even and $y$ is even …” forgets that De Morgan turns “and” into “or”.`},
{q:R`A student wants to show “if $5\mid n^2$ then $5\mid n$” and writes: “Assume $5\mid n$. Then $n=5k$, so $n^2=25k^2$, so $5\mid n^2$.” What did they prove?`,o:['The converse','The contrapositive','The original statement','The negation'],a:0,why:R`They assumed the conclusion and derived the hypothesis. That's the converse, which isn't equivalent.`},
{q:R`Which statement is best proved by contradiction?`,o:[R`There are no integers $m,n$ with $4m+6n=7$.`,R`$\exists n\in\mathbb{N},\ n^2=49$.`,R`$\forall n\in\mathbb{Z}$, $n^2+n$ is even.`,R`$\forall x\in\mathbb{R}$, $x^2+1\geq2x$.`],a:0,why:R`Non-existence claims are natural for contradiction: assume integers exist, then $4m+6n=2(2m+3n)$ is even but 7 is odd.`}
],
proofs:[
{q:R`Prove: for all integers $m$ and $n$, if $m^2n+3n+4m$ is odd, then $m$ is odd or $n$ is odd.`,
hints:[R`State and prove the contrapositive. What is $\neg(m \text{ odd} \vee n\text{ odd})$?`,R`If $m$ and $n$ are both even, write $m=2a$, $n=2b$.`],
sol:R`<p>We prove the contrapositive: for all integers $m,n$, if $m$ is even and $n$ is even, then $m^2n+3n+4m$ is even.</p>
<p>Let $m,n\in\mathbb{Z}$ and assume both are even: $m=2a$ and $n=2b$ for some $a,b\in\mathbb{Z}$. Then
$$m^2n+3n+4m=8a^2b+6b+8a=2(4a^2b+3b+4a).$$ Since $4a^2b+3b+4a\in\mathbb{Z}$, the expression is even. As the contrapositive is true, the original statement is true. <span class="qed">□</span></p>`,
rubric:[[1,'Announces contrapositive and states it correctly (“and”, even, even)'],[1,'Unpacks both as even with different letters'],[1,'Algebra reaches 2(integer) with justification and conclusion']]},
{q:R`Prove that there do not exist integers $p$ and $q$ such that $p^2-q^2=10$.`,
hints:[R`Factor: $(p-q)(p+q)=10$.`,R`$p+q$ and $p-q$ always have the same parity, because they differ by $2q$.`],
sol:R`<p>Suppose for a contradiction that $p,q\in\mathbb{Z}$ with $p^2-q^2=10$, so $(p-q)(p+q)=10$. Since $(p+q)-(p-q)=2q$ is even, $p-q$ and $p+q$ are both even or both odd.</p>
<p>If both are odd, their product is odd, but 10 is even: contradiction.</p>
<p>If both are even, say $p-q=2s$ and $p+q=2t$ with $s,t\in\mathbb{Z}$, then $10=4st$, so $4\mid10$, which is false: contradiction.</p>
<p>Hence no such integers exist. <span class="qed">□</span></p>`,
rubric:[[1,'Sets up contradiction and factors'],[1,'Explains why the two factors share parity'],[1,'Rules out both-odd case'],[1,'Rules out both-even case (4 | 10 false)']]},
{q:R`Prove: for all real numbers $r$, if $r$ is irrational, then $2r+1$ is irrational.`,
hints:[R`Contrapositive: if $2r+1$ is rational, then $r$ is rational.`],
sol:R`<p>We prove the contrapositive: if $2r+1$ is rational, then $r$ is rational. Assume $2r+1=\tfrac ab$ with $a,b\in\mathbb{Z}$, $b\neq0$. Then
$$r=\frac{\tfrac ab-1}{2}=\frac{a-b}{2b}.$$ Here $a-b\in\mathbb{Z}$ and $2b\in\mathbb{Z}$ with $2b\neq0$, so $r\in\mathbb{Q}$. Hence the original statement holds. <span class="qed">□</span></p>`,
rubric:[[1,'Contrapositive (or contradiction) set up correctly'],[1,'Writes 2r + 1 = a/b with b ≠ 0'],[1,'Solves for r as a fraction of integers with nonzero denominator']]},
{q:R`Prove: for all integers $a,b,c$, if $a^2+5b+c^4=1000$, then at least one of $a$, $b$ or $c$ is not divisible by 7.`,
hints:[R`Contradiction: suppose $7$ divides all three.`,R`Then $7\mid a^2$ and $7\mid c^4$ (why?), and DIC gives $7\mid(a^2+5b+c^4)$. Is $7\mid1000$?`],
sol:R`<p>Suppose for a contradiction that $a,b,c\in\mathbb{Z}$ with $a^2+5b+c^4=1000$ and $7\mid a$, $7\mid b$, $7\mid c$.</p>
<p>Since $7\mid a$ and $a\mid a^2$, TD gives $7\mid a^2$. Similarly $7\mid c$ and $c\mid c^4$ give $7\mid c^4$. Since $7\mid b$, by DIC (applied twice) $7\mid(a^2+5b+c^4)$, so $7\mid1000$. But $1000=7\cdot142+6$, so $7\nmid1000$. Contradiction. <span class="qed">□</span></p>`,
rubric:[[1,'Correct contradiction assumption (7 divides all three)'],[1,'Justifies 7 | a² and 7 | c⁴ (TD or algebra)'],[1,'DIC gives 7 | 1000'],[1,'Shows 7 ∤ 1000 and concludes']]}
]});
