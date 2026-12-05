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

// 2. Create or fetch Lecture 8 for CS201
let lec8 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 8").get(cs201.id);
if (!lec8) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 8, ?)
  `).run(
    cs201.id,
    'Header Files, Preprocessor Directives, Macros, Identifier Scope & Static Variables'
  );
  lec8 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 8 with ID: ${lec8.id}`);
} else {
  console.log(`CS201 Lecture 8 found with ID: ${lec8.id}`);
}

const lId = lec8.id;

// 3. Clear existing questions for Lecture 8 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 8.`);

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

// 10 MCQs for CS201 Lecture 8
const mcqs = [
  {
    stem: 'In C/C++, #include is called a ______.',
    options: {
      a: 'Header file',
      b: 'Preprocessor Directive',
      c: 'Statement',
      d: 'Function'
    },
    correct: 'b',
    explanation: '<p><code>#include</code> is a <strong>Preprocessor Directive</strong> instructed to the preprocessor before actual compilation so that the contents of the specified header file are inserted into the source file. Appeared <strong>15+ times</strong> (<em>Moaaz Midterm Collection Q15</em>, <em>vuZs Papers Q15</em>, <em>Sadia Ali File Q15</em>).</p>',
    urdu_answer: 'C/C++ میں #include کو پری پروسیسر ڈائریکٹو (Preprocessor Directive) کہا جاتا ہے جو کمپائلیشن سے پہلے مطلوبہ ہیڈر فائل کو کوڈ میں شامل کرتا ہے۔'
  },
  {
    stem: 'Preprocessor program performs its function before the ______ phase takes place.',
    options: {
      a: 'Editing',
      b: 'Linking',
      c: 'Compiling',
      d: 'Loading'
    },
    correct: 'c',
    explanation: '<p>The preprocessor executes automatically prior to the <strong>Compiling</strong> phase, handling <code>#include</code> file inclusion, macro expansion (<code>#define</code>), and conditional compilation directives. Appeared <strong>18+ times</strong> (<em>Spring 2009 Q8</em>, <em>Spring 2010 Q2</em>, <em>Moaaz Solved Papers Q8</em>).</p>',
    urdu_answer: 'پری پروسیسر پروگرام اپنا کام کمپائلنگ (Compiling) کے مرحلے سے پہلے انجام دیتا ہے۔'
  },
  {
    stem: 'All preprocessor directives begin with which symbol?',
    options: {
      a: '<',
      b: '&&',
      c: '//',
      d: '# (Number / Sharp Sign)'
    },
    correct: 'd',
    explanation: '<p>Every preprocessor directive (such as <code>#include</code>, <code>#define</code>, <code>#undef</code>, <code>#ifdef</code>) must begin with the hash/number sign <strong><code>#</code></strong>. Reference: <em>CS201 Solved MCQs Collection Q59, Q61</em>.</p>',
    urdu_answer: 'تمام پری پروسیسر ڈائریکٹوز ہیش یا نمبر سائن (#) سے شروع ہوتے ہیں۔'
  },
  {
    stem: 'When including a header file using angle brackets #include <filename.h>, the compiler searches for the file in ______.',
    options: {
      a: 'Current working directory',
      b: 'Specific system include directory',
      c: 'Root folder',
      d: 'Desktop folder'
    },
    correct: 'b',
    explanation: '<p>Angle brackets (<code>&lt;filename.h&gt;</code>) instruct the preprocessor to search strictly in the standard <strong>Specific system include directory</strong> where built-in compiler headers reside. Reference: <em>Handouts / Past Paper MCQs</em>.</p>',
    urdu_answer: 'جب ہیڈر فائل کو اینگل بریکٹس <filename.h> میں لکھا جاتا ہے تو کمپائلر اسے مخصوص سسٹم انکلوڈ ڈائریکٹری (System include directory) میں تلاش کرتا ہے۔'
  },
  {
    stem: 'When a header file is enclosed in double quotes #include "myHeaderFile.h", the preprocessor searches for it in ______.',
    options: {
      a: 'System include directory',
      b: 'Current working directory',
      c: 'Operating System folder',
      d: 'Library directory'
    },
    correct: 'b',
    explanation: '<p>Double quotation marks (<code>"myHeaderFile.h"</code>) instruct the preprocessor to search first in the <strong>Current working directory</strong> alongside the project&rsquo;s source files before falling back to system directories. Reference: <em>Handouts / Past Paper MCQs</em>.</p>',
    urdu_answer: 'جب ہیڈر فائل کا نام ڈبل کوٹس ("myHeaderFile.h") میں لکھا جاتا ہے تو پری پروسیسر اسے موجودہ ورکنگ ڈائریکٹری (Current working directory) میں تلاش کرتا ہے۔'
  },
  {
    stem: 'A variable declared inside a function or code block has which scope?',
    options: {
      a: 'Global scope',
      b: 'Local scope',
      c: 'File scope',
      d: 'External scope'
    },
    correct: 'b',
    explanation: '<p>Variables declared inside a function body or enclosed <code>{ ... }</code> block have <strong>Local scope</strong> and are accessible only within that block or function. Reference: <em>CS201 Midterm Exam Spring 2026 Section A Q5</em>.</p>',
    urdu_answer: 'کسی فنکشن یا کوڈ بلاک کے اندر بنایا گیا ویری ایبل لوکل اسکوپ (Local scope) رکھتا ہے اور صرف اسی بلاک کے اندر قابلِ رسائی ہوتا ہے۔'
  },
  {
    stem: 'Global variables are declared ______.',
    options: {
      a: 'Inside main() function',
      b: 'Inside a for loop block',
      c: 'Outside the body of all functions',
      d: 'Inside a user-defined function'
    },
    correct: 'c',
    explanation: '<p><strong>Global variables</strong> have file scope and are declared <strong>outside the body of all functions</strong> (typically near the top of the file above <code>main()</code>). Reference: <em>vuZs Midterm Solved Papers Q17</em>.</p>',
    urdu_answer: 'گلوبل ویری ایبلز (Global variables) تمام فنکشنز کی باڈی سے باہر (پروگرام کے اوپری حصے میں) ڈیکلیئر کیے جاتے ہیں۔'
  },
  {
    stem: 'Which keyword is used to retain the value of a local variable between function calls?',
    options: {
      a: 'auto',
      b: 'extern',
      c: 'static',
      d: 'global'
    },
    correct: 'c',
    explanation: '<p>Declaring a local variable with the <strong><code>static</code></strong> keyword preserves its value in static memory between consecutive calls to the function. Reference: <em>CS201 Midterm Papers (Spring 2013 / Fall 2019)</em>.</p>',
    urdu_answer: 'کسی فنکشن کے بار بار کال ہونے کے دوران لوکل ویری ایبل کی قیمت محفوظ رکھنے کے لیے static کی ورڈ استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'A static local variable inside a function is created and initialized ______.',
    options: {
      a: 'Every time the function is called',
      b: 'Only once during the lifetime of the program',
      c: 'Whenever the function exits',
      d: 'Every time a loop runs'
    },
    correct: 'b',
    explanation: '<p>A <code>static</code> local variable is allocated and initialized <strong>only once during the lifetime of the program</strong>, retaining its updated state across subsequent function calls. Reference: <em>CS201 Current Midterm Paper Collection</em>.</p>',
    urdu_answer: 'فنکشن کے اندر static لوکل ویری ایبل پورے پروگرام کے دوران صرف ایک بار (Only once) بنتا اور انیشلائز ہوتا ہے اور اپنی قیمت برقرار رکھتا ہے۔'
  },
  {
    stem: 'To undefine a previously defined macro symbol, which directive is used?',
    options: {
      a: '#delete',
      b: '#remove',
      c: '#undef',
      d: '#clear'
    },
    correct: 'c',
    explanation: '<p>The <strong><code>#undef</code></strong> directive removes the current definition of a macro identifier previously created with <code>#define</code>. Reference: <em>CS201 Handouts / Past Paper Directives Section</em>.</p>',
    urdu_answer: 'پہلے سے تعریف شدہ میکرو علامت کو ختم (Undefine) کرنے کے لیے #undef ڈائریکٹو استعمال کیا جاتا ہے۔'
  }
];

// 7 Short Questions (5 Conceptual + 2 Output/Macro Tracing)
const shortQuestions = [
  {
    stem: 'What are Preprocessor Directives? Give examples.',
    correct: `<p><strong>Preprocessor Directives</strong> are special instructions beginning with the <code>#</code> symbol that are executed by the preprocessor <em>before</em> actual compilation starts. They transform source code text prior to compiler parsing (for instance, inserting header files or expanding macros).</p>
<p><strong>Examples:</strong></p>
<ul>
  <li><code>#include &lt;iostream.h&gt;</code> &mdash; includes standard input/output stream definitions.</li>
  <li><code>#define PI 3.1415926</code> &mdash; defines a symbolic constant macro.</li>
  <li><code>#undef PI</code> &mdash; undefines a previously defined macro symbol.</li>
</ul>`,
    explanation: '<p>Verified from CS201 Handouts and past papers. Reference: <em>CS201 Past Paper Collection Q15, Q16</em>.</p>',
    urdu_answer: 'پری پروسیسر ڈائریکٹوز (#) سے شروع ہونے والی خاص ہدایات ہیں جنہیں کمپائلیشن شروع ہونے سے پہلے پری پروسیسر چلاتا ہے تاکہ ہیڈر فائلیں شامل ہوں یا میکروز تبدیل ہوں۔ مثالیں: #include <iostream.h>، #define PI 3.1415926، اور #undef PI۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is the difference between #include <filename.h> and #include "filename.h"?',
    correct: `<p>Both forms instruct the preprocessor to include header file contents, but they differ in search location:</p>
<ol>
  <li><strong><code>#include &lt;filename.h&gt;</code> (Angle Brackets):</strong> Searches for the header file inside the compiler&rsquo;s <strong>standard system include directory</strong> (used for standard library headers like <code>iostream.h</code> and <code>stdlib.h</code>).</li>
  <li><strong><code>#include "filename.h"</code> (Double Quotes):</strong> Searches first in the <strong>current working directory</strong> where the project&rsquo;s own source files reside (used for programmer-defined custom header files).</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Handouts Pages 269&ndash;270</em>.</p>',
    urdu_answer: `#include <filename.h> اور #include "filename.h" میں فرق:
1. اینگل بریکٹس < >: پری پروسیسر کو معیاری سسٹم انکلوڈ ڈائریکٹری میں اسٹینڈرڈ لائبریری ہیڈر فائلیں تلاش کرنے کا حکم دیتی ہیں۔
2. ڈبل کوٹس " ": پری پروسیسر کو پہلے موجودہ ورکنگ ڈائریکٹری (پروجیکٹ فولڈر) میں صارف کی بنائی ہوئی ہیڈر فائل تلاش کرنے کی ہدایت دیتی ہیں۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'What are Global Variables? What are their advantages and disadvantages?',
    correct: `<p><strong>Global Variables</strong> are variables declared outside the body of all functions, giving them <strong>file scope</strong> so they are accessible throughout the entire source file.</p>
<ul>
  <li><strong>Advantage:</strong> Any function can read or modify them directly without needing to pass them repeatedly as function parameters.</li>
  <li><strong>Disadvantages:</strong> They remain allocated in memory for the entire lifetime of the program, and because any function can accidentally overwrite them, they reduce modularity and can introduce hard-to-trace logical bugs.</li>
</ul>`,
    explanation: '<p>Reference: <em>vuZs Midterm Solved Papers Q17</em>, <em>Aniqa Malik Paper Q17</em>.</p>',
    urdu_answer: 'گلوبل ویری ایبلز تمام فنکشنز سے باہر ڈیکلیئر ہوتے ہیں اور پورے پروگرام میں استعمال ہو سکتے ہیں۔ فائدہ: انہیں بار بار پیرامیٹر کے طور پر بھیجنا نہیں پڑتا۔ نقصان: یہ پروگرام کے اختتام تک میموری گھیرے رکھتے ہیں اور کوئی بھی فنکشن غلطی سے ان کی قیمت بدل کر پیچیدہ بگز پیدا کر سکتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Which variable will be used in an inner code block if variables with the same name are declared in both the outer and inner code blocks?',
    correct: `<p>The local variable declared inside the <strong>inner code block</strong> will be used.</p>
<p>In C++ block-level scope, declaring a variable with the same identifier inside an inner block <strong>shadows (hides)</strong> the outer variable for the duration of that inner block. Once control exits the inner block, the outer variable becomes visible again with its original value intact.</p>`,
    explanation: '<p>Demonstrates block-level local scope and variable shadowing. Reference: <em>vuZs Team (Aniqa Malik &amp; Tanzeela Naz) Midterm Paper 1 (2010) Q17</em>.</p>',
    urdu_answer: 'اگر بیرونی اور اندرونی دونوں کوڈ بلاکس میں ایک ہی نام کے ویری ایبلز ہوں تو اندرونی بلاک کے اندر اسی کا لوکل ویری ایبل (Inner variable) استعمال ہوگا اور بیرونی ویری ایبل عارضی طور پر چھپ (Shadow) جائے گا۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'Why is it necessary to enclose parameters in parentheses when defining parameterized macros?',
    correct: `<p>Macros perform blind <strong>textual substitution</strong> during preprocessing before the compiler evaluates operator precedence. Omitting parentheses can break intended arithmetic grouping when compound expressions are passed as arguments.</p>
<p><strong>Example:</strong></p>
<ul>
  <li>Without parentheses: <code>#define square(x) x * x</code> expands <code>square(i + j)</code> to <code>i + j * i + j</code>, which evaluates <code>j * i</code> first due to multiplication precedence.</li>
  <li>With parentheses: <code>#define square(x) ((x) * (x))</code> expands to <code>((i + j) * (i + j))</code>, preserving the exact intended grouping.</li>
</ul>`,
    explanation: '<p>Reference: <em>CS201 Handouts Pages 276&ndash;277</em>.</p>',
    urdu_answer: 'میکرو کمپائلیشن سے پہلے محض ٹیکسٹ کی تبدیلی (Text substitution) کرتا ہے۔ اگر پیرامیٹر کے گرد قوسین () نہ لگائی جائیں تو آپریٹرز کی ترجیح بدلنے سے غلط حساب لگ سکتا ہے؛ مثلاً #define square(x) x * x میں square(i + j) پھیل کر i + j * i + j بن جاتا ہے، جبکہ ((x)*(x)) درست نتیجہ دیتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What will be the output if func1() and func2() are each called three times?\nvoid func1() {\n    int x = 0;\n    x++;\n    cout << x << endl;\n}\nvoid func2() {\n    static int x = 0;\n    x++;\n    cout << x << endl;\n}\nint main() {\n    func1(); func1(); func1();\n    func2(); func2(); func2();\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>1
1
1
1
2
3</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>func1()</code> uses an automatic local variable <code>int x = 0;</code>, so each call creates a fresh <code>x = 0</code>, increments it to <code>1</code>, and prints <code>1</code> (three times).</li>
  <li><code>func2()</code> uses <code>static int x = 0;</code>, which is initialized <strong>only once</strong> and persists across calls: call 1 prints <code>1</code>, call 2 increments to and prints <code>2</code>, and call 3 increments to and prints <code>3</code>.</li>
</ol>`,
    explanation: '<p>Compares automatic vs. <code>static</code> local variable lifetimes across repeated calls. Reference: <em>CS201 Solved Midterm Subjective Questions Q3 (Page 201)</em>.</p>',
    urdu_answer: 'func1() میں عام لوکل ویری ایبل x ہر کال پر دوبارہ 0 سے شروع ہو کر 1 پرنٹ کرتا ہے (تین بار 1)۔ جبکہ func2() میں static ویری ایبل صرف ایک بار 0 پر سیٹ ہوتا ہے اور پچھلی قیمت محفوظ رکھتے ہوئے بالترتیب 1، 2، اور 3 پرنٹ کرتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Given #define sum(a,b) a+b, what is the value evaluated by sum(3+1, 2)?',
    correct: `<p><strong>Result: <code>6</code></strong></p>
<p><strong>Step-by-Step Expansion:</strong></p>
<ol>
  <li>The preprocessor replaces parameter <code>a</code> literally with <code>3+1</code> and <code>b</code> with <code>2</code>.</li>
  <li><code>sum(3+1, 2)</code> expands directly to <code>3 + 1 + 2</code>.</li>
  <li>Evaluating left-to-right yields <strong><code>6</code></strong>.</li>
</ol>`,
    explanation: '<p>Demonstrates preprocessor macro argument substitution. Reference: <em>CS201 Solved MCQs Question 74 (Page 219)</em>.</p>',
    urdu_answer: 'پری پروسیسر میکرو #define sum(a,b) a+b میں a کی جگہ 3+1 اور b کی جگہ 2 رکھ دیتا ہے، جس سے 3 + 1 + 2 بنتا ہے اور مجموعی نتیجہ 6 حاصل ہوتا ہے۔',
    marks: 2,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 8
const longQuestions = [
  {
    stem: 'Explain the static keyword when used for local variables inside a function. How does it differ from automatic local variables?',
    correct: `<p>Declaring a local variable inside a function with the <code>static</code> keyword (e.g., <code>static int count = 0;</code>) changes its storage duration while keeping its visibility local:</p>
<ol>
  <li><strong>Lifetime:</strong> Unlike an automatic local variable (created on the stack per call and destroyed on return), a <code>static</code> local variable is allocated in static memory and initialized <strong>only once</strong> during program execution, persisting until the program terminates.</li>
  <li><strong>State Preservation:</strong> When the function exits, a <code>static</code> local variable is <strong>not destroyed</strong>; it retains its most recent value for subsequent invocations of that function.</li>
  <li><strong>Scope:</strong> Unlike global variables, its scope remains strictly <strong>local</strong> to the enclosing function or block; external functions cannot directly access or corrupt it.</li>
</ol>`,
    explanation: '<p>Appeared <strong>10+ times</strong> across midterms (<em>Spring 2013 Paper Q4</em>, <em>Fall 2014 Paper Q4</em>, <em>Handouts</em>).</p>',
    urdu_answer: `فنکشن کے اندر static لوکل ویری ایبل کی خصوصیات اور عام (Automatic) لوکل ویری ایبل سے فرق:
1. مدتِ حیات (Lifetime): static ویری ایبل پورے پروگرام کے دوران صرف ایک بار میموری میں بنتا اور انیشلائز ہوتا ہے اور پروگرام ختم ہونے تک باقی رہتا ہے، جبکہ عام لوکل ویری ایبل ہر فنکشن کال پر نیا بنتا اور واپسی پر ختم ہو جاتا ہے۔
2. قیمت کا تحفظ: فنکشن سے باہر نکلتے وقت static ویری ایبل اپنی آخری قیمت ضائع نہیں کرتا بلکہ اگلی کال کے لیے محفوظ رکھتا ہے۔
3. اسکوپ (Scope): گلوبل ویری ایبل کے برعکس اس کا دائرہ کار صرف اپنے فنکشن تک محدود رہتا ہے، باہر سے کوئی اسے تبدیل نہیں کر سکتا۔`,
    marks: 5,
    time: 5
  },
  {
    stem: 'Compare Macros and Inline Functions in C++.',
    correct: `<p>While both parameterized macros and <code>inline</code> functions can reduce function-call overhead, they operate at different compiler stages and exhibit crucial safety differences:</p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Feature</th>
      <th>Parameterized Macro</th>
      <th>Inline Function</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Processing Phase</strong></td>
      <td>Expanded by the <strong>Preprocessor</strong> before compilation via blind textual substitution.</td>
      <td>Compiled directly by the <strong>Compiler</strong> with optional call-site code substitution.</td>
    </tr>
    <tr>
      <td><strong>Type Checking</strong></td>
      <td>Performs <strong>no data type checking</strong> on parameters or return values.</td>
      <td>Enforces strict compile-time <strong>data type checking</strong>.</td>
    </tr>
    <tr>
      <td><strong>Side-Effects</strong></td>
      <td>Prone to subtle double-evaluation bugs with <code>++</code>/<code>--</code> (e.g., <code>MAX(x++, y++)</code>).</td>
      <td>Safe from double-evaluation side-effects; arguments are evaluated once.</td>
    </tr>
    <tr>
      <td><strong>Syntax Rules</strong></td>
      <td>Begins with <code>#define</code> and omits trailing semicolons; requires defensive parentheses.</td>
      <td>Uses the <code>inline</code> keyword and obeys standard C++ function syntax and scope rules.</td>
    </tr>
  </tbody>
</table>`,
    explanation: '<p>Verified from <em>CS201 Handouts Pages 276&ndash;280</em> and <em>Midterm Past Paper Question Q5</em>.</p>',
    urdu_answer: `میکروز اور ان لائن فنکشنز میں تقابلی فرق:
1. پروسیسنگ کا مرحلہ: میکرو کو پری پروسیسر کمپائلیشن سے پہلے سادہ ٹیکسٹ کے طور پر تبدیل کرتا ہے، جبکہ ان لائن فنکشن کو خود کمپائلر سنبھالتا ہے۔
2. ٹائپ چیکنگ: میکروز ڈیٹا ٹائپس کی کوئی جانچ نہیں کرتے، جبکہ ان لائن فنکشنز سختی سے ڈیٹا ٹائپ چیک کرتے ہیں۔
3. سائیڈ ایفیکٹس: میکروز میں انکریمنٹ (++) کے ساتھ قیمت دو بار بڑھنے کا خطرہ رہتا ہے، جبکہ ان لائن فنکشن اس خامی سے محفوظ رہتا ہے۔
4. سنٹیکس: میکرو #define سے شروع ہوتا ہے اور آخر میں سیمی کولن نہیں آتا، جبکہ ان لائن فنکشن C++ کے معیاری قواعد پر چلتا ہے۔`,
    marks: 5,
    time: 5
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 8.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 8.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 8.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 8 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
