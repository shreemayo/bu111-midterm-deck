/* Extra proofs modelled on the Fall 2024 midterm (Q5, Q6, Q7, Q9), placed in the units they test. */
(function(){
const U=id=>UNITS.find(u=>u.id===id);
U('u3').proofs.push({q:R`(Fall 2024 style, 8 points.) Consider, for $a\in\mathbb{N}$, the implication<br>$S(a)$: If for all $k\in\mathbb{N}$, $a\leq3k-1$, then $a=1$ or $a=2$.<br>(a) State the hypothesis. (b) State the conclusion. (c) State the converse. (d) State the contrapositive. (e) State a negation of $S(a)$ without words or the $\neg$ symbol. (f) Prove $\forall a\in\mathbb{N},\ S(a)$.`,
hints:[R`The hypothesis is itself a quantified statement, $\forall k\in\mathbb{N},\ a\leq3k-1$. Negating it gives $\exists k\in\mathbb{N},\ a\gt3k-1$.`,R`For (f): a “for all $k$” hypothesis can be used with any $k$ you like. Try $k=1$.`],
sol:R`<p>(a) $\forall k\in\mathbb{N},\ a\leq3k-1$.<br>(b) $a=1$ or $a=2$.<br>(c) If $a=1$ or $a=2$, then for all $k\in\mathbb{N}$, $a\leq3k-1$.<br>(d) If $a\neq1$ and $a\neq2$, then there exists $k\in\mathbb{N}$ such that $a\gt3k-1$.<br>(e) $(\forall k\in\mathbb{N},\ a\leq3k-1)\wedge(a\neq1)\wedge(a\neq2)$.</p>
<p>(f) Let $a\in\mathbb{N}$ and assume that $a\leq3k-1$ for all $k\in\mathbb{N}$. In particular, with $k=1$, $a\leq2$. Since $a$ is a natural number, $a\geq1$, so $a=1$ or $a=2$. <span class="qed">□</span></p>`,
rubric:[[1,'(a) hypothesis including its quantifier'],[1,'(b) conclusion'],[1,'(c) converse'],[1,'(d) contrapositive: “and” plus ∃k with >'],[1,'(e) negation: hypothesis ∧ a ≠ 1 ∧ a ≠ 2'],[1,'(f) assumes the hypothesis for arbitrary a ∈ ℕ'],[1,'(f) uses a specific k (k = 1) to get a ≤ 2'],[1,'(f) uses a ∈ ℕ (a ≥ 1) to finish']]});

U('u4').proofs.push({q:R`(Fall 2024 style, 3 points.) Prove: $\ \exists c\in\mathbb{N},\ \forall x\in\mathbb{R},\ \forall y\in\mathbb{R},\ x^2+y^2+c\geq2x+4y$.`,
hints:[R`Move everything left: $x^2-2x+y^2-4y+c$. Complete the square in $x$ and in $y$.`,R`$(x-1)^2+(y-2)^2=x^2-2x+y^2-4y+5$. So which $c$?`],
sol:R`<p>Choose $c=5\in\mathbb{N}$. Let $x,y\in\mathbb{R}$ be arbitrary. Since squares are non-negative,
$$0\leq(x-1)^2+(y-2)^2=x^2-2x+1+y^2-4y+4=x^2+y^2+5-2x-4y.$$ Hence $x^2+y^2+5\geq2x+4y$. <span class="qed">□</span></p>`,
rubric:[[1,'Chooses a specific c (any c ≥ 5 works) before the arbitrary x, y'],[1,'Lets x and y be arbitrary'],[1,'Sum of squares argument written forwards']]});

U('u5').proofs.push({q:R`(Fall 2024 style, 6 points.) Indicate true or false, then prove or disprove.<br>(a) For all integers $a$ and $b$, if $5\mid a$, then $5\mid b$ or $b\mid a$.<br>(b) For all integers $a$ and $b$, if $5\nmid a$, then $5\nmid b$ or $b\nmid a$.`,
hints:[R`(a) Find $a,b$ with $5\mid a$ but $5\nmid b$ and $b\nmid a$. Try $a=5$.`,R`(b) The contrapositive is: if $5\mid b$ and $b\mid a$, then $5\mid a$. Does that look familiar?`],
sol:R`<p>(a) <b>False.</b> Take $a=5$, $b=2$. Then $5\mid5$, but $5\nmid2$ and $2\nmid5$. So the hypothesis holds and the conclusion fails.</p>
<p>(b) <b>True.</b> We prove the contrapositive: for all integers $a,b$, if $5\mid b$ and $b\mid a$, then $5\mid a$. Let $a,b\in\mathbb{Z}$ and assume $5\mid b$ and $b\mid a$. By TD, $5\mid a$. Since the contrapositive is true, so is the statement. <span class="qed">□</span></p>`,
rubric:[[1,'(a) False'],[2,'(a) counterexample with hypothesis true and both parts of the conclusion false'],[1,'(b) True'],[1,'(b) correct contrapositive (De Morgan: “and”)'],[1,'(b) TD named to finish']]});

U('u6').proofs.push({q:R`(Fall 2024 style, 4 points.) Prove that there do not exist integers $x$ and $y$ such that $x^2-5y^2=2$.`,
hints:[R`Split into the four parity cases for $(x,y)$.`,R`If $x$ and $y$ have different parity, $x^2-5y^2$ is odd. If both are even or both odd, show $4\mid(x^2-5y^2)$, and $4\nmid2$.`],
sol:R`<p>Suppose for a contradiction that $x,y\in\mathbb{Z}$ with $x^2-5y^2=2$.</p>
<p>Case 1, $x$ even and $y$ odd, or $x$ odd and $y$ even: one of $x^2$, $5y^2$ is even and the other odd, so their difference is odd, but $2$ is even.</p>
<p>Case 2, both even: $x=2a$, $y=2b$, so $x^2-5y^2=4(a^2-5b^2)$ and $4\mid2$, which is false.</p>
<p>Case 3, both odd: $x=2a+1$, $y=2b+1$, so $x^2-5y^2=(4a^2+4a+1)-5(4b^2+4b+1)=4(a^2+a-5b^2-5b-1)$, so again $4\mid2$, false.</p>
<p>Every case gives a contradiction, so no such integers exist. <span class="qed">□</span></p>`,
rubric:[[1,'Contradiction set-up'],[1,'Mixed parity case'],[1,'Both even case'],[1,'Both odd case with correct algebra']]});
})();
