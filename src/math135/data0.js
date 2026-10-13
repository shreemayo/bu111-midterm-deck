const R=String.raw;
const UNITS=[];
const PLAN=[
 {date:'2026-10-13',label:'Tue Oct 13',what:'Units 1–3: the language of math (sets, quantifiers, logic). About 2.5 hours.'},
 {date:'2026-10-14',label:'Wed Oct 14',what:'Units 4–5: proving ∀ and ∃ statements, parity and divisibility.'},
 {date:'2026-10-15',label:'Thu Oct 15',what:'Units 6–7: contrapositive, contradiction, uniqueness, if and only if.'},
 {date:'2026-10-16',label:'Fri Oct 16',what:'Units 8–9: sets and set proofs, Σ and Π notation.'},
 {date:'2026-10-17',label:'Sat Oct 17',what:'Units 10–11: induction and strong induction. Then one full run of the technique drill.'},
 {date:'2026-10-18',label:'Sun Oct 18',what:'Mock Midterm A, timed (110 min). Mark it, then redo every unit where you lost points.'},
 {date:'2026-10-19',label:'Mon Oct 19',what:'Memorize sheet until you can write it from memory. Technique drill until you score 18+.'},
 {date:'2026-10-20',label:'Tue Oct 20',what:'Mock Midterm B, timed. Optional: the official Sample Midterm on LEARN as a final check. Look up your seat on Odyssey.'},
 {date:'2026-10-21',label:'Wed Oct 21',what:'Light review of the memorize sheet only. Bring your WatCard and pencils. Exam 7:00 PM; no entry after 7:30.'}
];
const LOTABLE=[
 ['1','Tell statements, open sentences and non-statements apart, using ℕ, ℤ, ℚ, ℝ','1, 2'],
 ['2','Evaluate and negate statements with nested quantifiers','2'],
 ['3','Write quantified statements in symbols','2'],
 ['4','Prove two compound statements are logically equivalent','3'],
 ['5','State hypothesis, conclusion, converse and contrapositive of an implication','3'],
 ['6','Prove or disprove universally quantified (∀) statements','4'],
 ['7','Prove or disprove existentially quantified (∃) statements','4'],
 ['8','Prove an implication directly or by contrapositive','5, 6'],
 ['9','Prove statements about parity, divisibility, DIC and TD','5'],
 ['10','Work with set-builder notation and set operations','8'],
 ['11','Prove by contradiction','6'],
 ['12','Prove uniqueness','7'],
 ['13','Prove “if and only if” statements','7'],
 ['14','Evaluate and manipulate Σ and Π notation','9'],
 ['15','Prove statements about subsets and set equality','8'],
 ['16','Prove statements by induction (POMI)','10'],
 ['17','Prove statements by strong induction (POSI)','11']
];
const REFSHEET=R`<p><b>Natural numbers.</b> In MATH 135, $\mathbb{N}=\{1,2,3,4,\dots\}$, the positive integers. (Your CS course may include 0. MATH 135 does not.)</p>
<p><b>Transitivity of Divisibility (TD).</b> For all integers $a,b,c$: if $a\mid b$ and $b\mid c$, then $a\mid c$.</p>
<p><b>Divisibility of Integer Combinations (DIC).</b> For all integers $a,b,c$: if $a\mid b$ and $a\mid c$, then for all integers $x$ and $y$, $a\mid (bx+cy)$.</p>
<p class="paper-note">When you use one of these, name it (“by TD” or “by DIC”). Nothing else is provided.</p>`;
