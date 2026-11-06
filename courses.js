/* The courses on Study Deck. Add a course here (plus its id in COURSES in api/_lib.js and its page)
   and it appears on the course picker and in the login page's exam countdown. */
window.SD_COURSES = [
  { id: "cs135", href: "/cs135", school: "University of Waterloo", short: "Waterloo", code: "CS 135", name: "Designing Functional Programs",
    exam: Date.UTC(2026, 10, 10, 0, 0, 0), examText: "Midterm Mon Nov 9 · 7:00 to 8:50 pm",
    inside: ["L01 to L12 from zero", "354 questions", "Code and tests checked by a built-in Racket", "3 mock exams to write on paper or on screen"] },
  { id: "math137", href: "/math137", school: "University of Waterloo", short: "Waterloo", code: "MATH 137", name: "Calculus 1 for Honours Mathematics",
    exam: Date.UTC(2026, 9, 26, 23, 0, 0), examText: "Midterm Mon Oct 26 · 7:00 to 8:50 pm",
    inside: ["14 topics from zero", "510 exam-style questions", "2 mock midterms", "N and δ checker + proof drills"] },
  { id: "math135", href: "/math135", school: "University of Waterloo", short: "Waterloo", code: "MATH 135", name: "Algebra for Honours Mathematics",
    exam: Date.UTC(2026, 9, 21, 23, 0, 0), examText: "Midterm Wed Oct 21 · 7:00 to 8:50 pm",
    inside: ["11 topics from zero", "250+ practice questions", "2 mock midterms", "AI marking prompts"] },
  { id: "bu111", href: "/bu111", school: "Wilfrid Laurier University", short: "Laurier", code: "BU111", name: "Understanding the Business Environment",
    exam: Date.UTC(2026, 9, 9, 20, 0, 0), examText: "Midterm Fri Oct 9 · 4:00 to 5:30 pm",
    inside: ["Study notes + 12 diagrams", "174 flashcards", "87 multiple choice", "Short answers"] }
];
