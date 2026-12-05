import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const localDbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(localDbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// 1. Locate CS201 subject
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

// 2. Create or fetch Lecture 6 for CS201
let lec6 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 6").get(cs201.id);
if (!lec6) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 6, ?)
  `).run(
    cs201.id,
    'do-while Loop, for Loop, break and continue Statements, and Iteration Mechanics'
  );
  lec6 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 6 with ID: ${lec6.id}`);
} else {
  console.log(`CS201 Lecture 6 found with ID: ${lec6.id}`);
}

const lId = lec6.id;

// 3. Clear existing questions for Lecture 6 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 6.`);

const insMcq = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, options, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'mcq', ?, ?, ?, ?, ?, 1, 1, 'lecture')
`);

const insShort = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'short', ?, ?, ?, ?, ?, ?, 'lecture')
`);

const insLong = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'long', ?, ?, ?, ?, ?, ?, 'midterm')
`);

// 9 MCQs for CS201 Lecture 6
const mcqs = [
  {
    stem: 'Which looping process checks the test condition at the end of the loop?',
    options: {
      a: 'for',
      b: 'while',
      c: 'do-while',
      d: 'No looping process checks the test condition at the end'
    },
    correct: 'c',
    explanation: '<p>A <strong><code>do-while</code></strong> loop is a post-test (exit-controlled) loop that executes its body first and evaluates the condition at the bottom. Appeared <strong>15+ times</strong> (<em>Sadia Ali Midterm File Q12</em>, <em>Waqar Siddhu Midterm Collection Q12</em>, <em>CS201 Grand Quiz 2020</em>).</p>',
    urdu_answer: 'do-while لوپ میں شرط لوپ کے جسم (Body) کے آخر میں چیک کی جاتی ہے۔'
  },
  {
    stem: 'How many times is a do-while loop guaranteed to execute?',
    options: {
      a: '0',
      b: '1',
      c: 'Infinitely',
      d: 'Variable'
    },
    correct: 'b',
    explanation: '<p>Because the test condition is checked at the end of the loop, a <code>do-while</code> loop is guaranteed to execute at least <strong>1</strong> time even if the condition is initially false. Appeared <strong>12+ times</strong> (<em>CS201 Grand Quiz 2020 Q28</em>, <em>Sadia Ali Midterm File Q40</em>, <em>09-12-2017 Student Paper Report</em>).</p>',
    urdu_answer: 'do-while لوپ کم از کم 1 بار لازمی چلتا ہے چاہے شرط شروع میں غلط ہی کیوں نہ ہو، کیونکہ شرط آخر میں جانچی جاتی ہے۔'
  },
  {
    stem: 'Which looping process is best when the number of iterations is known in advance?',
    options: {
      a: 'for',
      b: 'while',
      c: 'do-while',
      d: 'All looping processes require that the iterations be known'
    },
    correct: 'a',
    explanation: '<p>The <strong><code>for</code></strong> loop is ideal for counter-controlled repetition when the exact number of iterations is known beforehand. Appeared <strong>18+ times</strong> (<em>Moaaz Midterm Collection Q10</em>, <em>Sadia Ali Midterm File Q10</em>, <em>Waqar Siddhu Paper Q4</em>).</p>',
    urdu_answer: 'جب لوپ کے چکروں (Iterations) کی تعداد پہلے سے معلوم ہو تو for لوپ سب سے بہترین انتخاب ہے۔'
  },
  {
    stem: 'In a for loop, which part is executed first?',
    options: {
      a: 'Condition',
      b: 'Increment',
      c: 'Initialization',
      d: 'Loop body'
    },
    correct: 'c',
    explanation: '<p>In a <code>for (initialization; condition; increment)</code> loop, the <strong>Initialization</strong> expression executes once first before the condition is tested for the initial pass. Reference: <em>CS201 Midterm Exam Spring 2026 Section A Q14</em>.</p>',
    urdu_answer: 'for لوپ میں سب سے پہلے انیشلائزیشن (Initialization) والا حصہ ایک بار چلتا ہے۔'
  },
  {
    stem: 'Each pass through a loop is called a/an ______.',
    options: {
      a: 'Enumeration',
      b: 'Iteration',
      c: 'Culmination',
      d: 'Pass through'
    },
    correct: 'b',
    explanation: '<p>One complete execution cycle (pass) through the body of a loop is termed an <strong>Iteration</strong>. Appeared <strong>10+ times</strong> (<em>Midterm Examination 2009 Q6</em>, <em>Sadia Ali Midterm File Q6</em>).</p>',
    urdu_answer: 'لوپ کے ایک مکمل چکر کو آئٹریشن (Iteration) کہا جاتا ہے۔'
  },
  {
    stem: 'A continue statement inside a loop causes execution to skip to ______.',
    options: {
      a: 'The return 0; statement',
      b: 'The first statement after the loop',
      c: 'The statements following the continue statement',
      d: 'The next iteration of the loop'
    },
    correct: 'd',
    explanation: '<p>The <code>continue</code> statement skips the remainder of the current loop body and jumps directly to <strong>the next iteration of the loop</strong>. Appeared <strong>12+ times</strong> (<em>Midterm Examination 2009 Q7</em>, <em>Sadia Ali Midterm File Q7</em>, <em>08-06-2026 Student Exam Report</em>).</p>',
    urdu_answer: 'لوپ کے اندر continue اسٹیٹمنٹ باقی ماندہ اسٹیٹمنٹس کو چھوڑ کر کنٹرول کو سیدھا لوپ کے اگلے چکر (Next iteration) پر منتقل کر دیتی ہے۔'
  },
  {
    stem: 'What is wrong with the following for loop header: for (int k = 2, k <= 12, k++)?',
    options: {
      a: 'The increment should always be ++k',
      b: 'The variable must always be the letter i',
      c: 'There should be a semicolon at the end of the statement',
      d: 'The commas should be semicolons'
    },
    correct: 'd',
    explanation: '<p>The three clauses inside a <code>for</code> loop header must be separated by semicolons (<code>;</code>), not commas: <code>for (int k = 2; k &lt;= 12; k++)</code>. Appeared <strong>8+ times</strong> (<em>Aniqa Malik &amp; Tanzeela Naz Midterm Paper Q15</em>, <em>Sadia Ali File Q15</em>).</p>',
    urdu_answer: 'اس for لوپ کے ہیڈر میں کوما (,) کے بجائے سیمی کولن (;) استعمال ہونے چاہئیں تھے، یعنی for (int k = 2; k <= 12; k++)۔'
  },
  {
    stem: 'What is the correct syntax of a do-while loop?',
    options: {
      a: '(condition) while; do { statements; };',
      b: '{ statements; } do-while ();',
      c: 'while(condition); do { statements; };',
      d: 'do { statements; } while (condition);'
    },
    correct: 'd',
    explanation: '<p>The valid C++ syntax is <code>do { statements; } while (condition);</code> (note the mandatory trailing semicolon after the <code>while (condition)</code> clause). Reference: <em>Midterm Spring 2010 Q2</em>, <em>Waqar Siddhu Midterm Paper Q3</em>.</p>',
    urdu_answer: 'do-while لوپ کا درست سنٹیکس do { statements; } while (condition); ہے جس کے آخر میں سیمی کولن (;) لازمی آتا ہے۔'
  },
  {
    stem: 'A standard for loop header usually consists of ______ expressions.',
    options: {
      a: '1',
      b: '2',
      c: '3',
      d: '4'
    },
    correct: 'c',
    explanation: '<p>A standard <code>for</code> loop header has <strong>3</strong> semicolon-separated expressions: initialization, loop-continuation condition, and increment/decrement update. Reference: <em>Sadia Ali Midterm File Q39</em>.</p>',
    urdu_answer: 'ایک معیاری for لوپ کے ہیڈر میں عموماً 3 حصے (Initialization، Condition، اور Increment/Decrement) ہوتے ہیں۔'
  }
];

// 5 Short Questions (3 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is the difference between a while loop and a do-while loop (minimum number of executions)?',
    correct: `<p>The core differences between <code>while</code> and <code>do-while</code> loops lie in when the condition is tested and minimum execution guarantees:</p>
<ul>
  <li><strong><code>while</code> Loop (Pre-test):</strong> Evaluates its condition <em>before</em> entering the loop body. If the condition is initially false, the body runs <strong>0 times</strong>.</li>
  <li><strong><code>do-while</code> Loop (Post-test):</strong> Evaluates its condition <em>after</em> executing the loop body once. Therefore, it is guaranteed to execute <strong>at least 1 time</strong> regardless of whether the initial condition is true or false (and requires a trailing semicolon after <code>while (condition);</code>).</li>
</ul>`,
    explanation: '<p>Verified from CS201 Lecture 6 Handouts. Reference: <em>CS201 Student Exam Reports (09-12-2017)</em>, <em>Grand Quiz 2020 Q28</em>.</p>',
    urdu_answer: `while اور do-while لوپ میں فرق:
1. while (پری-ٹیسٹ لوپ): شرط لوپ کے جسم سے پہلے چیک ہوتی ہے؛ اگر شرط شروع میں ہی غلط ہو تو یہ 0 بار چلتا ہے۔
2. do-while (پوسٹ-ٹیسٹ لوپ): شرط لوپ کے جسم کے بعد چیک ہوتی ہے؛ اس لیے یہ کم از کم 1 بار ضرور چلتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain the difference between break and continue statements when used inside loops.',
    correct: `<p>Both <code>break</code> and <code>continue</code> alter normal sequential loop flow, but with opposite effects:</p>
<ul>
  <li><strong><code>break</code> Statement:</strong> Immediately terminates the entire enclosing loop and transfers control to the first statement <strong>after</strong> the loop.</li>
  <li><strong><code>continue</code> Statement:</strong> Skips only the remaining statements in the <strong>current iteration</strong> and jumps directly to the next iteration (increment/condition check).</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 6 Page 45</em> and <em>Midterm 2009 Q7</em>.</p>',
    urdu_answer: `لوپ میں break اور continue کا فرق:
1. break: پورے لوپ کو فوراً ختم کر دیتا ہے اور کنٹرول لوپ کے بعد والی اسٹیٹمنٹ پر منتقل ہو جاتا ہے۔
2. continue: صرف موجودہ چکر (Iteration) کی بقیہ اسٹیٹمنٹس کو چھوڑتا ہے اور اگلے چکر کے لیے لوپ کی شرط/انکریمنٹ پر چلا جاتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'What is the difference between a while loop and a for loop?',
    correct: `<p>While any <code>for</code> loop can be rewritten using <code>while</code>, each serves a distinct programming scenario:</p>
<ul>
  <li><strong><code>while</code> Loop:</strong> Best suited for <em>sentinel-controlled</em> or event-driven repetition where the exact number of iterations is <strong>unknown</strong> in advance and depends on a runtime condition. Initialization and counter updates are placed separately.</li>
  <li><strong><code>for</code> Loop:</strong> Best suited for <em>counter-controlled</em> repetition when the number of iterations is <strong>known</strong> beforehand. It consolidates initialization, condition check, and increment/decrement cleanly in a single header line.</li>
</ul>`,
    explanation: '<p>Appeared as 5-mark/3-mark subjective question in <em>CS201 Midterm Examination 2011 Q21</em> and <em>Midterm Fall 2008 Q21</em>.</p>',
    urdu_answer: `while اور for لوپ میں فرق:
1. while لوپ اس وقت بہتر ہوتا ہے جب چکروں کی تعداد پہلے سے معلوم نہ ہو اور لوپ کسی رن ٹائم شرط پر منحصر ہو۔
2. for لوپ اس وقت بہترین ہوتا ہے جب چکروں کی تعداد پہلے سے معلوم ہو؛ یہ انیشلائزیشن، شرط اور انکریمنٹ تینوں کو ایک ہی ہیڈر لائن میں سمیٹ لیتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ program:\n#include <iostream>\nusing namespace std;\nvoid MyFunc(int a) {\n    for (int i = 0; i < 5; i++) {\n        cout << a++;\n        continue;\n        cout << a++;\n    }\n}\nint main() {\n    int a = 0;\n    MyFunc(a);\n    return 0;\n}',
    correct: `<p><strong>Output: <code>01234</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>a</code> starts at <code>0</code> inside <code>MyFunc</code>, and the loop iterates 5 times (<code>i = 0, 1, 2, 3, 4</code>).</li>
  <li>In each pass, <code>cout &lt;&lt; a++;</code> prints the current value of <code>a</code> and increments <code>a</code> by 1.</li>
  <li>Immediately afterward, <code>continue;</code> skips the unreachable second <code>cout &lt;&lt; a++;</code> and jumps to <code>i++</code>.</li>
  <li>Successive iterations print <code>0</code>, <code>1</code>, <code>2</code>, <code>3</code>, and <code>4</code> without spaces.</li>
</ol>`,
    explanation: '<p>Traces <code>continue</code> skipping trailing statements inside a <code>for</code> loop. Reference: <em>Cleaned Notes Long Questions Q7</em>, <em>08-06-2026 Exam Report</em>.</p>',
    urdu_answer: 'لوپ 5 بار (i = 0 سے 4 تک) چلتا ہے۔ ہر چکر میں پہلا cout << a++ قیمت پرنٹ کر کے a کو بڑھاتا ہے، لیکن اس کے فوراً بعد continue آنے کی وجہ سے دوسرا cout << a++ ہر بار نظرانداز ہو جاتا ہے۔ لہٰذا آؤٹ پٹ 01234 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ code segment:\nfor (int i = 0; i < 10; ++i) {\n    cout << ++i;\n    break;\n}',
    correct: `<p><strong>Output: <code>1</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>i</code> is initialized to <code>0</code>; condition <code>0 &lt; 10</code> is true.</li>
  <li>Inside the body, <code>++i</code> pre-increments <code>i</code> from <code>0</code> to <code>1</code> and outputs <strong><code>1</code></strong>.</li>
  <li>The <code>break;</code> statement immediately exits the <code>for</code> loop after the very first iteration.</li>
</ol>`,
    explanation: '<p>Demonstrates pre-increment combined with immediate loop termination via <code>break</code>. Reference: <em>Cleaned Notes Section 4A</em>.</p>',
    urdu_answer: 'پہلے ہی چکر میں i = 0 ہے جو 10 سے چھوٹا ہے۔ باڈی میں ++i پہلے i کو بڑھا کر 1 کرتا ہے اور 1 پرنٹ ہوتا ہے، پھر break لوپ کو فوراً ختم کر دیتا ہے۔ نتیجہ 1 آئے گا۔',
    marks: 2,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 6
const longQuestions = [
  {
    stem: 'Write a complete C++ program using a do-while loop (for example, summing numbers entered by the user until 0 is entered).',
    correct: `<p>Complete sentinel-controlled summation program using a post-test <code>do-while</code> loop:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int number, sum = 0;

    do {
        cout &lt;&lt; "Enter a number (enter 0 to stop): ";
        cin &gt;&gt; number;
        sum += number;
    } while (number != 0);

    cout &lt;&lt; "Total Sum = " &lt;&lt; sum &lt;&lt; endl;
    return 0;
}</code></pre>
<p><strong>Why <code>do-while</code> fits here:</strong> Because the user must always be prompted for at least one input before checking whether the sentinel value <code>0</code> was entered, a post-test <code>do-while</code> loop ensures the input prompt executes at least once cleanly.</p>`,
    explanation: '<p>Practical 5-mark subjective programming question. Reference: <em>CS201 Midterm Fall 2017 (Amna Mughal Paper Report)</em>.</p>',
    urdu_answer: 'یہ پروگرام do-while لوپ کے ذریعے صارف سے کم از کم ایک بار نمبر لازمی ان پٹ لیتا ہے اور sum میں جمع کرتا رہتا ہے، جب تک صارف 0 درج کر کے لوپ ختم نہ کرے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Convert the following while loop into an equivalent for loop and explain how each loop expression maps:\nint i = 1;\nwhile (i <= h) {\n    cout << i * i;\n    i++;\n}',
    correct: `<p>Equivalent <code>for</code> loop:</p>
<pre><code>for (int i = 1; i &lt;= h; i++) {
    cout &lt;&lt; i * i;
}</code></pre>
<h3>Mapping of the Three <code>for</code> Header Expressions:</h3>
<ol>
  <li><strong>Initialization (<code>int i = 1;</code>):</strong> Replaces the variable declaration and initialization prior to the <code>while</code> keyword; runs once at loop entry.</li>
  <li><strong>Test Condition (<code>i &lt;= h;</code>):</strong> Replaces the <code>while (i &lt;= h)</code> condition; evaluated prior to every iteration.</li>
  <li><strong>Update / Increment (<code>i++</code>):</strong> Replaces the trailing counter update inside the <code>while</code> body; runs automatically after each pass through the loop body.</li>
</ol>`,
    explanation: '<p>Illustrates mechanical equivalence between <code>while</code> and <code>for</code> loops. Reference: <em>CS201 Midterm Paper 14 December 2019 Question 1</em>.</p>',
    urdu_answer: 'while لوپ کو for لوپ میں تبدیل کرنے پر تینوں حصے (int i = 1; i <= h; i++) یکجا ہو جاتے ہیں۔ انیشلائزیشن شروع میں ایک بار، شرط ہر چکر سے پہلے، اور انکریمنٹ ہر چکر کے آخر میں خودکار طریقے سے چلتا ہے۔',
    marks: 5,
    time: 5
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 6.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 6.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 6.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 6 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
