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

// 2. Create or fetch Lecture 19 for CS201
let lec19 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 19").get(cs201.id);
if (!lec19) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 19, ?)
  `).run(
    cs201.id,
    'Random Access Files: seekg(), seekp(), tellg(), tellp(), read(), write() & Fixed-Length Records'
  );
  lec19 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 19 with ID: ${lec19.id}`);
} else {
  console.log(`CS201 Lecture 19 found with ID: ${lec19.id}`);
}

const lId = lec19.id;

// 3. Clear existing questions for Lecture 19 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 19.`);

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

// 8 MCQs for CS201 Lecture 19
const mcqs = [
  {
    stem: 'Which function is used to determine the current position of the get (read) pointer in an open input file?',
    options: {
      a: 'tellg()',
      b: 'tellp()',
      c: 'seekg()',
      d: 'seekp()'
    },
    correct: 'a',
    explanation: '<p><strong><code>tellg()</code></strong> ("tell get") returns the current byte offset of the input read pointer in an open file stream. Appeared <strong>20+ times</strong> (<em>CS201 Midterm Solved Papers Q108</em>, <em>Moaaz Midterm Collection Q108</em>).</p>',
    urdu_answer: 'کھلی ہوئی ان پٹ فائل میں ریڈ (Get) پوائنٹر کی موجودہ پوزیشن معلوم کرنے کے لیے tellg() فنکشن استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'Which function is used to determine the current position of the put (write) pointer in an open output file?',
    options: {
      a: 'tellg()',
      b: 'tellp()',
      c: 'seekg()',
      d: 'seekp()'
    },
    correct: 'b',
    explanation: '<p><strong><code>tellp()</code></strong> ("tell put") returns the current byte offset of the output write pointer in an open file stream. Appeared <strong>18+ times</strong> (<em>Moaaz Midterm Collection Q109</em>).</p>',
    urdu_answer: 'کھلی ہوئی آؤٹ پٹ فائل میں رائٹ (Put) پوائنٹر کی موجودہ پوزیشن معلوم کرنے کے لیے tellp() فنکشن استعمال ہوتا ہے۔'
  },
  {
    stem: 'When using aFile.seekg(10L, ios::beg);, the file pointer will move ______.',
    options: {
      a: '10 bytes backward from the end',
      b: '10 bytes forward from the beginning',
      c: '10 bytes forward from the current position',
      d: '10 bytes backward from the current position'
    },
    correct: 'b',
    explanation: '<p><code>ios::beg</code> specifies the start of the file as the origin, and the positive offset <code>10L</code> moves the read pointer <strong>10 bytes forward from the beginning</strong>. Appeared <strong>15+ times</strong> (<em>Sadia Ali File Q111</em>, <em>Moaaz Midterm Collection Q111</em>).</p>',
    urdu_answer: 'aFile.seekg(10L, ios::beg); میں ios::beg فائل کے آغاز کو ظاہر کرتا ہے اور 10L کا مطلب ہے کہ پوائنٹر آغاز سے 10 بائٹس آگے (Forward from the beginning) جائے گا۔'
  },
  {
    stem: 'How many parameters does the seekg() function take when repositioning relative to an origin (e.g., ios::beg, ios::cur, ios::end)?',
    options: {
      a: '0',
      b: '1',
      c: '2',
      d: '3'
    },
    correct: 'c',
    explanation: '<p>Relative seeking uses <strong>2</strong> parameters: the signed byte offset (<code>long</code>) and the reference origin flag (<code>ios::beg</code>, <code>ios::cur</code>, or <code>ios::end</code>). Appeared <strong>20+ times</strong> (<em>CS201 Midterm Paper 2011 Q6</em>, <em>Moaaz Collection Q6</em>).</p>',
    urdu_answer: 'کسی حوالہ جاتی مقام (Origin) کے حساب سے پوزیشن بدلنے کے لیے seekg() دو (2) پیرامیٹرز لیتا ہے: پہلا بائٹ آفسیٹ اور دوسرا ریفرنس فلیگ۔'
  },
  {
    stem: 'What type of value is returned by tellg() and tellp() functions?',
    options: {
      a: 'int',
      b: 'short',
      c: 'long / streampos',
      d: 'double'
    },
    correct: 'c',
    explanation: '<p>Both <code>tellg()</code> and <code>tellp()</code> return a <strong><code>long</code> / <code>streampos</code></strong> integer representing the byte offset from the beginning of the file. Appeared <strong>18+ times</strong> (<em>Moaaz Midterm Collection Q113</em>, <em>Quiz 2016 Q3</em>).</p>',
    urdu_answer: 'tellg() اور tellp() فنکشنز فائل کے آغاز سے بائٹ پوزیشن کے طور پر long / streampos قسم کی قیمت واپس کرتے ہیں۔'
  },
  {
    stem: 'What parameters are required by the binary file output function write()?',
    options: {
      a: 'String pointer only',
      b: 'Pointer to character buffer (or data) and number of bytes to write',
      c: 'File name and delimiter',
      d: 'Stream pointer and position flag'
    },
    correct: 'b',
    explanation: '<p><code>write(const char *buffer, streamsize count)</code> requires two arguments: a <strong>pointer to the character buffer (or raw data) and the number of bytes to write</strong>. Appeared <strong>15+ times</strong> (<em>CS201 Midterm Solved Papers Q16</em>, <em>Moaaz File Q18</em>).</p>',
    urdu_answer: 'بائنری آؤٹ پٹ فنکشن write() کو دو پیرامیٹرز درکار ہوتے ہیں: ڈیٹا/کریکٹر بفر کا پوائنٹر اور لکھے جانے والے بائٹس کی تعداد۔'
  },
  {
    stem: 'To open a file stream for both input and output operations simultaneously using fstream, which flags are combined?',
    options: {
      a: 'ios::in & ios::out',
      b: 'ios::in | ios::out',
      c: 'ios::read + ios::write',
      d: 'ios::open::both'
    },
    correct: 'b',
    explanation: '<p>File opening mode flags are bitmasks combined with the bitwise OR operator (<code>|</code>): <strong><code>ios::in | ios::out</code></strong>. Appeared <strong>15+ times</strong> (<em>CS201 Handouts Lecture 19 Page 218</em>, <em>Midterm Paper Q1</em>).</p>',
    urdu_answer: 'fstream کے ذریعے ایک ہی وقت میں ان پٹ اور آؤٹ پٹ کے لیے فائل کھولنے کو ios::in | ios::out فلیگز بٹ وائز OR (|) کے ساتھ ملا کر لکھے جاتے ہیں۔'
  },
  {
    stem: 'What key element enables random access and updating in the middle of a file without destroying adjacent data?',
    options: {
      a: 'Variable record length',
      b: 'Fixed / Constant record length',
      c: 'Unlimited file size',
      d: 'Text-mode formatting'
    },
    correct: 'b',
    explanation: '<p>Enforcing a <strong>Fixed / Constant record length</strong> lets the program calculate the exact byte offset of record $k$ as $(k - 1) \\times \\text{recordSize}$ and overwrite it cleanly without shifting surrounding records. Reference: <em>CS201 Handouts Lecture 19 Page 219</em>.</p>',
    urdu_answer: 'فائل کے درمیان میں ڈیٹا تک براہِ راست رسائی اور محفوظ تبدیلی کے لیے تمام ریکارڈز کی لمبائی مقررہ یا یکساں (Fixed / Constant record length) ہونا ضروری ہے۔'
  }
];

// 6 Short Questions (4 Conceptual + 2 Numerical/Tracing)
const shortQuestions = [
  {
    stem: 'Differentiate between Random Access Files and Sequential Access Files.',
    correct: `<p>Comparison between sequential and random-access file processing:</p>
<ul>
  <li><strong>Sequential Access File:</strong> Reads or writes data strictly in linear order from the beginning toward the end. To reach the 100th record, the program must read through all 99 preceding records first.</li>
  <li><strong>Random Access File:</strong> Jumps directly to any arbitrary byte offset forward or backward using file position pointers (<code>seekg()</code> and <code>seekp()</code>) without reading intervening data.</li>
</ul>`,
    explanation: '<p>Appeared <strong>20+ times</strong> (<em>Midterm Spring 2013 Paper</em>, <em>Spring 2010 Q23</em>, <em>Sadia Ali File</em>, <em>vuZs Papers</em>).</p>',
    urdu_answer: 'سیکوئینشل ایکسیس فائل میں ڈیٹا شروع سے آخر تک ترتیب وار پڑھا جاتا ہے (100ویں ریکارڈ کے لیے پہلے 99 پڑھنا لازم ہیں)، جبکہ رینڈم ایکسیس فائل میں seekg() اور seekp() کی مدد سے درمیان میں کسی بھی مطلوبہ مقام پر براہِ راست چھلانگ لگائی جا سکتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'How can you calculate the exact size / data length of a file in bytes using seekg() and tellg()?',
    correct: `<p>Steps to determine total file length in bytes:</p>
<ol>
  <li>Open the file stream for input reading.</li>
  <li>Move the read pointer to the end of the file using <code>inFile.seekg(0, ios::end);</code>.</li>
  <li>Call <code>inFile.tellg();</code> to retrieve the byte offset at the end, which equals the exact file size in bytes.</li>
</ol>
<pre><code>inFile.seekg(0, ios::end);
long fileSize = inFile.tellg();</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 19 Page 216</em>.</p>',
    urdu_answer: 'فائل کا درست سائز (بائٹس میں) معلوم کرنے کے لیے پہلے inFile.seekg(0, ios::end); سے ریڈ پوائنٹر کو فائل کے آخر میں لے جائیں، اور پھر inFile.tellg(); کال کریں جو آغاز سے اختتام تک کل بائٹس بتا دے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain the Merge Method formerly used to insert data into the middle of a sequential file.',
    correct: `<p>Because sequential files cannot insert variable-length data in the middle without overwriting adjacent bytes, older systems used the <strong>Merge Method</strong>:</p>
<ol>
  <li>Open the original data file for reading and create a new temporary file for writing.</li>
  <li>Copy records sequentially from the original file into the new file up to the insertion point.</li>
  <li>Write the new or updated record into the new file.</li>
  <li>Skip the old record (if updating) in the original file, then copy all remaining records to the new file.</li>
  <li>Close both files, delete the old file, and rename the new file to the original filename.</li>
</ol>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>Spring 2013 Paper Q4</em>, <em>Handouts Page 218</em>).</p>',
    urdu_answer: 'مرج میتھڈ (Merge Method) میں پرانی فائل کے ساتھ ایک نئی عارضی فائل بنائی جاتی ہے، مطلوبہ مقام تک پرانا ڈیٹا نئی فائل میں کاپی کر کے نیا ریکارڈ لکھا جاتا ہے، پھر باقی ڈیٹا کاپی کر کے پرانی فائل حذف اور نئی فائل کا نام تبدیل کر دیا جاتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Identify any logical or syntax error in the statement below and explain why:\nseekg(-10L, ios::beg);',
    correct: `<p><strong>Logical Error (Invalid Negative Seek Offset from File Start):</strong></p>
<p><code>ios::beg</code> places the origin at byte position <code>0</code> (the very start of the file). Specifying a negative offset (<code>-10L</code>) attempts to move the read pointer 10 bytes <em>before</em> the start of the file (outside valid file bounds), putting the stream into an error/fail state. Only non-negative offsets are valid with <code>ios::beg</code>.</p>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>CS201 Midterm Solved Papers Q22</em>).</p>',
    urdu_answer: 'یہ ایک منطقی غلطی (Logical Error) ہے کیونکہ ios::beg فائل کے بالکل آغاز (پوزیشن 0) کو ظاہر کرتا ہے اور منفی آفسیٹ (-10L) فائل سے باہر پیچھے جانے کی کوشش کرتا ہے جو ممکن نہیں۔ ios::beg کے ساتھ صرف مثبت قیمت درست ہوتی ہے۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'Suppose a student record takes exactly 100 bytes in a random access file. To read the record of the 23rd student (ID 23, 1-based index), calculate the byte offset to jump using seekg().',
    correct: `<p><strong>Step-by-Step Offset Calculation:</strong></p>
<ol>
  <li>Fixed record size $= 100\\text{ bytes}$.</li>
  <li>To reach the 23rd record (1-based), we must skip the first $23 - 1 = 22$ preceding records.</li>
  <li>Byte offset $= 22 \\times 100 = \\mathbf{2200\\text{ bytes}}$.</li>
  <li><strong>C++ Statement:</strong> <code>inFile.seekg(2200L, ios::beg);</code> (the 23rd record spans bytes 2200 to 2299 in 0-based byte offsets).</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 19 Page 219</em>.</p>',
    urdu_answer: 'اگر ہر ریکارڈ 100 بائٹس کا ہو تو 23ویں طالب علم تک پہنچنے کے لیے پہلے 22 ریکارڈز چھوڑنا ہوں گے، یعنی 22 × 100 = 2200 بائٹس۔ لہٰذا اسٹیٹمنٹ ہوگی: inFile.seekg(2200L, ios::beg);۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Analyze the following file-seeking code segment (assuming outfile is a valid opened ofstream) and trace what happens at each step:\noutfile.write("This is a car", 12);\nposition = outfile.tellp();\noutfile.seekp(position - 5);\noutfile.write("jar", 3);\noutfile.close();',
    correct: `<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li><code>outfile.write("This is a car", 12);</code> writes the first <strong>12 bytes</strong>: <code>"This is a ca"</code> (note that writing all 13 characters requires count <code>13</code>).</li>
  <li><code>position = outfile.tellp();</code> records <code>position = 12</code>.</li>
  <li><code>outfile.seekp(12 - 5);</code> moves the write pointer to byte index <code>7</code> (pointing at the space before <code>'a'</code> in <code>"This is a ca"</code>).</li>
  <li><code>outfile.write("jar", 3);</code> overwrites bytes <code>7, 8, 9</code> (<code>" a "</code>) with <code>"jar"</code>, producing <strong><code>"This isjarca"</code></strong>. <em>(If <code>13</code> bytes were written initially, <code>seekp(13 - 5)</code> seeks to index <code>8</code> and produces <code>"This is jarar"</code>.)</em></li>
</ol>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Midterm Solved Papers Q26</em>).</p>',
    urdu_answer: 'outfile.write("This is a car", 12) سے پہلے 12 حروف ("This is a ca") لکھے جاتے ہیں اور tellp() پوزیشن 12 بتاتا ہے۔ پھر seekp(12 - 5) پوائنٹر کو 7ویں بائٹ پر لا کر 3 حروف "jar" لکھتا ہے جس سے فائل میں "This isjarca" بن جاتا ہے (اگر 13 بائٹس لکھے جاتے تو نتیجہ "This is jarar" بنتا)۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 19
const longQuestions = [
  {
    stem: 'Write a complete C++ program demonstrating random-access writing and updating in the middle of a file using tellp(), seekp(), and write().',
    correct: `<p>Complete C++ program writing an initial string to <code>"test.txt"</code>, querying the current put pointer with <code>tellp()</code>, seeking backward via <code>seekp()</code>, and overwriting bytes in place:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    long pos;
    ofstream outfile;

    outfile.open("test.txt", ios::out);
    if (!outfile) {
        cout &lt;&lt; "Error opening file!" &lt;&lt; endl;
        return 1;
    }

    // Write initial string (16 bytes)
    outfile.write("This is an apple", 16);

    // Get current put-pointer position (16)
    pos = outfile.tellp();

    // Reposition 7 bytes backward (index 9: "n apple")
    outfile.seekp(pos - 7);

    // Overwrite 4 bytes with " sam" -&gt; "This is a sample" (when combined)
    outfile.write(" sam", 4);

    outfile.close();
    cout &lt;&lt; "File updated successfully using random access!" &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>CS201 Handouts Lecture 19 Page 220</em>, <em>Paper 11 June 2014 Q1</em>).</p>',
    urdu_answer: 'اس پروگرام میں test.txt میں 16 بائٹس کی اسٹرنگ لکھ کر tellp() سے موجودہ پوزیشن معلوم کی جاتی ہے، پھر seekp(pos - 7) سے 7 بائٹس پیچھے جا کر write(" sam", 4) کے ذریعے درمیان میں ڈیٹا اپ ڈیٹ کیا جاتا ہے۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Write a C++ program to copy the contents of a file into another file in reverse order using seekg(), get(), and put().',
    correct: `<p>Complete C++ program positioning the get pointer at the last byte (<code>seekg(-1L, ios::end)</code>) and stepping backward two bytes per iteration (<code>seekg(-2L, ios::cur)</code>) to reverse-copy <code>source.txt</code> into <code>reverse.txt</code>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    ifstream inFile("source.txt", ios::in);
    ofstream outFile("reverse.txt", ios::out);

    if (!inFile || !outFile) {
        cout &lt;&lt; "Error opening files!" &lt;&lt; endl;
        return 1;
    }

    char ch;
    // Position pointer 1 byte before the end of file
    inFile.seekg(-1L, ios::end);

    while (inFile) {
        inFile.get(ch);
        outFile.put(ch);
        // Move 2 bytes backward from current position (1 for char just read + 1 to step back)
        inFile.seekg(-2L, ios::cur);
    }

    inFile.close();
    outFile.close();
    cout &lt;&lt; "File reversed successfully!" &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Handouts Lecture 19 Page 221</em>).</p>',
    urdu_answer: 'فائل کو الٹی ترتیب میں کاپی کرنے کے لیے seekg(-1L, ios::end) سے پوائنٹر کو آخری حرف پر رکھا جاتا ہے۔ پھر لوپ میں get(ch) سے حرف پڑھ کر outFile میں لکھا جاتا ہے اور seekg(-2L, ios::cur) سے 2 بائٹس پیچھے ہٹ کر پچھلا حرف پڑھا جاتا ہے۔',
    marks: 5,
    time: 7
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 19.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 19.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 19.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 19 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
