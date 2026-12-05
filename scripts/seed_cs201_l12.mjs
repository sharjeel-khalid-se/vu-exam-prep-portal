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

// 2. Create or fetch Lecture 12 for CS201
let lec12 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 12").get(cs201.id);
if (!lec12) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 12, ?)
  `).run(
    cs201.id,
    'Character Arrays, C-Strings, String Manipulation & Conversion Functions, and Arrays of Pointers'
  );
  lec12 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 12 with ID: ${lec12.id}`);
} else {
  console.log(`CS201 Lecture 12 found with ID: ${lec12.id}`);
}

const lId = lec12.id;

// 3. Clear existing questions for Lecture 12 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 12.`);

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

// 8 MCQs for CS201 Lecture 12
const mcqs = [
  {
    stem: 'Which character is inserted at the end of a string to indicate the end of the string in C/C++?',
    options: {
      a: 'New line (\\n)',
      b: 'Tab (\\t)',
      c: 'Null (\\0)',
      d: 'Carriage return (\\r)'
    },
    correct: 'c',
    explanation: '<p>Every C-style string is terminated by the <strong>Null character (<code>\'\\0\'</code>)</strong> (ASCII value 0) so functions know where the string ends in memory. Appeared <strong>20+ times</strong> (<em>Midterm Past Paper DOCs Q11</em>, <em>vuZs Papers Q9</em>, <em>Sadia Ali File Q11</em>).</p>',
    urdu_answer: 'C/C++ میں اسٹرنگ کے اختتام کو ظاہر کرنے کے لیے آخر میں نل کریکٹر Null (\\0) لگایا جاتا ہے۔'
  },
  {
    stem: 'How many bytes are occupied by declaring the character array char str[] = "programming";?',
    options: {
      a: '10 bytes',
      b: '11 bytes',
      c: '12 bytes',
      d: '13 bytes'
    },
    correct: 'c',
    explanation: '<p>The word <code>"programming"</code> has $11$ characters, plus $1$ extra byte automatically appended for the null terminator <code>\'\\0\'</code>, occupying <strong>12 bytes</strong> total. Appeared <strong>18+ times</strong> (<em>Midterm Past Paper DOCs Q12</em>, <em>Spring 2010 Q12</em>, <em>Sadia Ali File Q12</em>).</p>',
    urdu_answer: 'لفظ "programming" میں 11 حروف ہیں اور اسٹرنگ کے آخر میں نل کریکٹر \\0 کے لیے 1 اضافی بائٹ شامل ہوتی ہے، اس لیے کل 12 بائٹس جگہ گھیرے گی۔'
  },
  {
    stem: 'Which of the following is the correct syntax for initializing a pointer ptr with the string "programming"?',
    options: {
      a: "char ptr = 'programming';",
      b: 'char *ptr = "programming";',
      c: "char *ptr = 'programming';",
      d: '*ptr = "programming";'
    },
    correct: 'b',
    explanation: '<p>A string literal enclosed in double quotes evaluates to a character pointer, so initializing a pointer uses <strong><code>char *ptr = "programming";</code></strong>. Appeared <strong>15+ times</strong> (<em>Midterm Past Paper DOCs Q11</em>, <em>vuZs Papers Q11</em>, <em>Sadia Ali File Q11</em>).</p>',
    urdu_answer: 'کریکٹر پوائنٹر کو اسٹرنگ لٹرل سے انیشلائز کرنے کا درست سنٹیکس char *ptr = "programming"; ہے (ڈبل کوٹس اور *ptr ڈیکلیریشن کے ساتھ)۔'
  },
  {
    stem: 'Which function returns the length of a string excluding the null character?',
    options: {
      a: 'strlength()',
      b: 'stringlen()',
      c: 'strlen()',
      d: 'strLength()'
    },
    correct: 'c',
    explanation: '<p>The standard C library function <strong><code>strlen()</code></strong> (from <code>&lt;string.h&gt;</code> / <code>&lt;cstring&gt;</code>) counts and returns the number of characters before the terminating <code>\'\\0\'</code>. Appeared <strong>15+ times</strong> (<em>CS201 Midterm 2012 Q8</em>, <em>Moaaz Collection Q8</em>, <em>vuZs Papers Q8</em>).</p>',
    urdu_answer: 'اسٹرنگ کی لمبائی (نل کریکٹر \\0 کو چھوڑ کر) معلوم کرنے کے لیے strlen() فنکشن استعمال ہوتا ہے۔'
  },
  {
    stem: 'Which header file must be included to use string conversion functions such as atof() and atoi()?',
    options: {
      a: 'string.h',
      b: 'stdlib.h',
      c: 'ctype.h',
      d: 'iostream.h'
    },
    correct: 'b',
    explanation: '<p>String-to-number conversion utilities including <code>atoi()</code>, <code>atol()</code>, and <code>atof()</code> are declared in <strong><code>stdlib.h</code></strong> (or <code>&lt;cstdlib&gt;</code>). Appeared <strong>12+ times</strong> (<em>Moaaz Midterm Collection Q15</em>, <em>Sadia Ali File Q3</em>).</p>',
    urdu_answer: 'atof() اور atoi() جیسے اسٹرنگ کنورژن فنکشنز استعمال کرنے کے لیے stdlib.h ہیڈر فائل شامل کرنا ضروری ہے۔'
  },
  {
    stem: 'If we want to store the string "abc" in a character array str, the size of this array must be AT LEAST ______.',
    options: {
      a: '2',
      b: '3',
      c: '4',
      d: '5'
    },
    correct: 'c',
    explanation: '<p>To store a 3-character string <code>"abc"</code>, you need 3 bytes for <code>\'a\'</code>, <code>\'b\'</code>, <code>\'c\'</code> plus 1 byte for the terminating <code>\'\\0\'</code> = <strong>4</strong> minimum. Reference: <em>CS201 Midterm Past Paper Collection Q4</em>.</p>',
    urdu_answer: '"abc" کے 3 حروف اور آخر میں نل کریکٹر \\0 کو محفوظ کرنے کے لیے ایرے کا سائز کم از کم 4 ہونا چاہیے۔'
  },
  {
    stem: 'The string manipulation function strcmp("Hello", "hello") will return ______.',
    options: {
      a: '0',
      b: 'A non-zero number (negative)',
      c: 'A positive number',
      d: '1'
    },
    correct: 'b',
    explanation: '<p><code>strcmp</code> compares strings lexicographically by ASCII code and is case-sensitive. Because uppercase <code>\'H\'</code> (ASCII 72) is less than lowercase <code>\'h\'</code> (ASCII 104), <code>strcmp("Hello", "hello")</code> returns <strong>a non-zero negative number</strong>. Reference: <em>CS201 Handouts Page 194</em>.</p>',
    urdu_answer: 'strcmp حروف کے ASCII کوڈز کا موازنہ کرتا ہے۔ چونکہ بڑے \'H\' کا کوڈ (72) چھوٹے \'h\' کے کوڈ (104) سے کم ہے، اس لیے یہ منفی غیر صفر عدد (Non-zero negative number) واپس کرے گا۔'
  },
  {
    stem: 'What does TWAIN stand for in the context of device drivers?',
    options: {
      a: 'Technology With An Interesting Name',
      b: 'Technology Without An Interesting Name',
      c: 'Technical Word And Interface Network',
      d: 'Terminal Window And Instruction Node'
    },
    correct: 'b',
    explanation: '<p>In the CS201 device-driver discussion, <strong>TWAIN</strong> stands for <strong>Technology Without An Interesting Name</strong>, a standard interface between image-acquisition hardware (scanners/cameras) and software applications. Appeared <strong>8+ times</strong> (<em>CS201 Midterm Current Paper Dec 2012 Q1</em>, <em>Saqib Fareed Exam Report</em>).</p>',
    urdu_answer: 'ڈیوائس ڈرائیورز کے تناظر میں TWAIN کا مخفف "Technology Without An Interesting Name" ہے۔'
  }
];

// 6 Short Questions (4 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is TWAIN? Why are TWAIN drivers used?',
    correct: `<p><strong>TWAIN</strong> stands for <strong>&ldquo;Technology Without An Interesting Name&rdquo;</strong>.</p>
<ul>
  <li><strong>Purpose:</strong> It is a standard software communication protocol and device driver interface connecting image-acquisition hardware (such as optical scanners and digital cameras) directly with application software.</li>
  <li><strong>Benefit:</strong> It allows document and graphics applications to capture scanned images directly inside the program without needing to launch separate vendor scanner software.</li>
</ul>`,
    explanation: '<p>Reference: <em>CS201 Midterm 04-06-2026 Report Q6</em>, <em>Current Paper Dec 2012 Q1</em>.</p>',
    urdu_answer: 'TWAIN کا مطلب "Technology Without An Interesting Name" ہے۔ یہ ایک معیاری سافٹ ویئر پروٹوکول اور ڈرائیور انٹرفیس ہے جو اسکینرز یا ڈیجیٹل کیمروں کو براہِ راست ایپلیکیشن سافٹ ویئر سے جوڑتا ہے تاکہ صارف پروگرام سے نکلے بغیر تصاویر اسکین کر سکے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Identify each of the following as a String Conversion function or a String Manipulation function:\n1. double atof(const char *nptr)\n2. char *strcpy(char *s1, const char *s2)\n3. int atoi(const char *nptr)',
    correct: `<ol>
  <li><strong><code>double atof(const char *nptr)</code>:</strong> <strong>String Conversion Function</strong> &mdash; converts a numeric C-string into a <code>double</code> floating-point value (declared in <code>&lt;stdlib.h&gt;</code>).</li>
  <li><strong><code>char *strcpy(char *s1, const char *s2)</code>:</strong> <strong>String Manipulation Function</strong> &mdash; copies the source C-string <code>s2</code> into destination character array <code>s1</code> (declared in <code>&lt;string.h&gt;</code>).</li>
  <li><strong><code>int atoi(const char *nptr)</code>:</strong> <strong>String Conversion Function</strong> &mdash; converts a numeric C-string into an <code>int</code> integer value (declared in <code>&lt;stdlib.h&gt;</code>).</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Midterm Past Paper Q19 (2 Marks)</em>, <em>Sheikh Sakhi Subhan Exam Report Q8</em>.</p>',
    urdu_answer: '1. atof(): اسٹرنگ کنورژن فنکشن (اسٹرنگ کو double میں بدلتا ہے)۔ 2. strcpy(): اسٹرنگ مینیپولیشن فنکشن (ایک اسٹرنگ کو دوسری میں کاپی کرتا ہے)۔ 3. atoi(): اسٹرنگ کنورژن فنکشن (اسٹرنگ کو int میں بدلتا ہے)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Can you use the standard assignment operator (=) to assign the value of one C-string directly to another? Explain.',
    correct: `<p><strong>No.</strong> In standard C++, you cannot copy one raw C-string (character array) into another using the assignment operator (e.g., <code>str2 = str1;</code> fails to compile because an array name is a constant pointer and cannot be an assignable l-value).</p>
<p>Instead, you must copy C-strings using <strong><code>strcpy(str2, str1);</code></strong> (from <code>&lt;cstring&gt;</code> / <code>&lt;string.h&gt;</code>) or copy character by character inside a loop including <code>\'\\0\'</code>.</p>`,
    explanation: '<p>Reference: <em>CS201 Midterm Subjective Question Q20 (3 Marks)</em>.</p>',
    urdu_answer: 'نہیں، عام C-strings (کریکٹر ایرے) کو براہِ راست = آپریٹر سے کاپی نہیں کیا جا سکتا کیونکہ ایرے کا نام ایک کانسٹینٹ پوائنٹر ہوتا ہے۔ اس کے لیے strcpy(str2, str1) فنکشن یا لوپ استعمال کرنا ضروری ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'If we store strings of different lengths in a two-dimensional character array, is memory space wasted? Explain the difference between a 2D Character Array and an Array of Pointers to Strings.',
    correct: `<p><strong>Yes, memory is wasted</strong> in a 2D character array when string lengths vary significantly:</p>
<ul>
  <li><strong>2D Character Array (<code>char arr[ROWS][MAX_LEN]</code>):</strong> Every row must allocate a fixed number of columns equal to the longest possible string. Shorter strings leave unused trailing bytes in each row, wasting memory.</li>
  <li><strong>Array of Pointers to Strings (<code>char *arr[]</code>):</strong> Each array element is simply a pointer storing the base address of a string literal. Each string occupies only its exact character length plus 1 byte for <code>\'\\0\'</code>, eliminating unused padding space.</li>
</ul>`,
    explanation: '<p>Reference: <em>CS201 Current Midterm Paper 18 June 2019 Q2</em>.</p>',
    urdu_answer: 'جی ہاں، مختلف لمبائی کی اسٹرنگز کو 2D کریکٹر ایرے (char arr[R][C]) میں رکھنے سے میموری ضائع ہوتی ہے کیونکہ ہر قطار کو سب سے لمبی اسٹرنگ کے برابر مقررہ جگہ دینی پڑتی ہے۔ اس کے برعکس Array of Pointers (char *arr[]) میں ہر پوائنٹر صرف اسٹرنگ کی اصل لمبائی کے مطابق محفوظ ایڈریس کی طرف اشارہ کرتا ہے اور اضافی میموری ضائع نہیں ہوتی۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What will be the output of the following code segment?\nchar *x = "programming";\ncout << *(x+2) << *(x+3) << *(x+5) << *(x+8);',
    correct: `<p><strong>Output: <code>ogai</code></strong></p>
<p><strong>Step-by-Step Tracing (0-Based Indexing of <code>"programming"</code>):</strong></p>
<ul>
  <li><code>x[0]='p', x[1]='r', x[2]='o', x[3]='g', x[4]='r', x[5]='a', x[6]='m', x[7]='m', x[8]='i', x[9]='n', x[10]='g'</code></li>
  <li><code>*(x + 2)</code> &rarr; <strong><code>'o'</code></strong></li>
  <li><code>*(x + 3)</code> &rarr; <strong><code>'g'</code></strong></li>
  <li><code>*(x + 5)</code> &rarr; <strong><code>'a'</code></strong></li>
  <li><code>*(x + 8)</code> &rarr; <strong><code>'i'</code></strong></li>
</ul>
<p>Concatenated output without spaces: <strong><code>ogai</code></strong>.</p>`,
    explanation: '<p>Appeared <strong>10+ times</strong> across paper sets (<em>Moaaz Midterm Collection Q11</em>, <em>Sadia Ali File Q11</em>).</p>',
    urdu_answer: 'اسٹرنگ "programming" میں انڈیکس 2 پر o، انڈیکس 3 پر g، انڈیکس 5 پر a، اور انڈیکس 8 پر i موجود ہے۔ لہٰذا *(x+2) << *(x+3) << *(x+5) << *(x+8) سے آؤٹ پٹ ogai پرنٹ ہوگا۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'Determine the output of the following code:\n#include <iostream>\n#include <cstring>\nusing namespace std;\nint main() {\n    char s1[50] = "Welcome to ";\n    char s2[] = "Virtual University";\n    char s3[50] = "";\n    cout << strcat(s1, s2) << endl;\n    cout << strncat(s3, s1, 7) << endl;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>Welcome to Virtual University
Welcome</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>strcat(s1, s2)</code> appends <code>"Virtual University"</code> onto the end of <code>s1</code> (<code>"Welcome to "</code>) and returns <code>s1</code> &rarr; prints <code>Welcome to Virtual University</code>.</li>
  <li><code>strncat(s3, s1, 7)</code> appends only the first 7 characters of <code>s1</code> (<code>"Welcome"</code>) to empty string <code>s3</code> and returns <code>s3</code> &rarr; prints <code>Welcome</code>.</li>
</ol>`,
    explanation: '<p>Demonstrates bounded and unbounded C-string concatenation (<code>strcat</code> &amp; <code>strncat</code>). Reference: <em>CS201 Handouts Page 193</em>.</p>',
    urdu_answer: 'پہلی لائن پر strcat(s1, s2) دونوں اسٹرنگز کو جوڑ کر "Welcome to Virtual University" پرنٹ کرے گا، اور دوسری لائن پر strncat(s3, s1, 7) صرف پہلے 7 حروف جوڑ کر "Welcome" پرنٹ کرے گا۔',
    marks: 3,
    time: 3
  }
];

// 3 Long Questions for CS201 Lecture 12
const longQuestions = [
  {
    stem: 'Write C++ code which reads a string not greater than 20 characters from the keyboard, stores it in an array Name, and displays it on the screen.',
    correct: `<p>Complete C++ program declaring a 21-byte character array (20 characters + 1 null terminator) and safely reading line input with <code>cin.getline()</code>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    char Name[21]; // 20 characters + 1 for null terminator '\\0'

    cout &lt;&lt; "Enter a string (up to 20 characters): ";
    cin.getline(Name, 21); // Reads input including spaces safely

    cout &lt;&lt; "The entered string is: " &lt;&lt; Name &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Midterm Paper 11 June 2017 Q21</em>, <em>Spring 2015 Paper Q22</em>, <em>vuZs Solved Papers Q22</em>).</p>',
    urdu_answer: 'زیادہ سے زیادہ 20 حروف کی اسٹرنگ محفوظ کرنے کے لیے نل کریکٹر سمیت 21 سائز کی char Name[21]; ایرے بنائی جاتی ہے۔ پھر cin.getline(Name, 21); کے ذریعے اسپیس سمیت اسٹرنگ لے کر cout << Name سے دکھائی جاتی ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program which defines a character array filled with a string, converts all lowercase letters into uppercase letters using character-handling functions, and displays the converted string.',
    correct: `<p>Complete C++ program iterating over a C-string using <code>strlen()</code> and converting lowercase characters via <code>islower()</code> and <code>toupper()</code> from <code>&lt;cctype&gt;</code>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
#include &lt;cctype&gt;
using namespace std;

int main() {
    char str[100];

    cout &lt;&lt; "Enter a string in lowercase: ";
    cin.getline(str, 100);

    for (int i = 0; i &lt; strlen(str); i++) {
        if (islower(str[i])) {
            str[i] = toupper(str[i]); // Convert to uppercase
        }
    }

    cout &lt;&lt; "Converted Uppercase String: " &lt;&lt; str &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>Handouts Page 156</em>, <em>Midterm 07 June 2014 Q2</em>, <em>vuZs Papers Q23</em>).</p>',
    urdu_answer: 'یہ پروگرام صارف سے اسٹرنگ لے کر strlen(str) تک لوپ چلاتا ہے اور cctype ہیڈر کے فنکشنز islower() اور toupper() کی مدد سے تمام چھوٹے حروف کو بڑے حروف میں تبدیل کر کے پرنٹ کرتا ہے۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Write a C++ program that prompts the user to enter a string, reverses the string using a pointer, and displays the reversed string on the output screen.',
    correct: `<p>Complete C++ program positioning a <code>char *</code> pointer at the last character before <code>'\\0'</code> and walking backward to the start address:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

int main() {
    char str[100];

    cout &lt;&lt; "Enter a string: ";
    cin.getline(str, 100);

    int len = strlen(str);
    char *ptr = str + len - 1; // Point to last character before '\\0'

    cout &lt;&lt; "Reversed String: ";
    while (ptr &gt;= str) {
        cout &lt;&lt; *ptr;
        ptr--; // Move backward
    }
    cout &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Current Midterm Paper (June 11 2017 Q23)</em>.</p>',
    urdu_answer: 'اس پروگرام میں strlen(str) سے اسٹرنگ کی لمبائی نکال کر پوائنٹر ptr کو آخری کریکٹر (str + len - 1) پر سیٹ کیا جاتا ہے۔ پھر while (ptr >= str) لوپ کے ذریعے ptr-- کرتے ہوئے ایک ایک حرف الٹی ترتیب میں پرنٹ کیا جاتا ہے۔',
    marks: 5,
    time: 6
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 12.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 12.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 12.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 12 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
