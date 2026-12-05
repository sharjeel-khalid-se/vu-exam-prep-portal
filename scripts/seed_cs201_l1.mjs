import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const localDbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(localDbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// 1. Locate or create CS201 subject
let cs201 = db.prepare("SELECT id FROM subjects WHERE slug = 'cs201'").get();
if (!cs201) {
  const res = db.prepare(`
    INSERT INTO subjects (name, slug, code, description)
    VALUES (?, ?, ?, ?)
  `).run(
    'Introduction to Programming',
    'cs201',
    'CS201',
    'Foundations of programming, problem analysis, program design recipe, C/C++ programming constructs, control structures, functions, arrays, and pointers — Virtual University'
  );
  cs201 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Subject with ID: ${cs201.id}`);
} else {
  console.log(`CS201 Subject found with ID: ${cs201.id}`);
}

// 2. Create or fetch Lecture 1 for CS201
let lec1 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 1").get(cs201.id);
if (!lec1) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 1, ?)
  `).run(
    cs201.id,
    'Introduction to Programming: Problem Analysis, Essential Skills & Program Design Recipe'
  );
  lec1 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 1 with ID: ${lec1.id}`);
} else {
  console.log(`CS201 Lecture 1 found with ID: ${lec1.id}`);
}

const lId = lec1.id;

// 3. Clear existing questions for Lecture 1 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 1.`);

const insMcq = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, options, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'mcq', ?, ?, ?, ?, ?, 1, 1, 'lecture')
`);

const insShort = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'short', ?, ?, ?, ?, 3, 3, 'lecture')
`);

const insLong = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'long', ?, ?, ?, ?, 5, 5, 'midterm')
`);

// 6 MCQs strictly verified from CS201 Lecture 1
const mcqs = [
  {
    stem: 'A precise sequence of steps to solve a problem is called ______.',
    options: {
      a: 'Statement',
      b: 'Program',
      c: 'Utility',
      d: 'Routine'
    },
    correct: 'b',
    explanation: '<p>A <strong>Program</strong> is formally defined in CS201 Lecture 1 as a precise, unambiguous sequence of steps written to solve a specific problem on a computer. Appeared <strong>18+ times</strong> across past papers (e.g., <em>Midterm Examination Spring 2009 Q1</em>, <em>Spring 2010 Midterm Paper 1</em>).</p>',
    urdu_answer: 'کسی مسئلے کو حل کرنے کے لیے مراحل کی درست اور واضح ترتیب کو پروگرام (Program) کہا جاتا ہے۔'
  },
  {
    stem: 'Skill(s) that is/are needed by programmers ______.',
    options: {
      a: 'Paying attention to detail',
      b: 'Think about the reusability',
      c: 'Think about user interface',
      d: 'All of the given options'
    },
    correct: 'd',
    explanation: '<p>CS201 Lecture 1 emphasizes that effective programmers must master multiple engineering habits: <strong>paying attention to detail</strong> (because computers execute instructions literally), <strong>thinking about reusability</strong> (writing modular functions), and <strong>thinking about the user interface</strong> (making programs clear and usable). Reference: <em>MidTerm Past Paper Files DOCs All In One (Q10)</em>.</p>',
    urdu_answer: 'ایک اچھے پروگرامر کے لیے تفصیلات پر توجہ دینا، کوڈ کے دوبارہ استعمال (Reusability) کے بارے میں سوچنا، اور صارف کے انٹرفیس (User Interface) کو مدنظر رکھنا—یہ تمام مہارتیں ضروری ہیں۔'
  },
  {
    stem: 'Analysis is the ______ step in designing a program.',
    options: {
      a: 'Last',
      b: 'Middle',
      c: 'Post Design',
      d: 'First'
    },
    correct: 'd',
    explanation: '<p><strong>Analysis</strong> is the <strong>First</strong> step in the program design lifecycle. Before writing any code or designing algorithms, the programmer must thoroughly understand the problem statement, inputs, and expected outputs. Appeared <strong>6+ times</strong> (e.g., <em>Midterm Examination Spring 2009 Q15</em>, <em>CS201 Midterm Paper 09-12-2017</em>).</p>',
    urdu_answer: 'پروگرام ڈیزائن کرنے میں تجزیہ (Analysis) سب سے پہلا مرحلہ ہے، جس میں مسئلے کو اچھی طرح سمجھا جاتا ہے۔'
  },
  {
    stem: 'Paying attention to detail in designing a program is ______.',
    options: {
      a: 'Time consuming',
      b: 'Redundant',
      c: 'Necessary',
      d: 'Somewhat Good'
    },
    correct: 'c',
    explanation: '<p>Paying attention to detail is strictly <strong>Necessary</strong> in programming because computers cannot infer intent or fix vague instructions; even a minor logical or syntactic oversight can cause incorrect results or program failure. Appeared <strong>6+ times</strong> (e.g., <em>Midterm Examination Spring 2009 Q16</em>, <em>CS201 Midterm Paper 1 2010</em>).</p>',
    urdu_answer: 'پروگرام ڈیزائن کرتے وقت باریکیوں اور تفصیلات پر توجہ دینا انتہائی ضروری (Necessary) ہے کیونکہ کمپیوٹر خود سے اندازہ نہیں لگا سکتا۔'
  },
  {
    stem: 'In Analysis, we try to have a ______.',
    options: {
      a: 'Determined the inputs',
      b: 'Break of problem',
      c: 'Precise problem statement',
      d: 'None of the given'
    },
    correct: 'c',
    explanation: '<p>During the <strong>Analysis phase</strong>, the core objective is to examine the user requirements and derive a <strong>Precise problem statement</strong> without ambiguity before moving to structural design. Reference: <em>CS201 Quiz No. 2 (2016)</em>.</p>',
    urdu_answer: 'تجزیہ (Analysis) کے مرحلے میں ہم مسئلے کا ایک واضح اور درست بیان (Precise problem statement) حاصل کرنے کی کوشش کرتے ہیں۔'
  },
  {
    stem: 'At the ______, we try to break up the problem into functional units.',
    options: {
      a: 'Analysis phase',
      b: 'Design phase',
      c: 'Implementation phase',
      d: 'None of the given'
    },
    correct: 'b',
    explanation: '<p>In the <strong>Design phase</strong>, after establishing a precise problem statement during analysis, we decompose the overall problem into smaller, manageable <strong>functional units</strong> (modular components or functions). Reference: <em>CS201 Quiz No. 2 (2016)</em>.</p>',
    urdu_answer: 'ڈیزائن کے مرحلے (Design phase) میں ہم بڑے مسئلے کو چھوٹے اور قابلِ انتظام فنکشنل یونٹس میں تقسیم کرتے ہیں۔'
  }
];

// 1 Short Question strictly verified from CS201 Lecture 1
const shortQuestions = [
  {
    stem: 'How is learning to design programs like learning to play soccer?',
    correct: `<p>In CS201 Lecture 1, learning program design is compared to learning soccer because both progress from mastering <strong>foundational mechanics</strong> to applying <strong>strategic problem-solving</strong>:</p>
<blockquote>
  <p><em>&ldquo;Learning to design programs is like learning to play soccer. A player must learn to trap a ball, to dribble with a ball, to pass, and to shoot a ball. Once the player knows those basic skills, the next goals are to learn to play a position, to play certain strategies, to choose among feasible strategies, and, on occasion, to create variations of a strategy because none fits.&rdquo;</em></p>
</blockquote>
<ul>
  <li><strong>Basic Ball Skills &harr; Programming Syntax:</strong> Trapping, dribbling, passing, and shooting correspond to learning basic language constructs (variables, loops, conditions, and syntax).</li>
  <li><strong>Positions &amp; Strategies &harr; Program Design &amp; Logic:</strong> Playing a position, selecting among strategies, or inventing strategy variations corresponds to analyzing problems, selecting algorithms, and designing modular software solutions.</li>
</ul>`,
    explanation: '<p>Verified directly against CS201 Lecture 1 Handouts. Appeared in <em>CS201 Midterm Paper (5) 2010 (Question 20)</em> and <em>Midterm Examination Spring 2009 (Question 20)</em>.</p>',
    urdu_answer: `پروگرام ڈیزائن کرنا سیکھنا فٹ بال کھیلنا سیکھنے جیسا ہے کیونکہ دونوں میں بنیادی مہارتوں سے حکمتِ عملی (Strategy) کی طرف بڑھا جاتا ہے:
1. بنیادی مہارتیں: جس طرح ایک کھلاڑی پہلے گیند کو روکنا (Trap)، ڈریبل کرنا، پاس دینا اور شوٹ کرنا سیکھتا ہے، اسی طرح پروگرامر پہلے پروگرامنگ زبان کے بنیادی قواعد (Syntax) سیکھتا ہے۔
2. حکمتِ عملی اور ڈیزائن: بنیادی مہارتوں کے بعد کھلاڑی پوزیشن سنبھالنا، کھیل کی حکمتِ عملی اپنانا، بہترین حکمتِ عملی کا انتخاب کرنا اور ضرورت پڑنے پر نئی حکمتِ عملی بنانا سیکھتا ہے؛ بالکل اسی طرح پروگرامر کو منطق (Logic) اور ڈیزائن کی تکنیکیں سیکھ کر مسائل حل کرنے ہوتے ہیں۔`
  }
];

// 1 Long Question strictly verified from CS201 Lecture 1
const longQuestions = [
  {
    stem: 'What steps must we follow to design a good program? Explain the steps of the Program Design Recipe.',
    correct: `<p>According to CS201 Lecture 1, writing reliable software requires following a disciplined <strong>Program Design Recipe</strong> rather than jumping directly into coding. The essential steps are:</p>
<ol>
  <li><strong>Analyze a Problem Statement:</strong> Carefully read the problem (typically expressed as a word problem) to derive a precise, unambiguous problem statement, identifying all required inputs and expected outputs.</li>
  <li><strong>Express Its Essence:</strong> Capture the core logic of the solution both <em>abstractly</em> (general rules/formulas) and with <em>concrete examples</em> (test cases with sample values) to confirm understanding.</li>
  <li><strong>Formulate Statements and Comments in a Precise Language:</strong> Outline the algorithm step-by-step using structured pseudocode or clear statements before translating into a programming language like C/C++.</li>
  <li><strong>Evaluate and Revise Activities:</strong> Review, trace, and test the formulated solution against checks and sample cases, revising the design whenever edge cases or flaws appear.</li>
  <li><strong>Pay Attention to Detail &amp; Engineering Practices:</strong>
    <ul>
      <li><strong>Logic vs. Syntax:</strong> Prioritize sound problem-solving logic over mere memorization of language syntax.</li>
      <li><strong>Think About Reusability:</strong> Break problems into reusable functional units (for example, computing the area of a ring by reusing a circle-area function rather than rewriting formulas).</li>
      <li><strong>Comment Liberally &amp; Consider User Interface:</strong> Document code thoroughly for future maintainability and ensure clear input/output communication for the end user.</li>
    </ul>
  </li>
</ol>`,
    explanation: '<p>Verified directly against the Program Design Recipe and programmer skill guidelines in CS201 Lecture 1 Handouts. Reference: <em>CS201 Solved Subjective Midterm / Final Term Papers (Question 31, 5 Marks)</em>.</p>',
    urdu_answer: `ایک اچھا پروگرام ڈیزائن کرنے کے لیے "پروگرام ڈیزائن ریسیپی" (Program Design Recipe) کے درج ذیل مراحل پر عمل کرنا ضروری ہے:
1. مسئلے کا تجزیہ (Analyze Problem Statement): دیے گئے مسئلے کو غور سے پڑھ کر اس کا واضح اور مکمل بیان، ان پٹس اور متوقع نتائج اخذ کرنا۔
2. مسئلے کا خلاصہ اور مثالیں (Express Its Essence): حل کے بنیادی تصور کو اصولی طور پر اور ٹھوس مثالوں (Concrete Examples) کے ساتھ واضح کرنا۔
3. درست زبان میں بیانات اور کمنٹس کی تشکیل: پروگرام کے مراحل کو واضح الفاظ یا سوڈو کوڈ (Pseudocode) اور کمنٹس کی صورت میں تحریر کرنا۔
4. جانچ اور اصلاح (Evaluate and Revise): مختلف ٹیسٹ کیسز اور چیکس کے ذریعے ڈیزائن کی جانچ پڑتال کرنا اور خامیوں کو دور کرنا۔
5. تفصیلات اور اچھی عادات پر توجہ (Pay Attention to Detail):
- سنٹیکس کے بجائے منطق (Logic) کو ترجیح دینا۔
- کوڈ کے دوبارہ استعمال (Reusability) کو مدنظر رکھنا (مثلاً دائرے کے رقبے کے فنکشن کو استعمال کر کے رنگ کا رقبہ نکالنا)۔
- بھرپور کمنٹس لکھنا اور صارف دوست انٹرفیس (User Interface) بنانا۔`
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 1.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${shortQuestions.length} Short Question(s) for CS201 Lecture 1.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${longQuestions.length} Long Question(s) for CS201 Lecture 1.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 1 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.close();
