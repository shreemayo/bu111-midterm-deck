const T={
 dir:'Direct proof (let x be arbitrary, assume, deduce)',
 cp:'Contrapositive',
 con:'Contradiction',
 ce:'Disprove with one counterexample',
 ex:'Prove by giving one example',
 ind:'Induction (POMI)',
 posi:'Strong induction (POSI)',
 iff:'Two directions (⇒ and ⇐)',
 uniq:'Existence, then uniqueness',
 sub:'Element chasing (let x ∈ S …)',
 eq:'Two inclusions (⊆ both ways)'
};
const D=(s,a,others,why)=>{const o=[T[a]].concat(others.map(k=>T[k]));const r=s.length%o.length;const opts=o.slice(r).concat(o.slice(0,r));return {s,o:opts,a:opts.indexOf(T[a]),why};};
const DRILL=[
 D(R`For all integers $n$, if $n^2$ is even then $n$ is even.`,'cp',['dir','ind','ce'],R`Assuming $n^2=2k$ says nothing usable about $n$. The contrapositive starts from $n=2k+1$.`),
 D(R`For all $n\in\mathbb{N}$, $\sum_{i=1}^{n}i^3=\big(\tfrac{n(n+1)}{2}\big)^2$.`,'ind',['dir','posi','con'],R`A formula for every natural number, built term by term: classic POMI.`),
 D(R`There are no integers $m,n$ with $6m+9n=4$.`,'con',['ex','ind','iff'],R`Non-existence: suppose they exist; then $3\mid(6m+9n)=4$, impossible.`),
 D(R`For all $x\in\mathbb{R}$, $x^2+9\geq6x$.`,'dir',['con','ind','ce'],R`Start from $(x-3)^2\geq0$ and go forward.`),
 D(R`For all integers $a,b,c$: if $a\mid bc$ then $a\mid b$ or $a\mid c$.`,'ce',['dir','cp','con'],R`It's false: $a=4,b=2,c=2$. One counterexample settles it.`),
 D(R`$\exists n\in\mathbb{N},\ n^2-n=56$.`,'ex',['dir','ind','con'],R`$n=8$: $64-8=56$. One example proves an $\exists$.`),
 D(R`$x_1=1,\ x_2=3,\ x_m=x_{m-1}+2x_{m-2}$. Prove $x_n=\tfrac{2^{n+1}+(-1)^n}{3}$.`,'posi',['ind','dir','con'],R`The recurrence looks back two terms, so assume $P(k)$ and $P(k-1)$, with two base cases.`),
 D(R`For all $n\in\mathbb{Z}$: $n$ is even if and only if $n^2+4n$ is even.`,'iff',['dir','ind','uniq'],R`“If and only if” always means two directions.`),
 D(R`There is a unique $x\in\mathbb{R}$ with $3x-7=2$.`,'uniq',['ex','ind','iff'],R`Two parts: $x=3$ works, and any $x$ that works must equal 3.`),
 D(R`Let $S=\{n\in\mathbb{Z}:12\mid n\}$ and $T=\{n\in\mathbb{Z}:4\mid n\}$. Prove $S\subseteq T$.`,'sub',['ind','con','iff'],R`Let $x\in S$, so $12\mid x$; since $4\mid12$, TD gives $x\in T$.`),
 D(R`Let $A=\{6k:k\in\mathbb{Z}\}$ and $B=\{x\in\mathbb{Z}:2\mid x\wedge3\mid x\}$. Prove $A=B$.`,'eq',['sub','ind','ce'],R`Set equality needs $A\subseteq B$ and $B\subseteq A$.`),
 D(R`$\sqrt5$ is irrational.`,'con',['dir','ind','ex'],R`Irrationality is “not rational”. Assume $\sqrt5=\tfrac ab$ and derive a contradiction.`),
 D(R`For all integers $x,y$: if $x^2y$ is odd, then $x$ is odd and $y$ is odd.`,'cp',['dir','ind','ce'],R`Contrapositive: if $x$ is even or $y$ is even (two easy cases), then $x^2y$ is even.`),
 D(R`$\forall x\in\mathbb{Z},\ \exists y\in\mathbb{Z},\ x+y$ is odd.`,'dir',['ce','ind','con'],R`Let $x$ be arbitrary and choose $y=x+1$: $2x+1$ is odd. A constructive direct proof.`),
 D(R`For all $n\in\mathbb{N}$, $n^2+n+11$ is prime.`,'ce',['ind','dir','con'],R`$n=10$: $121=11^2$. Test small values first on any prime claim.`),
 D(R`For all integers $n\geq4$, $3^n\gt n^3$.`,'ind',['posi','con','ce'],R`Base case 4, then $3^{k+1}=3\cdot3^k\gt3k^3\geq(k+1)^3$ for $k\geq4$. Plain induction.`),
 D(R`For all integers $a,b$: if $a\mid b$ and $a\mid(b+6)$ then $a\mid 6$.`,'dir',['con','ind','ce'],R`Direct with DIC: $a\mid\big((b+6)-b\big)$.`),
 D(R`At least one of $a$, $b$, $c$ is odd, given $a+b+c=2025$.`,'con',['ind','ex','iff'],R`Suppose all three are even; then the sum is even, but 2025 is odd.`),
 D(R`Every integer $n\geq12$ can be written as $4a+5b$ with $a,b\geq0$.`,'posi',['ind','dir','ce'],R`$n+1$ is built from $n-3$, which is four steps back: strong induction with base cases 12 to 15.`),
 D(R`For all sets $A,B$: $A\cap B\subseteq A\cup B$.`,'sub',['ind','con','ce'],R`Let $x\in A\cap B$. Then $x\in A$, so $x\in A\cup B$.`),
 D(R`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x^2=y+x$.`,'dir',['ce','con','ind'],R`True: given $x$, choose $y=x^2-x$. Let $x$ be arbitrary, construct $y$, verify.`),
 D(R`If $r$ is irrational, then $r+3$ is irrational.`,'cp',['dir','ind','ex'],R`Contrapositive: if $r+3$ is rational, so is $r=(r+3)-3$. (Contradiction works equally well.)`)
];
