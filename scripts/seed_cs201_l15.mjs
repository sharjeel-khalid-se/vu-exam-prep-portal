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

// 2. Create or fetch Lecture 15 for CS201
let lec15 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 15").get(cs201.id);
if (!lec15) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 15, ?)
  `).run(
    cs201.id,
    'Classes & Objects, private/public Access Specifiers, Encapsulation, :: Operator & Setters/Getters'
  );
  lec15 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 15 with ID: ${lec15.id}`);
} else {
  console.log(`CS201 Lecture 15 found with ID: ${lec15.id}`);
}

const lId = lec15.id;

// 3. Clear existing questions for Lecture 15 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 15.`);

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

// 9 MCQs for CS201 Lecture 15
const mcqs = [
  {
    stem: 'Instances of a class are called ______.',
    options: {
      a: 'Data members',
      b: 'Objects',
      c: 'Member functions',
      d: 'Structures'
    },
    correct: 'b',
    explanation: '<p>A <code>class</code> acts as the blueprint/type definition, while concrete variables created from that class are its instances, called <strong>Objects</strong>. Appeared <strong>20+ times</strong> (<em>CS201 Solved MCQs Collection</em>, <em>Moaaz Midterm File</em>).</p>',
    urdu_answer: 'کلاس کی بنیاد پر بنائی گئی مثالوں (Instances) کو آبجیکٹس (Objects) کہا جاتا ہے۔'
  },
  {
    stem: 'By default, all data members and member functions in a C++ class are ______.',
    options: {
      a: 'public',
      b: 'private',
      c: 'protected',
      d: 'static'
    },
    correct: 'b',
    explanation: '<p>In C++, if no access specifier label is written at the top of a <code>class</code> body, every member defaults to <strong><code>private</code></strong> access. Appeared <strong>25+ times</strong> (<em>Midterm 2010 Q12</em>, <em>Moaaz Collection Q12</em>, <em>vuZs Papers Q12</em>).</p>',
    urdu_answer: 'C++ کلاس میں تمام ڈیٹا ممبرز اور ممبر فنکشنز ڈیفالٹ طور پر private ہوتے ہیں۔'
  },
  {
    stem: 'What is the fundamental difference between a class and a struct in C++?',
    options: {
      a: 'A struct cannot contain functions',
      b: 'A class cannot contain variables',
      c: 'Members of a class are private by default, whereas members of a struct are public by default',
      d: 'There is no difference between them'
    },
    correct: 'c',
    explanation: '<p>In C++, both <code>struct</code> and <code>class</code> can hold data members and member functions; their key language difference is default visibility: <strong>members of a <code>class</code> are <code>private</code> by default, whereas members of a <code>struct</code> are <code>public</code> by default</strong>. Appeared <strong>18+ times</strong> (<em>CS201 Handouts Page 226</em>, <em>Moaaz Midterm Collection Q15</em>).</p>',
    urdu_answer: 'C++ میں class اور struct کے درمیان بنیادی فرق یہ ہے کہ کلاس کے ممبرز ڈیفالٹ طور پر private ہوتے ہیں جبکہ اسٹرکچر کے ممبرز ڈیفالٹ طور پر public ہوتے ہیں۔'
  },
  {
    stem: 'Which operator is used to define a member function outside its class definition?',
    options: {
      a: 'Dot operator (.)',
      b: 'Arrow operator (->)',
      c: 'Scope Resolution Operator (::)',
      d: 'Modulus operator (%)'
    },
    correct: 'c',
    explanation: '<p>When a member function is declared inside a class and implemented externally, the <strong>Scope Resolution Operator (<code>::</code>)</strong> binds the definition to the class scope (e.g., <code>void Date::display()</code>). Appeared <strong>15+ times</strong> (<em>Spring 2010 Q14</em>, <em>Moaaz Solved Papers Q14</em>).</p>',
    urdu_answer: 'کلاس کے باہر کسی ممبر فنکشن کی تعریف لکھنے کے لیے اسکوپ ریزولوشن آپریٹر (::) استعمال کیا جاتا ہے، مثلاً void Date::display()۔'
  },
  {
    stem: 'Member functions defined inside a class definition are automatically treated by the compiler as ______ functions.',
    options: {
      a: 'Static',
      b: 'Virtual',
      c: 'Inline',
      d: 'Friend'
    },
    correct: 'c',
    explanation: '<p>Any member function whose complete body is written directly inside the class declaration is implicitly treated by the C++ compiler as an <strong><code>inline</code></strong> function. Reference: <em>CS201 Handouts Page 214</em>.</p>',
    urdu_answer: 'کلاس کی تعریف کے اندر ہی لکھے گئے ممبر فنکشنز کو کمپائلر خود بخود ان لائن (Inline) فنکشنز تصور کرتا ہے۔'
  },
  {
    stem: 'Encapsulation combines ______ and ______ into a single unit.',
    options: {
      a: 'Data members and Member functions',
      b: 'Pointers and Arrays',
      c: 'Header files and Source files',
      d: 'Input streams and Output streams'
    },
    correct: 'a',
    explanation: '<p>Object-oriented <strong>encapsulation</strong> bundles <strong>Data members and Member functions</strong> together inside a single class unit while hiding internal implementation details. Appeared <strong>12+ times</strong> (<em>CS201 Grand Quiz</em>, <em>Moaaz Collection Q3</em>).</p>',
    urdu_answer: 'انکیپسولیشن (Encapsulation) ڈیٹا ممبرز اور ممبر فنکشنز کو ایک ہی اکائی (کلاس) میں اکٹھا کرتی ہے۔'
  },
  {
    stem: 'Which access specifier constitutes the public interface of a class?',
    options: {
      a: 'private',
      b: 'public',
      c: 'protected',
      d: 'friend'
    },
    correct: 'b',
    explanation: '<p>Members placed under the <strong><code>public</code></strong> specifier (typically member functions like setters, getters, and service methods) form the class&rsquo;s external interface accessible to client code. Reference: <em>CS201 Handouts Page 209</em>.</p>',
    urdu_answer: 'کلاس کا پبلک انٹرفیس public ایکسیس اسپیسیفائر کے ذریعے فراہم کیا جاتا ہے تاکہ بیرونی پروگرام اس کے فنکشنز استعمال کر سکے۔'
  },
  {
    stem: 'A class definition statement in C++ must end with which symbol?',
    options: {
      a: 'Right curly brace } only',
      b: 'Semicolon ; after right brace };',
      c: 'Colon :',
      d: 'Period .'
    },
    correct: 'b',
    explanation: '<p>Just like <code>struct</code> definitions, a C++ <code>class</code> definition block must terminate with a <strong>semicolon <code>;</code> after the closing right brace (<code>};</code>)</strong>. Reference: <em>CS201 Solved MCQs Collection Q41</em>.</p>',
    urdu_answer: 'C++ میں کلاس کی تعریف کے اختتام پر دائیں بریکٹ کے بعد سیمی کولن (};) لگانا لازمی ہوتا ہے۔'
  },
  {
    stem: 'When an object of a class is declared, memory space is allocated for its ______.',
    options: {
      a: 'Member functions only',
      b: 'Data members',
      c: 'Both data members and member functions duplicated separately for each object',
      d: 'Neither data members nor functions'
    },
    correct: 'b',
    explanation: '<p>Every object instance receives its own separate RAM storage for its <strong>Data members</strong>, whereas member functions are stored once in code memory and shared across all objects of that class. Reference: <em>CS201 Handouts Page 225</em>.</p>',
    urdu_answer: 'جب کسی کلاس کا آبجیکٹ بنایا جاتا ہے تو ہر آبجیکٹ کے لیے اس کے ڈیٹا ممبرز (Data members) کے لیے الگ میموری مختص کی جاتی ہے، جبکہ ممبر فنکشنز سب آبجیکٹس میں مشترک ہوتے ہیں۔'
  }
];

// 7 Short Questions (5 Conceptual + 2 Error/Output Tracing)
const shortQuestions = [
  {
    stem: 'How do you differentiate an Object from a Class in C++?',
    correct: `<p>Key distinctions between a <strong>Class</strong> and an <strong>Object</strong>:</p>
<ul>
  <li><strong>Class:</strong> A user-defined data type (blueprint or template) specifying data members and member functions. Writing a class definition does <strong>not</strong> allocate memory in RAM.</li>
  <li><strong>Object:</strong> A concrete instance created from a class (e.g., <code>Date d1;</code>). Declaring an object allocates actual RAM storage for its data members. Multiple independent objects can be created from a single class.</li>
</ul>`,
    explanation: '<p>Appeared <strong>15+ times</strong> across archives (<em>Midterm / Final Solved Papers Q1</em>, <em>Sadia Ali File Q1</em>).</p>',
    urdu_answer: 'کلاس اور آبجیکٹ میں فرق: کلاس ایک نقشہ یا ڈیٹا ٹائپ ہے جو ڈیٹا ممبرز اور فنکشنز کا ڈھانچہ بتاتی ہے اور خود میموری نہیں گھیرتی؛ جبکہ آبجیکٹ اس کلاس کی ایک عملی مثال (Instance) ہے جس کے بننے پر ریم میں اس کے ڈیٹا ممبرز کے لیے میموری مختص ہوتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain the concepts of Data Encapsulation and Data Hiding in C++.',
    correct: `<p>Both concepts form foundational pillars of Object-Oriented Programming:</p>
<ul>
  <li><strong>Data Encapsulation:</strong> Bundling data (attributes/variables) and the operations (member functions) that act on that data together into a single cohesive unit called a <strong>class</strong>.</li>
  <li><strong>Data Hiding:</strong> Protecting internal object state from unintended external modification by placing data members inside the <code>private</code> section, exposing controlled access strictly via validated <code>public</code> member functions (setters/getters).</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 209</em>.</p>',
    urdu_answer: 'ڈیٹا انکیپسولیشن (Encapsulation) سے مراد ڈیٹا ممبرز اور ان پر کام کرنے والے فنکشنز کو ایک ہی اکائی (کلاس) میں بند کرنا ہے۔ ڈیٹا ہائیڈنگ (Data Hiding) کا مطلب اندرونی ڈیٹا کو private رکھ کر براہِ راست بیرونی رسائی سے بچانا اور صرف public فنکشنز کے ذریعے محفوظ رسائی دینا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Differentiate between private and public access specifiers in C++.',
    correct: `<p>Access specifiers govern member visibility inside a C++ class:</p>
<ol>
  <li><strong><code>private</code>:</strong> Members declared under <code>private</code> (the default for classes) are hidden from outside code and may be accessed or modified <strong>only by member functions of that same class</strong>.</li>
  <li><strong><code>public</code>:</strong> Members declared under <code>public</code> are accessible from anywhere in the program via an object and the dot operator (<code>.</code>). They constitute the class&rsquo;s public interface.</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Pages 209&ndash;210</em>.</p>',
    urdu_answer: '1. private ممبرز کلاس کے باہر سے پوشیدہ ہوتے ہیں اور صرف اسی کلاس کے ممبر فنکشنز انہیں استعمال یا تبدیل کر سکتے ہیں۔ 2. public ممبرز کلاس کا بیرونی انٹرفیس بناتے ہیں اور پروگرام میں کہیں سے بھی آبجیکٹ کے ساتھ ڈاٹ آپریٹر (.) لگا کر استعمال کیے جا سکتے ہیں۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is the Scope Resolution Operator (::) and why is it used with classes?',
    correct: `<p>The <strong>Scope Resolution Operator (<code>::</code>)</strong> binds a member function&rsquo;s external definition to its owning class scope when the function body is implemented outside the class header.</p>
<p>Prefixing the function name with <code>ClassName::</code> informs the compiler that the function belongs to that class and grants it full access to private members.</p>
<pre><code>void Date::setDay(int d) {
    day = d;
}</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 214</em>.</p>',
    urdu_answer: 'اسکوپ ریزولوشن آپریٹر (::) کلاس کے باہر کسی ممبر فنکشن کی مکمل تعریف لکھنے کے لیے استعمال ہوتا ہے۔ فنکشن کے نام سے پہلے ClassName:: لگانے سے کمپائلر کو معلوم ہو جاتا ہے کہ یہ فنکشن اس کلاس کا حصہ ہے اور اسے private ممبرز تک رسائی حاصل ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What are Setter and Getter functions? Why are they used in a class?',
    correct: `<p>Setters and Getters provide controlled access to encapsulated private class data:</p>
<ul>
  <li><strong>Setter Functions (Mutators):</strong> Public member functions (e.g., <code>setDay(int d)</code>) used to assign values to private data members, allowing <strong>validation checks</strong> before storing data.</li>
  <li><strong>Getter Functions (Accessors):</strong> Public member functions (e.g., <code>getDay()</code>) used to safely read and return the value of a private data member.</li>
  <li><strong>Purpose:</strong> They enforce encapsulation and protect internal state against invalid assignments (for example, rejecting month <code>13</code> or day <code>45</code>).</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Pages 214&ndash;215</em>.</p>',
    urdu_answer: 'سیٹر (Setter) فنکشنز (مثلاً setDay) پرائیویٹ ڈیٹا ممبرز کو جانچ پڑتال کے بعد نئی قیمت دینے کے لیے اور گیٹر (Getter) فنکشنز (مثلاً getDay) ان کی قیمت واپس حاصل کرنے کے لیے استعمال ہوتے ہیں تاکہ غلط ڈیٹا (جیسے مہینہ 13) سے بچا جا سکے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Identify the error in the following code segment and state the reason:\n#include <iostream>\nusing namespace std;\nclass Date {\n    int month;\n};\nint main() {\n    Date myDate;\n    myDate.month = 10;\n    cout << myDate.month;\n    return 0;\n}',
    correct: `<p><strong>Compilation Error: Accessing a <code>private</code> member outside the class.</strong></p>
<p><strong>Reason:</strong></p>
<ol>
  <li>Inside <code>class Date</code>, <code>int month;</code> has no explicit access specifier, so it defaults to <strong><code>private</code></strong>.</li>
  <li>Private members cannot be accessed directly from <code>main()</code> using <code>myDate.month</code>.</li>
  <li><strong>Fix:</strong> Either place <code>month</code> under <code>public:</code> or keep it <code>private</code> and provide public setter/getter functions (e.g., <code>setMonth(10)</code> / <code>getMonth()</code>).</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Page 209</em>.</p>',
    urdu_answer: 'اس کوڈ میں کمپائلیشن ایرر آئے گا کیونکہ class Date میں month کے ساتھ کوئی ایکسیس اسپیسیفائر نہیں لکھا گیا، لہٰذا وہ ڈیفالٹ طور پر private ہے۔ main() سے براہِ راست myDate.month تک رسائی ممکن نہیں؛ اسے public بنانا یا setter/getter استعمال کرنا ضروری ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What will be the output of the following code segment?\n#include <iostream>\nusing namespace std;\nclass Counter {\nprivate:\n    int count;\npublic:\n    void setCount(int c) { count = c; }\n    void show() { cout << count << " "; }\n};\nint main() {\n    Counter c1, c2;\n    c1.setCount(10);\n    c2.setCount(20);\n    c1.show();\n    c2.show();\n    return 0;\n}',
    correct: `<p><strong>Output: <code>10 20 </code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>c1</code> and <code>c2</code> are distinct instances of <code>Counter</code>, each possessing its own independent <code>count</code> variable in RAM.</li>
  <li><code>c1.setCount(10);</code> sets <code>c1.count = 10</code>.</li>
  <li><code>c2.setCount(20);</code> sets <code>c2.count = 20</code> without affecting <code>c1</code>.</li>
  <li><code>c1.show();</code> prints <code>10 </code>, and <code>c2.show();</code> prints <code>20 </code>.</li>
</ol>`,
    explanation: '<p>Illustrates independent per-object data member storage. Reference: <em>CS201 Handouts Page 215</em>.</p>',
    urdu_answer: 'c1 اور c2 کلاس Counter کے دو الگ آبجیکٹس ہیں جن کے اپنے الگ count ممبرز ہیں۔ c1 میں 10 اور c2 میں 20 سیٹ کرنے پر show() کالز بالترتیب 10 20 پرنٹ کریں گی۔',
    marks: 3,
    time: 2
  }
];

// 2 Long Questions for CS201 Lecture 15
const longQuestions = [
  {
    stem: 'Write a complete C++ program that defines a class Date with private data members day, month, year, public setter and getter member functions, and a display() function defined outside the class using ::.',
    correct: `<p>Complete C++ program demonstrating encapsulation, setter validation, getters, and external member definition via Scope Resolution Operator (<code>::</code>):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Date {
private:
    int day;
    int month;
    int year;

public:
    // Setter functions
    void setDay(int d) {
        if (d &gt;= 1 &amp;&amp; d &lt;= 31) day = d;
        else day = 1;
    }
    void setMonth(int m) {
        if (m &gt;= 1 &amp;&amp; m &lt;= 12) month = m;
        else month = 1;
    }
    void setYear(int y) {
        year = y;
    }

    // Getter functions
    int getDay() { return day; }
    int getMonth() { return month; }
    int getYear() { return year; }

    // Display function prototype
    void display();
};

// External definition using Scope Resolution Operator
void Date::display() {
    cout &lt;&lt; "Date: " &lt;&lt; day &lt;&lt; "/" &lt;&lt; month &lt;&lt; "/" &lt;&lt; year &lt;&lt; endl;
}

int main() {
    Date myDate; // Creating object instance

    myDate.setDay(15);
    myDate.setMonth(12);
    myDate.setYear(2026);

    myDate.display();

    return 0;
}</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Pages 214&ndash;216</em>.</p>',
    urdu_answer: 'اس پروگرام میں Date کلاس کے اندر day، month اور year کو private رکھا گیا ہے، محفوظ ان پٹ کے لیے setDay/setMonth/setYear سیٹر فنکشنز اور getDay/getMonth/getYear گیٹر فنکشنز بنائے گئے ہیں، جبکہ display() فنکشن کو کلاس سے باہر Date::display() کی صورت میں تعریف کیا گیا ہے۔',
    marks: 5,
    time: 7
  },
  {
    stem: 'Write a C++ program defining a class Rectangle with private members width and height, and public member functions setValues() and calculateArea().',
    correct: `<p>Complete C++ program encapsulating rectangle dimensions privately while exposing a clean public calculation interface:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Rectangle {
private:
    float width;
    float height;

public:
    void setValues(float w, float h) {
        width = w;
        height = h;
    }

    float calculateArea() {
        return width * height;
    }
};

int main() {
    Rectangle rect1, rect2;

    rect1.setValues(5.0, 4.0);
    rect2.setValues(10.0, 3.0);

    cout &lt;&lt; "Area of Rect 1 = " &lt;&lt; rect1.calculateArea() &lt;&lt; endl;
    cout &lt;&lt; "Area of Rect 2 = " &lt;&lt; rect2.calculateArea() &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Past Midterm Subjective Questions Archive</em>.</p>',
    urdu_answer: 'Rectangle کلاس میں width اور height پرائیویٹ ممبرز ہیں جبکہ public حصے میں setValues() قیمتیں سیٹ کرنے اور calculateArea() رقبہ (width * height) معلوم کرنے کے لیے بنائے گئے ہیں۔ main() میں دو الگ آبجیکٹس rect1 اور rect2 کا رقبہ نکال کر دکھایا گیا ہے۔',
    marks: 5,
    time: 6
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 15.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 15.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 15.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 15 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
