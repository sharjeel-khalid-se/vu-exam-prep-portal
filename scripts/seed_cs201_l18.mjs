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

// 2. Create or fetch Lecture 18 for CS201
let lec18 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 18").get(cs201.id);
if (!lec18) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 18, ?)
  `).run(
    cs201.id,
    'File Handling: Streams (ifstream, ofstream, fstream), Opening Modes, eof() & getline()'
  );
  lec18 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 18 with ID: ${lec18.id}`);
} else {
  console.log(`CS201 Lecture 18 found with ID: ${lec18.id}`);
}

const lId = lec18.id;

// 3. Clear existing questions for Lecture 18 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 18.`);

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

// 10 MCQs for CS201 Lecture 18
const mcqs = [
  {
    stem: 'Which standard library header file must be included when your program reads from or writes to files?',
    options: {
      a: '<iostream.h>',
      b: '<stdlib.h>',
      c: '<fstream.h> / <fstream>',
      d: '<ctype.h>'
    },
    correct: 'c',
    explanation: '<p>File stream classes (<code>ifstream</code>, <code>ofstream</code>, and <code>fstream</code>) are declared in the <strong><code>&lt;fstream.h&gt;</code> / <code>&lt;fstream&gt;</code></strong> header file. Appeared <strong>25+ times</strong> (<em>Spring 2009 Q17</em>, <em>Fall 2011 Q19</em>, <em>Moaaz Midterm Collection Q17</em>).</p>',
    urdu_answer: 'فائلوں سے ڈیٹا پڑھنے یا ان میں لکھنے کے لیے <fstream.h> یا <fstream> ہیڈر فائل شامل کرنا ضروری ہے۔'
  },
  {
    stem: 'C++ views each file as a sequential stream of ______.',
    options: {
      a: 'Bytes',
      b: 'Bits',
      c: "0's or 1's",
      d: 'Words'
    },
    correct: 'a',
    explanation: '<p>C++ treats every disk file abstractly as a sequential stream of <strong>Bytes</strong> ending at an end-of-file (EOF) marker. Appeared <strong>20+ times</strong> (<em>Spring 2010 Q5</em>, <em>vuZs Solved Papers Q5</em>, <em>Moaaz Collection Q6</em>).</p>',
    urdu_answer: 'C++ ہر فائل کو بائٹس کے ایک مسلسل سلسلے (Sequential stream of Bytes) کے طور پر دیکھتا ہے۔'
  },
  {
    stem: 'Which of the following classes is specifically used to handle file input (reading)?',
    options: {
      a: 'ofstream',
      b: 'ifstream',
      c: 'instream',
      d: 'inputfile'
    },
    correct: 'b',
    explanation: '<p><strong><code>ifstream</code></strong> (input file stream) is dedicated to reading/extracting data from files, whereas <code>ofstream</code> handles output (writing). Appeared <strong>18+ times</strong> (<em>Sadia Ali File Q110</em>, <em>Moaaz Solved Papers Q110</em>).</p>',
    urdu_answer: 'فائل سے ڈیٹا پڑھنے (ان پٹ) کے لیے خاص طور پر ifstream کلاس استعمال کی جاتی ہے۔'
  },
  {
    stem: 'Which stream object can be used for BOTH file input and file output operations?',
    options: {
      a: 'fstream',
      b: 'ifstream',
      c: 'ofstream',
      d: 'iostream'
    },
    correct: 'a',
    explanation: '<p><strong><code>fstream</code></strong> supports bidirectional file I/O (both reading with <code>ios::in</code> and writing with <code>ios::out</code>). Appeared <strong>15+ times</strong> (<em>CS201 Midterm Paper 2010 Q14</em>, <em>vuZs Team Papers Q14</em>).</p>',
    urdu_answer: 'فائل میں ان پٹ (پڑھنے) اور آؤٹ پٹ (لکھنے) دونوں کام ایک ساتھ کرنے کے لیے fstream آبجیکٹ استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'If a file is not properly closed using the close() function, what can happen to the program?',
    options: {
      a: 'Terminates normally',
      b: 'Indicates a compile-time error',
      c: 'Eventually runs out of file handles/memory space and crashes',
      d: 'No effect whatsoever'
    },
    correct: 'c',
    explanation: '<p>Leaving files open leaks OS file handles and stream buffers; a long-running program can <strong>eventually run out of file handles/memory space and crash</strong> (and buffered writes may be lost). Appeared <strong>18+ times</strong> (<em>Fall 2008 Session 2 Q14</em>, <em>Moaaz Midterm Collection Q14</em>).</p>',
    urdu_answer: 'اگر فائل کو close() سے بند نہ کیا جائے تو سسٹم کے فائل ہینڈلز اور میموری ختم ہو سکتے ہیں اور پروگرام کریش ہو سکتا ہے۔'
  },
  {
    stem: 'To open an existing file and append new data to the end without destroying existing contents, which file opening mode is used?',
    options: {
      a: 'ios::in',
      b: 'ios::out',
      c: 'ios::app',
      d: 'ios::trunc'
    },
    correct: 'c',
    explanation: '<p>Opening a file with <strong><code>ios::app</code></strong> (append mode) preserves existing contents and writes all new output at the end of the file. Appeared <strong>15+ times</strong> (<em>Spring 2009 Q18</em>, <em>Sadia Ali File Q18</em>).</p>',
    urdu_answer: 'موجودہ فائل کا پرانا ڈیٹا ضائع کیے بغیر آخر میں نیا ڈیٹا شامل کرنے کے لیے ios::app موڈ استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'The basic steps required for file handling in C++ are ______.',
    options: {
      a: 'Open the file, Read and write, Close the file',
      b: 'Read, Close the file, Open the file',
      c: 'Open the file, Close the file, Write',
      d: 'Read, Write, Delete file'
    },
    correct: 'a',
    explanation: '<p>Every file processing workflow follows three sequential steps: <strong>Open the file, Read and write, Close the file</strong>. Appeared <strong>12+ times</strong> (<em>Sadia Ali File Q106</em>, <em>Past Paper 3-Mark Questions</em>).</p>',
    urdu_answer: 'C++ میں فائل ہینڈلنگ کے تین بنیادی مراحل یہ ہیں: 1. فائل کھولنا (Open)، 2. پڑھنا یا لکھنا (Read/Write)، 3. فائل بند کرنا (Close)۔'
  },
  {
    stem: 'How many parameters can the file stream getline() member function accept?',
    options: {
      a: '0',
      b: '1',
      c: '2',
      d: '3'
    },
    correct: 'd',
    explanation: '<p><code>inFile.getline(buffer, size, delimiter)</code> can accept up to <strong>3</strong> parameters: the destination character array, maximum characters to read, and an optional delimiter character (defaulting to <code>\'\\n\'</code>). Appeared <strong>15+ times</strong> (<em>Spring 2009 Q3</em>, <em>Sadia Ali File Q3</em>, <em>Moaaz Collection Q3</em>).</p>',
    urdu_answer: 'فائل اسٹریم کا getline() فنکشن زیادہ سے زیادہ 3 پیرامیٹرز (بفر ایرے، حروف کی حد، اور اختتامی علامت) قبول کر سکتا ہے۔'
  },
  {
    stem: 'Which function returns true when the file stream pointer reaches the end of the file?',
    options: {
      a: 'end()',
      b: 'close()',
      c: 'eof()',
      d: 'clear()'
    },
    correct: 'c',
    explanation: '<p>The member function <strong><code>eof()</code></strong> (End-Of-File) returns <code>true</code> once the stream attempts to read past the end of the file. Reference: <em>CS201 Handouts Lecture 18 Page 202</em>.</p>',
    urdu_answer: 'جب فائل اسٹریم پوائنٹر فائل کے اختتام پر پہنچ جائے تو eof() فنکشن true واپس کرتا ہے۔'
  },
  {
    stem: '______ provide communication channels between files on disk and C++ programs.',
    options: {
      a: 'Streams',
      b: 'Pointers',
      c: 'Functions',
      d: 'Header files'
    },
    correct: 'a',
    explanation: '<p><strong>Streams</strong> act as logical I/O communication channels linking external disk files (or console devices) with running C++ programs. Reference: <em>CS201 Midterm Solved MCQs Collection Q4</em>.</p>',
    urdu_answer: 'اسٹریمس (Streams) ڈسک پر موجود فائلوں اور C++ پروگرام کے درمیان رابطے کا ذریعہ (Communication channels) فراہم کرتی ہیں۔'
  }
];

// 7 Short Questions (5 Conceptual + 2 Logic/Error Analysis)
const shortQuestions = [
  {
    stem: 'Why is it important to explicitly close a file using the close() function after completing file operations?',
    correct: `<p>Explicitly calling <code>close()</code> on a file stream provides three critical benefits:</p>
<ol>
  <li><strong>Resource &amp; Memory Management:</strong> Releases the operating system file handle and frees stream buffer memory in RAM.</li>
  <li><strong>Data Preservation (Buffer Flushing):</strong> Flushes any remaining buffered output data from RAM so it is safely written to disk.</li>
  <li><strong>Preventing Program Crashes:</strong> Leaving files unclosed can exhaust the OS limit on open file handles, causing runtime crashes or file corruption.</li>
</ol>`,
    explanation: '<p>Appeared <strong>20+ times</strong> across paper archives (<em>Spring 2010 Q2</em>, <em>Spring 2013 Q2</em>, <em>Fall 2012 Q2</em>, <em>June 2014 Q2</em>).</p>',
    urdu_answer: 'فائل کو close() سے بند کرنا اس لیے ضروری ہے کیونکہ: 1. یہ آپریٹنگ سسٹم کے فائل ہینڈل اور ریم بفر کو آزاد کرتا ہے، 2. ریم میں رکا ہوا تمام ڈیٹا ڈسک پر محفوظ (Flush) کر دیتا ہے، اور 3. فائل ہینڈلز ختم ہو کر پروگرام کریش ہونے سے بچاتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What are the basic steps involved in file handling in C++?',
    correct: `<p>File processing in C++ consists of three sequential steps:</p>
<ol>
  <li><strong>Open the File:</strong> Connect a disk file to an <code>ifstream</code>, <code>ofstream</code>, or <code>fstream</code> object via <code>open()</code> or the stream constructor.</li>
  <li><strong>Read / Write Operations:</strong> Transfer data using stream operators (<code>&gt;&gt;</code>, <code>&lt;&lt;</code>) or member functions (<code>get()</code>, <code>put()</code>, <code>getline()</code>), typically inside a loop checking <code>!eof()</code>.</li>
  <li><strong>Close the File:</strong> Disconnect the stream from the file using <code>close()</code> to flush buffers and release OS resources.</li>
</ol>`,
    explanation: '<p>Appeared <strong>12+ times</strong> (<em>Sadia Ali File Q106</em>, <em>Midterm Current Paper Q2</em>).</p>',
    urdu_answer: 'فائل ہینڈلنگ کے تین بنیادی مراحل: 1. فائل کھولنا (open کے ذریعے اسٹریم سے جوڑنا)، 2. ڈیٹا پڑھنا یا لکھنا (<<, >>, get, getline وغیرہ کے ذریعے)، 3. فائل بند کرنا (close کے ذریعے وسائل آزاد کرنا)۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the difference between the >> operator and the get() function when reading data from a file.',
    correct: `<p>Both extract data from an input file stream, but they handle whitespace differently:</p>
<ul>
  <li><strong>Stream Extraction Operator (<code>&gt;&gt;</code>):</strong> Reads formatted tokens/words and automatically <strong>skips all whitespace characters</strong> (spaces, tabs, and newlines).</li>
  <li><strong><code>get()</code> Member Function:</strong> Reads input <strong>character-by-character</strong>, preserving spaces, tabs, and newline characters verbatim (ideal for exact character-for-character file copying).</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 18 Pages 203&ndash;204</em>.</p>',
    urdu_answer: '>> آپریٹر فائل سے الفاظ/فارمیٹڈ ڈیٹا پڑھتے وقت تمام خالی جگہوں (Spaces, Tabs, Newlines) کو نظرانداز کر دیتا ہے، جبکہ get() فنکشن ایک ایک حرف پڑھتا ہے اور خالی جگہوں و نئی لائنوں کو بھی جوں کا توں برقرار رکھتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the C++ syntax to open a file named "myFile.txt" in append mode using an ofstream variable named out.',
    correct: `<p>Opening <code>"myFile.txt"</code> in append mode using <code>ofstream out;</code>:</p>
<pre><code>out.open("myFile.txt", ios::app);</code></pre>
<p><em>(Alternatively, directly via the constructor: <code>ofstream out("myFile.txt", ios::app);</code>)</em></p>`,
    explanation: '<p>Appeared <strong>15+ times</strong> (<em>Spring 2009 Q18</em>, <em>Sadia Ali File Q18</em>, <em>Spring 2017 Paper Q4</em>).</p>',
    urdu_answer: 'ofstream ویری ایبل out کے ساتھ فائل کو اپینڈ موڈ میں کھولنے کا سنٹیکس out.open("myFile.txt", ios::app); ہے (یا براہِ راست کنسٹرکٹر میں ofstream out("myFile.txt", ios::app);)۔',
    marks: 2,
    time: 2
  },
  {
    stem: 'What happens if the file "myfile.txt" does not exist and we still try to open it using file.open("myfile.txt", ios::out)? Would open() create a new file or generate an error?',
    correct: `<p>When opening a non-existent file with <strong><code>ios::out</code></strong> mode, the operating system <strong>creates a new empty file</strong> named <code>myfile.txt</code> on disk and opens it for writing (no error is generated, assuming directory write permissions exist).</p>`,
    explanation: '<p>Reference: <em>CS201 Midterm 26-Dec-2019 Q1</em>.</p>',
    urdu_answer: 'اگر "myfile.txt" پہلے سے موجود نہ ہو اور اسے ios::out موڈ میں کھولا جائے تو open() فنکشن کوئی ایرر نہیں دیتا بلکہ ڈسک پر اس نام کی ایک نئی خالی فائل خود بخود بنا کر لکھنے کے لیے کھول دیتا ہے۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'What is the purpose of the while (!inFile.eof()) loop condition in the following code segment?\nwhile (!inFile.eof()) {\n    inFile >> name >> sal >> dept;\n    cout << name << "\\t" << sal << "\\t" << dept << endl;\n}',
    correct: `<p><strong>Purpose of <code>while (!inFile.eof())</code>:</strong></p>
<ol>
  <li><code>inFile.eof()</code> returns <code>true</code> only when the file stream pointer reaches the End-Of-File (EOF) marker.</li>
  <li>The logical NOT operator (<code>!</code>) inverts this result, keeping the loop running <strong>as long as unread data remains in the file</strong>.</li>
  <li>Once EOF is reached, <code>inFile.eof()</code> becomes <code>true</code>, <code>!inFile.eof()</code> becomes <code>false</code>, and the loop terminates cleanly.</li>
</ol>`,
    explanation: '<p>Reference: <em>CS201 Midterm 14-Dec-2019 Q2</em>.</p>',
    urdu_answer: 'inFile.eof() فائل کے اختتام پر true واپس کرتا ہے۔ اس کے آگے ! لگانے سے (!inFile.eof()) لوپ اس وقت تک چلتا رہتا ہے جب تک فائل میں پڑھنے کے لیے ڈیٹا باقی ہو، اور فائل ختم ہوتے ہی لوپ خود بخود رک جاتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Identify the error-handling mechanism in the following code and explain what happens if myfile.txt fails to open:\nifstream myFile;\nmyFile.open("myfile.txt");\nif (!myFile) {\n    cout << "File cannot be opened" << endl;\n    exit(1);\n}',
    correct: `<p><strong>Stream State Error Checking:</strong></p>
<ol>
  <li>If <code>myfile.txt</code> is missing or unreadable, <code>myFile.open()</code> fails and puts the stream object into a failed (<code>false</code>) state.</li>
  <li><code>if (!myFile)</code> tests whether opening failed; when it fails, <code>!myFile</code> evaluates to <code>true</code>.</li>
  <li>The program prints <code>"File cannot be opened"</code> and calls <code>exit(1)</code> (from <code>&lt;cstdlib&gt;</code>) to abort safely before attempting invalid file reads.</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 18 Page 202</em>.</p>',
    urdu_answer: 'اگر myfile.txt موجود نہ ہو یا کھل نہ سکے تو myFile ناکام (False) حالت میں آ جاتا ہے، جس سے if (!myFile) کی شرط درست ہو جاتی ہے۔ پروگرام ایرر میسج پرنٹ کر کے exit(1) کے ذریعے محفوظ طریقے سے بند ہو جاتا ہے۔',
    marks: 3,
    time: 3
  }
];

// 3 Long Questions for CS201 Lecture 18
const longQuestions = [
  {
    stem: 'Write a C++ program that reads employee records (Name, Salary, Department) from a text file named "myfile.txt" and prints them on the screen until end of file is reached.',
    correct: `<p>Complete C++ program opening <code>"myfile.txt"</code> with <code>ifstream</code>, verifying stream open status, reading formatted fields until EOF, and closing the stream:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
#include &lt;cstdlib&gt;
using namespace std;

int main() {
    ifstream inFile;
    char name[50];
    float sal;
    char dept[30];

    // Opening input file
    inFile.open("myfile.txt");

    // Error checking mechanism
    if (!inFile) {
        cout &lt;&lt; "Can't open input file named myfile.txt" &lt;&lt; endl;
        exit(1);
    }

    cout &lt;&lt; "Name\\tSalary\\tDepartment" &lt;&lt; endl;
    cout &lt;&lt; "-----------------------------------" &lt;&lt; endl;

    // Reading file until end of file
    while (!inFile.eof()) {
        inFile &gt;&gt; name &gt;&gt; sal &gt;&gt; dept;
        cout &lt;&lt; name &lt;&lt; "\\t" &lt;&lt; sal &lt;&lt; "\\t" &lt;&lt; dept &lt;&lt; endl;
    }

    // Closing file stream
    inFile.close();

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>15+ times</strong> across paper sets (<em>CS201 Handouts Pages 202&ndash;203</em>, <em>14 Dec 2019 Q2</em>, <em>11 June 2014 Q1</em>).</p>',
    urdu_answer: 'اس پروگرام میں ifstream سے myfile.txt کھولی گئی ہے اور if (!inFile) سے ایرر چیک لگایا گیا ہے۔ پھر while (!inFile.eof()) لوپ کے ذریعے name، sal اور dept پڑھ کر اسکرین پر دکھائے گئے ہیں اور آخر میں inFile.close() سے فائل بند کی گئی ہے۔',
    marks: 5,
    time: 7
  },
  {
    stem: 'Write a C++ program using ofstream which creates a new file named "myFileOut.txt" and writes "Welcome to VU" into it.',
    correct: `<p>Complete C++ program creating an output file stream with <code>ios::out</code>, writing text, and closing the file:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    ofstream outFile;
    char outputFileName[] = "myFileOut.txt";
    char outputText[] = "Welcome to VU";

    // Opening file in output mode
    outFile.open(outputFileName, ios::out);

    // Writing to output file stream
    outFile &lt;&lt; outputText;

    // Closing stream
    outFile.close();

    cout &lt;&lt; "Data successfully written to " &lt;&lt; outputFileName &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 18 Page 203</em>.</p>',
    urdu_answer: 'یہ پروگرام ofstream آبجیکٹ outFile کی مدد سے ios::out موڈ میں myFileOut.txt بناتا ہے، اس میں << آپریٹر سے "Welcome to VU" لکھتا ہے اور آخر میں close() سے فائل محفوظ کر دیتا ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program which creates a new file named "cs201.txt", writes "Introduction to Programming taught by Dr Naveed Malik" into it, and then prints the content of this file on the screen using getline().',
    correct: `<p>Complete C++ program performing both file creation/writing via <code>ofstream</code> and line-by-line reading via <code>ifstream::getline()</code>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;fstream&gt;
#include &lt;cstdlib&gt;
using namespace std;

int main() {
    // Part 1: Create file and write text
    ofstream outFile("cs201.txt", ios::out);
    if (!outFile) {
        cout &lt;&lt; "Error creating file cs201.txt!" &lt;&lt; endl;
        exit(1);
    }
    outFile &lt;&lt; "Introduction to Programming taught by Dr Naveed Malik" &lt;&lt; endl;
    outFile.close();

    // Part 2: Open and read line-by-line using getline()
    ifstream inFile("cs201.txt");
    const int MAX_CHAR = 100;
    char lineText[MAX_CHAR];

    if (!inFile) {
        cout &lt;&lt; "Error opening file cs201.txt!" &lt;&lt; endl;
        exit(1);
    }

    while (!inFile.eof()) {
        inFile.getline(lineText, MAX_CHAR);
        cout &lt;&lt; lineText &lt;&lt; endl;
    }

    inFile.close();
    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>CS201 Handouts Page 205</em>, <em>Fall 2012 Paper Q6</em>).</p>',
    urdu_answer: 'پروگرام کے پہلے حصے میں ofstream سے cs201.txt بنا کر مطلوبہ جملہ لکھا اور بند کیا جاتا ہے، اور دوسرے حصے میں ifstream کے ذریعے اسے دوبارہ کھول کر getline(lineText, MAX_CHAR) سے لائن بہ لائن پڑھ کر اسکرین پر پرنٹ کیا جاتا ہے۔',
    marks: 5,
    time: 7
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 18.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Logic Questions for CS201 Lecture 18.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 18.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 18 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
