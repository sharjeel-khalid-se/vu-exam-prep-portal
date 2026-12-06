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
  // Lecture 1
  {
    lec: 1,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'Which ethical issue should a software engineer take into account?',
    options: {
      a: 'Reusability',
      b: 'Reliability',
      c: 'Intellectual property rights',
      d: 'Efficiency'
    },
    correct: 'c',
    explanation: 'Spring 2026 Midterm Past Paper: Intellectual property rights (copyrights, patents, licensing) is a core software engineering ethical issue.',
    urdu_answer: 'سافٹ ویئر انجینئر کو اخلاقی طور پر انٹلیکچوئل پراپرٹی رائٹس (Intellectual property rights) کا خیال رکھنا چاہیے۔'
  },
  {
    lec: 1,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'The constituted items of software are data, program, and ______.',
    options: {
      a: 'Hardware',
      b: 'Documentation',
      c: 'Network',
      d: 'Compiler'
    },
    correct: 'b',
    explanation: 'Spring 2026 Midterm Past Paper (Handout p. 1): Software consists of programs (instructions), data structures, and documentation.',
    urdu_answer: 'سافٹ ویئر پروگرام، ڈیٹا، اور دستاویزات (Documentation) پر مشتمل ہوتا ہے۔'
  },
  {
    lec: 1,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Explain the five characteristics of well-engineered software.',
    options: null,
    correct: `Five characteristics of well-engineered software:
1. Maintainability: Easy to modify, fix bugs, and adapt to changing needs.
2. Dependability / Reliability: Performs accurately without unexpected failures and keeps data secure.
3. Efficiency: Uses system resources (CPU, memory) economically.
4. Usability: Easy for intended users to learn and operate with a clear interface.
5. Reusability / Acceptability: Meets user requirements and contains components reusable in other systems.`,
    explanation: 'Spring 2026 Midterm Past Paper (8 June 2026).',
    urdu_answer: 'بہترین سافٹ ویئر کی پانچ خوبیاں: 1) مینٹین ایبلٹی (آسان تبدیلی)، 2) قابلِ اعتماد ہونا، 3) کارکردگی (وسائل کا کم استعمال)، 4) استعمال میں آسانی، 5) دوبارہ استعمال کی صلاحیت۔'
  },
  {
    lec: 1,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Write four components of functional software other than code.',
    options: null,
    correct: `Four components of software other than code:
1. Data: Databases, configuration files, and operational records used by the program.
2. Documentation: SRS, design documents, and user manuals explaining how software works.
3. Operating Procedures: Step-by-step instructions for installing, configuring, and running the software.
4. Test Cases & Verification Artifacts: Test scripts and plans used to verify correctness during maintenance.`,
    explanation: 'Spring 2026 Midterm Past Paper (2 June 2026).',
    urdu_answer: 'کوڈ کے علاوہ سافٹ ویئر کے چار اجزاء: 1) ڈیٹا، 2) دستاویزات (Documentation)، 3) آپریٹنگ طریقہ کار، 4) ٹیسٹ کیسز اور تصدیقی مواد۔'
  },

  // Lecture 2
  {
    lec: 2,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Write any three of the software engineering phases/activities mentioned in Lectures 2–3.',
    options: null,
    correct: `Three software engineering phases/activities:
1. Designing: Defining system architecture and detailed component structure.
2. Coding: Writing source code based on the design specification.
3. Testing: Verifying the software against requirements and fixing defects.`,
    explanation: 'Spring 2026 Midterm Past Paper (8 June 2026).',
    urdu_answer: 'سافٹ ویئر انجینئرنگ کے تین اہم مراحل: 1) ڈیزائننگ (ڈھانچہ بنانا)، 2) کوڈنگ (پروگرامنگ)، 3) ٹیسٹنگ (غلطیاں جانچنا)۔'
  },

  // Lecture 3
  {
    lec: 3,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'Jones defines software requirements as a statement of needs by a user that ______.',
    options: {
      a: 'Delays project scheduling',
      b: 'Triggers the development of a program or system',
      c: 'Replaces software design',
      d: 'Eliminates testing'
    },
    correct: 'b',
    explanation: 'Spring 2026 Midterm Past Paper: Per Jones, software requirements express user needs that trigger the development of a program or system.',
    urdu_answer: 'جونز کے مطابق سافٹ ویئر ریکوائرمنٹس صارف کی وہ ضروریات ہیں جو کسی پروگرام یا سسٹم کی تیاری کا آغاز کرتی ہیں۔'
  },

  // Lecture 4
  {
    lec: 4,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'Which of the following is NOT a non-functional requirement?',
    options: {
      a: 'Reliability',
      b: 'Stability',
      c: 'Product features',
      d: 'Maintainability'
    },
    correct: 'c',
    explanation: 'Spring 2026 Midterm Past Paper: Product features describe what the system does (Functional requirements), not quality attributes.',
    urdu_answer: 'پروڈکٹ فیچرز (Product features) فنکشنل ضروریات ہوتی ہیں، نان فنکشنل نہیں۔'
  },
  {
    lec: 4,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Classify the following requirements as Functional or Non-Functional:\n1. The system should be easy to use, even by a middle-standard user.\n2. The system supports partial payment of invoices.\n3. The system should be easily maintainable.',
    options: null,
    correct: `1. Easy to use -> Non-Functional Requirement (Usability)
2. Supports partial payment of invoices -> Functional Requirement (specific business behavior)
3. Easily maintainable -> Non-Functional Requirement (Maintainability)`,
    explanation: 'Spring 2026 Midterm Past Paper (8 December 2025).',
    urdu_answer: '1) استعمال میں آسانی: نان فنکشنل (Usability)؛ 2) جزوی ادائیگی کی سہولت: فنکشنل ضرورت؛ 3) آسان مینٹیننس: نان فنکشنل (Maintainability)۔'
  },

  // Lecture 6
  {
    lec: 6,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'What are the components of a Use Case Model?',
    options: null,
    correct: `Components of a Use Case Model:
1. System Boundary: Defines what is inside the software versus the external environment.
2. Actors: External users, roles, or systems interacting with the system.
3. Use Cases: Specific goals or services the system provides to actors.
4. Relationships: Association, «include» (uses), «extend», and Actor Generalization.
5. Use Case Descriptions: Preconditions, postconditions, normal flow, and alternative/exception flows.`,
    explanation: 'Spring 2026 Midterm Past Paper (8 December 2025).',
    urdu_answer: 'یوز کیس ماڈل کے اجزاء: 1) سسٹم باؤنڈری، 2) ایکٹرز، 3) یوز کیسز، 4) تعلقات (Association, include, extend, Generalization)، 5) تفصیلی وضاحت (فلو اور شرائط)۔'
  },

  // Lecture 7
  {
    lec: 7,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'A flowchart represents ______ activities in a program.',
    options: {
      a: 'Sequential',
      b: 'Parallel',
      c: 'Random',
      d: 'Unordered'
    },
    correct: 'a',
    explanation: 'Spring 2026 Midterm Past Paper: Flowcharts model sequential control flow, unlike DFDs which allow concurrent data flows.',
    urdu_answer: 'فلو چارٹ پروگرام میں ترتیب وار (Sequential) سرگرمیوں کو ظاہر کرتا ہے۔'
  },
  {
    lec: 7,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Given a scenario, explain how to identify the Source and Sink.',
    options: null,
    correct: `Identifying Source and Sink in a scenario:
• Source: Any external entity (user, sensor, or external system) that generates or supplies input data entering the system boundary.
• Sink: Any external entity that receives final output data, reports, or notifications leaving the system boundary.

How to Identify Them:
1. List all external entities outside the system boundary.
2. Mark entities with outgoing arrows into the system as Sources.
3. Mark entities with incoming arrows from the system as Sinks (an entity can be both a Source and a Sink).`,
    explanation: 'Spring 2026 Midterm Past Paper (2 June 2026).',
    urdu_answer: 'سورس وہ بیرونی اینٹیٹی ہے جو سسٹم کو ان پٹ ڈیٹا دیتی ہے، اور سنک وہ بیرونی اینٹیٹی ہے جو سسٹم سے حتمی آؤٹ پٹ وصول کرتی ہے۔ سسٹم باؤنڈری کے باہر موجود اینٹیٹیز میں ان پٹ دینے والوں کو سورس اور آؤٹ پٹ لینے والوں کو سنک قرار دیا جاتا ہے۔'
  },

  // Lecture 10
  {
    lec: 10,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'Which of the following is NOT a feature of prototyping?',
    options: {
      a: 'Clarifies ambiguous requirements',
      b: 'Reduces development risk',
      c: 'Used to reduce customer satisfaction',
      d: 'Provides early user feedback'
    },
    correct: 'c',
    explanation: 'Spring 2026 Midterm Past Paper: Prototyping increases customer satisfaction by validating requirements early, never reducing it.',
    urdu_answer: 'پروٹوٹائپنگ صارف کے اطمینان کو کم نہیں بلکہ زیادہ کرتی ہے، اس لیے "Used to reduce customer satisfaction" اس کی خوبی نہیں ہے۔'
  },

  // Lecture 11
  {
    lec: 11,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'How do you identify High Coupling and Low Coupling from module interaction diagrams?',
    options: null,
    correct: `• Low Coupling: Shown by a figure with few, clean connecting lines between modules (minimal interdependence).
• High Coupling: Shown by a figure with many dense, tangled lines connecting modules across the system (heavy interdependence).`,
    explanation: 'Spring 2026 Midterm Past Paper (8 December 2025, Handout p. 73).',
    urdu_answer: 'ڈایاگرام میں ماڈیولز کے درمیان کم اور سادہ خطوط "لو کپلنگ" (Low Coupling) کو ظاہر کرتے ہیں، جبکہ بہت زیادہ اور الجھے ہوئے خطوط "ہائی کپلنگ" (High Coupling) کو ظاہر کرتے ہیں۔'
  },
  {
    lec: 11,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Explain Low Coupling, High Coupling, Low Cohesion, and High Cohesion in software design.',
    options: null,
    correct: `1. High Cohesion (Desirable): All elements inside a module collaborate tightly on a single, well-defined responsibility.
2. Low Cohesion (Undesirable): A single module groups unrelated tasks together, making it hard to understand and maintain.
3. Low Coupling (Desirable): Modules have minimal, well-defined dependencies on other modules, so changes stay localized.
4. High Coupling (Undesirable): Modules are tightly dependent on internal details of other modules; changing one breaks others.`,
    explanation: 'Spring 2026 Midterm Past Paper (2 June 2026).',
    urdu_answer: 'ہائی کوہیژن (بہتر): ایک ماڈیول میں ایک ہی متعلقہ کام ہونا۔ لو کوہیژن (ناقص): غیر متعلقہ کاموں کا ملغوبہ۔ لو کپلنگ (بہتر): ماڈیولز کا آپس میں کم انحصار۔ ہائی کپلنگ (ناقص): ماڈیولز کا ایک دوسرے پر زیادہ انحصار۔'
  },
  {
    lec: 11,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: 'Explain how Abstraction, Modularity, and Separation of Concerns can be used in a university management system (enrollment, sports, alumni, grades).',
    options: null,
    correct: `Applying design principles to a University Management System:
1. Separation of Concerns: Divide distinct university domains (Enrollment, Sports, Alumni, Grades) into separate functional areas so each is designed and updated independently.
2. Modularity: Implement each domain as a self-contained module (EnrollmentModule, SportsModule, AlumniModule, GradingModule) with clean interfaces.
3. Abstraction: Hide internal database queries and GPA/fee formulas behind simple public methods (e.g., enrollStudent(), calculateGPA()), exposing only essential behavior.`,
    explanation: 'Spring 2026 Midterm Past Paper (2 June 2026).',
    urdu_answer: 'سیپریشن آف کنسرنز داخلہ، کھیل، الومنائی اور گریڈز کے شعبوں کو الگ کرتا ہے۔ ماڈیولیریٹی ہر شعبے کو آزاد ماڈیول میں بناتی ہے، اور ایبسٹریکشن اندرونی پیچیدگی چھپا کر صرف سادہ فنکشنز فراہم کرتی ہے۔'
  },

  // Lecture 12
  {
    lec: 12,
    type: 'mcq',
    marks: 1,
    time_minutes: 2,
    stem: 'Software design is a(n) ______ process.',
    options: {
      a: 'Sequential',
      b: 'Generalization',
      c: 'Iterative',
      d: 'Static'
    },
    correct: 'c',
    explanation: 'Spring 2026 Midterm Past Paper: Software design is an iterative process refined through feedback and trade-off analysis.',
    urdu_answer: 'سافٹ ویئر ڈیزائن ایک تکراری (Iterative) عمل ہے جسے بار بار بہتر بنایا جاتا ہے۔'
  },

  // Lecture 14
  {
    lec: 14,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'Identify the core classes in a university management system.',
    options: null,
    correct: `Core classes in a university management system:
• Student
• Course
• Professor
(Supporting classes: Department, Enrollment, Transcript)`,
    explanation: 'Spring 2026 Midterm Past Paper (2 June 2026).',
    urdu_answer: 'یونیورسٹی مینجمنٹ سسٹم کی بنیادی کلاسز: Student، Course، اور Professor (اس کے علاوہ Department اور Enrollment)۔'
  },
  {
    lec: 14,
    type: 'short',
    marks: 3,
    time_minutes: 4,
    stem: 'How do you identify tangible objects from a given scenario? Give examples.',
    options: null,
    correct: `Tangible objects are physical, real-world items or devices mentioned in the problem statement that have state, behavior, and identity.

Examples:
• Shelf, Register, CashDrawer, Computer, Book, ReceiptPrinter.`,
    explanation: 'Spring 2026 Midterm Past Paper (2 June 2026).',
    urdu_answer: 'ٹینجیبل آبجیکٹس وہ ٹھوس اور جسمانی اشیاء یا آلات ہیں جو منظرنامے میں موجود ہوں، جیسے Shelf، Register، Computer، یا Book۔'
  },

  // Lecture 18
  {
    lec: 18,
    type: 'long',
    marks: 5,
    time_minutes: 6,
    stem: "Using Peter Coad's Methodology, identify the Place object(s) from the following list and justify:\n1. Sale\n2. Store\n3. Computer\n4. Cashier\n5. Shelf",
    options: null,
    correct: `Place Object(s):
• 2. Store
• 5. Shelf

Justification (Peter Coad's Categories):
• Store and Shelf represent physical locations or containers where items are kept and transactions occur (Sites/Locations).
• Sale = Transaction / Event remembered.
• Computer = Device / Tangible thing.
• Cashier = Role played by a person.`,
    explanation: 'Spring 2026 Midterm Past Paper (8 December 2025).',
    urdu_answer: 'پیٹر کوڈ کے طریقہ کار کے مطابق Store اور Shelf "Place" آبجیکٹس ہیں کیونکہ یہ جسمانی مقامات یا جگہیں ہیں۔ (Sale ٹرانزیکشن ہے، Computer ڈیوائس ہے، اور Cashier کردار ہے)۔'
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

console.log(`Spring 2026 CS504 Seed: inserted=${inserted}, skipped=${skipped}, cs504_total=${cs504Count.cnt}, db_total=${totalCount.cnt}`);
