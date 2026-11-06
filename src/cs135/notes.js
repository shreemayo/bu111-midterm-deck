/* Notes sheets and error tags */
const ERR=[
['step','Stepping order','Leftmost innermost; arguments before the body; one step at a time.',()=>goNotes('rules')],
['rule','Rules for Recursion','Recur with rest / sub1; base cases with empty? / zero?; other arguments unchanged.',()=>goNotes('templates')],
['base','Wrong base case','0 vs 1 vs empty vs true; second base case for neighbours.',()=>goNotes('templates')],
['type','Type error','symbol=? on a non-symbol, first on empty, cons onto a non-list, = on symbols.',()=>goNotes('errors')],
['list','List notation','cons vs list, rest is a list, list inside a list.',()=>goLearn('u8')],
['contract','Contract or data definition','Format, precise types, Requires, (list …) vs (listof …).',()=>goNotes('contracts')],
['test','Tests','Missing base case test, boundaries, using the question\'s examples.',()=>goNotes('contracts')],
['allowed','Disallowed construct','member?, equal?, if, length in a loop, accumulators when not asked.',()=>goNotes('allowed')],
['read','Misread the question','Order of parameters, what is produced, edge rules for different lengths.',()=>goNotes('day')]];
const NOTES=[
['plan','Exam at a glance',R`<h2>Exam at a glance</h2>
<p class="lede"><b>Monday Nov 9, 7:00 to 8:50 pm.</b> Room: check Odyssey. L01 to L12 (dictionaries lighter). No aids.</p>
<ul><li>6 questions, 77 marks: Q1 is 17 multiple choice × 2 = 34; then 6, 10, 8, 10, 9.</li><li>Beginning Student with List Abbreviations. list or cons both fine.</li><li>Each question names the design recipe parts it wants. Helpers: no recipe needed. Tests: check-expect / check-within, different from the question's examples. Contracts and data definitions: include Requires.</li><li>Recursion: L09 rules. Accumulators only if the question asks.</li><li>Not on the paper: the sample's Q1 material (Big-O true/false, writing a check-within, growth-rate classification question).</li></ul>
<p class="small">Sources: the instructors' "Midterm Exam Info" Piazza post and its instruction sheet, the Exams page and L00.</p>`],
['rules','Stepping rules',R`<h2>Stepping rules (L01 to L03)</h2>
<div class="def"><span class="lab">Which step next?</span>The leftmost innermost subexpression that can be simplified. A user function is applied only when all its arguments are values.</div>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">Rule</th><th class="l">Form</th><th class="l">Becomes</th></tr></thead><tbody>
<tr><td class="l">Constant</td><td class="l"><c>x</c></td><td class="l">its value (one step)</td></tr>
<tr><td class="l">0 · built-in</td><td class="l"><c>(f v1 … vn)</c></td><td class="l">the result (one step)</td></tr>
<tr><td class="l">1 · and</td><td class="l"><c>(and true … false …)</c> / <c>(and true … true)</c></td><td class="l"><c>false</c> / <c>true</c></td></tr>
<tr><td class="l">1 · or</td><td class="l"><c>(or false … true …)</c> / <c>(or false … false)</c></td><td class="l"><c>true</c> / <c>false</c></td></tr>
<tr><td class="l">1 · not</td><td class="l"><c>(not true)</c></td><td class="l"><c>false</c></td></tr>
<tr><td class="l">2 · user function</td><td class="l"><c>(f v1 … vn)</c></td><td class="l">body with every parameter replaced, all at once</td></tr>
<tr><td class="l">3 · cond</td><td class="l"><c>(cond [false e] …)</c></td><td class="l"><c>(cond …)</c></td></tr>
<tr><td class="l">3 · cond</td><td class="l"><c>(cond [true e] …)</c> or <c>(cond [else e])</c></td><td class="l"><c>e</c></td></tr>
</tbody></table></div>
<ul><li>Lists of values are values: <c>(cons 1 (list 2))</c> doesn't take a step, and switching between list and cons notation isn't a step.</li><li>Errors: say <b>error</b> at the step where it happens and what it is (e.g. "= expects a number, given false").</li><li>Format like the lectures: square brackets for cond clauses and <c>true</c>/<c>false</c>, not <c>#true</c>. Don't copy the definitions into the trace.</li></ul>
<tryit>(define (f x) (cond [(> x 0) (* x 2)] [else (- x)]))|||(f (- 3 5))</tryit>`],
['templates','Templates and the Rules for Recursion',R`<h2>Templates</h2>
<pre class="rk">;; Nat
(define (nat-fn n)
  (cond [(zero? n) ...]
        [else (... n ... (nat-fn (sub1 n)))]))

;; list
(define (list-fn lst)
  (cond [(empty? lst) ...]
        [else (... (first lst) ... (list-fn (rest lst)))]))

;; neighbours (each item and the next)
(define (pairs-fn lst)
  (cond [(or (empty? lst) (empty? (rest lst))) ...]
        [else (... (first lst) (second lst) ... (pairs-fn (rest lst)))]))

;; two lists: check every base case
(define (two-fn a b)
  (cond [(empty? a) ...]
        [(empty? b) ...]
        [else (... (two-fn (rest a) (rest b)) ...)]))

;; string: wrapper + helper on characters
(define (str-fn s) (helper (string->list s)))</pre>
<div class="def"><span class="lab">Rules for Recursion (final, what the midterm expects)</span>1. Each recursive call changes at least one argument closer to termination. Arguments not involved in the recursion don't change.<br>2. Nat: <c>(sub1 n)</c>, test <c>(zero? n)</c>.<br>3. List: <c>(rest lst)</c>, test <c>(empty? lst)</c>.<br>Not allowed unless asked: accumulators (an argument that changes some other way, including passing <c>(add x lst)</c> or <c>(append …)</c> as an argument).</div>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">Task</th><th class="l">Base case answer</th></tr></thead><tbody><tr><td class="l">sum / count / length</td><td class="l">0</td></tr><tr><td class="l">product</td><td class="l">1</td></tr><tr><td class="l">"all items …?"</td><td class="l">true</td></tr><tr><td class="l">"some item …?" / contains</td><td class="l">false</td></tr><tr><td class="l">filter / map / build a list</td><td class="l">empty</td></tr><tr><td class="l">last item, largest item (non-empty list)</td><td class="l">(first lst) when (empty? (rest lst))</td></tr></tbody></table></div>`],
['contracts','Contracts, data definitions, tests',R`<h2>Contracts, data definitions and tests</h2>
<pre class="rk">;; Produce the titles of the songs longer than limit seconds.
;; long-titles: (listof Song) Nat -> (listof Str)
;; Requires: limit > 0</pre>
<ul><li>Exact function name, colon, consumed types in parameter order, <b>spaces not commas</b>, <c>-&gt;</c>, produced type.</li><li>Types: <c>Any Bool Char Int Nat Num Rat Str Sym</c>, <c>(listof X)</c>, <c>(list X Y Z)</c> for fixed length, <c>(anyof …)</c> for "one of", your own capitalized names (Point, Card, Song).</li><li>Most precise type: Nat not Num if only naturals make sense; <c>(anyof (listof Int) false)</c> not Bool if it only ever produces false.</li><li>Requires: anything a type can't say (n &gt; 0, list is non-empty, list is sorted, n ≤ (length lst), keys are unique).</li></ul>
<pre class="rk">;; A Suit is (anyof 'spade 'heart 'diamond 'club)
;; A Card is a (list Suit Rank)
;; An Item is a (list Sym Num Nat)
;; Requires: price >= 0, quantity > 0
;; A (listof X) is one of:
;; * empty
;; * (cons X (listof X))</pre>
<ul><li>Fixed-length composite data: data definition + constructor + accessors, and use the constructor in tests.</li><li><c>(listof Sym Num Nat)</c> is not valid notation; <c>(listof mk-item)</c> isn't a type.</li></ul>
<h3>Tests</h3><ul><li>check-expect for exact values, check-within for inexact ones.</li><li>The base case (empty list, 0), every cond branch true and false, both sides of each boundary, each list longer in two-list functions.</li><li>On the exam: different from the question's examples.</li></ul>`],
['allowed','Allowed constructs',R`<h2>Allowed on the midterm</h2>
<p>From the instruction sheet (everything to the end of L12):</p>
<p><code>( ) [ ] + - * / = &lt; &gt; &lt;= &gt;= ; abs acos add1 and append asin atan boolean? char? char=? char&lt;? check-expect check-within cond cons cons? cos define e else empty empty? even? exp expt false first inexact? length list list? log max min not number? odd? or pi quotient remainder rest reverse second sin sqr sqrt string? string=? string&lt;? string-&gt;list list-&gt;string sub1 symbol? symbol=? tan third true zero?</code></p>
<p>Types: <code>listof Any anyof Bool Char Int Nat Num Rat Str Sym</code>. The other comparison forms (char&lt;=? char&gt;? char&gt;=? string&lt;=? string&gt;? string&gt;=?) are allowed with them (L12). A question may add functions (the sample allowed <c>integer?</c> and <c>rational?</c>) or take some away.</p>
<div class="trap"><span class="lab">Not allowed</span><c>if</c>, <c>local</c>, <c>lambda</c>, <c>let</c>, <c>member?</c>, <c>equal?</c>, structures, <c>map</c>/<c>filter</c>/<c>foldr</c>, <c>list-ref</c>, <c>fourth</c>, <c>string-length</c>, <c>substring</c>, <c>string-append</c>, <c>modulo</c>, <c>floor</c>, <c>integer?</c> (unless the question allows it), <c>car</c>/<c>cdr</c>.</div>
<p class="small">Efficiency: no exponential code unless stated; length/append/reverse count as linear. You won't lose marks for a quadratic solution unless the question asks for better.</p>`],
['errors','Errors to recognize',R`<h2>Errors you should recognize on sight</h2>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">Expression</th><th class="l">Why it's an error</th></tr></thead><tbody>
<tr><td class="l"><c>(first empty)</c>, <c>(rest empty)</c></td><td class="l">no first item</td></tr>
<tr><td class="l"><c>(cons 1 2)</c></td><td class="l">second argument must be a list</td></tr>
<tr><td class="l"><c>(cons 1 2 empty)</c></td><td class="l">cons takes exactly 2 arguments</td></tr>
<tr><td class="l"><c>(second (list 1))</c></td><td class="l">needs at least 2 items</td></tr>
<tr><td class="l"><c>(symbol=? 'a 1)</c>, <c>(= 'a 'a)</c></td><td class="l">wrong types for the comparison</td></tr>
<tr><td class="l"><c>(+ 5)</c>, <c>(and true)</c></td><td class="l">need at least 2 arguments</td></tr>
<tr><td class="l"><c>(not 0)</c>, <c>(and true 5)</c></td><td class="l">Booleans only</td></tr>
<tr><td class="l"><c>(cond [false 1])</c></td><td class="l">all question results were false</td></tr>
<tr><td class="l"><c>(/ 1 0)</c></td><td class="l">division by zero</td></tr>
<tr><td class="l"><c>(remainder 7/2 2)</c></td><td class="l">integers only</td></tr>
<tr><td class="l"><c>(f 1)</c> when f takes 2</td><td class="l">wrong number of arguments</td></tr>
<tr><td class="l"><c>((+ 1 2))</c>, <c>(5)</c></td><td class="l">a number isn't a function</td></tr>
<tr><td class="l"><c>(first "abc")</c></td><td class="l">strings aren't lists: convert first</td></tr>
<tr><td class="l"><c>(define x 1)</c> twice</td><td class="l">names can't be redefined</td></tr>
</tbody></table></div>
<p>Not errors (because of short circuit): <c>(and false (/ 1 0))</c>, <c>(or true (first empty))</c>, <c>(cond [true 1] [(/ 1 0) 2])</c>.</p>`],
['marks','Where marks were lost this term',R`<h2>Where marks were lost this term</h2>
<p class="lede">From the Fall 2026 post-mortems for the diagnostic quiz and A02 to A05. These are the mistakes markers are already looking for.</p>
<ul>
<li><b>Stepping:</b> applying a function before simplifying its arguments; dropping a cond clause without first showing its question become false; replacing parameters one at a time; leaving the definitions in the trace; arithmetic like (- 56 21 10).</li>
<li><b>Lists:</b> writing a list value as <c>'a true -1</c> or <c>('a true -1)</c>; thinking <c>(first lst)</c> produces a list; thinking rest can produce a symbol.</li>
<li><b>Recursion:</b> <c>(= n 0)</c> / <c>(- n 1)</c> instead of zero?/sub1; base case 0 for a product; <c>(zero? lon)</c> or a bare <c>empty?</c> for a list; <c>(first (lon))</c>; recurring on <c>(first lon)</c>; changing two arguments before L09; accumulators where they weren't allowed (including a helper call in the recursive argument); missing second base case <c>(empty? (rest lst))</c>.</li>
<li><b>Types:</b> comparing symbols with <c>=</c>; symbol=? without checking symbol? first; comparing two Points with &lt; instead of their distances; <c>equal?</c>.</li>
<li><b>Contracts:</b> commas; lowercase types (num, bool, Boolean, Symbol); parameter names instead of types; missing Requires (factor &gt; 0, quantity &gt; 0, n &lt; length); Num where Nat or Int was right; (listof Int) for a fixed-length list; Bool when only false is produced; (listof (listof Any)) for a pair.</li>
<li><b>Data definitions:</b> uncapitalized names, missing Requires, not writing or using the constructor, (listof Sym Num Nat), (listof mk-item).</li>
<li><b>Tests:</b> no empty-case test; tests using raw lists when a constructor exists; too few tests; only checking two functions agree with each other instead of against the true answer.</li>
<li><b>Syntax:</b> <c>-b</c> for <c>(- b)</c>, <c>2a</c> for <c>(* 2 a)</c>, calling a helper without its arguments, a two-item cons list missing its final <c>empty</c>.</li>
<li><b>Reading:</b> parameters in the wrong order; producing one item when two were asked; writing a different function than the one asked.</li></ul>`],
['old','Old exams and other resources',R`<h2>Old exams and other resources</h2>
<ul><li><b>The F26 sample midterm</b> (course site → Assessment → Solutions) is the closest thing to the real paper. Write it timed on paper; staff will review your answers in office hours (solutions aren't posted). The real paper skips its Question 1 material and adds L11 and L12.</li>
<li><b>Exams from 2024 and earlier</b> are a poor guide: the course was restructured in 2025. They use structures, different recursion vocabulary, and topics that moved later in the course. If you use one, skip anything with define-struct, local, lambda, map/filter/foldr, trees or "abstract list functions".</li>
<li><b>Review sessions:</b> Thursday Nov 5, 5 to 7 pm (OPT 347) and Saturday Nov 7, 3 to 5 pm (EXP 1689); same content.</li>
<li><b>The online stepping problems</b> (course site, from A01 to A04) are excellent practice for the stepping question. Redo the practice ones without the hint button.</li>
<li><b>Post-mortems</b> for the quiz and A02 to A05 are on the Assessment page; this deck's "Where marks were lost" sums them up.</li>
<li><b>Tutorials</b> this week aren't midterm review, but the staff recommend them anyway.</li></ul>`],
['day','Exam day',R`<h2>Exam day</h2>
<ol><li><b>Start with Q1</b> (34 marks of multiple choice). About 2 minutes each, roughly 35 to 40 minutes total. Mark the bubble sheet as you go.</li>
<li>Read each written question twice: parameter order, what it produces, what happens when lists have different lengths, which design recipe parts it asks for, and whether it forbids anything (cond, length, recursion).</li>
<li>For code: write the contract and the template first, then the base cases, then the recursive case. Then trace your own code on the question's example.</li>
<li>For stepping: one step per line, leftmost innermost, arguments first. Count your parentheses.</li>
<li>Tests must differ from the examples given. Cover the empty case and each branch.</li>
<li>Stuck on a question? Write the contract, template and base case (they earn marks), then move on and come back.</li>
<li>Don't ask proctors to interpret a question; write your assumption and carry on. Use the blank pages and say so in the answer box.</li></ol>`]];
