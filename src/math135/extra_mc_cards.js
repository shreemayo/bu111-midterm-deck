/* Möbius-style multiple choice (modelled on the MP1 practice test question types) and extra flashcards. */
(function(){
const U=id=>UNITS.find(u=>u.id===id);
U('u1').checks.push(
{q:R`Which of the sets $\mathbb{N},\mathbb{Z},\mathbb{Q},\mathbb{R}$ contain $\sqrt{86}$?`,o:[R`Only $\mathbb{R}$`,R`$\mathbb{Q}$ and $\mathbb{R}$`,R`All four`,R`None of them`],a:0,why:R`86 is not a perfect square ($9^2=81$, $10^2=100$), so $\sqrt{86}$ is irrational: real, but not rational, not an integer, not natural.`},
{q:R`How many of these six sentences are statements? “The line $y=mx+b$ crosses the $x$-axis.” “All integers are odd.” “Assume that $y\in\mathbb{R}$.” “There is a least natural number.” “$2^x\gt1$.” “There is an even prime number.”`,o:['3','2','4','6'],a:0,why:R`Statements: “All integers are odd” (false), “There is a least natural number” (true, it's 1), “There is an even prime number” (true, it's 2). The line sentence and $2^x\gt1$ depend on variables (open sentences), and “Assume…” is an instruction.`,hint:'A statement needs one definite truth value, true or false.'},
{q:R`“Some triangles are right triangles.” This is…`,o:['a true statement','a false statement','an open sentence','not a statement'],a:0,why:R`“Some” means “there exists”, and right triangles exist. No free variable is left, so it is a statement, and it is true.`}
);
U('u2').checks.push(
{q:R`In “The equation $x^2+5x+3=0$ has a real solution”, what are the quantifier and domain?`,o:[R`Existential; domain $\mathbb{R}$`,R`Universal; domain $\mathbb{R}$`,R`Existential; domain $\mathbb{Z}$`,R`Universal; domain $\mathbb{N}$`],a:0,why:R`“Has a real solution” means $\exists x\in\mathbb{R},\ x^2+5x+3=0$. Variable $x$, domain $\mathbb{R}$, open sentence $x^2+5x+3=0$.`},
{q:R`True or false: $\forall x\in\mathbb{R},\ (x+7)^2=x^2+14x+50$.`,o:['True','False'],a:1,why:R`$(x+7)^2=x^2+14x+49$, which differs from $x^2+14x+50$ for every $x$. Any $x$, say $x=0$ ($49\neq50$), is a counterexample.`},
{q:R`Which is a negation of “There is a real number $x$ such that for any real number $y$, $y=x^3$”?`,o:[R`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ y\neq x^3$`,R`$\forall x\in\mathbb{R},\ \forall y\in\mathbb{R},\ y\neq x^3$`,R`$\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ y\neq x^3$`,R`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ y=x^3$`],a:0,why:R`The statement is $\exists x\ \forall y,\ y=x^3$. Flip every quantifier and negate the open sentence: $\forall x\ \exists y,\ y\neq x^3$.`},
{q:R`Which symbolic statement says “There is some integer which is 15 less than some other integer”?`,o:[R`$\exists x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ x=y-15$`,R`$\forall x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ x=y-15$`,R`$\exists x\in\mathbb{Z},\ \forall y\in\mathbb{Z},\ x=y-15$`,R`$\forall x\in\mathbb{Z},\ \forall y\in\mathbb{Z},\ x=y-15$`],a:0,why:R`“Some integer” and “some other integer” are both existential. ($x$ is 15 less than $y$ means $x=y-15$.)`},
{q:R`Which are true? (I) $\exists x\in\mathbb{Z},\ \forall y\in\mathbb{Z},\ y=24x$ (II) $\forall y\in\mathbb{Z},\ \exists x\in\mathbb{Z},\ y=24x$`,o:['Neither','Only I','Only II','Both'],a:0,why:R`(I) would make every integer equal to one fixed number $24x$: false. (II) fails at $y=1$, since $1=24x$ has no integer solution. Both are false.`},
{q:R`True or false: $\exists x\in\mathbb{R},\ \exists y\in\mathbb{R},\ \forall z\in\mathbb{R},\ (z+5)^3=z^3+xz^2+yz+(35+x+y)$.`,o:['True','False'],a:0,why:R`$(z+5)^3=z^3+15z^2+75z+125$. Take $x=15$, $y=75$: then $35+x+y=125$, so the two sides agree for every $z$.`,hint:'Expand the left side and match coefficients.'},
{q:R`Which English sentence means $\forall k\in\mathbb{Z},\ \exists m\in\mathbb{Z},\ 2k+1\lt(2m)^2$?`,o:['Every odd integer is less than some even perfect square.','There is an even perfect square that is greater than every odd integer.','Some odd integers are less than some even perfect squares.','There exists an odd integer which is greater than an even perfect square.'],a:0,why:R`$2k+1$ runs over the odd integers and $(2m)^2$ over even perfect squares. “$\forall k\ \exists m$” lets the square depend on the odd integer: every odd integer has some larger even square. Swapping to “there is one square greater than every odd integer” is $\exists m\ \forall k$, a different (false) statement.`}
);
U('u8').checks.push(
{q:R`How many subsets does $\{a,b,c,d\}$ have?`,o:['16','8','4','15'],a:0,why:R`Each of the 4 elements is either in or out: $2^4=16$, counting $\emptyset$ and the set itself.`},
{q:R`Which is always equal to $A-B$?`,o:[R`$A\cap\overline B$`,R`$\overline A\cap B$`,R`$A\cup\overline B$`,R`$\overline{A\cap B}$`],a:0,why:R`$x\in A-B$ means $x\in A$ and $x\notin B$, that is, $x\in A$ and $x\in\overline B$.`},
{q:R`A Venn diagram makes a set identity look obviously true. On the midterm, the diagram alone earns…`,o:['Nothing on its own: you still need an element-chasing or two-inclusion proof','Full marks if it is drawn carefully','Full marks only with three or fewer sets','Full marks if every region is shaded'],a:0,why:R`Diagrams are for insight. A proof of $S=T$ shows $S\subseteq T$ and $T\subseteq S$ (or a chain of “if and only if” steps).`}
);
})();

C('u8',R`$A-B$ in another form`,R`$A-B=A\cap\overline B$. Write $A-B$ in this course, not $A\backslash B$.`);
C('u8',R`Number of subsets of a set with $n$ elements`,R`$2^n$: each element is in or out. Includes $\emptyset$ and the set itself.`);
C('u8','Venn diagrams on the midterm','Fine for rough work and intuition, but they do not replace a proof. Prove set facts by element chasing or two inclusions.');
C('u8',R`Why is $\emptyset\subseteq S$ for every $S$?`,R`“If $x\in\emptyset$ then $x\in S$” is vacuously true: the hypothesis is never true.`);
C('u8',R`Is $\{\emptyset\}=\emptyset$?`,R`No. $\emptyset$ has no elements; $\{\emptyset\}$ has one element (the empty set). $|\{\emptyset\}|=1$.`);
C('u8',R`$\subseteq$ versus $\subsetneq$ (and $\subset$)`,R`$S\subsetneq T$ means $S\subseteq T$ and some element of $T$ is not in $S$. MATH 135 never uses $\subset$.`);
C('u6','Method of elimination',R`To prove $A\Rightarrow(B\vee C)$: assume $A$ and $\neg B$, then prove $C$. Works because $A\Rightarrow(B\vee C)\equiv(A\wedge\neg B)\Rightarrow C$.`);
C('u3',R`$(A\wedge B)\Rightarrow C$ in simpler pieces`,R`$\equiv(A\Rightarrow C)\vee(B\Rightarrow C)$. Compare $(A\vee B)\Rightarrow C\equiv(A\Rightarrow C)\wedge(B\Rightarrow C)$ (proof by cases).`);
C('u3',R`Negation of an implication`,R`$\neg(A\Rightarrow B)\equiv A\wedge\neg B$. It is an “and”, never another implication. In particular it is not $A\Rightarrow\neg B$.`);
C('u10','Official induction closing sentence',R`“The result is true for $n=k+1$, and hence holds for all $n\geq1$ by the Principle of Mathematical Induction.” Change 1 to your starting point $b$.`);
C('u11','How many base cases?',R`As many as the step reaches back. $x_{k+1}$ from $x_k,x_{k-1}$: two. $k+1=3+(k-2)$: three (e.g. 6, 7, 8).`);
C('u5',R`Does $a\mid0$? Does $0\mid0$?`,R`Yes to both: $0=0\cdot a$. But $0\mid b$ only when $b=0$.`);
