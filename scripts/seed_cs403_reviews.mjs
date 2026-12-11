import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const localDbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(localDbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Ensure tables exist locally even if getDb() hasn't run since schema update
db.exec(`
  CREATE TABLE IF NOT EXISTS student_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject_id INTEGER NOT NULL REFERENCES subjects(id),
    review_number INTEGER NOT NULL,
    term_group TEXT NOT NULL,
    exam_term TEXT NOT NULL,
    course_variant TEXT DEFAULT 'CS403',
    review_date TEXT,
    reviewer_name TEXT,
    pdf_pages TEXT,
    difficulty TEXT,
    summary_json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS student_review_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject_id INTEGER NOT NULL REFERENCES subjects(id),
    exam_term TEXT NOT NULL,
    term_group TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('mcq','short','long')),
    stem TEXT NOT NULL,
    options TEXT,
    correct TEXT NOT NULL,
    explanation TEXT,
    urdu_answer TEXT,
    source_refs TEXT,
    marks INTEGER DEFAULT 1,
    time_minutes INTEGER DEFAULT 1
  );
`);

const cs403 = db.prepare("SELECT id FROM subjects WHERE slug = 'cs403'").get();
if (!cs403) {
  console.error('CS403 subject not found in database!');
  process.exit(1);
}

const subjectId = cs403.id;

// Clear prior CS403 student reviews & review questions for idempotency
const delRev = db.prepare('DELETE FROM student_reviews WHERE subject_id = ?').run(subjectId);
const delQs = db.prepare('DELETE FROM student_review_questions WHERE subject_id = ?').run(subjectId);
console.log(`Cleared ${delRev.changes} prior reviews and ${delQs.changes} prior review questions for CS403.`);

const insRev = db.prepare(`
  INSERT INTO student_reviews (subject_id, review_number, term_group, exam_term, course_variant, review_date, reviewer_name, pdf_pages, difficulty, summary_json)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const insQ = db.prepare(`
  INSERT INTO student_review_questions (subject_id, exam_term, term_group, type, stem, options, correct, explanation, urdu_answer, source_refs, marks, time_minutes)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const reviews = [
  // A. June 2026 - Midterm reviews (1-18)
  {
    n: 1, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '1 June 2026 - 10:41 AM', reviewer: 'Anonymous', pages: 'PDF p. 1', difficulty: 'Conceptual',
    mcqs: ['Concept-based; questions asked whether given statements were valid or invalid.'],
    shorts: ['Overlapping and disjoint constraints.'],
    longs: ['Find the union of relations.', 'Table/data-level question: Identify the data level for Entity, Attribute, Student data, Student data type, and Data item.'],
    prep: [], notes: []
  },
  {
    n: 2, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '1 June 2026 - 11:00 AM', reviewer: 'Anonymous', pages: 'PDF p. 2', difficulty: 'Easy',
    mcqs: ['Normal subject-based MCQs focusing on Keys, Constraints, DFD, and ERD.'],
    shorts: [],
    longs: ['Implement one relational algebra notation in a table; draw a cross-multiplication diagram.'],
    prep: ['Watch a short lecture or one MCQ-preparation video; reviewer described the paper as easy.'], notes: []
  },
  {
    n: 3, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '1 June 2026 - ~12:37 PM', reviewer: 'Anonymous', pages: 'PDF p. 3', difficulty: 'Easy',
    mcqs: ['Constraints, cardinality (one-to-many or many-to-many), domain definition, and database definition.'],
    shorts: ['Procedural vs. non-procedural languages; two types of mapping; identify four DBMS advantages (data sharing, controlling redundancy, better integrity).'],
    longs: ['Cartesian product using two sets/relations (employees/managers/directors and salaries/relationships).'],
    prep: ['Mobiz Knowledge Corner MCQ videos recommended (2–3 questions came from them).'], notes: []
  },
  {
    n: 4, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '2 June 2026 - 12:38 PM', reviewer: 'Anonymous', pages: 'PDF pp. 3-4', difficulty: 'Very Easy',
    mcqs: ['Mostly keys-related; maximum cardinality specifically mentioned.'],
    shorts: ['Make a relationship between voter and ballot paper.'],
    longs: ['Match database properties in one column with their definitions/names in another column.'],
    prep: [], notes: []
  },
  {
    n: 5, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Date/time not visible', reviewer: 'Mieralla', pages: 'PDF p. 5', difficulty: 'Moderate',
    mcqs: ['From past files.'],
    shorts: ['Single-valued and multi-valued attributes; use selection and projection formula and arrange a table accordingly.'],
    longs: ['Identify/name DFD symbols; match optional/mandatory symbols on one side with their names on the other.'],
    prep: [], notes: []
  },
  {
    n: 6, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '1 June 2026 - 5:45 PM', reviewer: 'Areeha', pages: 'PDF p. 48', difficulty: 'Easy & Conceptual',
    mcqs: ['Included true/false style conceptual questions.'],
    shorts: ['One short conceptual question.'],
    longs: ['Explain the Cartesian product.'],
    prep: [], notes: []
  },
  {
    n: 7, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '1 June 2026 - 2:00 PM', reviewer: 'Ali', pages: 'PDF p. 49', difficulty: 'Balanced',
    mcqs: ['From handouts: keys, DFD, ERD, relations, symbols, three-level architecture, database development.'],
    shorts: ['Identify incorrect symbols in a DFD; given a scenario, identify the design tool to use.'],
    longs: ['Draw a many-to-many relationship diagram; match mapping symbols to their correct statements.'],
    prep: [], notes: []
  },
  {
    n: 8, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '2 June 2026 - 9:15 AM', reviewer: 'Shanzay', pages: 'PDF p. 44', difficulty: 'Easy',
    mcqs: ['DFD, ERD, keys, and three-level architecture.'],
    shorts: ['Define information and data; identify a multi-valued attribute.'],
    longs: ['Identify points of the three-level architecture; build a DFD from a given scenario.'],
    prep: ['Highlighted handout material and KST Learning short lectures recommended.'], notes: []
  },
  {
    n: 9, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '2 June 2026 - 10:30 AM', reviewer: 'Fariha', pages: 'PDF p. 45', difficulty: 'Mostly Easy / Conceptual',
    mcqs: ['Column matching, ERD interpretation, and diagram statement validity (correct/incorrect).'],
    shorts: [],
    longs: ['Diagram-based tasks in exam software (warned about diagram pasting issues).'],
    prep: ['Do not rely only on theory; practice drawing diagrams on a computer.'], notes: []
  },
  {
    n: 10, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '3 June 2026 - 8:00 AM', reviewer: 'Komal', pages: 'PDF p. 46', difficulty: 'Moderate',
    mcqs: ['DFD, ERD, relationships, types of keys, and types of mapping.'],
    shorts: ['Steps of the Database Development Process; Semi Join.'],
    longs: ['Given a scenario, draw a DFD; draw a context-level diagram.'],
    prep: ['Mobiz Knowledge Corner recommended for MCQ preparation.'], notes: []
  },
  {
    n: 11, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '3 June 2026 - 11:45 AM', reviewer: 'Aymish', pages: 'PDF p. 43', difficulty: 'Moderate',
    mcqs: ['From handouts.'],
    shorts: ['Two-schema type of the three-level architecture; identify which principle is used in an equi-join.'],
    longs: ['Cardinality relationships for university buses/drivers/students (1:1, 1:many); alphabetical notation for student borrowing library books one at a time.'],
    prep: ['Read highlighted handouts carefully.'], notes: []
  },
  {
    n: 12, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '4 June 2026 - 2:01 PM', reviewer: 'Amna Humayun', pages: 'PDF p. 42', difficulty: 'Conceptual',
    mcqs: ['Relationships and DFD.'],
    shorts: ['Two roles used explicitly in relationships; unary, ternary, and binary operators from diagrams; true/false statements; compare theta join with simple/normal join and write theta-join notation.'],
    longs: ['Match DBA, naive user, sophisticated user, and application programmer with their correct roles.'],
    prep: [], notes: []
  },
  {
    n: 13, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '4 June 2026', reviewer: 'Noor', pages: 'PDF p. 40', difficulty: 'Easy',
    mcqs: ['Data Dictionary/Catalog (user-right storage), three-schema architecture levels, external/view level, data reliability, DBMS advantages, NULL, referential integrity.'],
    shorts: ['Identify a multi-valued attribute.'],
    longs: [],
    prep: [], notes: []
  },
  {
    n: 14, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '4 June 2026 - 10:30 AM', reviewer: 'Haroon', pages: 'PDF p. 35', difficulty: 'Easy',
    mcqs: [],
    shorts: ['Identify entities from a scenario; identify a superclass and subclass and list subclass attributes.'],
    longs: ['Define an application program and its functions; two-table question with an unusual formula.'],
    prep: [], notes: []
  },
  {
    n: 15, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '5 June 2026 - 5:45 AM', reviewer: 'Beetu', pages: 'PDF p. 41', difficulty: 'Moderate',
    mcqs: [],
    shorts: ['Name the three components of the relational data model; identify the relationship between Student and Subject via an Enrollment record.'],
    longs: ['Design a Cross Reference Matrix for a Loan Application System (3 reports, 7 attributes); draw a Context-Level DFD for an online laundry service.'],
    prep: [], notes: []
  },
  {
    n: 16, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '9 June 2026 - 4:30', reviewer: 'Nida Batoll', pages: 'PDF pp. 38-39', difficulty: 'Easy',
    mcqs: ['DFD and ERD questions mixed from whole syllabus; some paradox-style MCQs.'],
    shorts: ['Employee ERD/constraints (extra hours -> overlap, salary vs hourly -> disjointness/inheritance).', 'School admin table (roll number, reg number, email) -> identify unique keys.'],
    longs: ['Basic student DFD/attributes (ID, roll number, age [derived], DOB, address [composite], hobbies [multi-valued]).', 'Relational algebra union of two relations (1-5 and 1,2,6,7) and verify X U Y = Y U X.'],
    prep: ['Paper easier than theoretical book.'], notes: ['Screenshot date appeared as 2006-06-09 (likely typo).']
  },
  {
    n: 17, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '10 June 2026 - 10:30 AM', reviewer: 'Shazain', pages: 'PDF p. 33', difficulty: 'Very Easy',
    mcqs: [],
    shorts: ['Show entities alphabetically from ER diagram and identify relationship; relationship when a student studies many subjects (1-to-many).'],
    longs: ['Identify five entities from a scenario (university, course, student, etc.); define Cartesian product with an example.'],
    prep: [], notes: []
  },
  {
    n: 18, term_group: 'june-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '10 June 2026 - 8:00 AM', reviewer: 'Maham', pages: 'PDF pp. 36-37', difficulty: 'Moderate',
    mcqs: ['Several MCQs came from LMS practice (~200 LMS MCQs).'],
    shorts: ['Judge statements valid/invalid using ER diagram; redraw ER relationship in dot notation.'],
    longs: ['Distinguish weak entity type from strong entity type and list weak-entity attributes; match 5 keys with their names/types.'],
    prep: ['First 12 lecture summaries, Zeenat Hassan ER video, Gate Smashers keys videos, ~200 LMS MCQs.'], notes: []
  },

  // B. Fall 2026 - Midterm reviews (19-26)
  {
    n: 19, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Fall 2026', reviewer: 'Anonymous', pages: 'PDF p. 23', difficulty: 'Easy',
    mcqs: ['Types and advantages of databases.'],
    shorts: ['Identify items and explain two pictures/diagrams.'],
    longs: [],
    prep: [], notes: []
  },
  {
    n: 20, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '10-11-2026 - 8:00 AM', reviewer: 'Me green kanw', pages: 'PDF p. 27', difficulty: 'Moderate',
    mcqs: ['M:N overlap, logical concepts, Cartesian product, DFD, user-view level, choosing max/min cardinality.'],
    shorts: [],
    longs: ['Solve Cartesian product using two relations; draw ER diagram & identify entities; identify 2 relation/domain types; name 2 older models before relational model; detect min/max cardinality from diagram.'],
    prep: [], notes: ['Date reproduced as shown (10-11-2026).']
  },
  {
    n: 21, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Fall 2026', reviewer: 'Almost Every Lecture Review', pages: 'PDF pp. 24-25, 30', difficulty: 'Comprehensive',
    mcqs: ['Three-level architecture, early DB lectures, relation/attribute/entity, keys, cardinality, joins (including natural join), supertype/subtype, Database Development Process (pre-study, analysis, design).'],
    shorts: [], longs: [],
    prep: ['Covers nearly every midterm lecture evenly.'], notes: ['Merged repeated copies from PDF pp. 24-25 & 30.']
  },
  {
    n: 22, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '10 December 2026 - 9:30 AM', reviewer: 'Yusha', pages: 'PDF pp. 25, 28-29', difficulty: 'Conceptual',
    mcqs: ['From handouts/files including material associated with Junaid Sir.'],
    shorts: [
      'Employee ERD (hourly, permanent, contract) + extra project responsibility -> choose complete/partial disjoint/overlap.',
      'Name and draw DFD symbols (temporary & permanent).',
      'Relational algebra projection/selection expression on Degree_ID & Degree_title table.'
    ],
    longs: [
      'Rearrange DFD scenario into Level-1 DFD, Level-0 DFD, Context-Level DFD.',
      'List 5 entities from a government-hospital scenario with five special wards.',
      'Valid/invalid diagram statements (referential dependency, BOOK COPY weak attribute, BOOK regular entity, book title/ID foreign key).'
    ],
    prep: [], notes: []
  },
  {
    n: 23, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '7 December 2026 - 11:00 AM', reviewer: 'Sidra', pages: 'PDF p. 31', difficulty: 'Easy',
    mcqs: ['Mostly from VU Toolkit file.'],
    shorts: ['Name two older models used before the relational system/model.'],
    longs: ['DFD and ER diagram.'],
    prep: ['VU Toolkit file recommended.'], notes: []
  },
  {
    n: 24, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '7 December 2026 - 9:30 AM', reviewer: 'Wahab', pages: 'PDF p. 32', difficulty: 'Easy',
    mcqs: ['Easy; no difficult questions.'],
    shorts: ['Three types of record relation model; select primary key and alternate key from two attributes; name two models before relational model.'],
    longs: ['Cartesian product; two column-matching questions; classify attributes (simple, composite, derived, multi-valued); model matching.'],
    prep: [], notes: []
  },
  {
    n: 25, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '7 December 2026 - 9:30 AM', reviewer: 'Areej Fatima', pages: 'PDF p. 34', difficulty: 'Balanced',
    mcqs: [],
    shorts: ['Five basic operations in relational algebra; judge 2 statements correct/incorrect; identify attributes & keys.'],
    longs: ['Evaluate ERD for min/max cardinality; general rule for mapping, FK constraint, min 0 and min 1; list database users (application programs, naive/sophisticated end users, DBA).'],
    prep: [], notes: []
  },
  {
    n: 26, term_group: 'fall-2026-midterm', exam_term: 'midterm', variant: 'CS403',
    date: '8 December 2026 - 3:30 PM', reviewer: 'IkaSatti', pages: 'PDF p. 30', difficulty: 'Mostly Easy',
    mcqs: ['Some MCQ wording changed; relational algebra selection/projection, ERD, FDM/data model, keys, FK, super key.'],
    shorts: ['A question and a diagram mentioned.'],
    longs: [],
    prep: [], notes: []
  },

  // C. July-August 2026 - Final-term reviews (27-53)
  {
    n: 27, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '27 July 2026 - 8:00 AM', reviewer: 'Merged Final Review', pages: 'PDF pp. 6-12', difficulty: 'Comprehensive',
    mcqs: ['Predominantly from official handouts covering almost all lectures.'],
    shorts: ['Evaluate statements about replication environments and RAID Level 1 data retention; write standard SQL SELECT and CREATE VIEW queries.'],
    longs: ['SQL using string functions (UPPERCASE, LOWERCASE, LENGTH); name ACID properties; identify DBMS transaction termination commands; convert table from 1NF to 2NF.'],
    prep: ['Focus on normalization, transaction management/ACID, RAID levels, and practical SQL.'], notes: ['Merged repeated copies from PDF pp. 6-12.']
  },
  {
    n: 28, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '27 July 2026', reviewer: 'Final Review #28', pages: 'PDF pp. 7-13', difficulty: 'Moderate',
    mcqs: ['Two true/false questions based on core database concepts.'],
    shorts: ['Identify the partitioning type based on rows and columns.'],
    longs: ['List and explain the various types of SQL views.'],
    prep: ['Review database partitioning and SQL-view classifications.'], notes: []
  },
  {
    n: 29, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '27 July 2026', reviewer: 'CS403P Reviewer', pages: 'PDF p. 19', difficulty: 'Moderate',
    mcqs: ['Mainly from recent past papers and YouTube preparation videos.'],
    shorts: ['Mainly derived from current and recent past papers.'],
    longs: ['Identify Customer and Book entities in a scenario and construct an ER diagram.'],
    prep: ['Practice identifying entities and drawing ERDs.'], notes: []
  },
  {
    n: 30, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '28 July 2026', reviewer: 'Final Term 2026', pages: 'PDF p. 15', difficulty: 'Very Easy',
    mcqs: ['Very easy, sourced from files (Moaaz, Junaid, Information Hub YouTube).'],
    shorts: ['SQL CREATE commands; deadlock prevention; true/false question.'],
    longs: ['Two index-related questions involving a table.'],
    prep: ['Main focus: SQL, indexes, views, normalization, and deadlock.'], notes: []
  },
  {
    n: 31, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '28 July 2026', reviewer: 'Topic Warning', pages: 'PDF p. 16', difficulty: 'Advisory',
    mcqs: ['Some MCQs/short questions from topic dependencies or Normal Form.'],
    shorts: ['Examiner emphasizing Transactions, SQL, and SQL Views.'],
    longs: [],
    prep: ['Prioritize Transactions, SQL, SQL Views, and Normal Forms.'], notes: ['Topic warning rather than full paper review.']
  },
  {
    n: 32, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403 (Mislabeled)',
    date: 'Near 28-29 July 2026', reviewer: 'Unverified Screenshot', pages: 'PDF pp. 14, 17, 21', difficulty: 'Caution',
    mcqs: ['Deadlock, semaphore, paging, scheduling algorithms, virtual memory, process synchronization, memory management, disk scheduling.'],
    shorts: ['Deadlock conditions, semaphore, paging.'],
    longs: ['Process scheduling, memory management, deadlock prevention/avoidance.'],
    prep: [],
    notes: ['CAUTION: Labelled CS403 in screenshot, but topics belong to Operating Systems (CS604), NOT DBMS. Kept separately for transparency and excluded from DBMS practice questions.']
  },
  {
    n: 33, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '29 July 2026', reviewer: 'CS403P Reviewer', pages: 'PDF p. 20', difficulty: 'Easy',
    mcqs: ['Most MCQs reportedly came directly from a VU Gate YouTube video.'],
    shorts: ['SQL syntax, Views, Joins, Normalization, SQL Server installation process.'],
    longs: [],
    prep: ['VU Gate YouTube video recommended.'], notes: []
  },
  {
    n: 34, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '8 August 2026 - 8:00 AM', reviewer: 'Noor', pages: 'PDF p. 50', difficulty: 'Moderate',
    mcqs: ['SQL Server developer (Microsoft), DFD definition, CREATE TABLE syntax, set question, HAVING with GROUP BY, SELECT filtering, DML command.'],
    shorts: ['CREATE VIEW command; identify primary and foreign keys from a diagram.'],
    longs: ['Draw Context-Level/Level-0 DFD for an Online Clothing Store.'],
    prep: [], notes: []
  },
  {
    n: 35, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '4 August 2026 - 2:30 PM', reviewer: 'Anonymous', pages: 'PDF p. 51', difficulty: 'Easy',
    mcqs: ['Easy and mostly from VU Toolkit.'],
    shorts: ['Three types of horizontal partitioning; three types of views.'],
    longs: ['Differences between clustered and non-clustered indexes; example of clustered index only.'],
    prep: ['VU Toolkit recommended.'], notes: []
  },
  {
    n: 36, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '4 August 2026 - 10:00 AM', reviewer: 'Niazi', pages: 'PDF p. 52', difficulty: 'Easy',
    mcqs: [], shorts: [], longs: [],
    prep: ['Paper cleared well using VU Gate videos and KST Learning Lab material.'], notes: []
  },
  {
    n: 37, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '4 August 2026 - 8:00 AM', reviewer: 'Noor', pages: 'PDF pp. 53-54', difficulty: 'Comprehensive',
    mcqs: ['Effective-interface features, concurrent consistency, COMMIT update, DBMS ops, ACID, high-speed memory, serial execution, Two-Phase Locking, DML, normalization purpose, worst hash function, CREATE VIEW ST_LIST.'],
    shorts: ['Write SQL to create Accounts table (Account_ID INT PRIMARY KEY, Account_Type VARCHAR NOT NULL).'],
    longs: ['Name 2 actions a transaction performs on DB objects; name locking protocol used for concurrency control.'],
    prep: [], notes: []
  },
  {
    n: 38, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '3 August 2026 - 10:00 AM', reviewer: 'User', pages: 'PDF pp. 55-56', difficulty: 'Easy / Conceptual',
    mcqs: ['Easy/conceptual; VU Zone, Iqra Azhar, Information Hub, VU Toolkit.'],
    shorts: ['Concurrent transaction problems; whether it improves data integration (Yes/No); RAID Level 1 no-data-loss statement; key index properties.'],
    longs: ['SQL: students with marks > class average; fix erroneous query (age > 20.5); LONGINT for CGPA memory & operations.'],
    prep: ['VU Toolkit + VU Zone / Iqra Azhar / Information Hub.'], notes: []
  },
  {
    n: 39, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '3 August 2026 - 12:00 PM', reviewer: 'Muhammad Asif', pages: 'PDF p. 57', difficulty: 'Practical SQL & Design',
    mcqs: ['CREATE INDEX, CREATE UNIQUE INDEX, CREATE VIEW, DROP VIEW.'],
    shorts: [],
    longs: ['Convert Teacher table to 2NF; CREATE TABLE FacultyProject + INSERT data; draw DFD symbols (Process, External Entity, Data Store, Data Flow, Collector); create single & composite indexes on Teacher/Class.'],
    prep: [], notes: []
  },
  {
    n: 40, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '3 August 2026 - 8:00 AM', reviewer: 'Unidentified', pages: 'PDF p. 58', difficulty: 'Moderate',
    mcqs: ['Lock manager; disadvantage of normalization.'],
    shorts: ['What maintains a lock and what are the types of locks?'],
    longs: ['Convert scenario/table to 3NF & explain removals; write scenario in 2NF; employee name UPPERCASE/LOWERCASE/LENGTH; row pointer components.'],
    prep: [], notes: []
  },
  {
    n: 41, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '3 August 2026 - 8:00 AM', reviewer: 'Noor', pages: 'PDF p. 59', difficulty: 'Straightforward',
    mcqs: ['Straightforward MCQs.'],
    shorts: ['DELETE row where username=Ali; convert table to 1NF; create simple index; create Product-List view showing all columns.'],
    longs: ['Sequential index with 3 statements; identify horizontal vs vertical partitioning from table; create Customer-List view showing CST-ID ASC for Gujranwala.'],
    prep: [], notes: []
  },
  {
    n: 42, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '2 August 2026 - 2:30 PM', reviewer: 'Bayan', pages: 'PDF p. 60', difficulty: 'Conceptual & Somewhat Tough',
    mcqs: ['SQL syntax/correct statements, theory, and transactions.'],
    shorts: ['Transaction difficulties; SQL-96 query type; add a column to a table using SQL (ALTER TABLE).'],
    longs: ['Two CREATE VIEW questions; query teacher names & cities for Lahore and Peshawar.'],
    prep: [], notes: []
  },
  {
    n: 43, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '2 August 2026 - 4:30 PM', reviewer: 'Bayan', pages: 'PDF p. 61', difficulty: 'Balanced',
    mcqs: ['SQL syntax for VIEW, INSERT, INDEX, SELECT.'],
    shorts: ['One SQL-query question; prove X ∩ Y = Y ∩ X.'],
    longs: ['Draw Context-Level DFD for online shopping (Customer, Cashier, Manager); convert table to 3NF.'],
    prep: [], notes: []
  },
  {
    n: 44, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '2 August 2026 - 8:00 AM', reviewer: 'Glow worm', pages: 'PDF p. 65', difficulty: 'Technical',
    mcqs: ['RAM/WORM/SRAM/DRAM, HAVING clause, deadlock resolution, locking, inconsistent analysis, recovery procedure, SQL commands.'],
    shorts: ['Physical Storage Media, characteristics of storage media, identify an inference rule from a case.'],
    longs: ['Inference rules and matching descriptions with RAM, WORM, SRAM, and DRAM.'],
    prep: [], notes: []
  },
  {
    n: 45, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '2 August 2026 - 8:00 AM', reviewer: 'Tooba Bashir', pages: 'PDF p. 66', difficulty: 'Straightforward',
    mcqs: ['Straightforward MCQs.'],
    shorts: ['Add city field to Person table; 3 classifications of indexes; concurrent transaction problems; justify a statement.'],
    longs: ['Create unique index; CREATE DATABASE TESTDB; CREATE TABLE (ID PK, Name, Address); another SQL question.'],
    prep: [], notes: []
  },
  {
    n: 46, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '2 August 2026 - 10:00 AM', reviewer: 'Ashfa Rai', pages: 'PDF p. 64', difficulty: 'Balanced',
    mcqs: ['From handouts and conceptual material.'],
    shorts: ['3 query/table-column matching questions and difference definitions.'],
    longs: [],
    prep: [], notes: []
  },
  {
    n: 47, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '1 August 2026 - 4:30 PM', reviewer: 'S...mafia', pages: 'PDF p. 63', difficulty: 'Moderate',
    mcqs: ['DROP INDEX, INNER JOIN, index efficiency, inconsistent analysis, clustering/statistics, application-program purpose, denormalization, WRITE log entry.'],
    shorts: ['List partitioning scenario (Punjab x3, Sindh x2 -> 2 groups); hashing characteristics.'],
    longs: ['ACID properties & ROLLBACK/COMMIT; SQL query with constraints; display employee names starting with A.'],
    prep: [], notes: []
  },
  {
    n: 48, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '31 July 2026 - 4:30 PM', reviewer: 'Beetu', pages: 'PDF p. 67', difficulty: 'Moderate',
    mcqs: ['Mostly from a VU Gate video.'],
    shorts: ['Write SQL to create an index; write SQL to create a table.'],
    longs: ['Convert table into 2NF; supertype/subtype diagram for Person, Student, Teacher, Doctor.'],
    prep: ['VU Gate video recommended.'], notes: []
  },
  {
    n: 49, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '31 July 2026 - 4:30 PM', reviewer: 'Beetu (Part 2)', pages: 'PDF p. 68', difficulty: 'Moderate',
    mcqs: [],
    shorts: ['3 index classifications; 2 SQL queries; ORDER(orderID, customerId, customerName) 3NF decomposition.'],
    longs: ['Handouts p. 310 question; create an index; identify database-design technique in a scenario.'],
    prep: [], notes: ['Continuation report from same date/sharer with distinct question details.']
  },
  {
    n: 50, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403',
    date: '31 July 2026 - 10:00 AM', reviewer: 'Ayesha', pages: 'PDF p. 69', difficulty: 'Easy',
    mcqs: ['23 MCQs reportedly matched a 9-minute VU Gate CS403P YouTube video (5 exact, 16 similar).'],
    shorts: [], longs: [],
    prep: ['9-minute VU Gate CS403P video on YouTube.'], notes: []
  },
  {
    n: 51, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '31 July 2026 - 12:00 PM', reviewer: 'xyz', pages: 'PDF p. 70', difficulty: 'Very Easy',
    mcqs: ['Mostly from VU Gateway preparation video.'],
    shorts: [], longs: ['Long questions also matched VU Gateway video.'],
    prep: ['VU Gateway video & KST Learning Labs recommended.'], notes: []
  },
  {
    n: 52, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '31 July 2026 - 8:00 AM', reviewer: 'Tarteel', pages: 'PDF p. 71', difficulty: 'Easy',
    mcqs: ['MCQs from 9-minute VU Gateways video matched closely.'],
    shorts: [], longs: [],
    prep: ['KST Learning labs & 9-minute VU Gateways video.'], notes: []
  },
  {
    n: 53, term_group: 'july-aug-2026-finalterm', exam_term: 'finalterm', variant: 'CS403P',
    date: '31 July 2026 - 8:00 AM', reviewer: 'Fatima', pages: 'PDF pp. 72-73', difficulty: 'Easy',
    mcqs: ['Easy and mostly from labs.'],
    shorts: [],
    longs: ['Create view instructor-view on Instructor table; draw supertype/subtype diagram for Shape (Circle, Triangle, Square); convert table to 2NF; trace SQL query output table.'],
    prep: ['Practice lab exercises and SQL outputs.'], notes: []
  },

  // D. Spring 2024 / Additional Mid-Term Reviews (54-68)
  {
    n: 54, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'Topic & Question Summary', pages: 'MS-Team Batch', difficulty: 'Conceptual',
    mcqs: ['Disjoint & Overlap rules, RDM rules, Keys, Entity & Instances, Context DFD, Theta Join, Cartesian Product, Relational Algebra, 3-Level Architecture.'],
    shorts: ['Determine keys from Student entity & instances; name missing steps of DB Development Process; construct Natural Join of Customer & Product tables.'],
    longs: ['Identify error in ER diagram solution statement; Student entity keys with ID/CNIC/RegId/Location; complete DB Users task table (Application Programmer, End/Naive/Sophisticated Users, DBA).'],
    prep: [], notes: []
  },
  {
    n: 55, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #1', pages: 'MS-Team Batch', difficulty: 'Balanced',
    mcqs: ['Main concept objective MCQs from nearly all topics.'],
    shorts: ['1-line difference between Equi & Natural join; identify strong/weak entity & attribute from diagram; 2 types of domain; ERD cardinality (1 or M); Min Cardinality 0 vs 1 with FK; Traditional data True/False.'],
    longs: [],
    prep: ['Study Minimum Cardinality with Foreign Key (FK) concepts thoroughly.'], notes: []
  },
  {
    n: 56, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #2', pages: 'MS-Team Batch', difficulty: 'Conceptual',
    mcqs: ['From past papers and conceptual material.'],
    shorts: ['Minimum cardinality; file storage True/False; match ERD 1:M cardinality columns; 2 points on Relationship.'],
    longs: ['Draw Context-Level diagram; Cartesian product long question.'],
    prep: [], notes: []
  },
  {
    n: 57, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #3', pages: 'MS-Team Batch', difficulty: 'Comprehensive',
    mcqs: ['Almost every lecture covered.'],
    shorts: ['Match key definitions with key names; types of DBMS environment; draw Level-0 DFD from scenario.'],
    longs: ['5 operations on relational DB; Cartesian product (AxB, BxA, can AxB=BxA?); match 4 DB user definitions (Application programmer, naive, sophisticated, DBA).'],
    prep: [], notes: []
  },
  {
    n: 58, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #4', pages: 'MS-Team Batch', difficulty: 'Balanced',
    mcqs: ['DBMS advantages, preliminary study, data dictionary types, ERD, entity instances, participants, Lec 10 notations, NULL constraints, disjointness, RDM, tuple, procedural/non-procedural, Lec 18.'],
    shorts: ['DFD entity cardinality, mapping Alternate/Candidate/Super keys, 2 earlier domains/models.'],
    longs: ['Draw ERD; Cartesian product and 2 relations.'],
    prep: ['Understand all definitions, relationships, and ERD diagrams clearly.'], notes: []
  },
  {
    n: 59, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #5', pages: 'MS-Team Batch', difficulty: 'Theory-Focused',
    mcqs: ['Mostly handout theory-based MCQs.'],
    shorts: ['Equi join; Derived vs Stored attribute; Types of multi-users.'],
    longs: ['Optional/mandatory signs; Difference between database and typical file system.'],
    prep: [], notes: []
  },
  {
    n: 60, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #6', pages: 'MS-Team Batch', difficulty: 'Easy',
    mcqs: [],
    shorts: ['Primary key vs Alternate key (2 points); design tool used after problem analysis.'],
    longs: ['Convince higher management to switch from file server to DBMS (5 points).'],
    prep: [], notes: ['Original post also included 3 CS501/Computer Architecture items (Falcon A, immediate register, n bits); excluded from DBMS questions.']
  },
  {
    n: 61, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #7', pages: 'MS-Team Batch', difficulty: 'Moderate',
    mcqs: ['3-4 from VU Topper file, rest from handouts.'],
    shorts: ['Find Set Difference; True/False statements.'],
    longs: ['Build resultant table; draw ERD diagram; Traditional file processing True/False.'],
    prep: [], notes: []
  },
  {
    n: 62, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #8', pages: 'MS-Team Batch', difficulty: 'Very Easy',
    mcqs: ['Very easy definitions: join, overlap rule, semi join.'],
    shorts: ['Label attribute, strong & weak entity (3m); table cardinality & degree; match cardinality symbols like optional one / mandatory many (3m).'],
    longs: ['Union of 2 tables (5m); identify 2 architecture levels from definitions (5m); non-semantic data models: Network, Hierarchical, Relational (5m).'],
    prep: [], notes: []
  },
  {
    n: 63, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #9', pages: 'MS-Team Batch', difficulty: 'Easy',
    mcqs: ['From handouts.'],
    shorts: ['Candidate key (3m); Levels of data; Relational data model name (3m).'],
    longs: ['ERD question (5m); DFD question (5m).'],
    prep: [], notes: []
  },
  {
    n: 64, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #10', pages: 'MS-Team Batch', difficulty: 'Balanced',
    mcqs: ['From handouts, VU Topper file, and current quizzes.'],
    shorts: ['3 multi-user DBMS environments (p. 48: Teleprocessing, File Server, Client-Server); Referential vs Entity integrity (p. 134); match Entity Name/Set/Instances (Mr Ahmed, Employee, All VU departments).'],
    longs: ['Cartesian Product (p. 129); match DFD symbols (Process, Collector, Separator, Ring Sum, AND); Student ERD (DOB, Name, Age [derived], ID, Address [composite], multivalued).'],
    prep: [], notes: []
  },
  {
    n: 65, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024 - 7:30', reviewer: 'MS-Team Review #11', pages: 'MS-Team Batch', difficulty: 'Conceptual',
    mcqs: ['Entities, relations, joins, DB application, DFD, relational algebra equations.'],
    shorts: [], longs: [],
    prep: [], notes: ['Unrelated MGT502 snippet in original message ignored.']
  },
  {
    n: 66, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #12', pages: 'MS-Team Batch', difficulty: 'Easy',
    mcqs: ['Easy, from past papers.'],
    shorts: ['Library Management System DFD; Semi Join of 2 tables; identify Bank Branch weak entity, strong entity & attributes from ER diagram.'],
    longs: ['Cartesian product & 2 relations; ER diagram; 5 True/False on traditional file system.'],
    prep: [], notes: []
  },
  {
    n: 67, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'MS-Team Review #13', pages: 'MS-Team Batch', difficulty: 'Conceptual',
    mcqs: ['Join operation, primary/foreign key, entities (not from files).'],
    shorts: ['Theta join output on Product & Customer tables.'],
    longs: ['DFD & ER diagram; Video-sharing website DFD (chefs, viewers, admin); Supertype/Subtype diagram.'],
    prep: [], notes: []
  },
  {
    n: 68, term_group: 'spring-2024-midterm', exam_term: 'midterm', variant: 'CS403',
    date: 'Spring 2024', reviewer: 'Overall Midterm Guide', pages: 'MS-Team Batch', difficulty: 'Comprehensive',
    mcqs: ['Components of DBMS, DBMS/Data Model/Advantages, 3-level architecture, Data independence, Entities/attributes/cardinalities, 7-step DB dev process, DFD, Keys, Dependencies, Lec 17 (Relational Algebra), Lec 18 (Joins).'],
    shorts: [], longs: [],
    prep: ['Data models, ERD, relationships, DFD, and Lectures 17–18 carry heavy weightage.'], notes: []
  },
];

for (const r of reviews) {
  insRev.run(
    subjectId,
    r.n,
    r.term_group,
    r.exam_term,
    r.variant,
    r.date,
    r.reviewer,
    r.pages,
    r.difficulty,
    JSON.stringify({
      mcqs: r.mcqs,
      shorts: r.shorts,
      longs: r.longs,
      prepTips: r.prep,
      notes: r.notes,
    })
  );
}
console.log(`Inserted ${reviews.length} CS403/CS403P student review entries.`);

// ───────────────────────────────────────────────────────────────────────────────
// Generated Practice Questions from Current Paper Student Reviews (NOT Past Papers)
// ───────────────────────────────────────────────────────────────────────────────
const questions = [
  // ═══ MIDTERM MCQs (18) ═══════════════════════════════════════════════════
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #13; Fall 2026 #21',
    stem: 'In a Database Management System (DBMS), where is information about user access rights and permissions stored?',
    options: { a: 'External Schema Buffer', b: 'Data Dictionary / System Catalog', c: 'Application Program Cache', d: 'Transaction Log File' },
    correct: 'b',
    explanation: 'Student Review #13 (Noor, PDF p. 40): User-right information, metadata, schemas, and constraints are maintained inside the Data Dictionary / System Catalog.',
    urdu_answer: 'یوزر کے حقوق (User rights) اور میٹا ڈیٹا ڈیٹا ڈکشنری / سسٹم کیٹلاگ (Data Dictionary / Catalog) میں محفوظ ہوتے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #7, #8, #13; Fall 2026 #20, #21',
    stem: 'Which level of the Three-Schema (Three-Level) Architecture is directly accessed and used by end users?',
    options: { a: 'Internal / Physical Level', b: 'Conceptual / Logical Level', c: 'External / View Level', d: 'Storage Mapping Level' },
    correct: 'c',
    explanation: 'Reported in #13 (PDF p. 40) and #20 (PDF p. 27): The External (User View) Level provides customized views directly to end users while hiding physical and global details.',
    urdu_answer: 'تھری لیول آرکیٹیکچر کا External / View لیول براہِ راست اینڈ یوزرز استعمال کرتے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #16, #22',
    stem: 'In an Employee supertype/subtype hierarchy (Hourly, Permanent, Contract), if an employee CANNOT belong to more than one subtype (e.g., cannot receive both monthly salary and hourly wages together), which constraint applies?',
    options: { a: 'Overlapping constraint', b: 'Disjoint constraint', c: 'Partial specialization', d: 'Multi-valued constraint' },
    correct: 'b',
    explanation: 'Reported in #16 (PDF pp. 38-39) and #22 (PDF pp. 28-29): A disjoint constraint specifies that an entity instance of a supertype may belong to at most one subtype.',
    urdu_answer: 'اگر کوئی ملازم بیک وقت دو سب ٹائپس (جیسے ماہانہ تنخواہ اور گھنٹے وار اجرت) کا حصہ نہ بن سکے تو اسے Disjoint constraint کہتے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #16, #22',
    stem: 'If an employee works regular duties AND may also take on extra-hours project responsibility simultaneously in a supertype/subtype model, which rule applies?',
    options: { a: 'Disjointness', b: 'Overlapping constraint', c: 'Referential integrity', d: 'Domain restriction' },
    correct: 'b',
    explanation: 'Reported in #16 (PDF pp. 38-39) and #22: Overlapping allows a single supertype instance to belong to more than one subtype concurrently.',
    urdu_answer: 'جب ایک سپر ٹائپ کا رکن بیک وقت ایک سے زیادہ سب ٹائپس میں شامل ہو سکے تو اسے Overlapping constraint کہتے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #5, #8, #13, #16; Fall 2026 #24',
    stem: 'In an ERD for a Student entity with attributes (ID, Roll_No, Age, DOB, Address [Street, House_No], Hobbies), how is "Hobbies" classified?',
    options: { a: 'Derived attribute', b: 'Composite attribute', c: 'Multi-valued attribute', d: 'Simple key attribute' },
    correct: 'c',
    explanation: 'Reported in #5, #8, #13, #16 (PDF pp. 38-39): A student can have multiple hobbies, making Hobbies a multi-valued attribute (shown as a double oval). Address is composite, and Age (computed from DOB) is derived.',
    urdu_answer: 'Hobbies ایک Multi-valued attribute ہے کیونکہ ایک طالب علم کے ایک سے زیادہ مشاغل ہو سکتے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #16; Fall 2026 #24',
    stem: 'In the Student entity (ID, Roll_No, Age, DOB, Address), which attribute is classified as a DERIVED attribute?',
    options: { a: 'Roll_No', b: 'Age (calculated from DOB)', c: 'Address (Street, House_No)', d: 'Student_ID' },
    correct: 'b',
    explanation: 'Reported in #16 & #24: Age is calculated dynamically from Date of Birth (DOB), so it is a derived attribute (dashed oval in ERD).',
    urdu_answer: 'Age ایک Derived attribute ہے کیونکہ اسے Date of Birth (DOB) سے حساب لگا کر نکالا جا سکتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #4, #11; Fall 2026 #20, #25',
    stem: 'In an ER diagram, what does a minimum cardinality of 0 (zero) on a relationship end indicate?',
    options: { a: 'Mandatory participation', b: 'Optional participation', c: 'Weak entity dependency', d: 'Many-to-many degree' },
    correct: 'b',
    explanation: 'Reported in #25 (Areej Fatima, PDF p. 34) and #5: Minimum cardinality 0 means participation is optional (0 or more instances), whereas minimum cardinality 1 means mandatory participation.',
    urdu_answer: 'Minimum cardinality 0 کا مطلب Optional participation ہے، جبکہ 1 کا مطلب Mandatory participation ہوتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #16; Fall 2026 #24, #26',
    stem: 'In a School Admin table containing unique fields (Roll_Number, Registration_Number, Email), if Roll_Number is chosen as the Primary Key, what are Registration_Number and Email called?',
    options: { a: 'Foreign Keys', b: 'Alternate Keys', c: 'Weak Keys', d: 'Derived Keys' },
    correct: 'b',
    explanation: 'Reported in #16 (PDF pp. 38-39) and #24 (Wahab, PDF p. 32): Candidate keys that are unique but NOT selected as the Primary Key become Alternate Keys.',
    urdu_answer: 'جو Candidate keys پرائمری کی (Primary Key) کے طور پر منتخب نہ ہوں، انہیں Alternate Keys کہا جاتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #3, #4; Fall 2026 #21',
    stem: 'In the relational model, what is a "Domain"?',
    options: { a: 'A physical disk block storing rows', b: 'The set of all permissible/valid values for an attribute', c: 'A link between two foreign keys', d: 'A diagram showing data flow' },
    correct: 'b',
    explanation: 'Reported in #3 (PDF p. 3) and #20 (PDF p. 27): A domain defines the allowable pool of atomic values that an attribute can take.',
    urdu_answer: 'Domain سے مراد کسی ایٹریبیوٹ کے لیے ممکنہ اور جائز قدروں (permissible values) کا سیٹ ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #3, #13',
    stem: 'Which of the following is NOT an advantage of using a DBMS over traditional file-processing systems?',
    options: { a: 'Data sharing across applications', b: 'Controlling data redundancy', c: 'Better data integrity and reliability', d: 'Eliminating the need for database design' },
    correct: 'd',
    explanation: 'Reported in #3 & #13: DBMS provides data sharing, reduced redundancy, and improved integrity/consistency, but still requires systematic database design.',
    urdu_answer: 'DBMS سے ڈیٹا شیئرنگ، ڈپلیکیشن میں کمی اور بہتر انٹیگریٹی ملتی ہے، لیکن ڈیٹابیس ڈیزائن کی ضرورت ختم نہیں ہوتی۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Fall 2026 #20, #23, #24',
    stem: 'Which two older data models were used before the Relational Data Model became dominant?',
    options: { a: 'Object-Oriented and NoSQL', b: 'Hierarchical and Network Models', c: 'ER and DFD Models', d: 'Relational Algebra and SQL' },
    correct: 'b',
    explanation: 'Reported across #20, #23, and #24 (PDF pp. 27, 31, 32): The Hierarchical and Network (CODASYL) models preceded the Relational Model.',
    urdu_answer: 'ریلیشنل ماڈل سے پہلے Hierarchical اور Network ماڈلز استعمال ہوتے تھے۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #12',
    stem: 'In an ER relationship, an entity participating in a relationship with ITSELF (such as Employee supervises Employee) is an example of a:',
    options: { a: 'Binary operator/relationship', b: 'Ternary relationship', c: 'Unary (Recursive) relationship', d: 'Weak relationship' },
    correct: 'c',
    explanation: 'Reported in #12 (Amna Humayun, PDF p. 42): Unary (degree 1) involves one entity type, Binary (degree 2) involves two, and Ternary (degree 3) involves three.',
    urdu_answer: 'جب کوئی اینٹیٹی خود اپنے ہی ساتھ رشتہ بنائے تو اسے Unary (Recursive) relationship کہتے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #16; Fall 2026 #25, #26',
    stem: 'Which set of five operations forms the basic/fundamental operations of Relational Algebra?',
    options: {
      a: 'Selection, Projection, Union, Set Difference, Cartesian Product',
      b: 'Inner Join, Outer Join, Semi Join, Theta Join, Natural Join',
      c: 'INSERT, UPDATE, DELETE, SELECT, CREATE',
      d: 'Grouping, Sorting, Indexing, Hashing, Partitioning'
    },
    correct: 'a',
    explanation: 'Reported in #25 (Areej Fatima, PDF p. 34): Selection (σ), Projection (π), Union (∪), Set Difference (−), and Cartesian Product (×) are the five fundamental relational algebra operations.',
    urdu_answer: 'ریلیشنل الجبرا کے پانچ بنیادی آپریشنز Selection، Projection، Union، Set Difference اور Cartesian Product ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #10, #11; Fall 2026 #21, #26',
    stem: 'Which relational algebra join combines tuples from two relations based on equality of values in common/specified attributes (and Natural Join removes duplicate join columns)?',
    options: { a: 'Cartesian Product', b: 'Equi-Join / Natural Join', c: 'Set Difference', d: 'Cross Reference Join' },
    correct: 'b',
    explanation: 'Reported in #11, #12, #21: Equi-join uses equality (=) in the join condition; Natural join automatically matches common attributes and eliminates duplicate columns.',
    urdu_answer: 'Equi-Join مشترکہ ایٹریبیوٹس کی مساوات (=) کی بنیاد پر ٹیبلز کو جوڑتا ہے اور Natural Join ڈپلیکیٹ کالم ہٹا دیتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #7, #10, #15; Fall 2026 #22',
    stem: 'Which DFD level represents the ENTIRE system as a single process bubble (Process 0) interacting with external entities?',
    options: { a: 'Context-Level DFD', b: 'Level-1 DFD', c: 'Level-2 DFD', d: 'Cross Reference Matrix' },
    correct: 'a',
    explanation: 'Reported in #10, #15, #22 (PDF pp. 28-29, 41, 46): The Context-Level DFD shows the whole system as one single process interacting with external entities; Level-0 breaks it into major sub-processes and data stores.',
    urdu_answer: 'Context-Level DFD پورے سسٹم کو ایک ہی پراسیس ببل کے طور پر دکھاتی ہے جو External entities سے جڑا ہوتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #13',
    stem: 'What does NULL represent in a relational database table?',
    options: { a: 'Numeric value zero (0)', b: 'An empty string ""', c: 'Missing, unknown, or not applicable value', d: 'A primary key violation' },
    correct: 'c',
    explanation: 'Reported in #13 (Noor, PDF p. 40): NULL signifies that a value is unknown, missing, or not applicable—it is distinct from zero or an empty space.',
    urdu_answer: 'ڈیٹابیس میں NULL کا مطلب نامعلوم (unknown)، غائب یا غیر متعلقہ قدر ہے، یہ صفر (0) کے برابر نہیں ہوتا۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #18; Fall 2026 #22',
    stem: 'Which statement is TRUE regarding a Weak Entity Type in an ER diagram?',
    options: {
      a: 'It has its own complete primary key independent of any other entity',
      b: 'It depends on a strong/owner entity for its existence and identification',
      c: 'It cannot have any attributes',
      d: 'It is represented by a single-line rectangle'
    },
    correct: 'b',
    explanation: 'Reported in #18 (Maham, PDF pp. 36-37) and #22 (Yusha, PDF pp. 28-29): A weak entity depends on an owner (strong) entity via an identifying relationship and is drawn with a double rectangle.',
    urdu_answer: 'Weak entity اپنے وجود اور شناخت کے لیے کسی Strong/Owner entity پر منحصر ہوتی ہے اور اسے ڈبل مستطیل (Double rectangle) سے ظاہر کیا جاتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'June 2026 #15; Fall 2026 #21',
    stem: 'Which of the following are the three main components of the Relational Data Model?',
    options: {
      a: 'Entity, Attribute, Relationship',
      b: 'Data Structure (Relations), Data Manipulation (Algebra/SQL), and Data Integrity (Constraints)',
      c: 'External, Conceptual, and Physical Levels',
      d: 'Process, Data Store, and External Entity'
    },
    correct: 'b',
    explanation: 'Reported in #15 (Beetu, PDF p. 41): The relational data model comprises (1) Structural part (relations/tables), (2) Manipulative part (relational algebra/calculus/SQL), and (3) Integrity part (entity & referential integrity).',
    urdu_answer: 'ریلیشنل ڈیٹا ماڈل کے تین بنیادی اجزاء Data Structure، Data Manipulation اور Data Integrity ہیں۔'
  },

  // ═══ MIDTERM SHORT QUESTIONS (8) ═══════════════════════════════════════════
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #1, #16; Fall 2026 #22',
    stem: 'Differentiate between Overlapping and Disjoint constraints, and Complete vs. Partial specialization in an Enhanced ER (EER) model.',
    correct: `<ul>
  <li><strong>Disjoint (d):</strong> A supertype instance belongs to <strong>at most one</strong> subtype.</li>
  <li><strong>Overlapping (o):</strong> A supertype instance can belong to <strong>multiple</strong> subtypes simultaneously.</li>
  <li><strong>Complete (Total):</strong> Every supertype instance <strong>must</strong> belong to at least one subtype.</li>
  <li><strong>Partial:</strong> A supertype instance <strong>may or may not</strong> belong to any subtype.</li>
</ul>`,
    explanation: 'Reviews #1, #16, #22.',
    urdu_answer: 'Disjoint: ایک وقت میں صرف ایک سب ٹائپ؛ Overlapping: ایک سے زیادہ سب ٹائپس؛ Complete: ہر رکن کا سب ٹائپ میں ہونا ضروری؛ Partial: ضروری نہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #5, #8, #13, #16; Fall 2026 #24',
    stem: 'Classify attributes into Simple, Composite, Single-valued, Multi-valued, and Derived attributes with one example each (e.g., Student ID, Address, Hobbies, Age).',
    correct: `<ul>
  <li><strong>Simple:</strong> Cannot be divided further (e.g., <em>Student_ID</em>).</li>
  <li><strong>Composite:</strong> Divided into sub-parts (e.g., <em>Address</em> &rarr; Street, House_No).</li>
  <li><strong>Single-Valued:</strong> Holds one value per entity (e.g., <em>DOB</em>).</li>
  <li><strong>Multi-Valued:</strong> Holds multiple values (e.g., <em>Hobbies</em>).</li>
  <li><strong>Derived:</strong> Calculated from another attribute (e.g., <em>Age</em> from <em>DOB</em>).</li>
</ul>`,
    explanation: 'Reviews #5, #8, #13, #16, #24.',
    urdu_answer: 'Simple: Student_ID؛ Composite: Address؛ Single-valued: DOB؛ Multi-valued: Hobbies؛ Derived: Age (DOB سے)۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #1',
    stem: 'Identify the Data Level at which each of the following exists: Entity, Attribute, Student data, Student data type, and Data item.',
    correct: `<ul>
  <li><strong>Entity:</strong> Conceptual / Logical object level</li>
  <li><strong>Attribute:</strong> Conceptual / Schema property level</li>
  <li><strong>Student data:</strong> Instance / Occurrence (Data) level</li>
  <li><strong>Student data type:</strong> Metadata / Schema definition level</li>
  <li><strong>Data item:</strong> Elementary / Physical stored value level</li>
</ul>`,
    explanation: 'Review #1 (PDF p. 1).',
    urdu_answer: 'Entity/Attribute: کنسیپچوئل لیول؛ Student data: انسٹینس لیول؛ Student data type: میٹا ڈیٹا لیول؛ Data item: ایلیمنٹری/فزیکل ویلیو لیول۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #5, #10, #12; Fall 2026 #22',
    stem: 'Compare Theta Join with Equi-Join and Semi-Join, and write the mathematical notation for Theta Join and Selection/Projection.',
    correct: `<ul>
  <li><strong>Theta Join (R &bowtie;<sub>&theta;</sub> S):</strong> Joins tables using any comparison condition (&lt;, &le;, &gt;, &ge;, &ne;, =).</li>
  <li><strong>Equi-Join:</strong> Theta join using <strong>equality (=)</strong> only.</li>
  <li><strong>Semi-Join (R &ltimes; S):</strong> Returns only attributes of <strong>R</strong> that match a tuple in S.</li>
  <li><strong>Selection &amp; Projection:</strong> <code>&sigma;<sub>cond</sub>(R)</code> (filters rows), <code>&pi;<sub>cols</sub>(R)</code> (selects columns).</li>
</ul>`,
    explanation: 'Reviews #5, #10, #11, #12, #22.',
    urdu_answer: 'Theta Join: کوئی بھی موازنہ شرط؛ Equi-Join: صرف (=)؛ Semi-Join: صرف R کے میچ ہونے والے کالم؛ Selection (&sigma;) اور Projection (&pi;)۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #10; Fall 2026 #21',
    stem: 'List the major steps of the Database Development Process (Pre-study, Analysis, Design, and Implementation).',
    correct: `<ol class="list-decimal pl-5">
  <li><strong>Preliminary Study:</strong> Scope, objectives, and feasibility.</li>
  <li><strong>Requirement Analysis:</strong> User needs and DFDs.</li>
  <li><strong>Conceptual Design:</strong> DBMS-independent ERD/EER.</li>
  <li><strong>Logical Design:</strong> Relational mapping and normalization.</li>
  <li><strong>Physical Design &amp; Implementation:</strong> Indexes, table creation, testing, maintenance.</li>
</ol>`,
    explanation: 'Reviews #10, #21.',
    urdu_answer: '1) ابتدائی مطالعہ، 2) ضروریات کا تجزیہ، 3) کنسیپچوئل ڈیزائن (ERD)، 4) لوجیکل ڈیزائن (نارملائزیشن)، 5) فزیکل ڈیزائن و نفاذ۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #3, #11, #13',
    stem: 'Explain the Two Types of Mapping in the Three-Level Database Architecture and how they provide Data Independence.',
    correct: `<ol class="list-decimal pl-5">
  <li><strong>External / Conceptual Mapping:</strong> Links user views to conceptual schema &rarr; provides <strong>Logical Data Independence</strong>.</li>
  <li><strong>Conceptual / Internal Mapping:</strong> Links conceptual schema to physical storage &rarr; provides <strong>Physical Data Independence</strong>.</li>
</ol>`,
    explanation: 'Reviews #3, #7, #11.',
    urdu_answer: 'External-Conceptual Mapping لوجیکل ڈیٹا انڈیپنڈنس دیتی ہے، اور Conceptual-Internal Mapping فزیکل ڈیٹا انڈیپنڈنس دیتی ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #15; Fall 2026 #25',
    stem: 'A Student enrolls in many Subjects through an Enrollment record. What is the relationship between Student and Subject, and why is an associative entity used?',
    correct: `<p>The relationship between <strong>Student</strong> and <strong>Subject</strong> is <strong>Many-to-Many (M:N)</strong>.</p>
<p><strong>Enrollment</strong> is an associative (bridge) entity that resolves M:N into two <strong>1:M</strong> relationships (<code>Student 1 &mdash; M Enrollment M &mdash; 1 Subject</code>) and stores relationship attributes (e.g., Grade).</p>`,
    explanation: 'Reviews #15, #7.',
    urdu_answer: 'Student اور Subject کا رشتہ M:N ہے۔ Enrollment ایک Associative entity ہے جو اسے دو 1:M رشتوں میں تقسیم کرتی ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'June 2026 #3, #8',
    stem: 'Differentiate between Data and Information, and between Procedural and Non-Procedural database languages.',
    correct: `<ul>
  <li><strong>Data vs. Information:</strong> Data is raw, unprocessed facts; Information is processed, meaningful data.</li>
  <li><strong>Procedural vs. Non-Procedural:</strong> Procedural (e.g., <em>Relational Algebra</em>) specifies <em>what</em> and <em>how</em> to retrieve data; Non-Procedural (e.g., <em>SQL</em>) specifies only <em>what</em> data is needed.</li>
</ul>`,
    explanation: 'Reviews #3, #8.',
    urdu_answer: 'Data خام حقائق ہیں اور Information پراسیس شدہ ڈیٹا۔ Procedural (Relational Algebra) طریقہ بتاتی ہے، Non-Procedural (SQL) صرف مطلوبہ نتیجہ بتاتی ہے۔'
  },

  // ═══ MIDTERM LONG QUESTIONS (5) ════════════════════════════════════════════
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'June 2026 #1, #2, #3, #6, #16, #17; Fall 2026 #20, #24',
    stem: 'Explain Union (X U Y) and Cartesian Product (R x S) in Relational Algebra with step-by-step table examples. Given X = {1, 2, 3, 4, 5} and Y = {1, 2, 6, 7}, find X U Y and verify whether X U Y = Y U X is true.',
    correct: `<p><strong>1. Union (X &cup; Y):</strong> Combines unique tuples from two union-compatible relations.</p>
<ul>
  <li><code>X = {1, 2, 3, 4, 5}</code>, <code>Y = {1, 2, 6, 7}</code> &rArr; <strong>X &cup; Y = {1, 2, 3, 4, 5, 6, 7}</strong></li>
  <li><strong>X &cup; Y = Y &cup; X is TRUE</strong> (Union is commutative).</li>
</ul>
<p><strong>2. Cartesian Product (R &times; S):</strong> Pairs every row of R (<em>m</em> rows) with every row of S (<em>n</em> rows), giving <strong>m &times; n</strong> rows.</p>
<p><em>Example:</em> <code>{(1, Director), (2, Manager)} &times; {(G1, 80k), (G2, 50k)}</code> = 4 rows.</p>`,
    explanation: 'Reviews #1, #2, #3, #6, #16, #17, #20, #24.',
    urdu_answer: 'X U Y = {1,2,3,4,5,6,7} اور X U Y = Y U X درست ہے۔ Cartesian Product ہر قطار کو دوسرے ٹیبل کی ہر قطار سے جوڑ کر m × n قطاریں بناتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'June 2026 #5, #7, #8, #10, #15; Fall 2026 #22',
    stem: 'Identify the four core DFD symbols and distinguish between Context-Level, Level-0, and Level-1 DFDs. Outline a Context-Level DFD for an Online Laundry Service.',
    correct: `<p><strong>1. DFD Symbols:</strong> External Entity (Rectangle), Process (Rounded Rectangle/Circle), Data Store (Open-ended Rectangle), Data Flow (Arrow).</p>
<p><strong>2. DFD Levels:</strong></p>
<ul>
  <li><strong>Context-Level:</strong> Single Process 0 bubble + External Entities (no data stores).</li>
  <li><strong>Level-0:</strong> Major sub-processes + Data Stores.</li>
  <li><strong>Level-1:</strong> Detailed breakdown of a Level-0 process.</li>
</ul>
<p><strong>3. Online Laundry Context DFD:</strong> <em>Customer</em> &harr; (Order, Payment / Receipt, Status) &harr; <strong>[0. Online Laundry System]</strong> &harr; (Pickup/Drop Schedule / Confirmation) &harr; <em>Rider</em>.</p>`,
    explanation: 'Reviews #5, #7, #8, #10, #15, #22.',
    urdu_answer: 'DFD علامات: External Entity، Process، Data Store، Data Flow۔ Context-Level میں پورا سسٹم ایک ببل، Level-0 میں بڑے حصے، اور Level-1 میں تفصیل ہوتی ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'june-2026-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'June 2026 #15',
    stem: 'What is a Cross Reference Matrix (CRM) in database planning? Design a Cross Reference Matrix for a Loan Application System using 3 reports and 7 attributes.',
    correct: `<p><strong>Cross Reference Matrix:</strong> Maps which attributes are used in which reports/forms to avoid missing or redundant fields.</p>
<table class="border border-slate-300 w-full text-xs text-left mt-1">
  <thead class="bg-slate-100">
    <tr><th class="p-1.5 border">Attribute</th><th class="p-1.5 border">R1: Application</th><th class="p-1.5 border">R2: Repayment</th><th class="p-1.5 border">R3: Defaulter</th></tr>
  </thead>
  <tbody>
    <tr><td class="p-1.5 border">Applicant_ID</td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td></tr>
    <tr><td class="p-1.5 border">Name</td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td></tr>
    <tr><td class="p-1.5 border">CNIC</td><td class="p-1.5 border">X</td><td class="p-1.5 border"></td><td class="p-1.5 border">X</td></tr>
    <tr><td class="p-1.5 border">Loan_Amount</td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td><td class="p-1.5 border"></td></tr>
    <tr><td class="p-1.5 border">Interest_Rate</td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td><td class="p-1.5 border"></td></tr>
    <tr><td class="p-1.5 border">Due_Date</td><td class="p-1.5 border"></td><td class="p-1.5 border">X</td><td class="p-1.5 border">X</td></tr>
    <tr><td class="p-1.5 border">Overdue_Balance</td><td class="p-1.5 border"></td><td class="p-1.5 border"></td><td class="p-1.5 border">X</td></tr>
  </tbody>
</table>`,
    explanation: 'Review #15 (Beetu, PDF p. 41).',
    urdu_answer: 'Cross Reference Matrix یہ ظاہر کرتا ہے کہ کون سے ایٹریبیوٹس کن رپورٹس میں استعمال ہو رہے ہیں۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'June 2026 #11, #14, #17; Fall 2026 #22, #25',
    stem: 'Analyze this University Transport & Hospital scenario: (a) Identify cardinalities (1:1, 1:M, M:N) when many buses exist, one driver is assigned to each bus, and one bus carries many students; (b) List 5 entities from a Government Hospital with 5 special wards; (c) Explain alphabetical notation for a student borrowing library books one at a time.',
    correct: `<ul>
  <li><strong>(a) Cardinalities:</strong> Driver &harr; Bus = <strong>1:1</strong>; Bus &harr; Student = <strong>1:M</strong>.</li>
  <li><strong>(b) 5 Hospital Entities:</strong> Patient, Doctor, Ward, Nurse/Staff, Treatment.</li>
  <li><strong>(c) Library Borrowing:</strong> Current active loan (1 book at a time) = <strong>1:1</strong> (<em>Student (1) &mdash; borrows &mdash; (1) Book</em>); across loan history = <strong>1:M</strong>.</li>
</ul>`,
    explanation: 'Reviews #11, #17, #22, #25.',
    urdu_answer: 'Driver-Bus رشتہ 1:1، Bus-Student رشتہ 1:M۔ ہسپتال کی 5 اینٹیٹیز: Patient, Doctor, Ward, Staff, Treatment۔ لائبریری میں ایک وقت میں ایک کتاب لینا 1:1 ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'fall-2026-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'June 2026 #12, #18; Fall 2026 #25',
    stem: 'Match and explain the four Database User roles (DBA, Naive User, Sophisticated User, Application Programmer) and classify the five types of Database Keys.',
    correct: `<p><strong>1. Database Users:</strong></p>
<ul>
  <li><strong>DBA:</strong> Manages security, permissions, backups, and schema.</li>
  <li><strong>Naive User:</strong> Uses pre-built forms/menus (e.g., ATM user).</li>
  <li><strong>Sophisticated User:</strong> Writes ad-hoc SQL/queries directly.</li>
  <li><strong>Application Programmer:</strong> Writes software programs embedding DB queries.</li>
</ul>
<p><strong>2. Database Keys:</strong> <strong>Super Key</strong> (unique identifier), <strong>Candidate Key</strong> (minimal super key), <strong>Primary Key</strong> (selected candidate key), <strong>Alternate Key</strong> (remaining candidate keys), <strong>Foreign Key</strong> (references another table's PK).</p>`,
    explanation: 'Reviews #12, #18, #25.',
    urdu_answer: 'DBA منتظم، Naive سادہ فارم صارف، Sophisticated خود کیوری لکھنے والا، Application Programmer سافٹ ویئر بنانے والا۔ کلیدیں: Super، Candidate، Primary، Alternate، Foreign۔'
  },

  // ═══ FINALTERM MCQs (18) ═════════════════════════════════════════════════
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #34',
    stem: 'Which company develops and maintains Microsoft SQL Server?',
    options: { a: 'Oracle Corporation', b: 'IBM', c: 'Microsoft', d: 'Sun Microsystems' },
    correct: 'c',
    explanation: 'Reported in #34 (Noor, CS403P, PDF p. 50): SQL Server is developed by Microsoft.',
    urdu_answer: 'SQL Server سافٹ ویئر Microsoft کمپنی نے تیار کیا ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #34, #44',
    stem: 'Which SQL clause is used to filter grouped aggregate results created by GROUP BY?',
    options: { a: 'WHERE', b: 'ORDER BY', c: 'HAVING', d: 'DISTINCT' },
    correct: 'c',
    explanation: 'Reported in #34 (PDF p. 50) and #44 (PDF p. 65): WHERE filters individual rows before grouping, whereas HAVING filters groups produced by GROUP BY.',
    urdu_answer: 'GROUP BY کے ساتھ گروپس کو فلٹر کرنے کے لیے HAVING کلاز استعمال ہوتی ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #37, #39, #43',
    stem: 'Which SQL command correctly creates a view named ST_LIST showing all columns from the Student table?',
    options: {
      a: 'CREATE VIEW ST_LIST AS SELECT * FROM Student;',
      b: 'MAKE VIEW ST_LIST FROM Student;',
      c: 'INSERT VIEW ST_LIST SELECT ALL FROM Student;',
      d: 'ALTER TABLE Student ADD VIEW ST_LIST;'
    },
    correct: 'a',
    explanation: 'Reported in #37 (Noor, PDF pp. 53-54) and #39 (PDF p. 57): CREATE VIEW view_name AS SELECT ... is the standard SQL DDL syntax.',
    urdu_answer: 'ویو بنانے کی درست کمانڈ CREATE VIEW ST_LIST AS SELECT * FROM Student; ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #39, #47',
    stem: 'Which SQL command removes an existing index named idx_teacher from a table?',
    options: { a: 'DELETE INDEX idx_teacher;', b: 'REMOVE INDEX idx_teacher;', c: 'DROP INDEX idx_teacher;', d: 'TRUNCATE INDEX idx_teacher;' },
    correct: 'c',
    explanation: 'Reported in #39 (PDF p. 57) and #47 (PDF p. 63): DROP INDEX (or DROP VIEW for views) removes the database object definition.',
    urdu_answer: 'انڈیکس کو ختم کرنے کے لیے DROP INDEX کمانڈ استعمال ہوتی ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #34, #37',
    stem: 'Which of the following is a Data Manipulation Language (DML) command?',
    options: { a: 'CREATE TABLE', b: 'ALTER TABLE', c: 'INSERT / SELECT / UPDATE / DELETE', d: 'DROP VIEW' },
    correct: 'c',
    explanation: 'Reported in #34 (PDF p. 50) and #37 (PDF pp. 53-54): SELECT, INSERT, UPDATE, and DELETE manipulate table data (DML), while CREATE/ALTER/DROP define structures (DDL).',
    urdu_answer: 'INSERT، SELECT، UPDATE اور DELETE کمانڈز DML کہلاتی ہیں۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #27, #37, #47',
    stem: 'In DBMS transaction management, what does the "A" in ACID stand for?',
    options: { a: 'Availability', b: 'Atomicity (all-or-nothing execution)', c: 'Authorization', d: 'Aggregation' },
    correct: 'b',
    explanation: 'Reported in #27, #37, and #47: ACID stands for Atomicity, Consistency, Isolation, and Durability.',
    urdu_answer: 'ACID میں A سے مراد Atomicity ہے یعنی ٹرانزیکشن یا تو مکمل طور پر ہوگی یا بالکل نہیں ہوگی۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #37, #47',
    stem: 'Which SQL transaction control command makes all changes performed during the current transaction permanent in the database?',
    options: { a: 'ROLLBACK', b: 'SAVEPOINT', c: 'COMMIT', d: 'CHECKPOINT' },
    correct: 'c',
    explanation: 'Reported in #37 (PDF pp. 53-54) and #47 (PDF p. 63): COMMIT permanently saves transaction updates; ROLLBACK undoes uncommitted changes.',
    urdu_answer: 'COMMIT کمانڈ ٹرانزیکشن کی تمام تبدیلیوں کو مستقل طور پر محفوظ کر دیتی ہے جبکہ ROLLBACK واپس پلٹ دیتی ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #37, #40',
    stem: 'Which concurrency control protocol guarantees serializability by having a growing phase (acquiring locks) and a shrinking phase (releasing locks)?',
    options: { a: 'Two-Phase Locking (2PL)', b: 'Simple Hash Partitioning', c: 'RAID Level 1 Mirroring', d: 'Denormalization' },
    correct: 'a',
    explanation: 'Reported in #37 (Noor, PDF pp. 53-54) and #40 (PDF p. 58): Two-Phase Locking (2PL) ensures conflict serializability, managed by the Lock Manager.',
    urdu_answer: 'Two-Phase Locking (2PL) کنکرنسی کنٹرول پروٹوکول ہے جس میں پہلے لاکس لیے جاتے ہیں (Growing) اور پھر چھوڑے جاتے ہیں۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #40',
    stem: 'Which DBMS subsystem maintains and grants/releases locks for concurrent transactions?',
    options: { a: 'Query Optimizer', b: 'Lock Manager', c: 'View Compiler', d: 'Buffer Pool' },
    correct: 'b',
    explanation: 'Reported in #40 (PDF p. 58): The Lock Manager tracks all active locks (Shared/Exclusive) in a lock table and resolves lock requests.',
    urdu_answer: 'Lock Manager کنکرنٹ ٹرانزیکشنز کے تمام لاکس کو مینج اور ریکارڈ کرتا ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #44, #47',
    stem: 'Which concurrency anomaly occurs when one transaction reads several records (e.g., computing a sum) while another transaction concurrently modifies some of those records?',
    options: { a: 'Inconsistent Analysis (Non-repeatable / Dirty summary)', b: '2NF Partial Dependency', c: 'Clustered Index Split', d: 'Horizontal Partitioning' },
    correct: 'a',
    explanation: 'Reported in #44 (PDF p. 65) and #47 (PDF p. 63): Inconsistent analysis occurs when an analytical transaction reads partial updates across multiple records mid-modification.',
    urdu_answer: 'جب ایک ٹرانزیکشن کئی ریکارڈز پڑھ کر حساب لگا رہی ہو اور دوسری ٹرانزیکشن اسی دوران انہیں بدل دے تو اسے Inconsistent Analysis کہتے ہیں۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #27, #38',
    stem: 'Evaluate the statement: "In RAID Level 1 (Disk Mirroring), if one drive fails, no data is lost."',
    options: { a: 'True — identical mirrored copy exists on the second drive', b: 'False — RAID 1 uses striping with no redundancy', c: 'False — all data is lost until tape restore', d: 'True only for read-only views' },
    correct: 'a',
    explanation: 'Reported in #27 (PDF pp. 6-12) and #38 (PDF pp. 55-56): RAID Level 1 mirrors data identically across two disks, providing full fault tolerance if one disk fails.',
    urdu_answer: 'درست (True): RAID Level 1 میں ڈیٹا کی ہوبہو نقل (Mirror) دوسری ڈسک پر ہوتی ہے اس لیے ایک ڈرائیو خراب ہونے پر ڈیٹا ضائع نہیں ہوتا۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #40, #47',
    stem: 'What is a primary disadvantage of excessive Normalization (splitting tables into many normalized relations)?',
    options: { a: 'Increased update anomalies', b: 'Slower query retrieval due to multiple table JOINs', c: 'Loss of primary keys', d: 'Inability to enforce foreign keys' },
    correct: 'b',
    explanation: 'Reported in #40 (PDF p. 58) and #47 (denormalization, PDF p. 63): Over-normalization requires frequent multi-table joins, which can degrade read performance (sometimes motivating controlled denormalization).',
    urdu_answer: 'زیادہ نارملائزیشن کا بڑا نقصان یہ ہے کہ ڈیٹا نکالنے کے لیے کئی ٹیبلز کو JOIN کرنا پڑتا ہے جس سے کیوری سست ہو سکتی ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #44',
    stem: 'Which storage medium is Write-Once Read-Many (cannot be overwritten once data is written)?',
    options: { a: 'SRAM', b: 'DRAM', c: 'WORM (Optical Disc)', d: 'Cache RAM' },
    correct: 'c',
    explanation: 'Reported in #44 (Glow worm, PDF p. 65): WORM stands for Write-Once, Read-Many (e.g., CD-R), ideal for archival storage.',
    urdu_answer: 'WORM (Write-Once Read-Many) میموری پر ڈیٹا صرف ایک بار لکھا جا سکتا ہے اور بار بار پڑھا جا سکتا ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #37, #47',
    stem: 'What makes a hash function the "worst" hash function in hash-based file organization?',
    options: {
      a: 'It distributes records uniformly across all buckets',
      b: 'It maps all or most search keys to the same bucket (excessive collisions)',
      c: 'It uses prime modulo division',
      d: 'It supports O(1) average lookup'
    },
    correct: 'b',
    explanation: 'Reported in #37 (Noor, PDF pp. 53-54) and #47 (PDF p. 63): A poor hash function causes heavy clustering/collisions by sending many keys to the same bucket.',
    urdu_answer: 'بدترین ہیش فنکشن وہ ہے جو زیادہ تر ریکارڈز کو ایک ہی بکٹ (Bucket) میں بھیج دے جس سے Collisions بڑھ جائیں۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #47',
    stem: 'Where does a DBMS record an entry for a WRITE operation before modifying the actual database pages on disk (Write-Ahead Logging)?',
    options: { a: 'In the System Log / Transaction Log', b: 'In the External View Table', c: 'In the Data Dictionary Views', d: 'In the Client Browser' },
    correct: 'a',
    explanation: 'Reported in #47 (PDF p. 63): Under Write-Ahead Logging (WAL), log records for WRITE operations are written to the Transaction Log before disk blocks are updated, enabling REDO/UNDO recovery.',
    urdu_answer: 'DBMS کسی بھی WRITE آپریشن کا اندراج پہلے Transaction Log میں کرتا ہے تاکہ خرابی کی صورت میں ریکوری ممکن ہو۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #47',
    stem: 'What does an SQL INNER JOIN return?',
    options: {
      a: 'All rows from both tables regardless of match',
      b: 'Only the rows that have matching values in both joined tables',
      c: 'All rows from the left table and NULLs from the right',
      d: 'A Cartesian product with no filtering'
    },
    correct: 'b',
    explanation: 'Reported in #47 (PDF p. 63): INNER JOIN returns only those rows where the join predicate matches in both tables.',
    urdu_answer: 'INNER JOIN صرف وہی قطاریں واپس کرتا ہے جن کی قدر دونوں ٹیبلز میں آپس میں میچ کرتی ہو۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #35, #39',
    stem: 'How many Clustered Indexes can a single relational database table have?',
    options: { a: 'Unlimited', b: 'At most one (since it determines physical row sort order)', c: 'Exactly three', d: 'None on primary keys' },
    correct: 'b',
    explanation: 'Reported in #35 (PDF p. 51) and #39 (PDF p. 57): A table can have only ONE clustered index because rows can only be physically sorted in one order on disk, whereas multiple non-clustered indexes are allowed.',
    urdu_answer: 'ایک ٹیبل پر صرف ایک (1) Clustered Index بن سکتا ہے کیونکہ ڈیٹا فزیکلی ایک ہی ترتیب میں سٹور ہو سکتا ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'July-Aug 2026 #39, #45',
    stem: 'Which SQL statement creates a UNIQUE index on the Email column of a Users table?',
    options: {
      a: 'CREATE UNIQUE INDEX idx_email ON Users(Email);',
      b: 'INSERT UNIQUE INDEX idx_email IN Users(Email);',
      c: 'MAKE INDEX UNIQUE Users.Email;',
      d: 'SELECT UNIQUE INDEX FROM Users(Email);'
    },
    correct: 'a',
    explanation: 'Reported in #39 (PDF p. 57) and #45 (Tooba Bashir, PDF p. 66): CREATE UNIQUE INDEX index_name ON table_name(column_name); enforces uniqueness and speeds up lookups.',
    urdu_answer: 'یونیک انڈیکس بنانے کا درست سنٹیکس CREATE UNIQUE INDEX idx_email ON Users(Email); ہے۔'
  },

  // ═══ FINALTERM SHORT QUESTIONS (8) ═════════════════════════════════════════
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #28, #35, #41, #47',
    stem: 'Distinguish between Horizontal and Vertical Partitioning, and name the three types of Horizontal Partitioning (including a List Partitioning example).',
    correct: `<ul>
  <li><strong>Horizontal Partitioning:</strong> Splits a table by <strong>rows</strong>. Types: <strong>Range</strong>, <strong>Hash</strong>, and <strong>List</strong> (e.g., Punjab x3 &amp; Sindh x2 &rarr; <strong>2 groups</strong>).</li>
  <li><strong>Vertical Partitioning:</strong> Splits a table by <strong>columns</strong> (keeping the PK in each part).</li>
</ul>`,
    explanation: 'Reviews #28, #35, #41, #47.',
    urdu_answer: 'Horizontal: قطاروں کی تقسیم (Range, Hash, List)؛ Vertical: کالمز کی تقسیم۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #37, #41, #42, #45',
    stem: 'Write standard SQL commands for: (a) Creating an Accounts table (Account_ID INT PK, Account_Type VARCHAR NOT NULL); (b) Adding a City column to Person; (c) Deleting rows where username is "Ali".',
    correct: `<pre class="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs overflow-x-auto"><code>CREATE TABLE Accounts (Account_ID INT PRIMARY KEY, Account_Type VARCHAR(50) NOT NULL);
ALTER TABLE Person ADD City VARCHAR(50);
DELETE FROM Users WHERE username = 'Ali';</code></pre>`,
    explanation: 'Reviews #37, #41, #42, #45.',
    urdu_answer: 'CREATE TABLE، ALTER TABLE ADD، اور DELETE FROM ... WHERE کمانڈز۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #35, #45, #49',
    stem: 'List the three classifications of Database Indexes and the three types of SQL Views.',
    correct: `<ul>
  <li><strong>3 Index Classifications:</strong> Primary Index, Clustering Index, Secondary Index.</li>
  <li><strong>3 View Types:</strong> Dynamic (Virtual) Views, Materialized Views, Updatable / Read-Only Views.</li>
</ul>`,
    explanation: 'Reviews #28, #35, #45, #49.',
    urdu_answer: 'انڈیکس: Primary, Clustering, Secondary۔ ویوز: Dynamic, Materialized, Updatable/Read-only۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #38, #40, #45',
    stem: 'What problems occur during Concurrent Transaction Execution? Name the two main types of Locks and what maintains them.',
    correct: `<ul>
  <li><strong>Concurrency Problems:</strong> Lost Update, Dirty Read (Uncommitted Dependency), and Inconsistent Analysis.</li>
  <li><strong>Lock Types &amp; Manager:</strong> <strong>Shared Lock (S)</strong> and <strong>Exclusive Lock (X)</strong>, maintained by the <strong>Lock Manager</strong>.</li>
</ul>`,
    explanation: 'Reviews #38, #40, #45.',
    urdu_answer: 'مسائل: Lost Update, Dirty Read, Inconsistent Analysis۔ لاکس: Shared اور Exclusive (Lock Manager سنبھالتا ہے)۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #49',
    stem: 'Given relation ORDER(orderID, customerId, customerName) with dependencies orderID -> customerId and customerId -> customerName, identify which attribute should be moved to a new table for 3NF and explain why.',
    correct: `<p>Move <strong><code>customerName</code></strong> (with <code>customerId</code> as PK) to a new <code>CUSTOMER</code> table because <code>orderID &rarr; customerId &rarr; customerName</code> is a <strong>transitive dependency</strong>:</p>
<ul>
  <li><code>ORDER(<u>orderID</u>, <em>customerId</em>)</code></li>
  <li><code>CUSTOMER(<u>customerId</u>, customerName)</code></li>
</ul>`,
    explanation: 'Review #49 (Beetu, PDF p. 68).',
    urdu_answer: 'Transitive dependency ختم کرنے کے لیے customerName کو customerId کے ساتھ نئے CUSTOMER ٹیبل میں منتقل کیا جائے گا۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #27, #37, #47',
    stem: 'List the four ACID properties of a transaction and name the two DBMS transaction termination commands.',
    correct: `<ul>
  <li><strong>ACID Properties:</strong> Atomicity, Consistency, Isolation, Durability.</li>
  <li><strong>Termination Commands:</strong> <code>COMMIT</code> (save permanently) and <code>ROLLBACK</code> (undo changes).</li>
</ul>`,
    explanation: 'Reviews #27, #37, #47.',
    urdu_answer: 'ACID: Atomicity, Consistency, Isolation, Durability۔ کمانڈز: COMMIT اور ROLLBACK۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #44',
    stem: 'Briefly compare RAM, SRAM, DRAM, and WORM as Physical Storage Media in database systems.',
    correct: `<ul>
  <li><strong>RAM:</strong> Fast, volatile primary memory.</li>
  <li><strong>SRAM:</strong> Flip-flop based, no refresh, ultra-fast (CPU cache).</li>
  <li><strong>DRAM:</strong> Capacitor based, needs refresh, main memory.</li>
  <li><strong>WORM:</strong> Write-Once, Read-Many optical archival storage.</li>
</ul>`,
    explanation: 'Review #44 (PDF p. 65).',
    urdu_answer: 'RAM: عارضی میموری؛ SRAM: تیز کیش میموری؛ DRAM: مین میموری؛ WORM: ایک بار لکھنے والی آپٹیکل سٹوریج۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'July-Aug 2026 #30, #44',
    stem: 'Explain Deadlock in concurrent transactions and name two Deadlock Prevention strategies.',
    correct: `<p><strong>Deadlock:</strong> Two or more transactions wait indefinitely for each other to release locks.</p>
<p><strong>Prevention Strategies:</strong> <strong>Wait-Die</strong> (older waits, younger aborts) and <strong>Wound-Wait</strong> (older aborts younger, younger waits).</p>`,
    explanation: 'Reviews #30, #44.',
    urdu_answer: 'Deadlock: ٹرانزیکشنز کا ایک دوسرے کے لاک کا لامتناہی انتظار۔ بچاؤ: Wait-Die اور Wound-Wait۔'
  },

  // ═══ FINALTERM LONG QUESTIONS (5) ══════════════════════════════════════════
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'July-Aug 2026 #27, #39, #40, #41, #48, #53',
    stem: 'Explain the Normalization progression from 1NF to 2NF to 3NF with an example Teacher/Course table, stating clearly what dependencies are removed at each step.',
    correct: `<p><em>Example:</em> <code>TeacherAssign(<u>TeacherID</u>, <u>CourseID</u>, TeacherName, Dept, CourseTitle)</code></p>
<ol class="list-decimal pl-5">
  <li><strong>1NF:</strong> Atomic values, no repeating groups, composite PK <code>{TeacherID, CourseID}</code>.</li>
  <li><strong>2NF (Remove Partial Dependencies):</strong> Split into <code>TEACHER(<u>TeacherID</u>, TeacherName, Dept)</code>, <code>COURSE(<u>CourseID</u>, CourseTitle)</code>, <code>TEACHING(<u>TeacherID</u>, <u>CourseID</u>)</code>.</li>
  <li><strong>3NF (Remove Transitive Dependencies):</strong> Remove non-key &rarr; non-key dependencies (e.g., if <code>Dept &rarr; DeptHead</code>, move to <code>DEPARTMENT(<u>Dept</u>, DeptHead)</code>).</li>
</ol>`,
    explanation: 'Reviews #27, #39, #40, #41, #48, #53.',
    urdu_answer: '1NF: ایٹمی قدریں؛ 2NF: Partial dependency ختم؛ 3NF: Transitive dependency ختم۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'July-Aug 2026 #27, #38, #40, #41, #42, #47',
    stem: 'Write SQL queries for these real Final-Term review scenarios: (a) Display employee names starting with "A" in UPPERCASE, LOWERCASE, and LENGTH; (b) Find students whose total marks exceed the class average; (c) Create Customer_List view showing CST_ID in ascending order for Gujranwala.',
    correct: `<pre class="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs overflow-x-auto"><code>-- (a)
SELECT UPPER(EmpName), LOWER(EmpName), LENGTH(EmpName)
FROM Employee WHERE EmpName LIKE 'A%';

-- (b)
SELECT SID, Sname, TotalMarks FROM Student
WHERE TotalMarks &gt; (SELECT AVG(TotalMarks) FROM Student);

-- (c)
CREATE VIEW Customer_List AS
SELECT CST_ID FROM Customer WHERE City = 'Gujranwala' ORDER BY CST_ID ASC;</code></pre>`,
    explanation: 'Reviews #27, #38, #40, #41, #42, #47.',
    urdu_answer: 'UPPER/LOWER/LENGTH سٹرنگ فنکشنز، AVG سب کیوری، اور CREATE VIEW ... ORDER BY ASC۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'July-Aug 2026 #35, #39, #41, #45',
    stem: 'Differentiate between Clustered and Non-Clustered Indexes with an example, and write SQL to create: (a) a single index on TeacherID, and (b) a composite index on ClassID and TeacherID.',
    correct: `<ul>
  <li><strong>Clustered Index:</strong> Physically sorts data rows on disk (max <strong>1</strong> per table; e.g., PK on <code>Teacher(TeacherID)</code>).</li>
  <li><strong>Non-Clustered Index:</strong> Separate index structure with row pointers (multiple allowed; e.g., index on <code>Email</code>).</li>
</ul>
<pre class="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs overflow-x-auto"><code>CREATE INDEX idx_teacher_id ON Teacher(TeacherID);
CREATE INDEX idx_class_teacher ON Class(ClassID, TeacherID);</code></pre>`,
    explanation: 'Reviews #35, #39, #45.',
    urdu_answer: 'Clustered ڈیٹا کو ڈسک پر ترتیب دیتا ہے (صرف 1)؛ Non-clustered الگ پوائنٹرز رکھتا ہے۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'July-Aug 2026 #34, #43, #48, #53',
    stem: 'Design a Supertype/Subtype hierarchy for (Person -> Student, Teacher, Doctor) and (Shape -> Circle, Triangle, Square), and outline a Context-Level DFD for an Online Shopping System (Customer, Cashier, Manager).',
    correct: `<ul>
  <li><strong>Person Hierarchy:</strong> <em>Person(Person_ID, Name, CNIC)</em> &rarr; Subtypes: <em>Student(Roll_No)</em>, <em>Teacher(Salary)</em>, <em>Doctor(PMDC_No)</em>.</li>
  <li><strong>Shape Hierarchy:</strong> <em>Shape(Shape_ID, Color)</em> &rarr; Disjoint Subtypes: <em>Circle(Radius)</em>, <em>Triangle(Base, Height)</em>, <em>Square(Side)</em>.</li>
  <li><strong>Online Shopping Context DFD:</strong> <em>Customer</em> (Order/Invoice), <em>Cashier</em> (Payment/Receipt), and <em>Manager</em> (Catalog/Reports) all interact with central <strong>[0. Online Shopping System]</strong>.</li>
</ul>`,
    explanation: 'Reviews #34, #43, #48, #53.',
    urdu_answer: 'Person سپر ٹائپ (Student, Teacher, Doctor)، Shape سپر ٹائپ (Circle, Triangle, Square)، اور Online Shopping Context DFD میں Customer, Cashier, Manager۔'
  },
  {
    exam_term: 'finalterm', term_group: 'july-aug-2026-finalterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'July-Aug 2026 #39, #45',
    stem: 'Write SQL statements to: (a) Create database TESTDB; (b) Create table FacultyProject (Proj_ID INT PK, Title VARCHAR(100) NOT NULL, Lead_ID INT, Budget DECIMAL(10,2)); and (c) Insert two sample rows into FacultyProject.',
    correct: `<pre class="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs overflow-x-auto"><code>CREATE DATABASE TESTDB;
USE TESTDB;

CREATE TABLE FacultyProject (
  Proj_ID INT PRIMARY KEY,
  Title VARCHAR(100) NOT NULL,
  Lead_ID INT,
  Budget DECIMAL(10, 2)
);

INSERT INTO FacultyProject (Proj_ID, Title, Lead_ID, Budget)
VALUES (101, 'AI Exam Analytics', 12, 250000.00),
       (102, 'Distributed DB Lab', 15, 180000.00);</code></pre>`,
    explanation: 'Reviews #39, #45.',
    urdu_answer: 'CREATE DATABASE، CREATE TABLE اور INSERT INTO کی SQL کمانڈز۔'
  },

  // ═══ ADDITIONAL SPRING 2024 MIDTERM QUESTIONS (15 CONCISE) ═══════════════
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Spring 2024 #57, #59, #64',
    stem: 'What are the three types of multi-user DBMS environments?',
    options: {
      a: 'Single-user, Batch, and Cloud',
      b: 'Teleprocessing, File-Server, and Client-Server',
      c: 'External, Conceptual, and Internal',
      d: 'Hierarchical, Network, and Relational'
    },
    correct: 'b',
    explanation: 'Review #64 (p. 48): Teleprocessing, File-Server, and Client-Server.',
    urdu_answer: 'ملٹی یوزر DBMS ماحول کی تین اقسام: Teleprocessing، File-Server اور Client-Server۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Spring 2024 #58',
    stem: 'Entities enrolled (participating) in a relationship are called its:',
    options: { a: 'Attributes', b: 'Participants', c: 'Tuples', d: 'Domains' },
    correct: 'b',
    explanation: 'Review #58: Entities participating in a relationship are called Participants.',
    urdu_answer: 'ریلیشن شپ میں شامل اینٹیٹیز کو Participants کہا جاتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Spring 2024 #55, #59',
    stem: 'Which join automatically matches common attributes and eliminates the duplicate common column from the result?',
    options: { a: 'Theta Join', b: 'Equi-Join', c: 'Natural Join', d: 'Cartesian Product' },
    correct: 'c',
    explanation: 'Review #55: Equi-join keeps both common columns; Natural Join removes the duplicate common column.',
    urdu_answer: 'Natural Join مشترکہ کالم کی ڈپلیکیشن ختم کر دیتا ہے جبکہ Equi-Join دونوں رکھتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Spring 2024 #55, #56',
    stem: 'If Minimum Cardinality on the parent side of a relationship is 1 (mandatory), what rule applies to the Foreign Key (FK)?',
    options: { a: 'FK must be NULL', b: 'FK cannot be NULL (NOT NULL)', c: 'FK must be dropped', d: 'FK is optional' },
    correct: 'b',
    explanation: 'Review #55: Minimum cardinality = 1 means mandatory participation, so FK cannot be NULL.',
    urdu_answer: 'اگر Minimum cardinality = 1 ہو تو Foreign Key خالی (NULL) نہیں ہو سکتی۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Spring 2024 #55, #56',
    stem: 'If Minimum Cardinality on the parent side of a relationship is 0 (optional), what rule applies to the Foreign Key (FK)?',
    options: { a: 'FK can be NULL', b: 'FK cannot be NULL', c: 'FK must equal Primary Key', d: 'FK becomes a Super Key' },
    correct: 'a',
    explanation: 'Review #55: Minimum cardinality = 0 means optional participation, so FK may be NULL.',
    urdu_answer: 'اگر Minimum cardinality = 0 ہو تو Foreign Key کی قدر NULL ہو سکتی ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'mcq', marks: 1, time_minutes: 1,
    source_refs: 'Spring 2024 #57',
    stem: 'In Relational Algebra Cartesian Product, is A x B generally equal to B x A?',
    options: {
      a: 'Yes, always equal',
      b: 'No, column/attribute order differs (unless A = B or one is empty)',
      c: 'Yes, if both have the same degree',
      d: 'Only for numeric relations'
    },
    correct: 'b',
    explanation: 'Review #57: A x B != B x A in general because the order of attributes/columns differs.',
    urdu_answer: 'عموماً A x B اور B x A برابر نہیں ہوتے کیونکہ کالمز کی ترتیب بدل جاتی ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'Spring 2024 #55, #59',
    stem: 'Give a 1-line difference between Equi-Join and Natural Join, and between Derived and Stored attributes.',
    correct: `<ul>
  <li><strong>Equi-Join vs. Natural Join:</strong> Equi-Join retains both duplicate common columns; Natural Join removes the duplicate common column.</li>
  <li><strong>Derived vs. Stored Attribute:</strong> Stored attributes are saved directly in the DB (e.g., <em>DOB</em>); Derived attributes are computed from stored ones (e.g., <em>Age</em>).</li>
</ul>`,
    explanation: 'Reviews #55, #59.',
    urdu_answer: 'Equi-Join میں مشترک کالم دو بار آتا ہے، Natural Join میں ایک بار۔ Stored محفوظ ہوتا ہے (DOB)، Derived اس سے نکالا جاتا ہے (Age)۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'Spring 2024 #55',
    stem: 'How does Minimum Cardinality (0 vs. 1) affect a Foreign Key (FK)?',
    correct: `<ul>
  <li><strong>Min Cardinality = 0 (Optional):</strong> Foreign Key <strong>can be NULL</strong>.</li>
  <li><strong>Min Cardinality = 1 (Mandatory):</strong> Foreign Key <strong>cannot be NULL</strong> (must reference a valid parent row).</li>
</ul>`,
    explanation: 'Review #55.',
    urdu_answer: 'Minimum Cardinality = 0 ہو تو FK میں NULL آ سکتا ہے؛ 1 ہو تو FK میں NULL نہیں آ سکتا۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'Spring 2024 #64',
    stem: 'Differentiate between Entity Integrity and Referential Integrity constraints.',
    correct: `<ul>
  <li><strong>Entity Integrity:</strong> No attribute of a <strong>Primary Key</strong> can be NULL.</li>
  <li><strong>Referential Integrity:</strong> A <strong>Foreign Key</strong> value must either match an existing Primary Key in the referenced table or be NULL.</li>
</ul>`,
    explanation: 'Review #64 (p. 134).',
    urdu_answer: 'Entity Integrity: پرائمری کی NULL نہیں ہو سکتی۔ Referential Integrity: فارن کی یا تو پیرنٹ پرائمری کی سے میچ کرے یا NULL ہو۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'Spring 2024 #64',
    stem: 'Match these labels correctly: Entity Name, Entity Set, Entity Instance for (Mr. Ahmed, Employee, All VU departments).',
    correct: `<ul>
  <li><strong>Entity Name / Type:</strong> Employee (or Department)</li>
  <li><strong>Entity Instance:</strong> Mr. Ahmed</li>
  <li><strong>Entity Set:</strong> All VU departments (collection of entity instances)</li>
</ul>`,
    explanation: 'Review #64 Q3.',
    urdu_answer: 'Entity Name: Employee؛ Entity Instance: Mr. Ahmed؛ Entity Set: All VU departments۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'Spring 2024 #54, #61',
    stem: 'Define Set Difference (A - B) and Natural Join (Customer ⋈ Product/Order) in Relational Algebra.',
    correct: `<ul>
  <li><strong>Set Difference (A &minus; B):</strong> Returns tuples present in <strong>A</strong> that are <strong>not</strong> in <strong>B</strong> (requires union-compatible relations).</li>
  <li><strong>Natural Join (Customer &bowtie; Order):</strong> Matches rows where <code>Customer.CustID = Order.CustID</code> and keeps <code>CustID</code> only once.</li>
</ul>`,
    explanation: 'Reviews #54, #61.',
    urdu_answer: 'Set Difference (A - B) وہ قطاریں دیتا ہے جو A میں ہوں مگر B میں نہ ہوں۔ Natural Join مشترک کالم پر میچ کر کے ڈپلیکیٹ کالم ہٹا دیتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'short', marks: 3, time_minutes: 3,
    source_refs: 'Spring 2024 #60',
    stem: 'State 2 differences between Primary Key and Alternate Key, and name 5 advantages of DBMS over a traditional file system.',
    correct: `<p><strong>Primary vs. Alternate Key:</strong></p>
<ul>
  <li>Primary Key is the chosen identifier (unique &amp; NOT NULL); Alternate Key is an unchosen candidate key.</li>
  <li>A table has only <strong>1</strong> Primary Key, but can have multiple Alternate Keys.</li>
</ul>
<p><strong>5 DBMS Advantages:</strong> Reduced redundancy, Data sharing, Data integrity/consistency, Security/access control, Backup &amp; recovery.</p>`,
    explanation: 'Review #60.',
    urdu_answer: 'پرائمری کی منتخب شناخت ہے (صرف 1) جبکہ آلٹرنیٹ کی باقی کینڈیڈیٹ کلیدیں ہیں۔ DBMS فوائد: کم ڈپلیکیشن، ڈیٹا شیئرنگ، انٹیگریٹی، سکیورٹی، اور ریکوری۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'Spring 2024 #57',
    stem: 'Given A = {1, 2} and B = {a, b}, find: (a) A x B, (b) B x A, and (c) Can A x B = B x A?',
    correct: `<ul>
  <li><strong>(a) A &times; B:</strong> <code>{(1, a), (1, b), (2, a), (2, b)}</code></li>
  <li><strong>(b) B &times; A:</strong> <code>{(a, 1), (a, 2), (b, 1), (b, 2)}</code></li>
  <li><strong>(c) Can A &times; B = B &times; A?</strong> <strong>No</strong> (unless A = B or one set is empty), because ordered pairs/column positions differ.</li>
</ul>`,
    explanation: 'Review #57 Long Q2.',
    urdu_answer: 'A × B = {(1,a),(1,b),(2,a),(2,b)} اور B × A = {(a,1),(a,2),(b,1),(b,2)}۔ یہ برابر نہیں ہیں کیونکہ ترتیب مختلف ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'Spring 2024 #62, #64',
    stem: 'Define Degree and Cardinality of a table, and match DFD symbols: Process, Collector, Separator, Ring Sum (⊕), and AND (*).',
    correct: `<p><strong>Degree vs. Cardinality:</strong> <strong>Degree</strong> = number of columns/attributes; <strong>Cardinality</strong> = number of rows/tuples.</p>
<ul>
  <li><strong>Process:</strong> Rounded rectangle/circle (transforms data).</li>
  <li><strong>Collector:</strong> Multiple incoming flows merge into one flow.</li>
  <li><strong>Separator:</strong> One incoming flow splits into multiple flows.</li>
  <li><strong>Ring Sum (&oplus;):</strong> Exclusive-OR (either one flow OR the other, not both).</li>
  <li><strong>AND (*):</strong> Both/all data flows occur together.</li>
</ul>`,
    explanation: 'Reviews #62, #64 Q5.',
    urdu_answer: 'Degree: کالمز کی تعداد؛ Cardinality: قطاروں کی تعداد۔ Collector بہاؤ کو ملاتا ہے، Separator تقسیم کرتا ہے، Ring Sum (⊕) یا (OR) اور AND (*) دونوں کو ظاہر کرتا ہے۔'
  },
  {
    exam_term: 'midterm', term_group: 'spring-2024-midterm', type: 'long', marks: 5, time_minutes: 5,
    source_refs: 'Spring 2024 #66, #67',
    stem: 'Outline a Context-Level DFD for a Video-Sharing Website (Chefs upload videos, Viewers watch/upload, Admin has full control) and state 5 True/False facts about Traditional File Systems.',
    correct: `<p><strong>1. Video-Sharing Context DFD:</strong></p>
<ul>
  <li><em>Chef</em> &rarr; (Recipe Videos) &rarr; <strong>[0. Video-Sharing System]</strong></li>
  <li><em>Viewer</em> &harr; (Upload Video / Watch Video) &harr; <strong>[0. Video-Sharing System]</strong></li>
  <li><em>Admin</em> &harr; (Manage Users &amp; Content / Reports) &harr; <strong>[0. Video-Sharing System]</strong></li>
</ul>
<p><strong>2. Traditional File System Facts:</strong></p>
<ul>
  <li>High data redundancy &rarr; <strong>True</strong></li>
  <li>Program-data independence &rarr; <strong>False</strong> (program-data dependent)</li>
  <li>Data inconsistency risk &rarr; <strong>True</strong></li>
  <li>Easy ad-hoc querying &rarr; <strong>False</strong></li>
  <li>Limited data sharing &rarr; <strong>True</strong></li>
</ul>`,
    explanation: 'Reviews #66, #67.',
    urdu_answer: 'Context DFD میں Chef، Viewer اور Admin تین بیرونی اینٹیٹیز ہیں۔ روایتی فائل سسٹم میں ڈپلیکیشن اور عدم مطابقت زیادہ ہوتی ہے اور ڈیٹا انڈیپنڈنس نہیں ہوتی۔'
  }
];

for (const q of questions) {
  insQ.run(
    subjectId,
    q.exam_term,
    q.term_group,
    q.type,
    q.stem,
    q.options ? JSON.stringify(q.options) : null,
    q.correct,
    q.explanation,
    q.urdu_answer,
    q.source_refs,
    q.marks,
    q.time_minutes
  );
}

console.log(`Inserted ${questions.length} generated Student Review questions for CS403.`);
