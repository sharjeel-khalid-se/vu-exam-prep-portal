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

// 2. Create or fetch Lecture 20 for CS201
let lec20 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 20").get(cs201.id);
if (!lec20) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 20, ?)
  `).run(
    cs201.id,
    'Structures (struct), Pointers & Functions with Structures, sizeof & Unions (union)'
  );
  lec20 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 20 with ID: ${lec20.id}`);
} else {
  console.log(`CS201 Lecture 20 found with ID: ${lec20.id}`);
}

const lId = lec20.id;

// 3. Clear existing questions for Lecture 20 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 20.`);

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

// 8 MCQs for CS201 Lecture 20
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
    explanation: '<p>A <code>union</code> uses the exact same block syntax and member access operator (<code>.</code>) as a <strong>Structure (<code>struct</code>)</strong>, replacing the <code>struct</code> keyword with <code>union</code>. Appeared <strong>20+ times</strong> (<em>Spring 2010 Q16</em>, <em>Sadia Ali File Q16</em>, <em>Moaaz Midterm Collection Q16</em>, <em>Paper 2008 Q16</em>).</p>',
    urdu_answer: 'C/C++ میں union لکھنے کا سنٹیکس بالکل Structure (struct) جیسا ہوتا ہے۔'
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
    explanation: '<p>Because all members of a <code>union</code> overlap at the same memory location, only <strong>One object / value</strong> can be stored validly at a time. Appeared <strong>15+ times</strong> (<em>CS201 Midterm Paper 2010 Q16</em>, <em>Moaaz Collection Q16</em>, <em>Sadia Ali File</em>).</p>',
    urdu_answer: 'یونین ایک وقت میں میموری کے اندر اپنے ممبرز میں سے صرف ایک آبجیکٹ یا قیمت (One object / value) محفوظ رکھ سکتی ہے۔'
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
    explanation: '<p>A <code>union</code> is allocated memory equal to the size of its largest data member. Since <code>double</code> occupies 8 bytes, <code>sizeof(VAZ)</code> is <strong>8 bytes</strong>. Appeared <strong>18+ times</strong> (<em>Midterm Paper 2 2010 Q16</em>, <em>vuZs Team Papers Q16</em>, <em>Moaaz Collection Q16</em>).</p>',
    urdu_answer: 'یونین کا سائز اس کے سب سے بڑے ممبر کے برابر ہوتا ہے۔ یہاں double 8 بائٹس کا ہے اس لیے sizeof(VAZ) کا جواب 8 bytes ہوگا۔'
  },
  {
    stem: 'Declaring a structure definition (e.g., struct Student { ... };) allocates memory in RAM.',
    options: {
      a: 'True',
      b: 'False'
    },
    correct: 'b',
    explanation: '<p><strong>False</strong>. Defining a <code>struct</code> creates only a data type template; memory is allocated in RAM only when variables/instances of that structure type are declared. Appeared <strong>15+ times</strong> (<em>Midterm Paper 2010 Q12</em>, <em>vuZs Team Papers Q12</em>, <em>Sadia Ali File Q17</em>).</p>',
    urdu_answer: 'یہ بیان غلط (False) ہے؛ اسٹرکچر کی تعریف لکھنے سے میموری مختص نہیں ہوتی بلکہ اس وقت ہوتی ہے جب اس کا ویری ایبل بنایا جائے۔'
  },
  {
    stem: 'By default, all data members in a C/C++ struct are ______.',
    options: {
      a: 'public',
      b: 'private',
      c: 'protected',
      d: 'static'
    },
    correct: 'a',
    explanation: '<p>All members of a C/C++ <code>struct</code> default to <strong><code>public</code></strong> visibility (unlike <code>class</code> members which default to <code>private</code>). Appeared <strong>20+ times</strong> (<em>CS201 Online Quiz No. 1 Q15</em>, <em>Sadia Ali File Q18</em>, <em>vuZs Papers</em>).</p>',
    urdu_answer: 'C/C++ کے struct میں تمام ڈیٹا ممبرز ڈیفالٹ طور پر public ہوتے ہیں۔'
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
    explanation: '<p>Passing structure variables by <strong>Call by reference / pointer</strong> pushes only a small memory address onto the stack instead of duplicating every member of the structure. Appeared <strong>18+ times</strong> (<em>Midterm Paper 2010 Q6</em>, <em>Moaaz Solved Papers Q6</em>, <em>Sadia Ali File Q6</em>).</p>',
    urdu_answer: 'فنکشنز کو اسٹرکچر بھیجنے کا سب سے کفایتی اور مؤثر طریقہ کال بائی ریفرنس یا پوائنٹر (Call by reference / pointer) ہے کیونکہ اس میں صرف میموری ایڈریس بھیجا جاتا ہے۔'
  },
  {
    stem: 'To access a structure member name using a pointer to structure sPtr, which expression is valid?',
    options: {
      a: '*sPtr.name',
      b: '(*sPtr).name or sPtr->name',
      c: 'sPtr..name',
      d: '&sPtr.name'
    },
    correct: 'b',
    explanation: '<p>Because the dot operator (<code>.</code>) has higher precedence than dereference (<code>*</code>), <code>*sPtr.name</code> is invalid; parentheses must be used as <strong><code>(*sPtr).name</code> or <code>sPtr-&gt;name</code></strong>. Appeared <strong>15+ times</strong> (<em>Fall 2008 Q18</em>, <em>Moaaz Midterm Collection Q18</em>, <em>Sadia Ali File Q18</em>).</p>',
    urdu_answer: 'ڈاٹ آپریٹر (.) کی ترجیح (*) سے زیادہ ہونے کی وجہ سے درست طریقہ (*sPtr).name یا sPtr->name ہے۔'
  },
  {
    stem: 'What happens if two variables s1 and s2 belong to the same structure type and we write s2 = s1;?',
    options: {
      a: 'Generates a syntax error',
      b: 'Generates a compile-time error',
      c: 'Copies all data members of s1 to s2 element-by-element',
      d: 'Compares the memory addresses of s1 and s2'
    },
    correct: 'c',
    explanation: '<p>For variables of the same <code>struct</code> type, direct assignment <code>s2 = s1;</code> <strong>copies all data members of <code>s1</code> to <code>s2</code> element-by-element</strong>. Reference: <em>CS201 Handouts Lecture 20 Page 230</em>.</p>',
    urdu_answer: 'اگر s1 اور s2 ایک ہی اسٹرکچر ٹائپ کے ہوں تو s2 = s1; لکھنے سے s1 کے تمام ممبرز کی قیمتیں s2 میں کاپی ہو جاتی ہیں۔'
  }
];

// 6 Short Questions (4 Conceptual + 2 Tracing/Memory Calculation)
const shortQuestions = [
  {
    stem: 'What is a Structure (struct) in C++? Write its general definition syntax.',
    correct: `<p>A <strong>Structure (<code>struct</code>)</strong> is a user-defined composite data type that groups related variables of different data types (data members) under a single entity name.</p>
<pre><code>struct StructureName {
    data_type member1;
    data_type member2;
}; // Semicolon is mandatory

StructureName var1, var2; // Declaring structure variables</code></pre>`,
    explanation: '<p>Appeared <strong>20+ times</strong> (<em>Spring 2010 Q18</em>, <em>Fall 2011 Q18</em>, <em>Sadia Ali File Q18</em>).</p>',
    urdu_answer: 'اسٹرکچر ایک صارف کی بنائی ہوئی ڈیٹا ٹائپ ہے جو مختلف اقسام کے متعلقہ ویری ایبلز کو ایک نام کے تحت جمع کرتی ہے۔ اس کے اختتام پر سیمی کولن (;) لازمی آتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What are the similarities and differences between Structures (struct) and Unions (union)?',
    correct: `<p><strong>Similarities:</strong> Both <code>struct</code> and <code>union</code> are user-defined data types, use identical definition syntax ending with <code>;</code>, group multiple data members, and access members with <code>.</code> or <code>-&gt;</code>.</p>
<p><strong>Differences:</strong></p>
<ol>
  <li><strong>Memory Allocation:</strong> In a <code>struct</code>, each member gets its own separate memory address; in a <code>union</code>, all members <strong>share the exact same memory location</strong>.</li>
  <li><strong>Total Memory Size:</strong> A <code>struct</code> size equals the sum of all member sizes (plus padding); a <code>union</code> size equals only its <strong>largest member</strong>.</li>
  <li><strong>Simultaneous Storage:</strong> A <code>struct</code> holds valid values for all members simultaneously; a <code>union</code> holds a valid value for only <strong>one member at a time</strong>.</li>
</ol>`,
    explanation: '<p>Appeared <strong>18+ times</strong> (<em>Midterm 2008 Q21</em>, <em>Moaaz Solved Subjective Q21</em>, <em>Sadia Ali File Q21</em>, <em>vuStudy Papers</em>).</p>',
    urdu_answer: 'مشابہت: دونوں کا سنٹیکس اور ممبرز تک رسائی (. یا ->) ایک جیسی ہے۔ فرق: struct میں ہر ممبر کو الگ میموری ملتی ہے اور سب بیک وقت قیمت رکھ سکتے ہیں، جبکہ union میں تمام ممبرز ایک ہی میموری لوکیشن شیئر کرتے ہیں، سائز سب سے بڑے ممبر جتنا ہوتا ہے، اور ایک وقت میں صرف ایک قیمت درست رہتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Consider the structure Customer:\nstruct Customer {\n    int custnum;\n    int salary;\n    float commission;\n};\nWrite the line of code to assign 2000 to the salary member for structure variable cust1.',
    correct: `<p>Using the dot operator (<code>.</code>) to assign <code>2000</code> to <code>salary</code>:</p>
<pre><code>cust1.salary = 2000;</code></pre>`,
    explanation: '<p>Appeared <strong>15+ times</strong> (<em>Midterm Spring 2010 Q19</em>, <em>Sadia Ali File Q19</em>, <em>Moaaz Midterm Collection Q19</em>).</p>',
    urdu_answer: 'اسٹرکچر ویری ایبل cust1 کے ممبر salary کو 2000 قیمت دینے کے لیے cust1.salary = 2000; لکھا جائے گا۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'Is it possible to evaluate the memory size of a structure in C++? If yes, how?',
    correct: `<p><strong>Yes.</strong> You can determine the exact memory size occupied by a structure type or structure variable using the built-in <strong><code>sizeof</code> operator</strong>:</p>
<pre><code>cout &lt;&lt; sizeof(Student);   // Size of structure type
cout &lt;&lt; sizeof(structVar); // Size of structure variable</code></pre>
<p>It returns the total number of bytes allocated in memory for all data members (including compiler alignment padding).</p>`,
    explanation: '<p>Reference: <em>CS201 Midterm Solved Papers Q18</em>.</p>',
    urdu_answer: 'جی ہاں، C++ میں sizeof آپریٹر کی مدد سے کسی اسٹرکچر یا اس کے ویری ایبل کی کل میموری بائٹس معلوم کی جا سکتی ہیں، مثلاً sizeof(structVar) یا sizeof(Student)۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'Write down the output of the code given below:\n#include <iostream>\nusing namespace std;\nunion mytypes_t {\n    char c;\n    int i;\n    float f;\n} mytypes;\nint main() {\n    mytypes.c = \'H\';\n    mytypes.i = 15;\n    cout << sizeof(mytypes) << endl;\n    mytypes.i = 15;\n    mytypes.c = \'H\';\n    cout << sizeof(mytypes) << endl;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>4
4</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li>In <code>union mytypes_t</code>, <code>char c</code> (1 byte), <code>int i</code> (4 bytes), and <code>float f</code> (4 bytes) share the same memory location.</li>
  <li>The size of <code>mytypes</code> equals its largest member (<code>float</code> / <code>int</code> = 4 bytes), regardless of assignment order.</li>
  <li>Both <code>cout &lt;&lt; sizeof(mytypes)</code> statements print <strong><code>4</code></strong>.</li>
</ol>`,
    explanation: '<p>Appeared <strong>10+ times</strong> across paper reports (<em>Spring 2010 Q23</em>, <em>09-12-2017</em>, <em>10-12-2017</em>).</p>',
    urdu_answer: 'یونین کا سائز ہمیشہ اس کے سب سے بڑے ممبر (4 بائٹس) کے برابر رہتا ہے چاہے ممبرز کو کسی بھی ترتیب سے قیمت دی جائے۔ اس لیے دونوں بار آؤٹ پٹ 4 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Consider the structure definition below. Assuming char occupies 1 byte and int occupies 4 bytes, calculate the total size allocated in memory for variable s1:\nstruct student {\n    char name[64];\n    char course[128];\n    int age;\n    int year;\n};\nstudent s1;',
    correct: `<p><strong>Step-by-Step Memory Calculation:</strong></p>
<ol>
  <li><code>char name[64]</code>: $64 \\times 1 = 64\\text{ bytes}$.</li>
  <li><code>char course[128]</code>: $128 \\times 1 = 128\\text{ bytes}$.</li>
  <li><code>int age</code>: $4\\text{ bytes}$.</li>
  <li><code>int year</code>: $4\\text{ bytes}$.</li>
  <li><strong>Total Size:</strong> $64 + 128 + 4 + 4 = \\mathbf{200\\text{ bytes}}$.</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 20 Page 229</em>.</p>',
    urdu_answer: 'میموری کا حساب: name[64] = 64 بائٹس، course[128] = 128 بائٹس، age = 4 بائٹس، اور year = 4 بائٹس۔ کل مجموعی سائز = 64 + 128 + 4 + 4 = 200 بائٹس۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 20
const longQuestions = [
  {
    stem: 'Write a complete C++ program that defines a student structure (name, course, age, GPA), initializes a record, includes a helper function to write structure data to an ofstream, and displays the student details and sizeof(s1).',
    correct: `<p>Complete C++ program defining <code>student</code>, passing the structure to a file-output helper function, displaying fields, and printing <code>sizeof(s1)</code>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

// Declaring student structure
struct student {
    char name[64];
    char course[128];
    int age;
    float GPA;
};

void writeData(ofstream &amp;outFile, student writeStudent) {
    outFile &lt;&lt; writeStudent.name &lt;&lt; endl;
    outFile &lt;&lt; writeStudent.course &lt;&lt; endl;
    outFile &lt;&lt; writeStudent.age &lt;&lt; endl;
    outFile &lt;&lt; writeStudent.GPA &lt;&lt; endl;
}

int main() {
    student s1 = {"Ali", "CS201-Introduction to Programming", 22, 3.8};

    cout &lt;&lt; "Student Name: " &lt;&lt; s1.name &lt;&lt; endl;
    cout &lt;&lt; "Course: " &lt;&lt; s1.course &lt;&lt; endl;
    cout &lt;&lt; "Age: " &lt;&lt; s1.age &lt;&lt; endl;
    cout &lt;&lt; "GPA: " &lt;&lt; s1.GPA &lt;&lt; endl;
    cout &lt;&lt; "Memory size occupied by s1 = " &lt;&lt; sizeof(s1) &lt;&lt; " bytes" &lt;&lt; endl;

    ofstream out("student.txt");
    if (out) {
        writeData(out, s1);
        out.close();
    }

    return 0;
}</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 20 Pages 228&ndash;230</em>.</p>',
    urdu_answer: 'اس پروگرام میں student اسٹرکچر بنا کر s1 کو ابتدائی قیمتیں دی گئی ہیں، writeData() فنکشن کے ذریعے اسے فائل میں لکھنے کا طریقہ دکھایا گیا ہے، اور اسکرین پر تمام معلومات کے ساتھ sizeof(s1) پرنٹ کیا گیا ہے۔',
    marks: 5,
    time: 7
  },
  {
    stem: 'Write a C++ program defining a Triangle structure with members base, hypotenuse, and perpendicular, reading values from the user and displaying them.',
    correct: `<p>Complete C++ program using <code>Triangle</code> structure with dot-operator member input and output:</p>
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
    explanation: '<p>Appeared as a 5-mark subjective question (<em>CS201 Midterm 07 June 2017 Q5</em>).</p>',
    urdu_answer: 'Triangle اسٹرکچر میں base، hypotenuse اور perpendicular ممبرز شامل کر کے main() میں t1 کے ذریعے ان پٹ لی گئی ہے اور تفصیلات پرنٹ کی گئی ہیں۔',
    marks: 5,
    time: 5
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 20.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Memory Questions for CS201 Lecture 20.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 20.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 20 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
