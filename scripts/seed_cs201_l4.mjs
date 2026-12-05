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

// 2. Create or fetch Lecture 4 for CS201
let lec4 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 4").get(cs201.id);
if (!lec4) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 4, ?)
  `).run(
    cs201.id,
    'Decision Structures: if, if-else, switch, Relational & Logical Operators, and Truth Tables'
  );
  lec4 = { id: res.lastInsertRowid };
  console.log(`Created CS201 Lecture 4 with ID: ${lec4.id}`);
} else {
  console.log(`CS201 Lecture 4 found with ID: ${lec4.id}`);
}

const lId = lec4.id;

// 3. Clear existing questions for Lecture 4 idempotency
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for CS201 Lecture 4.`);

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

// 10 MCQs for CS201 Lecture 4
const mcqs = [
  {
    stem: 'In an if structure, the block of statements is executed only ______.',
    options: {
      a: 'When the condition is false',
      b: 'When it contains arithmetic operators',
      c: 'When it contains logical operators',
      d: 'When the condition is true'
    },
    correct: 'd',
    explanation: '<p>An <code>if</code> statement evaluates a Boolean condition and executes its body block <strong>only when the condition is true</strong>; if false, the block is skipped. Appeared <strong>15+ times</strong> (e.g., <em>Midterm 2009 Q4</em>, <em>Moaaz Midterm Collection Q4</em>, <em>Zeshan Khalid Paper Q4</em>).</p>',
    urdu_answer: 'if اسٹرکچر میں اسٹیٹمنٹس کا بلاک صرف اسی وقت چلتا ہے جب دی گئی شرط درست (True) ہو۔'
  },
  {
    stem: 'switch statement is a substitute / alternative of ______.',
    options: {
      a: 'Multiple if statement',
      b: 'continue statement',
      c: 'break statement',
      d: 'default statement'
    },
    correct: 'a',
    explanation: '<p>The <code>switch</code> construct provides a cleaner multi-way branch alternative to a chain of <strong>multiple <code>if</code> / <code>else if</code> statements</strong> testing a single integral/character expression against discrete constants. Appeared <strong>10+ times</strong> (e.g., <em>CS201 Grand Quiz 2020 Q14</em>, <em>Midterm Fall 2012 Q5</em>).</p>',
    urdu_answer: 'switch اسٹیٹمنٹ ایک سے زیادہ if (Multiple if) یا else-if اسٹیٹمنٹس کے متبادل کے طور پر استعمال کی جاتی ہے۔'
  },
  {
    stem: 'In a flowchart, which symbol is used for decision making?',
    options: {
      a: 'Rectangle',
      b: 'Circle',
      c: 'Arrow',
      d: 'Diamond'
    },
    correct: 'd',
    explanation: '<p>In standard flowcharting, a <strong>Diamond</strong> symbol represents a decision or conditional branching point (yes/no or true/false). Reference: <em>Midterm Past Paper Collection Q4</em>, <em>Grand Quiz 2020</em>.</p>',
    urdu_answer: 'فلو چارٹ میں فیصلہ سازی (Decision making / Condition) کو ظاہر کرنے کے لیے ڈائمنڈ (Diamond) کی علامت استعمال کی جاتی ہے۔'
  },
  {
    stem: 'Default case in a switch statement is ______.',
    options: {
      a: 'Must',
      b: 'Optional',
      c: 'Syntax error',
      d: 'Necessary'
    },
    correct: 'b',
    explanation: '<p>Including a <code>default</code> case inside a <code>switch</code> statement is <strong>Optional</strong>; however, it is good practice for handling unexpected input values. Appeared <strong>8+ times</strong> (e.g., <em>vuZs Solved Papers Q5</em>, <em>Tanzeela Naz Midterm Paper Q5</em>).</p>',
    urdu_answer: 'switch اسٹیٹمنٹ میں default کیس لکھنا اختیاری (Optional) ہوتا ہے، لازمی نہیں ہوتا۔'
  },
  {
    stem: 'When a break statement is encountered in a switch statement, it ______.',
    options: {
      a: 'Stops the entire program',
      b: 'Stops the execution of current statement',
      c: 'Exits from switch statement',
      d: 'None of the given options'
    },
    correct: 'c',
    explanation: '<p>Executing a <code>break</code> statement inside a <code>case</code> block immediately terminates the <code>switch</code> and transfers control to the first statement following the <code>switch</code> block (<strong>Exits from switch statement</strong>). Reference: <em>vuZs Midterm Solved Papers Q6</em>.</p>',
    urdu_answer: 'جب switch اسٹیٹمنٹ میں break آتا ہے تو وہ فوراً switch بلاک سے باہر نکل جاتا ہے (Exits from switch statement)۔'
  },
  {
    stem: 'When the logical operator AND (&&) combines two expressions exp1 and exp2, the result will be true only ______.',
    options: {
      a: 'When both exp1 and exp2 are true',
      b: 'When both exp1 and exp2 are false',
      c: 'When exp1 is true and exp2 is false',
      d: 'When exp1 is false and exp2 is true'
    },
    correct: 'a',
    explanation: '<p>The logical AND (<code>&amp;&amp;</code>) operator yields <code>true</code> if and only if <strong>both <code>exp1</code> and <code>exp2</code> are true</strong>. If either operand is false, the compound expression is false. Appeared <strong>12+ times</strong> (e.g., <em>Midterm Exam Paper Q2</em>, <em>Sadia Ali Midterm File Q30</em>).</p>',
    urdu_answer: 'لاجیکل AND (&&) آپریٹر صرف اسی صورت میں درست (True) نتیجہ دیتا ہے جب دونوں ایکسپریشنز exp1 اور exp2 درست ہوں۔'
  },
  {
    stem: 'Which keyword covers unhandled possibilities in a switch case?',
    options: {
      a: 'all',
      b: 'contingency',
      c: 'default',
      d: 'other'
    },
    correct: 'c',
    explanation: '<p>The <strong><code>default</code></strong> label acts as the catch-all branch in a <code>switch</code> statement when none of the explicit <code>case</code> constants match. Reference: <em>Midterm Examination Quiz Q49</em>.</p>',
    urdu_answer: 'switch اسٹیٹمنٹ میں غیر متوقع یا باقی تمام ممکنہ صورتوں کو سنبھالنے کے لیے default کی ورڈ استعمال کیا جاتا ہے۔'
  },
  {
    stem: 'The switch structure is a ______ construct.',
    options: {
      a: 'Single-selection',
      b: 'Bi-selection',
      c: 'Multiple-selection',
      d: 'Unconditional'
    },
    correct: 'c',
    explanation: '<p><code>if</code> is single-selection, <code>if-else</code> is bi-selection (double-selection), and <code>switch</code> is a <strong>Multiple-selection</strong> construct allowing branching among many discrete paths. Reference: <em>Past Paper Solved MCQs Q11</em>.</p>',
    urdu_answer: 'switch اسٹرکچر ایک کثیر انتخابی (Multiple-selection) کنسٹرکٹ ہے جو بہت سے متبادل راستوں میں سے ایک کو چننے کے لیے استعمال ہوتا ہے۔'
  },
  {
    stem: 'Truth tables are used for analyzing ______.',
    options: {
      a: 'Logical expressions',
      b: 'Arithmetic expressions',
      c: 'Both logical and arithmetic expressions',
      d: 'None of the given options'
    },
    correct: 'a',
    explanation: '<p>A truth table systematically lists all Boolean input combinations to analyze and evaluate <strong>Logical expressions</strong> (such as those built with <code>&amp;&amp;</code>, <code>||</code>, and <code>!</code>). Reference: <em>CS201 Midterm 2009 Q29</em>.</p>',
    urdu_answer: 'ٹرتھ ٹیبلز (Truth tables) منطقی عبارات (Logical expressions) کا تجزیہ کرنے اور ان کے نتائج معلوم کرنے کے لیے استعمال ہوتے ہیں۔'
  },
  {
    stem: 'What is the value evaluated by !(1 && !(0 || 1))?',
    options: {
      a: 'TRUE',
      b: 'FALSE',
      c: 'Unevaluatable',
      d: 'None of the above'
    },
    correct: 'a',
    explanation: '<p>Step-by-step evaluation: (1) <code>(0 || 1)</code> &rarr; <code>1</code> (True); (2) <code>!(1)</code> &rarr; <code>0</code> (False); (3) <code>(1 &amp;&amp; 0)</code> &rarr; <code>0</code> (False); (4) <code>!(0)</code> &rarr; <code>1</code> (<strong>TRUE</strong>). Reference: <em>CS201 Solved MCQs Q27</em>.</p>',
    urdu_answer: 'حل: (0 || 1) = 1، پھر !(1) = 0، پھر (1 && 0) = 0، اور آخر میں !(0) = 1 یعنی نتیجہ TRUE ہوگا۔'
  }
];

// 6 Short Questions (4 Conceptual + 2 Output-Tracing)
const shortQuestions = [
  {
    stem: 'What is a Truth Table?',
    correct: `<p>A <strong>Truth Table</strong> is a systematic mathematical and logical table used to analyze and verify compound logical expressions.</p>
<ul>
  <li>It enumerates every possible combination of truth values (<code>true</code>/<code>false</code> or <code>1</code>/<code>0</code>) for the input variables/expressions.</li>
  <li>For each row, it displays the resulting Boolean outcome of operators such as AND (<code>&amp;&amp;</code>), OR (<code>||</code>), and NOT (<code>!</code>).</li>
</ul>`,
    explanation: '<p>Appeared <strong>6+ times</strong> in subjective papers (e.g., <em>Spring 2010 Q19</em>, <em>vuZs Solved Papers Q4</em>, <em>Moaaz Solved Subjective Q19</em>).</p>',
    urdu_answer: 'ٹرتھ ٹیبل (Truth Table) ایک منطقی اور ریاضیاتی جدول ہے جو لاجیکل ایکسپریشنز کا تجزیہ کرنے کے لیے استعمال ہوتا ہے۔ یہ تمام ممکنہ سچ/جھوٹ (1/0) امکانات کی فہرست بناتا ہے اور ہر صورت کے لیے لاجیکل آپریشن کا حتمی نتیجہ دکھاتا ہے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Write the truth table for the NOT operation (!expression).',
    correct: `<p>The logical negation operator (<strong><code>!</code></strong>) is a unary operator that inverts (negates) the Boolean truth value of an expression:</p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 60%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Expression</th>
      <th>!Expression</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>True (1)</td><td>False (0)</td></tr>
    <tr><td>False (0)</td><td>True (1)</td></tr>
  </tbody>
</table>`,
    explanation: '<p>Reference: <em>CS201 Midterm Paper (Shared by Sheikh Sakhi Subhan) Q7</em>.</p>',
    urdu_answer: 'NOT آپریشن (!) دی گئی شرط کے نتیجے کو الٹ دیتا ہے: اگر Expression درست (True / 1) ہو تو !Expression غلط (False / 0) ہو جاتا ہے، اور اگر غلط (False / 0) ہو تو درست (True / 1) ہو جاتا ہے۔',
    marks: 3,
    time: 2
  },
  {
    stem: 'What is the difference between a switch statement and an if statement?',
    correct: `<p>Key differences between <code>if</code> and <code>switch</code> decision constructs in C++:</p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Feature</th>
      <th>if / if-else Statement</th>
      <th>switch Statement</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Selection Type</strong></td>
      <td>Single- or bi-selection (can chain with <code>else if</code>).</td>
      <td>Multiple-selection construct among discrete branches.</td>
    </tr>
    <tr>
      <td><strong>Condition Types</strong></td>
      <td>Evaluates any Boolean/relational/logical expression (ranges, floats, strings, complex conditions).</td>
      <td>Tests a single integral or character expression strictly for equality against constant <code>case</code> labels.</td>
    </tr>
    <tr>
      <td><strong>Execution Flow</strong></td>
      <td>Only the matched branch runs; no fall-through between blocks.</td>
      <td>Requires <code>break</code> at the end of each case to prevent fall-through into subsequent cases.</td>
    </tr>
  </tbody>
</table>`,
    explanation: '<p>Reference: <em>Past Paper Short Questions Q11, Q17, Q19</em>.</p>',
    urdu_answer: `if اور switch اسٹیٹمنٹ میں فرق:
1. if اسٹیٹمنٹ دو متبادل راستوں میں سے انتخاب کرتی ہے اور اس میں <, >, &&, || یا float ویلیوز پر مبنی کوئی بھی شرط لکھی جا سکتی ہے۔
2. switch اسٹیٹمنٹ ایک کثیر انتخابی (Multiple-selection) ڈھانچہ ہے جو صرف انٹیجر یا کریکٹر کی مخصوص مستقل قیمتوں (Constants) سے برابری جانچنے کے لیے استعمال ہوتا ہے اور ہر کیس کے آخر میں break درکار ہوتا ہے۔`,
    marks: 3,
    time: 3
  },
  {
    stem: 'Write down the general syntax of a switch statement.',
    correct: `<p>The general C++ syntax of the <code>switch</code> multiple-selection statement is:</p>
<pre><code>switch (variable_or_expression) {
    case constant1:
        statementList1;
        break;
    case constant2:
        statementList2;
        break;
    default:
        defaultStatementList;
}</code></pre>
<p><em>Note:</em> Each <code>case</code> takes an integral/character constant, <code>break</code> exits the <code>switch</code>, and <code>default</code> handles unmatched values (optional).</p>`,
    explanation: '<p>Appeared <strong>8+ times</strong> in midterms (e.g., <em>Midterm Spring 2010 Q1</em>, <em>Spring 2013 Q1</em>, <em>Spring 2018 Paper Q1</em>).</p>',
    urdu_answer: 'switch اسٹیٹمنٹ کا عمومی سنٹیکس: switch(expression) { case constant1: statements; break; case constant2: statements; break; default: statements; }۔ ہر کیس کے بعد break لگانا ضروری ہوتا ہے تاکہ اگلا کیس خود بخود نہ چلے۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'Determine the output of the given C++ code segment:\nint x = 2;\nswitch (x) {\n    case 1:\n        x += 1;\n        break;\n    case 2:\n        x += 2;\n    case 3:\n        x += 3;\n        break;\n    case 4:\n        x += 4;\n        break;\n}\ncout << x;',
    correct: `<p><strong>Output: <code>7</code></strong></p>
<p><strong>Step-by-Step Tracing (Fall-Through Behavior):</strong></p>
<ol>
  <li><code>x</code> is initialized to <code>2</code>.</li>
  <li><code>switch (x)</code> matches <code>case 2</code>: <code>x += 2</code> executes, updating <code>x</code> to <code>4</code>.</li>
  <li>Because there is <strong>no <code>break</code></strong> at the end of <code>case 2</code>, execution <strong>falls through</strong> directly into <code>case 3</code>.</li>
  <li>Inside <code>case 3</code>: <code>x += 3</code> executes, updating <code>x</code> to <code>4 + 3 = 7</code>.</li>
  <li>The <code>break;</code> in <code>case 3</code> exits the <code>switch</code> block.</li>
  <li><code>cout &lt;&lt; x;</code> prints <strong><code>7</code></strong>.</li>
</ol>`,
    explanation: '<p>Demonstrates missing-break fall-through in a <code>switch</code> statement. Reference: <em>CS201 Midterm Current Paper 26 December 2019</em>.</p>',
    urdu_answer: 'مرحلہ وار نتیجہ: x کی ابتدائی قیمت 2 ہے جو case 2 سے ملتی ہے۔ یہاں x += 2 سے x = 4 ہو جاتا ہے، لیکن break نہ ہونے کی وجہ سے کنٹرول خود بخود case 3 میں چلا جاتا ہے (Fall-through) جہاں x += 3 سے x = 7 ہو جاتا ہے، اور پھر break سے switch ختم ہو جاتا ہے۔ اس لیے آؤٹ پٹ 7 آئے گا۔',
    marks: 3,
    time: 3
  },
  {
    stem: 'What will be the output of the program segment if x = 10?\nif (x != 0 && x <= 10) {\n    cout << "Condition 1 is true ";\n}\nif (x >= 10 && x <= 20) {\n    cout << "Condition 2 is true";\n}',
    correct: `<p><strong>Output:</strong></p>
<pre><code>Condition 1 is true Condition 2 is true</code></pre>
<p><strong>Step-by-Step Tracing:</strong></p>
<ol>
  <li>First <code>if</code>: <code>(10 != 0 &amp;&amp; 10 &lt;= 10)</code> &rarr; <code>(true &amp;&amp; true)</code> &rarr; <strong><code>true</code></strong>. Prints <code>"Condition 1 is true "</code>.</li>
  <li>Because the second <code>if</code> is an independent <code>if</code> (not <code>else if</code>), it is also evaluated: <code>(10 &gt;= 10 &amp;&amp; 10 &lt;= 20)</code> &rarr; <code>(true &amp;&amp; true)</code> &rarr; <strong><code>true</code></strong>. Prints <code>"Condition 2 is true"</code>.</li>
</ol>`,
    explanation: '<p>Tests independent <code>if</code> statements with relational and logical AND (<code>&amp;&amp;</code>) operators. Reference: <em>CS201 Grand Quiz 2020 Question 11</em>.</p>',
    urdu_answer: 'x = 10 کے لیے پہلی شرط (10 != 0 && 10 <= 10) درست ہے لہٰذا "Condition 1 is true " پرنٹ ہوگا۔ چونکہ دوسری if الگ ہے (else if نہیں)، اس لیے وہ بھی چیک ہوگی اور (10 >= 10 && 10 <= 20) درست ہونے کی وجہ سے "Condition 2 is true" بھی پرنٹ ہوگا۔',
    marks: 2,
    time: 2
  }
];

// 6 Long Questions for CS201 Lecture 4
const longQuestions = [
  {
    stem: 'Convert the following switch statement into equivalent if-else statements:\nswitch (operator) {\n    case \'+\': result = op1 + op2; break;\n    case \'-\': result = op1 - op2; break;\n    case \'x\':\n    case \'*\': result = op1 * op2; break;\n    case \'/\': result = op1 / op2; break;\n    default: cout << "Unknown operator";\n}',
    correct: `<p>Equivalent <code>if / else if / else</code> implementation preserving the shared multiplication branch (<code>'x' || '*'</code>) and <code>default</code> error fallback:</p>
<pre><code>if (operator == '+') {
    result = op1 + op2;
}
else if (operator == '-') {
    result = op1 - op2;
}
else if (operator == 'x' || operator == '*') {
    result = op1 * op2;
}
else if (operator == '/') {
    result = op1 / op2;
}
else {
    cout &lt;&lt; "Unknown operator";
}</code></pre>
<p><strong>Key Point:</strong> Notice how stacked fall-through cases <code>case 'x': case '*':</code> translate directly into a logical OR condition <code>(operator == 'x' || operator == '*')</code>.</p>`,
    explanation: '<p>Translates multi-way <code>switch</code> branching including fall-through cases into <code>if / else if / else</code>. Reference: <em>CS201 Midterm Subjective Question Q21 (5 Marks)</em>.</p>',
    urdu_answer: 'اس switch کو if-else-if میں تبدیل کرنے کے لیے ہر کیس کو == سے چیک کیا جاتا ہے، اور جہاں دو کیس (x اور *) ایک ہی کام کر رہے ہیں وہاں لاجیکل OR (||) لگایا جاتا ہے، جبکہ default کی جگہ آخری else بلاک آتا ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program that will determine if a departmental store customer has exceeded the credit limit on a charge account. Input 5 variables: Account number, Beginning balance, Charges, Credits, and Allowed credit limit. Calculate New balance = Beginning balance + charges - credits. If New balance exceeds Allowed credit limit, display "Credit Limit exceeded."',
    correct: `<p>Complete C++ program computing the new account balance and validating against the allowed credit limit:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int accountNumber;
    double beginningBalance, charges, credits, creditLimit, newBalance;

    cout &lt;&lt; "Enter Account Number: ";
    cin &gt;&gt; accountNumber;
    cout &lt;&lt; "Enter Beginning Balance: ";
    cin &gt;&gt; beginningBalance;
    cout &lt;&lt; "Enter Total Charges: ";
    cin &gt;&gt; charges;
    cout &lt;&lt; "Enter Total Credits: ";
    cin &gt;&gt; credits;
    cout &lt;&lt; "Enter Allowed Credit Limit: ";
    cin &gt;&gt; creditLimit;

    newBalance = beginningBalance + charges - credits;

    if (newBalance &gt; creditLimit) {
        cout &lt;&lt; "Credit Limit exceeded." &lt;&lt; endl;
    }

    return 0;
}</code></pre>`,
    explanation: '<p>Appeared <strong>8+ times</strong> as a major subjective question (e.g., <em>CS201 Midterm 2009 Q22</em>, <em>Zeshan Khalid Paper Q22</em>).</p>',
    urdu_answer: 'اس پروگرام میں صارف سے اکاؤنٹ نمبر، ابتدائی بیلنس، چارجز، کریڈٹس اور کریڈٹ لمٹ ان پٹ لی جاتی ہے۔ پھر newBalance = beginningBalance + charges - credits کے فارمولے سے نیا بیلنس نکالا جاتا ہے اور if (newBalance > creditLimit) کی شرط کے ذریعے چیک کیا جاتا ہے کہ حد عبور ہوئی ہے یا نہیں۔',
    marks: 10,
    time: 8
  },
  {
    stem: 'Write a C++ program that takes a person\'s salary as input. If the salary is greater than 5000, display "You have to pay your tax". Otherwise, display "Tax is not applicable!"',
    correct: `<p>C++ program applying a bi-selection <code>if-else</code> decision structure on the salary threshold:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    double salary;
    cout &lt;&lt; "Enter salary: ";
    cin &gt;&gt; salary;

    if (salary &gt; 5000) {
        cout &lt;&lt; "You have to pay your tax";
    } else {
        cout &lt;&lt; "Tax is not applicable!";
    }

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Midterm 02-06-2026 Report Q4</em>.</p>',
    urdu_answer: 'یہ پروگرام تنخواہ ان پٹ لے کر if (salary > 5000) کی شرط چیک کرتا ہے؛ اگر تنخواہ 5000 سے زیادہ ہو تو ٹیکس ادا کرنے کا پیغام، ورنہ else بلاک میں ٹیکس لاگو نہ ہونے کا پیغام پرنٹ کرتا ہے۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program to identify whether a year is a leap year. Rule given: A leap year is divisible by 4, but not by 100 unless it is also divisible by 400.',
    correct: `<p>A year is a leap year if <code>(year % 400 == 0) || (year % 100 != 0 &amp;&amp; year % 4 == 0)</code>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int year;
    cout &lt;&lt; "Enter year: ";
    cin &gt;&gt; year;

    if ((year % 400 == 0) || (year % 100 != 0 &amp;&amp; year % 4 == 0)) {
        cout &lt;&lt; year &lt;&lt; " is a leap year.";
    } else {
        cout &lt;&lt; year &lt;&lt; " is not a leap year.";
    }

    return 0;
}</code></pre>
<p><strong>Logic Note:</strong> Years divisible by 400 (like <code>2000</code>) are leap years, century years not divisible by 400 (like <code>1900</code>) are not leap years, and non-century years divisible by 4 (like <code>2024</code>) are leap years.</p>`,
    explanation: '<p>Applies compound relational and logical operators (<code>%</code>, <code>==</code>, <code>!=</code>, <code>&amp;&amp;</code>, <code>||</code>). Reference: <em>CS201 Spring 2026 Paper Report Q5</em>.</p>',
    urdu_answer: 'لیپ ایئر معلوم کرنے کے لیے شرط لگائی جاتی ہے کہ یا تو سال 400 پر پورا تقسیم ہو (year % 400 == 0)، یا پھر 4 پر تقسیم ہو لیکن 100 پر نہ ہو (year % 100 != 0 && year % 4 == 0)۔',
    marks: 5,
    time: 5
  },
  {
    stem: 'Write a C++ program using a switch statement that prompts the user to enter the radius of a circle, then displays a menu: Press \'A\' or \'a\' to calculate area, Press \'C\' or \'c\' to calculate circumference.',
    correct: `<p>Complete menu-driven C++ program using <code>switch</code> with case-insensitive character options:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    float radius, area, circumference;
    char choice;

    cout &lt;&lt; "Enter radius of circle: ";
    cin &gt;&gt; radius;

    cout &lt;&lt; "Press 'A' or 'a' for Area" &lt;&lt; endl;
    cout &lt;&lt; "Press 'C' or 'c' for Circumference" &lt;&lt; endl;
    cout &lt;&lt; "Enter your choice: ";
    cin &gt;&gt; choice;

    switch (choice) {
        case 'A':
        case 'a':
            area = 3.14159 * radius * radius;
            cout &lt;&lt; "Area = " &lt;&lt; area &lt;&lt; endl;
            break;
        case 'C':
        case 'c':
            circumference = 2 * 3.14159 * radius;
            cout &lt;&lt; "Circumference = " &lt;&lt; circumference &lt;&lt; endl;
            break;
        default:
            cout &lt;&lt; "Invalid selection!" &lt;&lt; endl;
    }

    return 0;
}</code></pre>`,
    explanation: '<p>Demonstrates menu-driven selection using <code>switch</code> and grouped uppercase/lowercase character cases. Reference: <em>CS201 Midterm 04-June-2017 5-Mark Question</em>.</p>',
    urdu_answer: 'یہ پروگرام صارف سے دائرے کا رداس (Radius) اور انتخاب (choice) پوچھتا ہے۔ switch کے اندر A اور a کے لیے رقبہ (πr²) اور C اور c کے لیے محیط (2πr) کا حساب لگا کر پرنٹ کیا جاتا ہے، جبکہ غلط انتخاب پر default میسج آتا ہے۔',
    marks: 5,
    time: 6
  },
  {
    stem: 'Write a C++ program which calculates the aggregate of a student using formula Aggregate = (Matric_marks*2 + Fsc_marks*4) / 24. If aggregate is less than 150 display "You can not be admitted to VU", otherwise display "Congratulation! You admitted in VU".',
    correct: `<p>C++ program evaluating admission eligibility via arithmetic formula and an <code>if-else</code> conditional check:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    float matricMarks, fscMarks, aggregate;

    cout &lt;&lt; "Enter Matric Marks: ";
    cin &gt;&gt; matricMarks;
    cout &lt;&lt; "Enter FSc Marks: ";
    cin &gt;&gt; fscMarks;

    aggregate = ((matricMarks * 2) + (fscMarks * 4)) / 24;

    if (aggregate &lt; 150) {
        cout &lt;&lt; "You can not be admitted to VU";
    } else {
        cout &lt;&lt; "Congratulation! You admitted in VU";
    }

    return 0;
}</code></pre>`,
    explanation: '<p>Reference: <em>CS201 Past Midterm 10-Mark Subjective Question</em>.</p>',
    urdu_answer: 'یہ پروگرام میٹرک اور ایف ایس سی کے نمبر لے کر ((matricMarks * 2) + (fscMarks * 4)) / 24 سے ایگریگیٹ نکالتا ہے۔ اگر ایگریگیٹ 150 سے کم ہو تو داخلہ نہ ملنے کا پیغام، ورنہ داخلے کی مبارکباد پرنٹ کرتا ہے۔',
    marks: 10,
    time: 7
  }
];

for (const q of mcqs) {
  insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer);
}
console.log(`Seeded ${mcqs.length} MCQs for CS201 Lecture 4.`);

for (const q of shortQuestions) {
  insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${shortQuestions.length} Short/Tracing Questions for CS201 Lecture 4.`);

for (const q of longQuestions) {
  insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer, q.marks, q.time);
}
console.log(`Seeded ${longQuestions.length} Long Questions for CS201 Lecture 4.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`CS201 Lecture 4 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
const totalLectures = db.prepare('SELECT COUNT(*) as c FROM lectures').get().c;
const totalSubjects = db.prepare('SELECT COUNT(*) as c FROM subjects').get().c;
console.log(`Local Dev DB stats -> Subjects: ${totalSubjects}, Lectures: ${totalLectures}, Questions: ${grandTotal}`);

db.close();
