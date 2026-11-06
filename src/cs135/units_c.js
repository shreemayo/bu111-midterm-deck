/* ---------- UNIT 9: recursion on multiple arguments ---------- */
UNITS.push({id:'u9',n:9,lec:'09',short:'Two-argument recursion',title:'Recursion on more than one argument',time:'50 min',p:'must',
k:['final Rules for Recursion','check every base case','Nat and list together (index)','recur on one list (append)','lockstep (dot product)','merge-style (three cases)','different lengths'],
lesson:R`
<p class="lede">Three of the sample midterm's written questions (Problems 5, 6 and 7) were recursion on two lists. This lecture gives the final Rules for Recursion, the ones the midterm expects, and the three patterns for working with two arguments.</p>
<div class="def"><span class="lab">Rules for Recursion (final version, L09)</span>1. Change <b>at least one</b> argument closer to termination in each recursive call. Arguments not involved in the recursion don't change.<br>2. On a natural number: <c>(sub1 n)</c>, test <c>(zero? n)</c>.<br>3. On a list: <c>(rest lst)</c>, test <c>(empty? lst)</c>.</div>
<p>If more than one argument can change, <b>check every base case</b> explicitly: the function has to stop when either one runs out.</p>
<h2>Pattern 1: only one list is processed</h2>
<pre class="rk">;; appnd: (listof Any) (listof Any) -> (listof Any)
(define (appnd lst0 lst1)
  (cond [(empty? lst0) lst1]
        [else (cons (first lst0) (appnd (rest lst0) lst1))]))</pre>
<p>Only <c>lst0</c> is taken apart; <c>lst1</c> rides along unchanged. The time depends on the length of the first list only. After L09 you can use the built-in <c>append</c> (but count it as linear).</p>
<h2>Pattern 2: lockstep</h2>
<pre class="rk">;; dot-product: (listof Num) (listof Num) -> Num
(define (dot-product v1 v2)
  (cond [(empty? v1) 0]
        [(empty? v2) 0]
        [else (+ (* (first v1) (first v2))
                 (dot-product (rest v1) (rest v2)))]))</pre>
<p>Both lists shrink together. A natural number and a list can also move in lockstep:</p>
<pre class="rk">;; index: Nat (listof Any) -> Any
;; Produce item n (counting from 0), or empty if there is no such item.
(define (index n lst)
  (cond [(empty? lst) empty]
        [(zero? n) (first lst)]
        [else (index (sub1 n) (rest lst))]))</pre>
<p>The order of the base cases matters here: if the list is empty, there's nothing at any position, so test that first.</p>
<h2>Pattern 3: merge style (one or both may move)</h2>
<pre class="rk">;; merge: (listof Num) (listof Num) -> (listof Num)
;; Requires: both lists are sorted in ascending order
(define (merge lst1 lst2)
  (cond [(empty? lst1) lst2]
        [(empty? lst2) lst1]
        [(&lt; (first lst1) (first lst2))
         (cons (first lst1) (merge (rest lst1) lst2))]
        [(&gt; (first lst1) (first lst2))
         (cons (first lst2) (merge lst1 (rest lst2)))]
        [else (cons (first lst1)
                    (cons (first lst2) (merge (rest lst1) (rest lst2))))]))</pre>
<p>Each call moves past whichever item is smaller; when they're equal both move. Every call makes progress, so it terminates. This is the shape for "delete these sorted values from that sorted list", "intersection of two sorted lists", and the sample midterm's sorted-list questions.</p>
<tryit>(define (merge lst1 lst2)
  (cond [(empty? lst1) lst2]
        [(empty? lst2) lst1]
        [(< (first lst1) (first lst2))
         (cons (first lst1) (merge (rest lst1) lst2))]
        [(> (first lst1) (first lst2))
         (cons (first lst2) (merge lst1 (rest lst2)))]
        [else (cons (first lst1)
                    (cons (first lst2) (merge (rest lst1) (rest lst2))))]))|||(merge (list 1 4) (list 2 4))</tryit>
<h2>Lists of different lengths</h2>
<p>Read the question for what happens when one list runs out. Typical answers: stop (dot product), keep what's left of the other list (merge, append), or treat the missing items as a default (the sample's "apply the operation to 0" rule). Write one base case per situation.</p>
<div class="tmpl"><span class="lab">Two-list checklist</span><ol><li>Which arguments shrink? (one, both together, or whichever is smaller)</li><li>What if the first runs out? The second? Both?</li><li>For each non-base case: what goes into the answer, and which arguments move?</li><li>Test: both empty, each empty alone, equal lengths, each one longer.</li></ol></div>
<div class="trap"><span class="lab">From A04 and A05 post-mortems</span><ul>
<li>Before L09 only one argument may change; from L09 on, several may, but <b>only by <c>rest</c> or <c>sub1</c></b>. Passing <c>(add x lst)</c> or <c>(append …)</c> as an argument in the recursive call counts as accumulative recursion, which the midterm doesn't allow unless asked.</li>
<li>A function that produces a pair of lists has the contract <c>(list (listof Any) (listof Any))</c>, not <c>(listof (listof Any))</c>.</li>
<li>Add a Requires such as <c>;; Requires: n &lt;= (length lst)</c> when the function needs it.</li>
</ul></div>`,
worked:[
{t:'Lexicographic comparison of two lists',q:R`<p>Write <c>list&lt;?</c>: lst1 is "less than" lst2 if it has fewer items; if they're the same length, compare item by item and the first difference decides; otherwise false. (The sample midterm had a 6-mark question like this.)</p>`,steps:[
{s:R`<p>Two separate jobs: compare lengths, and compare items when the lengths are equal. Split them: <c>length</c> in the main function (once, not inside the recursion), a helper for same-length lists.</p>`},
{s:R`<pre class="rk">;; same-length-less?: (listof Num) (listof Num) -> Bool
;; Requires: the lists have the same length
(define (same-length-less? a b)
  (cond [(empty? a) false]
        [(&lt; (first a) (first b)) true]
        [(&gt; (first a) (first b)) false]
        [else (same-length-less? (rest a) (rest b))]))</pre>`,w:'Lockstep. Equal lists are not less, so the empty case is false.'},
{s:R`<pre class="rk">;; list<?: (listof Num) (listof Num) -> Bool
(define (list<? lst1 lst2)
  (cond [(&lt; (length lst1) (length lst2)) true]
        [(&gt; (length lst1) (length lst2)) false]
        [else (same-length-less? lst1 lst2)]))</pre>`,ask:{q:'Why not call length inside the recursive helper?',o:['It would make the function quadratic','It isn\'t allowed','It gives the wrong answer'],a:0,why:'length is linear. Calling it once per recursive step makes the whole thing quadratic. Here it runs a fixed number of times.'}},
{s:R`<pre class="rk">(check-expect (list<? (list 5) (list 1 1)) true)
(check-expect (list<? (list 1 2 3) (list 1 2)) false)
(check-expect (list<? (list 1 2) (list 1 3)) true)
(check-expect (list<? (list 1 3) (list 1 2)) false)
(check-expect (list<? (list 4 4) (list 4 4)) false)</pre>`}]},
{t:'Remove sorted values from a sorted list',q:R`<p>Write <c>delete-all</c>: it consumes two ascending lists, <c>keep</c> and <c>drop</c>, and produces <c>keep</c> without any number that appears in <c>drop</c> (all copies).</p>`,steps:[
{s:R`<pre class="rk">;; delete-all: (listof Num) (listof Num) -> (listof Num)
;; Requires: both lists are in ascending order
(define (delete-all keep drop)
  (cond [(empty? keep) empty]
        [(empty? drop) keep]
        [(&lt; (first keep) (first drop))
         (cons (first keep) (delete-all (rest keep) drop))]
        [(= (first keep) (first drop))
         (delete-all (rest keep) drop)]
        [else (delete-all keep (rest drop))]))</pre>`,w:'Merge style. When the items are equal, drop the item from keep but don\'t move past it in drop yet: keep may contain more copies.'},
{s:R`<pre class="rk">(check-expect (delete-all (list 1 2 2 3) (list 2)) (list 1 3))
(check-expect (delete-all empty (list 1)) empty)
(check-expect (delete-all (list 1 5) empty) (list 1 5))
(check-expect (delete-all (list 1 2 3) (list 0 3 9)) (list 1 2))</pre>`}]}],
checks:[
{q:R`In <c>(define (f lst1 lst2) …)</c> both lists can shrink. Which recursive call breaks the final rules?`,o:[R`<c>(f (rest lst1) lst2)</c>`,R`<c>(f (rest lst1) (rest lst2))</c>`,R`<c>(f (rest lst1) (cons 0 lst2))</c>`,R`<c>(f lst1 (rest lst2))</c>`],a:2,why:'An argument may only stay the same or move closer to its base case with rest. (cons 0 lst2) makes it bigger.'},
{q:R`With <c>index</c> from the lesson, what is <c>(index 2 (list 'a 'b 'c 'd))</c>?`,o:[R`<c>'b</c>`,R`<c>'c</c>`,R`<c>(list 'c 'd)</c>`,R`<c>empty</c>`],a:1,why:'Counting from 0: \'a is 0, \'b is 1, \'c is 2.'},
{q:R`Which pair of base cases is right for a lockstep function that stops when either list runs out?`,o:[R`<c>[(empty? lst1) …]</c> only`,R`<c>[(and (empty? lst1) (empty? lst2)) …]</c> only`,R`<c>[(empty? lst1) …]</c> and <c>[(empty? lst2) …]</c>`,R`<c>[(= (length lst1) 0) …]</c>`],a:2,why:'If more than one argument changes, check every base case. With only one check, (first lst2) can fail when lst2 is shorter.'},
{q:R`<c>appnd</c> recurs only on its first list. Its running time depends on`,o:['the length of the first list','the length of the second list','both lengths multiplied','neither: it is constant'],a:0,why:'The second list is never taken apart.'}]});

/* ---------- UNIT 10: accumulative recursion ---------- */
UNITS.push({id:'u10',n:10,lec:'10',short:'Accumulators',title:'Accumulative recursion and lists inside lists',time:'35 min',p:'well',
k:['accumulator = partial result','wrapper sets the start value','base case produces the accumulator','reverse in linear time','counting up','only when the question asks','lists as list items'],
lesson:R`
<p class="lede">An <b>accumulator</b> is an extra parameter that carries a partial answer down through the recursion. The midterm instructions say recursion follows the L09 rules <b>unless a question asks for another form, such as accumulative recursion</b>, so you need to be able to write one when asked, and not use one otherwise.</p>
<h2>Reversing a list</h2>
<p>Reversing with <c>attach</c>-to-the-end (L08) is quadratic. With an accumulator, move items one at a time from the list to the front of a second list:</p>
<pre class="rk">;; rev/acc: (listof Any) (listof Any) -> (listof Any)
(define (rev/acc lst acc)
  (cond [(empty? lst) acc]
        [else (rev/acc (rest lst) (cons (first lst) acc))]))

;; rev: (listof Any) -> (listof Any)
(define (rev lst) (rev/acc lst empty))</pre>
<tryit>(define (rev/acc lst acc)
  (cond [(empty? lst) acc]
        [else (rev/acc (rest lst) (cons (first lst) acc))]))
(define (rev lst) (rev/acc lst empty))|||(rev (list 1 2 3))</tryit>
<ul>
<li>The recursion still uses <c>(rest lst)</c> and <c>empty?</c>, so it still terminates; the difference is that <c>acc</c>, an argument not involved in the recursion, changes.</li>
<li>The <b>base case produces the accumulator</b>.</li>
<li>A <b>wrapper</b> function starts the accumulator off (here with empty). The user calls the wrapper.</li>
<li>After L10 you may use the built-in <c>reverse</c> (it's linear). Don't call it inside a recursive function; if an answer comes out backwards, reverse it once in the wrapper.</li>
</ul>
<h2>Counting up</h2>
<pre class="rk">;; count-up-from: Nat Nat -> (listof Nat)
;; Produce n numbers counting up from the number from.
(define (count-up-from from n)
  (cond [(zero? n) empty]
        [else (cons from (count-up-from (add1 from) (sub1 n)))]))

(check-expect (count-up-from 3 4) (list 3 4 5 6))</pre>
<p>n controls the recursion; <c>from</c> is an accumulator that counts up. Without an accumulator you can count up by doing arithmetic with a fixed limit: <c>(cons (- limit n) (f limit (sub1 n)))</c>.</p>
<h2>Writing an accumulator function</h2>
<div class="tmpl"><span class="lab">Steps</span><ol><li>Decide what the accumulator means ("the largest seen so far", "the items kept so far, reversed", "the count so far").</li><li>Base case: produce the accumulator (or something computed from it).</li><li>Recursive case: recur on the rest with the accumulator updated using the first item.</li><li>Wrapper: call the helper with the starting value.</li></ol></div>
<pre class="rk">;; max-acc: (listof Num) Num -> Num
(define (max-acc lst best)
  (cond [(empty? lst) best]
        [else (max-acc (rest lst) (max best (first lst)))]))
;; largest: (listof Num) -> Num
;; Requires: lst is non-empty
(define (largest lst) (max-acc (rest lst) (first lst)))</pre>
<h2>Lists inside lists</h2>
<p>A list item can itself be a list. The list functions work exactly as before, one level at a time:</p>
<pre class="rk">(define colours
  (list (list 'glint (list 245 196 71))
        (list 'ember (list 218 82 48))))
(first (first (rest colours)))           ; 'ember
(second (first colours))                 ; (list 245 196 71)
(first (second (second colours)))        ; 218</pre>
<div class="trap"><span class="lab">Don't use an accumulator unless asked</span>A05's post-mortem took marks off for accumulators where they weren't allowed, including the subtle case of calling a helper on an argument in the recursive call. On this midterm, if a question doesn't mention accumulative recursion, write plain structural recursion.</div>`,
worked:[
{t:'Accumulator for a running total',q:R`<p>With accumulative recursion, write <c>running-sums</c>: <c>(running-sums (list 1 2 3))</c> produces <c>(list 1 3 6)</c>.</p>`,steps:[
{s:R`<p>Accumulator <c>sum</c>: the total of the items already passed. Each step conses the new total onto the answer.</p>`},
{s:R`<pre class="rk">;; running/acc: (listof Num) Num -> (listof Num)
(define (running/acc lst sum)
  (cond [(empty? lst) empty]
        [else (cons (+ sum (first lst))
                    (running/acc (rest lst) (+ sum (first lst))))]))

;; running-sums: (listof Num) -> (listof Num)
(define (running-sums lst) (running/acc lst 0))</pre>`,w:'Here the base case is empty (the answer is built with cons on the way down), and the accumulator carries the total. Not every accumulator function returns the accumulator itself.'},
{s:R`<pre class="rk">(check-expect (running-sums empty) empty)
(check-expect (running-sums (list 5)) (list 5))
(check-expect (running-sums (list 1 2 3)) (list 1 3 6))</pre>`}]}],
checks:[
{q:R`In <c>rev/acc</c>, what does <c>(rev/acc (list 3 4) (list 2 1))</c> produce?`,o:[R`<c>(list 4 3 2 1)</c>`,R`<c>(list 2 1 3 4)</c>`,R`<c>(list 3 4 2 1)</c>`,R`<c>(list 1 2 3 4)</c>`],a:0,why:'3 goes on the front of (list 2 1), then 4 on the front of that.'},
{q:R`Which midterm questions may use accumulative recursion?`,o:['Any question','Only those that ask for it','None','Only questions on L10'],a:1,why:'The instruction sheet: recursion follows the L09 rules unless the question says otherwise.'},
{q:R`With <c>colours</c> from the lesson, what is <c>(second (second colours))</c>?`,o:[R`<c>'ember</c>`,R`<c>(list 218 82 48)</c>`,'218',R`<c>(list 'ember (list 218 82 48))</c>`],a:1,why:'(second colours) is the ember entry; its second item is the colour list.'}]});

/* ---------- UNIT 11: lists of lists ---------- */
UNITS.push({id:'u11',n:11,lec:'11',short:'Lists of lists',title:'Lists of lists: points, polygons, tables, subsets',time:'45 min',p:'must',
k:['(listof Point)','second for (list Num Num)','helper per level','neighbours: (first lst) and (second lst)','tables = (listof (listof X))','index into a table','expand / subsets'],
lesson:R`
<p class="lede">Nothing new is added to the language in L11. It's practice using what you have on lists whose items are lists. The key skill is to write <b>one helper per level</b>: one function handles a whole row (or point), another walks the outer list.</p>
<h2>Points and polygons</h2>
<pre class="rk">;; A Point is a (list Num Num)
(define (mk-point x y) (list x y))
(define (get-x p) (first p))
(define (get-y p) (second p))

;; d: Point Point -> Num
(define (d p0 p1)
  (sqrt (+ (sqr (- (get-x p1) (get-x p0)))
           (sqr (- (get-y p1) (get-y p0))))))

;; add-segments: (listof Point) -> Num
(define (add-segments lop)
  (cond [(or (empty? lop) (empty? (rest lop))) 0]
        [else (+ (d (first lop) (second lop))
                 (add-segments (rest lop)))]))</pre>
<p>Working with <b>neighbours</b> (each point and the next) needs two base cases, like <c>ascending?</c>. For a closed polygon, the closing segment from the last point back to the first has to be added: either separately, or by passing the first point along unchanged to a helper that uses it at the end:</p>
<pre class="rk">;; add-segments/wrap: Point (listof Point) -> Num
(define (add-segments/wrap p0 lop)
  (cond [(empty? lop) 0]
        [(empty? (rest lop)) (d (first lop) p0)]
        [else (+ (d (first lop) (second lop))
                 (add-segments/wrap p0 (rest lop)))]))
(define (perimeter poly) (add-segments/wrap (first poly) poly))</pre>
<h2>Tables</h2>
<p>A table is a <c>(listof (listof X))</c>: a list of rows. To process every entry, write a helper for one row and a function that applies it to each row.</p>
<pre class="rk">;; row-sum: (listof Num) -> Num
(define (row-sum row)
  (cond [(empty? row) 0]
        [else (+ (first row) (row-sum (rest row)))]))

;; table-sums: (listof (listof Num)) -> (listof Num)
(define (table-sums table)
  (cond [(empty? table) empty]
        [else (cons (row-sum (first table))
                    (table-sums (rest table)))]))</pre>
<p>Looking up row n, column m reuses <c>index</c> twice: <c>(index m (index n table))</c>. Note that empty is a valid table (a list with no rows).</p>
<tryit>(define (row-sum row)
  (cond [(empty? row) 0]
        [else (+ (first row) (row-sum (rest row)))]))
(define (table-sums table)
  (cond [(empty? table) empty]
        [else (cons (row-sum (first table))
                    (table-sums (rest table)))]))|||(table-sums (list (list 1 2) empty))</tryit>
<h2>Key-value lists</h2>
<p>A list of two-item lists, like A06's course selections <c>(list (list 12345678 (list 'CS135 'MATH135)) …)</c>, is processed the same way: look at <c>(first (first lst))</c> for the key and <c>(second (first lst))</c> for the value. That's also the idea behind association lists in L12.</p>
<h2>Subsets</h2>
<pre class="rk">;; A Set is a (listof Sym) with no repeated symbols.
;; expand: Sym (listof Set) -> (listof Set)
;; Each subset appears twice: with sym added and without.
(define (expand sym subsets)
  (cond [(empty? subsets) (list (list sym))]
        [else (cons (cons sym (first subsets))
                    (cons (first subsets)
                          (expand sym (rest subsets))))]))
;; subsets: Set -> (listof Set)   (the non-empty subsets)
(define (subsets s)
  (cond [(empty? s) empty]
        [else (expand (first s) (subsets (rest s)))]))</pre>
<p>A set with n symbols has 2<sup>n</sup> − 1 non-empty subsets, so the output itself is exponential in size; that's fine because the problem demands it.</p>
<div class="tmpl"><span class="lab">For any list-of-lists question</span><ol><li>Write the data definition with <c>list</c> for fixed-length rows (<c>(list Sym Nat)</c>) and <c>listof</c> for any-length ones.</li><li>Write the helper for one inner list first, with its own tests.</li><li>Then write the outer function with the ordinary list template, calling the helper on <c>(first lst)</c>.</li></ol></div>`,
worked:[
{t:'Look up a value in a key-value list',q:R`<p>A Roster is a <c>(listof (list Nat (listof Sym)))</c>: student ID numbers with their courses (IDs unique). Write <c>taking?</c>: consumes a Roster, an ID and a course, and produces true if that student takes that course (false if the ID isn't there).</p>`,steps:[
{s:R`<pre class="rk">;; has-sym?: Sym (listof Sym) -> Bool
(define (has-sym? s los)
  (cond [(empty? los) false]
        [(symbol=? s (first los)) true]
        [else (has-sym? s (rest los))]))</pre>`,w:'Inner level first: membership in one course list (our own member?).'},
{s:R`<pre class="rk">;; taking?: Roster Nat Sym -> Bool
(define (taking? roster id course)
  (cond [(empty? roster) false]
        [(= id (first (first roster)))
         (has-sym? course (second (first roster)))]
        [else (taking? roster id course)]))</pre>`,ask:{q:'Something is wrong with this version. What?',o:['The recursive call doesn\'t shrink roster, so it never stops','first and second are swapped','It should use symbol=? on the ID'],a:0,why:'The else branch must recur on (rest roster). As written it loops forever. Fixed version next.'}},
{s:R`<pre class="rk">(define (taking? roster id course)
  (cond [(empty? roster) false]
        [(= id (first (first roster)))
         (has-sym? course (second (first roster)))]
        [else (taking? (rest roster) id course)]))</pre>`,w:'The IDs are unique, so once the student is found we answer from their list and stop.'}]}],
checks:[
{q:R`What is <c>(first (second (list (list 1 2) (list 3 4))))</c>?`,o:['2','3',R`<c>(list 3 4)</c>`,'1'],a:1,why:'(second …) is (list 3 4); its first item is 3.'},
{q:R`Which contract fits a function that produces the sum of each row of a table of numbers?`,o:[R`<c>(listof (listof Num)) -> (listof Num)</c>`,R`<c>(listof Num) -> Num</c>`,R`<c>(listof (listof Num)) -> Num</c>`,R`<c>(list (listof Num)) -> (listof Num)</c>`],a:0,why:'One sum per row: a list of numbers.'},
{q:R`How many non-empty subsets does <c>(list 'a 'b 'c 'd)</c> have?`,o:['4','8','15','16'],a:2,why:'2⁴ − 1 = 15.'},
{q:R`A Pair is a <c>(list Sym Nat)</c>. Which contract is best for a function that consumes a list of Pairs?`,o:[R`<c>(listof Pair)</c>`,R`<c>(listof (listof Any))</c>`,R`<c>(list Pair)</c>`,R`<c>(listof Sym Nat)</c>`],a:0,why:'Use the data definition\'s name. (listof Sym Nat) isn\'t valid notation (A05 post-mortem).'}]});

/* ---------- UNIT 12: strings and dictionaries ---------- */
UNITS.push({id:'u12',n:12,lec:'12',short:'Strings and dictionaries',title:'Characters, strings and association lists',time:'45 min',p:'must',
k:['#\\a characters','char=? char<?','"strings"','string->list / list->string','wrapper converts, helper recurs','lexicographic order','association lists','lookup / add / delete'],
lesson:R`
<p class="lede">L12 is the newest material on the paper (the sample stopped at L10), so expect at least one question on it. The core skill: turn a string into a list of characters, process that list with the usual template, and turn it back if needed. Dictionaries get lighter coverage, according to the instructors.</p>
<h2>Characters</h2>
<ul>
<li>A character is written <c>#\</c> followed by the character: <c>#\a</c>, <c>#\Z</c>, <c>#\7</c>, <c>#\space</c>. Type: <b>Char</b>.</li>
<li>Every character has a Unicode number (a "code point"). Letters in the same case are in alphabetical order; <b>all capitals come before all lowercase letters</b> (A is 65, a is 97). So <c>(char&lt;? #\a #\b)</c> is true but <c>(char&lt;? #\a #\B)</c> is <b>false</b>.</li>
<li>Allowed: <c>char?</c>, <c>char=?</c>, <c>char&lt;?</c>, and with them <c>char&lt;=? char&gt;? char&gt;=?</c>. Other character functions (like converting case) need explicit permission.</li>
</ul>
<h2>Strings</h2>
<ul>
<li>A string is zero or more characters in double quotes: <c>"Hello"</c>, <c>""</c>. Type: <b>Str</b>. Use <c>\"</c> for a quote inside a string and <c>\\</c> for a backslash.</li>
<li><c>(string->list "hi")</c> ⇒ <c>(list #\h #\i)</c>; <c>(list->string (list #\o #\k))</c> ⇒ <c>"ok"</c>. A space becomes <c>#\space</c>.</li>
<li><c>string=?</c> and <c>string&lt;?</c> (and <c>string&lt;=? string&gt;? string&gt;=?</c>) compare strings; <c>string?</c> tests for one. Nothing else (no <c>string-length</c>, <c>substring</c>, <c>string-append</c>) unless a question allows it.</li>
</ul>
<h2>The string pattern</h2>
<div class="tmpl"><span class="lab">How CS135 processes strings</span><ol><li>The main (wrapper) function converts with <c>string-&gt;list</c>.</li><li>A helper processes the <c>(listof Char)</c> with the list template.</li><li>If a string is wanted back, the wrapper converts with <c>list-&gt;string</c>.</li></ol></div>
<pre class="rk">;; count-char/list: Char (listof Char) -> Nat
(define (count-char/list ch loc)
  (cond [(empty? loc) 0]
        [(char=? ch (first loc)) (add1 (count-char/list ch (rest loc)))]
        [else (count-char/list ch (rest loc))]))

;; count-char: Char Str -> Nat
(define (count-char ch s) (count-char/list ch (string->list s)))

(check-expect (count-char #\s "mississippi") 4)
(check-expect (count-char #\z "") 0)</pre>
<h2>Lexicographic order</h2>
<p>Strings compare character by character from the left; the first difference decides by code point; if one string runs out first (it's a prefix of the other), the shorter comes first. So <c>"plan" &lt; "planet" &lt; "plants"</c>, and <c>"" </c> comes before everything. Written by hand on character lists:</p>
<pre class="rk">;; char-list<?: (listof Char) (listof Char) -> Bool
(define (char-list<? a b)
  (cond [(empty? a) (not (empty? b))]
        [(empty? b) false]
        [(char=? (first a) (first b)) (char-list<? (rest a) (rest b))]
        [else (char<? (first a) (first b))]))</pre>
<h2>Dictionaries and association lists</h2>
<p>A <b>dictionary</b> stores key-value pairs with <b>unique keys</b> (values can repeat). Its operations are <b>lookup</b> (find a key's value), <b>add</b> (insert or update a pair) and <b>delete</b> (remove a key). One way to implement it is an <b>association list</b>:</p>
<pre class="rk">;; An AL is a (listof (list Str Num))
;; Requires: each key (Str) appears at most once

;; lookup: Str AL -> (anyof Num empty)
(define (lookup key al)
  (cond [(empty? al) empty]
        [(string=? key (first (first al))) (second (first al))]
        [else (lookup key (rest al))]))

;; delete: Str AL -> AL
(define (delete key al)
  (cond [(empty? al) empty]
        [(string=? key (first (first al))) (rest al)]
        [else (cons (first al) (delete key (rest al)))]))

;; add: Str Num AL -> AL   (replaces an existing value for key)
(define (add key value al) (cons (list key value) (delete key al)))</pre>
<ul>
<li>A failed lookup has to produce something that can't be confused with a real value, here <c>empty</c>; the contract says so with <c>(anyof Num empty)</c>.</li>
<li><c>delete</c> can stop at the first match because keys are unique.</li>
<li><c>add</c> deletes any old pair for the key first, so keys stay unique.</li>
</ul>
<div class="trap"><span class="lab">Exam traps from L12</span><ul>
<li><c>"a"</c> is a string, <c>#\a</c> a character, <c>'a</c> a symbol: three different types, compared with <c>string=?</c>, <c>char=?</c> and <c>symbol=?</c>.</li>
<li>You can't call <c>first</c> on a string; convert it with <c>string-&gt;list</c> first.</li>
<li>Uppercase before lowercase: <c>(string&lt;? "Zoo" "apple")</c> is true.</li>
</ul></div>`,
worked:[
{t:'Transform a string',q:R`<p>Write <c>dash-spaces</c>: it consumes a string and produces the same string with every space replaced by a dash.</p>`,steps:[
{s:R`<pre class="rk">;; dash/list: (listof Char) -> (listof Char)
(define (dash/list loc)
  (cond [(empty? loc) empty]
        [(char=? (first loc) #\space) (cons #\- (dash/list (rest loc)))]
        [else (cons (first loc) (dash/list (rest loc)))]))</pre>`,w:'A map over the characters.'},
{s:R`<pre class="rk">;; dash-spaces: Str -> Str
(define (dash-spaces s) (list->string (dash/list (string->list s))))

(check-expect (dash-spaces "") "")
(check-expect (dash-spaces "a b  c") "a-b--c")
(check-expect (dash-spaces "none") "none")</pre>`,w:'The wrapper converts in and out; the helper never sees a string.'}]},
{t:'Updating an association list',q:R`<p>With <c>add</c> and <c>delete</c> from the lesson and <c>(define marks (list (list "ann" 80) (list "bo" 65)))</c>, what is <c>(add "bo" 90 marks)</c>?</p>`,steps:[
{s:R`<c>(delete "bo" marks)</c> is <c>(list (list "ann" 80))</c>.`},
{s:R`Then <c>(cons (list "bo" 90) …)</c>: the result is <c>(list (list "bo" 90) (list "ann" 80))</c>. The new pair goes on the front.`}]}],
checks:[
{q:R`What is <c>(string->list "ab c")</c>?`,o:[R`<c>(list #\a #\b #\c)</c>`,R`<c>(list #\a #\b #\space #\c)</c>`,R`<c>(list "a" "b" " " "c")</c>`,R`<c>(list 'a 'b 'c)</c>`],a:1,why:'Every character, including the space, becomes a Char.'},
{q:R`Which is true?`,o:[R`<c>(string&lt;? "apple" "Apple")</c>`,R`<c>(string&lt;? "app" "apple")</c>`,R`<c>(char&lt;? #\b #\B)</c>`,R`<c>(string&lt;? "b" "abc")</c>`],a:1,why:'A prefix comes first. Uppercase letters come before lowercase, so the first and third are false, and "b" > "a…".'},
{q:R`What should <c>lookup</c> produce for a missing key in an AL of (list Str Num)?`,o:['0','false',R`<c>empty</c>`,'An error'],a:2,why:'Any number could be a real value, so the course uses empty, and the contract is (anyof Num empty).'},
{q:R`What is <c>(char=? #\a "a")</c>?`,o:['true','false','An error'],a:2,why:'char=? only consumes characters. "a" is a string.'}]});
