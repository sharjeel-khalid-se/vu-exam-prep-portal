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

// 2. Create or fetch Lecture 14 for CS201
let lec14 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 14").get(cs201.id);
if (!lec14) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 14, ?)
  `).run(
    cs201.id,
    'Unions (union), Union Memory Layout vs. Structures & Bitwise Manipulation'
  );
  lec14 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 14 with ID: ${lec14.id}`);
} else {
  console.log(`CS201 Lecture 14 found with ID: ${lec14.id}`);
}

const lId = lec14.id;

// 3. Clear existing questions for Lecture 14 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 14.`);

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

// 10 MCQs for CS201 Lecture 14
const mcqs = [
  {
    stem: 'The syntax of a union definition in C/C++ is identical to a ______.',
    options: {
      a: 'Structure (struct)',
      b: 'Class',
      c: 'Function',
      d: 'Loop'
    },
    correct: 'a',
    explanation: '<p>A <code>union</code> uses the exact same declaration/definition block syntax and member access operator (<code>.</code>) as a <strong>Structure (<code>struct</code>)</strong>, simply substituting the keyword <code>union</code> for <code>struct</code>. Appeared <strong>20+ times</strong> (<em>Spring 2010 Q16</em>, <em>Sadia Ali File Q16</em>, <em>Moaaz Midterm Collection Q16</em>).</p>',
    urdu_answer: 'C/C++ میں یونین (union) لکھنے کا طریقہ کار بالکل اسٹرکچر (Structure / struct) جیسا ہوتا ہے۔'
  },
  {
    stem: 'A union is a user-defined data type that contains only ______ from its list of members in memory at a time.',
    options: {
      a: 'One object / value',
      b: 'Two objects',
      c: 'Three objects',
      d: 'All objects'
    },
    correct: 'a',
    explanation: '<p>Because all members of a <code>union</code> share the exact same memory address space, it can store and validly hold only <strong>One object / value</strong> at a time. Appeared <strong>15+ times</strong> (<em>CS201 Midterm Paper 2010 Q16</em>, <em>Moaaz Collection Q16</em>).</p>',
    urdu_answer: 'یونین ایک صارف کی بنائی ہوئی ڈیٹا ٹائپ ہے جو ایک وقت میں میموری کے اندر اپنے ممبرز میں سے صرف ایک آبجیکٹ یا قیمت (One object / value) رکھ سکتی ہے۔'
  },
  {
    stem: 'Consider the union definition below. If int occupies 4 bytes and double occupies 8 bytes, what will be the value of sizeof(VAZ)?\nunion intOrDouble {\n    int ival;\n    double charvar;\n};\nintOrDouble VAZ;',
    options: {
      a: '4 bytes',
      b: '8 bytes',
      c: '12 bytes',
      d: '16 bytes'
    },
    correct: 'b',
    explanation: '<p>A <code>union</code> allocates memory equal to the size of its <strong>largest data member</strong>. Since <code>double</code> (8 bytes) is larger than <code>int</code> (4 bytes), <code>sizeof(VAZ)</code> equals <strong>8 bytes</strong>. Appeared <strong>18+ times</strong> (<em>Midterm Paper 2 2010 Q16</em>, <em>vuZs Team Papers Q16</em>, <em>Moaaz Collection Q16</em>).</p>',
    urdu_answer: 'یونین کو میموری اس کے سب سے بڑے ممبر کے سائز کے برابر ملتی ہے۔ چونکہ double کا سائز 8 بائٹس ہے، اس لیے sizeof(VAZ) کا جواب 8 bytes ہوگا۔'
  },
  {
    stem: 'Which bitwise operator returns 1 (true) if both input bits are different, and returns 0 (false) if both input bits are identical?',
    options: {
      a: 'Bitwise AND (&)',
      b: 'Bitwise OR (|)',
      c: 'Bitwise Exclusive OR (^)',
      d: 'Bitwise NOT (~)'
    },
    correct: 'c',
    explanation: '<p>The <strong>Bitwise Exclusive OR (<code>^</code>)</strong> operator outputs <code>1</code> when its two operand bits differ (<code>1 ^ 0 = 1</code>, <code>0 ^ 1 = 1</code>) and <code>0</code> when both bits match (<code>0 ^ 0 = 0</code>, <code>1 ^ 1 = 0</code>). Appeared <strong>15+ times</strong> (<em>CS201 Solved MCQs Q13</em>, <em>Moaaz Midterm File Q18</em>).</p>',
    urdu_answer: 'بٹ وائز ایکسکلوسو اور (Bitwise Exclusive OR / ^) اس وقت 1 دیتا ہے جب دونوں بٹس مختلف ہوں اور جب دونوں ایک جیسی ہوں تو 0 دیتا ہے۔'
  },
  {
    stem: 'Shifting a binary number one bit to the left using the Left Shift operator (<<) effectively multiplies its decimal value by ______.',
    options: {
      a: '2',
      b: '4',
      c: '8',
      d: '10'
    },
    correct: 'a',
    explanation: '<p>In base-2 arithmetic, each 1-bit left shift (<code>x &lt;&lt; 1</code>) doubles the value (multiplies by <strong><code>2</code></strong>), assuming no overflow. Appeared <strong>12+ times</strong> (<em>CS201 Handouts Page 252</em>, <em>CS201 MCQs Archive</em>).</p>',
    urdu_answer: 'بائنری نمبر کو لیفٹ شفٹ (<<) کے ذریعے 1 بٹ بائیں طرف سرکانے سے اس کی اعشاری قیمت 2 سے ضرب کھا جاتی (دوگنی ہو جاتی) ہے۔'
  },
  {
    stem: 'Shifting a binary number one bit to the right using the Right Shift operator (>>) effectively divides its decimal value by ______.',
    options: {
      a: '2',
      b: '4',
      c: '8',
      d: '10'
    },
    correct: 'a',
    explanation: '<p>In base-2 arithmetic, each 1-bit right shift (<code>x &gt;&gt; 1</code>) performs integer division by <strong><code>2</code></strong> (for unsigned/non-negative values). Reference: <em>CS201 Handouts Page 253</em>.</p>',
    urdu_answer: 'بائنری نمبر کو رائٹ شفٹ (>>) کے ذریعے 1 بٹ دائیں طرف سرکانے سے اس کی اعشاری قیمت 2 پر تقسیم (نصف) ہو جاتی ہے۔'
  },
  {
    stem: 'Which of the following bitwise operators is a UNARY operator?',
    options: {
      a: 'Bitwise AND (&)',
      b: 'Bitwise OR (|)',
      c: 'Bitwise XOR (^)',
      d: 'Bitwise NOT (~)'
    },
    correct: 'd',
    explanation: '<p><code>&amp;</code>, <code>|</code>, and <code>^</code> are binary operators taking two operands, whereas <strong>Bitwise NOT (<code>~</code>)</strong> (one&rsquo;s complement) is a <strong>unary</strong> operator acting on a single operand to invert every bit. Reference: <em>CS201 Handouts Page 246</em>.</p>',
    urdu_answer: 'بٹ وائز ناٹ (Bitwise NOT / ~) ایک یونری (Unary) آپریٹر ہے جو صرف ایک اوپیرینڈ پر کام کر کے اس کی تمام بٹس الٹ دیتا ہے۔'
  },
  {
    stem: 'Which statement regarding Bitwise AND (&) and Logical AND (&&) is correct?',
    options: {
      a: '& operates bit-by-bit on bit patterns, whereas && operates on boolean expressions',
      b: 'Both operators perform exact arithmetic multiplication',
      c: '&& works directly on bit patterns',
      d: 'There is no difference between them'
    },
    correct: 'a',
    explanation: '<p><strong><code>&amp;</code></strong> compares individual binary bits of integral operands, whereas <strong><code>&amp;&amp;</code></strong> evaluates truth values of boolean expressions with short-circuiting. Appeared <strong>10+ times</strong> (<em>CS201 Midterm Solved Papers Q8</em>).</p>',
    urdu_answer: 'بٹ وائز اینڈ (&) اعداد کے ایک ایک بٹ (Bit-by-bit) پر کام کرتا ہے، جبکہ لاجیکل اینڈ (&&) بولین شرائط (True/False) کی جانچ کرتا ہے۔'
  },
  {
    stem: 'Compound assignment operators exist for &=, |=, and ^=. Which operator does NOT have a compound assignment counterpart?',
    options: {
      a: '&',
      b: '|',
      c: '^',
      d: '~'
    },
    correct: 'd',
    explanation: '<p>Because <strong><code>~</code></strong> is a unary operator (rather than a binary operator), there is no <code>~=</code> compound assignment operator in C/C++. Reference: <em>CS201 Handouts Page 258</em>.</p>',
    urdu_answer: 'چونکہ ~ ایک یونری آپریٹر ہے، اس لیے اس کا کوئی کمپاؤنڈ اسائنمنٹ آپریٹر (~=) موجود نہیں ہے۔'
  },
  {
    stem: 'Bit manipulation operations in C++ are typically performed using which variable type to avoid sign-bit interpretation complications?',
    options: {
      a: 'signed int',
      b: 'unsigned int',
      c: 'float',
      d: 'double'
    },
    correct: 'b',
    explanation: '<p>Bitwise operations (especially right shifts and bit masks) are customarily carried out on <strong><code>unsigned int</code></strong> so that the most-significant bit is treated as data rather than a sign bit. Reference: <em>CS201 Handouts Page 250</em>.</p>',
    urdu_answer: 'بٹ مینیپولیشن کے لیے عموماً unsigned int استعمال کیا جاتا ہے تاکہ سائن بٹ (Sign bit) کی وجہ سے کوئی پیچیدگی پیدا نہ ہو۔'
  }
];

// 7 Short Questions (4 Conceptual + 3 Bitwise/Output Tracing)
const shortQuestions = [
  {
    stem: 'What are the similarities and differences between Structures (struct) and Unions (union)?',
    correct: `<p><strong>Similarity:</strong> Both <code>struct</code> and <code>union</code> share identical block syntax, group heterogeneous data members under one type name, and access members using the dot operator (<code>.</code>) or arrow operator (<code>-&gt;</code>).</p>
<p><strong>Key Differences:</strong></p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Feature</th>
      <th>Structure (<code>struct</code>)</th>
      <th>Union (<code>union</code>)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Memory Allocation</strong></td>
      <td>Each member receives its own separate memory address.</td>
      <td>All members <strong>share the exact same memory location</strong>.</td>
    </tr>
    <tr>
      <td><strong>Total Size</strong></td>
      <td>Sum of all member sizes (plus alignment padding).</td>
      <td>Equal to the size of its <strong>largest data member</strong> only.</td>
    </tr>
    <tr>
      <td><strong>Simultaneous Values</strong></td>
      <td>All members can hold independent valid values at once.</td>
      <td>Only <strong>one member&rsquo;s value</strong> can be safely stored at a given time.</td>
    </tr>
  </tbody>
</table>`,
    explanation: '<p>Appeared <strong>18+ times</strong> across paper sets (<em>Midterm 2008 Q21</em>, <em>Moaaz Solved Subjective Q21</em>, <em>Sadia Ali File Q21</em>, <em>vuStudy Papers</em>).</p>',
    urdu_answer: 'مشابہت: دونوں کا سنٹیکس اور ممبرز تک رسائی (. یا ->) ایک جیسی ہے۔ فرق: 1. struct میں ہر ممبر کو الگ میموری ملتی ہے جبکہ union میں تمام ممبرز ایک ہی میموری لوکیشن شیئر کرتے ہیں۔ 2. struct کا سائز تمام ممبرز کے مجموعے کے برابر جبکہ union کا سائز سب سے بڑے ممبر کے برابر ہوتا ہے۔ 3. struct میں سب ممبرز ایک ساتھ قیمت رکھ سکتے ہیں جبکہ union میں ایک وقت میں صرف ایک قیمت درست رہتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Perform a Left Shift operation on the binary number 0101 by 1 bit position. Write the result in binary and decimal.',
    correct: `<p><strong>Step-by-Step Solution:</strong></p>
<ul>
  <li><strong>Initial Binary Number:</strong> <code>0101</code> (Decimal $= 5$).</li>
  <li><strong>Left Shift (<code>0101 &lt;&lt; 1</code>):</strong> Shift every bit one position to the left and fill the vacated rightmost bit with <code>0</code> &rarr; <strong><code>1010</code></strong> (in binary).</li>
  <li><strong>Decimal Equivalent:</strong><br>
    $1 \\times 2^3 + 0 \\times 2^2 + 1 \\times 2^1 + 0 \\times 2^0 = 8 + 0 + 2 + 0 = \\mathbf{10}$.</li>
</ul>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>vuZs Team Paper 2 Q21</em>, <em>CS201 Midterm Solved Subjective Papers</em>).</p>',
    urdu_answer: 'بائنری نمبر 0101 (اعشاری 5) کو 1 بٹ بائیں طرف شفٹ کرنے اور دائیں جانب 0 لگانے سے بائنری نتیجہ 1010 حاصل ہوتا ہے، جس کی اعشاری قیمت 10 (5 × 2) ہے۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'Write the C++ statements to swap two unsigned integer variables a and b without using a temporary third variable.',
    correct: `<p>Two integer variables can be swapped in-place without any temporary variable using three sequential <strong>Bitwise Exclusive OR (<code>^</code>)</strong> operations:</p>
<pre><code>a = a ^ b;
b = b ^ a;
a = a ^ b;</code></pre>
<p><strong>Why It Works:</strong> Because XOR is self-inverse ($x \\oplus y \\oplus y = x$), after the second line <code>b</code> holds original <code>a</code>, and after the third line <code>a</code> holds original <code>b</code>.</p>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>Current Paper 07-June-2017 Q22</em>, <em>CS201 Handouts Page 250</em>).</p>',
    urdu_answer: 'تیسرے عارضی ویری ایبل کے بغیر دو نمبرز بدلنے کے لیے تین بار XOR آپریٹر استعمال کیا جاتا ہے: a = a ^ b; b = b ^ a; a = a ^ b;۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain how the Bitwise Exclusive OR (^) operator is useful in password encryption and decryption.',
    correct: `<p>The Bitwise Exclusive OR (<code>^</code>) operator has the reversible symmetry property: if <code>encrypted = password ^ secretKey</code>, then applying XOR again with the same key (<code>encrypted ^ secretKey</code>) recovers the exact original <code>password</code>.</p>
<ul>
  <li><strong>Encryption:</strong> Systems XOR a plain-text password against a secret bit mask/key before storing it.</li>
  <li><strong>Decryption / Verification:</strong> Re-applying XOR with the same secret key restores the original pattern without needing separate inversion algorithms.</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 248</em>.</p>',
    urdu_answer: 'XOR (^) کی خوبی یہ ہے کہ اگر کسی پاس ورڈ کو secretKey کے ساتھ XOR کر کے خفیہ (Encrypt) بنایا جائے تو دوبارہ اسی secretKey سے XOR کرنے پر اصل پاس ورڈ واپس مل جاتا ہے، اس لیے یہ انکرپشن اور ڈیکرپشن دونوں میں کارآمد ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ code segment:\n#include <iostream>\nusing namespace std;\nint main() {\n    int x = 6;\n    int y;\n    x = x + 1;\n    y = x >> 1;\n    cout << "x = " << x << endl;\n    cout << "y = " << y;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>x = 7
y = 3</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>x</code> starts at <code>6</code> and becomes <code>x = 6 + 1 = <strong>7</strong></code> (binary <code>0111</code>).</li>
  <li><code>y = x &gt;&gt; 1</code> shifts <code>0111</code> one bit right &rarr; <code>0011</code>, which equals integer division $7 / 2 = \\mathbf{3}$.</li>
  <li><code>cout</code> prints <code>x = 7</code> and <code>y = 3</code>.</li>
</ol>`,
    explanation: '<p>Appeared <strong>12+ times</strong> across paper sets (<em>Midterm Spring 2013 Current Paper</em>, <em>June 2014 Paper Q5</em>).</p>',
    urdu_answer: 'x = 6 + 1 سے x کی قیمت 7 (بائنری 0111) ہو جاتی ہے۔ پھر y = x >> 1 سے ایک بٹ دائیں شفٹ ہونے پر بائنری 0011 یعنی 3 حاصل ہوتا ہے۔ لہٰذا آؤٹ پٹ x = 7 اور y = 3 پرنٹ ہوگا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What value does 5 ^ 6 evaluate to in decimal, where ^ is the Bitwise Exclusive OR operator?',
    correct: `<p><strong>Result: <code>3</code></strong></p>
<p><strong>Step-by-Step Binary Evaluation:</strong></p>
<ol>
  <li>Convert both integers to 4-bit binary: $5 = (0101)_2$ and $6 = (0110)_2$.</li>
  <li>Apply Bitwise XOR bit-by-bit (<code>1</code> when bits differ, <code>0</code> when identical):
    <pre><code>  0 1 0 1  (5)
^ 0 1 1 0  (6)
---------
  0 0 1 1  (3)</code></pre>
  </li>
  <li>Convert $(0011)_2$ to decimal: $0 \\times 8 + 0 \\times 4 + 1 \\times 2 + 1 \\times 1 = \\mathbf{3}$.</li>
</ol>`,
    explanation: '<p>Appeared <strong>10+ times</strong> in solved midterm questions (<em>CS201 Midterm Exam Q13</em>).</p>',
    urdu_answer: '5 کا بائنری 0101 اور 6 کا بائنری 0110 ہے۔ دونوں پر بٹ وائز XOR (^) لگانے سے 0011 حاصل ہوتا ہے، جو اعشاری نظام میں 3 کے برابر ہے۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'What will be the output of the following code segment?\n#include <iostream>\nusing namespace std;\nunion mytypes_t {\n    char c;\n    int i;\n    float f;\n} mytypes;\nint main() {\n    mytypes.c = \'H\';\n    mytypes.i = 15;\n    cout << sizeof(mytypes) << endl;\n    mytypes.i = 15;\n    mytypes.c = \'H\';\n    cout << sizeof(mytypes) << endl;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>4
4</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li>In <code>union mytypes_t</code>, <code>char c</code> (1 byte), <code>int i</code> (4 bytes), and <code>float f</code> (4 bytes) share the same memory location.</li>
  <li>The memory size of a <code>union</code> is fixed at compile time to the size of its largest member (4 bytes), regardless of which member was assigned most recently.</li>
  <li>Both <code>sizeof(mytypes)</code> calls print <strong><code>4</code></strong>.</li>
</ol>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Midterm Student Paper Reports 09-12-2017 &amp; 10-12-2017</em>).</p>',
    urdu_answer: 'یونین کا سائز ہمیشہ اس کے سب سے بڑے ممبر (یہاں int/float = 4 بائٹس) کے برابر رہتا ہے، چاہے اس میں پہلے char رکھا جائے یا int۔ اس لیے دونوں بار آؤٹ پٹ 4 پرنٹ ہوگا۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 14
const longQuestions = [
  {
    stem: 'Write a complete C++ program that swaps two unsigned integers without using a temporary third variable (using the Bitwise XOR operator).',
    correct: `<p>Complete C++ program taking two unsigned integers and swapping them in-place via Bitwise Exclusive OR (<code>^</code>):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    unsigned int a, b;

    cout &lt;&lt; "Enter first number (a): ";
    cin &gt;&gt; a;
    cout &lt;&lt; "Enter second number (b): ";
    cin &gt;&gt; b;

    cout &lt;&lt; "\\nBefore Swapping: a = " &lt;&lt; a &lt;&lt; ", b = " &lt;&lt; b &lt;&lt; endl;

    // Swapping using Bitwise XOR operator
    a = a ^ b;
    b = b ^ a;
    a = a ^ b;

    cout &lt;&lt; "After Swapping:  a = " &lt;&lt; a &lt;&lt; ", b = " &lt;&lt; b &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> as a 5-mark subjective question (<em>CS201 Midterm 07 June 2017 Q22</em>, <em>Handouts Page 250</em>).</p>',
    urdu_answer: 'یہ مکمل C++ پروگرام صارف سے دو unsigned int اعداد لے کر بغیر کسی تیسرے ویری ایبل کے تین بٹ وائز XOR اسٹیٹمنٹس (a = a ^ b; b = b ^ a; a = a ^ b;) کی مدد سے ان کی قیمتیں آپس میں بدل کر دکھاتا ہے۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Write a C++ program that demonstrates the memory size differences between a structure and a union containing the same data members.',
    correct: `<p>Complete C++ program comparing <code>sizeof</code> for a <code>struct</code> and a <code>union</code> with identical members (<code>char</code>, <code>int</code>, <code>float</code>):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

struct MyStruct {
    char c;   // 1 byte
    int i;    // 4 bytes
    float f;  // 4 bytes
};

union MyUnion {
    char c;   // 1 byte
    int i;    // 4 bytes
    float f;  // 4 bytes
};

int main() {
    cout &lt;&lt; "Size occupied by MyStruct = " &lt;&lt; sizeof(MyStruct) &lt;&lt; " bytes" &lt;&lt; endl;
    cout &lt;&lt; "Size occupied by MyUnion  = " &lt;&lt; sizeof(MyUnion) &lt;&lt; " bytes" &lt;&lt; endl;
    return 0;
}</code></pre>
<p><strong>Sample Output (32-bit/64-bit typical alignment):</strong></p>
<pre><code>Size occupied by MyStruct = 12 bytes  (Sum of members + alignment padding)
Size occupied by MyUnion  = 4 bytes   (Equal to largest member: int / float)</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Current Midterm Paper Reports (09-12-2017 &amp; 10-12-2017)</em>.</p>',
    urdu_answer: 'اس پروگرام میں یکساں ممبرز (char, int, float) پر مشتمل ایک struct اور ایک union بنا کر sizeof() پرنٹ کیا گیا ہے۔ MyStruct میں تمام ممبرز کی مجموعی جگہ (مع پیڈنگ 12 بائٹس) جبکہ MyUnion میں صرف سب سے بڑے ممبر (4 بائٹس) کے برابر میموری ظاہر ہوتی ہے۔',
    marks: 5,
    time: 6
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 14.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Bitwise Questions for CS201 Lecture 14.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 14.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 14 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
