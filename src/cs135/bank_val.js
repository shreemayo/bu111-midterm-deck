/* Value or ERROR. The answer is computed by running the code (and checked against real Racket by the build). */
const VAL=o=>B(Object.assign({k:'val',src:'Deck original'},o));
const LISTS="(define nums (list 1 2 3 4 5 6 7))\n(define syms (list 'a 'b 'c 'd 'e))";
/* ---- L01 / L02 ---- */
VAL({t:'u1',expr:'(+ (* 2 3) (- 10 4) (/ 6 3))',s:R`6 + 6 + 2.`});
VAL({t:'u1',expr:'(- 7)'});
VAL({t:'u1',expr:'(* 5)',s:R`* needs at least two arguments in CS135.`});
VAL({t:'u1',expr:'(remainder (quotient 47 5) 4)',s:R`(quotient 47 5) is 9, and 9 = 2·4 + 1.`});
VAL({t:'u1',expr:'(/ 9 6)',s:R`Exact division: 9/6 simplifies to 3/2 (you may also write 1.5).`});
VAL({t:'u1',expr:'(or (> 2 3) (= 4 4) (/ 1 0))',s:R`or stops at the first true, so (/ 1 0) never runs.`});
VAL({t:'u1',expr:'(and (> 3 2) (/ 1 0))',s:R`(> 3 2) is true, so and has to evaluate (/ 1 0), which is division by zero.`});
VAL({t:'u1',expr:'(not (or false (< 5 3)))'});
VAL({t:'u1',expr:'(max (min 4 9) (min 7 2) 3)'});
VAL({t:'u1',expr:'(expt 2 (- 5 2))'});
VAL({t:'u2',defs:'(define (f x y) (- (* 2 x) y))',expr:'(f 3 (f 1 1))',s:R`(f 1 1) is 1, then (f 3 1) is 5.`});
VAL({t:'u2',defs:'(define (g y x) (/ x y))',expr:'(g 2 10)',s:R`y = 2, x = 10: 10 / 2.`});
VAL({t:'u2',defs:'(define k 4)\n(define (h k) (+ k 1))',expr:'(h (* k 2))',s:R`The argument uses the constant k = 4, so h gets 8. Inside h, the parameter k is 8.`});
VAL({t:'u2',defs:'(define (p n) (* n n))',expr:'(p 2 3)',s:R`p takes one argument.`});
/* ---- L03 ---- */
VAL({t:'u3',defs:"(define (classify n)\n  (cond [(< n 0) 'neg]\n        [(< n 10) 'small]\n        [else 'big]))",expr:'(classify 10)'});
VAL({t:'u3',defs:"(define (classify n)\n  (cond [(< n 0) 'neg]\n        [(< n 10) 'small]))",expr:'(classify 10)',s:R`No question is true and there is no else.`});
VAL({t:'u3',expr:"(symbol=? 'apple 'Apple)"});
VAL({t:'u3',expr:"(symbol=? 'x \"x\")",s:R`"x" is a string, not a symbol.`});
VAL({t:'u3',defs:"(define (f x)\n  (cond [(symbol? x) 'sym]\n        [(> x 0) 'pos]\n        [else 'other]))",expr:'(f true)',s:R`true isn't a symbol, so the second question runs (> true 0), which is an error.`});
VAL({t:'u3',expr:"(cond [(zero? 0) 'a] [(/ 1 0) 'b])",s:R`The first question is true, so the second is never looked at.`});
/* ---- L05 ---- */
VAL({t:'u5',expr:"(first (rest (cons 'x (cons 'y (cons 'z empty)))))"});
VAL({t:'u5',expr:'(rest (rest (cons 1 (cons 2 empty))))'});
VAL({t:'u5',expr:'(first (rest (cons 1 empty)))',s:R`(rest (cons 1 empty)) is empty, and first of empty is an error.`});
VAL({t:'u5',expr:"(cons 'a 'b)",s:R`cons needs a list as its second argument.`});
VAL({t:'u5',expr:'(cons (cons 1 empty) (cons 2 empty))',s:R`A two-item list: the first item is itself a list.`});
VAL({t:'u5',expr:'(empty? (cons empty empty))',s:R`It's a list with one item (which happens to be empty), so it isn't empty.`});
VAL({t:'u5',expr:'(list? (rest (cons 5 empty)))'});
/* ---- L07 / L08 (sample-midterm style: definitions already simplified) ---- */
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(cons (first (rest syms)) (cons (first (rest (rest nums))) (rest (rest (rest syms)))))'});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(cons (first syms) (list (first nums) (first syms)) empty)',s:R`cons takes exactly two arguments; here it gets three.`});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(list (third syms) (second nums) (empty? (rest (rest nums))))'});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(list (rest (rest (rest (rest syms)))) (first (reverse nums)))'});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(cons nums (first syms))',s:R`The second argument of cons must be a list; (first syms) is 'a.`});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(append (list (first nums)) (rest syms) (list empty))'});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(second (list (rest nums) (first nums)))'});
VAL({t:'u8',src:'Sample-midterm style',defs:LISTS,expr:'(length (cons (list 1 2) (list (list 3) empty)))'});
VAL({t:'u7',defs:LISTS,expr:'(third (rest (rest (rest (rest syms)))))',s:R`Four rests leave (list 'e), which has no third item.`});
VAL({t:'u8',expr:'(list (list) (cons empty empty))'});
/* ---- L09 / L10 / L11 ---- */
VAL({t:'u9',defs:'(define (pairs a b)\n  (cond [(or (empty? a) (empty? b)) empty]\n        [else (cons (list (first a) (first b)) (pairs (rest a) (rest b)))]))',expr:"(pairs (list 1 2 3) (list 'x 'y))"});
VAL({t:'u9',defs:'(define (drop n lst)\n  (cond [(or (zero? n) (empty? lst)) lst]\n        [else (drop (sub1 n) (rest lst))]))',expr:'(drop 2 (list 9 8 7 6))'});
VAL({t:'u10',expr:"(reverse (append (list 1 2) (list 'a)))"});
VAL({t:'u11',defs:"(define grid (list (list 1 2 3) (list 4 5 6) (list 7 8 9)))",expr:'(first (rest (third grid)))'});
VAL({t:'u11',defs:"(define grid (list (list 1 2 3) (list 4 5 6) (list 7 8 9)))",expr:'(cons (second (first grid)) (rest (second grid)))'});
VAL({t:'u11',defs:"(define pts (list (list 0 0) (list 3 4)))",expr:'(sqrt (+ (sqr (first (second pts))) (sqr (second (second pts)))))',s:R`(sqrt 25) is exactly 5.`});
/* ---- L12 ---- */
VAL({t:'u12',expr:'(string->list "Hi!")'});
VAL({t:'u12',expr:'(list->string (list #\\o #\\k))'});
VAL({t:'u12',expr:'(list->string (cons #\\b (rest (string->list "cat"))))'});
VAL({t:'u12',expr:'(string<? "Zebra" "apple")',s:R`Uppercase Z (90) comes before lowercase a (97).`});
VAL({t:'u12',expr:'(char=? (first (string->list "apple")) #\\a)'});
VAL({t:'u12',expr:'(string=? "a" #\\a)',s:R`#\a is a character, not a string.`});
VAL({t:'u12',expr:'(rest (string->list "a"))'});
VAL({t:'u12',defs:'(define (lookup key al)\n  (cond [(empty? al) empty]\n        [(string=? key (first (first al))) (second (first al))]\n        [else (lookup key (rest al))]))\n(define marks (list (list "ann" 87) (list "bo" 64)))',expr:'(lookup "cy" marks)'});
