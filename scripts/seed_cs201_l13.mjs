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

// 2. Create or fetch Lecture 13 for CS201
let lec13 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 13").get(cs201.id);
if (!lec13) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 13, ?)
  `).run(
    cs201.id,
    'Structures (struct): Declaration, Dot & Arrow Operators, Pointers, Arrays & Nested Structures'
  );
  lec13 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 13 with ID: ${lec13.id}`);
} else {
  console.log(`CS201 Lecture 13 found with ID: ${lec13.id}`);
}

const lId = lec13.id;

// 3. Clear existing questions for Lecture 13 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 13.`);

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

// 8 MCQs for CS201 Lecture 13
const mcqs = [
  {
    stem: 'A structure is a collection of ______ under a single name.',
    options: {
      a: 'Only Functions',
      b: 'Only Variables / Data members',
      c: 'Both Functions and Variables',
      d: 'Only Data types'
    },
    correct: 'b',
    explanation: '<p>In procedural C/C++ structure definitions covered in CS201 midterms, a <code>struct</code> groups related heterogeneous <strong>Variables / Data members</strong> under one name. Appeared <strong>20+ times</strong> (<em>Moaaz Midterm Collection Q16</em>, <em>vuZs Papers Q16</em>, <em>Sadia Ali File Q16</em>).</p>',
    urdu_answer: 'اسٹرکچر (Structure) ایک ہی نام کے تحت مختلف اقسام کے ویری ایبلز یا ڈیٹا ممبرز (Variables / Data members) کا مجموعہ ہوتا ہے۔'
  },
  {
    stem: 'To access the data members of a structure variable, which operator is used?',
    options: {
      a: 'Dot operator (.)',
      b: 'Dereference operator (*)',
      c: 'Arrow operator (->)',
      d: 'Address operator (&)'
    },
    correct: 'a',
    explanation: '<p>Data members of an ordinary structure variable are accessed using the member access <strong>Dot operator (<code>.</code>)</strong> (e.g., <code>s1.GPA = 3.5;</code>). Appeared <strong>25+ times</strong> (<em>Spring 2010 Q4</em>, <em>Moaaz Collection Q4</em>, <em>Sadia Ali File Q4</em>).</p>',
    urdu_answer: 'اسٹرکچر ویری ایبل کے ڈیٹا ممبرز تک براہِ راست رسائی کے لیے ڈاٹ آپریٹر (.) استعمال کیا جاتا ہے، مثلاً s1.GPA۔'
  },
  {
    stem: 'To access the data members of a structure using a pointer to that structure, which operator is used?',
    options: {
      a: 'Dot operator (.)',
      b: 'Arrow operator (->)',
      c: 'Scope resolution operator (::)',
      d: 'Modulus operator (%)'
    },
    correct: 'b',
    explanation: '<p>When accessing structure members through a structure pointer variable, the <strong>Arrow operator (<code>-&gt;</code>)</strong> is used (e.g., <code>sptr-&gt;GPA</code>, equivalent to <code>(*sptr).GPA</code>). Appeared <strong>18+ times</strong> (<em>Moaaz Midterm Collection Q13</em>, <em>vuZs Papers Q13</em>, <em>Sadia Ali File Q13</em>).</p>',
    urdu_answer: 'پوائنٹر کے ذریعے اسٹرکچر کے ڈیٹا ممبرز تک رسائی حاصل کرنے کے لیے ایرو آپریٹر (->) استعمال کیا جاتا ہے، مثلاً sptr->GPA۔'
  },
  {
    stem: 'Declaring a structure definition (e.g., struct Student { ... };) allocates memory in RAM.',
    options: {
      a: 'True',
      b: 'False'
    },
    correct: 'b',
    explanation: '<p><strong>False</strong>. Defining a <code>struct</code> creates only a blueprint/type template; actual memory in RAM is allocated only when variables/instances of that structure type are declared. Appeared <strong>15+ times</strong> (<em>Midterm Paper 2010 Q12</em>, <em>vuZs Team Papers Q12</em>).</p>',
    urdu_answer: 'یہ بیان غلط (False) ہے؛ اسٹرکچر کی محض تعریف (Definition) لکھنے سے میموری مختص نہیں ہوتی، بلکہ میموری اس وقت ملتی ہے جب اس اسٹرکچر کا کوئی ویری ایبل بنایا جائے۔'
  },
  {
    stem: 'Which operator has a higher precedence in C++?',
    options: {
      a: 'Dereference operator (*)',
      b: 'Dot operator (.)',
      c: 'Addition operator (+)',
      d: 'Equal operator (=)'
    },
    correct: 'b',
    explanation: '<p>The <strong>Dot operator (<code>.</code>)</strong> has higher precedence than the dereference operator (<code>*</code>). That is why <code>*sptr.name</code> fails to compile and must be written as <code>(*sptr).name</code> or <code>sptr-&gt;name</code>. Appeared <strong>15+ times</strong> (<em>Spring 2010 Q5</em>, <em>Moaaz Solved Papers Q5</em>).</p>',
    urdu_answer: 'ڈاٹ آپریٹر (.) کی ترجیح (Precedence) ڈی ریفرنس آپریٹر (*) سے زیادہ ہوتی ہے، اسی وجہ سے *sptr.name کے بجائے (*sptr).name یا sptr->name لکھا جاتا ہے۔'
  },
  {
    stem: 'Dealing with structures and functions, passing structure variables by ______ is the most economical and efficient method.',
    options: {
      a: 'Call by value',
      b: 'Call by reference / pointer',
      c: 'Call by name',
      d: 'Global copy'
    },
    correct: 'b',
    explanation: '<p>Passing large structures by value copies every member onto the call stack. Passing by <strong>Call by reference / pointer</strong> pushes only a memory address (typically 4 bytes), making it far faster and more economical. Appeared <strong>12+ times</strong> (<em>Midterm Paper 2010 Q8</em>, <em>vuZs Papers Q8</em>).</p>',
    urdu_answer: 'فنکشنز میں اسٹرکچرز بھیجتے وقت کال بائی ریفرنس یا پوائنٹر (Call by reference / pointer) سب سے زیادہ کفایتی اور تیز طریقہ ہے کیونکہ اس میں پورے اسٹرکچر کی کاپی کے بجائے صرف میموری ایڈریس بھیجا جاتا ہے۔'
  },
  {
    stem: 'By default, all structure data members in C/C++ are ______.',
    options: {
      a: 'public',
      b: 'private',
      c: 'protected',
      d: 'static'
    },
    correct: 'a',
    explanation: '<p>Unlike C++ <code>class</code> members (which default to <code>private</code>), all members of a C/C++ <code>struct</code> are <strong><code>public</code></strong> by default and directly accessible via dot/arrow operators. Appeared <strong>10+ times</strong> (<em>CS201 Online Exam Paper Q15</em>).</p>',
    urdu_answer: 'C/C++ میں اسٹرکچر کے تمام ڈیٹا ممبرز ڈیفالٹ طور پر public ہوتے ہیں (کلاسز کے برعکس جہاں ممبرز private ہوتے ہیں)۔'
  },
  {
    stem: 'What will happen if two variables s1 and s2 belong to the same structure type and we write s2 = s1;?',
    options: {
      a: 'Generates a syntax error',
      b: 'Generates a compile-time error',
      c: 'Copies all data members of s1 to s2 element-by-element',
      d: 'Compares the memory addresses of s1 and s2'
    },
    correct: 'c',
    explanation: '<p>Unlike raw arrays, structures support direct assignment between variables of the exact same <code>struct</code> type: <code>s2 = s1;</code> <strong>copies all data members of <code>s1</code> to <code>s2</code> element-by-element</strong>. Reference: <em>CS201 Handouts Page 230</em>.</p>',
    urdu_answer: 'اگر s1 اور s2 ایک ہی اسٹرکچر ٹائپ کے ہوں تو s2 = s1; لکھنے سے s1 کے تمام ڈیٹا ممبرز کی قیمتیں خود بخود s2 میں کاپی ہو جاتی ہیں۔'
  }
];

// 6 Short Questions (5 Conceptual + 1 Memory Calculation)
const shortQuestions = [
  {
    stem: 'What is a Structure (struct) in C++? Write its general syntax.',
    correct: `<p>A <strong>Structure (<code>struct</code>)</strong> is a user-defined composite data type that groups related variables of potentially different data types (data members) under a single name so they can be treated as one logical unit.</p>
<pre><code>struct StructureName {
    data_type member1;
    data_type member2;
    // ...
}; // Trailing semicolon is mandatory

StructureName var1, var2; // Declaring structure variables</code></pre>`,
    explanation: '<p>Appeared <strong>20+ times</strong> across midterm papers (<em>Spring 2010 Q18</em>, <em>Fall 2011 Q18</em>, <em>Sadia Ali File Q18</em>).</p>',
    urdu_answer: 'اسٹرکچر ایک صارف کی بنائی ہوئی ڈیٹا ٹائپ ہے جو مختلف قسم کے متعلقہ ویری ایبلز کو ایک نام کے نیچے جمع کرتی ہے۔ اس کے آخر میں سیمی کولن (;) لازمی آتا ہے: struct Name { type m1; type m2; };۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Consider the structure Customer:\nstruct Customer {\n    int custnum;\n    int salary;\n    float commission;\n};\nWrite the line of code to assign 2000 to the salary member for structure variable cust1.',
    correct: `<p>Use the member access <strong>dot operator (<code>.</code>)</strong> on structure variable <code>cust1</code>:</p>
<pre><code>cust1.salary = 2000;</code></pre>`,
    explanation: '<p>Appeared <strong>15+ times</strong> (<em>Midterm Spring 2010 Q19</em>, <em>Sadia Ali File Q19</em>, <em>Moaaz Midterm Collection Q19</em>).</p>',
    urdu_answer: 'اسٹرکچر ویری ایبل cust1 کے ممبر salary کو 2000 قیمت دینے کے لیے ڈاٹ آپریٹر استعمال کرتے ہوئے cust1.salary = 2000; لکھا جائے گا۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'Differentiate between the Dot operator (.) and Arrow operator (->) with respect to structures.',
    correct: `<p>Both operators access structure members, depending on whether you hold a value variable or a pointer:</p>
<ol>
  <li><strong>Dot Operator (<code>.</code>):</strong> Used to access data members directly through a regular <strong>structure variable</strong> (e.g., <code>s1.GPA = 3.8;</code>).</li>
  <li><strong>Arrow Operator (<code>-&gt;</code>):</strong> Used to access data members indirectly through a <strong>pointer to a structure</strong> (e.g., <code>sptr-&gt;GPA = 3.8;</code>, shorthand for <code>(*sptr).GPA = 3.8;</code>).</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 232</em>.</p>',
    urdu_answer: '1. ڈاٹ آپریٹر (.): عام اسٹرکچر ویری ایبل کے ذریعے ممبرز تک رسائی کے لیے استعمال ہوتا ہے (مثلاً s1.GPA)۔ 2. ایرو آپریٹر (->): اسٹرکچر پوائنٹر کے ذریعے ممبرز تک رسائی کے لیے استعمال ہوتا ہے (مثلاً sptr->GPA جو (*sptr).GPA کا مختصر متبادل ہے)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is an Array of Structures? Write an example declaration.',
    correct: `<p>An <strong>Array of Structures</strong> stores multiple structure variables of the same <code>struct</code> type in contiguous memory locations.</p>
<pre><code>struct Student {
    char name[50];
    float GPA;
};

Student s[100]; // Declares an array of 100 Student structures
s[0].GPA = 3.5; // Accesses GPA of the first student</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 233</em>.</p>',
    urdu_answer: 'جب ایک ہی اسٹرکچر ٹائپ کے کئی ویری ایبلز کو لگاتار میموری میں محفوظ کرنا ہو تو اسٹرکچرز کی ایرے بنائی جاتی ہے، مثلاً Student s[100]; اور پہلے طالب علم کے ممبر تک s[0].GPA سے رسائی ملتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain the concept of Nested Structures with a brief example.',
    correct: `<p>A <strong>Nested Structure</strong> occurs when a member variable inside one structure is itself a variable of another structure type:</p>
<pre><code>struct Address {
    char city[30];
    char country[30];
};

struct Student {
    char name[50];
    Address stdAdd; // Nested structure member
    float GPA;
};

Student s1;
// Accessing nested member using chained dot operators:
cout &lt;&lt; s1.stdAdd.city;</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 228</em>.</p>',
    urdu_answer: 'نیسٹڈ اسٹرکچر (Nested Structure) سے مراد ایک اسٹرکچر کے اندر کسی دوسرے اسٹرکچر کا ویری ایبل بطور ڈیٹا ممبر شامل کرنا ہے۔ اس کے اندرونی ممبر تک دو بار ڈاٹ آپریٹر لگا کر رسائی ملتی ہے، مثلاً s1.stdAdd.city۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Consider the structure definition below. Assuming char occupies 1 byte, int occupies 4 bytes, and float occupies 4 bytes, calculate the total size allocated in memory for a variable of this structure type:\nstruct Student {\n    char name[60];\n    int age;\n    float GPA;\n};',
    correct: `<p><strong>Step-by-Step Memory Calculation:</strong></p>
<ol>
  <li><code>char name[60]</code>: $60 \\times 1\\text{ byte} = 60\\text{ bytes}$.</li>
  <li><code>int age</code>: $4\\text{ bytes}$.</li>
  <li><code>float GPA</code>: $4\\text{ bytes}$.</li>
  <li><strong>Total Size:</strong> $60 + 4 + 4 = \\mathbf{68\\text{ bytes}}$ <em>(sum of member sizes, excluding any compiler alignment padding)</em>.</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 233</em>.</p>',
    urdu_answer: 'میموری کا حساب: char name[60] = 60 بائٹس، int age = 4 بائٹس، اور float GPA = 4 بائٹس۔ کل مجموعی میموری = 60 + 4 + 4 = 68 بائٹس۔',
    marks: 3,
    time: 3
  }
];

// 3 Long Questions for CS201 Lecture 13
const longQuestions = [
  {
    stem: 'Write a complete C++ program that defines a structure student with members name, course, age, and year, initializes a variable s1, and displays its values using both (*sptr) and arrow (->) pointer operators.',
    correct: `<p>Complete C++ program demonstrating structure pointer declaration, explicit parenthesized dereferencing <code>(*sptr).member</code>, and arrow operator <code>sptr-&gt;member</code>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

// Declaration of student structure
struct student {
    char name[30];
    char course[50];
    int age;
    int year;
};

int main() {
    // Initializing variable s1
    student s1 = {"Ali", "CS201- Introduction to Programming", 22, 2026};

    // Pointer to structure
    student *sptr = &amp;s1;

    cout &lt;&lt; "Displaying structure data using (*sptr) notation:" &lt;&lt; endl;
    cout &lt;&lt; "Name: " &lt;&lt; (*sptr).name &lt;&lt; endl;
    cout &lt;&lt; "Course: " &lt;&lt; (*sptr).course &lt;&lt; endl;
    cout &lt;&lt; "Age: " &lt;&lt; (*sptr).age &lt;&lt; endl;
    cout &lt;&lt; "Year: " &lt;&lt; (*sptr).year &lt;&lt; endl &lt;&lt; endl;

    cout &lt;&lt; "Displaying structure data using arrow (-&gt;) operator:" &lt;&lt; endl;
    cout &lt;&lt; "Name: " &lt;&lt; sptr-&gt;name &lt;&lt; endl;
    cout &lt;&lt; "Course: " &lt;&lt; sptr-&gt;course &lt;&lt; endl;
    cout &lt;&lt; "Age: " &lt;&lt; sptr-&gt;age &lt;&lt; endl;
    cout &lt;&lt; "Year: " &lt;&lt; sptr-&gt;year &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Midterm 28-05-2013 Q5</em>, <em>Spring 2017 Paper Report Q5</em>, <em>Handouts Pages 231&ndash;232</em>).</p>',
    urdu_answer: 'اس پروگرام میں student اسٹرکچر کا پوائنٹر sptr = &s1 بنایا گیا ہے۔ ڈاٹ (.) کی ترجیح زیادہ ہونے کی وجہ سے پہلے (*sptr).member اور پھر اس کے مختصر متبادل sptr->member کے ذریعے تمام معلومات پرنٹ کی گئی ہیں۔',
    marks: 5,
    time: 7
  },
  {
    stem: 'Write a C++ structure definition and program for Inventory having partName, partNumber, and stock.',
    correct: `<p>Complete C++ program defining the <code>Inventory</code> structure and displaying an initialized record:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

struct Inventory {
    char partName[30];
    int partNumber;
    int stock;
};

int main() {
    Inventory item1 = {"Gears", 1002, 250};

    cout &lt;&lt; "Part Name: " &lt;&lt; item1.partName &lt;&lt; endl;
    cout &lt;&lt; "Part Number: " &lt;&lt; item1.partNumber &lt;&lt; endl;
    cout &lt;&lt; "Stock Available: " &lt;&lt; item1.stock &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>8+ times</strong> (<em>CS201 Midterm Dec 2012 Q2</em>, <em>Spring 2015 Paper Q25</em>).</p>',
    urdu_answer: 'Inventory اسٹرکچر میں partName[30]، partNumber، اور stock ممبرز شامل کر کے item1 ویری ایبل کو قیمتیں دی گئی ہیں اور ڈاٹ آپریٹر سے پرنٹ کیا گیا ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program that defines a structure Triangle with members base, hypotenuse, and perpendicular, takes input from the user, and prints the values.',
    correct: `<p>Complete C++ program prompting for three floating-point members of <code>Triangle</code> and outputting its specifications:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

struct Triangle {
    float base;
    float hypotenuse;
    float perpendicular;
};

int main() {
    Triangle t1;

    cout &lt;&lt; "Enter Base of Triangle: ";
    cin &gt;&gt; t1.base;
    cout &lt;&lt; "Enter Perpendicular of Triangle: ";
    cin &gt;&gt; t1.perpendicular;
    cout &lt;&lt; "Enter Hypotenuse of Triangle: ";
    cin &gt;&gt; t1.hypotenuse;

    cout &lt;&lt; "\\nTriangle Specifications:" &lt;&lt; endl;
    cout &lt;&lt; "Base = " &lt;&lt; t1.base &lt;&lt; endl;
    cout &lt;&lt; "Perpendicular = " &lt;&lt; t1.perpendicular &lt;&lt; endl;
    cout &lt;&lt; "Hypotenuse = " &lt;&lt; t1.hypotenuse &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Midterm Paper (07 June 2017 Q5)</em>.</p>',
    urdu_answer: 'Triangle اسٹرکچر میں base، hypotenuse اور perpendicular کو float رکھا گیا ہے۔ main() میں cin کے ذریعے t1 کے تینوں ممبرز میں ان پٹ لے کر cout سے تفصیلات دکھائی جاتی ہیں۔',
    marks: 5,
    time: 5
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 13.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Calculation Questions for CS201 Lecture 13.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 13.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 13 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
