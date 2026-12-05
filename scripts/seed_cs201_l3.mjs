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

// 2. Create or fetch Lecture 3 for CS201
let lec3 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 3").get(cs201.id);
if (!lec3) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 3, ?)
  `).run(
    cs201.id,
    'Basic Structure of a C++ Program, Variables, Data Types, Operators & Standard I/O'
  );
  lec3 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 3 with ID: ${lec3.id}`);
} else {
  console.log(`CS201 Lecture 3 found with ID: ${lec3.id}`);
}

const lId = lec3.id;

// 3. Clear existing questions for Lecture 3 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 3.`);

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
  VALUES (?, 'long', ?, ?, ?, ?, 5, 5, 'midterm')
`);

// 11 MCQs for CS201 Lecture 3
const mcqs = [
  {
    stem: 'Which header file is used for standard input and output streams in C++?',
    options: {
      a: 'fstream.h',
      b: 'iostream.h',
      c: 'stdlib.h',
      d: 'ctype.h'
    },
    correct: 'b',
    explanation: '<p><code>iostream.h</code> (or modern <code>&lt;iostream&gt;</code>) declares the standard input/output stream objects such as <code>cin</code> and <code>cout</code>. Reference: <em>CS201 Midterm Exam Spring 2026 Q4</em>, <em>Past Paper Midterm Collection</em>.</p>',
    urdu_answer: 'C++ میں اسٹینڈرڈ ان پٹ (cin) اور آؤٹ پٹ (cout) اسٹریمس کے لیے iostream.h (یا <iostream>) ہیڈر فائل استعمال کی جاتی ہے۔'
  },
  {
    stem: 'What is the function of cin?',
    options: {
      a: 'To display message',
      b: 'To read data from keyboard',
      c: 'To display output on the screen',
      d: 'To send data to printer'
    },
    correct: 'b',
    explanation: '<p><code>cin</code> (console input) is the standard input stream object used with the extraction operator (<code>&gt;&gt;</code>) <strong>to read data from keyboard</strong>. Appeared <strong>10+ times</strong> (e.g., <em>Midterm Examination Spring 2009 Q1</em>).</p>',
    urdu_answer: 'cin کا بنیادی کام کی بورڈ سے صارف کا دیا ہوا ڈیٹا پڑھنا (To read data from keyboard) ہے۔'
  },
  {
    stem: 'What is the function of cout?',
    options: {
      a: 'To send data to printer',
      b: 'To read data from keyboard',
      c: 'To display message',
      d: 'To display output on the screen'
    },
    correct: 'd',
    explanation: '<p><code>cout</code> (console output) is the standard output stream object used with the insertion operator (<code>&lt;&lt;</code>) <strong>to display output on the screen</strong>. Reference: <em>CS201 Midterm Past Paper Session 2 Q1</em>.</p>',
    urdu_answer: 'cout کا بنیادی کام اسکرین پر آؤٹ پٹ دکھانا (To display output on the screen) ہے۔'
  },
  {
    stem: 'What is the error in the statement: cin >> x + y; ?',
    options: {
      a: 'Missing semicolon',
      b: 'Cannot use an expression after >>',
      c: 'cin cannot read integers',
      d: 'No error'
    },
    correct: 'b',
    explanation: '<p>The stream extraction operator (<code>&gt;&gt;</code>) requires an assignable variable (l-value) on its right-hand side to store incoming input. You <strong>cannot use an arithmetic expression after <code>&gt;&gt;</code></strong> such as <code>x + y</code>. Reference: <em>CS201 Midterm Exam Spring 2026 Section A Q11</em>.</p>',
    urdu_answer: 'اس اسٹیٹمنٹ میں غلطی یہ ہے کہ >> (ایکسٹریکشن آپریٹر) کے بعد x + y جیسی ریاضیاتی ایکسپریشن (Expression) نہیں لکھی جا سکتی بلکہ صرف متغیر (Variable) کا نام آ سکتا ہے۔'
  },
  {
    stem: 'Which of the following CANNOT be a valid C++ variable name?',
    options: {
      a: 'area',
      b: '_area',
      c: '10area',
      d: 'area2'
    },
    correct: 'c',
    explanation: '<p>In C/C++, an identifier/variable name must begin with a letter (<code>a-z</code>, <code>A-Z</code>) or an underscore (<code>_</code>). It cannot start with a digit, so <strong><code>10area</code></strong> is invalid. Appeared <strong>15+ times</strong> (e.g., <em>Moaaz Midterm Collection Q9</em>, <em>Zeshan Khalid Paper Q9</em>).</p>',
    urdu_answer: '10area درست ویری ایبل کا نام نہیں ہو سکتا کیونکہ C++ میں ویری ایبل کا نام کسی عدد (Digit) سے شروع نہیں ہو سکتا۔'
  },
  {
    stem: 'Which data type should be used to store a value like 50.7?',
    options: {
      a: 'int',
      b: 'char',
      c: 'float',
      d: 'short'
    },
    correct: 'c',
    explanation: '<p>Values containing decimal fractional points (such as <code>50.7</code>) require a floating-point data type like <strong><code>float</code></strong> (or <code>double</code>), whereas <code>int</code> and <code>short</code> store only whole numbers. Reference: <em>Midterm Exam Paper Q17</em>.</p>',
    urdu_answer: '50.7 جیسی اعشاریہ (Decimal) والی قیمت کو محفوظ کرنے کے لیے float ڈیٹا ٹائپ استعمال کی جاتی ہے۔'
  },
  {
    stem: 'In C/C++, a string constant is enclosed in ______.',
    options: {
      a: 'Curly braces {}',
      b: 'Small braces ()',
      c: 'Single quotes \'\'',
      d: 'Double quotes ""'
    },
    correct: 'd',
    explanation: '<p>In C/C++, a string literal/constant (zero or more characters) is always enclosed in <strong>double quotes <code>""</code></strong>, whereas a single character constant is enclosed in single quotes <code>\'\'</code>. Reference: <em>Midterm Examination 2009 Q1</em>.</p>',
    urdu_answer: 'C/C++ میں اسٹرنگ کانسٹنٹ (String Constant) کو ہمیشہ ڈبل کوٹس (" ") کے اندر بند کیا جاتا ہے۔'
  },
  {
    stem: 'The modulus operator % can operate on which data type(s)?',
    options: {
      a: 'float, int',
      b: 'float, double',
      c: 'int',
      d: 'char'
    },
    correct: 'c',
    explanation: '<p>The modulus (remainder) operator <code>%</code> works strictly on integer operands (<strong><code>int</code></strong>) and cannot be applied to floating-point numbers (<code>float</code> or <code>double</code>). Reference: <em>Midterm Examination Paper Q7</em>.</p>',
    urdu_answer: 'ماڈیولس آپریٹر (%) صرف انٹیجر (int) ڈیٹا ٹائپ پر کام کرتا ہے، اعشاریہ والے نمبرز (float/double) پر نہیں۔'
  },
  {
    stem: 'An overflow condition occurs when we try to assign a value to a variable which is ______.',
    options: {
      a: 'Less than its maximum size',
      b: 'Greater than its maximum size',
      c: 'Within its range',
      d: 'Equal to its size'
    },
    correct: 'b',
    explanation: '<p>An <strong>overflow</strong> condition happens when a calculation or assignment attempts to store a value <strong>greater than its maximum size</strong> (the upper limit supported by that variable\'s data type). Reference: <em>CS201 Midterm Solved Papers Q4</em>.</p>',
    urdu_answer: 'اوور فلو (Overflow) کی صورت تب پیش آتی ہے جب ہم کسی ویری ایبل میں اس کی ڈیٹا ٹائپ کی زیادہ سے زیادہ حد سے بڑی قیمت (Greater than its maximum size) محفوظ کرنے کی کوشش کریں۔'
  },
  {
    stem: 'C++ is a case-sensitive language.',
    options: {
      a: 'True',
      b: 'False'
    },
    correct: 'a',
    explanation: '<p><strong>True</strong>. C++ distinguishes between uppercase and lowercase letters in identifiers and keywords (e.g., <code>total</code>, <code>Total</code>, and <code>TOTAL</code> are treated as three different identifiers). Reference: <em>Midterm Exam Paper Q7</em>.</p>',
    urdu_answer: 'یہ بیان درست (True) ہے؛ C++ ایک کیس-سینسیٹو (Case-sensitive) زبان ہے یعنی بڑے اور چھوٹے حروف میں فرق کرتی ہے۔'
  },
  {
    stem: 'Which symbol is used for single-line comments in C++?',
    options: {
      a: '/*',
      b: '//',
      c: '/',
      d: '//*'
    },
    correct: 'b',
    explanation: '<p>A double forward slash (<strong><code>//</code></strong>) marks the start of a single-line comment in C++; the compiler ignores all text from <code>//</code> through the end of that line. Reference: <em>Past Paper Collection Q14</em>.</p>',
    urdu_answer: 'C++ میں سنگل لائن کمنٹ (Single-line comment) لکھنے کے لیے // علامت استعمال کی جاتی ہے۔'
  }
];

// 7 Short Questions (4 Conceptual + 3 Numerical/Problem-Solving)
const shortQuestions = [
  {
    stem: 'What is the result of 5 / 2 when both operands are integers in C++?',
    correct: `<p>The result is <strong><code>2</code></strong>.</p>
<p>When both operands of the division operator (<code>/</code>) are integers, C++ performs <strong>integer division</strong> and automatically discards (truncates) the fractional part (<code>.5</code>) without rounding.</p>`,
    explanation: '<p>Verified from CS201 Lecture 3 Handouts on integer division and truncation. Reference: <em>Cleaned Notes Short Question Q11</em>, <em>Spring 2026 Exam Report</em>.</p>',
    urdu_answer: 'اس کا نتیجہ 2 آئے گا۔ جب تقسیم (/) کے دونوں نمبر انٹیجر ہوں تو C++ اعشاریہ والا حصہ (.5) کاٹ دیتا ہے اور راؤنڈ آف نہیں کرتا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is an Overflow condition in C++?',
    correct: `<p>An <strong>overflow condition</strong> occurs when a program tries to assign or compute a numeric value that is <strong>greater than the maximum limit</strong> a variable&rsquo;s data type can hold in memory.</p>
<p><em>Example:</em> Assigning a value greater than <code>32,767</code> to a standard 16-bit signed <code>short int</code> causes overflow and wraps around or yields unexpected data.</p>`,
    explanation: '<p>Verified from CS201 Lecture 3 Handouts. Reference: <em>CS201 Midterm Paper Q20 (3 Marks)</em>.</p>',
    urdu_answer: 'اوور فلو (Overflow) تب ہوتا ہے جب پروگرام کسی ویری ایبل میں اس کی ڈیٹا ٹائپ کی گنجائش سے زیادہ بڑی قیمت محفوظ کرنے کی کوشش کرے (مثلاً 16 بٹ short int میں 32,767 سے بڑا نمبر رکھنا)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the rules for declaring variable names / identifiers in C++.',
    correct: `<p>In C++, valid variable names (identifiers) must follow these five rules:</p>
<ol>
  <li>Must begin with an alphabetic letter (<code>a-z</code>, <code>A-Z</code>) or an underscore (<code>_</code>).</li>
  <li><strong>Cannot begin with a digit</strong> (e.g., <code>10area</code> is illegal).</li>
  <li>May contain only letters, digits, and underscores (no spaces or special characters such as <code>@</code>, <code>$</code>, or <code>-</code>).</li>
  <li>Cannot match a reserved C++ keyword (e.g., <code>int</code>, <code>float</code>, <code>return</code>).</li>
  <li>Identifiers are <strong>case-sensitive</strong> (e.g., <code>marks</code> and <code>Marks</code> are distinct variables).</li>
</ol>`,
    explanation: '<p>Core identifier naming rules from CS201 Lecture 3 Handouts.</p>',
    urdu_answer: `C++ میں ویری ایبل یا آئیڈینٹیفائر کا نام رکھنے کے اصول:
1. نام انگریزی حرف (a-z, A-Z) یا انڈراسکور (_) سے شروع ہونا چاہیے۔
2. نام کسی ہندسے (Digit) سے شروع نہیں ہو سکتا (مثلاً 10area غلط ہے)۔
3. نام میں صرف حروف، ہندسے اور انڈراسکور آ سکتے ہیں (خالی جگہ یا خاص علامات کی اجازت نہیں)۔
4. C++ کے مخصوص ریزروڈ کی ورڈز (جیسے int, float, return) بطور نام استعمال نہیں ہو سکتے۔
5. C++ کیس-سینسیٹو زبان ہے، اس لیے var اور Var دو مختلف نام شمار ہوں گے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain the difference between single-line and multi-line comments in C++.',
    correct: `<p>Comments are non-executable explanatory notes ignored by the C++ compiler:</p>
<ul>
  <li><strong>Single-line Comment (<code>//</code>):</strong> Begins with <code>//</code>; everything from <code>//</code> to the end of that physical line is ignored by the compiler.</li>
  <li><strong>Multi-line Comment (<code>/* ... */</code>):</strong> Begins with <code>/*</code> and ends with <code>*/</code>; allows commenting across several contiguous lines of code or documentation blocks.</li>
</ul>`,
    explanation: '<p>Verified from CS201 Lecture 3 Handouts on documenting code with comments.</p>',
    urdu_answer: `C++ میں کمنٹس کی دو اقسام ہیں جنہیں کمپائلر نظر انداز کر دیتا ہے:
1. سنگل لائن کمنٹ (//): // سے شروع ہو کر اس لائن کے اختتام تک کا تمام متن کمنٹ شمار ہوتا ہے۔
2. ملٹی لائن کمنٹ (/* ... */): /* سے شروع ہو کر */ پر ختم ہوتا ہے اور اسے ایک سے زیادہ لائنوں پر پھیلی وضاحت لکھنے کے لیے استعمال کیا جاتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the output of the following C++ program segment:\nint x = 5;\nint y = 10;\nx = x + 10 * 5 + 5;\ny = x / 10 + 6;\ncout << x << endl;\ncout << y << endl;',
    correct: `<p><strong>Step-by-Step Evaluation (Operator Precedence):</strong></p>
<ol>
  <li>Multiplication (<code>*</code>) and division (<code>/</code>) have higher precedence than addition (<code>+</code>).</li>
  <li>Evaluate <code>x</code>: <code>x = 5 + (10 * 5) + 5 = 5 + 50 + 5 = 60</code>.</li>
  <li>Evaluate <code>y</code>: <code>y = (60 / 10) + 6 = 6 + 6 = 12</code>.</li>
</ol>
<p><strong>Output:</strong></p>
<pre><code>60
12</code></pre>`,
    explanation: '<p>Evaluates arithmetic operator precedence (<code>*</code> and <code>/</code> before <code>+</code>). Reference: <em>CS201 Midterm Paper 07-June-2017 Q19 (2 Marks)</em>.</p>',
    urdu_answer: `مرحلہ وار حل:
1. ضرب (*) اور تقسیم (/) کی ترجیح جمع (+) سے زیادہ ہوتی ہے۔
2. x = 5 + (10 * 5) + 5 = 5 + 50 + 5 = 60
3. y = (60 / 10) + 6 = 6 + 6 = 12
نتیجہ (Output): پہلی لائن پر 60 اور دوسری لائن پر 12 پرنٹ ہوگا۔`,
    marks: 2,
    time: 3
  },
  {
    stem: 'When x = 7, what value will x %= 2 produce?',
    correct: `<p><strong>Result: <code>x = 1</code></strong></p>
<p><strong>Step-by-Step Solution:</strong></p>
<ul>
  <li>The compound assignment <code>x %= 2</code> is shorthand for <code>x = x % 2</code>.</li>
  <li>Substituting <code>x = 7</code>: <code>7 % 2</code> divides 7 by 2, giving quotient 3 and remainder <strong><code>1</code></strong>.</li>
</ul>`,
    explanation: '<p>Demonstrates the modulus compound assignment operator <code>%=</code>. Reference: <em>Midterm Past Paper DOCs Q2</em>.</p>',
    urdu_answer: 'جب x = 7 ہو تو x %= 2 کا مطلب x = x % 2 ہوتا ہے، یعنی 7 کو 2 پر تقسیم کرنے سے باقی (Remainder) 1 بچتا ہے۔ لہٰذا x کی قیمت 1 ہو جائے گی۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'What is the result of x = 27 / 4; where x is an integer?',
    correct: `<p><strong>Result: <code>x = 6</code></strong></p>
<p><strong>Step-by-Step Solution:</strong></p>
<ul>
  <li>Exact mathematical division gives <code>27 / 4 = 6.75</code>.</li>
  <li>Because both operands are integer literals and <code>x</code> is an <code>int</code>, C++ performs integer division and truncates the decimal fraction <code>.75</code>, assigning <strong><code>6</code></strong> to <code>x</code>.</li>
</ul>`,
    explanation: '<p>Tests integer division truncation in C++. Reference: <em>Midterm Past Paper Q17</em>.</p>',
    urdu_answer: 'ریاضی کے مطابق 27 / 4 کا جواب 6.75 آتا ہے، لیکن چونکہ دونوں عدد انٹیجر ہیں اور x بھی int ہے، اس لیے اعشاریہ والا حصہ (.75) حذف ہو جائے گا اور x میں 6 محفوظ ہوگا۔',
    marks: 2,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 3
const longQuestions = [
  {
    stem: 'Explain the basic structure of a C++ program with an example.',
    correct: `<p>A standard C++ program consists of several structured components working together from preprocessing to execution:</p>
<pre><code>#include &lt;iostream&gt;          // 1. Preprocessor directive for I/O streams
using namespace std;         // 2. Standard namespace declaration

int main() {                 // 3. Entry-point main function header
    int age = 20;            // 4. Variable declaration &amp; initialization
    cout &lt;&lt; "Age is: " &lt;&lt; age; // 5. Standard output statement
    return 0;                // 6. Program termination status
}                            // 7. Enclosing curly braces</code></pre>
<ul>
  <li><strong><code>#include &lt;iostream&gt;</code>:</strong> Tells the preprocessor to include the standard Input/Output stream header before compilation.</li>
  <li><strong><code>using namespace std;</code>:</strong> Allows direct use of standard identifiers like <code>cin</code>, <code>cout</code>, and <code>endl</code> without prefixing <code>std::</code>.</li>
  <li><strong><code>int main() { ... }</code>:</strong> Every C++ program begins execution at <code>main()</code>; curly braces <code>{}</code> delimit its body.</li>
  <li><strong>Statements &amp; Semicolons:</strong> Every executable statement inside <code>main()</code> ends with a semicolon (<code>;</code>).</li>
  <li><strong><code>return 0;</code>:</strong> Signals to the operating system that the program terminated normally without errors.</li>
</ul>`,
    explanation: '<p>Covers the foundational structure of a C++ program from CS201 Lecture 3 Handouts. Reference: <em>CS201 Basic Concepts Topic</em>.</p>',
    urdu_answer: `ایک معیاری C++ پروگرام کے بنیادی حصے درج ذیل ہیں:
1. #include <iostream>: پری پروسیسر ڈائریکٹو جو ان پٹ اور آؤٹ پٹ کے لیے ضروری ہیڈر فائل شامل کرتا ہے۔
2. using namespace std;: اسٹینڈرڈ نیم اسپیس تاکہ cin اور cout براہِ راست استعمال کیے جا سکیں۔
3. int main() { ... }: یہ پروگرام کا مرکزی دروازہ (Entry point) ہے جہاں سے عملدرآمد شروع ہوتا ہے؛ درمیانی بریکٹس {} اس کی حدود طے کرتی ہیں۔
4. ویری ایبلز اور اسٹیٹمنٹس: میموری میں ڈیٹا رکھنے کے لیے متغیرات اور سیمی کولن (;) پر ختم ہونے والی ہدایات۔
5. return 0;: آپریٹنگ سسٹم کو پروگرام کے کامیابی سے مکمل ہونے کا پیغام دیتا ہے۔`
  },
  {
    stem: 'Write a C++ program that takes height in feet from the user and converts it into inches and centimeters.',
    correct: `<p>Using the conversion factors <code>1 foot = 12 inches</code> and <code>1 inch = 2.54 centimeters</code>, we use <code>float</code> variables to preserve decimal accuracy:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    float feet, inches, cm;

    cout &lt;&lt; "Enter height in feet: ";
    cin &gt;&gt; feet;

    inches = feet * 12;
    cm = inches * 2.54;

    cout &lt;&lt; "Height in Feet = " &lt;&lt; feet &lt;&lt; endl;
    cout &lt;&lt; "Height in Inches = " &lt;&lt; inches &lt;&lt; endl;
    cout &lt;&lt; "Height in CM = " &lt;&lt; cm &lt;&lt; endl;

    return 0;
}</code></pre>
<p><strong>Key Concepts Applied:</strong></p>
<ul>
  <li>Declaring floating-point variables (<code>float</code>) for fractional measurements.</li>
  <li>Prompting with <code>cout &lt;&lt;</code> and reading input with <code>cin &gt;&gt;</code>.</li>
  <li>Applying sequential arithmetic multiplication expressions before displaying formatted output.</li>
</ul>`,
    explanation: '<p>Complete C++ unit-conversion program demonstrating variables, float arithmetic, cin, and cout. Reference: <em>CS201 Past Paper Subjective Question</em>.</p>',
    urdu_answer: `فٹ کو انچ (feet * 12) اور سینٹی میٹر (inches * 2.54) میں تبدیل کرنے کے لیے float ڈیٹا ٹائپ استعمال کی جاتی ہے تاکہ اعشاریہ کی قیمتیں درست رہیں۔ پروگرام cin کے ذریعے صارف سے فٹ میں اونچائی لے کر دونوں فارمولوں سے حساب لگاتا ہے اور cout کے ذریعے اسکرین پر تینوں مقداریں پرنٹ کرتا ہے۔`
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 3.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Problem-Solving Questions for CS201 Lecture 3.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 3.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 3 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.close();
