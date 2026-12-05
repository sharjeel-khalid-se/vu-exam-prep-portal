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

// 2. Create or fetch Lecture 2 for CS201
let lec2 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 2").get(cs201.id);
if (!lec2) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 2, ?)
  `).run(
    cs201.id,
    'Software Categories, History of C, Translators, Editors, Linkers & Loaders'
  );
  lec2 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 2 with ID: ${lec2.id}`);
} else {
  console.log(`CS201 Lecture 2 found with ID: ${lec2.id}`);
}

const lId = lec2.id;

// 3. Clear existing questions for Lecture 2 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 2.`);

const insMcq = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, options, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'mcq', ?, ?, ?, ?, ?, 1, 1, 'lecture')
`);

const insShort = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'short', ?, ?, ?, ?, 3, 3, 'lecture')
`);

const insLong = db.prepare(`
  INSERT INTO questions (lecture_id, type, stem, correct, explanation, urdu_answer, marks, time_minutes, question_category)
  VALUES (?, 'long', ?, ?, ?, ?, 5, 5, 'midterm')
`);

// 15 MCQs for CS201 Lecture 2
const mcqs = [
  {
    stem: 'Compiler is a ______.',
    options: {
      a: 'System software',
      b: 'Application Software',
      c: 'Driver',
      d: 'Editor'
    },
    correct: 'a',
    explanation: '<p>A compiler is classified under <strong>System software</strong> because it translates high-level source code into machine-executable instructions rather than performing end-user business tasks. Appeared <strong>10+ times</strong> (e.g., <em>CS201 Midterm Paper 1 2010 Q1</em>, <em>Midterm Spring 2009</em>, <em>Moaaz Mega Files Q1</em>).</p>',
    urdu_answer: 'کمپائلر ایک سسٹم سافٹ ویئر (System Software) ہے کیونکہ یہ ہائی لیول پروگرامنگ زبان کے کوڈ کو کمپیوٹر کی مشینی زبان میں تبدیل کرتا ہے۔'
  },
  {
    stem: 'Software is categorized into ______ main categories.',
    options: {
      a: 'Two',
      b: 'Three',
      c: 'Four',
      d: 'Five'
    },
    correct: 'a',
    explanation: '<p>In CS201 Lecture 2, software is broadly divided into <strong>Two</strong> main categories: <em>System Software</em> and <em>Application Software</em>. Reference: <em>CS201 Midterm Fall 2016 Q5</em>, <em>MidTerm Past Paper Files DOCs All In One</em>.</p>',
    urdu_answer: 'سافٹ ویئر کو بنیادی طور پر دو (Two) بڑی اقسام میں تقسیم کیا جاتا ہے: سسٹم سافٹ ویئر اور ایپلیکیشن سافٹ ویئر۔'
  },
  {
    stem: 'The Compiler of C language is written in ______.',
    options: {
      a: 'Java Language',
      b: 'UNIX',
      c: 'FORTRAN Language',
      d: 'C Language'
    },
    correct: 'd',
    explanation: '<p>The compiler for the C language is self-hosted and itself written in <strong>C Language</strong>. Appeared <strong>12+ times</strong> (e.g., <em>Midterm Examination Spring 2009 Q2</em>, <em>Spring 2011 Q2</em>, <em>Fall 2008 Session 2 Q2</em>).</p>',
    urdu_answer: 'سی (C) زبان کا کمپائلر خود سی لینگویج (C Language) ہی میں لکھا گیا ہے۔'
  },
  {
    stem: 'C language was developed by ______.',
    options: {
      a: 'Bill Gates',
      b: 'Robert Lafore',
      c: 'Dennis Ritchie',
      d: 'Deitel & Deitel'
    },
    correct: 'c',
    explanation: '<p>The C programming language was developed by <strong>Dennis Ritchie</strong> at Bell Laboratories in the late 1960s and early 1970s. Appeared <strong>5+ times</strong> (e.g., <em>CS201 Midterm Paper 4 2010 Q1</em>).</p>',
    urdu_answer: 'سی (C) پروگرامنگ لینگویج کو بیل لیبارٹریز میں ڈینس رچی (Dennis Ritchie) نے ایجاد کیا تھا۔'
  },
  {
    stem: 'C is widely known as the development language of ______ operating system.',
    options: {
      a: 'Linux',
      b: 'Windows',
      c: 'UNIX',
      d: 'Mac OS'
    },
    correct: 'c',
    explanation: '<p>C gained widespread adoption and fame as the systems programming language used to develop and rewrite the <strong>UNIX</strong> operating system. Appeared <strong>8+ times</strong> (e.g., <em>Spring 2010 Midterm Q8</em>, <em>Fall 2011 Q6</em>).</p>',
    urdu_answer: 'سی زبان خاص طور پر یونکس (UNIX) آپریٹنگ سسٹم کی تیاری کی زبان کے طور پر مشہور ہے۔'
  },
  {
    stem: 'Word processor is a type of ______.',
    options: {
      a: 'Operating system',
      b: 'Application software',
      c: 'Device driver',
      d: 'Utility software'
    },
    correct: 'b',
    explanation: '<p>A word processor (such as Microsoft Word) is designed to help end users create and format documents, making it a classic example of <strong>Application software</strong>. Appeared <strong>10+ times</strong> (e.g., <em>Fall 2008 Q4</em>, <em>Spring 2009 Q4</em>, <em>Fall 2016 Q4</em>).</p>',
    urdu_answer: 'ورڈ پروسیسر ایپلیکیشن سافٹ ویئر (Application Software) کی ایک قسم ہے کیونکہ یہ صارفین کے مخصوص کام (دستاویزات لکھنے) کے لیے بنایا گیا ہے۔'
  },
  {
    stem: 'The compilers and interpreters also belong to the ______ category.',
    options: {
      a: 'System Software',
      b: 'Application Software',
      c: 'Utility Software',
      d: 'Hardware'
    },
    correct: 'a',
    explanation: '<p>Language translators including compilers, interpreters, linkers, and loaders all belong to the <strong>System Software</strong> category. Appeared <strong>6+ times</strong> (e.g., <em>CS201 Midterm Paper 4 2010 Q14</em>).</p>',
    urdu_answer: 'کمپائلرز اور انٹرپریٹرز بھی سسٹم سافٹ ویئر (System Software) کے زمرے میں آتے ہیں۔'
  },
  {
    stem: '______ executes all the lines before error and stops at the line which contains the error.',
    options: {
      a: 'Interpreter',
      b: 'Compiler',
      c: 'Linker',
      d: 'Debugger'
    },
    correct: 'a',
    explanation: '<p>An <strong>Interpreter</strong> translates and executes a program line-by-line; therefore, it runs all valid lines preceding an error and halts upon encountering the erroneous line. Reference: <em>CS201 Online Quiz Question 10</em>.</p>',
    urdu_answer: 'انٹرپریٹر (Interpreter) پروگرام کو ایک ایک لائن کر کے ترجمہ اور چلاتا ہے، اس لیے غلطی سے پہلے والی تمام لائنیں چلتی ہیں اور غلطی والی لائن پر پروگرام رک جاتا ہے۔'
  },
  {
    stem: 'Both compiler and interpreter are used to translate program into machine language code.',
    options: {
      a: 'True',
      b: 'False'
    },
    correct: 'a',
    explanation: '<p><strong>True</strong>. Both compilers and interpreters are language translators whose purpose is to convert human-readable high-level source code into machine language instructions. Reference: <em>CS201 Midterm Paper 2010 Question 6</em>.</p>',
    urdu_answer: 'یہ بیان درست (True) ہے؛ کمپائلر اور انٹرپریٹر دونوں ہائی لیول پروگرام کو کمپیوٹر کی مشینی زبان (Machine Language) میں تبدیل کرتے ہیں۔'
  },
  {
    stem: 'Editors are used to compile the code.',
    options: {
      a: 'True',
      b: 'False'
    },
    correct: 'b',
    explanation: '<p><strong>False</strong>. Text editors are used to type and edit plain-text source code files, whereas a compiler is used to translate (compile) that code into machine language. Reference: <em>CS201 Midterm Paper 4 2010 Question 15</em>.</p>',
    urdu_answer: 'یہ بیان غلط (False) ہے؛ ایڈیٹر صرف سورس کوڈ لکھنے اور تبدیل کرنے کے لیے استعمال ہوتا ہے، جبکہ کوڈ کو کمپائل کرنے کا کام کمپائلر کرتا ہے۔'
  },
  {
    stem: 'Preprocessor program performs its function before ______ phase takes place.',
    options: {
      a: 'Editing',
      b: 'Linking',
      c: 'Compiling',
      d: 'Loading'
    },
    correct: 'c',
    explanation: '<p>In the C/C++ build pipeline, the preprocessor handles directives (like <code>#include</code>) automatically right before the <strong>Compiling</strong> phase transforms the expanded source code into object code. Appeared <strong>6+ times</strong> (e.g., <em>Midterm 2011 Q2</em>, <em>Spring 2009 Q8</em>).</p>',
    urdu_answer: 'پری پروسیسر پروگرام اپنا کام کمپائلنگ (Compiling) کے مرحلے سے عین پہلے انجام دیتا ہے۔'
  },
  {
    stem: '______ load(s) the executable program from disk into primary memory.',
    options: {
      a: 'Linker',
      b: 'Loader',
      c: 'Compiler',
      d: 'Editor'
    },
    correct: 'b',
    explanation: '<p>A <strong>Loader</strong> is the system software responsible for transferring an executable program from secondary disk storage into primary memory (RAM) so the CPU can execute it. Reference: <em>MidTerm Past Paper Files DOCs All In One Q15</em>.</p>',
    urdu_answer: 'لوڈر (Loader) قابلِ عمل (Executable) پروگرام کو ڈسک سے پرائمری میموری (RAM) میں لوڈ کرتا ہے۔'
  },
  {
    stem: 'Linker and loaders are part of ______.',
    options: {
      a: 'System software',
      b: 'Application software',
      c: 'Utility software',
      d: 'Hardware'
    },
    correct: 'a',
    explanation: '<p>Both linkers and loaders are essential development and runtime tools belonging to <strong>System software</strong>. Reference: <em>Zeshan Khalid Midterm MCQs Q4</em>.</p>',
    urdu_answer: 'لنکر اور لوڈر دونوں سسٹم سافٹ ویئر (System software) کا حصہ ہیں۔'
  },
  {
    stem: 'BCPL language was developed in 1967 by ______.',
    options: {
      a: 'Martin Richards',
      b: 'Ken Thompson',
      c: 'Dennis Ritchie',
      d: 'Bjarne Stroustrup'
    },
    correct: 'a',
    explanation: '<p>Basic Combined Programming Language (BCPL), an ancestor of C, was created in 1967 by <strong>Martin Richards</strong> for writing operating systems software and compilers. Reference: <em>CS201 Past Paper Collection</em>.</p>',
    urdu_answer: 'بی سی پی ایل (BCPL) لینگویج 1967 میں مارٹن رچرڈز (Martin Richards) نے بنائی تھی۔'
  },
  {
    stem: 'In 1970, Ken Thompson used ______ language to create early versions of the UNIX operating system.',
    options: {
      a: 'BCPL',
      b: 'B',
      c: 'C',
      d: 'Assembly'
    },
    correct: 'b',
    explanation: '<p>In 1970 at Bell Labs, Ken Thompson developed the typeless <strong>B</strong> language (influenced by BCPL) to build early versions of UNIX. Reference: <em>CS201 Midterm Spring 2010 Question 13</em>.</p>',
    urdu_answer: '1970 میں کین تھامسن نے یونکس آپریٹنگ سسٹم کے ابتدائی ورژنز بنانے کے لیے بی (B) لینگویج استعمال کی تھی۔'
  }
];

// 5 Short Questions for CS201 Lecture 2
const shortQuestions = [
  {
    stem: 'What is a Compiler?',
    correct: `<p>A <strong>Compiler</strong> is a system software tool that translates an entire program written in a high-level programming language (such as C or C++) into machine language (binary 0s and 1s) <strong>all at once</strong>.</p>
<ul>
  <li>If the compiler detects any syntax errors during translation, compilation halts and <strong>no executable object code is generated</strong> until the errors are fixed.</li>
  <li>Once compiled without errors, the resulting standalone machine code executes very quickly without needing the compiler again.</li>
</ul>`,
    explanation: '<p>Verified directly from CS201 Lecture 2 Handouts. Appeared in <em>Spring 2009 Question 20 (3 Marks)</em> and <em>Midterm 2010 Question 20</em>.</p>',
    urdu_answer: `کمپائلر (Compiler) ایک سسٹم سافٹ ویئر ہے جو ہائی لیول پروگرامنگ زبان (جیسے C یا C++) میں لکھے گئے پورے پروگرام کو ایک ہی بار میں کمپیوٹر کی مشینی زبان (0 اور 1) میں تبدیل کر دیتا ہے۔ اگر کوڈ میں کوئی سنٹیکس کی غلطی ہو تو ترجمہ رک جاتا ہے اور کوئی قابلِ عمل فائل تیار نہیں ہوتی۔`
  },
  {
    stem: 'What is a Linker?',
    correct: `<p>A <strong>Linker</strong> is a system software tool that takes the machine-language object code generated by a compiler and <strong>combines it with external library routines</strong> and functions located in separate object files.</p>
<ul>
  <li>This integration step, known as <strong>Linking</strong>, resolves references to standard functions (like input/output or math libraries) and produces a complete, standalone <strong>executable program</strong> on disk.</li>
</ul>`,
    explanation: '<p>Verified directly from CS201 Lecture 2 Handouts. Reference: <em>CS201 Midterm Past Paper Question (3 Marks)</em>.</p>',
    urdu_answer: `لنکر (Linker) ایک سسٹم سافٹ ویئر ٹول ہے جو کمپائلر کے تیار کردہ آبجیکٹ کوڈ کو بیرونی لائبریری فنکشنز اور دیگر فائلوں کے ساتھ جوڑ کر ایک مکمل قابلِ عمل (Executable) پروگرام بناتا ہے۔ اس عمل کو لنکنگ (Linking) کہتے ہیں۔`
  },
  {
    stem: 'What is a Loader? Explain its purpose.',
    correct: `<p>A <strong>Loader</strong> is a system software component responsible for preparing a linked program for execution:</p>
<ol>
  <li>It transfers (loads) the standalone executable program from secondary disk storage into <strong>primary memory (RAM)</strong>.</li>
  <li>It instructs the CPU (processor) to begin executing the program starting from its first instruction (the <code>main()</code> function).</li>
</ol>`,
    explanation: '<p>Verified directly from CS201 Lecture 2 Handouts. Reference: <em>CS201 Past Paper Subjective Question</em>.</p>',
    urdu_answer: `لوڈر (Loader) ایک سسٹم سافٹ ویئر ہے جو لنک شدہ قابلِ عمل پروگرام کو ہارڈ ڈسک سے پرائمری میموری (RAM) میں لوڈ کرتا ہے اور پروسیسر کو پروگرام کی پہلی ہدایت (main فنکشن) سے عمل شروع کرنے کی ہدایت دیتا ہے۔`
  },
  {
    stem: 'Why do we use Text Editors for writing programs instead of Word Processors?',
    correct: `<p>Programmers use plain <strong>Text Editors</strong> rather than Word Processors for writing source code because of how files are stored:</p>
<ul>
  <li><strong>Word Processors:</strong> Embed hidden formatting metadata (fonts, colors, page margins, bold/italic styles) alongside the characters. Compilers cannot parse these formatting codes and will fail with syntax errors.</li>
  <li><strong>Text Editors:</strong> Save strictly raw, unformatted <strong>ASCII / plain text</strong> containing only the actual program characters, which compilers require to parse C/C++ source files cleanly.</li>
</ul>`,
    explanation: '<p>Verified directly from CS201 Lecture 2 Handouts. Reference: <em>CS201 Past Paper Subjective Question</em>.</p>',
    urdu_answer: `پروگرام لکھنے کے لیے ورڈ پروسیسر کے بجائے ٹیکسٹ ایڈیٹر استعمال کرنے کی وجہ یہ ہے کہ ورڈ پروسیسر متن کے ساتھ فارمیٹنگ کی اضافی معلومات (فونٹ، رنگ، مارجن وغیرہ) بھی محفوظ کرتا ہے جنہیں کمپائلر سمجھ نہیں سکتا۔ اس کے برعکس ٹیکسٹ ایڈیٹر صرف سادہ ASCII متن محفوظ کرتا ہے جو سورس کوڈ کے لیے ضروری ہوتا ہے۔`
  },
  {
    stem: 'Name the two main categories of software with examples.',
    correct: `<p>Software is divided into <strong>two primary categories</strong>:</p>
<ol>
  <li><strong>System Software:</strong> Programs that manage, control, and coordinate computer hardware operations and provide an environment for running applications.
    <ul><li><em>Examples:</em> Operating Systems (UNIX, Windows, Linux), Compilers, Interpreters, Linkers, Loaders, Device Drivers, and Debuggers.</li></ul>
  </li>
  <li><strong>Application Software:</strong> Programs designed directly for end-users to accomplish specific real-world or business tasks.
    <ul><li><em>Examples:</em> Word Processors, Spreadsheets, Accounting &amp; Payroll Systems, Games, and GPS software.</li></ul>
  </li>
</ol>`,
    explanation: '<p>Verified directly from CS201 Lecture 2 Handouts. Reference: <em>Fall 2017 Paper Question 2</em>.</p>',
    urdu_answer: `سافٹ ویئر کی دو بڑی اقسام مع مثالیں درج ذیل ہیں:
1. سسٹم سافٹ ویئر (System Software): جو کمپیوٹر ہارڈویئر اور بنیادی نظام کو کنٹرول کرتا ہے، مثلاً آپریٹنگ سسٹمز (UNIX, Windows)، کمپائلرز، لنکرز اور لوڈرز۔
2. ایپلیکیشن سافٹ ویئر (Application Software): جو عام صارفین کے مخصوص کام انجام دینے کے لیے بنایا جاتا ہے، مثلاً ورڈ پروسیسر، اکاؤنٹنگ سافٹ ویئر، اسپریڈشیٹس اور گیمز۔`
  }
];

// 3 Long Questions for CS201 Lecture 2
const longQuestions = [
  {
    stem: 'Write the differences between a Compiler and an Interpreter.',
    correct: `<p>Both compilers and interpreters translate high-level programming languages into machine code, but they differ significantly in execution strategy, error reporting, and performance:</p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Feature</th>
      <th>Compiler</th>
      <th>Interpreter</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Translation Method</strong></td>
      <td>Translates the <strong>entire program</strong> into machine code all at once before execution.</td>
      <td>Translates and executes the program <strong>line by line</strong> (statement by statement).</td>
    </tr>
    <tr>
      <td><strong>Execution Speed</strong></td>
      <td><strong>Faster</strong> execution because translation is already complete prior to runtime.</td>
      <td><strong>Slower</strong> execution because translation occurs repeatedly during execution.</td>
    </tr>
    <tr>
      <td><strong>Error Handling</strong></td>
      <td>Stops translation if syntax errors are found and produces <strong>no executable code</strong> until all errors are fixed.</td>
      <td>Executes all valid lines preceding an error and halts at the specific line containing the error.</td>
    </tr>
    <tr>
      <td><strong>Optimization</strong></td>
      <td>Analyzes the overall program structure and performs <strong>code optimization</strong>.</td>
      <td>Lacks a global view of the entire program, making optimization difficult.</td>
    </tr>
    <tr>
      <td><strong>Output Artifact</strong></td>
      <td>Generates a separate standalone object/executable file on disk.</td>
      <td>Does not produce a standalone executable file.</td>
    </tr>
  </tbody>
</table>`,
    explanation: '<p>High-frequency exam question appearing <strong>15+ times</strong> (e.g., <em>Cleaned Notes Q3</em>, <em>Spring 2009 Q22 (5 Marks)</em>, <em>Midterm 2010 Q22 (5 Marks)</em>, <em>Fall 2011 Q22</em>).</p>',
    urdu_answer: `کمپائلر اور انٹرپریٹر میں بنیادی فرق درج ذیل ہے:
1. ترجمہ کرنے کا طریقہ: کمپائلر پورے پروگرام کو ایک ہی بار میں مشینی زبان میں بدلتا ہے، جبکہ انٹرپریٹر ایک وقت میں صرف ایک لائن کا ترجمہ کر کے اسے چلاتا ہے۔
2. چلنے کی رفتار: کمپائل شدہ پروگرام کی رفتار تیز ہوتی ہے کیونکہ ترجمہ پہلے ہو چکا ہوتا ہے، جبکہ انٹرپریٹڈ پروگرام آہستہ چلتا ہے۔
3. غلطیوں کی نشاندہی: کمپائلر غلطی ملنے پر قابلِ عمل فائل نہیں بناتا؛ انٹرپریٹر غلطی سے پہلے والی تمام لائنیں چلا دیتا ہے اور غلطی والی لائن پر رک جاتا ہے۔
4. آپٹیمائزیشن: کمپائلر پورے کوڈ کو دیکھ کر اسے بہتر (Optimize) بنا سکتا ہے، جبکہ انٹرپریٹر کے لیے یہ مشکل ہوتا ہے۔
5. آؤٹ پٹ فائل: کمپائلر الگ سے قابلِ عمل (Executable) فائل بناتا ہے، انٹرپریٹر نہیں بناتا۔`
  },
  {
    stem: 'Explain the development steps / execution stages of a C program from source code to execution (Editor, Preprocessor, Compiler, Linker, and Loader).',
    correct: `<p>Converting human-written C/C++ code into a running program follows a five-stage pipeline inside the C development environment:</p>
<ol>
  <li><strong>Editor (Create Source File):</strong> The programmer writes the source program in plain ASCII text using a text editor and saves it onto disk (e.g., <code>program.cpp</code> or <code>program.c</code>).</li>
  <li><strong>Preprocessor:</strong> Runs automatically before actual compilation. It processes preprocessor directives (such as <code>#include</code> and <code>#define</code>), inserting header files and expanding macros.</li>
  <li><strong>Compiler:</strong> Translates the preprocessed high-level source code into machine-language <strong>object code</strong> and saves it on disk (<code>.obj</code> / <code>.o</code>). If syntax errors exist, compilation aborts here.</li>
  <li><strong>Linker:</strong> Combines the generated object code with precompiled system library routines (like standard input/output functions) and other external modules to build a complete standalone <strong>executable file</strong> on disk (<code>.exe</code>).</li>
  <li><strong>Loader:</strong> Transfers the executable program from secondary disk storage into <strong>primary memory (RAM)</strong> and instructs the CPU to begin execution from the first instruction inside <code>main()</code>.</li>
</ol>`,
    explanation: '<p>Covers the 5-stage C program execution lifecycle from CS201 Lecture 2 Handouts. Reference: <em>CS201 Subjective 5-Mark Question</em>.</p>',
    urdu_answer: `سی (C) پروگرام کو لکھنے سے لے کر چلانے تک کے پانچ بنیادی مراحل درج ذیل ہیں:
1. ایڈیٹر (Editor): پروگرامر سادہ ٹیکسٹ ایڈیٹر میں سورس کوڈ لکھ کر ڈسک پر محفوظ کرتا ہے۔
2. پری پروسیسر (Preprocessor): کمپائلیشن سے پہلے #include جیسی ہدایات پر عمل کر کے ہیڈر فائلیں شامل کرتا ہے۔
3. کمپائلر (Compiler): سورس کوڈ کا مشینی زبان (آبجیکٹ کوڈ) میں ترجمہ کر کے ڈسک پر محفوظ کرتا ہے۔
4. لنکر (Linker): آبجیکٹ کوڈ کو ضروری لائبریری فنکشنز کے ساتھ جوڑ کر ایک مکمل قابلِ عمل (Executable) فائل بناتا ہے۔
5. لوڈر (Loader): قابلِ عمل پروگرام کو ڈسک سے ریم (RAM) میں لوڈ کرتا ہے اور CPU کو main() فنکشن سے چلانے کا حکم دیتا ہے۔`
  },
  {
    stem: 'Briefly describe the history and evolution of C language and its relation to BCPL, B, and UNIX.',
    correct: `<p>The C programming language evolved through systems-programming milestones at Cambridge and Bell Laboratories:</p>
<ul>
  <li><strong>BCPL (1967):</strong> Developed by <strong>Martin Richards</strong> as a language for writing operating system software and compilers. It was a <em>typeless</em> language.</li>
  <li><strong>B Language (1970):</strong> Created by <strong>Ken Thompson</strong> at Bell Labs based on BCPL. Thompson used B to build early versions of the <strong>UNIX</strong> operating system. Like BCPL, B was also typeless.</li>
  <li><strong>C Language (Late 1960s / Early 1970s):</strong> Developed by <strong>Dennis Ritchie</strong> at Bell Labs by retaining key features of BCPL and B while introducing <strong>data types</strong> and structured constructs.</li>
  <li><strong>C and UNIX:</strong> C became famous worldwide as the development language of the <strong>UNIX</strong> operating system when UNIX was rewritten in C. Notably, the C compiler itself was also written in C.</li>
</ul>`,
    explanation: '<p>Verified directly from CS201 Lecture 2 Handouts covering BCPL, B, Dennis Ritchie\'s C language, and UNIX. Reference: <em>CS201 History Topic Question</em>.</p>',
    urdu_answer: `سی (C) زبان کی تاریخ اور اس کا ارتقاء درج ذیل مراحل پر مشتمل ہے:
1. BCPL (1967): مارٹن رچرڈز نے آپریٹنگ سسٹمز اور کمپائلرز لکھنے کے لیے تیار کی؛ یہ بغیر ڈیٹا ٹائپس (Typeless) کی زبان تھی۔
2. B لینگویج (1970): کین تھامسن نے بیل لیبز میں BCPL کی بنیاد پر B زبان بنائی اور اسے یونکس (UNIX) کے ابتدائی ورژن لکھنے کے لیے استعمال کیا۔
3. C لینگویج: ڈینس رچی نے بیل لیبز میں BCPL اور B کی خوبیوں کو برقرار رکھتے ہوئے اس میں ڈیٹا ٹائپس (Data Types) کا اضافہ کر کے C زبان ایجاد کی۔
4. یونکس اور C: یونکس آپریٹنگ سسٹم کو C میں دوبارہ لکھا گیا، اور C کا اپنا کمپائلر بھی C زبان میں ہی لکھا گیا ہے۔`
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 2.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${shortQuestions.length} Short Questions for CS201 Lecture 2.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 2.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 2 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.close();
