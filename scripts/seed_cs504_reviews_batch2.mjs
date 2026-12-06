import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(dbPath);

const lectureRows = db.prepare(`
  SELECT l.id, l.number
  FROM lectures l
  JOIN subjects s ON l.subject_id = s.id
  WHERE s.slug = 'cs504'
`).all();

const lectureIdByNum = new Map(lectureRows.map((r) => [r.number, r.id]));

const items = [
  {
    lec: 1,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'What are the major conflicting requirements/constraints that need to be balanced during software development?',
    options: null,
    correct: `Major conflicting constraints balanced during software development:
• Cost vs. Quality
• Time-to-Market (Schedule) vs. Functionality
• Efficiency vs. Maintainability`,
    explanation: 'CS504 Past Paper Student Review (Law of Balancing Act).',
    urdu_answer: 'سافٹ ویئر ڈیولپمنٹ میں توازن رکھے جانے والے اہم متضاد تقاضے: لاگت بمقابلہ معیار، وقت بمقابلہ فعالیت، اور کارکردگی بمقابلہ مینٹین ایبلٹی۔'
  },
  {
    lec: 2,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'You are required to update existing exam software by developing and merging new exam software. Recall the software development loop and write down the four stages you will follow.',
    options: null,
    correct: `Four stages of the Software Development Loop for updating and merging the exam software:
1. Problem Definition: Identify new exam requirements, compatibility rules, and integration constraints with the existing system.
2. Technical Development: Design, code, and unit-test the new exam software modules.
3. Solution Integration: Merge the new modules with the existing exam software, perform integration testing, and deploy.
4. Status Quo / Maintenance: Monitor live operation, fix post-merge defects, and support future enhancements.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'موجودہ امتحانی سافٹ ویئر کو اپڈیٹ اور ضم کرنے کے چار مراحل: 1) مسئلے و ضروریات کی تعریف، 2) نئے ماڈیولز کی تکنیکی تیاری، 3) پرانے سسٹم کے ساتھ انٹیگریشن اور تنصیب، 4) دیکھ بھال (Maintenance)۔'
  },
  {
    lec: 3,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Creeping requirements identify and add new requirements at advanced stages of software development. Write three major issues they introduce.',
    options: null,
    correct: `Three major issues caused by creeping requirements:
1. Schedule Delays: Late changes push back planned milestones and deadlines.
2. Cost Overruns: Reworking design, code, and test cases increases budget significantly.
3. Quality Degradation: Rushed patches introduce defects and weaken system architecture.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'آخری مراحل میں نئی ضروریات شامل کرنے (Creeping Requirements) کے تین بڑے نقصانات: وقت میں تاخیر، لاگت میں اضافہ، اور سافٹ ویئر کے معیار و ڈھانچے کی خرابی۔'
  },
  {
    lec: 4,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Write three techniques used to avoid ambiguity, uncertainty, and vagueness from user requirements.',
    options: null,
    correct: `Three techniques to avoid ambiguity and vagueness in requirements:
1. Prototyping: Builds visual mockups to clarify unclear user expectations early.
2. Use Case Modeling / Scenarios: Defines concrete step-by-step actor-system interactions.
3. Data Dictionary & Context/DFD Modeling: Standardizes terminology, boundaries, and data formats.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'ضروریات سے ابہام دور کرنے کی تین تکنیکس: 1) پروٹوٹائپنگ، 2) یوز کیس ماڈلنگ، 3) ڈیٹا ڈکشنری اور DFD/کانٹیکسٹ ماڈلنگ۔'
  },
  {
    lec: 4,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'After documenting requirements, an independent verification is needed by the analyst to verify completeness and consistency of the captured requirements. Name the technique the analyst will use.',
    options: null,
    correct: `The analyst uses Requirements Review / Inspection (supported by Requirement Traceability and Source & Sink Analysis) to independently verify completeness and consistency.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'ضروریات کی تکمیل اور ہم آہنگی کی آزادانہ جانچ کے لیے تجزیہ کار ریکوائرمنٹس ریویو/انسپیکشن (اور ٹریسیبلٹی و سورس اینڈ سنک اینالیسس) استعمال کرتا ہے۔'
  },
  {
    lec: 6,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Which relationship in Use Case Diagrams provides reusability? Explain briefly.',
    options: null,
    correct: `The «include» («uses») relationship provides reusability in Use Case Diagrams by extracting common behavior (e.g., Verify Login) into a shared use case invoked by multiple base use cases.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'یوز کیس ڈایاگرام میں «include» («uses») کا تعلق ری یوزایبلٹی (دوبارہ استعمال) فراہم کرتا ہے کیونکہ مشترکہ عمل کو الگ یوز کیس بنا کر کئی جگہ استعمال کیا جا سکتا ہے۔'
  },
  {
    lec: 6,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'In a student registration management system, Registrar can enroll or remove students from a course, Instructors can manage their assigned courses, and Students can perform course activities for enrolled courses. Identify all actors for a Use Case Diagram.',
    options: null,
    correct: `Actors in the Student Registration Management System:
1. Registrar
2. Instructor
3. Student`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'اسٹوڈنٹ رجسٹریشن سسٹم کے ایکٹرز: 1) رجسٹرار (Registrar)، 2) انسٹرکٹر (Instructor)، 3) اسٹوڈنٹ (Student)۔'
  },
  {
    lec: 8,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Which design/diagramming technique is used to manage complex Data Flow Diagrams?',
    options: null,
    correct: `DFD Leveling (Hierarchical Decomposition) is used to manage complex diagrams by breaking a large DFD into progressively detailed levels (Level-0, Level-1, Level-2).`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'پیچیدہ DFD کو سنبھالنے کے لیے DFD لیولنگ (درجہ بدرجہ تقسیم: لیول 0، 1، 2) کی تکنیک استعمال کی جاتی ہے۔'
  },
  {
    lec: 10,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Write two uses of prototyping during requirement engineering.',
    options: null,
    correct: `Two uses of prototyping:
1. Clarifies ambiguous or incomplete requirements through early user feedback.
2. Validates UI usability and technical feasibility before full-scale development.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'پروٹوٹائپنگ کے دو فوائد: 1) مبہم ضروریات کی بروقت وضاحت، 2) مکمل تیاری سے پہلے یوزر انٹرفیس اور فنی امکان کی جانچ۔'
  },
  {
    lec: 11,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Consider the electrical subsystem of a house. Identify and justify the level of coupling and cohesion of this electrical subsystem.',
    options: null,
    correct: `• High Cohesion: All electrical elements (wiring, switches, circuit breakers) work together toward one focused purpose—safe power distribution.
• Low Coupling: It operates independently of plumbing or structural subsystems, interacting only through clean, minimal interfaces.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'گھر کا الیکٹریکل سسٹم ہائی کوہیژن (کیونکہ تمام پرزے صرف بجلی کی محفوظ ترسیل کا کام کرتے ہیں) اور لو کپلنگ (کیونکہ یہ پلمبنگ وغیرہ سے آزاد رہتا ہے) کی مثال ہے۔'
  },
  {
    lec: 11,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Enlist the quality parameters used to measure and analyze software design.',
    options: null,
    correct: `Quality parameters for analyzing software design:
• Efficiency
• Compactness
• Reusability
• Maintainability
(Along with High Cohesion and Low Coupling)`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'سافٹ ویئر ڈیزائن کو پرکھنے کے معیارات: کارکردگی (Efficiency)، اختصار (Compactness)، دوبارہ استعمال (Reusability)، اور آسان دیکھ بھال (Maintainability)۔'
  },
  {
    lec: 11,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'If an Order class handles order items, payment processing, email notifications, and database saving, is it cohesive? If not, how will you make it cohesive?',
    options: null,
    correct: `No, this Order class has Low Cohesion because it mixes unrelated responsibilities (business data, payments, notifications, and database persistence).

How to Make It Cohesive:
1. Apply Separation of Concerns and Single Responsibility Principle.
2. Keep only order-specific data and logic (items, quantities, total calculation) inside Order.
3. Extract unrelated duties into dedicated classes:
   • PaymentService (payment processing)
   • NotificationService (email alerts)
   • OrderRepository (database persistence)`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'نہیں، یہ Order کلاس غیر متعلقہ ذمہ داریاں جمع ہونے کی وجہ سے لو کوہیژن کا شکار ہے۔ اسے بہتر بنانے کے لیے آرڈر کے ڈیٹا کے علاوہ ادائیگی (PaymentService)، ای میل (NotificationService) اور ڈیٹا بیس (OrderRepository) کو الگ کلاسز میں تقسیم کیا جائے گا۔'
  },
  {
    lec: 12,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: "Write four main uses of the Development View in Kruchten's 4+1 Architectural View Model.",
    options: null,
    correct: `Four main uses of the Development View:
1. Organizes source code into modules, packages, and subsystems.
2. Manages shared libraries, build dependencies, and code reuse.
3. Supports task allocation and coordination across programming teams.
4. Simplifies impact analysis and software maintainability.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'ڈیولپمنٹ ویو کے چار اہم مقاصد: 1) کوڈ کو ماڈیولز اور سب سسٹمز میں منظم کرنا، 2) لائبریریوں اور ری یوز کا انتظام، 3) ٹیموں میں کام کی تقسیم، 4) تبدیلیوں کے اثر کا تجزیہ اور آسان مینٹیننس۔'
  },
  {
    lec: 14,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Consider "Ali" as an object and describe its characteristics.',
    options: null,
    correct: `Characteristics of "Ali" as an object:
1. State: Attribute values describing Ali (e.g., name, age, roll number, address).
2. Behavior: Actions Ali can perform (e.g., study, walk, registerCourse).
3. Identity: Unique existence distinguishing Ali from all other objects.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'بطور آبجیکٹ "علی" کی تین خصوصیات: 1) اسٹیٹ (نام، عمر، رول نمبر)، 2) بیہیویئر (پڑھنا، چلنا، کورس رجسٹر کرنا)، 3) آئڈینٹیٹی (منفرد شناخت)۔'
  },
  {
    lec: 14,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Which four aspects are mandatory for the existence of an object as a concrete instance of a class?',
    options: null,
    correct: `Four mandatory aspects of a concrete object instance:
1. Identity: Unique distinguishability from every other object even with identical data.
2. State: Specific attribute values held by the instance at a given time.
3. Behavior: Set of operations/methods the object can execute.
4. Class/Type Membership: Defined blueprint from which the object is instantiated with allocated memory.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'کلاس کے ایک حقیقی آبجیکٹ کی چار لازمی خصوصیات: 1) منفرد شناخت (Identity)، 2) حالت/ڈیٹا (State)، 3) افعال (Behavior)، اور 4) کلاس/قسم سے تعلق (جس کے مطابق میموری مختص ہو)۔'
  },
  {
    lec: 14,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: "Explain the meaning of Proper Noun, Common (Improper) Noun, Being Verb, and Having Verb in Russell Abbot's Textual Analysis.",
    options: null,
    correct: `Meaning in Russell Abbot's Textual Analysis:
1. Proper Noun -> Specific Object / Instance (e.g., "Ali" -> Student object).
2. Common (Improper) Noun -> Class / Type (e.g., "Student", "Book").
3. Being Verb ("is a") -> Inheritance / Gen-Spec relationship (e.g., "Student is a Person").
4. Having Verb ("has a") -> Aggregation / Composition (Whole-Part) relationship (e.g., "Library has Books").`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'رسل ایبٹ کی ٹیکسچوئل اینالیسس میں: اسمِ معرفہ (Proper Noun) -> مخصوص آبجیکٹ، اسمِ نکرہ (Common Noun) -> کلاس، Being Verb (ہونا) -> وراثت، اور Having Verb (رکھنا) -> ایگریگیشن/کمپوزیشن کو ظاہر کرتا ہے۔'
  },
  {
    lec: 15,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Define Encapsulation, Inheritance, Multiple Inheritance, and Association in Object-Oriented Modeling.',
    options: null,
    correct: `1. Encapsulation: Bundling data and methods together in a class while hiding internal implementation details behind a public interface.
2. Inheritance: A mechanism where a subclass acquires attributes and methods from a single parent class ("is-a").
3. Multiple Inheritance: A subclass inheriting attributes and behaviors from more than one parent class.
4. Association: A general communication or collaboration relationship between independent classes.`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'اینکیپسولیشن: ڈیٹا اور فنکشنز کو یکجا کر کے اندرونی تفصیل چھپانا؛ وراثت: ایک پیرنٹ کلاس سے خصوصیات لینا؛ ملٹی پل وراثت: ایک سے زیادہ پیرنٹ کلاسز سے خصوصیات لینا؛ ایسوسی ایشن: آزاد کلاسز کا باہمی رابطہ۔'
  },
  {
    lec: 16,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Enlist the two types of UML Interaction Diagrams.',
    options: null,
    correct: `The two types of UML Interaction Diagrams:
1. Sequence Diagram (Time-based view)
2. Collaboration Diagram (Organization-based view)`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'UML انٹرایکشن ڈایاگرامز کی دو اقسام: 1) سیکوئنس ڈایاگرام (وقتی ترتیب)، 2) کولیبوریشن ڈایاگرام (تنظیمی روابط)۔'
  },
  {
    lec: 18,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'As per Peter Coad’s methodology, which of the following may NOT be an expected example of "Transaction": Return, Folder, Session, Cash Drawer, Payment?',
    options: null,
    correct: `Not Examples of "Transaction":
• Folder (container / physical artifact)
• Cash Drawer (device / hardware component of Register)

Valid Transaction Examples (Things/Events Remembered):
• Return, Session, Payment`,
    explanation: 'CS504 Past Paper Student Review.',
    urdu_answer: 'پیٹر کوڈ کے مطابق Folder اور Cash Drawer ٹرانزیکشن کی مثالیں نہیں ہیں (یہ کنٹینر اور ڈیوائس ہیں)، جبکہ Return، Session اور Payment ٹرانزیکشنز ہیں۔'
  }
];

const existsStmt = db.prepare(`
  SELECT id FROM questions WHERE lecture_id = ? AND LOWER(TRIM(stem)) = LOWER(TRIM(?))
`);

const insertStmt = db.prepare(`
  INSERT INTO questions (
    lecture_id, type, stem, options, correct, explanation, urdu_answer, image_url, marks, time_minutes, question_category
  ) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, 'past_paper')
`);

let inserted = 0;
let skipped = 0;

const runInsert = db.transaction(() => {
  for (const item of items) {
    const lectureId = lectureIdByNum.get(item.lec);
    if (!lectureId) {
      throw new Error(`CS504 Lecture ${item.lec} not found`);
    }
    const existing = existsStmt.get(lectureId, item.stem);
    if (existing) {
      skipped++;
      continue;
    }
    insertStmt.run(
      lectureId,
      item.type,
      item.stem,
      item.options ? JSON.stringify(item.options) : null,
      item.correct,
      item.explanation,
      item.urdu_answer,
      item.marks,
      item.time_minutes
    );
    inserted++;
  }
});

runInsert();

const totalCount = db.prepare('SELECT COUNT(*) as cnt FROM questions').get();
const cs504Count = db.prepare(`
  SELECT COUNT(*) as cnt
  FROM questions q
  JOIN lectures l ON q.lecture_id = l.id
  JOIN subjects s ON l.subject_id = s.id
  WHERE s.slug = 'cs504'
`).get();

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();

console.log(`CS504 Reviews Batch 2 Seed: inserted=${inserted}, skipped=${skipped}, cs504_total=${cs504Count.cnt}, db_total=${totalCount.cnt}`);
