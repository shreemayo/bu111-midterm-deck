/* Full exam-format write-ups: uniqueness, if and only if, sets (units 7–8). */
(function(){
const F=(s,a,r)=>{FULL[s]={a,r};};

F('Course notes 3.6.P2',R`<p>Let $n$ be an odd integer, so $n=2k+1$ for some $k\in\mathbb{Z}$.</p>
<p><b>Existence.</b> $n^2-1=4k^2+4k=4k(k+1)$. One of $k$, $k+1$ is even, so $k(k+1)=2j$ for some $j\in\mathbb{Z}$. Let $m=j$. Then $8m+1=4(2j)+1=4k(k+1)+1=n^2$.</p>
<p><b>Uniqueness.</b> Suppose $m_1,m_2\in\mathbb{Z}$ both satisfy $n^2=8m_1+1$ and $n^2=8m_2+1$. Then $8m_1+1=8m_2+1$, so $8m_1=8m_2$ and $m_1=m_2$. <span class="qed">□</span></p>`,
[[1,R`Existence: names $m$ explicitly`],[1,R`Shows that $m$ is an integer ($k(k+1)$ even)`],[1,R`Uniqueness: two solutions $m_1$, $m_2$`],[1,R`Shows $m_1=m_2$`]]);

F('Course notes 3.6.P4',R`<p><b>Existence.</b> Take $(x,y)=(0,1)$. For any $(a,b)\in\mathbb{R}\times\mathbb{R}$, $(a,b)\oplus(0,1)=(a\cdot1+b\cdot0,\ b\cdot1)=(a,b)$.</p>
<p><b>Uniqueness.</b> Suppose $(x,y)$ satisfies $(a,b)\oplus(x,y)=(a,b)$ for all $(a,b)$. In particular, for $(a,b)=(0,1)$: $(0\cdot y+1\cdot x,\ 1\cdot y)=(0,1)$, so $x=0$ and $y=1$. Hence $(x,y)=(0,1)$. <span class="qed">□</span></p>`,
[[1,R`Existence: $(0,1)$ checked for an arbitrary $(a,b)$`],[1,R`Uniqueness: assumes $(x,y)$ works for every $(a,b)$`],[1,R`Plugs in a well-chosen $(a,b)$ to force $(x,y)=(0,1)$`]]);

F('Lecture 8, Ex 4',R`<p><b>Existence.</b> Since $a\mid b$, by definition there exists $k\in\mathbb{Z}$ with $b=ka$.</p>
<p><b>Uniqueness.</b> Suppose $b=k_1a$ and $b=k_2a$ with $k_1,k_2\in\mathbb{Z}$. Then $(k_1-k_2)a=0$. Since $a\neq0$, $k_1-k_2=0$, so $k_1=k_2$. <span class="qed">□</span></p>`,
[[1,R`Existence from the definition of divides`],[1,R`Two values $k_1,k_2$ and $(k_1-k_2)a=0$`],[1,R`Uses $a\neq0$ to conclude $k_1=k_2$`]]);

F('Course notes 3.7.P1–P2',R`<p><b>(a)</b> Let $n\in\mathbb{Z}$.</p>
<p>(⇒) Assume $n$ is even, $n=2k$. Then $n^2=4k^2=2(2k^2)$ is even.</p>
<p>(⇐) We prove the contrapositive: if $n$ is odd, then $n^2$ is odd. If $n=2k+1$, then $n^2=4k^2+4k+1=2(2k^2+2k)+1$ is odd.</p>
<p><b>(b)</b> Let $a\in\mathbb{Z}$.</p>
<p>(⇐) Assume $a$ is odd, $a=2k+1$. Then $a^2+2a-3=(4k^2+4k+1)+(4k+2)-3=4k^2+8k=2(2k^2+4k)$ is even.</p>
<p>(⇒) We prove the contrapositive: if $a$ is even, then $a^2+2a-3$ is odd. If $a=2k$, then $a^2+2a-3=4k^2+4k-3=2(2k^2+2k-2)+1$ is odd. <span class="qed">□</span></p>`,
[[1,R`(a) (⇒) direction`],[1,R`(a) (⇐) by contrapositive`],[1,R`(b) (⇐) direction`],[1,R`(b) (⇒) by contrapositive`]]);

F('Course notes 3.7.P3',R`<p>Let $a,b\in\mathbb{Z}$.</p>
<p>(⇐) Assume $a=\pm b$. If $a=b$, then $b=1\cdot a$ and $a=1\cdot b$. If $a=-b$, then $b=(-1)a$ and $a=(-1)b$. Either way $a\mid b$ and $b\mid a$.</p>
<p>(⇒) Assume $a\mid b$ and $b\mid a$. Then $b=ka$ and $a=\ell b$ for some $k,\ell\in\mathbb{Z}$, so $a=\ell ka$.</p>
<p>Case $a=0$: then $b=k\cdot0=0=a$.</p>
<p>Case $a\neq0$: dividing by $a$ gives $\ell k=1$. The only integers whose product is 1 are $k=\ell=1$ and $k=\ell=-1$, so $b=\pm a$, that is, $a=\pm b$. <span class="qed">□</span></p>`,
[[1,R`(⇐) Both divisibilities from $a=\pm b$`],[1,R`(⇒) Writes $b=ka$ and $a=\ell b$`],[1,R`(⇒) Handles $a=0$ separately`],[1,R`(⇒) $k\ell=1$ forces $k=\pm1$`]]);

F('Lecture 9, Ex 1',R`<p>Let $x,y\in\mathbb{R}$ with $x,y\geq0$.</p>
<p>(⇒) Assume $x=y$. Then $\tfrac{x+y}2=x$ and $\sqrt{xy}=\sqrt{x^2}=|x|=x$, since $x\geq0$. So $\tfrac{x+y}2=\sqrt{xy}$.</p>
<p>(⇐) Assume $\tfrac{x+y}2=\sqrt{xy}$. Since $x,y\geq0$, $\sqrt{xy}=\sqrt x\sqrt y$, so $x+y-2\sqrt x\sqrt y=0$, that is, $(\sqrt x-\sqrt y)^2=0$. Hence $\sqrt x=\sqrt y$, and squaring gives $x=y$. <span class="qed">□</span></p>`,
[[1,R`(⇒) Uses $x\geq0$ for $\sqrt{x^2}=x$`],[1,R`(⇐) Rewrites as $(\sqrt x-\sqrt y)^2=0$`],[1,R`(⇐) Concludes $x=y$`]]);

F('OCE.8b · Workbook X1',R`<p>Let $x\in\mathbb{R}$.</p>
<p>(⇒) Assume $x^2=9$. Then $(x-3)(x+3)=0$, so $x=3$ or $x=-3$. In both cases $|x|=3$.</p>
<p>(⇐) Assume $|x|=3$. Then $x=3$ or $x=-3$, and in both cases $x^2=9$. <span class="qed">□</span></p>`,
[[1,R`(⇒) From $x^2=9$ to $x=\pm3$`],[1,R`(⇒) Concludes $|x|=3$`],[1,R`(⇐) Both cases square to 9`]]);

F('Extra Proof Practice EPM.2–3',R`<p><b>(a)</b> Let $x\in\mathbb{R}$. Note $x^2-x=x(x-1)$.</p>
<p>(⇒) Assume $x(x-1)\gt0$. Suppose, for the sake of contradiction, that $x\in[0,1]$. Then $x\geq0$ and $x-1\leq0$, so $x(x-1)\leq0$, a contradiction. Hence $x\notin[0,1]$.</p>
<p>(⇐) Assume $x\notin[0,1]$, so $x\lt0$ or $x\gt1$. If $x\lt0$, then $x\lt0$ and $x-1\lt0$, so $x(x-1)\gt0$. If $x\gt1$, then $x\gt0$ and $x-1\gt0$, so $x(x-1)\gt0$.</p>
<p><b>(b)</b> Let $S$ be a set.</p>
<p>Existence: $T=S$ works, since $S\subseteq S$ and $S\cap S=S$.</p>
<p>Uniqueness: suppose $T\subseteq S$ and $S\cap T=S$. Let $x\in S$. Then $x\in S\cap T$, so $x\in T$. Hence $S\subseteq T$, and with $T\subseteq S$ we get $T=S$. So any such $T$ equals $S$. <span class="qed">□</span></p>`,
[[1,R`(a) Factors as $x(x-1)$`],[1,R`(a) (⇒) direction`],[1,R`(a) (⇐) with two cases`],[1,R`(b) Existence: $T=S$`],[1,R`(b) Uniqueness via $S\subseteq T$ and $T\subseteq S$`]]);

F('Extra Practice EP4.R6',R`<p>Let $n\in\mathbb{Z}$.</p>
<p>(⇐) Assume $n$ is even, $n=2k$. Then $n^4+3=16k^4+3$. Suppose, for the sake of contradiction, that $4\mid(n^4+3)$. Since $4\mid16k^4$, Divisibility of Integer Combinations gives $4\mid\big((n^4+3)-16k^4\big)=3$, which is false. So $4\nmid(n^4+3)$.</p>
<p>(⇒) We prove the contrapositive: if $n$ is odd, then $4\mid(n^4+3)$. Let $n=2k+1$. Then $n^2=4(k^2+k)+1=4j+1$ with $j=k^2+k\in\mathbb{Z}$, so
$$n^4+3=(4j+1)^2+3=16j^2+8j+4=4(4j^2+2j+1).$$
Hence $4\mid(n^4+3)$. <span class="qed">□</span></p>`,
[[1,R`(⇐) $n=2k$ and $n^4+3=16k^4+3$`],[1,R`(⇐) Contradiction via DIC to $4\mid3$`],[1,R`(⇒) Contrapositive set-up`],[1,R`(⇒) Writes $n^4+3=4(\text{integer})$`]]);

F('Fall 2024 Q4',R`<p>Let $d\in\mathbb{Z}$.</p>
<p>(⇒) Assume $2d^2=5d+3$. Then $2d^2-5d-3=0$, so $(2d+1)(d-3)=0$. Hence $2d+1=0$ or $d-3=0$. If $2d+1=0$ then $d=-\tfrac12$, which is not an integer, so this case is impossible. Therefore $d=3$.</p>
<p>(⇐) Assume $d=3$. Then $2d^2=18$ and $5d+3=18$, so $2d^2=5d+3$. <span class="qed">□</span></p>`,
[[1,R`(⇒) Factors as $(2d+1)(d-3)=0$`],[1,R`(⇒) Rejects $d=-\tfrac12$ because $d$ is an integer`],[1,R`(⇐) Checks $d=3$`]]);

F('Fall 2025 Q12',R`<p><b>Existence.</b> Take $x=3$. Let $v\in\mathbb{R}$ be arbitrary. Then $xv+x-3=3v+3-3=3v$.</p>
<p><b>Uniqueness.</b> Suppose $x\in\mathbb{R}$ satisfies $xv+x-3=3v$ for all $v\in\mathbb{R}$. In particular, with $v=0$, $x-3=0$, so $x=3$. Hence any such $x$ equals 3. <span class="qed">□</span></p>`,
[[1,R`Existence: $x=3$`],[1,R`Checks it for an arbitrary $v$`],[1,R`Uniqueness: assumes $x$ works for all $v$`],[1,R`Plugs in a specific $v$ (such as $v=0$) to force $x=3$`]]);

F('Sample Midterm SM.10',R`<p>Let $x\in\mathbb{R}$ with $\cos x\neq0$. Since $\cos^2x\neq0$, we may divide or multiply by it, so each step below is reversible:
$$\begin{aligned}\cos^2x-\sin^2x=0&\iff\frac{\cos^2x-\sin^2x}{\cos^2x}=0\\&\iff1-\tan^2x=0\\&\iff\tan^2x=1\\&\iff|\tan x|=1,\end{aligned}$$
where the last step uses $|\tan x|^2=\tan^2x$ and $|\tan x|\geq0$. <span class="qed">□</span></p>`,
[[1,R`Uses $\cos x\neq0$ to divide by $\cos^2x$`],[1,R`Reaches $\tan^2x=1$`],[1,R`Gets $|\tan x|=1$ using $|\tan x|\geq0$`],[1,R`Says why every step is reversible (or proves both directions)`]]);

F('Course notes 5.5.P1',R`<p><b>(a)</b> For any $x$,
$$\begin{aligned}x\in A-(B\cup C)&\iff x\in A\wedge\neg(x\in B\vee x\in C)\\&\iff x\in A\wedge x\notin B\wedge x\notin C&&\text{De Morgan's Law}\\&\iff(x\in A\wedge x\notin B)\wedge(x\in A\wedge x\notin C)\\&\iff x\in(A-B)\cap(A-C).\end{aligned}$$
So the two sets are equal.</p>
<p><b>(b)</b> Assume $B\subseteq C$. Let $x\in A-C$, so $x\in A$ and $x\notin C$. If $x\in B$, then $x\in C$ because $B\subseteq C$, a contradiction. So $x\notin B$, and $x\in A-B$. Hence $A-C\subseteq A-B$.</p>
<p><b>(c)</b> Assume $A\cup C=B\cup C$ and $A\cap C=B\cap C$. Let $x\in A$.<br>Case $x\in C$: then $x\in A\cap C=B\cap C$, so $x\in B$.<br>Case $x\notin C$: then $x\in A\cup C=B\cup C$, so $x\in B$ or $x\in C$; since $x\notin C$, $x\in B$.<br>So $A\subseteq B$. The hypotheses are symmetric in $A$ and $B$, so the same argument gives $B\subseteq A$. Hence $A=B$.</p>
<p><b>(d)</b> Assume $A\subseteq B$ and $C\subseteq D$. Let $x\in A\cap C$. Then $x\in A\subseteq B$ and $x\in C\subseteq D$, so $x\in B\cap D$. Hence $A\cap C\subseteq B\cap D$. <span class="qed">□</span></p>`,
[[1,R`(a) Chain of “if and only if” steps with De Morgan`],[1,R`(b) Element chase using $B\subseteq C$`],[2,R`(c) Two cases and both inclusions`],[1,R`(d) Element chase`]]);

F('Course notes 5.5.P2–P5',R`<p><b>(a)</b> (⊆) $A\subseteq U$ and $\overline A=U-A\subseteq U$, so $A\cup\overline A\subseteq U$. (⊇) Let $x\in U$. If $x\in A$, then $x\in A\cup\overline A$. If $x\notin A$, then $x\in U-A=\overline A$, so $x\in A\cup\overline A$. Hence $U\subseteq A\cup\overline A$, and the sets are equal.</p>
<p><b>(b)</b> For any $x$,
$$\begin{aligned}x\in(S\cup T)-(S\cap T)&\iff(x\in S\vee x\in T)\wedge\neg(x\in S\wedge x\in T)\\&\iff(x\in S\vee x\in T)\wedge(x\notin S\vee x\notin T)&&\text{De Morgan}\\&\iff(x\in S\wedge x\notin T)\vee(x\in T\wedge x\notin S)&&\text{Distributive}\\&\iff x\in(S-T)\cup(T-S),\end{aligned}$$
where distributing also produces $x\in S\wedge x\notin S$ and $x\in T\wedge x\notin T$, which are always false and drop out.</p>
<p><b>(c)</b> Let $A=\{1\}$, $B=\{1\}$, $C=\emptyset$. Then $A\cup B=\{1\}=A\cup C$, but $B\neq C$ since $1\in B$ and $1\notin C$.</p>
<p><b>(d)</b> False. Let $A=\emptyset$, $B=\emptyset$, $C=\{1\}$. Then $A\cap(B\cup C)=\emptyset\cap\{1\}=\emptyset$, but $(A\cap B)\cup C=\emptyset\cup\{1\}=\{1\}$. <span class="qed">□</span></p>`,
[[1,R`(a) Both inclusions`],[1,R`(b) Chain using De Morgan and the Distributive Law`],[1,R`(c) Explicit sets with both checks`],[1,R`(d) Explicit counterexample with both sides computed`]]);

F('Workbook X3.8, X3.10',R`<p><b>(a)</b> $T\subsetneq S$.</p>
<p>$T\subseteq S$: let $r\in T$, so $10\mid r$. Since $5\mid10$, Transitivity of Divisibility gives $5\mid r$, so $r\in S$.</p>
<p>$T\neq S$: $5\in S$ since $5\mid5$, but $10\nmid5$ (as $0\lt5\lt10$), so $5\notin T$. Hence $T\subsetneq S$. (This rules out $T=S$ and $S\subsetneq T$; and $T\cap S=T\neq\emptyset$, since $10\in T$.)</p>
<p><b>(b)</b> Let $x\in\{x\in\mathbb{Z}:6\mid x\}$, so $6\mid x$. Since $2\mid6$, Transitivity of Divisibility gives $2\mid x$, so $x\in\{y\in\mathbb{Z}:2\mid y\}$. <span class="qed">□</span></p>`,
[[1,R`(a) $T\subseteq S$ via TD`],[1,R`(a) An element ($5$) of $S$ not in $T$`],[1,R`(b) Element chase with TD`]]);

F('Lecture X3.11 · Extra Lecture 3 Ex 2',R`<p>Let $n\in A$. Then $n\in\mathbb{N}$ and $4\mid(n-3)$, so $n-3=4m$ for some $m\in\mathbb{Z}$. Then
$$n=4m+3=2(2m+1)+1.$$
Since $2m+1\in\mathbb{Z}$, $n$ has the form $2k+1$ with $k=2m+1\in\mathbb{Z}$, so $n\in B$. Hence $A\subseteq B$.</p>
<p>Moreover $A\subsetneq B$: $1\in B$ since $1=2(0)+1$, but $1-3=-2$ and $4\nmid-2$, so $1\notin A$. <span class="qed">□</span></p>`,
[[1,R`Lets $n\in A$ and unpacks $4\mid(n-3)$`],[1,R`Writes $n=2k+1$ with $k$ an integer`],[1,R`Proper: an element of $B$ not in $A$, with both checks`]]);

F('Extra Lecture 3 Ex 3 · Workbook X3.13',R`<p><b>(a)</b> Let $S=\{1,-1,0\}$ and $T=\{x\in\mathbb{R}:x^3=x\}$.</p>
<p>(⊆) Let $x\in S$. If $x=1$, $1^3=1$; if $x=-1$, $(-1)^3=-1$; if $x=0$, $0^3=0$. In all cases $x\in T$.</p>
<p>(⊇) Let $x\in T$, so $x^3=x$. Then $x^3-x=0$, so $x(x-1)(x+1)=0$, and $x\in\{0,1,-1\}=S$.</p>
<p>Hence $S=T$.</p>
<p><b>(b)</b> Let $s\in\mathbb{R}$. For a real number $u$, $|u|=1\iff u^2=1$. So
$$|s^2-2|=1\iff(s^2-2)^2=1\iff s^4-4s^2+4=1\iff s^4-4s^2+3=0.$$
Each step is reversible, so $s$ is in the first set if and only if it is in the second, and the sets are equal. <span class="qed">□</span></p>`,
[[1,R`(a) Both inclusions (or a reversible chain)`],[1,R`(b) Relates $|u|=1$ to $u^2=1$`],[1,R`(b) Expands and says the steps are reversible`]]);

F('Extra Lecture 3 Ex 4 · Workbook X3.14–15',R`<p>Let $S$ and $T$ be arbitrary sets.</p>
<p>(⇒) Assume $S=T$. Then $S\cap T=S\cap S=S$ and $S\cup T=S\cup S=S$, so $S\cap T=S\cup T$.</p>
<p>(⇐) Assume $S\cap T=S\cup T$. Let $x\in S$. Then $x\in S\cup T=S\cap T$, so $x\in T$. Hence $S\subseteq T$. Let $y\in T$. Then $y\in S\cup T=S\cap T$, so $y\in S$. Hence $T\subseteq S$. Therefore $S=T$. <span class="qed">□</span></p>`,
[[1,R`(⇒) direction`],[1,R`(⇐) $S\subseteq T$ via $x\in S\cup T=S\cap T$`],[1,R`(⇐) $T\subseteq S$ and the conclusion`]]);

F('OCE.X2',R`<p>$x^3-6x^2+12x-8=(x-2)^3$, which is 0 only for $x=2$. So $S=\{2\}$.</p>
<p>For $T$: $x=2$ is a root, since $8-28+32-12=0$, and $x^3-7x^2+16x-12=(x-2)(x^2-5x+6)=(x-2)^2(x-3)$. So $T=\{2,3\}$.</p>
<p>Then $T-S=\{3\}$, so $|T-S|=1$, while $S-T=\emptyset$, so $|S-T|=0$. Since $1\neq0$, the statement is <b>false</b>.</p>`,
[[1,R`Finds $S=\{2\}$`],[1,R`Finds $T=\{2,3\}$ by factoring`],[1,R`Computes both differences and their sizes; states disproved`]]);

F('OCE.X3',R`<p><b>(A) False.</b> Let $S=T=\emptyset$ and $V=\{1\}$. Then $V\cup(S\cap T)=\{1\}\cup\emptyset=\{1\}$, but $(V\cup S)\cap T=\{1\}\cap\emptyset=\emptyset$.</p>
<p><b>(B) False.</b> Let $S=T=\{1\}$ and $V=\emptyset$. Then $S\cap(T\cap V)=\{1\}\cap\emptyset=\emptyset$, but $(V\cap S)\cup(S\cap T)=\emptyset\cup\{1\}=\{1\}$.</p>`,
[[1,R`(A) Counterexample with both sides computed`],[1,R`(B) Counterexample with both sides computed`]]);

F('Quiz W4 Q3, Q5, Q7',R`<p><b>(a) Yes, $P\subseteq Q$.</b> Let $x\in P$, so $12\mid(x+5)$. Since $4\mid12$, Transitivity of Divisibility gives $4\mid(x+5)$. Since $4\mid4$, Divisibility of Integer Combinations gives $4\mid\big((x+5)-4\big)=x+1$. So $x\in Q$.</p>
<p><b>(b) Yes, $B=\mathbb{R}$.</b> $B\subseteq\mathbb{R}$ by definition. Let $x\in\mathbb{R}$. Then $(x+1)(x+3)=x^2+4x+3\lt x^2+4x+4=(x+2)^2$, so $x\in B$. Hence $\mathbb{R}\subseteq B$.</p>
<p><b>(c)</b> (⊆) Let $m$ satisfy $10\mid m$. Since $5\mid10$ and $2\mid10$, Transitivity of Divisibility gives $5\mid m$ and $2\mid m$, so $m$ is in the intersection.</p>
<p>(⊇) Let $x$ be in the intersection, so $5\mid x$ and $2\mid x$. Write $x=5k$ with $k\in\mathbb{Z}$. If $k$ were odd, $5k$ would be a product of odd integers and so odd, contradicting $2\mid x$. So $k$ is even, $k=2\ell$, and $x=10\ell$. Hence $10\mid x$. <span class="qed">□</span></p>`,
[[1,R`(a) TD then DIC`],[1,R`(b) Expands both sides for an arbitrary real $x$`],[1,R`(c) (⊆) by TD`],[1,R`(c) (⊇) From $x=5k$ and $2\mid5k$, shows $k$ is even`]]);

F('Extra Practice EP4.R3, R9',R`<p><b>(a)</b> Let $a,b\in\mathbb{Z}$.</p>
<p>(⇒) Assume $S\subseteq T$. Since $a=1\cdot a$, $a\mid a$, so $a\in S$. Then $a\in T$, so $a\mid b$.</p>
<p>(⇐) Assume $a\mid b$. Let $x\in S$, so $x\mid a$. By Transitivity of Divisibility, $x\mid b$, so $x\in T$. Hence $S\subseteq T$.</p>
<p><b>(b)</b> (⊆) Let $x\in A\cup B$. If $x\in A$, then $6\mid x$, and since $3\mid6$, TD gives $3\mid x$. If $x\in B$, then $9\mid x$, and since $3\mid9$, TD gives $3\mid x$. Either way $x=3k$ for some $k\in\mathbb{Z}$, so $x\in C$.</p>
<p>Proper: $3\in C$ (with $k=1$), but $6\nmid3$ and $9\nmid3$, so $3\notin A\cup B$. Hence $A\cup B\subsetneq C$. <span class="qed">□</span></p>`,
[[1,R`(a) (⇒) using $a\in S$`],[1,R`(a) (⇐) by TD`],[1,R`(b) $A\cup B\subseteq C$ with two cases`],[1,R`(b) The element 3 shows the inclusion is proper`]]);

F('Extra Proof Practice EPM.7',R`<p>Let $S$ and $T$ be sets, and let $x\in S\cap T$. Then $x\in S$ and $x\in T$. In particular $x\in S$, so the statement “$x\in S$ or $x\in T$” is true, and $x\in S\cup T$. Hence $S\cap T\subseteq S\cup T$. <span class="qed">□</span></p>`,
[[1,R`Lets $x\in S\cap T$`],[1,R`Uses $x\in S$ to get $x\in S\cup T$ and concludes`]]);

F('Sample Midterm SM.15',R`<p>Assume $A\subsetneq(B\cap C)$ and $(B\cup C)\subsetneq D$.</p>
<p>$A\subseteq D$: let $x\in A$. Then $x\in B\cap C$, so $x\in B$, so $x\in B\cup C$, so $x\in D$.</p>
<p>$A\neq D$: since $(B\cup C)\subsetneq D$, there is some $d\in D$ with $d\notin B\cup C$. Then $d\notin B$. If $d$ were in $A$, it would be in $B\cap C\subseteq B$, so $d\notin A$. Thus $d\in D$ and $d\notin A$.</p>
<p>Hence $A\subsetneq D$. <span class="qed">□</span></p>`,
[[1,R`Element chase $A\subseteq B\cap C\subseteq B\cup C\subseteq D$`],[1,R`Uses $B\cup C\subsetneq D$ to get $d\in D$ with $d\notin B\cup C$`],[1,R`Shows $d\notin A$`],[1,R`Concludes $A\subsetneq D$`]]);

F('Sample Midterm SM.16',R`<p><b>(a)</b> $0\in S$: choose $z=0$. For every $y\in\mathbb{Z}$, $0\cdot y=0=z$.</p>
<p><b>(b)</b> $5\in T$: let $y\in\mathbb{Z}$ be arbitrary and choose $z=5y\in\mathbb{Z}$. Then $z=5y$.</p>
<p><b>(c)</b> The same argument as (b) shows every integer is in $T$, so $T=\mathbb{Z}$. Now let $x\in S$, with $z$ such that $z=xy$ for all $y\in\mathbb{Z}$. Taking $y=0$ gives $z=0$, and taking $y=1$ gives $z=x$, so $x=0$. Combined with (a), $S=\{0\}$. Hence $S\cap T=\{0\}$ and $|S\cap T|=1$.</p>`,
[[1,R`(a) $0\in S$ with $z=0$`],[1,R`(b) $z$ chosen after $y$`],[1,R`(c) Shows $S=\{0\}$ using two values of $y$`],[1,R`(c) $T=\mathbb{Z}$ and $|S\cap T|=1$`]]);

F('Fall 2025 Q6, Q9(a), Q11',R`<p><b>(a)</b> $S\cap T=\{3,4\}$, so $\overline{S\cap T}=\{1,2,5,6\}$.</p>
<p><b>(b) False.</b> $A=\{1,2\}$ and $B=\{1,2,3\}$: $A\cup B=\{1,2,3\}$ has 3 elements, not 5.</p>
<p><b>(c)</b> Let $n\in S$. Then $n\in\mathbb{N}$ and $6\mid(n-4)$, so $n-4=6m$ for some $m\in\mathbb{Z}$. Then $n=6m+4=2(3m+2)$, and since $3m+2\in\mathbb{Z}$, $n\in T$ with $k=3m+2$. Hence $S\subseteq T$. <span class="qed">□</span></p>`,
[[1,R`(a) Correct complement`],[1,R`(b) Counterexample`],[2,R`(c) Element chase writing $n=2(3m+2)$`]]);

F('Sample Quiz 4 SQ4.7',R`<p>Let $s\in S$, so $s=8k$ for some $k\in\mathbb{Z}$.</p>
<p><b>Existence.</b> Let $t=s+20=8(k+2)+4$. Since $k+2\in\mathbb{Z}$, $t\in T$, and $t-s=20$ satisfies $19\lt20\lt21$.</p>
<p><b>Uniqueness.</b> Suppose $t\in T$ satisfies $19\lt t-s\lt21$. Write $t=8j+4$ with $j\in\mathbb{Z}$. Then $t-s=8(j-k)+4$, so $15\lt8(j-k)\lt17$, which gives $1.875\lt j-k\lt2.125$. Since $j-k$ is an integer, $j-k=2$, so $t=8(k+2)+4=s+20$. <span class="qed">□</span></p>`,
[[1,R`Existence: $t=s+20$ shown to be in $T$`],[1,R`Checks $19\lt t-s\lt21$`],[1,R`Uniqueness: writes $t-s=8(j-k)+4$`],[1,R`Forces $j-k=2$, so $t=s+20$`]]);

F('Extra Practice EP4.C13 (challenge)',R`<p><b>Existence.</b> Let $r=\tfrac{z-x}{w-y}$. Since $w\neq y$ and $z-x,w-y\in\mathbb{Z}$, $r\in\mathbb{Q}$. Then
$$wr+x=\frac{w(z-x)+x(w-y)}{w-y}=\frac{wz-xy}{w-y},\qquad yr+z=\frac{y(z-x)+z(w-y)}{w-y}=\frac{wz-xy}{w-y}.$$
Since $wz-xy\neq0$, $yr+z\neq0$, so the fraction is defined, and $\tfrac{wr+x}{yr+z}=1$.</p>
<p><b>Uniqueness.</b> Suppose $r_1\in\mathbb{Q}$ satisfies $\tfrac{wr_1+x}{yr_1+z}=1$. Then $wr_1+x=yr_1+z$, so $(w-y)r_1=z-x$, and since $w\neq y$, $r_1=\tfrac{z-x}{w-y}=r$. <span class="qed">□</span></p>`,
[[1,R`Existence: $r=\tfrac{z-x}{w-y}$ and why it is rational`],[1,R`Checks the denominator $yr+z\neq0$ using $wz-xy\neq0$`],[1,R`Verifies the fraction equals 1`],[1,R`Uniqueness: any solution satisfies $(w-y)r=z-x$`]]);
})();
