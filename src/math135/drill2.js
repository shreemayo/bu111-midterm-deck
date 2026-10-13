/* “Which technique?” drill, part 2: at least five statements per technique, near-miss pairs that look alike but
   open differently, and statements taken from real course problems (source in brackets in each explanation). */
T.cases='Split into cases';
T.elim='Method of elimination (assume A and not B, prove C)';
T.tt='Truth table or a chain of logic laws';
DRILL.push(
/* contrapositive */
 D(R`For all $x\in\mathbb{R}$, if $x^5+4x^2\lt1-x$, then $x\lt0.4$.`,'cp',['dir','ind','ce'],R`The hypothesis is a messy inequality and the conclusion is simple. Start from the simple side instead: assume $x\geq0.4$ and bound $x^5+4x^2+x$. [Course notes 3.5.P4]`),
 D(R`For all $n\in\mathbb{N}$, if $n^2+3n+5$ is even, then $n$ is odd.`,'cp',['dir','ind','ce'],R`Knowing $n^2+3n+5=2k$ tells you nothing direct about $n$. Contrapositive: if $n=2k$, show $n^2+3n+5$ is odd. Compare the next question, which looks almost the same. [Course notes 3.5.P3]`),
 D(R`For all integers $a,b$: if $3\nmid a$, then $3\nmid b$ or $b\nmid a$.`,'cp',['dir','ind','ce'],R`Lots of negations is the signal. The contrapositive, “if $3\mid b$ and $b\mid a$ then $3\mid a$”, is just TD. [Fall 2024 Q6(b)]`),
 D(R`For all integers $x,y$: if $(x+2)^{100}(y-4)^{2026}$ is even, then $xy$ is even.`,'cp',['dir','ind','cases'],R`Going forward from a huge even product is hopeless. Contrapositive: if $xy$ is odd, both are odd, so both factors are odd. [Quiz W4 Q6]`),
/* direct */
 D(R`For all integers $n$, if $n$ is odd, then $n^2+3n+5$ is odd.`,'dir',['cp','ind','con'],R`The hypothesis hands you $n=2k+1$: substitute and simplify. This is the “forward” twin of the previous question, so direct proof works.`),
 D(R`For all integers $n$, if $n$ is even, then $n^2$ is even.`,'dir',['cp','con','ind'],R`$n=2k$ gives $n^2=2(2k^2)$. Its converse (“if $n^2$ is even then $n$ is even”) needs the contrapositive; this direction doesn't.`),
 D(R`For all integers $a,b,c$: if $a\mid b$ and $b\mid c$, then $a\mid c$.`,'dir',['con','cp','cases'],R`Unpack both: $b=ka$, $c=\ell b$, so $c=(\ell k)a$. Unpack, substitute, repack.`),
 D(R`Prove: $\exists c\in\mathbb{N},\ \forall x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x^2+cy+y^2\geq2x+cxy-1$.`,'dir',['ex','ce','ind'],R`Choose $c=2$ first, but that alone is not a proof: you still have to show the inequality for arbitrary $x,y$ (it becomes $(x-y-1)^2\geq0$). “Give one example” only finishes a statement that is purely $\exists$. [Fall 2024 Q9]`),
 D(R`Disprove: $\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x+y\gt0$.`,'dir',['ce','ex','ind'],R`One example can't disprove an $\exists$. You prove the negation, $\forall x\ \exists y,\ x+y\leq0$: let $x$ be arbitrary and choose $y=-x$. That's a direct proof.`),
/* contradiction */
 D(R`There is no largest even integer.`,'con',['ex','ce','ind'],R`“There is no …” is the classic signal. Suppose $N$ is the largest even integer; then $N+2$ is even and larger.`),
 D(R`There do not exist integers $x,y$ with $x^2-3y^2=7$.`,'con',['ex','ce','ind'],R`Suppose they exist, then split into the four parity cases and reach a false divisibility in each. [Fall 2024 Q7]`),
 D(R`For all integers $a\geq2$ and $b$: $a\nmid b$ or $a\nmid(b+1)$.`,'con',['ce','ind','tt'],R`Suppose both $a\mid b$ and $a\mid(b+1)$. DIC gives $a\mid1$, impossible for $a\geq2$. [Lecture 8]`),
/* counterexample */
 D(R`For all integers $a,b,c$: if $a\mid(b+c)$, then $a\mid b$ and $a\mid c$.`,'ce',['dir','cp','con'],R`False: $a=3$, $b=1$, $c=2$. Don't confuse it with DIC, which goes the other way.`),
 D(R`For all sets $A,B,C$: $A\cap(B\cup C)=(A\cap B)\cup C$.`,'ce',['eq','sub','tt'],R`False: $A=B=\emptyset$, $C=\{1\}$ makes the left side $\emptyset$ and the right side $\{1\}$. Try tiny sets before attempting two inclusions. [Course notes 5.5.P5]`),
 D(R`Is $A\Rightarrow\neg B$ logically equivalent to $\neg(A\Rightarrow B)$?`,'ce',['iff','con','ind'],R`No. To disprove an equivalence, one row where they differ is the counterexample: $A$ false, $B$ true gives T versus F.`),
 D(R`For all $x\in\mathbb{R}$, $(x^2-1)^2\gt0$.`,'ce',['dir','cases','ind'],R`$x=1$ gives $0$. A square is only $\geq0$, so look for where the inside is zero. [Lecture 4]`),
/* one example */
 D(R`There exists an integer $n$ with $\tfrac{5n-6}{3}\in\mathbb{Z}$.`,'ex',['dir','con','ind'],R`$n=3$ gives $3$. A purely existential statement needs one checked example. [Course notes 3.2.P1]`),
 D(R`$\exists x\in\mathbb{N}$ such that $x^2+20$ is a perfect square.`,'ex',['con','ce','ind'],R`$x=4$: $36=6^2$. (Its twin with $x^2+10$ is false and needs a contradiction.) [OCE.2a]`),
 D(R`There is a rational number strictly between $\tfrac13$ and $\tfrac12$.`,'ex',['dir','con','uniq'],R`$\tfrac{5}{12}$ works. Exhibit it and check both inequalities.`),
 D(R`$\exists n\in\mathbb{Z},\ (n\geq0)\wedge(-n\geq0)$.`,'ex',['ce','con','uniq'],R`$n=0$. It happens to be the only one, but the statement doesn't ask for uniqueness. [Möbius MP2]`),
 D(R`There is an integer $x$ with $x^2=4$.`,'ex',['uniq','con','ce'],R`$x=2$. Not unique ($-2$ also works), and nothing asks for uniqueness.`),
/* induction */
 D(R`For all $n\in\mathbb{N}$, $6\mid(2n^3+3n^2+n)$.`,'ind',['posi','ex','ce'],R`A divisibility claim for every natural number: show $P(k+1)$ is $P(k)$ plus a multiple of 6. (Factoring as $n(n+1)(2n+1)$ also works.) [Lecture 10]`),
 D(R`For all integers $n\geq5$, $2^n\gt n^2$.`,'ind',['posi','ce','con'],R`Induction with base case 5. The step needs $k^2\gt2k+1$, which holds for $k\geq3$. [Course notes 4.2, Prop. 4]`),
 D(R`$t_1=2$ and $t_n=2t_{n-1}+n$ for $n\gt1$. Prove $t_n=5\cdot2^{n-1}-2-n$.`,'ind',['posi','dir','con'],R`A recurrence, but it only looks one term back, so $P(k)$ alone gives $P(k+1)$. Ordinary induction is enough (strong induction would be accepted, but isn't needed). [Course notes 4.3.P2]`),
 D(R`Fibonacci ($f_1=f_2=1$): $f_{3n}$ is even for all $n\in\mathbb{N}$.`,'ind',['posi','ce','dir'],R`$f_{3k+3}=2f_{3k+1}+f_{3k}$ only needs $f_{3k}$ even, so POMI works even though Fibonacci usually means POSI (POSI would also be accepted). [Fall 2025 Q13]`),
/* strong induction */
 D(R`$x_1=3$, $x_2=9$, $x_m=5x_{m-1}-4x_{m-2}$ for $m\geq3$. Prove $3\mid x_n$ for all $n$.`,'posi',['ind','dir','con'],R`The recurrence reaches back two terms: two base cases, then assume $P(1),\dots,P(k)$ for $k\geq2$. [Fall 2024 Q8]`),
 D(R`Every positive integer is a sum of distinct non-negative powers of 2.`,'posi',['ind','ex','con'],R`For even $n$ you use $\tfrac n2$, which is not $n-1$. Any “smaller case” that isn't the previous one means strong induction. [Course notes 4.3, Prop. 8]`),
 D(R`Fibonacci: $f_n\lt\big(\tfrac74\big)^n$ for all $n\in\mathbb{N}$.`,'posi',['ind','ce','dir'],R`$f_{k+1}=f_k+f_{k-1}$ needs both previous bounds: two base cases and POSI. [EPM.10]`),
/* if and only if */
 D(R`For all $d\in\mathbb{Z}$: $2d^2=5d+3$ if and only if $d=3$.`,'iff',['dir','uniq','tt'],R`Two directions: (⇒) factor $(2d+1)(d-3)=0$ and reject $-\tfrac12$; (⇐) check $d=3$. [Fall 2024 Q4]`),
 D(R`For all sets $S,T$: $S=T$ if and only if $S\cap T=S\cup T$.`,'iff',['eq','sub','tt'],R`Prove both directions; the (⇐) direction itself uses two inclusions. [Extra Lecture 3]`),
 D(R`For all integers $a,b$: ($a\mid b$ and $b\mid a$) if and only if $a=\pm b$.`,'iff',['dir','ind','uniq'],R`Two directions, and the (⇒) direction needs the case $a=0$ separately. [Course notes 3.7.P3]`),
 D(R`For all $x\in\mathbb{R}$: $x^2=9$ if and only if $|x|=3$.`,'iff',['tt','dir','ind'],R`An “if and only if” between sentences about numbers: prove both directions. Truth tables are for statement variables like $A$, $B$, not for $x^2=9$. [OCE.8b]`),
/* existence and uniqueness */
 D(R`There is a unique $x\in\mathbb{R}$ such that for all $v\in\mathbb{R}$, $xv+x-3=3v$.`,'uniq',['ex','iff','dir'],R`Existence: $x=3$ works for every $v$. Uniqueness: plug in $v=0$ to force $x=3$. [Fall 2025 Q12]`),
 D(R`For every odd $n$ there is a unique integer $m$ with $n^2=8m+1$.`,'uniq',['ex','ind','dir'],R`Existence: $m=\tfrac{k(k+1)}2$ when $n=2k+1$. Uniqueness: $8m_1+1=8m_2+1$ gives $m_1=m_2$. [Course notes 3.6.P2]`),
 D(R`There is a unique real number $x$ with $x^2-6x+9=0$.`,'uniq',['ex','iff','cases'],R`$x=3$ works, and $(x-3)^2=0$ forces $x=3$.`),
 D(R`$S=\{8k:k\in\mathbb{Z}\}$, $T=\{8j+4:j\in\mathbb{Z}\}$. For each $s\in S$ there is a unique $t\in T$ with $19\lt t-s\lt21$.`,'uniq',['ex','sub','dir'],R`Existence: $t=s+20$. Uniqueness: $t-s=8(j-k)+4$ forces $j-k=2$. [Sample Quiz SQ4.7]`),
/* subset */
 D(R`Let $A=\{n\in\mathbb{N}:4\mid(n-3)\}$ and $B=\{2k+1:k\in\mathbb{Z}\}$. Prove $A\subsetneq B$.`,'sub',['eq','ce','ind'],R`Element chasing for $A\subseteq B$, then one element of $B$ not in $A$ (such as 1) for “proper”. [Extra Lecture 3]`),
 D(R`For all sets $A,B,C$: if $A\subseteq B$ and $B\subseteq C$, then $A\subseteq C$.`,'sub',['eq','tt','cases'],R`Let $x\in A$; then $x\in B$, then $x\in C$.`),
 D(R`For all sets $A,B,C$: if $B\subseteq C$, then $A-C\subseteq A-B$.`,'sub',['eq','ce','tt'],R`Let $x\in A-C$. If $x$ were in $B$ it would be in $C$, so $x\notin B$. [Course notes 5.5.P1(b)]`),
/* set equality */
 D(R`Prove $\{1,-1,0\}=\{x\in\mathbb{R}:x^3=x\}$.`,'eq',['sub','ex','ind'],R`Two inclusions: check each of the three numbers, then solve $x(x-1)(x+1)=0$. [Extra Lecture 3]`),
 D(R`For all sets $A,B,C$: $C-(A\cup B)=(C-A)\cap(C-B)$.`,'eq',['sub','tt','ce'],R`Show each side is a subset of the other, using De Morgan on $x\notin A\cup B$. [Extra Lecture X3]`),
 D(R`Prove $\{m\in\mathbb{Z}:10\mid m\}=\{j\in\mathbb{Z}:5\mid j\}\cap\{h\in\mathbb{Z}:2\mid h\}$.`,'eq',['sub','dir','ce'],R`(⊆) is TD. (⊇) needs work: from $x=5k$ and $2\mid5k$, show $k$ is even. [Quiz W4 Q7]`),
 D(R`$A=\{66q+48:q\in\mathbb{Z}\}$ and $B=\{n\in\mathbb{Z}:66\mid(n-48)\}$. Prove $A=B$.`,'eq',['sub','ce','ex'],R`Both inclusions are one line each (or a single chain of “if and only if” steps). [Möbius MP4]`),
/* cases */
 D(R`For all $x\in\mathbb{R}$, $|x-3|+2|x+2|\geq5$.`,'cases',['ind','ex','ce'],R`Absolute values change form at $3$ and $-2$, so split into three ranges that cover every real number. [Lecture 4]`),
 D(R`For all $a,b\in\mathbb{R}$, $\min\{a,b\}\leq\tfrac{a+b}2$.`,'cases',['ind','ex','ce'],R`$\min$ and $\max$ mean cases: $a\leq b$ and $a\gt b$. [EPM.1]`),
 D(R`For all integers $a,b,c$: if $a\mid b$ or $a\mid c$, then $a\mid bc$.`,'cases',['ind','cp','ce'],R`An “or” in the hypothesis means two cases, one for each part. [Lecture 6]`),
 D(R`For all integers $n$, $n^2+n$ is even.`,'cases',['ce','con','ex'],R`Split into $n$ even and $n$ odd. (Writing $n^2+n=n(n+1)$, a product of consecutive integers, is the same idea.)`),
 D(R`For all $x,y\in\mathbb{R}$, $\max\{x,y\}=\tfrac{x+y+|x-y|}{2}$.`,'cases',['ex','iff','ind'],R`$|x-y|$ depends on which is bigger: cases $x\geq y$ and $x\lt y$. [Lecture 4]`),
/* elimination */
 D(R`For $x\in\mathbb{R}$: if $x^2-7x+12\geq0$, then $x\leq3$ or $x\geq4$.`,'elim',['ind','ex','ce'],R`An “or” in the conclusion: assume the hypothesis and $x\gt3$, then divide by $x-3\gt0$ to get $x\geq4$. [Lecture 7]`),
 D(R`For all integers $p$: if $2\mid(5p-p^2+4)$, then $2\mid p$ or $2\mid(5-p)$.`,'elim',['ind','ex','ce'],R`Assume $2\nmid p$ (so $p$ is odd) and show $2\mid(5-p)$. Cases on parity also work. [OCE.7b]`),
 D(R`For all $x\in\mathbb{R}$: if $x^2\geq x$, then $x\leq0$ or $x\geq1$.`,'elim',['ind','ex','ce'],R`Assume $x^2\geq x$ and $x\gt0$; dividing by $x$ gives $x\geq1$.`),
 D(R`For all $x,y\in\mathbb{R}$: if $xy+2x-3y-6\lt0$, then $x\lt3$ or $y\lt-2$.`,'elim',['ex','ind','ce'],R`Assume $(x-3)(y+2)\lt0$ and $x\geq3$; then $x-3\gt0$, so $y+2\lt0$. The contrapositive is just as good. [Course notes 3.5.P1]`),
/* logic laws */
 D(R`Prove $(A\vee B)\Rightarrow C\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$.`,'tt',['iff','dir','cases'],R`A logical equivalence between statement variables: an 8-row truth table, or $P\Rightarrow Q\equiv\neg P\vee Q$, De Morgan and the Distributive Law. [Extra Lecture 1]`),
 D(R`Without a truth table, prove $\neg\big(A\wedge(\neg B\wedge C)\big)\equiv\neg(A\wedge C)\vee B$.`,'tt',['iff','con','cases'],R`A chain of named laws: De Morgan twice, Double Negation, then rearrange. [Lecture 3]`),
 D(R`Show that $\big[(A\Rightarrow B)\wedge(B\Rightarrow C)\big]\Rightarrow(A\Rightarrow C)$ is a tautology.`,'tt',['dir','con','ind'],R`Truth table: every row is T. Or argue it can only fail when $A$ is T and $C$ is F, and then the hypothesis is F. [Extra Lecture X1]`),
 D(R`$\neg\big([L\vee\neg M]\Rightarrow\neg K\big)\wedge\neg L$ is true. Find $K$, $L$, $M$.`,'tt',['ce','ex','cases'],R`Use what makes each connective true: $\neg L$ gives $L$ false; a false implication has a true hypothesis and a false conclusion. [Assignment W2 Q1]`)
);
