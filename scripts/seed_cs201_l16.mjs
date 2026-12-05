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

// 2. Create or fetch Lecture 16 for CS201
let lec16 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 16").get(cs201.id);
if (!lec16) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 16, ?)
  `).run(
    cs201.id,
    'Constructors, Overloading, Destructors, Copy Constructors, Shallow vs. Deep Copy & Lifecycle'
  );
  lec16 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 16 with ID: ${lec16.id}`);
} else {
  console.log(`CS201 Lecture 16 found with ID: ${lec16.id}`);
}

const lId = lec16.id;

// 3. Clear existing questions for Lecture 16 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 16.`);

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

// 10 MCQs for CS201 Lecture 16
const mcqs = [
  {
    stem: 'What is the name of a constructor function in C++?',
    options: {
      a: 'create()',
      b: 'main()',
      c: 'Same name as of the class',
      d: 'Any user-defined name'
    },
    correct: 'c',
    explanation: '<p>A constructor is a special member function that must carry the <strong>exact same name as of the class</strong> and declares no return type. Appeared <strong>25+ times</strong> (<em>Moaaz Midterm Collection Q1</em>, <em>vuZs Papers Q1</em>, <em>Sadia Ali File Q1</em>).</p>',
    urdu_answer: 'C++ میں کنسٹرکٹر فنکشن کا نام بالکل وہی ہوتا ہے جو اس کلاس کا نام (Same name as of the class) ہوتا ہے۔'
  },
  {
    stem: 'Which of the following functions CANNOT be overloaded in C++?',
    options: {
      a: 'Member function',
      b: 'Utility function',
      c: 'Constructor',
      d: 'Destructor'
    },
    correct: 'd',
    explanation: '<p>A class can have multiple overloaded constructors, member functions, and utility functions with distinct parameter lists, whereas a <strong>Destructor</strong> accepts zero arguments and therefore <strong>cannot be overloaded</strong> (there is strictly one destructor per class). Appeared <strong>20+ times</strong> (<em>Midterm Past Paper DOCs Q24</em>, <em>Moaaz Midterm File Q24</em>).</p>',
    urdu_answer: 'ڈسٹرکٹر (Destructor) کو اوور لوڈ نہیں کیا جا سکتا کیونکہ یہ کوئی پیرامیٹر نہیں لیتا اور ہر کلاس میں صرف ایک ہی ڈسٹرکٹر ہو سکتا ہے۔'
  },
  {
    stem: 'Which value is returned by the destructor of a class?',
    options: {
      a: 'A pointer to the class',
      b: 'An object of the class',
      c: 'A status code integer',
      d: 'Destructors do not return a value'
    },
    correct: 'd',
    explanation: '<p>Like constructors, <strong>destructors do not return a value</strong> and cannot specify any return type (not even <code>void</code>). Appeared <strong>18+ times</strong> (<em>Midterm Exam Paper Q24</em>, <em>Moaaz Collection Q24</em>).</p>',
    urdu_answer: 'کلاس کا ڈسٹرکٹر کوئی بھی قیمت واپس نہیں کرتا (Destructors do not return a value) اور نہ ہی اس کی کوئی ریٹرن ٹائپ لکھی جاتی ہے۔'
  },
  {
    stem: 'What is the sequence of events when allocating memory using the new operator for an object?',
    options: {
      a: 'Only block of memory is allocated for objects',
      b: 'Only constructor is called for objects',
      c: 'Memory is allocated first before calling constructor',
      d: 'Constructor is called first before allocating memory'
    },
    correct: 'c',
    explanation: '<p>When instantiating an object dynamically with <code>new</code>, raw <strong>memory is allocated first before calling the constructor</strong> so the constructor has valid storage in which to initialize the object&rsquo;s data members. Appeared <strong>15+ times</strong> (<em>CS201 Quiz No. 2 Q3</em>, <em>Moaaz Midterm Collection Q3</em>).</p>',
    urdu_answer: 'جب new آپریٹر کے ذریعے آبجیکٹ بنایا جاتا ہے تو پہلے میموری مختص کی جاتی ہے اور اس کے بعد کنسٹرکٹر کال ہوتا ہے (Memory is allocated first before calling constructor)۔'
  },
  {
    stem: 'Consider the statement: String str[5] = {String("Programming"), String("CS201")};. Which constructors will be invoked?',
    options: {
      a: 'Default constructor will call for all objects of array',
      b: 'Parameterized constructor will call for all objects of array',
      c: 'Parameterized constructor will call for first 2 objects and default constructor for remaining 3 objects',
      d: 'Default constructor will call for first 3 objects and parameterized for remaining 2'
    },
    correct: 'c',
    explanation: '<p>The array holds 5 <code>String</code> objects. The first 2 elements receive explicit string arguments and invoke the <strong>parameterized constructor</strong>, while the remaining 3 uninitialized elements automatically invoke the <strong>default constructor</strong>. Appeared <strong>15+ times</strong> (<em>CS201 Midterm Solved Papers Q8</em>, <em>Moaaz File Q8</em>).</p>',
    urdu_answer: 'اس 5 آبجیکٹس کی ایرے میں پہلے 2 عناصر کے لیے پیرامیٹرائزڈ کنسٹرکٹر اور باقی 3 عناصر کے لیے ڈیفالٹ کنسٹرکٹر کال ہوگا۔'
  },
  {
    stem: 'Copy constructor becomes necessary while dealing with ______ allocation in the class.',
    options: {
      a: 'Dynamic memory',
      b: 'Static memory',
      c: 'Constant memory',
      d: 'Virtual memory'
    },
    correct: 'a',
    explanation: '<p>When a class allocates <strong>Dynamic memory</strong> (via <code>new</code>) pointed to by a member pointer, the compiler&rsquo;s default memberwise shallow copy causes aliasing and double-free bugs, making a custom deep-copy <strong>copy constructor</strong> essential. Appeared <strong>20+ times</strong> (<em>Spring 2010 Q30</em>, <em>Moaaz Collection Q30</em>, <em>Sadia Ali File Q30</em>).</p>',
    urdu_answer: 'کلاس میں ڈائنامک میموری ایلوکیشن (Dynamic memory) استعمال کرتے وقت شیلو کاپی کے مسائل سے بچنے کے لیے کاپی کنسٹرکٹر بنانا ضروری ہو جاتا ہے۔'
  },
  {
    stem: 'When an object of class A is defined as a data member inside class B (Composition), the constructor of which class will be called FIRST?',
    options: {
      a: 'Class A (Inner contained object)',
      b: 'Class B (Outer enclosing class)',
      c: 'Both constructors are called simultaneously',
      d: 'Neither constructor is called'
    },
    correct: 'a',
    explanation: '<p>In object composition, member sub-objects must be initialized before the enclosing object&rsquo;s constructor body runs; therefore, the constructor of <strong>Class A (Inner contained object)</strong> executes first. Appeared <strong>22+ times</strong> (<em>Midterm Spring 2010 Q27</em>, <em>Moaaz Collection Q27</em>, <em>vuZs Papers Q27</em>).</p>',
    urdu_answer: 'کمپوزیشن میں جب کلاس A کا آبجیکٹ کلاس B کے اندر ہو تو سب سے پہلے اندرونی آبجیکٹ (Class A) کا کنسٹرکٹر چلتا ہے، اور اس کے بعد بیرونی کلاس B کا کنسٹرکٹر چلتا ہے۔'
  },
  {
    stem: 'When an object of class A is defined as a data member inside class B, the destructor of which class will be called FIRST?',
    options: {
      a: 'Class A',
      b: 'Class B (Outer enclosing class)',
      c: 'Both destructors are called simultaneously',
      d: 'Destructors are not called'
    },
    correct: 'b',
    explanation: '<p>Destruction always proceeds in exact reverse order of construction: the destructor of the outer enclosing <strong>Class B</strong> runs first, followed by the destructor of contained inner <strong>Class A</strong>. Appeared <strong>22+ times</strong> (<em>Midterm Spring 2010 Q27</em>, <em>Moaaz Collection Q27</em>).</p>',
    urdu_answer: 'تباہی (Destruction) کی ترتیب ہمیشہ الٹ ہوتی ہے؛ اس لیے سب سے پہلے بیرونی کلاس B کا ڈسٹرکٹر اور اس کے بعد اندرونی کلاس A کا ڈسٹرکٹر چلتا ہے۔'
  },
  {
    stem: 'When we define an array of objects (e.g., Date myDates[10];), how many times will the constructor be called?',
    options: {
      a: 'Constructor will call once for the whole array',
      b: 'Constructor will call for each object of the array (10 times)',
      c: 'Constructor will never be called',
      d: 'Depends on the size of the computer RAM'
    },
    correct: 'b',
    explanation: '<p>Every element in an array of objects is an individual class instance, so the default constructor is invoked once <strong>for each object of the array (10 times)</strong>. Appeared <strong>15+ times</strong> (<em>CS201 Quiz No. 1 Q1</em>, <em>Moaaz Collection Q1</em>).</p>',
    urdu_answer: 'جب آبجیکٹس کی ایرے (Date myDates[10];) بنائی جاتی ہے تو ایرے کے ہر ایک آبجیکٹ کے لیے الگ سے کنسٹرکٹر کال ہوتا ہے یعنی کل 10 مرتبہ۔'
  },
  {
    stem: 'What is the correct syntax for declaring a destructor for a class named MyClass?',
    options: {
      a: 'void ~MyClass();',
      b: '~MyClass();',
      c: 'MyClass~();',
      d: 'delete MyClass();'
    },
    correct: 'b',
    explanation: '<p>A destructor is declared using a tilde (<code>~</code>) immediately preceding the class name, empty parentheses, and no return type: <strong><code>~MyClass();</code></strong>. Reference: <em>CS201 Handouts Page 223</em>.</p>',
    urdu_answer: 'MyClass کے ڈسٹرکٹر کا درست سنٹیکس ~MyClass(); ہے (کلاس کے نام سے پہلے ~، بغیر ریٹرن ٹائپ اور بغیر کسی پیرامیٹر کے)۔'
  }
];

// 7 Short Questions (5 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is a Constructor? State its main properties.',
    correct: `<p>A <strong>Constructor</strong> is a special public member function automatically invoked whenever an object of a class is instantiated to initialize its data members to valid, meaningful values (preventing uninitialized garbage data).</p>
<p><strong>Main Properties:</strong></p>
<ol>
  <li>Has the <strong>exact same name</strong> as the class.</li>
  <li>Has <strong>no return type</strong> (not even <code>void</code>).</li>
  <li>Can be overloaded with different parameter lists (default, parameterized, or with default arguments).</li>
</ol>`,
    explanation: '<p>Appeared <strong>20+ times</strong> across midterms (<em>Spring 2010 Q12</em>, <em>Moaaz Subjective Q12</em>, <em>Sadia Ali File</em>).</p>',
    urdu_answer: 'کنسٹرکٹر کلاس کا ایک خاص فنکشن ہے جو آبجیکٹ بنتے ہی خود بخود چلتا ہے تاکہ ڈیٹا ممبرز کو درست ابتدائی قیمتیں دی جا سکیں۔ اس کی خصوصیات: 1. نام بالکل کلاس جیسا ہوتا ہے، 2. کوئی ریٹرن ٹائپ (حتیٰ کہ void بھی) نہیں ہوتی، 3. اسے اوور لوڈ کیا جا سکتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is a Destructor? When does an object get destroyed?',
    correct: `<p>A <strong>Destructor</strong> is a special member function prefixed with a tilde <code>~</code> (e.g., <code>~Date()</code>) responsible for cleanup tasks (such as freeing dynamic memory) before an object&rsquo;s memory is reclaimed.</p>
<ul>
  <li><strong>When an object is destroyed:</strong> Automatically when a local object <strong>goes out of scope</strong> (at block/function exit), or explicitly when <strong><code>delete</code></strong> is invoked on a dynamically allocated object pointer.</li>
  <li><strong>Rules:</strong> Takes zero arguments, returns no value, and <strong>cannot be overloaded</strong>.</li>
</ul>`,
    explanation: '<p>Appeared <strong>18+ times</strong> (<em>Spring 2011 Q34</em>, <em>Fall 2014 Q34</em>, <em>Moaaz Solved Papers Q34</em>).</p>',
    urdu_answer: 'ڈسٹرکٹر (~ClassName) وہ خاص فنکشن ہے جو آبجیکٹ کے ختم ہونے سے پہلے صفائی (جیسے ڈائنامک میموری آزاد کرنا) کے لیے خودکار طریقے سے چلتا ہے۔ آبجیکٹ اس وقت ختم ہوتا ہے جب وہ اپنے اسکوپ سے باہر جائے یا پوائنٹر پر delete چلایا جائے۔ اسے اوور لوڈ نہیں کیا جا سکتا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is a Copy Constructor? Write the prototype of the copy constructor for a Matrix class.',
    correct: `<p>A <strong>Copy Constructor</strong> initializes a newly created object as a copy of an existing object of the same class. It runs during pass-by-value, return-by-value, or direct initialization (<code>Matrix m2 = m1;</code>).</p>
<p><strong>Standard Prototype for <code>Matrix</code>:</strong></p>
<pre><code>Matrix(const Matrix &amp;other);</code></pre>
<p><em>Note:</em> Passing by reference (<code>&amp;</code>) with <code>const</code> is mandatory to prevent infinite recursion of copy constructor calls.</p>`,
    explanation: '<p>Appeared <strong>15+ times</strong> (<em>Fall 2012 Q25</em>, <em>Spring 2013 Q25</em>, <em>Moaaz Collection Q25</em>).</p>',
    urdu_answer: 'کاپی کنسٹرکٹر پہلے سے موجود آبجیکٹ کی مدد سے نیا آبجیکٹ بناتا ہے۔ Matrix کلاس کے لیے اس کا پروٹوٹائپ Matrix(const Matrix &other); ہے۔ ریفرنس (&) لگانا لازمی ہے ورنہ لامحدود ریکرشن پیدا ہو جائے گی۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Differentiate between Shallow Copy and Deep Copy.',
    correct: `<p>Comparison between compiler default shallow copy and custom deep copy:</p>
<ul>
  <li><strong>Shallow Copy:</strong> Copies data members bit-for-bit/member-by-member. If the class contains a pointer to heap memory, only the pointer address is duplicated, so both objects share the <em>same</em> memory block. Destroying one object frees that memory, leaving the other with a dangling pointer.</li>
  <li><strong>Deep Copy:</strong> Implemented via a custom copy constructor (and assignment operator) that allocates a <strong>fresh, independent block of dynamic memory</strong> for the new object and copies the actual pointed-to data contents.</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Pages 238&ndash;241</em>.</p>',
    urdu_answer: 'شیلو کاپی (Shallow Copy) میں صرف پوائنٹر کا ایڈریس کاپی ہوتا ہے جس سے دونوں آبجیکٹس ایک ہی میموری بلاک کی طرف اشارہ کرتے ہیں اور ایک کے ختم ہونے پر دوسرا متاثر ہوتا ہے۔ ڈیپ کاپی (Deep Copy) میں نئے آبجیکٹ کے لیے نئی میموری مختص کر کے اصل مواد کی مکمل نقل بنائی جاتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'How can we initialize the data members of a contained object at construction time?',
    correct: `<p>Contained member objects are initialized at construction time using a <strong>Member Initializer List</strong> placed after a colon (<code>:</code>) in the enclosing class constructor&rsquo;s header, forwarding arguments directly to the contained object&rsquo;s constructor:</p>
<pre><code>PersonInfo::PersonInfo(char *nm, int m, int d, int y) : birthday(m, d, y) {
    // Enclosing constructor body
}</code></pre>`,
    explanation: '<p>Appeared <strong>15+ times</strong> (<em>Spring 2010 Q12</em>, <em>Spring 2011 Q28</em>, <em>Moaaz Collection Q12</em>, <em>vuZs Papers Q28</em>).</p>',
    urdu_answer: 'اندرونی (Contained) آبجیکٹ کے ڈیٹا ممبرز کو کنسٹرکشن کے وقت انیشلائز کرنے کے لیے بیرونی کلاس کے کنسٹرکٹر ہیڈر میں کولن (:) کے بعد ممبر انیشلائزر لسٹ (Member Initializer List) استعمال کی جاتی ہے، مثلاً : birthday(m, d, y)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following program:\n#include <iostream>\nusing namespace std;\nclass A {\npublic:\n    A() { cout << "\\n A Constructor ..."; }\n    ~A() { cout << "\\n A Destructor ..."; }\n};\nclass B {\nprivate:\n    A a;\npublic:\n    B() { cout << "\\n B Constructor ..."; }\n    ~B() { cout << "\\n B Destructor ..."; }\n};\nint main() {\n    B b;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>
 A Constructor ...
 B Constructor ...
 B Destructor ...
 A Destructor ...</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li>Creating <code>B b;</code> constructs its contained member <code>A a</code> first (&rarr; <code>A Constructor ...</code>), then runs <code>B()</code> (&rarr; <code>B Constructor ...</code>).</li>
  <li>When <code>b</code> leaves scope at <code>return 0;</code>, destruction proceeds in reverse order: <code>~B()</code> runs first (&rarr; <code>B Destructor ...</code>), followed by <code>~A()</code> (&rarr; <code>A Destructor ...</code>).</li>
</ol>`,
    explanation: '<p>Appeared <strong>15+ times</strong> (<em>CS201 Handouts Page 242</em>, <em>Midterm 2011 Subjective Q33</em>, <em>Moaaz File Q33</em>).</p>',
    urdu_answer: 'آبجیکٹ B b بنتے وقت پہلے اندرونی ممبر A کا کنسٹرکٹر اور پھر B کا کنسٹرکٹر چلے گا۔ پروگرام ختم ہونے پر ترتیب الٹ ہو گی: پہلے B کا ڈسٹرکٹر اور آخر میں A کا ڈسٹرکٹر چلے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following code:\n#include <iostream>\nusing namespace std;\nclass Date {\nprivate:\n    int day, month, year;\npublic:\n    Date() {\n        cout << "Default constructor called" << endl;\n        day = month = year = 1;\n    }\n    Date(int d, int m, int y) {\n        cout << "Parameterized constructor called" << endl;\n        day = d; month = m; year = y;\n    }\n};\nint main() {\n    Date d1;\n    Date d2(12, 10, 2026);\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>Default constructor called
Parameterized constructor called</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>Date d1;</code> matches the parameterless constructor <code>Date()</code> &rarr; prints <code>Default constructor called</code>.</li>
  <li><code>Date d2(12, 10, 2026);</code> matches the 3-argument constructor <code>Date(int, int, int)</code> &rarr; prints <code>Parameterized constructor called</code>.</li>
</ol>`,
    explanation: '<p>Demonstrates constructor overloading resolution. Reference: <em>CS201 Handouts Pages 223&ndash;224</em>.</p>',
    urdu_answer: 'پہلی لائن Date d1; پر بغیر پیرامیٹر والا ڈیفالٹ کنسٹرکٹر چلے گا، اور دوسری لائن Date d2(12, 10, 2026); پر تین آرگیومنٹس والا پیرامیٹرائزڈ کنسٹرکٹر کال ہوگا۔',
    marks: 3,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 16
const longQuestions = [
  {
    stem: 'Write a complete C++ program that defines a class String with constructors (default, parameterized, and deep-copy constructor) and a destructor to prevent memory leaks.',
    correct: `<p>Complete C++ <code>String</code> class demonstrating dynamic heap allocation across default, parameterized, and deep-copy constructors paired with a <code>delete []</code> destructor:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

class String {
private:
    char *c;

public:
    // Default / Parameterless Constructor
    String() {
        c = new char[1];
        c[0] = '\\0';
    }

    // Parameterized Constructor
    String(const char *s) {
        c = new char[strlen(s) + 1];
        strcpy(c, s);
    }

    // Copy Constructor (Deep Copy)
    String(const String &amp;other) {
        int length = strlen(other.c);
        c = new char[length + 1];
        strcpy(c, other.c);
    }

    // Destructor
    ~String() {
        delete [] c; // Frees dynamic memory
    }

    void print() {
        cout &lt;&lt; c &lt;&lt; endl;
    }
};

int main() {
    String s1("CS201 Programming");
    String s2 = s1; // Calls Copy Constructor

    cout &lt;&lt; "s1: "; s1.print();
    cout &lt;&lt; "s2: "; s2.print();

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>CS201 Handouts Pages 239&ndash;240</em>, <em>Spring 2015 Subjective Paper</em>).</p>',
    urdu_answer: 'اس پروگرام میں String کلاس میں ڈائنامک میموری کے لیے ڈیفالٹ کنسٹرکٹر، پیرامیٹرائزڈ کنسٹرکٹر، ڈیپ کاپی کنسٹرکٹر (جو نئی میموری لے کر مواد کاپی کرتا ہے)، اور آخر میں delete [] c والا ڈسٹرکٹر شامل کیا گیا ہے تاکہ میموری لیک نہ ہو۔',
    marks: 5,
    time: 7
  },
  {
    stem: 'Identify whether the Copy Constructor or Assignment Operator will be called in each of the following code segments and explain why:\n1. Matrix m1(m2);\n2. Matrix m1, m2; m1 = m2;\n3. Matrix m1 = m2;',
    correct: `<p>Distinguishing object initialization (<strong>Copy Constructor</strong>) from assignment onto an already-constructed object (<strong>Assignment Operator</strong>):</p>
<ol>
  <li><strong><code>Matrix m1(m2);</code> &rarr; Copy Constructor:</strong> Direct constructor syntax creating a brand-new object <code>m1</code> initialized from existing object <code>m2</code>.</li>
  <li><strong><code>Matrix m1, m2; m1 = m2;</code> &rarr; Assignment Operator:</strong> Both <code>m1</code> and <code>m2</code> were already constructed earlier; <code>m1 = m2;</code> overwrites the existing object <code>m1</code> using <code>operator=</code>.</li>
  <li><strong><code>Matrix m1 = m2;</code> &rarr; Copy Constructor:</strong> Even though the <code>=</code> symbol appears, <code>m1</code> is being declared and initialized for the first time in that statement, so C++ invokes the Copy Constructor rather than <code>operator=</code>.</li>
</ol>`,
    explanation: '<p>Appeared <strong>18+ times</strong> across paper sets (<em>Midterm Spring 2010 Q25</em>, <em>Moaaz Solved Papers Q25</em>, <em>vuZs Papers Q25</em>).</p>',
    urdu_answer: '1. Matrix m1(m2); میں نیا آبجیکٹ بن رہا ہے اس لیے کاپی کنسٹرکٹر چلے گا۔ 2. Matrix m1, m2; m1 = m2; میں دونوں آبجیکٹس پہلے سے بن چکے ہیں اس لیے اسائنمنٹ آپریٹر چلے گا۔ 3. Matrix m1 = m2; میں علامت = کے باوجود m1 پہلی بار بن رہا ہے اس لیے کاپی کنسٹرکٹر کال ہوگا۔',
    marks: 5,
    time: 5
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 16.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 16.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 16.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 16 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
