/* ---------- UNIT 0: about the exam ---------- */
UNITS.push({id:'u0',n:0,lec:'0',short:'About the exam',title:'What is on the midterm and how it is marked',time:'8 min',p:'must',
lesson:R`
<p class="lede"><b>Fall 2026 midterm: Monday November 9, 7:00 to 8:50 pm</b> (110 minutes), in one of eight rooms. Odyssey shows yours. It covers <b>L01 to the end of L12</b>, with less on dictionaries. No calculators, no notes, no aids. It's worth 25% of your grade, and you need at least half of all exam marks (midterm plus final) to pass the course.</p>
<h2>The paper: 6 questions, 77 marks</h2>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">Question</th><th>Marks</th><th class="l">What to expect</th></tr></thead><tbody>
<tr><td class="l">1</td><td>34</td><td class="l"><b>17 multiple choice</b>, 2 marks each, on a bubble sheet. This is almost half the paper.</td></tr>
<tr><td class="l">2</td><td>6</td><td class="l">Short written question. On the sample, 6-mark questions were stepping and short functions.</td></tr>
<tr><td class="l">3</td><td>10</td><td class="l">Longer written question (data definition plus functions, or two-list recursion).</td></tr>
<tr><td class="l">4</td><td>8</td><td class="l">Written: functions, contracts, tests.</td></tr>
<tr><td class="l">5</td><td>10</td><td class="l">Written: recursion on lists, possibly two lists or lists of lists.</td></tr>
<tr><td class="l">6</td><td>9</td><td class="l">Written: likely the newest material (lists of lists, strings, association lists).</td></tr>
</tbody></table></div>
<p class="paper-note">The marks for each question come from the instructors' Piazza post. The topics for questions 2 to 6 are a guess based on the sample midterm and what the lectures cover, so don't skip any lecture.</p>
<h2>What the instructors said</h2>
<ul>
<li>All code is <b>Beginning Student with List Abbreviations</b>. You can write lists with <c>list</c> or <c>cons</c>; switching notation doesn't count as a step in stepping questions.</li>
<li>Each question says which design recipe parts it wants. Unless it says otherwise: helper functions need no purpose, contract or tests; tests must use <c>check-expect</c> or <c>check-within</c> and must be <b>different from the examples in the question</b>; contracts and data definitions must include any <b>Requires</b> clauses they need.</li>
<li>Recursion must follow the <b>Rules for Recursion from L09</b> (recursion on one or more parameters that are natural numbers or lists). Accumulative recursion is only used if a question asks for it.</li>
<li>You may only use the allowed constructs from the instruction sheet (the list is in <a href="#" data-go="notes:allowed">Notes, under Allowed constructs</a>). No <c>member?</c>, no <c>equal?</c>, no <c>if</c>, no <c>local</c>.</li>
<li>The real paper will <b>not</b> include the material of the sample's Question 1 (Big-O true/false, writing a <c>check-within</c>, classifying growth rates). The sample stopped at L10; the real paper goes to L12.</li>
<li>Don't ask proctors to interpret a question. If you're unsure, write your assumption and carry on.</li>
</ul>
<h2>Practise on paper</h2>
<div class="trap"><span class="lab">You won't have DrRacket</span>On the exam there's no stepper, no error messages and no Run button. The ISAs' main advice for this midterm is to write code by hand, trace it by hand, and only then check it. Use the editors on this site after you've written your answer on paper. If you want the site to hold you to that, turn on <b>Exam conditions</b> in Practice.</div>
<p>The course's Thrival Guide says midterm questions look like assignment questions, only shorter, since there's no computer and no time for trial and error. You won't be asked to recite memorized definitions.</p>
<p>If you miss the midterm with a declared short-term absence (religious observance included), its weight moves to the final.</p>
<h2>On the day</h2>
<ul><li>Find your room before you leave. Odyssey lists it, and the midterm is spread over several rooms.</li>
<li>Bring your WatCard, plus pencils and an eraser for the multiple-choice bubble sheet.</li>
<li>Check Piazza the day before for anything new the instructors posted about the exam.</li>
<li>If you're sick on the day, declare a short-term absence. The course's Assessment page explains what happens to the midterm's weight.</li></ul>
<h2>Where to go from here</h2>
<p>If you're starting from zero, do the lessons in order. Everything builds on the stepping rules in L01 to L03 and the list template in L06. <a href="#" data-go="learn:u1">Start with L01</a>. Home always shows the next thing worth doing, based on what you've done so far.</p>
<p class="small">This site follows the Fall 2026 lecture notes, assignments, post-mortems, the sample midterm and the instructors' Piazza posts. The questions and explanations are written from scratch, and no course material is copied here.</p>`,
worked:[],checks:[]});

/* ---------- UNIT 1: values and expressions ---------- */
UNITS.push({id:'u1',n:1,lec:'01',short:'Values and expressions',title:'Values, expressions and Booleans',time:'30 min',p:'must',
k:['prefix notation','leftmost innermost','Nat ⊆ Int ⊆ Rat','quotient / remainder','constants never change','and / or / not','short circuit','De Morgan'],
lesson:R`
<p class="lede">Racket programs are built from <b>expressions</b>, and running a program means simplifying expressions until only a <b>value</b> is left. This is the model of computation for the whole course, and stepping questions on the midterm test it directly.</p>
<h2>Prefix notation</h2>
<p>In Racket every operation is written <b>inside parentheses, with the operator first</b>. The math expression (6 ÷ 2)·(1 + 2) becomes:</p>
<pre class="rk">(* (/ 6 2) (+ 1 2))</pre>
<p>There's no order of operations to remember: the parentheses say exactly what to do. Every open parenthesis means "apply something", so <b>extra parentheses are errors</b>: <c>((+ 1 2))</c> tries to apply the number 3 as a function, and <c>(5)</c> is an error too.</p>
<h2>Substitution: how an expression is simplified</h2>
<div class="def"><span class="lab">The substitution step</span>Find the <b>leftmost innermost</b> subexpression, meaning the leftmost one that has no parentheses inside it, and replace it with its value. Each replacement is one step, written with ⇒.</div>
<pre class="rk">(- (+ 9 (* (/ 6 (+ 1 1)) 3)) 2)
⇒ (- (+ 9 (* (/ 6 2) 3)) 2)
⇒ (- (+ 9 (* 3 3)) 2)
⇒ (- (+ 9 9) 2)
⇒ (- 18 2)
⇒ 16</pre>
<tryit>|||(- (+ 9 (* (/ 6 (+ 1 1)) 3)) 2)</tryit>
<h2>Arithmetic</h2>
<ul>
<li><c>+</c>, <c>*</c> and <c>/</c> take <b>two or more</b> arguments and do it all in one step: <c>(+ 11 12 13)</c> ⇒ <c>36</c>. In this course, <c>(+ 72)</c> with one argument is an error.</li>
<li><c>-</c> with two or more arguments subtracts left to right: <c>(- 56 21 10)</c> ⇒ <c>25</c>. With <b>one</b> argument it negates: <c>(- 144)</c> ⇒ <c>-144</c>. (The diagnostic quiz post-mortem said many people got <c>(- 56 21 10)</c> wrong. It's 56 − 21 − 10.)</li>
<li><c>(sqr x)</c> is x², <c>(expt x y)</c> is x<sup>y</sup>. Base first: <c>(expt 2 10)</c> ⇒ <c>1024</c>.</li>
<li><c>(max 4 8 -9 3)</c> ⇒ <c>8</c>, <c>(min 4 8 -9 3)</c> ⇒ <c>-9</c>. Unlike <c>+</c>, these also accept a single argument: <c>(max 9)</c> ⇒ <c>9</c>.</li>
</ul>
<h2>Exact numbers: Nat, Int, Rat</h2>
<div class="def"><span class="lab">Number types</span><b>Nat</b>: 0, 1, 2, … (CS135 starts the naturals at 0). <b>Int</b>: …, −2, −1, 0, 1, 2, … <b>Rat</b>: fractions such as 3/2. Every Nat is an Int and every Int is a Rat: Nat ⊆ Int ⊆ Rat. A function that works for a type also works for its subtypes.</div>
<ul>
<li>Rationals are <b>exact</b> in Racket: <c>(/ 1 3)</c> is exactly one third, not 0.333. <c>3/2</c> (no spaces) is a single number; <c>(/ 3 2)</c> is an expression that simplifies to it.</li>
<li>Exact numbers can be as large as memory allows: <c>(expt 2 100)</c> is computed exactly.</li>
<li><c>quotient</c> and <c>remainder</c> do whole-number division without creating fractions: <c>(quotient 17 5)</c> ⇒ <c>3</c>, <c>(remainder 17 5)</c> ⇒ <c>2</c>. They consume <b>integers only</b>; <c>(remainder 7/2 2)</c> is an error.</li>
</ul>
<h2>Constants</h2>
<pre class="rk">(define hours-in-day 24)
(define x 7)
(define y (+ x 4))   ; y is bound to 11</pre>
<ul>
<li><c>define</c> <b>binds</b> a value to a name. The right side is simplified first, then the name refers to that value.</li>
<li>They are called <b>constants</b>, not variables: once defined, a name <b>can't be redefined</b> (that's an error), and it must be defined <b>before</b> it is used.</li>
<li>Give meaningful numbers a name instead of writing "magic numbers" in your code.</li>
</ul>
<h2>Booleans</h2>
<p><c>&lt;</c>, <c>&gt;</c>, <c>&lt;=</c>, <c>&gt;=</c> and <c>=</c> compare numbers and produce a <b>Bool</b>: <c>true</c> or <c>false</c>. In Racket, <c>(&lt; x 5)</c> isn't a statement about x; it's a question with an answer.</p>
<ul>
<li><c>(and A B …)</c> is true when <b>all</b> arguments are true. <c>(or A B …)</c> is true when <b>at least one</b> is true. Both need <b>at least two</b> arguments. <c>(not A)</c> flips one Boolean.</li>
<li><b>Short circuit:</b> <c>and</c> can stop at the first <c>false</c>, and <c>or</c> at the first <c>true</c>, without evaluating the rest. This matters in stepping (L02) and it protects you from errors: <c>(and (cons? lst) (= (first lst) 3))</c> never calls <c>first</c> on an empty list.</li>
<li><b>De Morgan's laws:</b> <c>(not (and A B))</c> is the same as <c>(or (not A) (not B))</c>, and <c>(not (or A B))</c> is the same as <c>(and (not A) (not B))</c>. And <c>(not (&lt; a b))</c> is <c>(&gt;= a b)</c>.</li>
</ul>
<tryit>|||(and (or (< 2 3) (> 1 5)) (not (< 10 15)) (<= 5 5))</tryit>
<div class="trap"><span class="lab">Exam traps from L01</span><ul>
<li><c>(- 5)</c> is −5, but <c>(+ 5)</c> and <c>(* 5)</c> are errors in CS135.</li>
<li><c>(= 1/2 0.5)</c> is <c>true</c>: 0.5 is read as the exact number one half.</li>
<li><c>(quotient -7 2)</c> is −3 and <c>(remainder -7 2)</c> is −1: remainder takes the sign of the first number.</li>
<li><c>(and true 5)</c> is an error: <c>and</c> only works on Booleans.</li>
</ul></div>`,
worked:[
{t:'Stepping arithmetic',q:R`<p>Show every step of <c>(* (- 10 (quotient 17 5)) (+ 1 (remainder 17 5)))</c>.</p>`,steps:[
{s:R`<c>(* (- 10 3) (+ 1 (remainder 17 5)))</c>`,w:'Leftmost innermost: (quotient 17 5) has no parentheses inside and comes first. 17 = 3·5 + 2.'},
{s:R`<c>(* 7 (+ 1 (remainder 17 5)))</c>`,w:'Now (- 10 3) is the leftmost expression with only values inside.',ask:{q:'What is the next step after (* 7 (+ 1 (remainder 17 5)))?',o:['(* 7 (+ 1 2))','(* 7 3)','(+ 7 (remainder 17 5))'],a:0,why:'You can\'t do the + yet because one of its arguments is still an expression. The innermost one is (remainder 17 5).'}},
{s:R`<c>(* 7 (+ 1 2))</c>`,w:'remainder 17 5 is 2.'},
{s:R`<c>(* 7 3)</c>`},
{s:R`<c>21</c>`,w:'Five steps in total. On the exam, "first step", "second step" and "final step" each mean exactly one substitution.'}]},
{t:'Short circuit',q:R`<p>Simplify <c>(or (= 6 7) (&lt; 7 6) (&gt; 3 2) (/ 1 0))</c>.</p>`,steps:[
{s:R`<c>(or false (&lt; 7 6) (&gt; 3 2) (/ 1 0))</c>`,w:'The first argument is simplified first.'},
{s:R`<c>(or false false (&gt; 3 2) (/ 1 0))</c>`,w:'Still no true, so keep going left to right.'},
{s:R`<c>(or false false true (/ 1 0))</c>`},
{s:R`<c>true</c>`,w:'A true has appeared, so or produces true immediately. (/ 1 0) is never evaluated, so there is no division-by-zero error.'}]}],
checks:[
{q:R`What is the value of <c>(- 20 4 6)</c>?`,o:['10','22','30','An error'],a:0,why:'Subtract left to right: 20 − 4 − 6 = 10.'},
{q:R`Which of these is an error in CS135?`,o:[R`<c>(- 4)</c>`,R`<c>(max 4)</c>`,R`<c>(+ 4)</c>`,R`<c>(sqr 4)</c>`],a:2,why:'+ needs at least two arguments. Negation with one argument is fine, and max accepts one.'},
{q:R`What does <c>(remainder 23 4)</c> produce?`,o:['5','3','5.75','23/4'],a:1,why:'23 = 5·4 + 3.'},
{q:R`Which expression is equivalent to <c>(not (or (&lt; a 0) (&gt; a 10)))</c>?`,o:[R`<c>(and (&gt;= a 0) (&lt;= a 10))</c>`,R`<c>(or (&gt;= a 0) (&lt;= a 10))</c>`,R`<c>(and (&gt; a 0) (&lt; a 10))</c>`,R`<c>(not (and (&lt; a 0) (&gt; a 10)))</c>`],a:0,why:'De Morgan: not of an or is the and of the nots. The not of a < 0 is a >= 0 (not a > 0).'},
{q:R`After <c>(define x 7)</c>, what happens with <c>(define x 8)</c>?`,o:['x becomes 8','An error: x is already defined','x stays 7 and the line is ignored','x becomes 15'],a:1,why:'Constants are defined once and never change. Redefining a name is an error.'}]});

/* ---------- UNIT 2: functions and the substitution rules ---------- */
UNITS.push({id:'u2',n:2,lec:'02',short:'Functions and stepping',title:'Functions and the substitution rules',time:'40 min',p:'must',
k:['define (f x) body','Rule 0: built-ins','Rule 1: and / or / not','Rule 2: user functions','all args must be values','replace every parameter at once','constants are a step','inexact numbers #i'],
lesson:R`
<p class="lede">L02 turns the idea of "simplify the leftmost innermost expression" into exact <b>substitution rules</b>. These rules decide every stepping question on the exam, so learn them precisely: markers take off for doing two steps at once, or the right steps in the wrong order.</p>
<h2>Defining functions</h2>
<pre class="rk">(define (g x y)
  (+ (sqr x) (* 6 x y)))</pre>
<p>A function definition has a <b>name</b> (<c>g</c>), <b>parameters</b> (<c>x y</c>) and <b>one body expression</b>. Applying it, <c>(g 2 3)</c>, supplies <b>arguments</b> for the parameters. Renaming the parameters doesn't change the function, but <b>parameter order matters</b>: <c>(define (h y x) (- x y))</c> is a different function from <c>(define (h x y) (- x y))</c>.</p>
<p>Functions that produce a Bool are <b>predicates</b>, and by convention their names end in <c>?</c>, like <c>(define (cold? t) (&lt; t 8))</c>. Identifiers can contain letters, digits and <c>- _ . ? = !</c> but no spaces, brackets or quotes, and must contain at least one non-digit.</p>
<h2>The substitution rules</h2>
<div class="def"><span class="lab">Rule 0 · built-in functions</span><c>(f v1 … vn)</c> ⇒ <c>v</c> when f is built in (not and/or), every argument is already a value, and v is the result. One step, however many arguments.</div>
<div class="def"><span class="lab">Rule 1 · and, or, not</span><c>(and true … true false …)</c> ⇒ <c>false</c> · <c>(and true … true)</c> ⇒ <c>true</c> · <c>(or false … false true …)</c> ⇒ <c>true</c> · <c>(or false … false)</c> ⇒ <c>false</c> · <c>(not true)</c> ⇒ <c>false</c>, <c>(not false)</c> ⇒ <c>true</c>.<br>In practice: work through the arguments left to right. Simplify the first argument that isn't a value yet. As soon as a <c>false</c> appears in an <c>and</c> (or a <c>true</c> in an <c>or</c>), the whole thing becomes that value in one step, and the arguments after it are never touched.</div>
<div class="def"><span class="lab">Rule 2 · user-defined functions</span><c>(f v1 … vn)</c> ⇒ the body of f with <b>every</b> occurrence of each parameter replaced by its argument, <b>all in one step</b>, provided f was defined above and <b>all arguments are values</b>.</div>
<div class="def"><span class="lab">Constants</span>Replacing a constant's name by its value is a step of its own (a special case of Rule 2). On exam stepping questions, the definitions above the expression are usually already simplified, so you never step them.</div>
<p>Some practice questions (the course's online stepping problems for A01, for one) instead ask you to <b>include the constant definitions in each step</b>. Then you simplify each definition's right-hand side first, top to bottom, and copy every <c>define</c> into every step:</p>
<pre class="rk">(define x 3) (define y (* x x)) (/ y x)
⇒ (define x 3) (define y (* 3 x)) (/ y x)
⇒ (define x 3) (define y (* 3 3)) (/ y x)
⇒ (define x 3) (define y 9) (/ y x)
⇒ (define x 3) (define y 9) (/ 9 x)
⇒ (define x 3) (define y 9) (/ 9 3)
⇒ (define x 3) (define y 9) 3</pre>
<p class="small">Each <c>x</c> is replaced in its own step, leftmost first, just like any other constant. This exact sequence was checked against the course's own stepping site.</p>
<div class="thm"><span class="lab">The two rules people break</span>1. <b>Arguments first.</b> You can't apply a function (built-in or yours) until every argument is a value. <c>(f (- 3 1) 4)</c> ⇒ <c>(f 2 4)</c> first, then the body. The quiz post-mortem said "many students substituted the function before simplifying the function input."<br>2. <b>One step at a time, all copies at once.</b> Applying <c>(define (h x y) (+ x x x y))</c> to <c>(h 10 9)</c> gives <c>(+ 10 10 10 9)</c> in a single step, not one x at a time.</div>
<h2>A full trace</h2>
<pre class="rk">(define (cold? t) (&lt; t 8))
(define (cool? t) (and (&lt; t 16) (not (cold? t))))
(define (hot? t) (&gt; t 30))
(define (warm? t) (not (or (cold? t) (cool? t) (hot? t))))</pre>
<tryit>(define (cold? t) (< t 8))
(define (cool? t) (and (< t 16) (not (cold? t))))
(define (hot? t) (> t 30))
(define (warm? t) (not (or (cold? t) (cool? t) (hot? t))))|||(warm? 32)</tryit>
<p>Notice: <c>(cool? 32)</c> becomes an <c>and</c> whose first argument is <c>false</c>, so the and becomes <c>false</c> without evaluating <c>(not (cold? 32))</c>. The <c>or</c> keeps its earlier <c>false</c> values in place until a <c>true</c> turns up.</p>
<h2>Syntax and semantics</h2>
<p><b>Syntax</b> is the form: <c>(+ 5 2</c> is invalid syntax (missing parenthesis). <b>Semantics</b> is meaning: the substitution rules say what a valid program does.</p>
<h2>Inexact numbers and Num</h2>
<ul>
<li>Irrational numbers can't be stored exactly, so functions like <c>sqrt</c>, <c>sin</c>, <c>log</c> and the constants <c>pi</c> and <c>e</c> give <b>inexact</b> numbers, shown with <c>#i</c>: <c>(sqrt 2)</c> ⇒ <c>#i1.4142135623730951</c>. (<c>(sqrt 16)</c> is still exactly <c>4</c>.)</li>
<li>Exact combined with inexact gives inexact. <b>Num</b> is the type for any number, exact or inexact.</li>
<li>Inexact numbers are approximations: <c>(sin pi)</c> is about 1.22 × 10<sup>−16</sup>, not 0, so <c>(= (sin pi) 0)</c> is <c>false</c>. Never test inexact numbers with <c>=</c>; check that they're close enough, as <c>check-within</c> does (L03).</li>
<li>Predicates: <c>number?</c> (is it a Num), <c>inexact?</c>, <c>boolean?</c>. Math functions: <c>abs sqrt log exp sin cos tan asin acos atan</c>; trig works in radians.</li>
</ul>
<h2>Comments</h2>
<p><c>;;</c> starts a whole-line comment, <c>;</c> a comment after code, and <c>#| … |#</c> comments out a block.</p>
<div class="trap"><span class="lab">Exam traps from L02</span><ul>
<li>Swapped parameter names: with <c>(define (f y x) (* x 2))</c>, <c>(f 5 3)</c> is 6, because y gets 5 and x gets 3.</li>
<li>A parameter can have the same name as a constant. Inside the function body the parameter wins; the constant is untouched.</li>
<li>Applying a function to the wrong number of arguments is an error, not a partial application.</li>
</ul></div>`,
worked:[
{t:'Arguments before the body',q:R`<pre class="rk">(define (f x y) (* x y (sqr y)))</pre><p>Step <c>(f (- 3 1) (+ 1 2))</c>.</p>`,steps:[
{s:R`<c>(f 2 (+ 1 2))</c>`,w:'Rule 0 on the leftmost innermost expression, (- 3 1). The function isn\'t applied yet: its second argument isn\'t a value.'},
{s:R`<c>(f 2 3)</c>`,ask:{q:'Now all arguments are values. What is the next step?',o:[R`<c>(* 2 3 (sqr 3))</c>`,R`<c>(* 2 3 9)</c>`,R`<c>(* x y (sqr y))</c>`],a:0,why:'Rule 2 replaces every x with 2 and every y with 3 in one step. Computing (sqr 3) is the step after.'}},
{s:R`<c>(* 2 3 (sqr 3))</c>`,w:'Rule 2: both parameters replaced at once.'},
{s:R`<c>(* 2 3 9)</c>`},
{s:R`<c>54</c>`}]},
{t:'Swapped parameters and a constant',q:R`<pre class="rk">(define x false)
(define y -2)
(define (f y x) (* (add1 x) (sub1 y)))</pre><p>Step <c>(f 5 y)</c>. (This is the kind of trap the F26 sample midterm used.)</p>`,steps:[
{s:R`<c>(f 5 -2)</c>`,w:'The constant y is replaced by its value: that\'s one step. The global x = false has nothing to do with this call.'},
{s:R`<c>(* (add1 -2) (sub1 5))</c>`,w:'Rule 2. The first parameter is named y, so y = 5; the second is named x, so x = −2.'},
{s:R`<c>(* -1 (sub1 5))</c>`},
{s:R`<c>(* -1 4)</c>`},
{s:R`<c>-4</c>`}]}],
checks:[
{q:R`With <c>(define (sq-sum a b) (+ (sqr a) (sqr b)))</c>, what is the first step of <c>(sq-sum (+ 1 1) 3)</c>?`,o:[R`<c>(sq-sum 2 3)</c>`,R`<c>(+ (sqr (+ 1 1)) (sqr 3))</c>`,R`<c>(+ (sqr 2) (sqr 3))</c>`,R`<c>(+ 4 9)</c>`],a:0,why:'A user function is only applied when all its arguments are values, so (+ 1 1) is simplified first.'},
{q:R`What is the first step of <c>(and (&gt; 3 4) (/ 1 0))</c>?`,o:[R`<c>(and false (/ 1 0))</c>`,R`<c>false</c>`,'An error: division by zero',R`<c>(and (&gt; 3 4) error)</c>`],a:0,why:'One step simplifies (> 3 4) to false. The step after that turns the whole and into false, and (/ 1 0) is never evaluated.'},
{q:R`Which value is inexact?`,o:[R`<c>(sqrt 49)</c>`,R`<c>(/ 22 7)</c>`,R`<c>(* 2 pi)</c>`,R`<c>(expt 2 -1)</c>`],a:2,why:'pi is inexact, and anything combined with an inexact number is inexact. sqrt of a perfect square stays exact.'},
{q:R`What is <c>(= (sin pi) 0)</c>?`,o:['true','false','An error','0'],a:1,why:'pi is an approximation, so (sin pi) is a tiny nonzero inexact number. This was on the diagnostic quiz.'},
{q:R`<c>(define (h x y) (+ x x y))</c>. What is the step after <c>(h 4 1)</c>?`,o:[R`<c>(+ 4 4 1)</c>`,R`<c>(+ 4 x 1)</c>`,R`<c>(+ 8 1)</c>`,R`<c>9</c>`],a:0,why:'Every occurrence of a parameter is replaced in the same step.'}]});

/* ---------- UNIT 3: cond, symbols, testing, contracts ---------- */
UNITS.push({id:'u3',n:3,lec:'03',short:'cond, symbols, tests',title:'Conditionals, symbols, testing and contracts',time:'45 min',p:'must',
k:['cond question/answer pairs','Rule 3','else','symbols and symbol=?','check-expect / check-within','boundary cases','contracts','anyof','Requires'],
lesson:R`
<p class="lede">L03 completes the language you need for most of the paper: <c>cond</c> to choose between cases, symbols as labels, tests to show your function works, and contracts to say what it consumes and produces. Contracts and tests are marked on every written question that asks for them.</p>
<h2>cond</h2>
<pre class="rk">(define (what-to-wear t)
  (cond [(&lt; t 8) 'jacket]
        [(&lt; t 16) 'sweater]
        [else 'shirt]))</pre>
<p>Each <c>[question answer]</c> pair is a <b>clause</b>. Questions are tried top to bottom; the first true one decides the answer. Square brackets are the convention (round ones also work). <c>else</c> covers everything left over and must be the last clause.</p>
<div class="def"><span class="lab">Rule 3 · cond</span><c>(cond [false e] …)</c> ⇒ <c>(cond …)</c> &nbsp;(drop the first clause)<br><c>(cond [true e] …)</c> ⇒ <c>e</c><br><c>(cond [else e])</c> ⇒ <c>e</c><br>If the first question isn't a value yet, simplify it (leftmost innermost) and leave the other clauses alone. If every clause is dropped, it's an error: "all question results were false".</div>
<div class="thm"><span class="lab">Two separate steps</span>Simplifying the question to <c>false</c> is one step; dropping the clause is <b>another</b> step. The quiz post-mortem said people lost marks for removing the clause in one go. Also: a question that turns out to be something other than true or false (say, a number) is an error.</div>
<tryit>(define (what-to-wear t)
  (cond [(< t 8) 'jacket]
        [(< t 16) 'sweater]
        [else 'shirt]))|||(what-to-wear 12)</tryit>
<p>Avoid <c>[else (cond …)]</c>: move the inner clauses up into the outer cond. The style guide calls the nested version poor style.</p>
<h2>Symbols</h2>
<p>A symbol is a quote followed by a name: <c>'jacket</c>, <c>'CS135</c>, <c>'North</c>. It's a value that means something to you but nothing to Racket. Symbols are self-documenting, so you don't need constants for them.</p>
<ul>
<li><c>(symbol=? 'a 'a)</c> ⇒ <c>true</c>. <c>symbol=?</c> only accepts symbols: <c>(symbol=? 'a 42)</c> is an <b>error</b>, not false.</li>
<li><c>(symbol? x)</c> is true exactly when x is a symbol. Use it first when a value might not be a symbol: <c>(and (symbol? x) (symbol=? x 'ace))</c>.</li>
<li>Use <c>symbol=?</c> for symbols and <c>=</c> for numbers. Comparing symbols with <c>=</c> was the most common error on the quiz's symbol questions.</li>
<li>Symbols are case-sensitive: <c>'Ace</c> and <c>'ace</c> are different.</li>
</ul>
<h2>Testing</h2>
<pre class="rk">(check-expect (what-to-wear -34) 'jacket)
(check-expect (what-to-wear 8) 'sweater)
(check-within (sqrt 2) 1.414 0.001)</pre>
<ul>
<li><c>(check-expect actual expected)</c> passes when the two are equal. <c>(check-within actual expected delta)</c> passes when they're within delta of each other: use it whenever the answer is <b>inexact</b>.</li>
<li>Write <b>examples before</b> the function to understand the problem, and <b>more tests after</b> to cover every case. For each cond question (other than else) have at least one test where it's true and one where it's false, and test the <b>boundaries</b>: with <c>(&lt; t 8)</c>, test 7 and 8.</li>
<li>On the exam, tests must be <b>different from the examples given in the question</b>.</li>
</ul>
<h2>Contracts</h2>
<pre class="rk">;; Choose clothing for a temperature in degrees Celsius.
;; what-to-wear: Num -> Sym
;; Requires: t >= -273.15</pre>
<div class="def"><span class="lab">Contract format</span><c>;; name: Type1 Type2 … -> Result</c>. The exact function name, a colon, the consumed types <b>in parameter order, separated by spaces (no commas)</b>, an arrow <c>-&gt;</c>, the produced type. Types are capitalized: <c>Nat Int Rat Num Bool Sym</c> (later <c>Any</c>, <c>(listof X)</c>, <c>Char</c>, <c>Str</c>).</div>
<ul>
<li>Use the <b>most precise</b> type: if only natural numbers make sense, write Nat, not Num (A02 post-mortem).</li>
<li><c>(anyof 'jacket 'sweater 'shirt)</c> names exactly which values are possible. <c>(anyof Num Bool)</c> means "a number or a Boolean".</li>
<li>A <b>Requires</b> clause on the next line states any restriction the types can't express: <c>;; Requires: n &gt; 0</c>. Exams and assignments take marks off when one is needed and missing.</li>
<li>Write types, not parameter names: <c>;; f: Nat Nat -> Nat</c>, never <c>;; f: factor days -> Nat</c>.</li>
</ul>
<div class="tmpl"><span class="lab">Design recipe for a function (from A02 on)</span><ol><li>Purpose: what it consumes and produces, in English.</li><li>Contract (plus Requires if needed).</li><li>The definition.</li><li>Tests with full coverage.</li></ol><p class="small" style="margin:6px 0 0">On assignments: purpose 5%, contract 5%, tests 10%, correctness 80%. On the exam, each question says which parts it wants.</p></div>
<h2>What the style guide adds</h2>
<p>The course's style guide (on the course website, under Assignments) turns the design recipe into a layout. Markers read your code with it in mind, so it's worth writing exam answers the same way. There's a one-page version in <a href="#" data-go="notes:style">Notes</a>.</p>
<ul>
<li><b>Order:</b> the purpose comes first, then the contract on the line directly above the <c>define</c>. A Requires line goes right after the contract.</li>
<li><b>Purpose:</b> plain English that says what the function produces from what it consumes. Naming the parameters helps: <c>;; (f->c deg) produces the Celsius temperature for deg degrees Fahrenheit</c>.</li>
<li><b>Names:</b> lowercase words joined by hyphens (<c>top-tax-bracket</c>), long enough to mean something. For values with no particular meaning, use the conventional short names: <c>n</c> for a Nat, <c>i</c> for an Int, <c>x</c> for a Num, <c>lst</c> or <c>lon</c> for lists. If the question gives a name, use exactly that name. Conversion functions get an arrow: <c>mph->kph</c>.</li>
<li><b>Constants:</b> give a "magic number" a name, like <c>(define hst 0.13)</c>. The exceptions are 0 and 1, and a number used once inside a conversion function. Don't tie the name to the value: <c>hst-13-percent</c> stops being true when the rate changes.</li>
<li><b>cond layout:</b> each question starts its own line. A short answer can share the line with its question; a long one goes underneath. An <c>else</c> whose answer is just another <c>cond</c> is poor style: merge the inner questions into the outer cond.</li>
<li><b>Lines and brackets:</b> keep lines under 102 characters, and let the indentation show the nesting. Closing brackets pile up at the end of the last line; they don't get lines of their own.</li>
</ul>`,
worked:[
{t:'Stepping a cond',q:R`<pre class="rk">(define (sign n)
  (cond [(&lt; n 0) 'neg]
        [(= n 0) 'zero]
        [else 'pos]))</pre><p>Step <c>(sign 0)</c>.</p>`,steps:[
{s:R`<c>(cond [(&lt; 0 0) 'neg] [(= 0 0) 'zero] [else 'pos])</c>`,w:'Rule 2: replace n with 0 everywhere.'},
{s:R`<c>(cond [false 'neg] [(= 0 0) 'zero] [else 'pos])</c>`,w:'Simplify the first question.',ask:{q:'What comes next?',o:[R`<c>(cond [(= 0 0) 'zero] [else 'pos])</c>`,R`<c>(cond [false 'neg] [true 'zero] [else 'pos])</c>`,R`<c>'zero</c>`],a:0,why:'Rule 3: a clause whose question is false is dropped, as its own step. You never evaluate later questions while an earlier one is still there.'}},
{s:R`<c>(cond [(= 0 0) 'zero] [else 'pos])</c>`,w:'Dropping the false clause is a separate step.'},
{s:R`<c>(cond [true 'zero] [else 'pos])</c>`},
{s:R`<c>'zero</c>`,w:'The first question is true, so the cond becomes that answer.'}]},
{t:'Contract, Requires and tests',q:R`<p>Write the purpose, contract and a complete test set for a function <c>grade</c> that consumes a mark from 0 to 100 and produces <c>'fail</c> below 50, <c>'pass</c> from 50 to 79, and <c>'honours</c> from 80 up.</p>`,steps:[
{s:R`<pre class="rk">;; Classify a mark out of 100.
;; grade: Nat -> (anyof 'fail 'pass 'honours)
;; Requires: mark <= 100</pre>`,w:'Nat because marks here are whole numbers from 0 up. The upper limit can\'t be expressed by a type, so it goes in Requires. Sym is also acceptable unless anyof is asked for.'},
{s:R`<pre class="rk">(define (grade mark)
  (cond [(&lt; mark 50) 'fail]
        [(&lt; mark 80) 'pass]
        [else 'honours]))</pre>`,w:'The second question doesn\'t need (>= mark 50): if we got there, the first question was false.'},
{s:R`<pre class="rk">(check-expect (grade 0) 'fail)
(check-expect (grade 49) 'fail)
(check-expect (grade 50) 'pass)
(check-expect (grade 79) 'pass)
(check-expect (grade 80) 'honours)
(check-expect (grade 100) 'honours)</pre>`,w:'Both sides of each boundary (49/50 and 79/80) and both ends of the range. Every question is true at least once and false at least once.'}]}],
checks:[
{q:R`What does <c>(cond [(&gt; 2 3) 'a] [(= 2 3) 'b])</c> produce?`,o:[R`<c>'b</c>`,R`<c>false</c>`,'An error: all question results were false',R`<c>empty</c>`],a:2,why:'No question is true and there is no else, so cond runs out of clauses.'},
{q:R`What is <c>(symbol=? 'cat 7)</c>?`,o:['false','true','An error','7'],a:2,why:'symbol=? only consumes symbols. Check symbol? first if the value might be something else.'},
{q:'Which contract is written correctly?',o:[R`<c>;; avg: Num, Num -> Num</c>`,R`<c>;; avg: Num Num -> Num</c>`,R`<c>;; avg: (Num Num) -> Num</c>`,R`<c>;; avg: num num -> num</c>`],a:1,why:'Types separated by spaces, capitalized, no commas or extra parentheses.'},
{q:R`A function works only for positive integers. Which is the best contract?`,o:[R`<c>;; f: Num -> Num</c>`,R`<c>;; f: Int -> Int</c> with <c>;; Requires: n &gt; 0</c>`,R`<c>;; f: Nat -> Nat</c> with <c>;; Requires: n &gt; 0</c>`,R`<c>;; f: Positive -> Nat</c>`],a:2,why:'Nat is the most precise standard type, and Requires adds the part a type can\'t say (n is not 0). There is no Positive type.'},
{q:R`Which test should be <c>check-within</c> rather than <c>check-expect</c>?`,o:[R`<c>(f 3)</c> produces <c>1/3</c>`,R`<c>(f 3)</c> produces <c>(sqrt 3)</c>`,R`<c>(f 3)</c> produces <c>9</c>`,R`<c>(f 3)</c> produces <c>'three</c>`],a:1,why:'(sqrt 3) is inexact. 1/3 is exact, so check-expect is fine.'}]});

/* ---------- UNIT 4: recursion on natural numbers ---------- */
UNITS.push({id:'u4',n:4,lec:'04',short:'Recursion on Nat',title:'Recursion on natural numbers and the design recipe',time:'40 min',p:'must',
k:['base case (zero? n)','recur on (sub1 n)','natural-number template','Rules for Recursion v1','termination','scope','design recipe 5 steps'],
lesson:R`
<p class="lede">With recursion, a function can be defined in terms of itself. Together with numbers and cond, that's enough to compute anything a computer can (the model is "Turing complete"). CS135 keeps recursion safe by following a fixed template and the <b>Rules for Recursion</b>.</p>
<h2>The idea</h2>
<p>The sum 0 + 1 + … + n is (the sum up to n − 1) + n, and the sum up to 0 is 0. Written as Racket:</p>
<pre class="rk">;; Sum the natural numbers up to n.
;; sum-to: Nat -> Nat
(define (sum-to n)
  (cond [(zero? n) 0]
        [else (+ n (sum-to (sub1 n)))]))

(check-expect (sum-to 0) 0)
(check-expect (sum-to 4) 10)</pre>
<tryit>(define (sum-to n)
  (cond [(zero? n) 0]
        [else (+ n (sum-to (sub1 n)))]))|||(sum-to 2)</tryit>
<h2>The template for a Nat</h2>
<pre class="rk">(define (natural-template n)
  (cond [(zero? n) ...]
        [else (... n ... (natural-template (sub1 n)))]))</pre>
<div class="def"><span class="lab">Rules for Recursion (version 1, L04)</span>1. Each recursive call changes <b>one argument</b> closer to termination; no other argument changes.<br>2. When recurring on a natural number, use <c>(sub1 n)</c> and test the base case with <c>(zero? n)</c>.</div>
<p>Following the template guarantees <b>termination</b>: n goes down by one each time and must reach 0. The quiz post-mortem took marks off for <c>(= n 0)</c> and <c>(- n 1)</c> instead of <c>(zero? n)</c> and <c>(sub1 n)</c>, so use exactly those.</p>
<h2>Three questions for any recursive function</h2>
<ol><li><b>Base case:</b> what is the answer for 0?</li><li><b>Recursive case:</b> if I already had the answer for n − 1, how do I get the answer for n?</li><li><b>Combine:</b> what goes in the <c>...</c> around <c>(f (sub1 n))</c>?</li></ol>
<p>For a product like n!, the base case is <b>1</b>, not 0 (multiplying by 0 would wipe everything out). For a count or a sum, it's 0.</p>
<h2>The design recipe</h2>
<div class="tmpl"><span class="lab">Five steps (L04)</span><ol><li>Write the <b>purpose</b>: understand the problem.</li><li>Write the <b>contract</b> and the <b>header</b> <c>(define (f n) ...)</c>.</li><li>Write <b>examples</b>, worked out by hand.</li><li>Start from the <b>template</b> and write the body.</li><li>Add <b>tests</b> until every case and boundary is covered.</li></ol></div>
<h2>Scope</h2>
<p>The <b>scope</b> of a name is where it has effect. Global names (constants and functions) are visible everywhere; a parameter is visible only inside its function, and the innermost scope wins. Defining the same name twice at the same level is an error, even if one is a constant and one is a function: <c>(define f 3)</c> then <c>(define (f x) …)</c> fails.</p>
<h2>Efficiency, briefly</h2>
<p>CS135 measures efficiency by the number of substitution steps. A function that follows the template makes one recursive call per step, so the work grows in proportion to n. More in L08.</p>
<div class="trap"><span class="lab">Exam traps from L04</span><ul>
<li>A missing base case, or recurring on <c>(add1 n)</c>, never terminates.</li>
<li>The base case answer for "repeat or multiply" problems is usually 1 or empty, not 0.</li>
<li>When counting down from n, the list or sum includes n itself: <c>(sum-to 4)</c> is 4 + 3 + 2 + 1 + 0.</li>
</ul></div>`,
worked:[
{t:'Factorial with the design recipe',q:R`<p>Write <c>factorial</c>, which consumes a Nat n and produces n! (with 0! = 1).</p>`,steps:[
{s:R`<pre class="rk">;; Compute n! (the product 1 * 2 * ... * n, with 0! = 1).
;; factorial: Nat -> Nat
(define (factorial n) ...)</pre>`,w:'Purpose, contract, header.'},
{s:R`<pre class="rk">(check-expect (factorial 0) 1)
(check-expect (factorial 1) 1)
(check-expect (factorial 5) 120)</pre>`,w:'Examples by hand: 0 and 1 are the boundary cases.'},
{s:R`<pre class="rk">(define (factorial n)
  (cond [(zero? n) 1]
        [else (* n (factorial (sub1 n)))]))</pre>`,w:'Template: base case 1 (the empty product); recursive case multiplies n by (n−1)!',ask:{q:'Why is the base case 1 and not 0?',o:['Because 0! = 1, and 1 leaves the rest of the product unchanged','Because the recursion starts at 1','It could be either'],a:0,why:'If the base case were 0, every product would end with × 0 and the function would always produce 0. The quiz post-mortem saw exactly this bug in a list product.'}}]},
{t:'A function with a fixed second argument',q:R`<p>Write <c>sum-of-powers</c>: it consumes Nat n and Nat m and produces 1<sup>m</sup> + 2<sup>m</sup> + … + n<sup>m</sup> (0 when n = 0).</p>`,steps:[
{s:R`<pre class="rk">;; Sum k^m for k from 1 to n.
;; sum-of-powers: Nat Nat -> Nat
(define (sum-of-powers n m)
  (cond [(zero? n) 0]
        [else (+ (expt n m) (sum-of-powers (sub1 n) m))]))</pre>`,w:'Only n changes in the recursive call; m is passed on unchanged. That follows Rule 1. Note expt takes the base first: (expt n m) is n to the power m.'},
{s:R`<pre class="rk">(check-expect (sum-of-powers 0 5) 0)
(check-expect (sum-of-powers 3 1) 6)
(check-expect (sum-of-powers 3 2) 14)</pre>`,w:'The quiz post-mortem wanted at least three tests: one with n = 0 and two others, not all with m = 1.'}]}],
checks:[
{q:R`Which recursive call follows the CS135 rules for a function <c>(define (f n acc) …)</c> that recurs on n?`,o:[R`<c>(f (- n 1) acc)</c>`,R`<c>(f (sub1 n) acc)</c>`,R`<c>(f (sub1 n) (+ acc n))</c>`,R`<c>(f n (sub1 acc))</c>`],a:1,why:'Use sub1, and (under the standard rules) arguments not involved in the recursion don\'t change. Changing acc is accumulative recursion, only allowed when a question asks for it.'},
{q:R`<c>(define (f n) (cond [(zero? n) 1] [else (* 2 (f (sub1 n)))]))</c>. What is <c>(f 3)</c>?`,o:['6','8','3','16'],a:1,why:'f(n) = 2·f(n−1), f(0) = 1, so f(3) = 2·2·2·1 = 8.'},
{q:R`What goes wrong with <c>(define (g n) (cond [(zero? n) 0] [else (+ 1 (g (add1 n)))]))</c> on <c>(g 3)</c>?`,o:['It produces 3','It produces 0','It never terminates','It is a syntax error'],a:2,why:'n goes up, so it never reaches 0.'},
{q:R`Which pair of definitions is an error?`,o:[R`<c>(define x 3)</c> and <c>(define (f x) (+ x 1))</c>`,R`<c>(define (f x) x)</c> and <c>(define (g x) x)</c>`,R`<c>(define f 3)</c> and <c>(define (f x) x)</c>`,R`<c>(define (f a b) a)</c> and <c>(define b 2)</c>`],a:2,why:'f is defined twice at the global level. A parameter named like a constant is fine: the parameter wins inside the function.'}]});
