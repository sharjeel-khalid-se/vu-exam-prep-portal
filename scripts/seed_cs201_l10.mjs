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

// 2. Create or fetch Lecture 10 for CS201
let lec10 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 10").get(cs201.id);
if (!lec10) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 10, ?)
  `).run(
    cs201.id,
    'Multidimensional Arrays, 2D Array Memory Layout, Double Dereferencing & Matrix Operations'
  );
  lec10 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 10 with ID: ${lec10.id}`);
} else {
  console.log(`CS201 Lecture 10 found with ID: ${lec10.id}`);
}

const lId = lec10.id;

// 3. Clear existing questions for Lecture 10 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 10.`);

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

// 8 MCQs for CS201 Lecture 10
const mcqs = [
  {
    stem: 'How many total elements must be in a two-dimensional array of 3 rows and 2 columns?',
    options: {
      a: '4',
      b: '5',
      c: '6',
      d: '7'
    },
    correct: 'c',
    explanation: '<p>The total number of elements in a 2D array equals $\\text{rows} \\times \\text{columns} = 3 \\times 2 = 6$. Appeared <strong>15+ times</strong> (<em>Midterm 2009 Q7</em>, <em>Moaaz Midterm Collection Q7</em>, <em>Sadia Ali File Q7</em>).</p>',
    urdu_answer: '3 قطاروں (Rows) اور 2 کالموں والی دو جہتی ایرے میں کل عناصر کی تعداد 3 × 2 = 6 ہوگی۔'
  },
  {
    stem: 'Which of the following is the correct way to assign an integer value 5 to an element of a matrix say m at second row and third column?',
    options: {
      a: 'm[2][3] = 5;',
      b: 'm[3][2] = 5;',
      c: 'm[1][2] = 5;',
      d: "m[1][2] = '5';"
    },
    correct: 'c',
    explanation: '<p>Using 0-based indexing, the second row has row index <code>1</code> and the third column has column index <code>2</code>. Assigning the integer <code>5</code> (not the character <code>\'5\'</code>) is written <strong><code>m[1][2] = 5;</code></strong>. Appeared <strong>18+ times</strong> (<em>Midterm 2009 Q6</em>, <em>Moaaz Collection Q6</em>, <em>Sadia Ali File Q6</em>).</p>',
    urdu_answer: 'چونکہ انڈیکس 0 سے شروع ہوتا ہے، اس لیے دوسری قطار کا انڈیکس 1 اور تیسرے کالم کا انڈیکس 2 ہوگا۔ لہٰذا درست اسٹیٹمنٹ m[1][2] = 5; ہے۔'
  },
  {
    stem: 'To manipulate an n-dimensional array, how many nested loops are required?',
    options: {
      a: 'n',
      b: 'n - 1',
      c: 'n + 1',
      d: '2n'
    },
    correct: 'a',
    explanation: '<p>Each array dimension requires one loop to traverse its indices: a 1D array needs 1 loop, a 2D array needs 2 nested loops, and an $n$-dimensional array requires <strong>$n$</strong> nested loops. Reference: <em>CS201 Solved Quiz No. 1 Q13</em>, <em>Moaaz Midterm Collection</em>.</p>',
    urdu_answer: 'n جہتی (n-dimensional) ایرے پر کام کرنے کے لیے n نیسٹڈ لوپس (Nested loops) کی ضرورت ہوتی ہے، جیسے 2D ایرے کے لیے 2 لوپس۔'
  },
  {
    stem: 'To access the elements of a two-dimensional array using pointer notation, which technique is used?',
    options: {
      a: 'Single referencing',
      b: 'Single dereferencing',
      c: 'Double referencing',
      d: 'Double dereferencing'
    },
    correct: 'd',
    explanation: '<p>Accessing a 2D array element via pointer arithmetic requires <strong>Double dereferencing</strong> (e.g., <code>*(*(multi + row) + col)</code>), first dereferencing the row pointer and then dereferencing the column element. Appeared <strong>12+ times</strong> (<em>CS201 Midterm 2010 Q2</em>, <em>Moaaz Collection Q2</em>, <em>Handouts Page 175</em>).</p>',
    urdu_answer: 'پوائنٹر نوٹیشن کے ذریعے دو جہتی ایرے کے عناصر تک رسائی حاصل کرنے کے لیے ڈبل ڈی ریفرنسنگ (Double dereferencing) استعمال کی جاتی ہے، مثلاً *(*(multi + row) + col)۔'
  },
  {
    stem: 'When we declare a multidimensional array, the compiler stores its elements in memory in the form of ______.',
    options: {
      a: 'Columns',
      b: 'Rows',
      c: 'Contiguous memory locations',
      d: 'Matrix'
    },
    correct: 'c',
    explanation: '<p>Although programmers visualize 2D arrays as rows and columns, physical RAM is linear, so the compiler stores all elements sequentially in <strong>Contiguous memory locations</strong> (row-major order). Appeared <strong>15+ times</strong> (<em>Sadia Ali File Q16</em>, <em>Moaaz Collection Q16</em>).</p>',
    urdu_answer: 'جب ہم ملٹی ڈائمینشنل ایرے ڈیکلیئر کرتے ہیں تو کمپائلر اس کے عناصر کو میموری میں لگاتار متصل مقامات (Contiguous memory locations) پر محفوظ کرتا ہے۔'
  },
  {
    stem: 'What is the correct syntax to initialize all elements of a two-dimensional array arr[2][2] to value 0?',
    options: {
      a: 'int arr[2][2] = {0,0};',
      b: 'int arr[2][2] = {{0},{0}};',
      c: 'int arr[2][2] = {0},{0};',
      d: 'int arr[2][2] = {0};'
    },
    correct: 'b',
    explanation: '<p>Explicitly grouping each row initializer inside braces as <strong><code>int arr[2][2] = {{0},{0}};</code></strong> clearly initializes the first element of each row to <code>0</code> and auto-zeros the remaining elements of every row. Reference: <em>CS201 Midterm Papers Collection Q7</em>.</p>',
    urdu_answer: 'ہر قطار کے لیے الگ درمیانی بریکٹس استعمال کرتے ہوئے int arr[2][2] = {{0},{0}}; لکھنا دونوں قطاروں کے تمام عناصر کو 0 سے شروع کرنے کا معیاری طریقہ ہے۔'
  },
  {
    stem: 'When passing a two-dimensional array to a function, specifying which dimension is mandatory in the function header?',
    options: {
      a: 'Number of rows',
      b: 'Number of columns',
      c: 'Neither rows nor columns',
      d: 'Both rows and columns'
    },
    correct: 'b',
    explanation: '<p>In C++, the <strong>Number of columns</strong> must be specified in the function parameter list (e.g., <code>void f(int arr[][4])</code>) so the compiler knows how many elements constitute each row when computing address offsets in row-major memory. Reference: <em>CS201 Handouts Lecture 10 Page 174</em>.</p>',
    urdu_answer: 'دو جہتی ایرے کو فنکشن میں بھیجتے وقت کالموں کی تعداد (Number of columns) بتانا لازمی ہوتا ہے تاکہ کمپائلر اگلی قطار کا میموری ایڈریس معلوم کر سکے۔'
  },
  {
    stem: 'In C/C++, multidimensional arrays are stored in memory in ______ order.',
    options: {
      a: 'Column-major',
      b: 'Row-major',
      c: 'Diagonal-major',
      d: 'Block-major'
    },
    correct: 'b',
    explanation: '<p>C/C++ stores multidimensional arrays in <strong>Row-major</strong> order: all elements of Row 0 are placed in consecutive memory locations, followed immediately by Row 1, then Row 2, and so on. Reference: <em>CS201 Handouts Lecture 10 Page 174</em>.</p>',
    urdu_answer: 'C/C++ میں ملٹی ڈائمینشنل ایرے میموری میں رو-میجر (Row-major) ترتیب سے محفوظ ہوتی ہیں، یعنی پہلے پہلی قطار مکمل محفوظ ہوتی ہے پھر دوسری۔'
  }
];

// 6 Short Questions (4 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'How is a two-dimensional array related to a mathematical matrix?',
    correct: `<p>A two-dimensional array maps directly onto a mathematical <strong>matrix</strong> organized in rows and columns:</p>
<ol>
  <li>The <strong>first subscript</strong> corresponds to the row index (<code>0</code> to <code>rows - 1</code>).</li>
  <li>The <strong>second subscript</strong> corresponds to the column index (<code>0</code> to <code>cols - 1</code>).</li>
  <li>The entry at row $i$ and column $j$ in a matrix is accessed directly via <code>matrix[i][j]</code>.</li>
</ol>`,
    explanation: '<p>Appeared <strong>8+ times</strong> (<em>Spring 2013 Paper Q22</em>, <em>Sadia Ali File</em>, <em>vuZs Papers</em>).</p>',
    urdu_answer: 'دو جہتی ایرے ریاضیاتی میٹرکس (Matrix) کی طرح قطاروں اور کالموں پر مشتمل ہوتی ہے؛ پہلا سب اسکرپٹ قطار (Row) اور دوسرا سب اسکرپٹ کالم (Column) کو ظاہر کرتا ہے، اور matrix[i][j] سے کسی خاص مقام کے عنصر تک رسائی ملتی ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is the difference between a single-dimensional and a multi-dimensional array?',
    correct: `<p>Comparison of single-dimensional and multi-dimensional arrays in C++:</p>
<ul>
  <li><strong>Single-Dimensional Array:</strong> Stores items in a linear sequence (single row/list), accessed with <strong>1 subscript</strong> (<code>arr[i]</code>) and traversed using <strong>1 loop</strong>.</li>
  <li><strong>Multi-Dimensional Array:</strong> Organizes items in a grid/tabular structure (rows, columns, or higher dimensions), accessed with <strong>multiple subscripts</strong> (e.g., <code>arr[i][j]</code>) and traversed using <strong>$n$ nested loops</strong>.</li>
</ul>`,
    explanation: '<p>Reference: <em>CS201 Past Midterm Papers Q20 (3 Marks)</em>.</p>',
    urdu_answer: 'یک جہتی ایرے ایک سیدھی فہرست کی طرح ہوتی ہے جس میں ایک سب اسکرپٹ arr[i] اور ایک ہی لوپ استعمال ہوتا ہے، جبکہ ملٹی ڈائمینشنل ایرے جدول (قطاروں اور کالموں) کی شکل میں ہوتی ہے جس کے لیے ایک سے زیادہ سب اسکرپٹ arr[i][j] اور n نیسٹڈ لوپس درکار ہوتے ہیں۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'A two-dimensional array has 3 rows and 4 columns. Write down the syntax to initialize the first element of all three rows with value 2.',
    correct: `<p>Declaring a $3 \\times 4$ array and assigning <code>2</code> to the first column (index <code>0</code>) of each of the three rows (indices <code>0</code>, <code>1</code>, <code>2</code>):</p>
<pre><code>int matrix[3][4];
matrix[0][0] = 2;  // First element of 1st row
matrix[1][0] = 2;  // First element of 2nd row
matrix[2][0] = 2;  // First element of 3rd row</code></pre>`,
    explanation: '<p>Appeared <strong>10+ times</strong> (<em>Dec-2012 Fall Paper Q21</em>, <em>Spring 2015 Paper Q21</em>, <em>vuStudy Solved Papers</em>).</p>',
    urdu_answer: '3 قطاروں اور 4 کالموں کی ایرے int matrix[3][4]; میں تینوں قطاروں کے پہلے کالم (انڈیکس 0) میں 2 رکھنے کے لیے matrix[0][0] = 2;، matrix[1][0] = 2; اور matrix[2][0] = 2; لکھا جائے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Why must the number of columns be specified when passing a two-dimensional array to a function?',
    correct: `<p>Computer memory is linear (one-dimensional) and C++ stores 2D arrays in <strong>row-major order</strong> (row 0 followed immediately by row 1, etc.).</p>
<p>To compute the memory address of <code>arr[row][col]</code> using the offset formula <code>base + (row * COLS + col) * sizeof(type)</code>, the compiler <strong>must know the number of columns (<code>COLS</code>)</strong> so it knows where one row ends and the next begins.</p>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 10 Page 174</em>.</p>',
    urdu_answer: 'میموری ایک سیدھی لکیر کی طرح ہوتی ہے اور C++ دو جہتی ایرے کو رو-میجر ترتیب سے محفوظ کرتا ہے۔ کسی عنصر arr[row][col] کا درست میموری ایڈریس معلوم کرنے کے لیے کمپائلر کو کالموں کی تعداد جاننا لازمی ہوتا ہے تاکہ وہ ایک قطار کے اختتام اور اگلی قطار کے آغاز کا حساب لگا سکے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Find the output of the following C++ program:\n#include <iostream>\nusing namespace std;\nint main() {\n    int num[3][2] = {12, 51, 34, 54, 14, 55};\n    for (int j = 0; j < 3; j++) {\n        cout << *(*(num + j) + 1) << endl;\n    }\n    return 0;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>51
54
55</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li>In row-major order, <code>num[3][2]</code> stores:
    <ul>
      <li>Row 0: <code>num[0][0] = 12</code>, <code>num[0][1] = 51</code></li>
      <li>Row 1: <code>num[1][0] = 34</code>, <code>num[1][1] = 54</code></li>
      <li>Row 2: <code>num[2][0] = 14</code>, <code>num[2][1] = 55</code></li>
    </ul>
  </li>
  <li><code>*(*(num + j) + 1)</code> is equivalent to <code>num[j][1]</code> (column index <code>1</code> of row <code>j</code>):
    <ul>
      <li><code>j = 0</code>: <code>num[0][1]</code> &rarr; <strong><code>51</code></strong></li>
      <li><code>j = 1</code>: <code>num[1][1]</code> &rarr; <strong><code>54</code></strong></li>
      <li><code>j = 2</code>: <code>num[2][1]</code> &rarr; <strong><code>55</code></strong></li>
    </ul>
  </li>
</ol>`,
    explanation: '<p>Appeared <strong>15+ times</strong> across midterms (<em>Midterm 18 Dec 2016 Q20</em>, <em>11 June 2017 Q19</em>, <em>19 Dec 2016 Q20</em>).</p>',
    urdu_answer: 'یہ 3x2 ایرے ہے جس کی پہلی قطار {12, 51}، دوسری {34, 54} اور تیسری {14, 55} ہے۔ فارمولا *(*(num + j) + 1) دراصل num[j][1] یعنی ہر قطار کے دوسرے عنصر کو پرنٹ کرتا ہے، اس لیے آؤٹ پٹ 51، 54، اور 55 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What will be the output of the following code segment?\nint num[3][2] = {51, 53, 47, 64, 39, 48};\nfor (int j = 0; j < 3; j++) {\n    cout << *(*(num + j) + 1) << endl;\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>53
64
48</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ul>
  <li>Row 0: <code>num[0][0] = 51</code>, <code>num[0][1] = 53</code> &rarr; prints <strong><code>53</code></strong></li>
  <li>Row 1: <code>num[1][0] = 47</code>, <code>num[1][1] = 64</code> &rarr; prints <strong><code>64</code></strong></li>
  <li>Row 2: <code>num[2][0] = 39</code>, <code>num[2][1] = 48</code> &rarr; prints <strong><code>48</code></strong></li>
</ul>`,
    explanation: '<p>Reference: <em>CS201 Current Paper 07 June 2017 Q20 (3 Marks)</em>.</p>',
    urdu_answer: 'اس 3x2 ایرے میں *(*(num + j) + 1) ہر قطار کا کالم انڈیکس 1 (دوسرا عنصر) پرنٹ کرتا ہے، لہٰذا بالترتیب 53، 64 اور 48 پرنٹ ہوگا۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 10
const longQuestions = [
  {
    stem: 'Write a C++ program / code segment that displays the main diagonal elements of an N x N matrix.',
    correct: `<p>Complete C++ program extracting and displaying main diagonal elements where row index equals column index (<code>matrix[i][i]</code>):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

const int N = 3; // Matrix dimension NxN

int main() {
    int matrix[N][N] = {
        {10, 20, 30},
        {40, 50, 60},
        {70, 80, 90}
    };

    cout &lt;&lt; "Main diagonal elements of " &lt;&lt; N &lt;&lt; "x" &lt;&lt; N &lt;&lt; " matrix: ";
    for (int i = 0; i &lt; N; i++) {
        cout &lt;&lt; matrix[i][i] &lt;&lt; " "; // Row index equals column index
    }
    cout &lt;&lt; endl;

    return 0;
}</code></pre>
<p><strong>Efficiency Note:</strong> Accessing <code>matrix[i][i]</code> requires only a single <code>for</code> loop ($O(N)$) instead of nested $O(N^2)$ loops.</p>`,
    explanation: '<p>Reference: <em>CS201 Midterm Exam (Abdul Shakoor Paper Q2)</em>.</p>',
    urdu_answer: 'کسی N×N میٹرکس کے مین ڈائیگنل (Main diagonal) کے عناصر وہ ہوتے ہیں جہاں قطار اور کالم کا انڈیکس برابر ہو یعنی matrix[i][i]۔ ایک سنگل لوپ i = 0 سے N-1 تک چلا کر matrix[i][i] پرنٹ کرنے سے تمام ڈائیگنل عناصر (10، 50، 90) حاصل ہو جاتے ہیں۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program to create a 2D array with 4 rows and 2 columns, display the complete matrix, and then display only the elements of the 1st row.',
    correct: `<p>Complete C++ program initializing a $4 \\times 2$ matrix, printing all rows and columns with nested loops, and printing the first row (<code>matrix[0][c]</code>):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int matrix[4][2] = {
        {23, 43},
        {5, 84},
        {54, 42},
        {1, 75}
    };

    // Displaying the entire 2D Array
    cout &lt;&lt; "Complete 2D Array Matrix:" &lt;&lt; endl;
    for (int r = 0; r &lt; 4; r++) {
        for (int c = 0; c &lt; 2; c++) {
            cout &lt;&lt; matrix[r][c] &lt;&lt; "\\t";
        }
        cout &lt;&lt; endl;
    }

    // Displaying elements of the 1st row only
    cout &lt;&lt; "\\nElements of 1st Row: ";
    for (int c = 0; c &lt; 2; c++) {
        cout &lt;&lt; matrix[0][c] &lt;&lt; " ";
    }
    cout &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Midterm 03 June 2017 Paper (Amna Mughal Report)</em>.</p>',
    urdu_answer: 'اس پروگرام میں int matrix[4][2] بنا کر نیسٹڈ لوپس سے تمام 4 قطاریں اور 2 کالم دکھائے گئے ہیں، اور پھر صرف پہلی قطار (انڈیکس 0) کے عناصر دکھانے کے لیے matrix[0][c] پر لوپ چلایا گیا ہے۔',
    marks: 5,
    time: 6
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 10.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 10.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 10.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 10 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
