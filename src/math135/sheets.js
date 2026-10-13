const CHEAT=R`
<div class="eyebrow"><span>Lock it in</span><span>Write this from memory by Oct 20</span></div>
<h1>The memorize sheet</h1>
<p class="lede">Everything here is <b>not</b> on the reference sheet, and every item has cost students marks on past midterms. Cover the page and try to write each block from memory.</p>
<h2>Definitions</h2>
<div class="def"><span class="lab">Number sets</span>$\mathbb{N}=\{1,2,3,\dots\}$ (no 0) · $\mathbb{Z}$ · $\mathbb{Q}=\{\tfrac ab:a,b\in\mathbb{Z},b\neq0\}$ · $\mathbb{R}$. Irrational = real, not rational.</div>
<div class="def"><span class="lab">Parity</span>$n$ even: $n=2k$ for some $k\in\mathbb{Z}$. $\ n$ odd: $n=2k+1$ for some $k\in\mathbb{Z}$.</div>
<div class="def"><span class="lab">Divides</span>$m\mid n$ iff there exists $k\in\mathbb{Z}$ with $n=km$.</div>
<div class="def"><span class="lab">Sets</span>$S\subseteq T$: $\forall x,\ x\in S\Rightarrow x\in T$. $\ S\subsetneq T$: $S\subseteq T$ and $\exists t\in T,\ t\notin S$. $\ S=T$: $S\subseteq T$ and $T\subseteq S$. Disjoint: $S\cap T=\emptyset$. $A-B$: in $A$, not in $B$. $\overline A=U-A$.</div>
<div class="def"><span class="lab">Implication family for $A\Rightarrow B$</span>Converse $B\Rightarrow A$ (not equivalent) · Contrapositive $\neg B\Rightarrow\neg A$ (equivalent) · Negation $A\wedge\neg B$.</div>
<h2>Logic laws</h2>
<div class="scroll"><table><tbody>
<tr><td class="l">Double negation</td><td class="l">$\neg\neg A\equiv A$</td></tr>
<tr><td class="l">De Morgan</td><td class="l">$\neg(A\wedge B)\equiv\neg A\vee\neg B$ · $\neg(A\vee B)\equiv\neg A\wedge\neg B$</td></tr>
<tr><td class="l">Distributive</td><td class="l">$A\wedge(B\vee C)\equiv(A\wedge B)\vee(A\wedge C)$ · $A\vee(B\wedge C)\equiv(A\vee B)\wedge(A\vee C)$</td></tr>
<tr><td class="l">Implication</td><td class="l">$A\Rightarrow B\equiv\neg A\vee B$ · $\neg(A\Rightarrow B)\equiv A\wedge\neg B$</td></tr>
<tr><td class="l">Contrapositive</td><td class="l">$A\Rightarrow B\equiv\neg B\Rightarrow\neg A$</td></tr>
<tr><td class="l">Iff</td><td class="l">$A\Leftrightarrow B\equiv(A\Rightarrow B)\wedge(B\Rightarrow A)$</td></tr>
<tr><td class="l">Or in hypothesis</td><td class="l">$(A\vee B)\Rightarrow C\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$</td></tr>
<tr><td class="l">Or in conclusion</td><td class="l">$A\Rightarrow(B\vee C)\equiv(A\wedge\neg B)\Rightarrow C$</td></tr>
<tr><td class="l">Quantifiers</td><td class="l">$\neg\forall x\in S,P(x)\equiv\exists x\in S,\neg P(x)$ · $\neg\exists x\in S,P(x)\equiv\forall x\in S,\neg P(x)$</td></tr>
</tbody></table></div>
<p>$\Rightarrow$ is false only in the row T, F. $\Leftrightarrow$ is true when both sides match. Negate $\lt$ to $\geq$, $\leq$ to $\gt$, $=$ to $\neq$, $\mid$ to $\nmid$.</p>
<h2>Proof templates</h2>
<div class="scroll"><table><thead><tr><th class="l">To prove</th><th class="l">Write</th></tr></thead><tbody>
<tr><td class="l">$\forall x\in S,\ P(x)$</td><td class="l">Let $x\in S$ be arbitrary. … Hence $P(x)$.</td></tr>
<tr><td class="l">$\exists x\in S,\ P(x)$</td><td class="l">Let $x=$ [value]. Then $x\in S$ and [verify $P(x)$].</td></tr>
<tr><td class="l">$\forall$ is false</td><td class="l">One counterexample, with the check shown.</td></tr>
<tr><td class="l">$A\Rightarrow B$ directly</td><td class="l">Assume $A$. … Therefore $B$.</td></tr>
<tr><td class="l">Contrapositive</td><td class="l">We prove the contrapositive: if $\neg B$ then $\neg A$. Assume $\neg B$ … so $\neg A$.</td></tr>
<tr><td class="l">Contradiction</td><td class="l">Suppose for a contradiction that [negation]. … This contradicts … .</td></tr>
<tr><td class="l">Unique</td><td class="l">Existence: value + check. Uniqueness: suppose $y$ also works; show $y=$ value.</td></tr>
<tr><td class="l">$A\Leftrightarrow B$</td><td class="l">(⇒) Assume $A$ … $B$. (⇐) Assume $B$ … $A$.</td></tr>
<tr><td class="l">$S\subseteq T$</td><td class="l">Let $x\in S$. [unpack] … so $x\in T$.</td></tr>
<tr><td class="l">$S\subsetneq T$</td><td class="l">$S\subseteq T$ as above, plus a specific $t\in T$ with $t\notin S$.</td></tr>
<tr><td class="l">$S=T$</td><td class="l">Prove $S\subseteq T$ and $T\subseteq S$.</td></tr>
<tr><td class="l">POMI</td><td class="l">Let $P(n)$ be … Base case $P(1)$. Let $k\in\mathbb{N}$, assume $P(k)$ … show $P(k+1)$ … By POMI, …</td></tr>
<tr><td class="l">POSI (2-step recurrence)</td><td class="l">Base cases $P(1),P(2)$. Let $k\geq2$, assume $P(1),\dots,P(k)$. Since $k+1\geq3$, $x_{k+1}=\dots$ Use $P(k),P(k-1)$. By POSI, …</td></tr>
</tbody></table></div>
<h2>Divisibility routine</h2>
<p>Unpack ($b=ka$, new letter each time) → substitute → repack as divisor × integer, saying why it's an integer. Or use DIC/TD and name them. Classic false claims: $a\mid bc\Rightarrow a\mid b\vee a\mid c$ ($6\mid2\cdot3$); $a\mid(b+c)\Rightarrow a\mid b$ ($2\mid1+1$).</p>
<h2>Σ and Π</h2>
<p>$\sum_{i=m}^{k}$ has $k-m+1$ terms. Pull off the last term: $\sum_{i=1}^{k+1}x_i=\sum_{i=1}^{k}x_i+x_{k+1}$. Constants: $\sum c\,x_i=c\sum x_i$ but $\prod_{i=1}^{n}c\,x_i=c^n\prod x_i$. $P(k+1)$: replace every $n$ with $k+1$.</p>
<h2>Algebra moves you'll need</h2>
<p>Complete the square: $x^2-2ax=(x-a)^2-a^2$. $\ b^3+8=(b+2)(b^2-2b+4)$, $\ b^3+1=(b+1)(b^2-b+1)$, $\ p^2-q^2=(p-q)(p+q)$. $\ (-2)^{k+1}=4(-2)^{k-1}$. $\ |x|=x$ if $x\geq0$, $-x$ if $x\lt0$. A prime is an integer $p\gt1$ whose only positive divisors are 1 and $p$.</p>
<h2>Exam-day habits</h2>
<ul><li>Read the whole paper first; do the true/false and multiple choice in about 15 minutes.</li>
<li>Write the announcement line for every proof (“Let … be arbitrary”, “We prove the contrapositive”, “by induction on $n$”).</li>
<li>Name TD and DIC every time you use them.</li>
<li>On “prove or disprove”, try to break it with small numbers (0, 1, −1, 2) before trying to prove it.</li>
<li>If a proof stalls, write the definitions out. Partial marks come from correct structure.</li></ul>`;

const PATTERNS=R`
<div class="eyebrow"><span>Lock it in</span><span>3 papers compared</span></div>
<h1>Past exam patterns</h1>
<p class="lede">The last three MATH 135 midterm papers share one blueprint: about 8 points of quick true/false and multiple choice, then a fixed menu of proof types. If you can do every row in the table, you have covered the paper.</p>
<div class="scroll"><table><thead><tr><th class="l">Question type</th><th>Fall 2024</th><th>Fall 2025</th><th>Fall 2026 sample</th><th>Unit</th></tr></thead><tbody>
<tr><td class="l">True/false (logic, sets, uniqueness, divisibility)</td><td>3</td><td>4</td><td>5</td><td>2–8</td></tr>
<tr><td class="l">Set operations / Σ, Π / write $P(k+1)$</td><td>4</td><td>3</td><td>3</td><td>8, 9</td></tr>
<tr><td class="l">Truth table, then “equivalent?”</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td class="l">Hypothesis, conclusion, converse, contrapositive, negation, then prove</td><td>8</td><td>8</td><td>6</td><td>3, 6</td></tr>
<tr><td class="l">If and only if proof</td><td>4</td><td>–</td><td>3</td><td>7</td></tr>
<tr><td class="l">Prove or disprove: divisibility (DIC/TD)</td><td>6</td><td>–</td><td>4</td><td>5</td></tr>
<tr><td class="l">Prove or disprove: quantifiers and sets</td><td>–</td><td>6</td><td>–</td><td>2, 4, 8</td></tr>
<tr><td class="l">Contrapositive with parity</td><td>–</td><td>(in Q10)</td><td>3</td><td>6</td></tr>
<tr><td class="l">No integer solutions (contradiction)</td><td>4</td><td>–</td><td>–</td><td>6</td></tr>
<tr><td class="l">Subset / proper subset proof</td><td>–</td><td>4</td><td>2</td><td>8</td></tr>
<tr><td class="l">Uniqueness (“unique $x$ such that for all $y$”)</td><td>–</td><td>4</td><td>(T/F)</td><td>7</td></tr>
<tr><td class="l">Induction on a recurrence (strong induction is safest)</td><td>5</td><td>5</td><td>5</td><td>11</td></tr>
<tr><td class="l">Nested quantifiers: ∃c∀x∀y inequality, or sets defined with ∃∀</td><td>3</td><td>–</td><td>6</td><td>2, 4, 8</td></tr>
<tr><td class="l">Factoring / “not prime” proof</td><td>–</td><td>3</td><td>–</td><td>5</td></tr>
</tbody></table></div>
<p class="paper-note">Numbers are points out of 40. Fall 2024 and Fall 2025 are real past papers; Fall 2026 is the official sample, which the instructors say matches this term's midterm in length, topics and difficulty.</p>
<h2>What these papers tell you</h2>
<ul>
<li><b>A recurrence proof is guaranteed.</b> All three papers have a 5-point one. Fall 2024 and the Fall 2026 sample need strong induction; Fall 2025's also works with ordinary induction, but strong induction is never marked wrong. Unit 11 is not optional.</li>
<li><b>The implication-anatomy question is the biggest single block</b> (6 to 8 points), and parts (a) to (e) need no proof at all. Fall 2024 made it harder by putting a quantifier inside the hypothesis (“if for all $k\in\mathbb{N}$, $a\leq6k-4$ …”).</li>
<li><b>Divisibility prove-or-disprove usually comes as a pair</b>, one true and one false. Fall 2024 paired a statement with its own variant; the true one was the contrapositive of TD.</li>
<li><b>Nested quantifiers are where strong students drop marks.</b> A Fall 2025 paper that scored 37/40 lost 2 points on “$\forall x\in\mathbb{Z},\exists y\in\mathbb{Z},(y-x)(x-y)\geq0$” by fixing $x=1$ and missing the choice $y=x$. Before calling a ∀∃ statement false, ask whether $y$ can depend on $x$.</li>
<li><b>Factor hints are given when needed.</b> Fall 2025's “not prime” question supplied $(b^2-2b+4)$ as a factor of $b^3+8$. Use hints; they point at the intended proof.</li>
</ul>
<h2>Where to practise each row</h2>
<p>Every row maps to a unit, and both built-in mock midterms follow this same blueprint. Mock A follows the Fall 2025 layout; Mock B mixes the Fall 2024 and Fall 2026 layouts.</p>
<div class="row"><button class="btn primary" data-go="mock-A">Mock Midterm A</button><button class="btn" data-go="mock-B">Mock Midterm B</button></div>`;
