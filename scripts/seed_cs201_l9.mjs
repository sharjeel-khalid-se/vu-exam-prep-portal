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

// 2. Create or fetch Lecture 9 for CS201
let lec9 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 9").get(cs201.id);
if (!lec9) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 9, ?)
  `).run(
    cs201.id,
    'Arrays: One-Dimensional Array Declaration, Initialization, Indexing & Memory Layout'
  );
  lec9 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 9 with ID: ${lec9.id}`);
} else {
  console.log(`CS201 Lecture 9 found with ID: ${lec9.id}`);
}

const lId = lec9.id;

// 3. Clear existing questions for Lecture 9 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 9.`);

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

// 9 MCQs for CS201 Lecture 9
const mcqs = [
  {
    stem: 'If an array has 100 elements, what is the allowable range of subscripts (indices)?',
    options: {
      a: '0 - 99',
      b: '1 - 99',
      c: '0 - 100',
      d: '1 - 100'
    },
    correct: 'a',
    explanation: '<p>C/C++ uses 0-based indexing: an array of size $N$ uses indices from <code>0</code> through <code>N - 1</code>. For 100 elements, valid subscripts span <strong><code>0 - 99</code></strong>. Appeared <strong>20+ times</strong> (<em>CS201 Midterm Fall 2012 Q5</em>, <em>Moaaz Midterm Collection Q5</em>, <em>vuZs Solved Papers Q5</em>).</p>',
    urdu_answer: 'C/C++ میں ایرے کا انڈیکس 0 سے شروع ہوتا ہے، اس لیے 100 عناصر والی ایرے کے درست انڈیکس 0 سے 99 تک ہوں گے۔'
  },
  {
    stem: 'In C/C++, if we define an array of size eight int Arr[8];, the last element of this array will be stored at ______.',
    options: {
      a: 'Arr[8]',
      b: 'Arr[0]',
      c: 'Arr[7]',
      d: 'Arr[-1]'
    },
    correct: 'c',
    explanation: '<p>An array declared as <code>int Arr[8];</code> has 8 elements indexed from <code>Arr[0]</code> to <code>Arr[7]</code>, so the last valid element resides at <strong><code>Arr[7]</code></strong>. Appeared <strong>15+ times</strong> (<em>Midterm 2010 Q5</em>, <em>Moaaz Solved Papers Q5</em>, <em>Sadia Ali File Q5</em>).</p>',
    urdu_answer: 'اگر 8 سائز کی ایرے int Arr[8]; بنائی جائے تو انڈیکس 0 سے 7 تک ہوں گے، لہٰذا آخری عنصر Arr[7] پر محفوظ ہوگا۔'
  },
  {
    stem: 'Which of the following is the correct syntax to declare a one-dimensional array of size 10 of int data type?',
    options: {
      a: 'int name(10);',
      b: 'name int[10];',
      c: 'int name[10];',
      d: 'int name[];'
    },
    correct: 'c',
    explanation: '<p>One-dimensional array declaration syntax is <code>data_type array_name[size];</code>, so <strong><code>int name[10];</code></strong> is valid. Appeared <strong>12+ times</strong> (<em>Moaaz Midterm Collection Q8</em>, <em>vuZs Solved Papers Q8</em>, <em>Sadia Ali File Q8</em>).</p>',
    urdu_answer: 'int ڈیٹا ٹائپ کی 10 سائز کی ایرے ڈیکلیئر کرنے کا درست سنٹیکس int name[10]; ہے۔'
  },
  {
    stem: 'Consider the code int age[10] = {0};. What will cout << age; display?',
    options: {
      a: 'Values of all elements of array',
      b: 'Value of first element of array',
      c: 'Starting address of array (Base address)',
      d: 'Address of last array element'
    },
    correct: 'c',
    explanation: '<p>In C++, using an array&rsquo;s name without a subscript evaluates to a pointer to its first element, so <code>cout &lt;&lt; age;</code> displays the <strong>Starting address of array (Base address)</strong> in hexadecimal. Appeared <strong>10+ times</strong> (<em>Moaaz Midterm Collection Q9</em>, <em>Sadia Ali File Q9</em>).</p>',
    urdu_answer: 'جب ایرے کا نام بغیر انڈیکس کے cout << age لکھا جائے تو وہ ایرے کا ابتدائی میموری ایڈریس (Base address) پرنٹ کرتا ہے۔'
  },
  {
    stem: 'Base address is the memory address of which element of an array?',
    options: {
      a: '1st element (0th index)',
      b: '2nd element',
      c: '3rd element',
      d: 'Last element'
    },
    correct: 'a',
    explanation: '<p>The <strong>base address</strong> of an array is the starting memory address of its <strong>1st element (<code>0th</code> index, <code>arr[0]</code>)</strong>. Appeared <strong>15+ times</strong> (<em>CS201 Quiz No. 2 2016 Q6</em>, <em>Quiz Solved 2015 Q6</em>).</p>',
    urdu_answer: 'بیس ایڈریس (Base address) سے مراد ایرے کے پہلے عنصر (0th index) کا میموری ایڈریس ہوتا ہے۔'
  },
  {
    stem: 'If it is required to copy one array to another array, then ______.',
    options: {
      a: 'Both arrays must be of the same size and data type',
      b: 'Both arrays may be of different size',
      c: 'Both arrays may be of different data type',
      d: 'Both arrays may be of different size and type'
    },
    correct: 'a',
    explanation: '<p>To safely copy elements from one array into another via a loop, <strong>both arrays must be of the same size and data type</strong>. Appeared <strong>10+ times</strong> (<em>Midterm 2010 Q6</em>, <em>Moaaz Midterm Paper Q6</em>).</p>',
    urdu_answer: 'ایک ایرے کو دوسری ایرے میں کاپی کرنے کے لیے ضروری ہے کہ دونوں ایرے کا سائز اور ڈیٹا ٹائپ ایک جیسی ہو۔'
  },
  {
    stem: 'In C++, elements of an array are stored in memory in ______.',
    options: {
      a: 'Random memory locations',
      b: 'Contiguous memory locations',
      c: 'Non-linear memory locations',
      d: 'Separate heap blocks'
    },
    correct: 'b',
    explanation: '<p>All elements of an array are placed consecutively side-by-side in <strong>Contiguous memory locations</strong>, enabling constant-time $O(1)$ indexed access. Reference: <em>CS201 Midterm Solved Papers Q16</em>.</p>',
    urdu_answer: 'C++ میں ایرے کے تمام عناصر میموری میں لگاتار یعنی متصل مقامات (Contiguous memory locations) پر محفوظ کیے جاتے ہیں۔'
  },
  {
    stem: 'Which of the following correctly accesses the 7th element in an array named foo containing 100 elements?',
    options: {
      a: 'foo[6]',
      b: 'foo[7]',
      c: 'foo(7)',
      d: 'foo[8]'
    },
    correct: 'a',
    explanation: '<p>Because indexing starts at <code>0</code> (1st element is <code>foo[0]</code>), the 7th element is located at index <code>7 - 1 = 6</code>, i.e., <strong><code>foo[6]</code></strong>. Reference: <em>CS201 Midterm Paper MCQs Bank Q68</em>.</p>',
    urdu_answer: 'چونکہ پہلا عنصر foo[0] پر ہوتا ہے، اس لیے 7ویں عنصر تک رسائی کے لیے انڈیکس 6 یعنی foo[6] استعمال ہوگا۔'
  },
  {
    stem: 'How many total bytes will an integer array of size 10 (int C[10];) occupy in memory if one int takes 4 bytes?',
    options: {
      a: '10 bytes',
      b: '20 bytes',
      c: '40 bytes',
      d: '80 bytes'
    },
    correct: 'c',
    explanation: '<p>Total memory = $\\text{size} \\times \\text{sizeof(int)} = 10 \\times 4 = 40$ bytes. Reference: <em>CS201 Course Handouts Lecture 9 Page 95</em>.</p>',
    urdu_answer: 'کل میموری = عناصر کی تعداد × ایک int کا سائز = 10 × 4 = 40 بائٹس۔'
  }
];

// 6 Short Questions (4 Conceptual + 2 Tracing/Memory Calculation)
const shortQuestions = [
  {
    stem: 'Write a declaration statement for an array of 10 elements of type float, including an initialization statement for the first four elements to 1.0, 2.0, 3.0, and 4.0.',
    correct: `<p>Single-line declaration and partial initialization statement:</p>
<pre><code>float floatArry[10] = {1.0, 2.0, 3.0, 4.0};</code></pre>
<p><strong>Note:</strong> Because at least one element is initialized explicitly, C++ automatically initializes the remaining 6 elements (indices <code>4</code> through <code>9</code>) to <code>0.0</code>.</p>`,
    explanation: '<p>Appeared <strong>12+ times</strong> as a 2-mark question (<em>Midterm Spring 2009 Q19</em>, <em>Spring 2010 Q19</em>, <em>Sadia Ali File Q19</em>).</p>',
    urdu_answer: 'اس کے لیے اسٹیٹمنٹ ہوگی: float floatArry[10] = {1.0, 2.0, 3.0, 4.0};۔ ابتدائی چار عناصر کو 1.0 تا 4.0 مل جائیں گے جبکہ باقی 6 عناصر خود بخود 0.0 پر سیٹ ہو جائیں گے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'An array day is declared as: int day[] = {1, 2, 3, 4, 5, 6, 7}; How many elements does array day have? If the declaration is changed to: int day[7] = {1, 2, 3, 4, 5, 6, 7}; How many elements does array day have?',
    correct: `<p>In <strong>both cases</strong>, the array <code>day</code> contains <strong>7 elements</strong>.</p>
<ul>
  <li><strong><code>int day[] = {1, 2, 3, 4, 5, 6, 7};</code></strong> &mdash; When the bracket size is omitted during initialization, the compiler counts the initializer values and automatically sizes the array to <strong>7</strong>.</li>
  <li><strong><code>int day[7] = {1, 2, 3, 4, 5, 6, 7};</code></strong> &mdash; The array size is explicitly specified as <strong>7</strong>, matching the 7 initializer values.</li>
</ul>`,
    explanation: '<p>Reference: <em>CS201 Cleaned Notes Short Question Q5</em>, <em>Moaaz Solved Subjective Q20</em>.</p>',
    urdu_answer: 'دونوں صورتوں میں ایرے day میں 7 عناصر ہوں گے۔ پہلی صورت میں سائز خالی چھوڑنے پر کمپائلر خود دی گئی 7 قیمتوں کو گن کر 7 جگہیں مختص کرتا ہے، اور دوسری صورت میں سائز [7] واضح طور پر لکھا گیا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Explain how one array can be copied to another array in C++ and state the rules.',
    correct: `<p>Rules for copying one array into another in C++:</p>
<ol>
  <li><strong>Direct Assignment Disallowed:</strong> You cannot assign one array directly to another using <code>b = a;</code>.</li>
  <li><strong>Matching Type and Size:</strong> Both arrays must share the <strong>same data type</strong> and have sufficient/matching <strong>size</strong>.</li>
  <li><strong>Element-by-Element Loop Copy:</strong> Copy each element individually across valid indices:
    <pre><code>for (int i = 0; i &lt; size; i++) {
    b[i] = a[i];
}</code></pre>
  </li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 9 Pages 104&ndash;105</em> and <em>Midterm 2010 Q6</em>.</p>',
    urdu_answer: 'C++ میں ایک ایرے کو براہِ راست b = a; لکھ کر کاپی نہیں کیا جا سکتا۔ اس کے لیے ضروری ہے کہ دونوں ایرے کی ڈیٹا ٹائپ اور سائز یکساں ہو، اور پھر for لوپ کے ذریعے ایک ایک عنصر (b[i] = a[i]) کاپی کیا جائے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What is the benefit of using const for declaring an array\'s size in C++?',
    correct: `<p>Using a named constant (e.g., <code>const int arraySize = 100; int age[arraySize];</code>) offers major maintainability benefits:</p>
<ul>
  <li>Eliminates scattered hardcoded magic numbers across declarations and <code>for</code> loop bounds.</li>
  <li>If the required array capacity changes later, updating the single <code>const</code> value automatically updates the array declaration and every loop condition that references <code>arraySize</code>.</li>
</ul>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 9 Page 108</em>.</p>',
    urdu_answer: 'ایرے کے سائز کے لیے const (مثلاً const int arraySize = 100;) استعمال کرنے کا فائدہ یہ ہے کہ اگر بعد میں سائز تبدیل کرنا ہو تو صرف ایک جگہ قیمت بدلنے سے پورا پروگرام اور تمام لوپس خود بخود اپ ڈیٹ ہو جاتے ہیں۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'Find the output of the following C++ code:\n#include <iostream>\nusing namespace std;\nint main() {\n    int array[7], sum = 0;\n    for (int i = 0; i < 7; i++) {\n        array[i] = i;\n        sum += array[i];\n    }\n    cout << " Sum = " << sum;\n    return 0;\n}',
    correct: `<p><strong>Output: <code> Sum = 21</code></strong></p>
<p><strong>Step-by-Step Tracing:</strong></p>
<ul>
  <li><code>i = 0</code>: <code>array[0] = 0</code>, <code>sum = 0</code></li>
  <li><code>i = 1</code>: <code>array[1] = 1</code>, <code>sum = 1</code></li>
  <li><code>i = 2</code>: <code>array[2] = 2</code>, <code>sum = 3</code></li>
  <li><code>i = 3</code>: <code>array[3] = 3</code>, <code>sum = 6</code></li>
  <li><code>i = 4</code>: <code>array[4] = 4</code>, <code>sum = 10</code></li>
  <li><code>i = 5</code>: <code>array[5] = 5</code>, <code>sum = 15</code></li>
  <li><code>i = 6</code>: <code>array[6] = 6</code>, <code>sum = 21</code></li>
</ul>
<p>After the loop finishes, <code>cout</code> prints <strong><code> Sum = 21</code></strong>.</p>`,
    explanation: '<p>Appeared <strong>10+ times</strong> in midterms (<em>Sadia Ali File Q20</em>, <em>Moaaz Solved Papers Q20</em>, <em>Fall 2012 Current Paper</em>).</p>',
    urdu_answer: 'لوپ i = 0 سے 6 تک چلتا ہے اور array[i] میں بالترتیب 0، 1، 2، 3، 4، 5، 6 محفوظ کر کے sum میں جمع کرتا ہے (0+1+2+3+4+5+6 = 21)۔ لہٰذا آؤٹ پٹ Sum = 21 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'An array is declared as double height[25];. If a double variable takes 8 bytes in memory, calculate: (1) Total memory allocated for the array height, and (2) Subscript range of the array.',
    correct: `<p><strong>Step-by-Step Solution:</strong></p>
<ol>
  <li><strong>Total Memory Allocated:</strong><br>
    $\\text{Total Memory} = \\text{Size} \\times \\text{sizeof(double)} = 25 \\times 8\\text{ bytes} = \\mathbf{200\\text{ bytes}}$.</li>
  <li><strong>Subscript (Index) Range:</strong><br>
    Valid indices start at $0$ and end at $\\text{Size} - 1 = 25 - 1 = 24$, so the allowable subscript range is <strong><code>0 to 24</code></strong>.</li>
</ol>`,
    explanation: '<p>Verified from <em>CS201 Handouts Lecture 9 Pages 95&ndash;96</em>.</p>',
    urdu_answer: '1. کل میموری = 25 × 8 بائٹس = 200 بائٹس۔ 2. انڈیکس کی حد (Subscript range) 0 سے 24 (یعنی 0 سے size - 1) تک ہوگی۔',
    marks: 3,
    time: 3
  }
];

// 2 Long Questions for CS201 Lecture 9
const longQuestions = [
  {
    stem: 'Write a C++ program which reads integers from the user and stores them in an array. The user can enter a maximum of 100 numbers, and input stops when the user enters -1.',
    correct: `<p>Complete C++ program using a sentinel-bounded <code>do-while</code> loop to populate an array safely up to capacity 100:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int numbers[100];
    int z, i = 0;

    cout &lt;&lt; "Enter integers (enter -1 to stop):" &lt;&lt; endl;
    do {
        cin &gt;&gt; z;
        if (z != -1) {
            numbers[i] = z;
            i++;
        }
    } while (z != -1 &amp;&amp; i &lt; 100);

    cout &lt;&lt; "You entered " &lt;&lt; i &lt;&lt; " numbers." &lt;&lt; endl;
    return 0;
}</code></pre>
<p><strong>Key Guard:</strong> The compound condition <code>(z != -1 &amp;&amp; i &lt; 100)</code> prevents writing past the array bounds while respecting the <code>-1</code> sentinel value.</p>`,
    explanation: '<p>Verified from <em>CS201 Handouts Sample Program 1 (Lecture 9 Page 100)</em>.</p>',
    urdu_answer: 'اس پروگرام میں 100 سائز کی numbers[100] ایرے بنائی جاتی ہے۔ do-while لوپ میں صارف سے نمبر لے کر چیک کیا جاتا ہے کہ اگر وہ -1 نہیں ہے تو اسے numbers[i] میں محفوظ کر کے کاؤنٹر i بڑھا دیا جائے؛ لوپ -1 آنے یا 100 نمبر مکمل ہونے پر رک جاتا ہے۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Write a C++ program in which you prompt the user to take 10 values in an array, display/sort the array, and then find the maximum and minimum numbers in it.',
    correct: `<p>Complete C++ program reading 10 array elements, sorting them in ascending order, and outputting the sorted list along with minimum (<code>arr[0]</code>) and maximum (<code>arr[9]</code>):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int arr[10];

    cout &lt;&lt; "Enter 10 integers:" &lt;&lt; endl;
    for (int i = 0; i &lt; 10; i++) {
        cin &gt;&gt; arr[i];
    }

    // Ascending sort
    for (int i = 0; i &lt; 9; i++) {
        for (int j = i + 1; j &lt; 10; j++) {
            if (arr[i] &gt; arr[j]) {
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }

    cout &lt;&lt; "Sorted Array: ";
    for (int i = 0; i &lt; 10; i++) {
        cout &lt;&lt; arr[i] &lt;&lt; " ";
    }
    cout &lt;&lt; endl;

    cout &lt;&lt; "Minimum Number = " &lt;&lt; arr[0] &lt;&lt; endl;
    cout &lt;&lt; "Maximum Number = " &lt;&lt; arr[9] &lt;&lt; endl;

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>8+ times</strong> as a 5-mark long question (<em>Spring 2013 Paper Q2</em>, <em>Spring 2018 Paper Q4</em>, <em>Fall 2012 Paper Q5</em>).</p>',
    urdu_answer: 'یہ پروگرام لوپ کے ذریعے 10 اعداد arr[10] میں لیتا ہے، پھر نیسٹڈ لوپ کے ذریعے انہیں بڑھتی ترتیب (Ascending order) میں ترتیب دیتا ہے۔ ترتیب دینے کے بعد سب سے چھوٹا عدد arr[0] اور سب سے بڑا عدد arr[9] پر مل جاتا ہے۔',
    marks: 5,
    time: 7
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 9.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 9.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 9.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 9 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();
