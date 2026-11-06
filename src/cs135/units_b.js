/* ---------- UNIT 5: lists and data definitions ---------- */
UNITS.push({id:'u5',n:5,lec:'05',short:'Lists and data definitions',title:'Lists, composite data and data definitions',time:'40 min',p:'must',
k:['cons / first / rest','empty, empty?, cons?, list?','first of empty = error','rest is always a list','Point, Card','constructor + accessors','anyof data definitions','Any'],
lesson:R`
<p class="lede">Lists are CS135's one way to build bigger data out of smaller values. In the Fall 2026 version of the course there are <b>no structures</b>: a point, a card or a star is a short list, with helper functions to build it and take it apart.</p>
<h2>Building and taking apart lists</h2>
<pre class="rk">empty                          ; the empty list
(cons 'milk empty)             ; a list with one item
(cons 'bread (cons 'milk empty)) ; 'bread is first, then 'milk</pre>
<ul>
<li><c>(cons v lst)</c> adds v to the <b>front</b> of the list lst. Its second argument must be a list: <c>(cons 1 2)</c> is an error in CS135.</li>
<li><c>(first lst)</c> produces the first <b>item</b> (not a list containing it). <c>(rest lst)</c> produces the list without its first item, and that is <b>always a list</b>, possibly <c>empty</c>.</li>
<li>Both are <b>errors on empty</b>: <c>(first empty)</c> and <c>(rest empty)</c>.</li>
<li><c>(empty? x)</c>: true only for the empty list. <c>(cons? x)</c>: true only for a non-empty list. <c>(list? x)</c>: true for any list, including empty. All three accept anything (<b>Any</b>), so they never cause an error.</li>
<li>Lists are values. <c>(cons 1 (cons 2 empty))</c> doesn't simplify further.</li>
</ul>
<tryit>|||(first (rest (cons 'a (cons 'b (cons 'c empty)))))</tryit>
<div class="trap"><span class="lab">From the quiz post-mortem</span>Common wrong answers when asked for a list value: <c>'a true -1</c>, <c>'a, true, -1</c> and <c>('a true -1)</c>. A list value is written <c>(cons 'a (cons true (cons -1 empty)))</c>, or from L08 on, <c>(list 'a true -1)</c>. And <c>(first lst)</c> on <c>(cons 1 …)</c> is <c>1</c>, not <c>(cons 1 empty)</c>.</div>
<h2>Composite data: a point</h2>
<p>A point (x, y) can be stored as a two-item list, <c>(cons x (cons y empty))</c>. Give the shape a name with a <b>data definition</b>, then write a <b>constructor</b> and <b>accessors</b> so the rest of your code never has to remember which position holds what:</p>
<pre class="rk">;; A Point is a (cons Num (cons Num empty))
;; (from L08 on you can write: a Point is a (list Num Num))

;; mk-point: Num Num -> Point
(define (mk-point x y) (cons x (cons y empty)))
;; get-x: Point -> Num
(define (get-x p) (first p))
;; get-y: Point -> Num
(define (get-y p) (first (rest p)))

;; distance-to-origin: Point -> Num
(define (distance-to-origin p)
  (sqrt (+ (sqr (get-x p)) (sqr (get-y p)))))</pre>
<ul>
<li>Once a type like Point has a data definition, <b>use it</b>: contracts say <c>Point</c>, and tests build points with <c>mk-point</c>, not raw lists (quiz post-mortem).</li>
<li>The style guide requires a full data definition (with constructor and accessors) whenever you use a fixed-length list as composite data.</li>
<li>Add a <b>Requires</b> to a data definition when the types can't say everything: "an RGB is a (list Nat Nat Nat); Requires: each value is at most 255".</li>
</ul>
<h2>Data definitions for choices</h2>
<pre class="rk">;; A Suit is (anyof 'spade 'heart 'diamond 'club)
;; A Rank is (anyof 2 3 4 5 6 7 8 9 10 'jack 'queen 'king 'ace)
;; A Card is a (list Suit Rank)</pre>
<p>A Rank can be a number <b>or</b> a symbol, so comparing two ranks needs care:</p>
<pre class="rk">;; rank=?: Rank Rank -> Bool
(define (rank=? r0 r1)
  (or (and (symbol? r0) (symbol? r1) (symbol=? r0 r1))
      (and (number? r0) (number? r1) (= r0 r1))))</pre>
<p>Short circuit makes this safe: <c>symbol=?</c> is only reached when both are symbols, and <c>=</c> only when both are numbers.</p>
<div class="tmpl"><span class="lab">The sample midterm's 12-mark question had this shape</span><ol><li>Write a data definition with the right types (and Requires where needed).</li><li>Write a constructor and accessors.</li><li>Write a type predicate (like <c>star?</c>) that checks whether a value fits the definition.</li><li>Write a function that uses the data, often with recursion on a Nat.</li></ol></div>`,
worked:[
{t:'A type predicate',q:R`<pre class="rk">;; A Colour is (anyof 'red 'green 'blue)
;; A Light is a (list Colour Nat)
;; Requires: the Nat (brightness) is at most 100</pre><p>Write <c>light?</c>, which consumes a list of exactly two values and produces true if it is a valid Light.</p>`,steps:[
{s:R`<pre class="rk">;; light?: (list Any Any) -> Bool</pre>`,w:'The question promises a list of exactly two values, so the contract can say so. (listof Any) would allow any length.'},
{s:R`<pre class="rk">(define (light? v)
  (and (symbol? (first v))
       (or (symbol=? (first v) 'red)
           (symbol=? (first v) 'green)
           (symbol=? (first v) 'blue))
       (integer? (second v))
       (&lt;= 0 (second v) 100)))</pre>`,w:'Check symbol? before symbol=?, and that the number is a whole number in range. Short circuit keeps each check safe.',ask:{q:'Why must (symbol? (first v)) come before the symbol=? tests?',o:['symbol=? is an error on a non-symbol, and and stops at the first false','It\'s faster','It doesn\'t matter'],a:0,why:'If (first v) were 7, (symbol=? 7 \'red) would be an error. Because and short-circuits, the symbol=? tests are only reached when it is a symbol.'}},
{s:R`<p class="small">Two notes. <c>integer?</c> isn't on the Fall 2026 midterm constructs list; the sample midterm allowed it for exactly this kind of question, so a real exam would say if you may use it. Without it, a test like <c>(number? (second v))</c> plus range checks is the fallback. And <c>second</c> is L07; with L05 tools it would be <c>(first (rest v))</c>.</p>`}]},
{t:'Using the accessors',q:R`<p>With the Point definitions above, write <c>farther</c>: it consumes two Points and produces whichever is farther from the origin (the first one if they tie).</p>`,steps:[
{s:R`<pre class="rk">;; farther: Point Point -> Point
(define (farther a b)
  (cond [(&gt;= (distance-to-origin a) (distance-to-origin b)) a]
        [else b]))</pre>`,w:'Compare the distances, not the points: (< a b) is an error because < only compares numbers. The quiz post-mortem saw that mistake often.'},
{s:R`<pre class="rk">(check-expect (farther (mk-point 3 4) (mk-point 1 1)) (mk-point 3 4))
(check-expect (farther (mk-point 0 1) (mk-point 0 -2)) (mk-point 0 -2))
(check-expect (farther (mk-point 1 0) (mk-point 0 1)) (mk-point 1 0))</pre>`,w:'Tests use mk-point, and cover first farther, second farther and a tie.'}]}],
checks:[
{q:R`What is <c>(rest (cons 7 empty))</c>?`,o:['7',R`<c>empty</c>`,'An error',R`<c>(cons 7 empty)</c>`],a:1,why:'rest of a one-item list is the empty list.'},
{q:R`What is <c>(first (cons (cons 1 empty) (cons 2 empty)))</c>?`,o:['1',R`<c>(cons 1 empty)</c>`,'2','An error'],a:1,why:'The first item of this list is itself a list.'},
{q:R`Which is true for every value v?`,o:[R`<c>(empty? v)</c> and <c>(cons? v)</c> can't both be true`,R`<c>(list? v)</c> is the same as <c>(cons? v)</c>`,R`<c>(first v)</c> works when <c>(list? v)</c> is true`,R`<c>(cons? empty)</c> is true`],a:0,why:'empty? is true only for empty, cons? only for non-empty lists. list? is also true for empty, and first fails on empty.'},
{q:R`What is <c>(cons 1 2)</c> in CS135?`,o:['A list of two numbers','A pair','An error','2'],a:2,why:'cons needs a list as its second argument in the teaching languages.'},
{q:R`A Card is <c>(cons Suit (cons Rank empty))</c>. Which accessor gets the Rank?`,o:[R`<c>(rest card)</c>`,R`<c>(first (rest card))</c>`,R`<c>(rest (rest card))</c>`,R`<c>(first (first card))</c>`],a:1,why:'(rest card) is the list containing the Rank; first of that is the Rank itself.'}]});

/* ---------- UNIT 6: recursion on lists ---------- */
UNITS.push({id:'u6',n:6,lec:'06',short:'Recursion on lists',title:'Recursion on lists: the template and the four questions',time:'45 min',p:'must',
k:['(listof X) data definition','list template','recur on (rest lst)','test (empty? lst)','four questions','folding','predicates on lists','no member? / equal?'],
lesson:R`
<p class="lede">Most written questions on the paper are some version of "process a list". The data definition of a list tells you exactly how to write the function, so learn the template until you can write it without thinking.</p>
<h2>The data definition</h2>
<pre class="rk">;; A (listof X) is one of:
;; * empty
;; * (cons X (listof X))</pre>
<p>It's <b>recursive</b>: a non-empty list is an item followed by a smaller list. Replace X with the item type: <c>(listof Num)</c>, <c>(listof Sym)</c>, <c>(listof Point)</c>, or <c>(listof Any)</c> when the function doesn't care.</p>
<h2>The template</h2>
<pre class="rk">(define (listof-X-template lst)
  (cond [(empty? lst) ...]
        [else (... (first lst)
                   (listof-X-template (rest lst)))]))</pre>
<div class="tmpl"><span class="lab">The four questions</span><ol><li>What should the function produce for the <b>empty</b> list?</li><li>What should it do with the <b>first</b> item?</li><li>What does the recursive call on the <b>rest</b> produce? (Trust it.)</li><li>How do you <b>combine</b> 2 and 3 into the answer for the whole list?</li></ol></div>
<div class="def"><span class="lab">Rules for Recursion (version 2, L06)</span>1. Change one argument closer to termination; no other argument changes.<br>2. On a natural number: <c>(sub1 n)</c>, test <c>(zero? n)</c>.<br>3. On a list: <c>(rest lst)</c>, test <c>(empty? lst)</c>.</div>
<h2>Counting: a fold</h2>
<pre class="rk">;; count-symbol: Sym (listof Sym) -> Nat
(define (count-symbol target lst)
  (cond [(empty? lst) 0]
        [(symbol=? target (first lst))
         (add1 (count-symbol target (rest lst)))]
        [else (count-symbol target (rest lst))]))</pre>
<p><c>target</c> doesn't change, which the rules allow. It's fine to recur in two different <b>answers</b>; you should almost never recur in a <b>question</b> (see L08 for why).</p>
<tryit>(define (count-symbol target lst)
  (cond [(empty? lst) 0]
        [(symbol=? target (first lst))
         (add1 (count-symbol target (rest lst)))]
        [else (count-symbol target (rest lst))]))|||(count-symbol 'a (cons 'a (cons 'b (cons 'a empty))))</tryit>
<p><b>Folding</b> (also called reducing) a list boils it down to one value: a count, a sum, a product, a length. The base case is the answer for empty: 0 for sums and counts, 1 for products, true for "all", false for "some".</p>
<pre class="rk">;; len: (listof Any) -> Nat
(define (len lst)
  (cond [(empty? lst) 0]
        [else (add1 (len (rest lst)))]))</pre>
<p>After L06 you can use the built-in <c>length</c>.</p>
<h2>Predicates over lists</h2>
<pre class="rk">;; all-positive?: (listof Num) -> Bool
(define (all-positive? lon)
  (cond [(empty? lon) true]
        [(&lt;= (first lon) 0) false]
        [else (all-positive? (rest lon))]))</pre>
<p>The empty list has no non-positive numbers, so the answer is <c>true</c>. As soon as one bad item is found, stop ("short circuit") with false. The same shape gives "does the list contain x?":</p>
<pre class="rk">;; contains-symbol?: Sym (listof Sym) -> Bool
(define (contains-symbol? s los)
  (cond [(empty? los) false]
        [(symbol=? s (first los)) true]
        [else (contains-symbol? s (rest los))]))</pre>
<div class="thm"><span class="lab">member? and equal? are not allowed</span>They are in the DrRacket documentation, but CS135 doesn't allow them (or any function that uses <c>equal?</c>). Write your own membership helper like the one above. On the exam, any built-in not on the instruction sheet costs marks.</div>
<div class="trap"><span class="lab">From the quiz post-mortem (L06 questions)</span><ul>
<li><c>(empty? lon)</c>, not <c>(zero? lon)</c> and not a bare <c>empty?</c>.</li>
<li>No extra parentheses: <c>(first lon)</c>, not <c>(first (lon))</c>.</li>
<li>The recursive call is <c>(f (rest lon))</c>, not <c>(f (first lon))</c>, <c>(f rest)</c> or <c>(rest (f lon))</c>.</li>
<li>Don't use <c>sub1</c> on a list. The only way to make a list smaller is <c>rest</c>.</li>
<li>Contracts: <c>(listof Num)</c>, not <c>(list Num)</c> or <c>(listof num)</c>; <c>Bool</c>, not <c>Boolean</c>. Always test the empty case.</li>
</ul></div>`,
worked:[
{t:'Product of a list',q:R`<p>Write <c>multiply-list</c>, which consumes a (listof Num) and produces the product of its numbers (1 for empty).</p>`,steps:[
{s:R`<p>Four questions. Empty: <b>1</b> (the empty product). First: multiply it in. Rest: the product of the rest. Combine: <c>(* (first lon) …)</c>.</p>`},
{s:R`<pre class="rk">;; multiply-list: (listof Num) -> Num
(define (multiply-list lon)
  (cond [(empty? lon) 1]
        [else (* (first lon) (multiply-list (rest lon)))]))</pre>`,ask:{q:'A student writes 0 as the base case. What does their function produce for (list 2 3)?',o:['6','0','An error'],a:1,why:'2 · 3 · 0 = 0. Every product ends by multiplying the base case.'}},
{s:R`<pre class="rk">(check-expect (multiply-list empty) 1)
(check-expect (multiply-list (list 4)) 4)
(check-expect (multiply-list (list 2 -3 1/2)) -3)</pre>`}]},
{t:'Two base cases: all the same symbol',q:R`<p>Write <c>identical?</c>, which consumes a (listof Sym) and produces true if every symbol in it is the same (true for empty and one-item lists).</p>`,steps:[
{s:R`<p>Compare each item with the <b>next</b> one. That needs a second item, so stop when the rest is empty too.</p>`},
{s:R`<pre class="rk">;; identical?: (listof Sym) -> Bool
(define (identical? los)
  (cond [(empty? los) true]
        [(empty? (rest los)) true]
        [(symbol=? (first los) (first (rest los)))
         (identical? (rest los))]
        [else false]))</pre>`,w:'The quiz post-mortem: many missed the second base case (empty? (rest los)), used (= (length los) 1) instead, or compared a symbol to the Bool from the recursive call.'},
{s:R`<pre class="rk">(check-expect (identical? empty) true)
(check-expect (identical? (cons 'a empty)) true)
(check-expect (identical? (cons 'a (cons 'a (cons 'a empty)))) true)
(check-expect (identical? (cons 'a (cons 'a (cons 'b empty)))) false)</pre>`}]}],
checks:[
{q:R`What should <c>(sum-list empty)</c> produce for a function that adds the numbers in a list?`,o:['0','1',R`<c>empty</c>`,'An error'],a:0,why:'The empty sum is 0.'},
{q:R`Which recursive call is correct in a function on <c>lst</c>?`,o:[R`<c>(f (first lst))</c>`,R`<c>(f (rest lst))</c>`,R`<c>(f (sub1 lst))</c>`,R`<c>(rest (f lst))</c>`],a:1,why:'Rule 3: recur on (rest lst).'},
{q:R`<c>(define (f lst) (cond [(empty? lst) 0] [(odd? (first lst)) (+ 1 (f (rest lst)))] [else (f (rest lst))]))</c>. What is <c>(f (cons 3 (cons 4 (cons 5 empty))))</c>?`,o:['2','3','12','8'],a:0,why:'It counts the odd numbers: 3 and 5.'},
{q:R`Which built-in may you use on the midterm?`,o:[R`<c>member?</c>`,R`<c>equal?</c>`,R`<c>length</c>`,R`<c>list-ref</c>`],a:2,why:'length was added in L06. The others aren\'t on the allowed list.'},
{q:R`What is the best contract for a function that consumes a list of symbols and produces how many there are?`,o:[R`<c>;; f: (listof Sym) -> Nat</c>`,R`<c>;; f: (list Sym) -> Num</c>`,R`<c>;; f: listof Sym -> Nat</c>`,R`<c>;; f: (listof Symbol) -> Int</c>`],a:0,why:'(listof Sym) with parentheses, and a count is a Nat.'}]});

/* ---------- UNIT 7: producing lists ---------- */
UNITS.push({id:'u7',n:7,lec:'07',short:'Producing lists',title:'Producing lists: filter, map, ordered lists',time:'40 min',p:'must',
k:['filter','map','cons onto the recursive result','ascending? (two base cases)','insert into a sorted list','second, third','last (non-empty)','Requires on lists'],
lesson:R`
<p class="lede">When the answer is a list, the recursive call on the rest already gives you the answer for the rest; you only decide what to do with the first item: keep it, drop it, or change it, and <c>cons</c> it on.</p>
<h2>Filter: keep some items</h2>
<pre class="rk">;; Remove every 'apple from a list of symbols.
;; eat-apples: (listof Sym) -> (listof Sym)
(define (eat-apples lst)
  (cond [(empty? lst) empty]
        [(symbol=? 'apple (first lst)) (eat-apples (rest lst))]
        [else (cons (first lst) (eat-apples (rest lst)))]))</pre>
<p>Base case <c>empty</c>. Drop the item by just recurring; keep it by consing it onto the recursive result. Items keep their order.</p>
<h2>Map: change every item</h2>
<pre class="rk">;; add1-list: (listof Num) -> (listof Num)
(define (add1-list lst)
  (cond [(empty? lst) empty]
        [else (cons (add1 (first lst)) (add1-list (rest lst)))]))</pre>
<p>The result has the same length as the input. A "replace" function (every <c>'apple</c> becomes <c>'orange</c>) is a map with a cond inside.</p>
<tryit>(define (add1-list lst)
  (cond [(empty? lst) empty]
        [else (cons (add1 (first lst)) (add1-list (rest lst)))]))|||(add1-list (cons 10 (cons -6 empty)))</tryit>
<h2>Ordered lists</h2>
<pre class="rk">;; ascending?: (listof Num) -> Bool
(define (ascending? lst)
  (cond [(or (empty? lst) (empty? (rest lst))) true]
        [(&gt; (first lst) (first (rest lst))) false]
        [else (ascending? (rest lst))]))</pre>
<p>Comparing neighbours needs two items, so there are two base cases, combined with <c>or</c>. (Short circuit makes <c>(empty? (rest lst))</c> safe: it's only reached when lst isn't empty.) For <b>strictly</b> increasing, change <c>&gt;</c> to <c>&gt;=</c>.</p>
<h2>Insert into a sorted list</h2>
<pre class="rk">;; insert: Num (listof Num) -> (listof Num)
;; Requires: lst is sorted in ascending order
(define (insert n lst)
  (cond [(empty? lst) (cons n empty)]
        [(&lt;= n (first lst)) (cons n lst)]
        [else (cons (first lst) (insert n (rest lst)))]))</pre>
<p>The Requires says what the function assumes about its input. Test: inserting into empty, at the front, in the middle, at the end.</p>
<h2>second, third, last</h2>
<ul>
<li><c>second</c> and <c>third</c> need lists with at least 2 and 3 items. Only <c>first</c>, <c>second</c> and <c>third</c> are allowed.</li>
<li>There's no built-in <c>last</c>. Writing it uses a base case on the rest:</li>
</ul>
<pre class="rk">;; last: (listof Any) -> Any
;; Requires: lst is non-empty
(define (last lst)
  (cond [(empty? (rest lst)) (first lst)]
        [else (last (rest lst))]))</pre>
<p>A base case of <c>(empty? (rest lst))</c> is fine under the rules, as long as the Requires guarantees the list isn't empty.</p>
<div class="trap"><span class="lab">Exam traps from L07</span><ul>
<li>A filter's base case is <c>empty</c>, not 0 or false.</li>
<li>Forgetting to <c>cons</c> the kept item, or consing the whole <c>lst</c> instead of <c>(first lst)</c>.</li>
<li><c>(cons (rest lst) …)</c> puts a list inside the list.</li>
<li>Producing a list in the wrong order. A filter or map naturally keeps the original order.</li>
</ul></div>`,
worked:[
{t:'Filter with a condition on numbers',q:R`<p>Write <c>keep-between</c>: it consumes Num lo, Num hi and a (listof Num), and keeps the numbers from lo to hi inclusive, in order.</p>`,steps:[
{s:R`<pre class="rk">;; keep-between: Num Num (listof Num) -> (listof Num)
;; Requires: lo <= hi
(define (keep-between lo hi lon)
  (cond [(empty? lon) empty]
        [(and (&lt;= lo (first lon)) (&lt;= (first lon) hi))
         (cons (first lon) (keep-between lo hi (rest lon)))]
        [else (keep-between lo hi (rest lon))]))</pre>`,w:'lo and hi are passed along unchanged. Only lon gets smaller.'},
{s:R`<pre class="rk">(check-expect (keep-between 1 5 empty) empty)
(check-expect (keep-between 1 5 (list 0 1 3 5 6)) (list 1 3 5))
(check-expect (keep-between 2 2 (list 2 2 3)) (list 2 2))</pre>`,w:'Boundaries: equal to lo, equal to hi, just outside. (list … ) is L08 notation; with L07 tools you\'d write cons.'}]},
{t:'Tracing insert',q:R`<p>What does <c>(insert 3 (cons 1 (cons 4 empty)))</c> produce, and how?</p>`,steps:[
{s:R`3 &gt; 1, so the result is <c>(cons 1 (insert 3 (cons 4 empty)))</c>.`},
{s:R`3 &lt;= 4, so <c>(insert 3 (cons 4 empty))</c> is <c>(cons 3 (cons 4 empty))</c>.`},
{s:R`Result: <c>(cons 1 (cons 3 (cons 4 empty)))</c>, i.e. <c>(list 1 3 4)</c>.`}]}],
checks:[
{q:R`A function removes every negative number from a list. What is its base case answer?`,o:['0',R`<c>empty</c>`,'false',R`<c>(cons 0 empty)</c>`],a:1,why:'It produces a list; filtering the empty list gives empty.'},
{q:R`Which line keeps the first item in a filter?`,o:[R`<c>(cons (first lst) (f (rest lst)))</c>`,R`<c>(cons lst (f (rest lst)))</c>`,R`<c>(cons (f (rest lst)) (first lst))</c>`,R`<c>(f (cons (first lst) (rest lst)))</c>`],a:0,why:'cons the item onto the filtered rest. The third is backwards (and an error, since the second argument isn\'t a list); the fourth never gets smaller.'},
{q:R`What is <c>(second (cons 1 empty))</c>?`,o:['1',R`<c>empty</c>`,'An error','false'],a:2,why:'second needs at least two items.'},
{q:R`With the <c>ascending?</c> from the lesson, what is <c>(ascending? (cons 2 (cons 2 (cons 3 empty))))</c>?`,o:['true','false'],a:0,why:'It only returns false when an item is greater than the next one. 2, 2, 3 never goes down.'}]});

/* ---------- UNIT 8: list abbreviations and efficiency ---------- */
UNITS.push({id:'u8',n:8,lec:'08',short:'Efficiency',title:'List abbreviations and efficiency',time:'35 min',p:'well',
k:['(list a b c) = cons chain','language level','steps = time','linear','quadratic (helper on rest)','exponential (two calls on rest)','insertion sort','length/append/reverse are linear'],
lesson:R`
<p class="lede">L08 adds a shortcut for writing lists and a way to compare how fast functions are. The instructors said the real paper won't repeat the sample's Big-O true/false question, but multiple choice can still ask you to spot linear, quadratic and exponential code, and you must never write exponential code yourself.</p>
<h2>List abbreviations</h2>
<pre class="rk">(list 4 3 2 1)
; is the same value as
(cons 4 (cons 3 (cons 2 (cons 1 empty))))</pre>
<p>Use the language <b>Beginning Student with List Abbreviations</b> (the midterm's level). <c>(list)</c> with no items is <c>empty</c>. A list of lists: <c>(list (list 1 2) empty (list 3))</c> has three items. On exams you can answer in either notation, and in stepping questions switching between them doesn't count as a step.</p>
<div class="trap"><span class="lab">list vs cons</span><c>(cons 1 (list 2 3))</c> is <c>(list 1 2 3)</c>, but <c>(list 1 (list 2 3))</c> is a two-item list whose second item is a list. And <c>(cons (list 1) (list 2))</c> is <c>(list (list 1) 2)</c>.</div>
<h2>Counting steps</h2>
<p>Efficiency is measured by the number of substitution steps. For <c>len</c> on a list of length n it's 6n + 4: a fixed amount of work per item. That's <b>linear</b> time. What matters is the shape of the formula, not the constants.</p>
<ul>
<li><b>Constant</b>: a fixed number of steps, whatever the input (e.g. <c>(first lst)</c>, most built-ins).</li>
<li><b>Linear</b>: one recursive call on the rest, constant work around it. Every template function from L06 and L07.</li>
<li><b>Quadratic</b>: a linear helper applied to the recursive result each step (insertion sort; reversing by attaching to the end).</li>
<li><b>Exponential</b>: <b>two</b> recursive calls on the rest in the same application, usually one in a cond question and one in its answer. The work roughly doubles with each extra item.</li>
</ul>
<div class="thm"><span class="lab">Built-ins that hide their cost</span><c>length</c>, <c>append</c> and <c>reverse</c> show as one step in the stepper, but treat them as linear. Calling one of them on every recursive step makes the whole function quadratic. Use them in a wrapper, not inside the recursion, when you can.</div>
<h2>Insertion sort (quadratic)</h2>
<pre class="rk">;; sort: (listof Num) -> (listof Num)
(define (sort lst)
  (cond [(empty? lst) empty]
        [else (insert (first lst) (sort (rest lst)))]))</pre>
<p>Sort the rest, then insert the first item into place. The worst case is a list in reverse order, where every insert walks to the end.</p>
<h2>Exponential blow-up and the fix</h2>
<pre class="rk">;; exponential: (largest (rest lst)) can be computed twice
(define (largest lst)
  (cond [(empty? (rest lst)) (first lst)]
        [(&gt; (first lst) (largest (rest lst))) (first lst)]
        [else (largest (rest lst))]))

;; linear: compute it once and pass it to a helper (or use max)
(define (largest2 lst)
  (cond [(empty? (rest lst)) (first lst)]
        [else (max (first lst) (largest2 (rest lst)))]))</pre>
<p>On an increasing list the first version computes <c>(largest (rest lst))</c> in the question, finds it isn't smaller, and computes it again in the answer, at every level. That's about 2<sup>n</sup> calls. Any time you see the same recursive call twice, compute it once.</p>
<div class="tmpl"><span class="lab">Spot the growth rate</span><ul><li>One recursive call on the rest, no linear helpers inside: <b>linear</b>.</li><li>A linear helper (insert, attach, append, length, reverse) applied once per recursive step: <b>quadratic</b>.</li><li>The same recursive call appearing twice in one branch (or in the question and again in the answer): <b>exponential</b>.</li></ul></div>
<p class="small">The sample paper also had Big-O true/false (for example, whether 32 n log n + 108 n² is in O(n log n); it isn't, because n² dominates). The instructors said the real paper won't include that material.</p>`,
worked:[
{t:'Classify three functions',q:R`<pre class="rk">(define (a lst)
  (cond [(empty? lst) 0]
        [else (+ (first lst) (a (rest lst)))]))
(define (b lst)
  (cond [(empty? lst) empty]
        [else (append (b (rest lst)) (list (first lst)))]))
(define (c lst)
  (cond [(empty? lst) 0]
        [(&gt; (c (rest lst)) 10) (c (rest lst))]
        [else (+ 1 (c (rest lst)))]))</pre>`,steps:[
{s:R`<b>a</b> is linear: one recursive call, constant work (one +) around it.`},
{s:R`<b>b</b> is quadratic: each step calls <c>append</c> on the recursive result, and append walks through its whole first argument.`,ask:{q:'And c?',o:['Linear','Quadratic','Exponential'],a:2,why:'(c (rest lst)) is computed in the question and again in whichever answer runs. Two calls per level doubles the work each time.'}},
{s:R`<b>c</b> is exponential: two recursive calls on the rest in the same application.`}]}],
checks:[
{q:R`Which value equals <c>(list 1 2 3)</c>?`,o:[R`<c>(cons 1 (cons 2 (cons 3 empty)))</c>`,R`<c>(cons 1 (list 2 (list 3)))</c>`,R`<c>(list (list 1 2) 3)</c>`,R`<c>(cons (list 1 2) 3)</c>`],a:0,why:'The only one with exactly the items 1, 2, 3 at the top level. The last one is an error.'},
{q:R`How many items does <c>(list empty (list 1 2) empty)</c> have?`,o:['1','2','3','4'],a:2,why:'empty can be an item of a list (Piazza answer before the midterm). This list has three items.'},
{q:R`A function calls <c>length</c> on its argument in every recursive step. Its efficiency is`,o:['constant','linear','quadratic','exponential'],a:2,why:'length is linear, and it\'s done once per item.'},
{q:R`What is the most important thing to avoid in exam code?`,o:['Quadratic time','Exponential time','Using cons','Helper functions'],a:1,why:'The sample midterm\'s instructions say your functions shouldn\'t have exponential runtimes unless stated.'}]});
