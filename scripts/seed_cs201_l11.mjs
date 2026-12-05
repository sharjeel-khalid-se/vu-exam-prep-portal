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

// 2. Create or fetch Lecture 11 for CS201
let lec11 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 11").get(cs201.id);
if (!lec11) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 11, ?)
  `).run(
    cs201.id,
    'Pointers: Memory Addresses, & and * Operators, Pointer Arithmetic & Call by Reference'
  );
  lec11 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 11 with ID: ${lec11.id}`);
} else {
  console.log(`CS201 Lecture 11 found with ID: ${lec11.id}`);
}

const lId = lec11.id;

// 3. Clear existing questions for Lecture 11 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 11.`);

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

// 10 MCQs for CS201 Lecture 11
const mcqs = [
  {
    stem: 'Which operator is used to access the value of a variable pointed to by a pointer?',
    options: {
      a: '* operator',
      b: '-> operator',
      c: '&& operator',
      d: '& operator'
    },
    correct: 'a',
    explanation: '<p>The unary <strong><code>*</code> operator</strong> (dereference or indirection operator) retrieves or modifies the value stored at the memory address held by a pointer. Appeared <strong>20+ times</strong> (<em>Midterm 2010 Q4</em>, <em>Moaaz Midterm Collection Q13</em>, <em>vuZs Papers Q13</em>).</p>',
    urdu_answer: 'پوائنٹر جس میموری ایڈریس کی طرف اشارہ کر رہا ہو وہاں موجود قیمت تک رسائی حاصل کرنے کے لیے * (Dereference) آپریٹر استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'Which operator is used to access the memory address of a variable?',
    options: {
      a: '* operator',
      b: '-> operator',
      c: '&& operator',
      d: '& operator'
    },
    correct: 'd',
    explanation: '<p>The unary <strong><code>&amp;</code> operator</strong> (address-of operator) returns the memory location address of its operand variable. Appeared <strong>20+ times</strong> (<em>Midterm Exam Paper Q14</em>, <em>Moaaz Collection Q14</em>, <em>Sadia Ali File Q8</em>).</p>',
    urdu_answer: 'کسی ویری ایبل کا میموری ایڈریس معلوم کرنے کے لیے & (Address-of) آپریٹر استعمال ہوتا ہے۔'
  },
  {
    stem: 'When a pointer is incremented, it actually jumps the number of memory addresses ______.',
    options: {
      a: 'According to its data type',
      b: '1 byte exactly',
      c: '1 bit exactly',
      d: 'A pointer variable cannot be incremented'
    },
    correct: 'a',
    explanation: '<p>Pointer arithmetic scales automatically by the size of the target type: incrementing a pointer advances it by <code>sizeof(type)</code> bytes (<strong>According to its data type</strong>, e.g., 4 bytes for <code>int*</code>, 1 byte for <code>char*</code>). Appeared <strong>18+ times</strong> (<em>Spring 2010 Q6</em>, <em>Spring 2011 Q6</em>, <em>Moaaz Solved Papers Q6</em>).</p>',
    urdu_answer: 'جب کسی پوائنٹر میں اضافہ (Increment) کیا جاتا ہے تو وہ اپنی ڈیٹا ٹائپ کے سائز کے مطابق (According to its data type) میموری ایڈریسز آگے بڑھتا ہے۔'
  },
  {
    stem: 'How many bytes will the integer pointer intPtr move in the statement intPtr += 3; (assuming int occupies 4 bytes)?',
    options: {
      a: '3 bytes',
      b: '6 bytes',
      c: '12 bytes',
      d: '24 bytes'
    },
    correct: 'c',
    explanation: '<p>Adding $3$ to an <code>int*</code> advances the address by $3 \\times \\text{sizeof(int)} = 3 \\times 4 = 12$ bytes. Appeared <strong>15+ times</strong> (<em>Spring 2010 Q11</em>, <em>Fall 2008 Q11</em>, <em>Moaaz Midterm File Q11</em>).</p>',
    urdu_answer: 'انٹیجر پوائنٹر intPtr += 3 کرنے پر 3 × 4 = 12 بائٹس آگے بڑھے گا (کیونکہ ایک int چار بائٹس لیتا ہے)۔'
  },
  {
    stem: 'Suppose that an integer type pointer contains memory address 0x22f220. What will be the new memory address if we increment this pointer by one (ptr++)?',
    options: {
      a: '0x22f221',
      b: '0x22f222',
      c: '0x22f223',
      d: '0x22f224'
    },
    correct: 'd',
    explanation: '<p>Incrementing a 4-byte <code>int*</code> adds 4 bytes to the hexadecimal address: <code>0x22f220 + 4 = <strong>0x22f224</strong></code>. Appeared <strong>10+ times</strong> (<em>CS201 Current Midterm Paper Q2</em>, <em>Moaaz Collection Q2</em>).</p>',
    urdu_answer: 'انٹیجر پوائنٹر میں ptr++ کرنے پر میموری ایڈریس میں 4 بائٹس کا اضافہ ہوتا ہے، اس لیے 0x22f220 بڑھ کر 0x22f224 ہو جائے گا۔'
  },
  {
    stem: 'What will be the correct syntax to assign an array named arr to a pointer ptr?',
    options: {
      a: '*ptr = arr;',
      b: 'ptr = arr;',
      c: '*ptr = arr[0];',
      d: 'ptr = &arr;'
    },
    correct: 'b',
    explanation: '<p>Because an array name evaluates to the memory address of its first element (<code>&amp;arr[0]</code>), assigning an array to a pointer uses <strong><code>ptr = arr;</code></strong> without dereferencing or adding <code>&amp;</code>. Appeared <strong>12+ times</strong> (<em>Fall 2008 Q10</em>, <em>Moaaz Collection Q10</em>, <em>vuZs Papers Q10</em>).</p>',
    urdu_answer: 'چونکہ ایرے کا نام خود اپنے پہلے عنصر کا ایڈریس ہوتا ہے، اس لیے پوائنٹر کو ایرے تفویض کرنے کا درست طریقہ ptr = arr; ہے۔'
  },
  {
    stem: 'Which of the following is the correct statement for the declaration const int *ptr = &x;?',
    options: {
      a: 'ptr is a constant pointer',
      b: 'ptr is a constant integer pointer',
      c: 'ptr is a constant pointer to int',
      d: 'ptr is a pointer to const int'
    },
    correct: 'd',
    explanation: '<p>Reading right-to-left, <code>const int *ptr</code> declares that <strong><code>ptr</code> is a pointer to <code>const int</code></strong>: the pointer itself can be reassigned to another address, but the integer value cannot be modified through <code>*ptr</code>. Appeared <strong>15+ times</strong> (<em>Midterm 2010 Q8</em>, <em>Moaaz Collection Q8</em>, <em>Sadia Ali File Q8</em>).</p>',
    urdu_answer: 'const int *ptr = &x; کا مطلب ہے کہ ptr ایک کانسٹینٹ انٹیجر کی طرف اشارہ کرنے والا پوائنٹر (pointer to const int) ہے، یعنی *ptr کے ذریعے x کی قیمت تبدیل نہیں کی جا سکتی۔'
  },
  {
    stem: 'Pointers are special types of variables in which ______ is stored.',
    options: {
      a: 'Value of a variable',
      b: 'Memory address',
      c: 'Character string',
      d: 'Data type'
    },
    correct: 'b',
    explanation: '<p>Unlike normal variables that hold data values directly, pointer variables store the <strong>Memory address</strong> of another variable or object. Appeared <strong>15+ times</strong> (<em>CS201 Quiz No. 2 2016 Q7</em>, <em>Moaaz Collection Q7</em>).</p>',
    urdu_answer: 'پوائنٹرز خاص قسم کے ویری ایبلز ہوتے ہیں جن میں کسی دوسرے ویری ایبل کا میموری ایڈریس (Memory address) محفوظ کیا جاتا ہے۔'
  },
  {
    stem: 'The name of an array is a constant pointer which contains the memory address of the ______ of the array.',
    options: {
      a: 'First element',
      b: 'Last element',
      c: 'Second element',
      d: 'None of the given options'
    },
    correct: 'a',
    explanation: '<p>An array identifier acts as a constant pointer holding the base memory address of the <strong>First element</strong> (<code>arr[0]</code>). Appeared <strong>15+ times</strong> (<em>CS201 Quiz No. 2 Q8</em>, <em>Sadia Ali File Q8</em>).</p>',
    urdu_answer: 'ایرے کا نام ایک مستقل پوائنٹر (Constant pointer) ہوتا ہے جس میں ایرے کے پہلے عنصر (First element) کا میموری ایڈریس ہوتا ہے۔'
  },
  {
    stem: 'Which arithmetic operation is NOT allowed on pointer variables?',
    options: {
      a: 'Adding an integer to a pointer',
      b: 'Subtracting an integer from a pointer',
      c: 'Subtracting two pointers of the same type',
      d: 'Multiplication of two pointers'
    },
    correct: 'd',
    explanation: '<p>In C++, you can add/subtract integers to/from a pointer or subtract two pointers of the same array/type, but <strong>Multiplication of two pointers</strong> (as well as pointer addition or division) is illegal. Reference: <em>CS201 Past Paper MCQs Collection Q13</em>.</p>',
    urdu_answer: 'پوائنٹر ویری ایبلز پر دو پوائنٹرز کو ضرب دینا (Multiplication of two pointers) یا تقسیم کرنا C++ میں جائز نہیں ہے۔'
  }
];

// 8 Short Questions (5 Conceptual + 3 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is a Pointer? What operator is used to assign a pointer the address of another variable?',
    correct: `<p>A <strong>Pointer</strong> is a special variable designed to store the <strong>memory address</strong> of another variable rather than holding a normal data value directly.</p>
<p>The <strong>Address-of operator (<code>&amp;</code>)</strong> is used to obtain a variable&rsquo;s memory address and assign it to a pointer:</p>
<pre><code>int i = 10;
int *ptr = &amp;i; // ptr stores the memory address of variable i</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>Fall 2008 Q19</em>, <em>Moaaz Solved Subjective Q19</em>, <em>Sadia Ali File</em>).</p>',
    urdu_answer: 'پوائنٹر ایک خاص ویری ایبل ہے جو کسی دوسرے ویری ایبل کا میموری ایڈریس محفوظ کرتا ہے۔ کسی ویری ایبل کا ایڈریس پوائنٹر کو دینے کے لیے & (Address-of) آپریٹر استعمال کیا جاتا ہے، مثلاً int *ptr = &i;۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is meant by *num and &num?',
    correct: `<p>In C++ pointer expressions:</p>
<ol>
  <li><strong><code>*num</code> (Dereference / Indirection Operator):</strong> Accesses or modifies the actual <strong>value</strong> stored at the memory address held inside pointer variable <code>num</code>.</li>
  <li><strong><code>&amp;num</code> (Address-of Operator):</strong> Returns the <strong>memory address</strong> of the variable <code>num</code> itself.</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Current Midterm Paper Collection Q17</em>.</p>',
    urdu_answer: '1. *num (ڈی ریفرنس آپریٹر): اس میموری ایڈریس پر رکھی اصل قیمت تک رسائی دیتا ہے جس کی طرف پوائنٹر num اشارہ کر رہا ہے۔ 2. &num (ایڈریس آپریٹر): خود ویری ایبل num کا میموری ایڈریس فراہم کرتا ہے۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'What happens when a pointer is incremented (ptr++)? How many bytes does it move?',
    correct: `<p>When a pointer is incremented (e.g., <code>ptr++</code>), it does <strong>not</strong> simply add 1 byte to the address. Instead, C++ advances the pointer by <strong><code>sizeof(data_type)</code> bytes</strong> so that it points to the next contiguous element of its declared type.</p>
<ul>
  <li>Incrementing an <code>int *</code> moves it forward by <strong>4 bytes</strong> (assuming 4-byte <code>int</code>).</li>
  <li>Incrementing a <code>char *</code> moves it forward by <strong>1 byte</strong>.</li>
  <li>Incrementing a <code>double *</code> moves it forward by <strong>8 bytes</strong>.</li>
</ul>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>Spring 2010 Q19</em>, <em>Spring 2013 Q3</em>, <em>Fall 2008 Q20</em>).</p>',
    urdu_answer: 'جب کسی پوائنٹر میں اضافہ (ptr++) کیا جاتا ہے تو وہ محض 1 بائٹ نہیں بلکہ اپنی ڈیٹا ٹائپ کے سائز (sizeof(data_type) بائٹس) کے برابر آگے بڑھتا ہے تاکہ اگلے عنصر کی طرف اشارہ کر سکے؛ مثلاً int* چار بائٹس اور char* ایک بائٹ آگے جاتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Identify the errors in the following code segment and give reasons:\nmain() {\n    int x = 10\n    const int *ptr = &x;\n    *ptr = 5;\n}',
    correct: `<p>Two errors prevent this code segment from compiling:</p>
<ol>
  <li><strong>Syntax Error (Missing Semicolon):</strong> Line <code>int x = 10</code> is missing its terminating semicolon (<code>;</code>). (Also, standard C++ requires return type <code>int main()</code>.)</li>
  <li><strong>Compile-Time Assignment Error (Modifying via Pointer to <code>const</code>):</strong> <code>ptr</code> is declared as <code>const int *ptr = &amp;x;</code> (a pointer to a constant integer). Because the target is read-only through <code>ptr</code>, attempting <code>*ptr = 5;</code> is illegal and causes a compilation error.</li>
</ol>`,
    explanation: '<p>Appeared <strong>8+ times</strong> (<em>Fall 2012 Current Paper Q2</em>, <em>10-12-2017 Paper Q2</em>, <em>09-12-2017 Paper Q3</em>).</p>',
    urdu_answer: 'اس کوڈ میں دو غلطیاں ہیں: 1. سنٹیکس ایرر: int x = 10 کے آخر میں سیمی کولن (;) غائب ہے (اور main سے پہلے int ہونا چاہیے)۔ 2. کمپائل ایرر: const int *ptr کی وجہ سے پوائنٹر کے ذریعے x کی قیمت تبدیل کرنا ممنوع ہے، لہٰذا *ptr = 5; غلطی پیدا کرے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Declare an integer array longroutes (of size 10) and pointer routePtr, and assign the starting address of array longroutes to routePtr.',
    correct: `<p>Correct C++ statements:</p>
<pre><code>int longroutes[10];
int *routePtr;
routePtr = longroutes; // Assigns starting address (&amp;longroutes[0]) to routePtr</code></pre>`,
    explanation: '<p>Appeared <strong>6+ times</strong> (<em>CS201 Current Midterm Paper Q3</em>, <em>Spring 2015 Paper Q24</em>).</p>',
    urdu_answer: 'مطلوبہ اسٹیٹمنٹس یہ ہیں: int longroutes[10]; int *routePtr; routePtr = longroutes; (ایرے کا نام خود اس کا ابتدائی ایڈریس پوائنٹر کو منتقل کر دیتا ہے)۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'Consider the following code segment. What will be the output?\nint arr[6] = {2, 3, 7, 4, 5, 6};\nint *ptr1 = &arr[1];\nint *ptr2 = &arr[4];\ncout << (ptr2 - ptr1);',
    correct: `<p><strong>Output: <code>3</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>ptr1</code> stores the memory address of <code>arr[1]</code> (index <code>1</code>).</li>
  <li><code>ptr2</code> stores the memory address of <code>arr[4]</code> (index <code>4</code>).</li>
  <li>Subtracting two pointers into the same array yields the <strong>number of elements between them</strong> (not bytes): <code>4 - 1 = <strong>3</strong></code>.</li>
</ol>`,
    explanation: '<p>Demonstrates pointer subtraction yielding element distance. Appeared <strong>12+ times</strong> (<em>Spring 2010 Q9</em>, <em>Moaaz Midterm File Q9</em>, <em>Sadia Ali File Q9</em>).</p>',
    urdu_answer: 'ptr1 انڈیکس 1 (arr[1]) کی طرف اور ptr2 انڈیکس 4 (arr[4]) کی طرف اشارہ کر رہا ہے۔ دو پوائنٹرز کی تفریق (ptr2 - ptr1) ان کے درمیان موجود عناصر کی تعداد بتاتی ہے یعنی 4 - 1 = 3، لہٰذا آؤٹ پٹ 3 آئے گا۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'Find the output of the following C++ code:\n#include <iostream>\nusing namespace std;\nint main() {\n    int age = 25;\n    int *ptr = &age;\n    cout << ptr << endl;\n    cout << *ptr + 25 << endl;\n    cout << &ptr << endl;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>0x... (Hexadecimal memory address of variable age)
50
0x... (Hexadecimal memory address of pointer ptr itself)</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>cout &lt;&lt; ptr</code> outputs the memory address stored inside <code>ptr</code> (which is <code>&amp;age</code>).</li>
  <li><code>cout &lt;&lt; *ptr + 25</code> dereferences <code>ptr</code> to obtain <code>25</code> and adds <code>25</code> &rarr; <strong><code>50</code></strong>.</li>
  <li><code>cout &lt;&lt; &amp;ptr</code> outputs the distinct memory address where the pointer variable <code>ptr</code> itself resides in RAM.</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Cleaned Notes Section 3 Q12</em>, <em>Saqib Student Exam Report 06-02-2026</em>.</p>',
    urdu_answer: 'پہلی لائن پر age کا میموری ایڈریس (جو ptr میں محفوظ ہے)، دوسری لائن پر *ptr + 25 یعنی 25 + 25 = 50، اور تیسری لائن پر خود پوائنٹر ptr کا اپنا میموری ایڈریس پرنٹ ہوگا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Write down the output of the following code segment:\nint x[10] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9};\nint *xptr;\nxptr = &x[5];\ncout << *(xptr++) + 1;',
    correct: `<p><strong>Output: <code>6</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>xptr</code> points to <code>x[5]</code>, whose value is <code>5</code>.</li>
  <li>In <code>*(xptr++) + 1</code>, post-increment <code>xptr++</code> evaluates using the current address <code>&amp;x[5]</code> first, so <code>*xptr</code> yields <code>5</code>.</li>
  <li>Adding <code>1</code> produces <code>5 + 1 = <strong>6</strong></code> (and afterward <code>xptr</code> advances to <code>&amp;x[6]</code>).</li>
</ol>`,
    explanation: '<p>Reference: <em>Midterm 07-June-2014 Question 1 (2 Marks)</em>.</p>',
    urdu_answer: 'xptr پانچویں انڈیکس x[5] (قیمت 5) کی طرف اشارہ کر رہا ہے۔ پوسٹ-انکریمنٹ xptr++ کی وجہ سے پہلے موجودہ قیمت 5 لی جائے گی، اس میں 1 جمع ہو کر 6 پرنٹ ہوگا اور بعد میں پوائنٹر x[6] پر جائے گا۔',
    marks: 2,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 11
const longQuestions = [
  {
    stem: 'Write a C++ program and swap function to interchange two values using pointers (Call by Reference).',
    correct: `<p>Complete C++ program swapping two integer variables via pointer parameters (pass-by-reference using addresses):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

// Function to swap two values using pointers
void swap(int *xptr, int *yptr) {
    int temp = *xptr;
    *xptr = *yptr;
    *yptr = temp;
}

int main() {
    int a = 15, b = 30;
    cout &lt;&lt; "Before swap: a = " &lt;&lt; a &lt;&lt; ", b = " &lt;&lt; b &lt;&lt; endl;

    // Passing addresses of a and b
    swap(&amp;a, &amp;b);

    cout &lt;&lt; "After swap: a = " &lt;&lt; a &lt;&lt; ", b = " &lt;&lt; b &lt;&lt; endl;
    return 0;
}</code></pre>
<p><strong>How It Works:</strong> Passing <code>&amp;a</code> and <code>&amp;b</code> allows <code>swap</code> to dereference <code>*xptr</code> and <code>*yptr</code> and directly mutate the caller&rsquo;s variables in memory.</p>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Handouts Lecture 11 Page 144</em>, <em>June 11 2014 Paper Q2</em>, <em>Zain Exam Report 03-06-2026</em>).</p>',
    urdu_answer: 'دو قیمتیں آپس میں بدلنے کے لیے main() سے ان کے ایڈریس (&a, &b) فنکشن swap(int *xptr, int *yptr) کو بھیجے جاتے ہیں۔ فنکشن temp کے ذریعے *xptr اور *yptr کی قیمتیں بدلتا ہے جس سے اصل a اور b کی قیمتیں بدل جاتی ہیں۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Write a C++ program which declares and initializes an integer array of 10 elements and then, using a pointer, displays the array elements in reverse order.',
    correct: `<p>Complete C++ program pointing to the last element (<code>&amp;arr[9]</code>) and decrementing the pointer backward through the array:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int arr[10] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    int *ptr = &amp;arr[9]; // Point to the last element of the array

    cout &lt;&lt; "Array elements in reverse order:" &lt;&lt; endl;
    for (int i = 0; i &lt; 10; i++) {
        cout &lt;&lt; *ptr &lt;&lt; " ";
        ptr--; // Move pointer backward to previous integer
    }
    cout &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Current Midterm Paper (Spring 2015 Question 25)</em>.</p>',
    urdu_answer: 'اس پروگرام میں 10 عناصر کی ایرے بنا کر پوائنٹر ptr کو آخری عنصر &arr[9] کا ایڈریس دیا جاتا ہے۔ پھر 10 بار لوپ چلا کر *ptr پرنٹ کیا جاتا ہے اور ptr-- کے ذریعے پوائنٹر کو ایک ایک عنصر پیچھے لایا جاتا ہے۔',
    marks: 5,
    time: 6
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 11.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 11.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 11.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 11 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
