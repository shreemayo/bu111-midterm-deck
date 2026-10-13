UNITS.push({id:'u3',n:3,short:'Logic and implications',title:'Truth tables, equivalence and the anatomy of an implication',los:'LO 4–5 · Φ 2.1–2.6',time:'60 min',
lesson:R`
<p class="lede">Every midterm has a truth-table question (3 points) and a 5 or 6 point “state the hypothesis, conclusion, converse, contrapositive and negation” question. Both are close to free once you know the rules below.</p>
<h2>The five connectives</h2>
<p>$A$ and $B$ are statement variables (stand-ins for any statement). Rows are always listed in the order TT, TF, FT, FF.</p>
<div class="scroll"><table><thead><tr><th>$A$</th><th>$B$</th><th>$\neg A$</th><th>$A\wedge B$</th><th>$A\vee B$</th><th>$A\Rightarrow B$</th><th>$A\Leftrightarrow B$</th></tr></thead>
<tbody><tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>
<tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td><b>F</b></td><td>F</td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr>
<tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr></tbody></table></div>
<ul>
<li>$\vee$ is inclusive: “or both”.</li>
<li>$A\Rightarrow B$ is false in <b>exactly one</b> row: hypothesis true, conclusion false. When $A$ is false the implication is automatically true (it made no promise).</li>
<li>$A\Leftrightarrow B$ is true when $A$ and $B$ have the same truth value.</li>
</ul>
<p>With three variables there are $2^3=8$ rows: TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF.</p>
<h2>Logical equivalence</h2>
<div class="def"><span class="lab">Definition</span>$X\equiv Y$ means $X$ and $Y$ have the same truth value in <b>every</b> row of the truth table. To show two expressions are <b>not</b> equivalent, point to one row where they differ.</div>
<div class="tmpl"><span class="lab">Laws to memorize (they are not on the reference sheet)</span>
<ul>
<li>Double negation: $\neg(\neg A)\equiv A$</li>
<li>De Morgan: $\neg(A\wedge B)\equiv\neg A\vee\neg B$, $\ \neg(A\vee B)\equiv\neg A\wedge\neg B$</li>
<li>Commutative, associative; distributive: $A\wedge(B\vee C)\equiv(A\wedge B)\vee(A\wedge C)$, $\ A\vee(B\wedge C)\equiv(A\vee B)\wedge(A\vee C)$</li>
<li>Implication as “or”: $A\Rightarrow B\equiv\neg A\vee B$</li>
<li>Negated implication: $\neg(A\Rightarrow B)\equiv A\wedge\neg B$</li>
<li>Contrapositive: $A\Rightarrow B\equiv\neg B\Rightarrow\neg A$</li>
<li>If and only if: $A\Leftrightarrow B\equiv(A\Rightarrow B)\wedge(B\Rightarrow A)$</li>
<li>“Or” in the hypothesis: $(A\vee B)\Rightarrow C\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$</li>
<li>“Or” in the conclusion: $A\Rightarrow(B\vee C)\equiv(A\wedge\neg B)\Rightarrow C$</li>
</ul></div>
<div class="ex"><span class="lab">Proving an equivalence without a table</span>
<p>Show $\neg(A\wedge\neg B)\equiv A\Rightarrow B$.</p>
<p>$\neg(A\wedge\neg B)\equiv\neg A\vee\neg(\neg B)$ (De Morgan) $\equiv\neg A\vee B$ (double negation) $\equiv A\Rightarrow B$ (implication as “or”). Name a law at every step.</p></div>
<h2>The anatomy of an implication</h2>
<p>For $A\Rightarrow B$, “if $A$ then $B$”:</p>
<div class="scroll"><table><thead><tr><th class="l">Name</th><th class="l">Form</th><th class="l">Equivalent to the original?</th></tr></thead><tbody>
<tr><td class="l">Hypothesis</td><td class="l">$A$</td><td class="l">n/a</td></tr>
<tr><td class="l">Conclusion</td><td class="l">$B$</td><td class="l">n/a</td></tr>
<tr><td class="l">Converse</td><td class="l">$B\Rightarrow A$</td><td class="l"><b>No.</b> Can have a different truth value.</td></tr>
<tr><td class="l">Contrapositive</td><td class="l">$\neg B\Rightarrow\neg A$</td><td class="l"><b>Yes, always.</b></td></tr>
<tr><td class="l">Negation</td><td class="l">$A\wedge\neg B$</td><td class="l">Opposite truth value</td></tr>
</tbody></table></div>
<div class="ex"><span class="lab">Worked example, exam format</span>
<p>$S(a,b)$: If $3\mid ab$, then $3\mid a$ or $3\mid b$.</p>
<ul>
<li>Hypothesis: $3\mid ab$.</li>
<li>Conclusion: $3\mid a$ or $3\mid b$.</li>
<li>Converse: If $3\mid a$ or $3\mid b$, then $3\mid ab$.</li>
<li>Contrapositive: If $3\nmid a$ <b>and</b> $3\nmid b$, then $3\nmid ab$. (De Morgan turned “or” into “and”.)</li>
<li>Negation, no words and no $\neg$: $\ (3\mid ab)\wedge(3\nmid a)\wedge(3\nmid b)$.</li>
</ul>
<p>If the statement had been “for all integers $a,b$, $S(a,b)$”, the negation would be $\exists a,b\in\mathbb{Z},\ (3\mid ab)\wedge(3\nmid a)\wedge(3\nmid b)$.</p></div>
<h2>Working backwards from truth values</h2>
<p>If you're told a compound statement is true or false, deduce the pieces. For example, if $(A\wedge B)\Rightarrow C$ is false, the only way is $A\wedge B$ true and $C$ false, so $A$ = T, $B$ = T, $C$ = F.</p>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Writing the negation of an implication as another implication. It's an “and”.</li>
<li>Forgetting to flip “or” to “and” inside a contrapositive or negation.</li>
<li>In the contrapositive of “if $P$ then $Q$”, swapping the order but forgetting to negate (that's the converse).</li>
<li>Negating “even” as “not even”. The exam wants “odd”, and “$\nmid$” for “does not divide”, with no words.</li></ul></div>`,
checks:[
{q:R`In which situation is $A\Rightarrow B$ false?`,o:[R`$A$ false, $B$ true`,R`$A$ true, $B$ false`,R`$A$ false, $B$ false`,R`Whenever $A$ is false`],a:1,why:R`An implication only breaks its promise when the hypothesis holds and the conclusion doesn't.`},
{q:R`True or false: for statement variables $P,Q,R$: $\ P\Rightarrow(Q\vee R)\ \equiv\ (P\wedge\neg Q)\Rightarrow R$.`,o:['True','False'],a:0,why:R`This is the “or in the conclusion” law. Both sides are false only when $P$ is T, $Q$ is F and $R$ is F.`},
{q:R`Which is equivalent to $\neg(P\Rightarrow Q)$?`,o:[R`$P\wedge\neg Q$`,R`$\neg P\Rightarrow\neg Q$`,R`$(\neg P)\Rightarrow Q$`,R`$\neg P\wedge Q$`],a:0,why:R`$P\Rightarrow Q$ is false exactly when $P$ is true and $Q$ is false. A Fall 2025 question asked whether $\neg(P\Rightarrow Q)\equiv(\neg P)\Rightarrow Q$: it isn't (they differ in the TT row).`},
{q:R`What is the converse of “if $n$ is prime, then $n$ is odd”?`,o:[R`If $n$ is odd, then $n$ is prime.`,R`If $n$ is not odd, then $n$ is not prime.`,R`If $n$ is not prime, then $n$ is not odd.`,R`$n$ is prime and $n$ is even.`],a:0,why:R`The converse swaps hypothesis and conclusion. “If $n$ is not odd, then $n$ is not prime” is the contrapositive, “$n$ is prime and $n$ is even” is the negation, and “If $n$ is not prime, then $n$ is not odd” is the inverse.`},
{q:R`What is the contrapositive of “for $x\in\mathbb{R}$, if $x\gt2$ then $x^2\gt4$”?`,o:[R`If $x^2\leq4$ then $x\leq2$.`,R`If $x^2\gt4$ then $x\gt2$.`,R`If $x\leq2$ then $x^2\leq4$.`,R`If $x^2\lt4$ then $x\lt2$.`],a:0,why:R`Swap and negate both parts. The negation of $\gt$ is $\leq$, not $\lt$.`},
{q:R`Are $(A\wedge B)\Rightarrow A$ and $(\neg A)\vee B$ logically equivalent?`,o:['Yes','No'],a:1,why:R`In the row $A$ = T, $B$ = F: $(A\wedge B)\Rightarrow A$ is T (false hypothesis), but $\neg A\vee B$ is F. One differing row is enough.`,hint:'Look for a single row where they disagree. Try A true, B false.'},
{q:R`What is the negation of “if $n$ is even, then $n^2$ is even” (an open sentence in $n$), without words other than even/odd?`,o:[R`$n$ is even and $n^2$ is odd.`,R`If $n$ is odd, then $n^2$ is odd.`,R`If $n$ is even, then $n^2$ is odd.`,R`$n$ is odd or $n^2$ is even.`],a:0,why:R`$\neg(A\Rightarrow B)\equiv A\wedge\neg B$.`},
{q:R`Simplify $\neg(A\vee\neg B)$.`,o:[R`$\neg A\wedge B$`,R`$\neg A\vee B$`,R`$A\wedge\neg B$`,R`$\neg A\wedge\neg B$`],a:0,why:R`De Morgan: $\neg A\wedge\neg(\neg B)$, then double negation gives $\neg A\wedge B$.`},
{q:R`If $(A\wedge B)\Rightarrow C$ is false, what are the truth values of $A,B,C$?`,o:['T, T, F','F, F, T','T, F, F','Cannot be determined'],a:0,why:R`The implication is false only if its hypothesis $A\wedge B$ is true (so both are T) and $C$ is F.`},
{q:R`What is the contrapositive of “if $a$ is odd or $b$ is even, then $c$ is even”?`,o:[R`If $c$ is odd, then $a$ is even and $b$ is odd.`,R`If $c$ is odd, then $a$ is even or $b$ is odd.`,R`If $c$ is even, then $a$ is odd or $b$ is even.`,R`If $a$ is even and $b$ is odd, then $c$ is odd.`],a:0,why:R`$\neg(\text{conclusion})\Rightarrow\neg(\text{hypothesis})$, and De Morgan turns the “or” into “and”.`}
],
proofs:[
{q:R`Let $A,B,C$ be statement variables. Use a truth table to prove that $\ (A\Rightarrow B)\wedge(A\Rightarrow C)\ \equiv\ A\Rightarrow(B\wedge C)$.`,
hints:[R`Three variables means 8 rows. Make columns for $A\Rightarrow B$, $A\Rightarrow C$, their “and”, then $B\wedge C$ and $A\Rightarrow(B\wedge C)$.`],
sol:R`<div class="scroll"><table><thead><tr><th>A</th><th>B</th><th>C</th><th>A⇒B</th><th>A⇒C</th><th>(A⇒B)∧(A⇒C)</th><th>B∧C</th><th>A⇒(B∧C)</th></tr></thead><tbody>
<tr><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td><td><b>T</b></td><td>T</td><td><b>T</b></td></tr>
<tr><td>T</td><td>T</td><td>F</td><td>T</td><td>F</td><td><b>F</b></td><td>F</td><td><b>F</b></td></tr>
<tr><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td><b>F</b></td><td>F</td><td><b>F</b></td></tr>
<tr><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td><td><b>F</b></td><td>F</td><td><b>F</b></td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td><td><b>T</b></td><td>T</td><td><b>T</b></td></tr>
<tr><td>F</td><td>T</td><td>F</td><td>T</td><td>T</td><td><b>T</b></td><td>F</td><td><b>T</b></td></tr>
<tr><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td><td><b>T</b></td><td>F</td><td><b>T</b></td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>T</td><td>T</td><td><b>T</b></td><td>F</td><td><b>T</b></td></tr></tbody></table></div>
<p>The two bold columns agree in every row, so the expressions are logically equivalent. <span class="qed">□</span></p>`,
rubric:[[1,'All 8 rows in standard order'],[1,'Intermediate columns correct'],[1,'Final columns correct and the conclusion stated (columns identical in every row)']]},
{q:R`Without using a truth table, prove that $\ \neg(A\Rightarrow\neg B)\equiv A\wedge B$. Name the law used at each step.`,
hints:[R`Rewrite the implication as an “or” first, or use the negated-implication law directly.`],
sol:R`<p>$\neg(A\Rightarrow\neg B)\equiv\neg(\neg A\vee\neg B)$ (implication as “or”)<br>
$\equiv\neg(\neg A)\wedge\neg(\neg B)$ (De Morgan)<br>
$\equiv A\wedge B$ (double negation). <span class="qed">□</span></p>
<p class="paper-note">Also fine: $\neg(A\Rightarrow\neg B)\equiv A\wedge\neg(\neg B)\equiv A\wedge B$.</p>`,
rubric:[[1,'Valid first rewrite with law named'],[1,'Correct chain ending at A ∧ B, each step named']]},
{q:R`Consider the implication, for $x\in\mathbb{R}$:<br>$S(x)$: If $x^2-5x+6\lt0$, then $2\lt x\lt 3$.<br>(a) State the hypothesis. (b) State the conclusion. (c) State the converse. (d) State the contrapositive. (e) State the negation of $S(x)$ without the $\neg$ symbol or the word “not”. (f) Prove $\forall x\in\mathbb{R},\ S(x)$.`,
hints:[R`For (d) and (e): the negation of $2\lt x\lt3$ (which means $x\gt2$ and $x\lt3$) is $x\leq2$ or $x\geq3$.`,R`For (f): factor $x^2-5x+6=(x-2)(x-3)$. A product is negative exactly when the factors have opposite signs.`],
sol:R`<p>(a) $x^2-5x+6\lt0$.<br>(b) $2\lt x\lt3$.<br>(c) If $2\lt x\lt3$, then $x^2-5x+6\lt0$.<br>(d) If $x\leq2$ or $x\geq3$, then $x^2-5x+6\geq0$.<br>(e) $(x^2-5x+6\lt0)\wedge\big((x\leq2)\vee(x\geq3)\big)$.</p>
<p>(f) Let $x\in\mathbb{R}$ be arbitrary and assume $x^2-5x+6\lt0$, that is, $(x-2)(x-3)\lt0$. Then the two factors have opposite signs. Since $x-3\lt x-2$, the smaller one must be the negative one: $x-3\lt0$ and $x-2\gt0$. Therefore $2\lt x\lt3$. <span class="qed">□</span></p>`,
rubric:[[1,'(a) and (b) correct'],[1,'(c) converse correct'],[1,'(d) contrapositive with “or” and ≤ / ≥'],[1,'(e) negation as hypothesis AND negated conclusion'],[1,'(f) starts “let x be arbitrary, assume the hypothesis”'],[1,'(f) factoring and sign argument reach 2 < x < 3']]},
{q:R`Suppose $P\Rightarrow(Q\wedge\neg R)$ is false and $Q$ is true. Determine, with justification, the truth values of $P$ and $R$.`,
hints:[R`An implication is false in exactly one situation.`],
sol:R`<p>Since the implication is false, its hypothesis $P$ is true and its conclusion $Q\wedge\neg R$ is false. Since $Q$ is true and $Q\wedge\neg R$ is false, $\neg R$ must be false, so $R$ is true. Answer: $P$ = T and $R$ = T. <span class="qed">□</span></p>`,
rubric:[[1,'Uses: false implication means hypothesis T, conclusion F'],[1,'Deduces P = T and R = T with reasons']]}
]});

UNITS.push({id:'u4',n:4,short:'Proving ∀ and ∃',title:'Proving and disproving “for all” and “there exists”',los:'LO 6–7 · Φ 3.1–3.2',time:'50 min',
lesson:R`
<p class="lede">You now know how to decide whether a quantified statement is true. This unit is about writing it up as a proof that earns full marks.</p>
<h2>The four moves</h2>
<div class="tmpl"><span class="lab">Templates</span>
<ul>
<li><b>Prove $\forall x\in S,\ P(x)$:</b> “Let $x\in S$ be arbitrary.” Then show $P(x)$ using only the fact that $x\in S$. You may not pick a specific number.</li>
<li><b>Disprove $\forall x\in S,\ P(x)$:</b> give one specific counterexample $x\in S$ and show $P(x)$ is false for it.</li>
<li><b>Prove $\exists x\in S,\ P(x)$:</b> name a specific $x\in S$ and verify $P(x)$. How you found it is rough work and doesn't need to appear.</li>
<li><b>Disprove $\exists x\in S,\ P(x)$:</b> prove the negation $\forall x\in S,\ \neg P(x)$, using the first template.</li>
</ul></div>
<p><b>Nested:</b> to prove $\forall x\,\exists y$, write “Let $x$ be arbitrary. Choose $y=$ (formula in $x$). Then …” and verify. To prove $\exists y\,\forall x$, choose one $y$ first, then let $x$ be arbitrary.</p>
<h2>Proving inequalities and identities</h2>
<p>The most common mistake on first-year proofs is <b>starting from what you want to prove</b> and simplifying until you reach something true. That's circular. Do that in rough work, then write the proof forwards, starting from something known to be true.</p>
<div class="ex"><span class="lab">Worked example</span>
<p>Prove: for all $x\in\mathbb{R}$, $x^2+1\geq 2x$.</p>
<p><i>Rough work (not the proof):</i> $x^2+1\geq2x \iff x^2-2x+1\geq0\iff(x-1)^2\geq0$. Square found.</p>
<p><b>Proof.</b> Let $x\in\mathbb{R}$ be arbitrary. Since the square of a real number is non-negative, $(x-1)^2\geq0$. Expanding, $x^2-2x+1\geq0$, so $x^2+1\geq2x$. <span class="qed">□</span></p></div>
<p><b>Completing the square</b> is the standard tool for quadratic inequalities in two variables: $p^2+5q^2-4pq=(p-2q)^2+q^2\geq0$.</p>
<p><b>Identities:</b> start from one side (usually the messier one, LS) and transform it step by step until you reach the other side (RS). Never start with “LS = RS”.</p>
<p><b>Cases:</b> when one argument doesn't fit every element (absolute values, parity, signs), split the domain into cases that cover everything, and prove each case.</p>
<div class="ex"><span class="lab">Worked example with cases</span>
<p>Prove: for all $x\in\mathbb{R}$, $|x-1|+|x+1|\geq2$.</p>
<p>Let $x\in\mathbb{R}$ be arbitrary.<br>
Case 1, $x\geq1$: both inside terms are $\geq0$, so the sum is $(x-1)+(x+1)=2x\geq2$.<br>
Case 2, $-1\leq x\lt1$: the sum is $(1-x)+(x+1)=2\geq2$.<br>
Case 3, $x\lt-1$: the sum is $(1-x)+(-x-1)=-2x\gt2$.<br>
The cases cover all real $x$, so the inequality holds. <span class="qed">□</span></p></div>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>“Proving” a $\forall$ statement with examples. Checking $x=1,2,3$ proves nothing.</li>
<li>Giving a counterexample without showing the calculation that it fails.</li>
<li>For an $\exists$ claim, forgetting to verify that the value is in the domain (e.g. that it is an integer, or a natural number).</li>
<li>Circular proofs that start from the conclusion.</li>
<li>On “indicate true or false, then prove or disprove” questions, you must circle the answer <b>and</b> justify it.</li></ul></div>`,
checks:[
{q:R`To prove “for all integers $n$, $n^2+n$ is even”, how should the proof begin?`,o:[R`Let $n$ be an arbitrary integer.`,R`Let $n=2$. Then $n^2+n=6$, which is even.`,R`Assume $n^2+n$ is even.`,R`Suppose there exists an integer $n$.`],a:0,why:R`A $\forall$ proof works with a general element. “Assume $n^2+n$ is even” assumes the conclusion, which is circular, and checking $n=2$ is only one example.`},
{q:R`To disprove “for all $n\in\mathbb{N}$, $n^2+n+41$ is prime”, what do you need?`,o:[R`One specific $n$ where $n^2+n+41$ is not prime, with the factoring shown`,R`A proof that it is composite for every $n$`,R`A general argument with $n$ arbitrary`,R`Checking the first 40 values`],a:0,why:R`One counterexample disproves a $\forall$. For example $n=41$: $41^2+41+41=41\cdot43$.`},
{q:R`To prove $\exists x\in\mathbb{R},\ x^3=x+6$, which is enough?`,o:[R`Take $x=2$: $2^3=8=2+6$.`,R`Show the equation is cubic, so it has a root.`,R`Assume such an $x$ exists and solve.`,R`Show it's true for every $x$.`],a:0,why:R`For $\exists$, one verified example is a complete proof.`},
{q:R`A student “proves” $\forall x\in\mathbb{R},\ x^2-4x+5\gt0$ by checking $x=-1,0,2,10$. Is it a valid proof?`,o:['Yes','No'],a:1,why:R`Examples never prove a $\forall$ statement. A valid proof: $x^2-4x+5=(x-2)^2+1\geq1\gt0$.`},
{q:R`True or false: $\ \forall x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ x=2y$.`,o:['True','False'],a:1,why:R`$x=1$ fails: $1=2y$ forces $y=\tfrac12\notin\mathbb{Z}$, so no integer $y$ works.`},
{q:R`True or false: there exist five consecutive integers whose sum is $0$.`,o:['True','False'],a:0,why:R`$-2,-1,0,1,2$ works: $-2-1+0+1+2=0$.`},
{q:R`Which is the circular (invalid) way to prove $a^2+b^2\geq2ab$?`,o:[R`Assume $a^2+b^2\geq2ab$, rearrange to $(a-b)^2\geq0$, which is true, so done.`,R`Since $(a-b)^2\geq0$, expanding gives $a^2-2ab+b^2\geq0$, so $a^2+b^2\geq2ab$.`],a:0,why:R`Starting from the conclusion and reaching something true proves nothing (you can reach true statements from false ones). Option B goes forward from a known fact.`},
{q:R`True or false: $\ \forall a\in\mathbb{Z},\ \exists b\in\mathbb{Z},\ (a-b)^2=1$.`,o:['True','False'],a:0,why:R`Given $a$, choose $b=a-1$. Then $(a-b)^2=1^2=1$.`}
],
proofs:[
{q:R`Prove: for all $x\in\mathbb{R}$, $4x^2+9\geq12x$.`,
hints:[R`Move everything to one side: $4x^2-12x+9$. Is that a perfect square?`],
sol:R`<p>Let $x\in\mathbb{R}$ be arbitrary. Since squares of real numbers are non-negative, $(2x-3)^2\geq0$. Expanding gives $4x^2-12x+9\geq0$, so $4x^2+9\geq12x$. <span class="qed">□</span></p>`,
rubric:[[1,'Starts with an arbitrary real x'],[1,'Starts from (2x − 3)² ≥ 0 (a known fact), not from the conclusion'],[1,'Expands correctly to the result']]},
{q:R`Indicate whether the statement is true or false, then prove or disprove it.<br>$$\forall a\in\mathbb{Z},\ \exists b\in\mathbb{Z},\ a^2+b^2=2ab+1$$`,
hints:[R`Move $2ab$ across: $a^2-2ab+b^2=(a-b)^2$.`,R`You need $(a-b)^2=1$. Choose $b$ in terms of $a$.`],
sol:R`<p><b>True.</b> Let $a\in\mathbb{Z}$ be arbitrary and choose $b=a-1$, which is an integer. Then
$$a^2+b^2-2ab=(a-b)^2=(a-(a-1))^2=1^2=1,$$ so $a^2+b^2=2ab+1$. <span class="qed">□</span></p>`,
rubric:[[1,'Says True'],[1,'Let a be arbitrary, then chooses b depending on a, and notes b is an integer'],[1,'Verifies the equation for that b']]},
{q:R`Prove: for all $x\in\mathbb{R}$, $|x-3|+|x+1|\geq4$.`,
hints:[R`The absolute values change form at $x=3$ and at $x=-1$. That gives three cases.`],
sol:R`<p>Let $x\in\mathbb{R}$ be arbitrary.</p>
<p>Case 1, $x\geq3$: $|x-3|+|x+1|=(x-3)+(x+1)=2x-2\geq2(3)-2=4$.</p>
<p>Case 2, $-1\leq x\lt3$: $|x-3|+|x+1|=(3-x)+(x+1)=4\geq4$.</p>
<p>Case 3, $x\lt-1$: $|x-3|+|x+1|=(3-x)+(-x-1)=2-2x\gt2+2=4$.</p>
<p>These cases cover every real number, so the inequality always holds. <span class="qed">□</span></p>`,
rubric:[[1,'Splits into cases that cover all real x'],[2,'Each case simplified correctly (1 pt for two of three)'],[1,'Each case concludes ≥ 4']]},
{q:R`Prove: for all $p,q\in\mathbb{R}$, $p^2+5q^2\geq4pq$.`,
hints:[R`Complete the square in $p$: $p^2-4pq=(p-2q)^2-4q^2$.`],
sol:R`<p>Let $p,q\in\mathbb{R}$ be arbitrary. Since squares are non-negative, $(p-2q)^2\geq0$ and $q^2\geq0$, so
$$0\leq(p-2q)^2+q^2=p^2-4pq+4q^2+q^2=p^2+5q^2-4pq.$$ Therefore $p^2+5q^2\geq4pq$. <span class="qed">□</span></p>`,
rubric:[[1,'Uses the sum of two squares (p − 2q)² + q², each ≥ 0'],[1,'Correct expansion and conclusion, written forwards']]}
]});
