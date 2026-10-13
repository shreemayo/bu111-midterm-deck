UNITS.push({id:'u1',n:1,short:'Numbers, sets, statements',title:'The raw material: numbers, sets and statements',los:'LO 1 · Φ 1.1–1.3',time:'35 min',
lesson:R`
<p class="lede">Before any proofs, you need the vocabulary. MATH 135 is mostly about reading and writing mathematical sentences with total precision, so this unit pins down exactly what the basic words mean.</p>
<h2>The four number sets</h2>
<div class="def"><span class="lab">Definitions</span>
$\mathbb{N}=\{1,2,3,\dots\}$, the natural numbers. <b>0 is not in $\mathbb{N}$</b> in this course.<br>
$\mathbb{Z}=\{\dots,-2,-1,0,1,2,\dots\}$, the integers.<br>
$\mathbb{Q}=\{\tfrac{a}{b} : a,b\in\mathbb{Z},\ b\neq 0\}$, the rationals (fractions of integers).<br>
$\mathbb{R}$, the real numbers. A real number that is not rational is <b>irrational</b>, for example $\sqrt2$ and $\pi$.</div>
<p>Each set sits inside the next one: $\mathbb{N}\subseteq\mathbb{Z}\subseteq\mathbb{Q}\subseteq\mathbb{R}$. The set you choose (the <b>domain</b>) changes whether a sentence is true. “There is an $x$ with $x+5=2$” is false if $x$ must be in $\mathbb{N}$, and true if $x$ can be in $\mathbb{Z}$.</p>
<h2>Sets</h2>
<div class="def"><span class="lab">Definition · set</span>A set is an unordered collection of distinct objects, called its elements. $x\in S$ means “$x$ is an element of $S$”; $x\notin S$ means it is not.</div>
<ul>
<li><b>Order and repeats don't matter:</b> $\{1,2,2,3\}=\{3,2,1\}$.</li>
<li><b>Cardinality</b> $|S|$ is the number of elements of a finite set: $|\{2,4,6\}|=3$.</li>
<li><b>The empty set</b> $\emptyset=\{\}$ has no elements, so $|\emptyset|=0$. But $\{\emptyset\}$ is a set containing one thing (the empty set), so $|\{\emptyset\}|=1$.</li>
<li>Elements can themselves be sets: $\{1,\{1\}\}$ has two elements, the number $1$ and the set $\{1\}$.</li>
</ul>
<h2>Parity: even and odd</h2>
<div class="def"><span class="lab">Definition · even, odd</span>An integer $n$ is <b>even</b> if $n=2k$ for some integer $k$. It is <b>odd</b> if $n=2k+1$ for some integer $k$. Every integer is exactly one of these.</div>
<p>Proofs about parity always start by <b>writing the definition out</b>: “Since $n$ is odd, $n=2k+1$ for some $k\in\mathbb{Z}$.” Note that $0=2\cdot 0$ is even, and negative numbers have parity too: $-7=2(-4)+1$ is odd.</p>
<h2>Statements and open sentences</h2>
<div class="def"><span class="lab">Definition · statement</span>A <b>statement</b> is a sentence that is definitely true or definitely false. An <b>open sentence</b> contains a variable, and whether it is true depends on the value of that variable.</div>
<div class="ex"><span class="lab">Examples</span>
<ul>
<li>“$2+3=6$” is a statement (false).</li>
<li>“$\sin(\pi)=0$” is a statement (true). You don't have to know <i>which</i> truth value; it only has to have one.</li>
<li>“$x^2\geq 4$” is an open sentence: true for $x=3$, false for $x=1$. We name it $P(x)$.</li>
<li>“Prove that 7 is prime.” is not a statement. It's a command. Questions are not statements either.</li>
<li>“If $a,b\in\mathbb{N}$, then $\tfrac ab\neq\sqrt2$” is a statement: the variables are covered (quantified) by “if $a,b\in\mathbb{N}$”, which secretly means “for all”.</li>
</ul></div>
<p>An open sentence can have several variables. If you plug in values for <i>all</i> of them, it becomes a statement. If you plug in some and quantify the rest (next unit), it also becomes a statement. If any variable is left free, it's still an open sentence.</p>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Saying $0\in\mathbb{N}$. It isn't, here.</li>
<li>Thinking a statement must be <i>true</i>. False statements are still statements.</li>
<li>Mixing up $\in$ (“is an element of”) with $\subseteq$ (“is a subset of”, Unit 8).</li></ul></div>`,
checks:[
{q:R`Is $0\in\mathbb{N}$ in MATH 135?`,o:['Yes','No'],a:1,why:R`MATH 135 defines $\mathbb{N}=\{1,2,3,\dots\}$. The reference sheet even reminds you of this.`},
{q:R`Which of these is a <b>statement</b>?`,o:[R`$x+1=5$`,R`Prove that 12 is even.`,R`$7$ is an even number.`,R`Is $17$ prime?`],a:2,why:R`“7 is even” has a definite truth value (false). $x+1=5$ depends on $x$ (open sentence), a command is not a statement, and neither is a question.`,hint:'A statement just needs a definite truth value. It does not need to be true.'},
{q:R`What is $|\{2,2,3,3,3\}|$?`,o:['5','3','2','1'],a:2,why:R`Repeats don't count. The set is $\{2,3\}$, which has 2 elements.`},
{q:R`What is $|\{1,\{1\},\emptyset\}|$?`,o:['1','2','3','0'],a:2,why:R`The three elements are the number $1$, the set $\{1\}$, and the empty set $\emptyset$. They are all different objects.`,hint:'Count the comma-separated objects. Sets inside a set count as single elements.'},
{q:R`Is $-9$ odd?`,o:[R`Yes, since $-9=2(-5)+1$`,R`No, negative numbers have no parity`,R`No, since $-9=2(-4.5)$`],a:0,why:R`$-9=2k+1$ with $k=-5\in\mathbb{Z}$. The $k$ must be an integer, so $-4.5$ doesn't count.`},
{q:R`Which statement is <b>false</b>?`,o:[R`$\tfrac{3}{4}\in\mathbb{Q}$`,R`$-2\in\mathbb{Z}$`,R`$\sqrt2\in\mathbb{Q}$`,R`$\pi\in\mathbb{R}$`],a:2,why:R`$\sqrt2$ is irrational: it is real but cannot be written as a fraction of integers.`},
{q:R`What are $|\emptyset|$ and $|\{\emptyset\}|$?`,o:['0 and 0','0 and 1','1 and 1','1 and 0'],a:1,why:R`$\emptyset$ has no elements. $\{\emptyset\}$ is a box containing one thing, the empty set.`},
{q:R`Let $P(q,r)$ be the open sentence “$q\cdot r\gt 10$”. Is $P(2,6)$ a statement or an open sentence?`,o:['A true statement','A false statement','An open sentence in q','An open sentence in q and r'],a:0,why:R`Every variable has a value, so it's a statement, and $2\cdot6=12\gt10$ is true.`}
],
proofs:[
{q:R`Classify each sentence as a statement (give its truth value) or an open sentence (name the variables). No proofs needed.<br>(a) $\cos(0)\leq 1$ &nbsp; (b) $n^2+n$ is even &nbsp; (c) $\tfrac{x}{y}\in\mathbb{Q}$ &nbsp; (d) $|\{x,y\}|=2$ where $x=3$ and $y=3$`,
hints:[R`Ask of each: is every variable given a value or covered by a quantifier?`],
sol:R`<p>(a) Statement, true: $\cos 0=1\leq1$.<br>(b) Open sentence in $n$ (no value or quantifier is given for $n$).<br>(c) Open sentence in $x$ and $y$.<br>(d) Statement, false: $\{3,3\}=\{3\}$ has 1 element.</p>`,
rubric:[[1,'(a) statement, true'],[1,'(b) open sentence in n'],[1,'(c) open sentence in x and y'],[1,'(d) statement, false (repeats collapse)']]}
]});

UNITS.push({id:'u2',n:2,short:'Quantifiers and negation',title:'“For all” and “there exists”',los:'LO 1–3 · Φ 1.4–1.5',time:'60 min',
lesson:R`
<p class="lede">Almost every question on the midterm is a quantified statement. If you can read quantifiers fluently, half the exam becomes easy; if you can't, nothing else works. This is the most important unit to get right.</p>
<h2>The two quantifiers</h2>
<div class="def"><span class="lab">Definitions</span>
$\forall x\in S,\ P(x)$ means “for every $x$ in $S$, $P(x)$ is true”. It is <b>true</b> when $P(x)$ holds for every single element of $S$.<br>
$\exists x\in S,\ P(x)$ means “there is at least one $x$ in $S$ with $P(x)$ true”. It is <b>true</b> when you can find one.</div>
<div class="tmpl"><span class="lab">How to decide true or false</span>
<ul>
<li>$\forall$ is <b>false</b> as soon as you find <b>one counterexample</b>.</li>
<li>$\exists$ is <b>true</b> as soon as you find <b>one example</b>.</li>
<li>$\forall$ being true and $\exists$ being false both need an argument covering every element.</li>
</ul></div>
<p>A quantified statement has four parts: the quantifier, the variable, the domain, and the open sentence. In English, “for all” hides in words like <i>every</i>, <i>any</i>, <i>each</i>, <i>whenever</i>, and in “if $x\in S$, then …”. “There exists” hides in <i>some</i>, <i>at least one</i>, <i>there is</i>.</p>
<h2>Nested quantifiers: order matters</h2>
<p>Read left to right as a game. For each $\forall$ an opponent picks the value (you must win against every choice). For each $\exists$ <b>you</b> pick, and you may use everything chosen before you.</p>
<div class="ex"><span class="lab">The key example</span>
<p>$\forall x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ x+y=0$ is <b>true</b>. The opponent picks $x$; you answer with $y=-x$. Your $y$ is allowed to depend on $x$.</p>
<p>$\exists y\in\mathbb{Z},\ \forall x\in\mathbb{Z},\ x+y=0$ is <b>false</b>. Now you must commit to one $y$ first, and it has to work for every $x$. If $y$ works for $x=0$, then $y=0$; but then $x=1$ gives $1\neq0$.</p></div>
<p>Same symbols, swapped order, opposite truth values. Exams test this constantly.</p>
<div class="ex"><span class="lab">More examples, with reasoning</span>
<ul>
<li>$\exists c\in\mathbb{N},\ \forall d\in\mathbb{N},\ cd\gt d$: <b>true</b>. Pick $c=2$: then $2d\gt d$ for every $d\geq1$.</li>
<li>$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ xy=1$: <b>false</b>. Counterexample $x=0$: $0\cdot y=0\neq1$ for every $y$.</li>
<li>$\forall x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ (y-x)(x-y)\geq0$: <b>true</b>. Choose $y=x$; the product is $0\geq0$. (A Fall 2025 student lost 2 points by testing one $x$ and missing this choice of $y$.)</li>
</ul></div>
<h2>Negation</h2>
<p>The negation $\neg A$ is the statement with the opposite truth value. Exams ask you to write negations “without using words or the $\neg$ symbol”, which means you must push the negation all the way inside.</p>
<div class="tmpl"><span class="lab">Negation rules (memorize)</span>
$$\neg(\forall x\in S,\ P(x))\ \equiv\ \exists x\in S,\ \neg P(x)\qquad \neg(\exists x\in S,\ P(x))\ \equiv\ \forall x\in S,\ \neg P(x)$$
<ul>
<li>Flip <b>every</b> quantifier ($\forall\leftrightarrow\exists$). <b>Keep the domains</b> exactly as they are.</li>
<li>Negate the innermost sentence: $=\ \to\ \neq$, $\lt\ \to\ \geq$, $\leq\ \to\ \gt$, $\in\ \to\ \notin$, $\mid\ \to\ \nmid$.</li>
<li>$\neg(A\wedge B)\equiv \neg A\vee\neg B$ and $\neg(A\vee B)\equiv\neg A\wedge\neg B$ (De Morgan).</li>
<li>$\neg(A\Rightarrow B)\equiv A\wedge\neg B$. The negation of an implication is <b>not</b> an implication.</li>
</ul></div>
<div class="ex"><span class="lab">Worked negation</span>
<p>Negate $\ \forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ (y\gt x)\wedge(y^2\lt 4)$.</p>
<p>$\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ (y\leq x)\vee(y^2\geq 4)$.</p>
<p>Which one is true? Take $x=5$: any $y$ with $y\gt5$ has $y^2\gt25$, so no $y$ works. The original is false and the negation is true.</p></div>
<h2>Writing English as symbols</h2>
<div class="ex"><span class="lab">Translations</span>
<ul>
<li>“Every real number is the average of two real numbers.” $\ \forall x\in\mathbb{R},\ \exists a\in\mathbb{R},\ \exists b\in\mathbb{R},\ x=\tfrac{a+b}{2}$.</li>
<li>“$f$ has an upper bound of 3.” $\ \forall x\in\mathbb{R},\ f(x)\leq3$.</li>
<li>“$f$ has a maximum value of 3.” $\ (\forall x\in\mathbb{R},\ f(x)\leq 3)\wedge(\exists x\in\mathbb{R},\ f(x)=3)$. A maximum must actually be reached.</li>
<li>“There is no largest integer.” $\ \forall n\in\mathbb{Z},\ \exists m\in\mathbb{Z},\ m\gt n$.</li>
</ul></div>
<div class="trap"><span class="lab">Exam traps</span>
<ul><li>Changing the domain when negating ($\forall x\in\mathbb{N}$ becomes $\exists x\in\mathbb{N}$, never $\exists x\notin\mathbb{N}$).</li>
<li>Negating $\lt$ as $\gt$. The negation of $a\lt b$ is $a\geq b$.</li>
<li>Deciding a $\forall\exists$ statement by testing one value of the first variable, then one value of the second. For $\forall x\exists y$, think “given any $x$, can I build a $y$?”</li>
<li>Forgetting that $x=0$ and $x=1$ are the usual counterexamples: $0\cdot y=0$, and $1^y=1$.</li></ul></div>`,
checks:[
{q:R`True or false: $\ \exists c\in\mathbb{N},\ \forall d\in\mathbb{N},\ cd\geq 2d$.`,o:['True','False'],a:0,why:R`Choose $c=2$. Then $cd=2d\geq2d$ for every $d$. One good choice of $c$ is enough for $\exists$.`,hint:'You get to choose c first. Is there a c that works for every d at once?'},
{q:R`True or false: $\ \forall x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ (x-y)^2\leq 0$.`,o:['True','False'],a:0,why:R`Given any $x$, choose $y=x$. Then $(x-y)^2=0\leq0$.`,hint:'For ∀x ∃y, you may pick y after seeing x. Try y = x.'},
{q:R`True or false: $\ \exists y\in\mathbb{Z},\ \forall x\in\mathbb{Z},\ x\cdot y=x$.`,o:['True','False'],a:0,why:R`Choose $y=1$: then $x\cdot1=x$ for every integer $x$.`},
{q:R`True or false: $\ \forall x\in\mathbb{N},\ \exists y\in\mathbb{R},\ x^y=5$.`,o:['True','False'],a:1,why:R`Counterexample $x=1$: $1^y=1\neq5$ for every real $y$. (For $x\geq2$ a $y$ exists, but one bad $x$ kills a $\forall$.)`,hint:'Try the smallest natural number.'},
{q:R`Which is the negation of $\ \forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x\lt y^2$?`,o:[R`$\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x\geq y^2$`,R`$\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x\gt y^2$`,R`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x\geq y^2$`,R`$\exists x\notin\mathbb{R},\ \forall y\notin\mathbb{R},\ x\geq y^2$`],a:0,why:R`Flip both quantifiers, keep the domains, and negate $\lt$ to $\geq$.`},
{q:R`Which is the negation of $\ \exists m\in\mathbb{Z},\ (m^2=4)\wedge(m\lt0)$?`,o:[R`$\forall m\in\mathbb{Z},\ (m^2\neq4)\vee(m\geq0)$`,R`$\forall m\in\mathbb{Z},\ (m^2\neq4)\wedge(m\geq0)$`,R`$\exists m\in\mathbb{Z},\ (m^2\neq4)\vee(m\geq0)$`,R`$\forall m\in\mathbb{Z},\ (m^2\neq4)\vee(m\gt0)$`],a:0,why:R`$\exists$ becomes $\forall$, and De Morgan turns $\wedge$ into $\vee$ with each piece negated. The negation of $m\lt0$ is $m\geq0$.`},
{q:R`Which symbolic statement says “there is no largest integer”?`,o:[R`$\forall n\in\mathbb{Z},\ \exists m\in\mathbb{Z},\ m\gt n$`,R`$\exists m\in\mathbb{Z},\ \forall n\in\mathbb{Z},\ m\gt n$`,R`$\forall n\in\mathbb{Z},\ \forall m\in\mathbb{Z},\ m\gt n$`,R`$\exists n\in\mathbb{Z},\ \exists m\in\mathbb{Z},\ m\gt n$`],a:0,why:R`Whatever integer $n$ someone names, there's a bigger one. The option starting $\exists m\in\mathbb{Z},\ \forall n\in\mathbb{Z}$ says one integer beats every integer, including itself, which is false.`},
{q:R`True or false: $\ \forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ xy=1$.`,o:['True','False'],a:1,why:R`$x=0$ is a counterexample: $0\cdot y=0$ for every $y$.`},
{q:R`True or false: $\ \forall j\in\mathbb{N},\ \forall k\in\mathbb{N},\ k\leq jk$.`,o:['True','False'],a:0,why:R`Since $j\geq1$ and $k\gt0$, multiplying $1\leq j$ by $k$ gives $k\leq jk$. (With $\lt$ instead of $\leq$, $j=1$ would be a counterexample.)`},
{q:R`True or false: $\ \exists b\in\mathbb{Z},\ \forall a\in\mathbb{Z},\ a(a+b)$ is odd.`,o:['True','False'],a:1,why:R`Whatever $b$ you pick, $a=0$ gives $a(a+b)=0$, which is even. So no single $b$ works for every $a$.`,hint:'Is there a value of a that ruins every b?'}
],
proofs:[
{q:R`Write the negation of the following statement without using words or the $\neg$ symbol, then decide which one is true and justify briefly.<br>$$\forall a\in\mathbb{Z},\ \exists b\in\mathbb{Z},\ a+2b=1$$`,
hints:[R`Negation: flip both quantifiers and change $=$ to $\neq$.`,R`For the original to hold, $b=\tfrac{1-a}{2}$ must be an integer. Is it always? Try $a=0$.`],
sol:R`<p><b>Negation:</b> $\exists a\in\mathbb{Z},\ \forall b\in\mathbb{Z},\ a+2b\neq1$.</p>
<p><b>The negation is true.</b> Take $a=0$. For every integer $b$, $0+2b=2b$ is even, so $2b\neq1$. Hence the original statement is false. <span class="qed">□</span></p>`,
rubric:[[1,'Negation with ∃a, ∀b, and ≠ (domains unchanged)'],[1,'Correctly says the original is false / negation is true'],[1,'Gives a specific a and shows it fails for every b (not just one b)']]},
{q:R`Express each statement symbolically, without words, using only quantifiers, logical symbols and the number sets.<br>(a) Every even integer is the sum of two odd integers.<br>(b) The function $g(x)=x^2-6x$ has a minimum value of $-9$.`,
hints:[R`For (a), “even” means $\exists k\in\mathbb{Z},\ n=2k$. Odd integers can be written $2a+1$.`,R`For (b), a minimum value needs two parts: a lower bound and a point where it's reached.`],
sol:R`<p>(a) $\forall n\in\mathbb{Z},\ \Big[(\exists k\in\mathbb{Z},\ n=2k)\Rightarrow(\exists a\in\mathbb{Z},\ \exists b\in\mathbb{Z},\ n=(2a+1)+(2b+1))\Big]$</p>
<p>(b) $\big(\forall x\in\mathbb{R},\ x^2-6x\geq-9\big)\wedge\big(\exists x\in\mathbb{R},\ x^2-6x=-9\big)$</p>
<p class="paper-note">Other correct forms exist; for example (a) can quantify over even integers directly as $\forall k\in\mathbb{Z},\ \exists a,b\in\mathbb{Z},\ 2k=(2a+1)+(2b+1)$.</p>`,
rubric:[[1,'(a) ∀ over the even integers, with “even” written in symbols'],[1,'(a) ∃ two odd integers written as 2a+1 and 2b+1'],[1,'(b) lower bound part with ∀ and ≥'],[1,'(b) attained part with ∃ and =']]},
{q:R`Decide whether each statement is true or false. Justify.<br>(a) $\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x+y=xy$.<br>(b) $\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x+y=xy$.`,
hints:[R`(a) Solve for $y$: $y(x-1)=x$. Which $x$ causes trouble?`,R`(b) If one $x$ works for every $y$, try plugging in $y=0$ first.`],
sol:R`<p>(a) <b>False.</b> Take $x=1$. Then $x+y=xy$ becomes $1+y=y$, i.e. $1=0$, which fails for every $y$.</p>
<p>(b) <b>False.</b> Suppose some $x$ worked for every $y$. With $y=0$: $x=0$. Then with $y=1$: $x+1=x$, so $1=0$, a contradiction. So no such $x$ exists. <span class="qed">□</span></p>`,
rubric:[[1,'(a) False with counterexample x = 1'],[1,'(a) shows it fails for every y'],[1,'(b) False'],[1,'(b) plugs in specific y values to force a contradiction']]}
]});
