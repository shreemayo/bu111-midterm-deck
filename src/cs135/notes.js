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
<p class="lede"><b>Fall 2026: Monday Nov 9, 7:00 to 8:50 pm.</b> Room: check Odyssey. L01 to L12 (dictionaries lighter). No aids. In a later term, check the dates and coverage on the course website.</p>
<ul><li>6 questions, 77 marks: Q1 is 17 multiple choice × 2 = 34; then 6, 10, 8, 10, 9.</li><li>Beginning Student with List Abbreviations. list or cons both fine.</li><li>Each question names the design recipe parts it wants. Helpers: no recipe needed. Tests: check-expect / check-within, different from the question's examples. Contracts and data definitions: include Requires.</li><li>Recursion: L09 rules. Accumulators only if the question asks.</li><li>Not on the paper: the sample's Q1 material (Big-O true/false, writing a check-within, growth-rate classification question).</li></ul>
<p>From the course's Thrival Guide: midterm questions resemble assignment questions but are shorter, because you have no computer and no time for trial and error, and you won't be asked to write out memorized definitions (you do need the syntax and the course's terms). If you miss the midterm with a declared short-term absence (including religious observance), its weight moves to the final.</p>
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
['patterns','Pattern library',R`<h2>Pattern library: question wording → shape</h2>
<p class="lede">Most written questions are a few shapes in new clothes. Match the wording to a shape, write the shape, then fill in the problem-specific parts. Practise this in Practice → Spot the pattern.</p>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">If the question says…</th><th class="l">Shape</th><th class="l">Base case</th></tr></thead><tbody>
<tr><td class="l">"how many", "count the"</td><td class="l">fold: add1 on a match, plain recursion otherwise</td><td class="l">0</td></tr>
<tr><td class="l">"sum", "total", "product"</td><td class="l">fold with + or *</td><td class="l">0 or 1</td></tr>
<tr><td class="l">"all", "every", "only"</td><td class="l">predicate: stop with false on a failure</td><td class="l">true</td></tr>
<tr><td class="l">"any", "some", "contains", "is there"</td><td class="l">predicate: stop with true on a match</td><td class="l">false</td></tr>
<tr><td class="l">"largest", "smallest", "last"</td><td class="l">non-empty list; call the recursion once, use max/min</td><td class="l">(first lst) when (empty? (rest lst)), plus Requires</td></tr>
<tr><td class="l">"remove", "keep only", "filter out"</td><td class="l">filter: cons the kept item, skip the others</td><td class="l">empty</td></tr>
<tr><td class="l">"remove the first …", "delete the key"</td><td class="l">on the match produce (rest lst) and stop</td><td class="l">empty</td></tr>
<tr><td class="l">"change / convert / add … to each"</td><td class="l">map: cons a changed item every time</td><td class="l">empty</td></tr>
<tr><td class="l">"remove duplicates"</td><td class="l">filter with your own membership helper on the rest</td><td class="l">empty</td></tr>
<tr><td class="l">"list of n …", "count down from n"</td><td class="l">Nat template: (cons … (f (sub1 n)))</td><td class="l">empty (or (list 0))</td></tr>
<tr><td class="l">"count up", "from a to b"</td><td class="l">accumulator counting up, or (- limit n) arithmetic</td><td class="l">empty</td></tr>
<tr><td class="l">"sorted?", "each … than the next", "repeats in a row"</td><td class="l">neighbours: (first lst) vs (second lst), recur on (rest lst)</td><td class="l">two: empty and one item</td></tr>
<tr><td class="l">"insert in order", "sort"</td><td class="l">insert: empty → (list n); belongs here → (cons n lst); else keep first. Sort = insert first into sorted rest</td><td class="l">(list n) / empty</td></tr>
<tr><td class="l">"item at position k", "first k", "drop k"</td><td class="l">Nat and list together: sub1 and rest</td><td class="l">check empty? before using first</td></tr>
<tr><td class="l">"matching positions", "pairwise", "zip"</td><td class="l">lockstep: rest on both</td><td class="l">decide what different lengths mean</td></tr>
<tr><td class="l">two sorted lists: "merge", "in both", "remove these"</td><td class="l">merge style: compare firsts, move past the smaller (both on a tie)</td><td class="l">one per list</td></tr>
<tr><td class="l">"add to the end", "join"</td><td class="l">(append lst (list x)); by hand: recur on the first list only</td><td class="l">the second list</td></tr>
<tr><td class="l">"using accumulative recursion…", "running total", "position of"</td><td class="l">helper with an accumulator + wrapper that starts it</td><td class="l">the accumulator (or empty)</td></tr>
<tr><td class="l">"every other item"</td><td class="l">accumulator flag (if allowed); never (rest (rest lst))</td><td class="l">empty</td></tr>
<tr><td class="l">"perimeter", "back to the first"</td><td class="l">pass the first item along unchanged</td><td class="l">uses the saved first item</td></tr>
<tr><td class="l">a string</td><td class="l">wrapper: string->list, helper on characters, list->string</td><td class="l">helper's own</td></tr>
<tr><td class="l">"for each row", a table</td><td class="l">row helper + outer list template</td><td class="l">per level</td></tr>
<tr><td class="l">"look up / update the key"</td><td class="l">search on (first (first al)); value is (second (first al))</td><td class="l">empty / false</td></tr>
<tr><td class="l">"all subsets / combinations"</td><td class="l">solve the rest, then expand with the first item</td><td class="l">(list empty) or empty</td></tr>
</tbody></table></div>`],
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
['style','The style guide',R`<h2>The style guide, on one page</h2>
<p class="lede">The course's style guide is on the course website under Assignments. It covers L01 to L04 and is what markers have in mind when they read your code, on assignments and on exams. In short:</p>
<div class="tmpl"><span class="lab">Layout of one function</span><pre class="rk">;; (mph->kph speed) produces speed converted from miles/hour to km/hour
;; mph->kph: Num -> Num
;; Requires: speed >= 0
(define (mph->kph speed)
  (* speed 1.609344))

(check-expect (mph->kph 0) 0)
(check-within (mph->kph 1) 1.609 0.001)</pre></div>
<ul>
<li><b>Purpose first</b>, in plain English: what the function produces from what it consumes. Then the <b>contract</b> on the line right above the define, then any <b>Requires</b> line.</li>
<li><b>Contract format:</b> <c>;; name: Type Type -> Type</c>. Exact function name, a colon, types separated by spaces (no commas), capitalized type names.</li>
<li><b>Names:</b> lowercase and hyphens (<c>top-tax-bracket</c>); meaningful, but not long-winded. With no particular meaning, use <c>n</c> (Nat), <c>i</c> (Int), <c>x</c> (Num), <c>lst</c>, <c>lon</c>. Use any name the question gives you exactly. Conversions get an arrow: <c>f->c</c>.</li>
<li><b>Constants:</b> name magic numbers (<c>(define hst 0.13)</c>), group related constants together, and keep the value out of the name. 0 and 1 rarely need names. A number used once in a conversion function can stay as it is. Named test values help when examples get long.</li>
<li><b>cond:</b> each question on its own line; short answers on the same line, long ones underneath. Don't write <c>[else (cond ...)]</c>; merge the inner questions into the outer cond.</li>
<li><b>Lines:</b> under 102 characters. Indent to show nesting (DrRacket's Reindent does it). Closing brackets go at the end of the last line.</li>
<li><b>Composite data</b> (from L05): a fixed-length list needs a full data definition with a constructor and accessors.</li>
<li><b>Files</b> (assignments only): a header with your name, ID, term, assignment and problem, and problems in order with a visible separator.</li>
</ul>
<p class="small">The Write the function problems check the contract format, the purpose, the order of the two, the tests, and the layout points above, and say what a marker would notice.</p>`],
['textbook','The textbook (HtDP)',R`<h2>The textbook: How to Design Programs</h2>
<p class="lede">The School of Computer Science's description of CS 135 lists <b>How to Design Programs</b> (HtDP) by Felleisen, Findler, Flatt and Krishnamurthi as the textbook (the 2003 first edition). The second edition covers the same ideas and is free at htdp.org; the chapter numbers below are from it. The current course website doesn't assign readings: the course notes are the main source, and they were rewritten in 2025. HtDP is still where the design recipe comes from, and it's good for extra explanation and exercises if you read it with the differences below in mind.</p>
<h2>Where each lecture is in HtDP (second edition)</h2>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">Lecture</th><th class="l">HtDP</th></tr></thead><tbody>
<tr><td class="l">L01 to L02 values, functions, stepping</td><td class="l">Prologue; chapters 1 and 2; Intermezzo 1 (the meaning of BSL, which is the stepping rules)</td></tr>
<tr><td class="l">L03 cond, symbols, tests, contracts</td><td class="l">Chapter 3 (designing functions, testing) and chapter 4 (intervals, enumerations, itemizations)</td></tr>
<tr><td class="l">L04 recursion on Nat</td><td class="l">Section 9.3 (natural numbers)</td></tr>
<tr><td class="l">L05 to L07 lists, recursion on lists, producing lists</td><td class="l">Chapters 8 to 11 (lists, self-referential data definitions, more on lists, design by composition, including insertion sort)</td></tr>
<tr><td class="l">L08 efficiency</td><td class="l">Intermezzo 5 (the cost of computation)</td></tr>
<tr><td class="l">L09 recursion on two arguments</td><td class="l">Chapter 23 (simultaneous processing: one list along for the ride, lockstep, or every combination of cases)</td></tr>
<tr><td class="l">L10 accumulators</td><td class="l">Chapters 31 and 32 (designing with accumulators)</td></tr>
<tr><td class="l">L11 to L12 lists of lists, strings</td><td class="l">Parts of chapters 10 and 23; HtDP's string functions differ, see below</td></tr>
</tbody></table></div>
<h2>HtDP habits that lose marks in CS 135</h2>
<div class="tablewrap"><table class="cx"><thead><tr><th class="l">HtDP writes</th><th class="l">CS 135 expects</th></tr></thead><tbody>
<tr><td class="l"><c>#true</c>, <c>#false</c>, <c>'()</c></td><td class="l"><c>true</c>, <c>false</c>, <c>empty</c></td></tr>
<tr><td class="l">Signature first, <c>; Number -> Boolean</c>, then the purpose</td><td class="l">Purpose first, then <c>;; name: Num -> Bool</c></td></tr>
<tr><td class="l">Number, String, Boolean, <c>[List-of Number]</c></td><td class="l">Num, Str, Bool, <c>(listof Num)</c>, plus Nat, Int, Rat, Sym, Char, Any, <c>(anyof ...)</c></td></tr>
<tr><td class="l"><c>define-struct</c>, <c>make-posn</c>, selectors</td><td class="l">Fixed-length lists with your own constructor and accessors</td></tr>
<tr><td class="l"><c>if</c></td><td class="l">Not allowed: use <c>cond</c></td></tr>
<tr><td class="l"><c>and</c> and <c>or</c> explained as shorthand for cond, so <c>(and #true e)</c> becomes <c>e</c></td><td class="l">Rule 1: values stay put until one decides the answer, e.g. <c>(and true (> 4 7) true)</c> ⇒ <c>(and true false true)</c> ⇒ <c>false</c></td></tr>
<tr><td class="l"><c>check-error</c>, <c>check-member-of</c>, <c>check-range</c></td><td class="l"><c>check-expect</c> and <c>check-within</c> only</td></tr>
<tr><td class="l"><c>string-append</c>, <c>string-length</c>, <c>explode</c></td><td class="l"><c>string->list</c>, <c>list->string</c>, <c>string=?</c>, <c>string&lt;?</c> (from L12)</td></tr>
<tr><td class="l"><c>member?</c>, <c>equal?</c>, <c>list-ref</c></td><td class="l">Not allowed: write your own</td></tr>
<tr><td class="l"><c>local</c>, <c>lambda</c>, <c>map</c>, <c>filter</c>, <c>foldr</c></td><td class="l">Not until after the midterm</td></tr>
<tr><td class="l">A six-step recipe (data definitions, signature and header, examples, template, code, tests)</td><td class="l">The same ideas, written as purpose, contract, examples, the body from a template, and tests</td></tr>
</tbody></table></div>
<p class="small">The HtDP exercises that fit the midterm best: the stepping exercises in Intermezzo 1, the list exercises in chapters 9 to 11, and the two-input exercises in section 23.6 (union and intersection of sets, merge, take and drop). Practice has several problems in the same spirit: <c>all-true?</c>, <c>to-fahrenheit</c>, <c>pay-list</c>, <c>join-lists</c>, <c>take-n</c> and <c>running-total</c>.</p>`],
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
['marks','Where marks were lost',R`<h2>Where marks were lost in Fall 2026</h2>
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
<li><b>Reading:</b> parameters in the wrong order; producing one item when two were asked; writing a different function than the one asked.</li>
<li><b>Also worth knowing (checked in Racket):</b> <c>check-expect</c> on an inexact answer is reported as an error, not just a failed test; <c>(cond [A true] [else false])</c> is just <c>A</c>; recurring on <c>(rest (rest lst))</c> breaks the rules; <c>(list empty)</c> has length 1; <c>"10"</c> comes before <c>"9"</c> as strings; a base case of 0 in <c>largest</c> is wrong for negative numbers; <c>count-down</c> including 0 versus stopping at 1 is a classic off-by-one.</li></ul>`],
['old','Old exams and other resources',R`<h2>Old exams and other resources</h2>
<ul><li><b>The official sample midterm</b> (course site → Assessment → Solutions) is the closest thing to the real paper. Write it timed on paper; staff will review your answers in office hours (solutions aren't posted). The real paper skips its Question 1 material and adds L11 and L12.</li>
<li><b>Exams from 2024 and earlier</b> are a poor guide: the course was restructured in 2025. They use structures, different recursion vocabulary, and topics that moved later in the course. If you use one, skip anything with define-struct, local, lambda, map/filter/foldr, trees or "abstract list functions".</li>
<li><b>Review sessions:</b> in Fall 2026 the ISAs ran two before the midterm, both with the same content. Look for the announcement on Piazza.</li>
<li><b>The online stepping problems</b> (student.cs.uwaterloo.ca/~cs135/stepping/) are the best practice for the stepping question. They check each step as you type it. This site's stepper was run through every practice problem there and gave the same steps the course's site accepts, including the version that carries the definitions along in every step.</li>
<li><b>The style guide</b> (course site, under Assignments) is summed up in <a href="#" data-go="notes:style">The style guide</a>.</li>
<li><b>The textbook</b>, How to Design Programs, is free at htdp.org. See <a href="#" data-go="notes:textbook">The textbook (HtDP)</a> for which chapters match which lectures, and the habits from it that lose marks.</li>
<li><b>Problem-solving FAQ</b> (course site, under Help): who to ask about what, and how to request a remark if you think part of your midterm was marked wrong.</li>
<li><b>Other student guides:</b> zirui.ca/cs135study is another student-made Fall 2026 guide (a checklist of every "you should know" point and a practice lab). This deck took its best ideas (pattern library, test-coverage questions, checklists) and wrote its own versions.</li>
<li><b>The MathSoc exam bank</b> and sites like CliffsNotes or Studocu mostly hold pre-2025 CS135 exams (structures, local, lambda) and uploads of course material the course asks you not to share. That content doesn't match the course since the 2025 restructure, so this deck doesn't use it.</li>
<li><b>Post-mortems</b> for the quiz and A02 to A05 are on the Assessment page; this deck's "Where marks were lost" sums them up.</li>
<li><b>Tutorials</b> are optional and don't add new material. The staff recommend them if your assignment average is 80% or lower.</li></ul>`],
['day','Exam day',R`<h2>Exam day</h2>
<ol><li><b>Start with Q1</b> (34 marks of multiple choice). About 2 minutes each, roughly 35 to 40 minutes total. Mark the bubble sheet as you go.</li>
<li>Read each written question twice: parameter order, what it produces, what happens when lists have different lengths, which design recipe parts it asks for, and whether it forbids anything (cond, length, recursion).</li>
<li>For code: write the contract and the template first, then the base cases, then the recursive case. Then trace your own code on the question's example.</li>
<li>For stepping: one step per line, leftmost innermost, arguments first. Count your parentheses.</li>
<li>Tests must differ from the examples given. Cover the empty case and each branch.</li>
<li>Stuck on a question? Write the contract, template and base case (they earn marks), then move on and come back.</li>
<li>Don't ask proctors to interpret a question; write your assumption and carry on. Use the blank pages and say so in the answer box.</li></ol>`]];
