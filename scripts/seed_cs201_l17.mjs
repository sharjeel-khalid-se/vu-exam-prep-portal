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

// 2. Create or fetch Lecture 17 for CS201
let lec17 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 17").get(cs201.id);
if (!lec17) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 17, ?)
  `).run(
    cs201.id,
    'String Manipulation, Character Handling, Conversion & Search Functions (strchr, strtok, strcmp)'
  );
  lec17 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 17 with ID: ${lec17.id}`);
} else {
  console.log(`CS201 Lecture 17 found with ID: ${lec17.id}`);
}

const lId = lec17.id;

// 3. Clear existing questions for Lecture 17 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 17.`);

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

// 6 MCQs for CS201 Lecture 17
const mcqs = [
  {
    stem: 'Which header file contains definitions for string conversion functions such as atof() and atoi()?',
    options: {
      a: '<string.h>',
      b: '<stdlib.h>',
      c: '<ctype.h>',
      d: '<iostream.h>'
    },
    correct: 'b',
    explanation: '<p>Numeric string conversion routines including <code>atoi()</code>, <code>atol()</code>, and <code>atof()</code> are declared inside <strong><code>&lt;stdlib.h&gt;</code></strong> (or <code>&lt;cstdlib&gt;</code>). Reference: <em>Midterm Spring 2010 Q3</em>, <em>Sadia Ali File Q5</em>, <em>Moaaz Collection Q3</em>.</p>',
    urdu_answer: 'atof() اور atoi() جیسے اسٹرنگ کنورژن فنکشنز <stdlib.h> ہیڈر فائل میں موجود ہوتے ہیں۔'
  },
  {
    stem: 'When applied to a character array, the strlen() function returns ______.',
    options: {
      a: "Allocated array size including '\\0'",
      b: "Number of characters preceding the terminating null character '\\0'",
      c: 'Memory size in bytes occupied by the pointer',
      d: 'ASCII value of the first character'
    },
    correct: 'b',
    explanation: '<p><code>strlen(s)</code> counts and returns the <strong>number of characters preceding the terminating null character <code>\'\\0\'</code></strong> (it excludes <code>\'\\0\'</code> and ignores unused array buffer capacity). Reference: <em>CS201 Midterm Past Paper Q8</em>, <em>Moaaz Solved MCQs</em>.</p>',
    urdu_answer: 'strlen() فنکشن نل کریکٹر \\0 سے پہلے آنے والے حروف کی تعداد واپس کرتا ہے (یعنی \\0 کو گنتی میں شامل نہیں کرتا)۔'
  },
  {
    stem: 'Which string function locates the first occurrence of character c in string s?',
    options: {
      a: 'strstr()',
      b: 'strchr()',
      c: 'strtok()',
      d: 'strcmp()'
    },
    correct: 'b',
    explanation: '<p><strong><code>strchr(s, c)</code></strong> searches string <code>s</code> from left to right and returns a pointer to the first occurrence of character <code>c</code> (or <code>NULL</code> if absent). Reference: <em>CS201 Midterm Solved Papers Q15</em>.</p>',
    urdu_answer: 'اسٹرنگ s میں کسی حرف c کے پہلی بار آنے کی جگہ تلاش کرنے کے لیے strchr() فنکشن استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'What value is returned by strcmp("Apple", "Apple")?',
    options: {
      a: '1',
      b: '0',
      c: '-1',
      d: '5'
    },
    correct: 'b',
    explanation: '<p><code>strcmp(s1, s2)</code> returns <strong><code>0</code></strong> when both strings match character-for-character (including case), negative if <code>s1 &lt; s2</code>, and positive if <code>s1 &gt; s2</code>. Reference: <em>CS201 Solved MCQs Archive</em>.</p>',
    urdu_answer: 'جب دونوں اسٹرنگز بالکل ایک جیسی ہوں تو strcmp("Apple", "Apple") صفر (0) واپس کرتا ہے۔'
  },
  {
    stem: 'Which function breaks a string into logical pieces (tokens) separated by delimiter characters?',
    options: {
      a: 'strcat()',
      b: 'strchr()',
      c: 'strtok()',
      d: 'strncmp()'
    },
    correct: 'c',
    explanation: '<p><strong><code>strtok(s1, s2)</code></strong> splits string <code>s1</code> into smaller sub-strings (tokens) delimited by any character listed in <code>s2</code>. Reference: <em>Midterm 2012 Q4</em>, <em>Fall 2019 Paper Report Q4</em>.</p>',
    urdu_answer: 'اسٹرنگ کو مخصوص علامات (Delimiters) کی بنیاد پر چھوٹے حصوں یا ٹکڑوں (Tokens) میں تقسیم کرنے کے لیے strtok() فنکشن استعمال ہوتا ہے۔'
  },
  {
    stem: 'To concatenate two strings s1 and s2, which string manipulation function is used?',
    options: {
      a: 'strcpy(s1, s2)',
      b: 'strcat(s1, s2)',
      c: 'strcmp(s1, s2)',
      d: 'strlen(s1, s2)'
    },
    correct: 'b',
    explanation: '<p><strong><code>strcat(s1, s2)</code></strong> appends (concatenates) a copy of source string <code>s2</code> onto the end of destination string <code>s1</code>. Reference: <em>CS201 Solved MCQs Collection</em>.</p>',
    urdu_answer: 'دو اسٹرنگز s1 اور s2 کو آپس میں جوڑنے (Concatenate کرنے) کے لیے strcat(s1, s2) فنکشن استعمال کیا جاتا ہے۔'
  }
];

// 5 Short Questions (3 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'Explain the functionality of the strtok() function and write its syntax for first and subsequent calls.',
    correct: `<p>The <strong><code>strtok()</code></strong> function breaks a C-string into a sequence of logical pieces called <strong>tokens</strong> (such as individual words) separated by specified delimiter characters (such as spaces, tabs, or punctuation).</p>
<ul>
  <li><strong>First Call Syntax:</strong> <code>pch = strtok(str, delimiters);</code> &mdash; passes the target string <code>str</code> to locate the first token and inserts <code>'\\0'</code> at the delimiter boundary.</li>
  <li><strong>Subsequent Calls Syntax:</strong> <code>pch = strtok(NULL, delimiters);</code> &mdash; passes <code>NULL</code> as the first argument to continue scanning the same internal string position until no tokens remain (returning <code>NULL</code>).</li>
</ul>`,
    explanation: '<p>Reference: <em>Spring 2014 Paper Q4</em>, <em>Fall 2012 Paper Q4</em>.</p>',
    urdu_answer: 'strtok() کسی اسٹرنگ کو دیے گئے ڈیلیمیٹرز (مثلاً اسپیس یا کوما) کی بنیاد پر لفظوں یعنی ٹوکنز میں توڑتا ہے۔ پہلی کال میں strtok(str, delimiters) لکھا جاتا ہے اور اگلے ٹوکنز نکالنے کے لیے پہلا آرگیومنٹ NULL رکھا جاتا ہے یعنی strtok(NULL, delimiters)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Identify each of the following functions as a String Conversion function or a String Manipulation function:\n1. double atof(const char *nptr)\n2. char *strcpy(char *s1, const char *s2)\n3. int atoi(const char *nptr)',
    correct: `<ol>
  <li><strong><code>double atof(const char *nptr)</code>:</strong> <strong>String Conversion Function</strong> (Converts a numeric C-string into a <code>double</code> value; defined in <code>&lt;stdlib.h&gt;</code>).</li>
  <li><strong><code>char *strcpy(char *s1, const char *s2)</code>:</strong> <strong>String Manipulation Function</strong> (Copies source string <code>s2</code> into destination array <code>s1</code>; defined in <code>&lt;string.h&gt;</code>).</li>
  <li><strong><code>int atoi(const char *nptr)</code>:</strong> <strong>String Conversion Function</strong> (Converts a numeric C-string into an <code>int</code> value; defined in <code>&lt;stdlib.h&gt;</code>).</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Midterm Solved Papers Q19</em>.</p>',
    urdu_answer: '1. atof(): اسٹرنگ کنورژن فنکشن (اسٹرنگ کو double میں بدلتا ہے)۔ 2. strcpy(): اسٹرنگ مینیپولیشن فنکشن (ایک اسٹرنگ کو دوسری میں کاپی کرتا ہے)۔ 3. atoi(): اسٹرنگ کنورژن فنکشن (اسٹرنگ کو int میں بدلتا ہے)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the syntax and functionality of strcpy() vs. strncpy().',
    correct: `<p>Both functions copy characters from source string <code>s2</code> into destination character array <code>s1</code> (declared in <code>&lt;string.h&gt;</code>):</p>
<ol>
  <li><strong><code>strcpy(s1, s2);</code>:</strong> Copies the entire null-terminated source string <code>s2</code> (including its trailing <code>'\\0'</code>) into destination array <code>s1</code>.</li>
  <li><strong><code>strncpy(s1, s2, n);</code>:</strong> Bounded copy that copies at most <code>n</code> characters from <code>s2</code> into <code>s1</code>. If <code>s2</code> has fewer than <code>n</code> characters, the remaining positions up to <code>n</code> are padded with null characters <code>'\\0'</code>.</li>
</ol>`,
    explanation: '<p>Reference: <em>Spring 2014 Paper Q5</em>.</p>',
    urdu_answer: '1. strcpy(s1, s2): پوری اسٹرنگ s2 کو نل کریکٹر سمیت s1 میں کاپی کر دیتا ہے۔ 2. strncpy(s1, s2, n): زیادہ سے زیادہ n حروف s2 سے s1 میں کاپی کرتا ہے اور اگر s2 چھوٹی ہو تو باقی جگہ پر \\0 بھر دیتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Show the output of the following C++ code:\n#include <iostream>\n#include <cstring>\nusing namespace std;\nint main() {\n    char str[] = "This is a sample string";\n    char *pch = strtok(str, " ");\n    while (pch != NULL) {\n        cout << pch << endl;\n        pch = strtok(NULL, " ");\n    }\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>This
is
a
sample
string</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>strtok(str, " ")</code> splits at the first space and returns <code>"This"</code>.</li>
  <li>Each subsequent <code>strtok(NULL, " ")</code> inside the <code>while</code> loop extracts and prints the next space-separated word (<code>"is"</code>, <code>"a"</code>, <code>"sample"</code>, <code>"string"</code>) on its own line.</li>
  <li>After <code>"string"</code>, <code>strtok</code> returns <code>NULL</code> and the loop terminates.</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Midterm 08-Dec-2012 Paper Q4</em>, <em>Spring 2014 Paper Q2</em>.</p>',
    urdu_answer: 'strtok() اسپیس (" ") کی بنیاد پر جملے کو الگ الگ الفاظ میں تقسیم کرتا ہے، لہٰذا while لوپ ہر لفظ This، is، a، sample، string کو نئی لائن پر پرنٹ کرے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Determine the output of the following code segment:\n#include <iostream>\n#include <cstring>\nusing namespace std;\nint main() {\n    char s1[30] = "Virtual";\n    char s2[] = "University";\n    cout << strlen(s1) << endl;\n    strcat(s1, s2);\n    cout << s1 << endl;\n    cout << strcmp("ABC", "ABC") << endl;\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>7
VirtualUniversity
0</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>strlen("Virtual")</code> counts the 7 characters before <code>'\\0'</code> &rarr; prints <strong><code>7</code></strong>.</li>
  <li><code>strcat(s1, s2)</code> appends <code>"University"</code> onto <code>"Virtual"</code> &rarr; <code>s1</code> becomes <strong><code>VirtualUniversity</code></strong>.</li>
  <li><code>strcmp("ABC", "ABC")</code> finds both strings identical &rarr; returns and prints <strong><code>0</code></strong>.</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Course Handouts Lecture 17 Page 194</em>.</p>',
    urdu_answer: '1. strlen("Virtual") حروف کی تعداد 7 پرنٹ کرے گا۔ 2. strcat دونوں کو جوڑ کر VirtualUniversity پرنٹ کرے گا۔ 3. strcmp دو یکساں اسٹرنگز پر 0 واپس کرے گا۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 17
const longQuestions = [
  {
    stem: 'Write a C++ program which defines two strings "Hello " and "Pakistan", merges both strings using a string manipulation function, and displays the concatenated result on the screen.',
    correct: `<p>Complete C++ program using <code>strcat()</code> from <code>&lt;cstring&gt;</code> with sufficient destination array capacity:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

int main() {
    char str1[30] = "Hello ";
    char str2[] = "Pakistan";

    // Merging / Concatenating strings using strcat
    strcat(str1, str2);

    cout &lt;&lt; "Merged String: " &lt;&lt; str1 &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared as a 5-mark subjective question (<em>Fall 2019 Midterm Paper 14 Dec Q4</em>, <em>Spring 2017 Paper Report Q4</em>).</p>',
    urdu_answer: 'اس پروگرام میں str1[30] کا سائز اتنا بڑا رکھا جاتا ہے کہ دوسری اسٹرنگ اس میں سما سکے۔ پھر strcat(str1, str2) کی مدد سے دونوں کو ملا کر Merged String: Hello Pakistan پرنٹ کیا جاتا ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program using the strtok() function to read a sentence from the user and count the total number of words in that sentence.',
    correct: `<p>Complete C++ program reading a full line with <code>cin.getline()</code> and counting whitespace-delimited tokens via <code>strtok()</code>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

int main() {
    char sentence[100];
    cout &lt;&lt; "Enter a sentence: ";
    cin.getline(sentence, 100);

    int wordCount = 0;
    char *token = strtok(sentence, " \\t\\n"); // Delimiters: space, tab, newline

    while (token != NULL) {
        wordCount++;
        token = strtok(NULL, " \\t\\n"); // Subsequent tokenization calls
    }

    cout &lt;&lt; "Total number of words = " &lt;&lt; wordCount &lt;&lt; endl;
    return 0;
}</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 17 Pages 195&ndash;196</em>.</p>',
    urdu_answer: 'اس پروگرام میں cin.getline() سے پورا جملہ پڑھ کر strtok(sentence, " \\t\\n") سے پہلا لفظ نکالا جاتا ہے، اور while لوپ میں NULL پاس کر کے تمام الفاظ گنے جاتے ہیں۔',
    marks: 5,
    time: 6
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 17.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 17.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 17.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 17 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
