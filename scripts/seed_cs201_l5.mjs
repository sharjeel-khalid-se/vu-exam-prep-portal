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

// 2. Create or fetch Lecture 5 for CS201
let lec5 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 5").get(cs201.id);
if (!lec5) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 5, ?)
  `).run(
    cs201.id,
    'Flowcharts, Repetition Structures, while Loop, and Increment/Decrement Operators'
  );
  lec5 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 5 with ID: ${lec5.id}`);
} else {
  console.log(`CS201 Lecture 5 found with ID: ${lec5.id}`);
}

const lId = lec5.id;

// 3. Clear existing questions for Lecture 5 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 5.`);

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

// 8 MCQs for CS201 Lecture 5
const mcqs = [
  {
    stem: 'In a flowchart, which symbol represents a process?',
    options: {
      a: 'Oval',
      b: 'Diamond',
      c: 'Rectangle',
      d: 'Parallelogram'
    },
    correct: 'c',
    explanation: '<p>In standard flowchart notation, a <strong>Rectangle</strong> represents a processing step, computation, or variable assignment. Appeared <strong>15+ times</strong> (e.g., <em>Midterm Exam Spring 2026 Q2</em>, <em>Spring 2009 Q3</em>, <em>Moaaz Midterm Collection Q3</em>).</p>',
    urdu_answer: 'فلو چارٹ میں کسی عمل، حساب کتاب یا پروسیسنگ (Process) کو ظاہر کرنے کے لیے مستطیل (Rectangle) کی علامت استعمال کی جاتی ہے۔'
  },
  {
    stem: 'In a flowchart, flow of control is represented by ______.',
    options: {
      a: 'Rectangle',
      b: 'Circle',
      c: 'Diamond',
      d: 'Arrow'
    },
    correct: 'd',
    explanation: '<p>Directional <strong>Arrows</strong> (flow lines) connect flowchart symbols and show the sequence and flow of program execution control. Appeared <strong>6+ times</strong> (<em>Waqar Siddhu Midterm Collection Q2</em>, <em>Moaaz Midterm Collection Q2</em>).</p>',
    urdu_answer: 'فلو چارٹ میں کنٹرول کے بہاؤ (Flow of control) کی سمت کو تیر کے نشان (Arrow) سے ظاہر کیا جاتا ہے۔'
  },
  {
    stem: 'The statement i++ is equivalent to ______.',
    options: {
      a: 'i = i + 1',
      b: 'i = i - 1',
      c: 'i = i * 2',
      d: 'i = i / 2'
    },
    correct: 'a',
    explanation: '<p>The post-increment operator <code>++</code> increases the stored value of variable <code>i</code> by 1, making <code>i++</code> equivalent in effect to <code>i = i + 1</code>. Reference: <em>Spring 2026 Midterm Exam Section A Q3</em>.</p>',
    urdu_answer: 'اسٹیٹمنٹ i++ ویری ایبل i کی قیمت میں 1 کا اضافہ کرتی ہے، جو کہ i = i + 1 کے برابر ہے۔'
  },
  {
    stem: 'The operators ++ and -- are used to increment or decrement the value of a variable by ______.',
    options: {
      a: '3',
      b: '2',
      c: '1',
      d: '4'
    },
    correct: 'c',
    explanation: '<p>The unary increment (<code>++</code>) and decrement (<code>--</code>) operators always add or subtract exactly <strong>1</strong> from their operand. Appeared <strong>10+ times</strong> (<em>Waqar Siddhu Midterm Collection Q1</em>).</p>',
    urdu_answer: 'انکریمنٹ (++) اور ڈیکریمنٹ (--) آپریٹرز کسی ویری ایبل کی قیمت میں ہمیشہ 1 کا اضافہ یا کمی کرتے ہیں۔'
  },
  {
    stem: 'A while loop may execute ______ or more times.',
    options: {
      a: 'Three',
      b: 'Zero',
      c: 'Two',
      d: 'One'
    },
    correct: 'b',
    explanation: '<p>Because <code>while</code> is a <strong>pre-test (entry-controlled)</strong> loop, its condition is checked before entering the body. If the condition is initially false, the loop executes <strong>Zero</strong> times. Appeared <strong>12+ times</strong> (<em>Spring 2009 Q10</em>, <em>Waqar Siddhu Midterm Collection Q9</em>).</p>',
    urdu_answer: 'چونکہ while لوپ میں شرط جسم (Body) سے پہلے چیک ہوتی ہے، اس لیے اگر پہلی ہی بار شرط غلط ہو تو یہ صفر (Zero) یا اس سے زیادہ بار چل سکتا ہے۔'
  },
  {
    stem: 'In a while loop, the loop counter variable must be initialized ______.',
    options: {
      a: 'Within the loop',
      b: 'Before entering the loop',
      c: 'At the end of the loop',
      d: 'None of the given options'
    },
    correct: 'b',
    explanation: '<p>In a <code>while</code> loop, the condition is evaluated at the very start of the first iteration, so the loop control/counter variable must be initialized <strong>before entering the loop</strong>. Appeared <strong>8+ times</strong> (<em>CS201 Midterm Solved Papers Q3</em>).</p>',
    urdu_answer: 'while لوپ میں کاؤنٹر ویری ایبل کو لوپ میں داخل ہونے سے پہلے (Before entering the loop) انیشلائز کرنا ضروری ہوتا ہے کیونکہ شرط شروع میں ہی جانچی جاتی ہے۔'
  },
  {
    stem: 'What\'s wrong with this while loop: while ((i < 10) && (i > 24))?',
    options: {
      a: 'The logical operator && cannot be used in a test condition',
      b: 'The while loop is an exit-condition loop',
      c: 'The test condition is always true',
      d: 'The test condition is always false'
    },
    correct: 'd',
    explanation: '<p>No number can simultaneously be strictly less than 10 and strictly greater than 24; therefore, <code>(i &lt; 10) &amp;&amp; (i &gt; 24)</code> is logically impossible and <strong>the test condition is always false</strong>, meaning the loop body never executes. Appeared <strong>8+ times</strong> (<em>Waqar Siddhu Midterm Collection Q2</em>, <em>Moaaz Midterm Collection Q10</em>).</p>',
    urdu_answer: 'کوئی بھی عدد ایک ہی وقت میں 10 سے چھوٹا اور 24 سے بڑا نہیں ہو سکتا، اس لیے اس لوپ کی شرط ہمیشہ غلط (Always false) رہے گی اور لوپ کبھی نہیں چلے گا۔'
  },
  {
    stem: 'For which values of the integer integer_value will the following code become an infinite loop?\nint number = 1;\nwhile (true) {\n    cout << number;\n    if (number == 3) break;\n    number += integer_value;\n}',
    options: {
      a: 'Any number other than 1 or 2',
      b: 'Only 0',
      c: 'Only 1',
      d: 'Only 2'
    },
    correct: 'b',
    explanation: '<p>If <code>integer_value</code> is <strong><code>0</code></strong>, <code>number</code> remains <code>1</code> forever, so <code>if (number == 3) break;</code> is never satisfied and the loop runs infinitely. (With <code>1</code>, <code>number</code> goes 1&rarr;2&rarr;3 and breaks; with <code>2</code>, <code>number</code> goes 1&rarr;3 and breaks.) Appeared <strong>10+ times</strong> (<em>Midterm 2009 Q5</em>, <em>Sadia Ali Midterm File Q5</em>).</p>',
    urdu_answer: 'اگر integer_value کی قیمت 0 ہو تو number ہمیشہ 1 ہی رہے گا، کبھی 3 کے برابر نہیں ہوگا اور break نہ چلنے کی وجہ سے لوپ لامحدود (Infinite) ہو جائے گا۔'
  }
];

// 6 Short Questions (3 Conceptual + 3 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is the difference between pre-increment (++x) and post-increment (x++) operators?',
    correct: `<p>Both <code>++x</code> and <code>x++</code> add <code>1</code> to variable <code>x</code>, but they differ in <strong>when</strong> the updated value is supplied to an enclosing expression:</p>
<ul>
  <li><strong>Pre-increment (<code>++x</code>):</strong> Increments the value of <code>x</code> by 1 <strong>first</strong>, and then uses/returns the newly incremented value in the expression.</li>
  <li><strong>Post-increment (<code>x++</code>):</strong> Uses the <strong>original (current)</strong> value of <code>x</code> in the expression first, and increments <code>x</code> by 1 afterward.</li>
</ul>`,
    explanation: '<p>Verified from CS201 Lecture 5 Handouts. Reference: <em>Spring 2013 Midterm Subjective Question Q1</em>.</p>',
    urdu_answer: `پری-انکریمنٹ (++x) اور پوسٹ-انکریمنٹ (x++) میں فرق:
1. پری-انکریمنٹ (++x): پہلے ویری ایبل x کی قیمت میں 1 کا اضافہ کرتا ہے اور پھر نئی قیمت کو ایکسپریشن میں استعمال کرتا ہے۔
2. پوسٹ-انکریمنٹ (x++): پہلے x کی موجودہ قیمت کو ایکسپریشن میں استعمال کرتا ہے اور بعد میں اس کی قیمت میں 1 کا اضافہ کرتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Describe standard flowchart symbols and their functions.',
    correct: `<p>Standard graphical symbols used in structured flowcharts include:</p>
<ol>
  <li><strong>Oval (Terminal):</strong> Marks the <em>Start</em> or <em>Stop/Exit</em> point of a flowchart.</li>
  <li><strong>Rectangle (Process):</strong> Represents computations, arithmetic operations, or variable assignments.</li>
  <li><strong>Parallelogram (Input/Output):</strong> Denotes reading user input (<code>cin</code>) or displaying program output (<code>cout</code>).</li>
  <li><strong>Diamond (Decision):</strong> Represents conditional branching (e.g., <code>if</code> conditions or <code>while</code> loop test conditions with True/False branches).</li>
  <li><strong>Arrow (Flow Line):</strong> Connects symbols and indicates the direction of execution flow.</li>
  <li><strong>Circle (Connector):</strong> Links separated parts of a complex flowchart cleanly.</li>
</ol>`,
    explanation: '<p>Verified from CS201 Lecture 5 Handouts on flowchart components. Reference: <em>CS201 Midterm Past Papers Flowchart Topics</em>.</p>',
    urdu_answer: `فلو چارٹ کی بنیادی علامات اور ان کے افعال:
1. اوول (Oval): پروگرام کے آغاز (Start) یا اختتام (Stop) کو ظاہر کرتا ہے۔
2. مستطیل (Rectangle): حساب کتاب، پروسیسنگ یا اسائنمنٹ کو ظاہر کرتا ہے۔
3. متوازی الاضلاع (Parallelogram): ان پٹ (cin) یا آؤٹ پٹ (cout) کو ظاہر کرتا ہے۔
4. ڈائمنڈ (Diamond): شرط یا فیصلہ سازی (if یا while کنڈیشن) کو ظاہر کرتا ہے۔
5. تیر (Arrow): پروگرام کے بہاؤ کی سمت دکھاتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Convert the following while loop into an equivalent for loop:\nint i = 1;\nwhile (i <= h) {\n    cout << i * i;\n    i++;\n}',
    correct: `<p>Equivalent <code>for</code> loop consolidating initialization, condition check, and counter update in the loop header:</p>
<pre><code>for (int i = 1; i &lt;= h; i++) {
    cout &lt;&lt; i * i;
}</code></pre>`,
    explanation: '<p>Maps the initialization (<code>int i = 1</code>), test condition (<code>i &lt;= h</code>), and increment (<code>i++</code>) of a <code>while</code> loop directly into a <code>for</code> loop header. Reference: <em>CS201 Midterm Fall 2019 Question 1</em>.</p>',
    urdu_answer: 'while لوپ کو for لوپ میں تبدیل کرنے کے لیے انیشلائزیشن (int i = 1)، شرط (i <= h) اور انکریمنٹ (i++) کو for کی قوسین میں اکٹھا لکھ دیا جاتا ہے: for (int i = 1; i <= h; i++) { cout << i * i; }۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ code segment:\nint main() {\n    int num = 0;\n    while (num <= 3) {\n        if (num % 3 == 0)\n            cout << num * 3;\n        num++;\n    }\n    return 0;\n}',
    correct: `<p><strong>Output: <code>09</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>num = 0</code>: <code>0 &lt;= 3</code> (True). <code>0 % 3 == 0</code> (True) &rarr; prints <code>0 * 3 = <strong>0</strong></code>. <code>num</code> becomes <code>1</code>.</li>
  <li><code>num = 1</code>: <code>1 &lt;= 3</code> (True). <code>1 % 3 == 1</code> (False) &rarr; nothing printed. <code>num</code> becomes <code>2</code>.</li>
  <li><code>num = 2</code>: <code>2 &lt;= 3</code> (True). <code>2 % 3 == 2</code> (False) &rarr; nothing printed. <code>num</code> becomes <code>3</code>.</li>
  <li><code>num = 3</code>: <code>3 &lt;= 3</code> (True). <code>3 % 3 == 0</code> (True) &rarr; prints <code>3 * 3 = <strong>9</strong></code>. <code>num</code> becomes <code>4</code>.</li>
  <li><code>num = 4</code>: <code>4 &lt;= 3</code> (False) &rarr; loop terminates.</li>
</ol>`,
    explanation: '<p>Traces <code>while</code> loop iterations combined with a modulus filter condition. Reference: <em>Spring 2026 Midterm Cleaned Notes Short Question Q2</em>, <em>Usman &amp; Saqib Fareed Exam Reports</em>.</p>',
    urdu_answer: 'مرحلہ وار نتیجہ: num = 0 پر 0 % 3 == 0 درست ہے لہٰذا 0 * 3 = 0 پرنٹ ہوگا۔ 1 اور 2 پر شرط غلط رہتی ہے۔ num = 3 پر 3 % 3 == 0 دوبارہ درست ہوتا ہے لہٰذا 3 * 3 = 9 پرنٹ ہوتا ہے۔ بغیر اسپیس کے آؤٹ پٹ 09 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ code segment:\nint a = 3;\nint b = a++;\ncout << "a = " << a << " ";\ncout << "b = " << b;',
    correct: `<p><strong>Output:</strong></p>
<pre><code>a = 4 b = 3</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>a</code> is initialized to <code>3</code>.</li>
  <li><code>int b = a++;</code> uses post-increment: the current value of <code>a</code> (<code>3</code>) is assigned to <code>b</code> first, and then <code>a</code> is incremented to <code>4</code>.</li>
  <li><code>cout</code> prints <code>a = 4</code> followed by <code>b = 3</code>.</li>
</ol>`,
    explanation: '<p>Demonstrates post-increment assignment semantics. Reference: <em>CS201 Midterm Solved Subjective Papers Q20</em>.</p>',
    urdu_answer: 'پوسٹ-انکریمنٹ (a++) کی وجہ سے پہلے a کی موجودہ قیمت 3 ویری ایبل b میں محفوظ ہوتی ہے، اور اس کے بعد a بڑھ کر 4 ہو جاتا ہے۔ اس لیے آؤٹ پٹ a = 4 b = 3 آئے گا۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'Find the output of the following C++ code segment:\nint i = 0;\nwhile (i < 5) {\n    cout << ++i << " ";\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>1 2 3 4 5 </code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>i = 0</code>: <code>0 &lt; 5</code> (True) &rarr; <code>++i</code> increments <code>i</code> to <code>1</code> and prints <code>1 </code>.</li>
  <li><code>i = 1</code>: <code>1 &lt; 5</code> (True) &rarr; <code>++i</code> increments <code>i</code> to <code>2</code> and prints <code>2 </code>.</li>
  <li><code>i = 2</code>: <code>2 &lt; 5</code> (True) &rarr; <code>++i</code> increments <code>i</code> to <code>3</code> and prints <code>3 </code>.</li>
  <li><code>i = 3</code>: <code>3 &lt; 5</code> (True) &rarr; <code>++i</code> increments <code>i</code> to <code>4</code> and prints <code>4 </code>.</li>
  <li><code>i = 4</code>: <code>4 &lt; 5</code> (True) &rarr; <code>++i</code> increments <code>i</code> to <code>5</code> and prints <code>5 </code>.</li>
  <li><code>i = 5</code>: <code>5 &lt; 5</code> (False) &rarr; loop terminates.</li>
</ol>`,
    explanation: '<p>Demonstrates pre-increment inside a <code>while</code> loop output expression. Reference: <em>CS201 Midterm Output Questions Collection</em>.</p>',
    urdu_answer: 'لوپ کے اندر پری-انکریمنٹ (++i) استعمال ہوا ہے، اس لیے ہر چکر میں پہلے i کی قیمت میں 1 کا اضافہ ہوگا اور پھر وہ پرنٹ ہوگی۔ i = 0 سے شروع ہو کر شرط i < 5 تک 1 2 3 4 5 پرنٹ ہوگا۔',
    marks: 2,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 5
const longQuestions = [
  {
    stem: 'Write a complete C++ program that takes a positive integer from the user and displays its factorial using a while loop.',
    correct: `<p>Complete C++ program computing $n!$ iteratively with a <code>while</code> loop:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int num, fact = 1;
    int i = 1;

    cout &lt;&lt; "Enter a positive integer: ";
    cin &gt;&gt; num;

    while (i &lt;= num) {
        fact = fact * i;
        i = i + 1;
    }

    cout &lt;&lt; "Factorial of " &lt;&lt; num &lt;&lt; " = " &lt;&lt; fact;

    return 0;
}</code></pre>
<p><strong>Logic Note:</strong> <code>fact</code> is initialized to <code>1</code> (multiplicative identity, so $0! = 1$ also works naturally because the <code>while</code> loop executes 0 times when <code>num = 0</code>), and counter <code>i</code> runs from <code>1</code> up to <code>num</code>.</p>`,
    explanation: '<p>Appeared <strong>12+ times</strong> across past papers (<em>Midterm Spring 2026 Q1</em>, <em>01-06-2026 Usman Exam Report</em>, <em>04-06-2026 Ayma Amjad Report</em>).</p>',
    urdu_answer: 'فیکٹوریل نکالنے کے لیے fact اور i کو 1 سے شروع کیا جاتا ہے۔ while (i <= num) لوپ میں ہر بار fact = fact * i اور i = i + 1 چلتا ہے، اور لوپ ختم ہونے پر حاصل شدہ فیکٹوریل اسکرین پر دکھایا جاتا ہے۔ اگر صارف 0 دے تو لوپ 0 بار چلے گا اور جواب خود بخود 1 رہے گا۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Explain the rules for constructing structured flowcharts and describe how a while loop is drawn in a flowchart.',
    correct: `<p>Structured flowcharting enforces disciplined control flow so algorithms remain readable and free of tangled jumps:</p>
<h3>1. Structured Flowchart Rules</h3>
<ol>
  <li><strong>Single-Entry / Single-Exit Principle:</strong> Every flowchart module and control construct must have exactly <strong>one entry point</strong> and <strong>one exit point</strong>.</li>
  <li><strong>Sequential Decomposition:</strong> Any process rectangle may be replaced by two or more sequential process rectangles connected in series.</li>
  <li><strong>Structured Substitution:</strong> Any process rectangle may be replaced by a structured control construct (such as an <code>if-else</code> selection or a <code>while</code> repetition structure).</li>
</ol>
<h3>2. Drawing a <code>while</code> Loop in a Flowchart</h3>
<ol>
  <li>Draw a process rectangle labeled <code>while</code> (entry point of the construct, after initializing the loop counter).</li>
  <li>Draw a flow line downward to a <strong>Diamond</strong> (decision symbol) containing the loop test condition.</li>
  <li><strong>True Branch:</strong> Leaves downward from the diamond, passes sequentially through the loop body process rectangles (including counter update), and loops back upward to the entry point before the diamond to re-test the condition.</li>
  <li><strong>False Branch:</strong> Exits to the right of the diamond, bypassing the loop body and continuing to the single exit point once the condition becomes false.</li>
</ol>`,
    explanation: '<p>Verified directly from <em>CS201 Handouts Lecture 5 (Pages 50&ndash;52)</em>.</p>',
    urdu_answer: `اسٹرکچرڈ فلو چارٹ کے اصول اور while لوپ کی بناوٹ:
1. بنیادی اصول: ہر فلو چارٹ ماڈیول کا صرف ایک داخلی راستہ (Single entry) اور ایک خارجی راستہ (Single exit) ہونا چاہیے؛ کسی بھی پروسیس باکس کو تسلسل یا if-else / while جیسے اسٹرکچر سے بدلا جا سکتا ہے۔
2. while لوپ کا فلو چارٹ: کاؤنٹر کو شروع کرنے کے بعد ڈائمنڈ میں لوپ کی شرط لکھی جاتی ہے۔ True والی شاخ نیچے لوپ کے باڈی باکسز سے گزر کر واپس ڈائمنڈ کے اوپر لوٹتی ہے، جبکہ False والی شاخ دائیں طرف نکل کر لوپ کو ختم کر دیتی ہے۔`,
    marks: 5,
    time: 5
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 5.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 5.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 5.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 5 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
