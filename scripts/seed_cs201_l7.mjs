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

// 2. Create or fetch Lecture 7 for CS201
let lec7 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 7").get(cs201.id);
if (!lec7) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 7, ?)
  `).run(
    cs201.id,
    'Functions: Prototypes, Definitions, Calling Mechanics, Return Values & Call by Value/Reference'
  );
  lec7 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 7 with ID: ${lec7.id}`);
} else {
  console.log(`CS201 Lecture 7 found with ID: ${lec7.id}`);
}

const lId = lec7.id;

// 3. Clear existing questions for Lecture 7 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 7.`);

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

// 11 MCQs for CS201 Lecture 7
const mcqs = [
  {
    stem: 'When a call to a function statement is encountered, the control transfers to its ______.',
    options: {
      a: 'Prototype',
      b: 'Definition',
      c: 'Declaration',
      d: 'Header file'
    },
    correct: 'b',
    explanation: '<p>When a function is called, program execution pauses at the call site and control jumps directly to the function&rsquo;s <strong>Definition</strong> (body) to execute its statements. Appeared <strong>15+ times</strong> (<em>Midterm Exam 2007 Q7</em>, <em>Midterm 2010 Q7</em>, <em>Moaaz Solved Papers Q7</em>).</p>',
    urdu_answer: 'جب پروگرام میں کسی فنکشن کو کال کیا جاتا ہے تو کنٹرول اس فنکشن کی ڈیفینیشن (Definition / باڈی) پر منتقل ہو جاتا ہے۔'
  },
  {
    stem: 'When a function finishes its execution, control returns to ______.',
    options: {
      a: 'Its Prototype',
      b: 'Its Definition',
      c: 'The statement following the function call',
      d: 'The top of the program'
    },
    correct: 'c',
    explanation: '<p>Upon completing execution (or encountering a <code>return</code> statement), a function returns control back to <strong>the statement immediately following the function call</strong> in the caller. Appeared <strong>10+ times</strong> (<em>Moaaz Midterm File Q14</em>, <em>Zeshan Khalid Paper Q14</em>).</p>',
    urdu_answer: 'جب کوئی فنکشن اپنا کام مکمل کر لیتا ہے تو کنٹرول واپس فنکشن کال کے فوراً بعد والی اسٹیٹمنٹ پر لوٹ آتا ہے۔'
  },
  {
    stem: 'A function must always return a value.',
    options: {
      a: 'True',
      b: 'False'
    },
    correct: 'b',
    explanation: '<p><strong>False</strong>. Functions declared with the <code>void</code> return type perform actions without returning any value to the caller. Appeared <strong>12+ times</strong> (<em>Aniqa Malik &amp; Tanzeela Naz Midterm Paper Q14</em>, <em>Moaaz Midterm Collection Q14</em>).</p>',
    urdu_answer: 'یہ بیان غلط (False) ہے؛ void ریٹرن ٹائپ والے فنکشنز کوئی قیمت واپس (Return) نہیں کرتے۔'
  },
  {
    stem: 'The data type before a function name represents its ______.',
    options: {
      a: 'Return Type',
      b: 'Function data',
      c: 'Function arguments',
      d: 'Function name'
    },
    correct: 'a',
    explanation: '<p>In both function prototypes and function headers, the data type written immediately before the function name specifies its <strong>Return Type</strong> (the type of value sent back to the caller, or <code>void</code>). Appeared <strong>10+ times</strong> (<em>Midterm Session 2 Q5</em>, <em>Moaaz Midterm Collection Q5</em>).</p>',
    urdu_answer: 'فنکشن کے نام سے پہلے لکھی گئی ڈیٹا ٹائپ اس فنکشن کی ریٹرن ٹائپ (Return Type) کو ظاہر کرتی ہے یعنی وہ کس قسم کا نتیجہ واپس کرے گا۔'
  },
  {
    stem: 'Default mechanism of function calling in case of simple variables is ______.',
    options: {
      a: 'Call by reference',
      b: 'Call by value',
      c: 'Call by address',
      d: 'Call by pointer'
    },
    correct: 'b',
    explanation: '<p>By default in C/C++, scalar/ordinary variables (such as <code>int</code>, <code>float</code>, and <code>char</code>) are passed using <strong>Call by value</strong>. Appeared <strong>18+ times</strong> (<em>vuZs Solved Papers Q8</em>, <em>Sadia Ali Midterm File Q102</em>).</p>',
    urdu_answer: 'سادہ ویری ایبلز (جیسے int، float) کو فنکشن میں بھیجنے کا بنیادی اور ڈیفالٹ طریقہ کال بائی ویلیو (Call by value) ہے۔'
  },
  {
    stem: 'In a call by value mechanism, a ______ of the argument is passed to the function.',
    options: {
      a: 'Address',
      b: 'Memory location',
      c: 'Copy',
      d: 'Reference'
    },
    correct: 'c',
    explanation: '<p>Under call by value, a local <strong>Copy</strong> of the argument&rsquo;s value is passed to the called function&rsquo;s parameter, leaving the original caller variable untouched. Reference: <em>CS201 Midterm Solved Papers Q10</em>.</p>',
    urdu_answer: 'کال بائی ویلیو میں اصل ویری ایبل کے بجائے اس کی قیمت کی ایک نقل (Copy) فنکشن کو بھیجی جاتی ہے۔'
  },
  {
    stem: 'Function declaration is also known as ______.',
    options: {
      a: 'Function definition',
      b: 'Function body',
      c: 'Function prototype / signature',
      d: 'Function execution'
    },
    correct: 'c',
    explanation: '<p>A function declaration placed before <code>main()</code> is also termed a <strong>Function prototype</strong> (or function signature), telling the compiler the function&rsquo;s name, return type, and parameter types. Reference: <em>Handouts Lecture 7 Page 61</em>.</p>',
    urdu_answer: 'فنکشن ڈیکلیریشن کو فنکشن پروٹوٹائپ یا سگنیچر (Function prototype / signature) بھی کہا جاتا ہے۔'
  },
  {
    stem: 'The return type of a function that does NOT return any value must be ______.',
    options: {
      a: 'int',
      b: 'void',
      c: 'double',
      d: 'float'
    },
    correct: 'b',
    explanation: '<p>When a function produces side effects (such as printing output) and does not return a value, its return type must be declared as <strong><code>void</code></strong>. Appeared <strong>8+ times</strong> (<em>Sadia Ali Midterm File Q13</em>, <em>Moaaz Collection Q13</em>).</p>',
    urdu_answer: 'ایسا فنکشن جو کوئی قیمت واپس نہ کرے اس کی ریٹرن ٹائپ لازمی طور پر void لکھی جاتی ہے۔'
  },
  {
    stem: 'You can pass data to a function through ______.',
    options: {
      a: 'Return values only',
      b: 'Parameters / arguments',
      c: 'Global variables only',
      d: 'Pointers only'
    },
    correct: 'b',
    explanation: '<p>Data is supplied from a calling function into a called function via <strong>Parameters / arguments</strong> listed inside the parentheses of the function call and header. Reference: <em>Spring 2026 Midterm Exam Q8</em>.</p>',
    urdu_answer: 'کسی فنکشن کو ڈیٹا پیرامیٹرز یا آرگیومنٹس (Parameters / arguments) کے ذریعے فراہم کیا جاتا ہے۔'
  },
  {
    stem: 'Which function call is call by value for the prototype float area(int);?',
    options: {
      a: 'area(&num);',
      b: 'area(num);',
      c: 'area(int num);',
      d: 'area(*num);'
    },
    correct: 'b',
    explanation: '<p>In a call by value invocation matching <code>float area(int);</code>, you pass the variable directly without address operators or data types: <strong><code>area(num);</code></strong>. Appeared <strong>10+ times</strong> (<em>Moaaz Midterm Paper Q10</em>, <em>Zeshan Khalid Paper Q10</em>).</p>',
    urdu_answer: 'float area(int); پروٹوٹائپ کے لیے کال بائی ویلیو کا درست طریقہ area(num); ہے (بغیر ڈیٹا ٹائپ اور بغیر & علامت کے)۔'
  },
  {
    stem: 'Which operator is used to pass the address of a variable in call by reference method?',
    options: {
      a: '*',
      b: '&',
      c: '->',
      d: '%'
    },
    correct: 'b',
    explanation: '<p>The address-of (and reference declaration) operator <strong><code>&amp;</code></strong> is used to pass the memory address/reference of a variable in call by reference. Reference: <em>CS201 Past Papers Collection Q19</em>.</p>',
    urdu_answer: 'کال بائی ریفرنس کے طریقے میں ویری ایبل کا میموری ایڈریس بھیجنے کے لیے & آپریٹر استعمال کیا جاتا ہے۔'
  }
];

// 7 Short Questions (5 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is a Function Prototype (or Function Declaration)? Why is it necessary?',
    correct: `<p>A <strong>Function Prototype</strong> (also known as a function declaration or signature) is a single statement written before the function is called (typically above <code>main()</code>) that informs the compiler of the function&rsquo;s interface.</p>
<p><strong>Syntax:</strong> <code>return_type function_name(parameter_type_list);</code></p>
<p><strong>Why it is necessary:</strong> It tells the compiler the function&rsquo;s name, return type, and number/types of parameters ahead of time so the compiler can verify that every call matches the interface even if the full function definition appears later in the file.</p>`,
    explanation: '<p>Verified from <em>Handouts Lecture 7 Page 61</em> and <em>vuZs Solved Papers Q17</em>.</p>',
    urdu_answer: 'فنکشن پروٹوٹائپ (یا ڈیکلیریشن) ایک ایسی اسٹیٹمنٹ ہے جو فنکشن کال ہونے سے پہلے کمپائلر کو فنکشن کا نام، ریٹرن ٹائپ اور پیرامیٹرز کی اقسام بتاتی ہے (مثلاً int square(int);)۔ یہ اس لیے ضروری ہے تاکہ کمپائلر فنکشن کی مکمل تعریف ملنے سے پہلے ہی کال کی درستی کی جانچ کر سکے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Differentiate between Function Declaration and Function Definition.',
    correct: `<p>Key differences between a function&rsquo;s declaration and its definition:</p>
<ol>
  <li><strong>Function Declaration (Prototype):</strong> Declares only the function&rsquo;s return type, name, and parameter types to the compiler. It ends with a semicolon (<code>;</code>) and contains <em>no executable body</em> (e.g., <code>int square(int);</code>).</li>
  <li><strong>Function Definition:</strong> Provides the function header (without a trailing semicolon) followed by the complete executable C++ statements enclosed in curly braces <code>{}</code> that perform the task (e.g., <code>int square(int number) { return number * number; }</code>).</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 7 Pages 61&ndash;62</em>.</p>',
    urdu_answer: `فنکشن ڈیکلیریشن اور ڈیفینیشن میں فرق:
1. ڈیکلیریشن (پروٹوٹائپ): صرف کمپائلر کو فنکشن کا نام، ریٹرن ٹائپ اور پیرامیٹرز بتاتی ہے، سیمی کولن (;) پر ختم ہوتی ہے اور اس میں کوئی کوڈ نہیں ہوتا۔
2. ڈیفینیشن: اس میں فنکشن کے ہیڈر کے ساتھ درمیانی بریکٹس {} کے اندر اصل پروگرامنگ کوڈ موجود ہوتا ہے جو کام سرانجام دیتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Differentiate between Call by Value and Call by Reference.',
    correct: `<p>Parameter passing mechanisms determine whether a called function can modify caller variables:</p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Feature</th>
      <th>Call by Value</th>
      <th>Call by Reference</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>What is Passed</strong></td>
      <td>A <strong>copy</strong> of the argument&rsquo;s value.</td>
      <td>The <strong>memory address / reference</strong> of the original variable (via <code>&amp;</code> or pointers).</td>
    </tr>
    <tr>
      <td><strong>Effect on Original Variable</strong></td>
      <td>Changes inside the function affect only the local copy; the original variable remains <strong>unchanged</strong>.</td>
      <td>Changes made to the parameter directly <strong>modify the original variable</strong> in the caller.</td>
    </tr>
    <tr>
      <td><strong>Default Behavior</strong></td>
      <td>Default for simple/ordinary variables in C++.</td>
      <td>Must be explicitly specified with <code>&amp;</code> or pointer parameters.</td>
    </tr>
  </tbody>
</table>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>07-June-2017 Paper Q4</em>, <em>Fall 2017 Paper Report Q4</em>).</p>',
    urdu_answer: `کال بائی ویلیو اور کال بائی ریفرنس میں فرق:
1. کال بائی ویلیو: فنکشن کو اصل ویری ایبل کی قیمت کی ایک نقل (Copy) دی جاتی ہے، اس لیے فنکشن کے اندر کی گئی تبدیلی اصل ویری ایبل پر اثر انداز نہیں ہوتی۔
2. کال بائی ریفرنس: فنکشن کو اصل ویری ایبل کا میموری ایڈریس (& یا پوائنٹر کے ذریعے) دیا جاتا ہے، جس سے فنکشن کے اندر کی گئی تبدیلی اصل ویری ایبل کو بھی بدل دیتی ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the general syntax for the definition of a user-defined function.',
    correct: `<p>The general C++ syntax for defining a user-defined function is:</p>
<pre><code>return_data_type FunctionName(parameter_list_with_data_types)
{
    // Local variable declarations and executable statements (function body)
    return value; // Required if return_data_type is not void
}</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Subjective Questions Archive Q19</em>.</p>',
    urdu_answer: 'صارف کے بنائے ہوئے فنکشن کی تعریف (Definition) کا عمومی سنٹیکس: return_data_type FunctionName(parameter_list) { // statements; return value; }۔ اگر ریٹرن ٹائپ void ہو تو return value لکھنے کی ضرورت نہیں ہوتی۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'How does a calling program invoke / use a function?',
    correct: `<p>A calling program invokes a function by specifying the <strong>function name</strong> followed by its <strong>arguments enclosed in parentheses <code>()</code></strong>, terminated by a semicolon (or used inside an expression if it returns a value).</p>
<ul>
  <li>Data types (for both the return value and parameters) are <strong>not</strong> written during a function call.</li>
  <li><strong>Example:</strong> <code>result = square(number);</code></li>
</ul>`,
    explanation: '<p>Reference: <em>Aniqa Malik &amp; Tanzeela Naz Midterm Paper Q17</em>.</p>',
    urdu_answer: 'کال کرنے والا پروگرام فنکشن کو استعمال کرنے کے لیے صرف فنکشن کا نام اور قوسین () میں مطلوبہ آرگیومنٹس لکھتا ہے (بغیر کسی ڈیٹا ٹائپ کے)، مثلاً: result = square(number);۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'Consider the following C++ code segment. What will be the output?\n#include <iostream>\nusing namespace std;\nint addValue(int *a) {\n    int b = (*a) + 2;\n    return b;\n}\nint main() {\n    int x = 6;\n    cout << x << ",";\n    cout << addValue(&x) << ",";\n    cout << x;\n    return 0;\n}',
    correct: `<p><strong>Output: <code>6,8,6</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>x</code> is initialized to <code>6</code>. The first statement prints <code>6,</code>.</li>
  <li><code>addValue(&amp;x)</code> passes the address of <code>x</code> to pointer <code>a</code>. Inside <code>addValue</code>, <code>b = (*a) + 2 = 6 + 2 = 8</code>, and <code>8</code> is returned. So the second output is <code>8,</code>.</li>
  <li>Crucially, <code>addValue</code> only <em>reads</em> <code>*a</code> and never modifies <code>*a</code>; therefore <code>x</code> remains <code>6</code>.</li>
  <li>The final <code>cout &lt;&lt; x;</code> prints <code>6</code>.</li>
</ol>`,
    explanation: '<p>Tests distinguishing reading through a pointer vs. mutating the pointed-to variable. Reference: <em>Moaaz Midterm Collection Q14</em>, <em>Zeshan Khalid Paper Q14</em>.</p>',
    urdu_answer: 'شروع میں x = 6 پرنٹ ہوتا ہے، پھر addValue(&x) فنکشن میں *a کے ذریعے 6 پڑھ کر b = 6 + 2 = 8 واپس آتا ہے، لیکن فنکشن نے *a کو تبدیل نہیں کیا اس لیے آخر میں x کی قیمت 6 ہی رہتی ہے۔ لہٰذا آؤٹ پٹ 6,8,6 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ program segment:\n#include <iostream>\nusing namespace std;\nvoid f(int i) {\n    i *= 2;\n    cout << "In f(), value of i is: " << i << endl;\n}\nint main() {\n    int i = 10;\n    cout << "In main(), value of i is: " << i << endl;\n    f(i);\n    cout << "Back in main(), value of i is: " << i << endl;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>In main(), value of i is: 10
In f(), value of i is: 20
Back in main(), value of i is: 10</code></pre>
<p><strong>Step-by-Step Tracing (Call by Value):</strong></p>
<ol>
  <li>In <code>main()</code>, <code>i</code> starts at <code>10</code> &rarr; prints <code>10</code>.</li>
  <li><code>f(i)</code> passes a <strong>copy</strong> of <code>i</code> by value. Inside <code>f()</code>, local <code>i</code> becomes <code>20</code> &rarr; prints <code>20</code>.</li>
  <li>Returning to <code>main()</code>, the original <code>i</code> was untouched and still holds <code>10</code> &rarr; prints <code>10</code>.</li>
</ol>`,
    explanation: '<p>Classic demonstration of Call by Value parameter isolation. Reference: <em>CS201 Course Handouts Lecture 7 Page 65</em>.</p>',
    urdu_answer: 'کال بائی ویلیو کی وجہ سے f(i) کو i کی صرف نقل ملتی ہے۔ main() میں پہلے 10، پھر f() کے اندر دوگنا ہو کر 20 پرنٹ ہوتا ہے، اور main() میں واپسی پر اصل i بدستور 10 ہی رہتا ہے۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 7
const longQuestions = [
  {
    stem: 'Write a C++ Function Definition calculateNetPrice which takes 3 arguments (salesTax, incomeTax, booksPrice) and calculates and returns the net price.',
    correct: `<p>Complete function definition accepting three floating-point tax and base-price parameters and returning their computed sum:</p>
<pre><code>float calculateNetPrice(float salesTax, float incomeTax, float booksPrice) {
    float netPrice;
    netPrice = salesTax + incomeTax + booksPrice;
    return netPrice;
}</code></pre>
<p><strong>Usage Note:</strong> Its corresponding prototype above <code>main()</code> would be <code>float calculateNetPrice(float, float, float);</code>.</p>`,
    explanation: '<p>Appeared <strong>6+ times</strong> in past papers (<em>CS201 Current Midterm 07-June-2017 Q21</em>, <em>14 December 2019 Q3</em>).</p>',
    urdu_answer: 'اس فنکشن میں تین float پیرامیٹرز (salesTax, incomeTax, booksPrice) لیے جاتے ہیں، تینوں کو جمع کر کے netPrice میں محفوظ کیا جاتا ہے اور return netPrice کے ذریعے کل قیمت واپس کی جاتی ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a function BatsmanAvg which calculates the average of a player (Batsman). Take Total Runs made and Total Matches played from the user in main(), call BatsmanAvg from main(), and display the result.',
    correct: `<p>Complete C++ program implementing the <code>BatsmanAvg</code> function with prototype, definition, user input in <code>main()</code>, and zero-match safety guard:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

// Function prototype
float BatsmanAvg(int totalRuns, int totalMatches);

// Function definition
float BatsmanAvg(int totalRuns, int totalMatches) {
    if (totalMatches == 0) return 0;
    return (float)totalRuns / totalMatches;
}

int main() {
    int runs, matches;
    cout &lt;&lt; "Enter Total Runs: ";
    cin &gt;&gt; runs;
    cout &lt;&lt; "Enter Total Matches Played: ";
    cin &gt;&gt; matches;

    float average = BatsmanAvg(runs, matches);
    cout &lt;&lt; "Batsman Average = " &lt;&lt; average &lt;&lt; endl;

    return 0;
}</code></pre>
<p><strong>Key Point:</strong> Type-casting <code>(float)totalRuns</code> prevents integer division truncation when calculating the batting average.</p>`,
    explanation: '<p>Reference: <em>CS201 Midterm 10-Mark Subjective Question Q22</em>.</p>',
    urdu_answer: 'اس پروگرام میں main() فنکشن صارف سے کل رنز اور کل میچز ان پٹ لے کر BatsmanAvg(runs, matches) فنکشن کو کال کرتا ہے۔ فنکشن کے اندر (float)totalRuns / totalMatches کے ذریعے صحیح اعشاریہ اوسط نکال کر واپس بھیجی جاتی ہے۔',
    marks: 10,
    time: 7
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 7.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 7.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 7.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 7 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
