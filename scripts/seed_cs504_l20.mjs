import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const localDbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(localDbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const cs504 = db.prepare("SELECT id FROM subjects WHERE slug = 'cs504'").get();
if (!cs504) { console.error('CS504 not found!'); process.exit(1); }

let lec20 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 20").get(cs504.id);
if (!lec20) {
  const res = db.prepare(`INSERT INTO lectures (subject_id, number, title) VALUES (?, 20, ?)`).run(
    cs504.id, 'Interaction Diagrams: Sequence Diagram Notations, Object Syntax & Views'
  );
  lec20 = { id: res.lastInsertRowid };
  console.log(`Created CS504 Lecture 20 with ID: ${lec20.id}`);
} else {
  console.log(`CS504 Lecture 20 found with ID: ${lec20.id}`);
}

const lId = lec20.id;
const del = db.prepare('DELETE FROM questions WHERE lecture_id = ?').run(lId);
console.log(`Cleared ${del.changes} old questions for Lecture 20.`);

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

// 8 MCQs
const mcqs = [
  {
    stem: 'Interaction Diagrams depict the ______ behavior of the system.',
    options: { a: 'Static', b: 'Dynamic', c: 'Active', d: 'None of the above' },
    correct: 'b',
    explanation: '<p>Interaction Diagrams (Sequence and Collaboration diagrams) are specifically designed to model the <strong>Dynamic</strong> runtime behavior of a system &mdash; how objects collaborate and exchange messages over time to fulfill use cases (CS504 Handouts Page 106). Appeared 6 times.</p>',
    urdu_answer: 'انٹرایکشن ڈایاگرامز سسٹم کے متحرک (Dynamic) رویے کو ظاہر کرتے ہیں یعنی آبجیکٹس رن ٹائم پر کس طرح آپس میں پیغامات کا تبادلہ کرتے ہیں۔'
  },
  {
    stem: 'Which one is NOT the purpose of Interaction Diagrams?',
    options: {
      a: 'Model interactions between objects',
      b: 'Assist in understanding how a system (a use case) actually works',
      c: 'Identify responsibilities/operations and assign them to classes',
      d: 'Identify dependencies among objects'
    },
    correct: 'd',
    explanation: '<p>The four primary purposes of Interaction Diagrams listed in CS504 Handouts Page 106 are: (1) model interactions, (2) understand use case execution, (3) identify responsibilities/operations, and (4) verify class interfaces. <strong>"Identify dependencies among objects"</strong> is not listed as a primary purpose. Appeared 5 times.</p>',
    urdu_answer: 'انٹرایکشن ڈایاگرامز کا مقصد آبجیکٹس کے درمیان تعامل ماڈل کرنا، یوز کیس کا عملی طریقہ سمجھنا، اور کلاسز کو ذمہ داریاں تفویض کرنا ہے۔ "آبجیکٹس کے درمیان انحصار کی شناخت" ان کا بنیادی مقصد نہیں ہے۔'
  },
  {
    stem: 'In Sequence Diagrams, events are organized in a ______ timeline.',
    options: { a: 'Vertical', b: 'Horizontal', c: 'Vertical and Horizontal', d: 'None of above' },
    correct: 'a',
    explanation: '<p>In UML Sequence Diagrams, the <strong>vertical</strong> axis represents the progression of time flowing from top to bottom, while participating objects are arranged horizontally (CS504 Handouts Page 106). Appeared 6 times.</p>',
    urdu_answer: 'سیکوئنس ڈایاگرام میں واقعات کا بہاؤ عمودی (Vertical) ٹائم لائن پر اوپر سے نیچے کی جانب ترتیب دیا جاتا ہے۔'
  },
  {
    stem: 'In a sequence diagram, the objects/participants are organized in a ______ line and the events in a ______ timeline.',
    options: { a: 'Horizontal, straight', b: 'Vertical, straight', c: 'Horizontal, vertical', d: 'Vertical, horizontal' },
    correct: 'c',
    explanation: '<p>Objects and actor roles are arranged <strong>horizontally</strong> along the top, while chronological events progress <strong>vertically</strong> downwards (CS504 Handouts Page 106). Appeared 3 times.</p>',
    urdu_answer: 'سیکوئنس ڈایاگرام میں آبجیکٹس/شرکاء افقی (Horizontal) لائن پر ترتیب دیے جاتے ہیں جبکہ واقعات عمودی (Vertical) ٹائم لائن پر نیچے کی طرف بڑھتے ہیں۔'
  },
  {
    stem: 'In a sequence diagram, objects (and classes) are arranged on the ______ while time is shown on the ______.',
    options: { a: 'Y-axis, X-axis', b: 'X-axis, Y-axis', c: 'Z-axis, X-axis', d: 'Y-axis, Z-axis' },
    correct: 'b',
    explanation: '<p>In the standard UML Sequence Diagram layout, objects are placed along the horizontal <strong>X-axis</strong> (top row), while time progresses along the vertical <strong>Y-axis</strong> (downward) (CS504 Handouts Page 106). Appeared 3 times.</p>',
    urdu_answer: 'سیکوئنس ڈایاگرام میں آبجیکٹس افقی محور (X-axis) پر ترتیب دیے جاتے ہیں جبکہ وقت عمودی محور (Y-axis) پر اوپر سے نیچے بہتا ہے۔'
  },
  {
    stem: 'The syntax used for naming objects in a sequence diagram is ______.',
    options: {
      a: '[:className][instanceName]',
      b: '[instanceName][:className]',
      c: '[className][instanceName]',
      d: '[objectName][attributeName]'
    },
    correct: 'b',
    explanation: '<p>The standard UML naming convention for objects in Sequence Diagrams is <code>[instanceName][:className]</code>, for example <code>myRegister:Register</code> or <code>:Sale</code> (anonymous instance) (CS504 Handouts Page 107). Appeared 2 times.</p>',
    urdu_answer: 'سیکوئنس ڈایاگرام میں آبجیکٹ کا نام لکھنے کا معیاری طریقہ [instanceName][:className] ہے، مثلاً myRegister:Register یا صرف :Sale (بے نام مثال)۔'
  },
  {
    stem: 'The vertical dotted lines extending below the object boxes in a sequence diagram represent ______.',
    options: { a: 'Life line of objects', b: 'Message line', c: 'Entities line', d: 'All of the above' },
    correct: 'a',
    explanation: '<p>The dashed vertical lines descending from each participant box represent the <strong>lifeline</strong> of that object, indicating its existence over the modeled time period (CS504 Handouts Page 107). Appeared 5 times.</p>',
    urdu_answer: 'سیکوئنس ڈایاگرام میں آبجیکٹ خانوں کے نیچے عمودی نقطے دار لکیریں آبجیکٹس کی لائف لائن (Life line) کو ظاہر کرتی ہیں جو اس دورانیے کو دکھاتی ہیں جب تک آبجیکٹ موجود ہوتا ہے۔'
  },
  {
    stem: 'Sequence diagrams provide a ______ view, whereas Collaboration diagrams provide an ______ view of system dynamics.',
    options: {
      a: 'Time-based, Organization-based',
      b: 'Organization-based, Time-based',
      c: 'Structural, Functional',
      d: 'Static, Dynamic'
    },
    correct: 'a',
    explanation: '<p>Sequence Diagrams emphasize a <strong>Time-based</strong> view (vertical timeline), while Collaboration Diagrams emphasize an <strong>Organization-based</strong> view (spatial structural links with numbered messages) (CS504 Handouts Page 106). Appeared 3 times.</p>',
    urdu_answer: 'سیکوئنس ڈایاگرام وقت پر مبنی (Time-based) نظارہ فراہم کرتا ہے جبکہ کولیبوریشن ڈایاگرام تنظیم پر مبنی (Organization-based) نظارہ فراہم کرتا ہے۔'
  }
];

// 3 Short Questions
const shortQuestions = [
  {
    stem: 'Enlist the four primary purposes of Interaction Diagrams.',
    correct: `<p>The four primary purposes of <strong>Interaction Diagrams</strong> (as listed in CS504 Handouts Page 106) are:</p>
<ol>
  <li><strong>Model Interactions Between Objects:</strong> Visualize how objects send messages to one another to accomplish a task.</li>
  <li><strong>Understand System Functionality:</strong> Assist developers in understanding how a use case scenario actually works at the object-messaging level.</li>
  <li><strong>Identify Responsibilities and Operations:</strong> Discover which class should own which operations/methods by examining which object receives and processes each message.</li>
  <li><strong>Verify Class Interfaces:</strong> Validate that the public interfaces (method signatures) of target classes are sufficient and consistent.</li>
</ol>`,
    explanation: '<p>Directly from CS504 Handouts Page 106 listing the four formal objectives of Interaction Diagrams. Appeared 4 times in past papers.</p>',
    urdu_answer: `انٹرایکشن ڈایاگرامز کے چار بنیادی مقاصد:
1. آبجیکٹس کے باہمی تعامل کو ماڈل کرنا: آبجیکٹس کیسے پیغامات بھیجتے اور وصول کرتے ہیں۔
2. سسٹم کے یوز کیس کو عملی طور پر سمجھنا: ہر منظرنامہ حقیقت میں کیسے کام کرتا ہے۔
3. کلاسز کو ذمہ داریاں اور آپریشنز تفویض کرنا: کون سا آبجیکٹ کون سا فنکشن چلائے گا یہ طے کرنا۔
4. کلاس انٹرفیسز کی تصدیق کرنا: کلاسز کے پبلک میتھڈز کی درستی اور مکمل ہونے کی جانچ کرنا۔`
  },
  {
    stem: 'Explain the syntax used for naming objects in Sequence Diagrams with an example.',
    correct: `<p>In UML Sequence Diagrams, each participating object is identified using the standard naming convention:</p>
<p style="text-align: center;"><code>[instanceName] [:ClassName]</code></p>
<ul>
  <li><strong>instanceName</strong> (optional): The specific name assigned to a particular instance of a class (lowercase by convention).</li>
  <li><strong>:ClassName</strong> (optional): The class type, prefixed by a colon, identifying the category/type of the object.</li>
  <li>At least one of the two parts must be present.</li>
</ul>
<h3>Examples:</h3>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Notation</th>
      <th>Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>myRegister:Register</code></td><td>Named instance "myRegister" of class Register.</td></tr>
    <tr><td><code>:Sale</code></td><td>Anonymous (unnamed) instance of class Sale.</td></tr>
    <tr><td><code>cashier1</code></td><td>Named instance without an explicit class type.</td></tr>
  </tbody>
</table>`,
    explanation: '<p>Object naming syntax from CS504 Handouts Page 107, explaining instanceName:ClassName convention with worked examples. Appeared 3 times in past papers.</p>',
    urdu_answer: `سیکوئنس ڈایاگرام میں آبجیکٹ کا نام لکھنے کا طریقہ:
- معیاری فارمولا: [instanceName][:ClassName]
- instanceName: آبجیکٹ کا مخصوص نام (اختیاری)۔
- :ClassName: کولن کے بعد کلاس کا نام (اختیاری)۔
- کم از کم ایک حصہ ضرور لکھنا ہوتا ہے۔
- مثالیں:
  - myRegister:Register (نام + کلاس)
  - :Sale (بے نام مثال صرف کلاس کے ساتھ)
  - cashier1 (صرف نام، کلاس کے بغیر)۔`
  },
  {
    stem: 'Differentiate between Lifeline and Activation Box in a Sequence Diagram.',
    correct: `<p>In a Sequence Diagram, both <strong>Lifeline</strong> and <strong>Activation Box</strong> are rendered vertically beneath participant boxes but represent fundamentally different concepts:</p>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Feature</th>
      <th>Lifeline</th>
      <th>Activation Box</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Definition</strong></td>
      <td>Represents the <strong>existence</strong> of an object over the modeled time period.</td>
      <td>Represents the <strong>active execution</strong> period during which the object is processing a message or method call.</td>
    </tr>
    <tr>
      <td><strong>Visual Representation</strong></td>
      <td>A <strong>vertical dashed line</strong> extending downward from the bottom of the object box.</td>
      <td>A <strong>thin vertical rectangle</strong> (solid bar) superimposed on top of the lifeline.</td>
    </tr>
    <tr>
      <td><strong>Duration Semantics</strong></td>
      <td>Spans the entire time the object exists in the scenario (from creation to destruction or end of diagram).</td>
      <td>Spans only the focused time segment when the object is actively executing an operation.</td>
    </tr>
    <tr>
      <td><strong>Nesting</strong></td>
      <td>Cannot be nested; only one lifeline per object.</td>
      <td>Can be nested or stacked for self-calls and recursive invocations.</td>
    </tr>
  </tbody>
</table>`,
    explanation: '<p>Direct comparison of Lifeline vs Activation Box based on CS504 Handouts Page 107&ndash;108. Appeared 3 times in past papers.</p>',
    urdu_answer: `لائف لائن اور ایکٹیویشن باکس میں فرق:
1. لائف لائن (Lifeline): یہ عمودی نقطے دار لکیر ہوتی ہے جو آبجیکٹ کی موجودگی کے پورے دورانیے کو ظاہر کرتی ہے۔ ہر آبجیکٹ کی صرف ایک لائف لائن ہوتی ہے۔
2. ایکٹیویشن باکس (Activation Box): یہ لائف لائن کے اوپر ایک پتلا ٹھوس مستطیل ہوتا ہے جو صرف اس مخصوص وقت کو ظاہر کرتا ہے جب آبجیکٹ کوئی آپریشن فعال طور پر انجام دے رہا ہوتا ہے۔ یہ سیلف کال یا ریکرشن میں ایک دوسرے کے اوپر بھی آ سکتے ہیں۔`
  }
];

// 2 Long Questions
const longQuestions = [
  {
    stem: 'Discuss the key purpose and notations of Interaction Diagrams (Sequence Diagrams). Explain how objects, lifelines, activation boxes, conditions, and message syntax ([instanceName][:className]) are portrayed.',
    correct: `<p><strong>Interaction Diagrams</strong> are UML behavioral diagrams designed to capture the dynamic message-passing collaborations among objects at runtime. Sequence Diagrams are the most widely used variant.</p>

<h3>1. Key Purpose</h3>
<ul>
  <li>Translate high-level use case narratives into precise object-level message exchanges.</li>
  <li>Identify and assign class responsibilities (operations/methods) based on which object receives each message.</li>
  <li>Validate the completeness and correctness of class public interfaces.</li>
  <li>Serve as blueprints for implementation code and unit test case design.</li>
</ul>

<h3>2. Core Notations</h3>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Notation</th>
      <th>Visual Form</th>
      <th>Semantics</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Object Box</strong></td>
      <td>Rectangle at the top with underlined label <code>instanceName:ClassName</code>.</td>
      <td>Represents a participating object instance or anonymous class role.</td>
    </tr>
    <tr>
      <td><strong>Lifeline</strong></td>
      <td>Vertical dashed line descending from the object box.</td>
      <td>Indicates the object&rsquo;s existence over the modeled time span.</td>
    </tr>
    <tr>
      <td><strong>Activation Box</strong></td>
      <td>Narrow vertical rectangle on the lifeline.</td>
      <td>Denotes the focus of control &mdash; the period during which the object is actively executing.</td>
    </tr>
    <tr>
      <td><strong>Messages</strong></td>
      <td>Horizontal arrows between lifelines labeled with method names and parameters.</td>
      <td>Synchronous (solid arrowhead), Asynchronous (open/half arrowhead), Return (dashed arrow).</td>
    </tr>
    <tr>
      <td><strong>Guard Conditions</strong></td>
      <td>Boolean predicates in square brackets <code>[condition]</code> before message labels.</td>
      <td>The message is only sent if the guard evaluates to true.</td>
    </tr>
  </tbody>
</table>

<h3>3. Object Naming Syntax</h3>
<p>The UML standard specifies: <code>[instanceName][:ClassName]</code>. Examples:</p>
<ul>
  <li><code>myRegister:Register</code> &mdash; named instance of Register.</li>
  <li><code>:Sale</code> &mdash; anonymous instance of Sale.</li>
  <li><code>cashier1</code> &mdash; named instance without explicit class type.</li>
</ul>`,
    explanation: '<p>Comprehensive 5-mark question covering purposes, graphical notations, and naming syntax of Sequence Diagrams (CS504 Handouts Page 106&ndash;108). Appeared 4 times in past papers.</p>',
    urdu_answer: `سیکوئنس ڈایاگرام کے مقاصد اور نوٹیشنز:
1. مقاصد: یوز کیسز کو آبجیکٹ لیول پیغامات میں ترجمہ کرنا، کلاسز کو ذمہ داریاں تفویض کرنا، انٹرفیسز کی تصدیق کرنا، اور کوڈ لکھنے کے لیے نقشہ بنانا۔
2. بنیادی نوٹیشنز:
- آبجیکٹ باکس: سب سے اوپر مستطیل خانہ جس میں instanceName:ClassName لکھا ہوتا ہے۔
- لائف لائن: آبجیکٹ خانے سے نیچے عمودی نقطے دار لکیر جو موجودگی ظاہر کرتی ہے۔
- ایکٹیویشن باکس: لائف لائن پر پتلا مستطیل جو متحرک عمل ظاہر کرتا ہے۔
- میسجز: افقی تیر جن پر میتھڈ کے نام لکھے ہوتے ہیں (ٹھوس تیر = سنکرونس، آدھا تیر = اسنکرونس)۔
- گارڈ کنڈیشن: بریکٹ [ ] میں بولین شرط جو میسج بھیجنے سے پہلے جانچی جاتی ہے۔
3. نام لکھنے کا طریقہ: [instanceName][:ClassName] مثلاً myRegister:Register یا :Sale۔`
  },
  {
    stem: 'Compare Time-Based View (Sequence Diagrams) versus Organization-Based View (Collaboration Diagrams) in modeling system interaction dynamics. What are the advantages and limitations of each?',
    correct: `<p>UML provides two complementary interaction diagram perspectives that are semantically isomorphic (logically equivalent) but differ dramatically in visual emphasis:</p>

<h3>1. Comprehensive Comparison</h3>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th>Dimension</th>
      <th>Time-Based View (Sequence Diagram)</th>
      <th>Organization-Based View (Collaboration Diagram)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Primary Emphasis</strong></td>
      <td>Chronological ordering and temporal progression of messages.</td>
      <td>Structural topology and spatial organization of collaborating objects.</td>
    </tr>
    <tr>
      <td><strong>Time Representation</strong></td>
      <td>Implicit via vertical axis (top-to-bottom flow).</td>
      <td>Explicit via decimal sequence numbers on messages (1, 1.1, 2, etc.).</td>
    </tr>
    <tr>
      <td><strong>Object Layout</strong></td>
      <td>Fixed horizontal row along the top margin.</td>
      <td>Free-form 2D placement revealing network clusters and couplings.</td>
    </tr>
    <tr>
      <td><strong>Lifelines & Activations</strong></td>
      <td>Explicit vertical lifelines with activation bars.</td>
      <td>No lifelines or activation bars; objects shown as boxes with links.</td>
    </tr>
  </tbody>
</table>

<h3>2. Advantages and Limitations</h3>
<table border="1" cellpadding="6" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f1f5f9;">
      <th></th>
      <th>Sequence Diagram</th>
      <th>Collaboration Diagram</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Advantages</strong></td>
      <td>
        <ul>
          <li>Intuitive temporal flow &mdash; easy to trace execution order.</li>
          <li>Excellent for modeling concurrency (parallel fragments).</li>
          <li>Well-suited for complex conditional branching (alt/opt/loop frames).</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Reveals architectural coupling and object neighborhoods.</li>
          <li>Compact representation for scenarios with many participants.</li>
          <li>Useful for high-level design reviews and refactoring decisions.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><strong>Limitations</strong></td>
      <td>
        <ul>
          <li>No visibility into structural coupling or physical deployment topology.</li>
          <li>Becomes horizontally unwieldy with many participants.</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Difficult to trace precise chronological ordering from numbered labels alone.</li>
          <li>Cannot easily represent concurrency or combined fragments.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

<h3>3. Conclusion</h3>
<p>Both views are <strong>semantically equivalent</strong> (isomorphic): any scenario modeled in one can be mechanically converted to the other. The choice depends on the analytical goal: use Sequence Diagrams for detailed implementation tracing and use Collaboration Diagrams for architectural coupling analysis.</p>`,
    explanation: '<p>Comprehensive 5-mark comparison of Time-Based vs Organization-Based views with advantages and limitations (CS504 Handouts Page 106&ndash;112). Appeared 4 times in past papers.</p>',
    urdu_answer: `وقت پر مبنی نظارہ (سیکوئنس ڈایاگرام) بمقابلہ تنظیم پر مبنی نظارہ (کولیبوریشن ڈایاگرام):
1. بنیادی فرق:
- سیکوئنس ڈایاگرام وقت کی ترتیب اور زمانی بہاؤ پر زور دیتا ہے (عمودی محور)۔
- کولیبوریشن ڈایاگرام آبجیکٹس کی ساختی تنظیم اور باہمی لنکس پر زور دیتا ہے (آزاد 2D ترتیب)۔

2. فوائد:
- سیکوئنس: واقعات کی ترتیب سمجھنا آسان، متوازی اور شرطی بہاؤ دکھانے میں بہترین۔
- کولیبوریشن: آبجیکٹس کی کپلنگ اور فن تعمیراتی ساخت کو سمجھنے میں مددگار، زیادہ شرکاء کو مختصر جگہ میں دکھا سکتا ہے۔

3. حدود:
- سیکوئنس: زیادہ شرکاء ہونے پر افقی طور پر بہت پھیل جاتا ہے۔
- کولیبوریشن: صرف نمبروں سے وقت کی ترتیب سمجھنا مشکل ہوتا ہے اور متوازی بہاؤ واضح نہیں ہوتا۔

4. نتیجہ: دونوں ڈایاگرامز منطقی طور پر مساوی ہیں اور ایک کو دوسرے میں تبدیل کیا جا سکتا ہے۔`
  }
];

for (const q of mcqs) { insMcq.run(lId, q.stem, JSON.stringify(q.options), q.correct, q.explanation, q.urdu_answer); }
console.log(`Seeded ${mcqs.length} MCQs for Lecture 20.`);

for (const q of shortQuestions) { insShort.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer); }
console.log(`Seeded ${shortQuestions.length} Short Questions for Lecture 20.`);

for (const q of longQuestions) { insLong.run(lId, q.stem, q.correct, q.explanation, q.urdu_answer); }
console.log(`Seeded ${longQuestions.length} Long Questions for Lecture 20.`);

const totalForLec = db.prepare('SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?').get(lId).c;
console.log(`Lecture 20 questions total: ${totalForLec}`);

const grandTotal = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
console.log(`Overall database questions total: ${grandTotal}`);

db.close();
