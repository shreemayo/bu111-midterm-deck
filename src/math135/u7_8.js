UNITS.push({id:'u7',n:7,short:'Uniqueness and iff',title:'Uniqueness and “if and only if”',los:'LO 12–13 · Φ 3.6.1, 3.7',time:'45 min',
lesson:R`
<p class="lede">Both of these are two-part proofs. Most lost marks come from doing only one of the two parts.</p>
<h2>“There exists a unique”</h2>
<p>“There exists a unique $x\in S$ such that $P(x)$” says two things: some $x$ works (<b>existence</b>), and no other one does (<b>uniqueness</b>).</p>
<div class="tmpl"><span class="lab">Template</span>
<ol><li><b>Existence.</b> Name the value and verify it satisfies $P$.</li>
<li><b>Uniqueness.</b> Either: “Suppose $x_1,x_2\in S$ both satisfy $P$” and show $x_1=x_2$; or: “Suppose $y\in S$ satisfies $P$” and show $y$ equals the value from step 1.</li></ol></div>
<div class="ex"><span class="lab">Worked example · “unique x such that for all y” (Fall 2025 style, 4 points)</span>
<p>Prove there is a unique $x\in\mathbb{R}$ such that for all $y\in\mathbb{R}$, $xy+2y=x+2$.</p>
<p><i>Rough work:</i> $xy+2y-x-2=(x+2)(y-1)$. This is 0 for every $y$ only if $x=-2$.</p>
<p><b>Existence.</b> Let $x=-2$. For any $y\in\mathbb{R}$: $xy+2y=-2y+2y=0$ and $x+2=0$. So the equation holds for all $y$.</p>
<p><b>Uniqueness.</b> Suppose $x\in\mathbb{R}$ satisfies $xy+2y=x+2$ for all $y\in\mathbb{R}$. In particular it holds for $y=0$, giving $0=x+2$, so $x=-2$. <span class="qed">□</span></p>
<p class="paper-note">The trick: a “for all $y$” hypothesis lets you plug in any convenient $y$. Choosing $y=0$ pins $x$ down in one line.</p></div>
<div class="ex"><span class="lab">Quick true/false uniqueness (common on page 2)</span>
<ul><li>Unique real $y$ with $y^2=4$ and $y\lt0$: <b>true</b>, only $y=-2$.</li>
<li>Unique integer $n$ with $n^2=3n$: <b>false</b>, both $0$ and $3$ work.</li>
<li>Unique integer $x$ with $x\mid y$ for every integer $y$: <b>false</b>, both $1$ and $-1$ work. In $\mathbb{N}$ instead, it's true (only $1$).</li></ul></div>
<h2>“If and only if”</h2>
<div class="tmpl"><span class="lab">Template · prove $A\Leftrightarrow B$</span>
<ol><li><b>(⇒)</b> Assume $A$, prove $B$.</li><li><b>(⇐)</b> Assume $B$, prove $A$.</li><li>Label the two directions clearly.</li></ol>
Each direction can use any technique (direct, contrapositive, contradiction). Alternatively, a single chain of steps that are each reversible, written with $\iff$, also proves it; but only if you're sure every step really reverses.</div>
<div class="ex"><span class="lab">Worked example</span>
<p>Let $d\in\mathbb{Z}$. Prove $2d^2=5d+3$ if and only if $d=3$.</p>
<p>(⇒) Assume $2d^2=5d+3$. Then $2d^2-5d-3=0$, so $(2d+1)(d-3)=0$, giving $d=-\tfrac12$ or $d=3$. Since $d$ is an integer, $d=3$.<br>
(⇐) Assume $d=3$. Then $2(9)=18$ and $5(3)+3=18$, so the equation holds. <span class="qed">□</span></p></div>
<p>To <b>disprove</b> an iff statement, show one direction fails with a counterexample. “For all $x\in\mathbb{Z}$, $x^2\gt9$ iff $x\gt3$” fails at $x=-4$: $16\gt9$ but $-4\not\gt3$.</p>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Proving existence and forgetting uniqueness (or the reverse).</li>
<li>In uniqueness, picking the value again instead of starting from an arbitrary one that satisfies $P$.</li>
<li>Proving only one direction of an iff.</li>
<li>Chaining $\iff$ through a step that isn't reversible (like squaring both sides).</li></ul></div>`,
checks:[
{q:R`True or false: there exists a unique real number $y$ such that $y^2=9$ and $y\gt0$.`,o:['True','False'],a:0,why:R`$y^2=9$ gives $y=\pm3$; only $3$ is positive.`},
{q:R`True or false: there exists a unique integer $n$ such that $n^2=5n$.`,o:['True','False'],a:1,why:R`$n=0$ and $n=5$ both work, so it isn't unique.`},
{q:R`True or false: there exists a unique $x\in\mathbb{N}$ such that for all $y\in\mathbb{Z}$, $x\mid y$.`,o:['True','False'],a:0,why:R`$x=1$ divides everything. Any $x\in\mathbb{N}$ that divides every integer divides $1$, forcing $x=1$. (In $\mathbb{Z}$, $-1$ would also work, so it wouldn't be unique.)`},
{q:R`To prove $A\Leftrightarrow B$, what must you show?`,o:[R`$A\Rightarrow B$ and $B\Rightarrow A$`,R`$A\Rightarrow B$ only`,R`$A\Rightarrow B$ and $\neg B\Rightarrow\neg A$`,R`$A\wedge B$`],a:0,why:R`Both directions. $\neg B\Rightarrow\neg A$ is just the contrapositive of $A\Rightarrow B$, so that option proves the same direction twice. (Proving $\neg A\Rightarrow\neg B$ instead of $B\Rightarrow A$ does work, since those two are contrapositives of each other.)`},
{q:R`True or false: for all $x\in\mathbb{Z}$, $x^2\gt9$ if and only if $x\gt3$.`,o:['True','False'],a:1,why:R`$x=-4$: $x^2=16\gt9$ but $-4\leq3$. The (⇒) direction fails.`},
{q:R`In a uniqueness proof, which start is correct?`,o:[R`Suppose $x_1$ and $x_2$ both satisfy the condition. We show $x_1=x_2$.`,R`Let $x=3$. Then the condition holds.`,R`Suppose $x_1\neq x_2$. Then the condition holds for both.`,R`Assume the condition holds for all $x$.`],a:0,why:R`Option B is existence, not uniqueness. Option C can work as a contradiction set-up only if you then derive a contradiction, but A is the standard direct form.`},
{q:R`True or false: for all $x\in\mathbb{R}$, $|x|\neq x$ if and only if $x\lt0$.`,o:['True','False'],a:0,why:R`If $x\geq0$ then $|x|=x$; if $x\lt0$ then $|x|=-x\gt0\gt x$. So $|x|\neq x$ exactly when $x\lt0$.`},
{q:R`True or false: there exists a unique integer $x$ such that $x\mid 7$ and $x\gt1$.`,o:['True','False'],a:0,why:R`The divisors of 7 are $\pm1,\pm7$. Only $7$ is greater than 1.`}
],
proofs:[
{q:R`Prove that there exists a unique $x\in\mathbb{R}$ such that for all $y\in\mathbb{R}$, $xy-3y=2x-6$.`,
hints:[R`Factor both sides: $(x-3)y=2(x-3)$. Which $x$ makes this true for every $y$?`,R`Uniqueness: if some $x$ works for all $y$, it works for $y=0$.`],
sol:R`<p><b>Existence.</b> Let $x=3$. For every $y\in\mathbb{R}$, $xy-3y=3y-3y=0$ and $2x-6=0$, so the equation holds for all $y$.</p>
<p><b>Uniqueness.</b> Suppose $x\in\mathbb{R}$ satisfies $xy-3y=2x-6$ for all $y\in\mathbb{R}$. Taking $y=0$ gives $0=2x-6$, so $x=3$. Hence $x=3$ is the only such real number. <span class="qed">□</span></p>`,
rubric:[[1,'Existence: names x = 3'],[1,'Existence: verifies for an arbitrary y'],[1,'Uniqueness: starts from an arbitrary x satisfying the condition for all y'],[1,'Uniqueness: substitutes a specific y to force x = 3']]},
{q:R`Let $x\in\mathbb{R}$. Prove that $x^2-4x+3\lt0$ if and only if $|x-2|\lt1$.`,
hints:[R`Complete the square: $x^2-4x+3=(x-2)^2-1$.`,R`For non-negative numbers, $u^2\lt1\iff u\lt1$. Apply it with $u=|x-2|$.`],
sol:R`<p>Note $x^2-4x+3=(x-2)^2-1=|x-2|^2-1$.</p>
<p>(⇒) Assume $x^2-4x+3\lt0$. Then $|x-2|^2\lt1$. Since $|x-2|\geq0$, if $|x-2|\geq1$ we would get $|x-2|^2\geq1$, so $|x-2|\lt1$.</p>
<p>(⇐) Assume $|x-2|\lt1$. Since $0\leq|x-2|\lt1$, squaring gives $|x-2|^2\lt1$, so $x^2-4x+3=|x-2|^2-1\lt0$. <span class="qed">□</span></p>`,
rubric:[[1,'Rewrites the quadratic as (x − 2)² − 1'],[1,'(⇒) direction correct'],[1,'(⇐) direction correct, both directions labelled']]},
{q:R`Prove: for all integers $n$, $n$ is odd if and only if $n^2+2n$ is odd.`,
hints:[R`(⇒) direct with $n=2k+1$.`,R`(⇐) use the contrapositive: if $n$ is even then $n^2+2n$ is even.`],
sol:R`<p>Let $n\in\mathbb{Z}$.</p>
<p>(⇒) Assume $n$ is odd, $n=2k+1$. Then $n^2+2n=4k^2+4k+1+4k+2=2(2k^2+4k+1)+1$, which is odd.</p>
<p>(⇐) We prove the contrapositive: if $n$ is even then $n^2+2n$ is even. If $n=2k$, then $n^2+2n=4k^2+4k=2(2k^2+2k)$, which is even. <span class="qed">□</span></p>`,
rubric:[[1,'(⇒) correct with n = 2k + 1'],[1,'(⇐) identifies a valid method (contrapositive) and states it'],[1,'(⇐) algebra correct']]},
{q:R`Let $S=\{4k:k\in\mathbb{Z}\}$ and $T=\{4j+2:j\in\mathbb{Z}\}$. Prove that for every $s\in S$ there exists a unique $t\in T$ such that $1\lt t-s\lt3$.`,
hints:[R`Existence: try $t=s+2$.`,R`Uniqueness: write $t-s=(4j+2)-4k=2+4(j-k)$ and use the bounds to show $j-k=0$.`],
sol:R`<p>Let $s\in S$, so $s=4k$ for some $k\in\mathbb{Z}$.</p>
<p><b>Existence.</b> Let $t=s+2=4k+2$. Since $k\in\mathbb{Z}$, $t\in T$, and $t-s=2$ satisfies $1\lt2\lt3$.</p>
<p><b>Uniqueness.</b> Suppose $t\in T$ with $1\lt t-s\lt3$. Write $t=4j+2$ with $j\in\mathbb{Z}$. Then $t-s=2+4(j-k)$, so $1\lt2+4(j-k)\lt3$, which gives $-\tfrac14\lt j-k\lt\tfrac14$. Since $j-k$ is an integer, $j-k=0$, so $t=4k+2=s+2$. <span class="qed">□</span></p>`,
rubric:[[1,'Unpacks s = 4k'],[1,'Existence: t = s + 2 shown to be in T and to satisfy the bounds'],[2,'Uniqueness: arbitrary t in T, bounds force j − k = 0'],[1,'Concludes t = s + 2']]}
]});

UNITS.push({id:'u8',n:8,short:'Sets and set proofs',title:'Set-builder notation, operations, subsets and equality',los:'LO 10, 15 · Φ 5.1–5.5',time:'60 min',
lesson:R`
<p class="lede">Sets appear in true/false questions, in the multiple choice, and as a 2 to 6 point proof. Subset proofs follow one template almost word for word.</p>
<h2>Set-builder notation</h2>
<div class="def"><span class="lab">Two types</span>
<b>Type 1 (filter):</b> $\{x\in U: P(x)\}$ is the set of elements of $U$ for which $P(x)$ is true. Example: $\{n\in\mathbb{Z}:6\mid(n-4)\}=\{\dots,-2,4,10,16,\dots\}$.<br>
<b>Type 2 (formula):</b> $\{f(x):x\in U\}$ is the set of all outputs $f(x)$ as $x$ runs through $U$. Example: $\{2k:k\in\mathbb{Z}\}$ is the even integers.</div>
<p><b>Membership tests.</b> For type 1, check the condition: is $10\in\{n\in\mathbb{Z}:6\mid(n-4)\}$? Yes, $6\mid6$. For type 2, you must find an input: is $10\in\{3k+1:k\in\mathbb{Z}\}$? Yes, $k=3$. Is $11$? $3k+1=11$ gives $k=\tfrac{10}3\notin\mathbb{Z}$, so no.</p>
<p>The colon in set-builder can be read “such that”. In this course the vertical bar is reserved for “divides”.</p>
<h2>Operations</h2>
<div class="scroll"><table><thead><tr><th class="l">Name</th><th class="l">Notation</th><th class="l">Elements</th></tr></thead><tbody>
<tr><td class="l">Union</td><td class="l">$A\cup B$</td><td class="l">in $A$ or $B$ (or both)</td></tr>
<tr><td class="l">Intersection</td><td class="l">$A\cap B$</td><td class="l">in both</td></tr>
<tr><td class="l">Difference</td><td class="l">$A-B$</td><td class="l">in $A$ but not in $B$</td></tr>
<tr><td class="l">Complement</td><td class="l">$\overline{A}$</td><td class="l">in the universe $U$ but not in $A$</td></tr>
</tbody></table></div>
<p>$A$ and $B$ are <b>disjoint</b> if $A\cap B=\emptyset$. De Morgan works for sets too: $\overline{A\cap B}=\overline A\cup\overline B$.</p>
<div class="ex"><span class="lab">Computation</span>
<p>$U=\{1,\dots,8\}$, $A=\{1,2,3,4\}$, $B=\{3,4,5\}$.<br>
$A\cup B=\{1,2,3,4,5\}$, $A\cap B=\{3,4\}$, $A-B=\{1,2\}$, $B-A=\{5\}$, $\overline{A\cap B}=\{1,2,5,6,7,8\}$.</p></div>
<h2>Subsets</h2>
<div class="def"><span class="lab">Definitions</span>
$S\subseteq T$ means every element of $S$ is in $T$: $\ \forall x,\ x\in S\Rightarrow x\in T$.<br>
$S\subsetneq T$ (proper subset) means $S\subseteq T$ <b>and</b> some element of $T$ is not in $S$.<br>
$S=T$ means $S\subseteq T$ and $T\subseteq S$.</div>
<ul><li>$\emptyset\subseteq S$ for every set $S$, and $S\subseteq S$. But $S\subsetneq S$ is never true.</li>
<li>$\in$ versus $\subseteq$: $2\in\{1,2\}$, $\{2\}\subseteq\{1,2\}$, but $\{2\}\notin\{1,2\}$.</li></ul>
<div class="tmpl"><span class="lab">Template · prove $S\subseteq T$ (element chasing)</span>
<ol><li>Let $x\in S$ be arbitrary.</li><li>Unpack: write what $x\in S$ means using the definition of $S$.</li><li>Work until you show $x$ satisfies the definition of $T$.</li><li>“Therefore $x\in T$. Since $x$ was arbitrary, $S\subseteq T$.”</li></ol>
<b>Proper subset:</b> also give one specific element of $T$ and show it is not in $S$.<br>
<b>Not a subset:</b> give one specific element of $S$ that is not in $T$.<br>
<b>Equality:</b> do the template twice, once in each direction.</div>
<div class="ex"><span class="lab">Worked example · proper subset (Fall 2025 style)</span>
<p>Let $S=\{n\in\mathbb{N}:6\mid(n-4)\}$ and $T=\{2k:k\in\mathbb{Z}\}$. Prove $S\subsetneq T$.</p>
<p>Let $x\in S$. Then $x\in\mathbb{N}$ and $6\mid(x-4)$, so $x-4=6m$ for some $m\in\mathbb{Z}$. Thus $x=6m+4=2(3m+2)$ with $3m+2\in\mathbb{Z}$, so $x\in T$. Hence $S\subseteq T$.<br>
Also $2\in T$ (take $k=1$), but $6\nmid(2-4)=-2$, so $2\notin S$. Therefore $S\subsetneq T$. <span class="qed">□</span></p></div>
<div class="ex"><span class="lab">Worked example · set equality</span>
<p>Let $M=\{m\in\mathbb{Z}:15\mid m\}$, $J=\{j\in\mathbb{Z}:3\mid j\}$, $H=\{h\in\mathbb{Z}:5\mid h\}$. Prove $M=J\cap H$.</p>
<p>($\subseteq$) Let $x\in M$, so $15\mid x$. Since $3\mid15$, TD gives $3\mid x$; since $5\mid15$, TD gives $5\mid x$. So $x\in J\cap H$.<br>
($\supseteq$) Let $x\in J\cap H$, so $x=3a$ and $x=5b$ for some $a,b\in\mathbb{Z}$. Then $x=6x-5x=6(5b)-5(3a)=15(2b-a)$, so $15\mid x$ and $x\in M$.<br>
Both inclusions hold, so $M=J\cap H$. <span class="qed">□</span></p></div>
<h2>Nested quantifiers inside set-builder</h2>
<p>The Fall 2026 sample paper ends with a 6-point question like this. Read the condition as a quantified statement about $x$.</p>
<div class="ex"><span class="lab">Example</span>
<p>$B=\{x\in\mathbb{R}:\exists z\in\mathbb{R},\ \forall y\in\mathbb{R},\ xy=z\}$. For $x=0$, choose $z=0$: then $0\cdot y=0$ for all $y$, so $0\in B$. For $x\neq0$, one $z$ would have to equal $x\cdot0=0$ and $x\cdot1=x\neq0$ at once. So $B=\{0\}$.</p></div>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Starting a subset proof with a specific element. It must be arbitrary.</li>
<li>Forgetting the extra element for a proper subset.</li>
<li>Assuming $|A\cup B|=|A|+|B|$. That's only true when they're disjoint.</li>
<li>Forgetting the domain in a type 1 set (e.g. $n\in\mathbb{N}$ excludes negatives).</li></ul></div>`,
checks:[
{q:R`Let $U=\{1,2,\dots,8\}$, $A=\{1,2,3,4\}$, $B=\{3,4,5\}$. What is $\overline{A\cap B}$?`,o:[R`$\{1,2,5,6,7,8\}$`,R`$\{3,4\}$`,R`$\{6,7,8\}$`,R`$\{1,2,5\}$`],a:0,why:R`$A\cap B=\{3,4\}$, and its complement in $U$ is everything else.`},
{q:R`Let $R=\{10,20\}$, $S=\{1,2,3,4\}$, $T=\{2,4,6,8,10\}$. What is $(T-S)\cup R$?`,o:[R`$\{6,8,10,20\}$`,R`$\{6,8\}$`,R`$\{1,3,10,20\}$`,R`$\{2,4,10,20\}$`],a:0,why:R`$T-S=\{6,8,10\}$; union with $R$ adds 20.`},
{q:R`Is $10\in\{3k+1:k\in\mathbb{Z}\}$?`,o:['Yes','No'],a:0,why:R`$k=3$ gives $3(3)+1=10$.`},
{q:R`True or false: $\{x^2+4:x\in\mathbb{R}\}\subseteq\{y\in\mathbb{R}:y\geq5\}$.`,o:['True','False'],a:1,why:R`$x=0$ gives $4$, which is in the first set but $4\lt5$.`},
{q:R`True or false: for all sets $A,B\subseteq\mathbb{Z}$, the sets $A-B$ and $B-A$ are disjoint.`,o:['True','False'],a:0,why:R`An element of $A-B$ is not in $B$, but every element of $B-A$ is in $B$. So nothing is in both.`},
{q:R`Which is true?`,o:[R`$\emptyset\subseteq\{1,2\}$`,R`$\emptyset\in\{1,2\}$`,R`$\{1\}\in\{1,2\}$`,R`$\{1,2\}\subsetneq\{1,2\}$`],a:0,why:R`The empty set is a subset of every set. It is not an element of $\{1,2\}$ (those are 1 and 2), and no set is a proper subset of itself.`},
{q:R`True or false: for every set $S\subseteq\mathbb{Z}$, there exists a unique set $T\subseteq\mathbb{Z}$ with $S\cap T=\emptyset$ and $S\cup T=\mathbb{Z}$.`,o:['True','False'],a:0,why:R`$T$ must be the complement $\mathbb{Z}-S$: it has to contain everything not in $S$ (for the union) and nothing in $S$ (for the intersection). (Fall 2024 midterm question.)`},
{q:R`True or false: for all sets $A,B$, if $A$ has 3 elements and $B$ has 4 elements, then $A\cup B$ has 7 elements.`,o:['True','False'],a:1,why:R`Counterexample: $A=\{1,2,3\}$, $B=\{1,2,3,4\}$ gives $|A\cup B|=4$.`},
{q:R`True or false: for every set $S\subseteq\mathbb{R}$, there exists a set $T\subseteq\mathbb{R}$ with $S\cup T=S\cap T$.`,o:['True','False'],a:0,why:R`Choose $T=S$: then both sides are $S$.`},
{q:R`To prove $S\subsetneq T$, which is NOT required?`,o:[R`Show every element of $T$ is in $S$`,R`Let $x\in S$ be arbitrary and show $x\in T$`,R`Give a specific element of $T$ not in $S$`],a:0,why:R`That would show $T\subseteq S$, which is the opposite of what a proper subset needs.`}
],
proofs:[
{q:R`Let $A=\{x\in\mathbb{Z}:4\mid(x+6)\}$ and $B=\{x\in\mathbb{Z}:2\mid x\}$. Prove that $A\subsetneq B$.`,
hints:[R`Let $x\in A$: $x+6=4k$. Rewrite $x$ as $2(\dots)$.`,R`For proper: find an even number $x$ where $4\nmid(x+6)$. Try $x=0$.`],
sol:R`<p>Let $x\in A$. Then $4\mid(x+6)$, so $x+6=4k$ for some $k\in\mathbb{Z}$. Then $x=4k-6=2(2k-3)$, and $2k-3\in\mathbb{Z}$, so $2\mid x$ and $x\in B$. Hence $A\subseteq B$.</p>
<p>Now $0\in B$ since $2\mid0$, but $0+6=6$ and $4\nmid6$, so $0\notin A$. Therefore $A\subsetneq B$. <span class="qed">□</span></p>`,
rubric:[[1,'Arbitrary x in A, unpacked with the definition'],[1,'Shows x = 2(integer), so x ∈ B'],[1,'Specific element of B shown not to be in A'],[1,'Clear conclusion A ⊊ B']]},
{q:R`Let $A,B,C$ be sets. Prove: if $A\subseteq B$ and $B\subsetneq C$, then $A\subsetneq C$.`,
hints:[R`Two parts: $A\subseteq C$, then an element of $C$ not in $A$.`,R`$B\subsetneq C$ gives you some $c\in C$ with $c\notin B$. Could $c$ be in $A$?`],
sol:R`<p>Assume $A\subseteq B$ and $B\subsetneq C$.</p>
<p>($A\subseteq C$) Let $x\in A$. Since $A\subseteq B$, $x\in B$. Since $B\subseteq C$, $x\in C$.</p>
<p>(Proper) Since $B\subsetneq C$, there is some $c\in C$ with $c\notin B$. If $c$ were in $A$, then $c\in B$ because $A\subseteq B$, which is false. So $c\notin A$. Thus $c\in C-A$, and $A\subsetneq C$. <span class="qed">□</span></p>`,
rubric:[[1,'Shows A ⊆ C by element chasing'],[1,'Uses an element of C not in B and shows it is not in A']]},
{q:R`Let $A=\{x\in\mathbb{R}:\forall y\in\mathbb{R},\ \exists z\in\mathbb{R},\ x+y=z^2\}$ and $B=\{x\in\mathbb{R}:\exists z\in\mathbb{R},\ \forall y\in\mathbb{R},\ xy=z\}$.<br>(a) Show that $0\in B$. (b) Determine $A$, with proof. (c) Determine $|A\cup B|$, with justification.`,
hints:[R`(a) Pick the $z$.`,R`(b) For $x\in A$, every $y$ must make $x+y$ a square, so $x+y\geq0$. Can you choose $y$ to break that?`,R`(c) You need $B$ exactly: show no $x\neq0$ is in $B$ by plugging in $y=0$ and $y=1$.`],
sol:R`<p>(a) Take $z=0$. For every $y\in\mathbb{R}$, $0\cdot y=0=z$. So $0\in B$.</p>
<p>(b) $A=\emptyset$. Let $x\in\mathbb{R}$ and take $y=-x-1$. Then $x+y=-1$, and no real $z$ has $z^2=-1$. So the condition fails for every $x$, and $A$ has no elements.</p>
<p>(c) We show $B=\{0\}$. By (a), $0\in B$. Suppose $x\in B$ with $x\neq0$; then some $z$ satisfies $xy=z$ for all $y$. With $y=0$, $z=0$; with $y=1$, $z=x\neq0$. Contradiction. So $B=\{0\}$ and $A\cup B=\{0\}$, giving $|A\cup B|=1$. <span class="qed">□</span></p>`,
rubric:[[1,'(a) correct z and verification for all y'],[2,'(b) A = ∅ with a y that breaks every x'],[2,'(c) shows B = {0} (both 0 ∈ B and no other x)'],[1,'(c) |A ∪ B| = 1']]},
{q:R`Prove: for all sets $A,B$, if $A\cup B=A\cap B$, then $A=B$.`,
hints:[R`Show $A\subseteq B$: take $x\in A$; then $x\in A\cup B$. Use the hypothesis.`],
sol:R`<p>Assume $A\cup B=A\cap B$.</p>
<p>($A\subseteq B$) Let $x\in A$. Then $x\in A\cup B=A\cap B$, so $x\in B$.</p>
<p>($B\subseteq A$) Let $x\in B$. Then $x\in A\cup B=A\cap B$, so $x\in A$.</p>
<p>Hence $A=B$. <span class="qed">□</span></p>`,
rubric:[[1,'One inclusion with element chasing'],[1,'Other inclusion and conclusion']]}
]});
