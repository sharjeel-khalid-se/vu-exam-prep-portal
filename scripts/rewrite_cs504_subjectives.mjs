import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(dbPath);

const updates = [
  // ==========================================
  // CS504 - LECTURE 1
  // ==========================================
  {
    id: 184,
    correct: `Software Engineering is a balancing act because engineers must balance conflicting constraints under limited resources:
• Cost vs. Quality
• Time-to-Market vs. Functionality
• Maintainability vs. Immediate Execution Speed`,
    urdu_answer: 'سافٹ ویئر انجینئرنگ ایک توازن کا عمل ہے جس میں محدود وسائل کے اندر لاگت، معیار، وقت، اور فعالیت جیسے متضاد تقاضوں میں توازن رکھنا پڑتا ہے۔'
  },
  {
    id: 185,
    correct: `Unlike physical engineering artifacts (bridges, buildings):
• Software is intangible and logical, not physical.
• Software does not wear out physically; it deteriorates due to change requests and complexity.
• Manufacturing cost is negligible compared to design and development cost.`,
    urdu_answer: 'روایتی انجینئرنگ کے برعکس سافٹ ویئر غیر مرئی (logical) ہوتا ہے، جسمانی طور پر گھستا نہیں بلکہ تبدیلیوں سے پیچیدہ ہوتا ہے، اور اس کی اصل لاگت ڈیزائن و ڈیولپمنٹ میں آتی ہے۔'
  },
  {
    id: 186,
    correct: `This illustrates the Law of Diminishing Returns.

Application to Software Engineering:
• Beyond an optimal point, adding more effort, resources, or time yields progressively smaller improvements in software quality or productivity.
• Pushing for perfection (zero defects) increases cost exponentially.
• Engineers aim for "good enough" quality that meets requirements within budget and schedule.`,
    urdu_answer: 'یہ قانونِ تقلیلِ حاصل (Law of Diminishing Returns) کو ظاہر کرتا ہے۔ سافٹ ویئر میں ایک حد کے بعد اضافی وقت یا وسائل لگانے سے معیار میں بہت کم بہتری آتی ہے جبکہ لاگت بہت زیادہ بڑھ جاتی ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 2
  // ==========================================
  {
    id: 193,
    correct: `The four layers of the Software Engineering Framework:
1. Quality Focus: Underlying commitment to delivering high-quality software.
2. Process: Framework that binds technology, schedules, and management together.
3. Methods: Technical "how-to" steps (analysis, design, coding, testing).
4. Tools: Automated or semi-automated support for process and methods (CASE tools, IDEs).`,
    urdu_answer: 'سافٹ ویئر انجینئرنگ فریم ورک کی چار تہیں: 1) کوالٹی فوکس، 2) پروسیس، 3) میتھڈز (تکنیکی طریقہ کار)، 4) ٹولز۔'
  },
  {
    id: 194,
    correct: `The four stages of the Software Development Loop:
1. Problem Definition: Understand the problem and gather requirements.
2. Technical Development: Design and implement the solution.
3. Solution Integration: Integrate components and deploy in the real environment.
4. Status Quo / Maintenance: Operate, support, and update when new problems arise.`,
    urdu_answer: 'سافٹ ویئر ڈیولپمنٹ لوپ کے چار مراحل: 1) مسئلے کی تعریف، 2) تکنیکی تیاری، 3) سسٹم انٹیگریشن، 4) دیکھ بھال (Maintenance)۔'
  },
  {
    id: 195,
    correct: `Major activities in the Software Construction phase:
• Detailed design and coding
• Unit testing and debugging
• Integration and system testing
• Preparing user/technical documentation`,
    urdu_answer: 'سافٹ ویئر کنسٹرکشن مرحلے کی اہم سرگرمیاں: تفصیلی ڈیزائن اور کوڈنگ، یونٹ و سسٹم ٹیسٹنگ، ڈیبگنگ، اور دستاویزات کی تیاری۔'
  },
  {
    id: 196,
    correct: `Four basic phases of software development:
1. Vision: Define project scope, high-level goals, and feasibility.
2. Definition: Gather and document detailed requirements (what to build).
3. Development: Design, code, and test the software (how to build).
4. Maintenance: Fix post-release defects, adapt to environment changes, and add enhancements.`,
    urdu_answer: 'سافٹ ویئر ڈیولپمنٹ کے چار بنیادی مراحل: 1) وژن (مقصد اور گنجائش)، 2) ڈیفینیشن (ضروریات کی تفصیل)، 3) ڈیولپمنٹ (ڈیزائن، کوڈنگ، ٹیسٹنگ)، 4) مینٹیننس (مسائل حل کرنا اور اپڈیٹس)۔'
  },
  {
    id: 197,
    correct: `Cost of Bug Fixing Across Phases:
• The cost increases exponentially at each later phase (typically 1x in requirements, ~5–10x in design/coding, and 10x–100x+ after release).

Why Early Detection is Critical:
• Fixing a requirement error early only updates a document.
• Fixing it after deployment requires reworking requirements, design, code, regression testing, and customer patches.`,
    urdu_answer: 'بگ ٹھیک کرنے کی لاگت ہر اگلے مرحلے میں کئی گنا بڑھ جاتی ہے۔ ابتدا میں غلطی پکڑنے سے صرف دستاویز بدلنی پڑتی ہے، جبکہ بعد میں ڈیزائن، کوڈ اور ٹیسٹنگ سب دہرانے پڑتے ہیں۔'
  },

  // ==========================================
  // CS504 - LECTURE 3
  // ==========================================
  {
    id: 206,
    correct: `Requirement Engineering (RE) is the systematic process of discovering, analyzing, documenting, validating, and managing software requirements.

Primary Focus:
• Defining "what" the system must do rather than "how" it will be implemented.`,
    urdu_answer: 'ریکوائرمنٹ انجینئرنگ سافٹ ویئر کی ضروریات کو دریافت کرنے، تجزیہ کرنے، دستاویزی شکل دینے اور جانچنے کا منظم عمل ہے۔ اس کا اصل مرکز یہ طے کرنا ہے کہ سسٹم کو "کیا" کرنا ہے۔'
  },
  {
    id: 207,
    correct: `Requirement gathering is critical because:
• 40–60% of software defects originate from incomplete, ambiguous, or incorrect requirements.
• Poor requirements cause rework, budget overruns, missed deadlines, and products that fail user expectations.`,
    urdu_answer: 'ضروریات جمع کرنا نہایت اہم ہے کیونکہ 40 سے 60 فیصد سافٹ ویئر نقائص ناقص یا مبہم ضروریات کی وجہ سے پیدا ہوتے ہیں، جس سے لاگت، وقت اور دوبارہ کام بڑھ جاتا ہے۔'
  },
  {
    id: 208,
    correct: `Central role of the SRD/SRS across the SDLC:
1. Contract Baseline: Establishes mutual agreement between client and developers on what will be built.
2. Design Input: Guides architects and designers on system structure.
3. Construction Reference: Provides exact specifications for programmers.
4. Testing Basis: Serves as the benchmark for test cases and acceptance testing.
5. Maintenance & Change Control: Helps evaluate impact of future change requests.`,
    urdu_answer: 'SRS/SRD پورے SDLC میں مرکزی کردار ادا کرتا ہے: کلائنٹ اور ڈیولپر کے درمیان معاہدہ، ڈیزائن اور کوڈنگ کی بنیاد، ٹیسٹنگ کا معیار، اور تبدیلیوں کے انتظام کا حوالہ فراہم کرتا ہے۔'
  },
  {
    id: 209,
    correct: `Fred Brooks' Perspective:
"The hardest single part of building a software system is deciding precisely what to build." No other part causes as much damage if done wrong or is harder to fix later.

Why Deciding What to Build is Hardest:
• Clients often lack technical clarity or complete knowledge of their own needs.
• Stakeholders hold conflicting views and changing business needs.
• Ambiguous natural language leads to misunderstandings between users and developers.`,
    urdu_answer: 'فریڈ بروکس کے مطابق سافٹ ویئر بنانے کا سب سے مشکل حصہ بالکل درست طور پر یہ طے کرنا ہے کہ "کیا بنانا ہے"، کیونکہ صارفین اکثر اپنی ضروریات واضح بیان نہیں کر پاتے اور ضروریات بدلتی رہتی ہیں۔'
  },

  // ==========================================
  // CS504 - LECTURE 4
  // ==========================================
  {
    id: 305,
    correct: `• Functional Requirements: Describe specific behaviors, services, or tasks the system must perform. Example: A word processor must highlight misspelled words.
• Non-Functional Requirements: Specify quality attributes and constraints on the system. Example: Spell check must complete within 2 seconds.`,
    urdu_answer: 'فنکشنل ضروریات بتاتی ہیں کہ سسٹم کیا کام کرے گا (مثلاً غلط ہجے نمایاں کرنا)، جبکہ نان فنکشنل ضروریات معیار اور پابندیاں بتاتی ہیں (مثلاً 2 سیکنڈ میں رزلٹ دینا)۔'
  },
  {
    id: 306,
    correct: `Four characteristics of a good Requirement Statement:
1. Complete (contains all necessary details)
2. Consistent (no internal contradictions)
3. Unambiguous (only one clear interpretation)
4. Verifiable / Testable (can be checked objectively)`,
    urdu_answer: 'اچھے ریکوائرمنٹ اسٹیٹمنٹ کی چار خوبیاں: مکمل (Complete)، ہم آہنگ (Consistent)، غیر مبہم (Unambiguous)، اور قابلِ تصدیق (Verifiable) ہونا۔'
  },
  {
    id: 307,
    correct: `Stakeholders are individuals, groups, or organizations actively involved in the project or affected by its outcome (e.g., customers, end users, managers, developers).

Importance:
• Ensures no critical requirements or constraints are missed and helps resolve conflicting expectations early.`,
    urdu_answer: 'اسٹیک ہولڈرز وہ تمام افراد یا ادارے ہیں جو سسٹم سے متاثر ہوتے ہیں یا اس میں شامل ہوتے ہیں (مثلاً صارفین، مالکان، ڈیولپرز)۔ سب کی شناخت ضروری ہے تاکہ کوئی اہم ضرورت رہ نہ جائے۔'
  },
  {
    id: 308,
    correct: `Four levels of requirements (Word Processor / Spell Checker example):
1. Business Requirements: High-level organizational goals (e.g., increase market share by offering built-in error checking).
2. User Requirements: Tasks users want to perform (e.g., user wants to find and fix spelling mistakes quickly).
3. Functional Requirements: Specific system behavior (e.g., highlight misspelled words in red and suggest replacements).
4. Non-Functional Requirements: Quality constraints (e.g., memory footprint < 50 MB, check 10 pages in < 1 second).`,
    urdu_answer: 'ضروریات کی چار سطحیں: 1) بزنس ضروریات (ادارہ جاتی ہدف)، 2) یوزر ضروریات (صارف کے کام)، 3) فنکشنل ضروریات (سسٹم کے افعال)، 4) نان فنکشنل ضروریات (رفتار، میموری جیسی پابندیاں)۔'
  },
  {
    id: 309,
    correct: `Comparison:
• Requirement Statement (Definition): High-level, user-oriented summary of what the system should do, written in plain language for customers/management.
• Requirement Specification (SRS): Detailed, precise technical breakdown of requirements for developers and testers.

Characteristics of a Quality Requirement Statement:
• Correct, Complete, Unambiguous, Consistent, Verifiable, Modifiable, and Traceable.`,
    urdu_answer: 'ریکوائرمنٹ اسٹیٹمنٹ صارفین کے لیے سادہ زبان میں سسٹم کا خلاصہ ہوتا ہے، جبکہ ریکوائرمنٹ اسپیسیفیکیشن (SRS) ڈیولپرز کے لیے تفصیلی تکنیکی دستاویز ہے۔ اس میں وضاحت، تکمیل، ہم آہنگی اور تصدیق کی خوبیاں ہونی چاہئیں۔'
  },

  // ==========================================
  // CS504 - LECTURE 5
  // ==========================================
  {
    id: 615,
    correct: `A Context Diagram is a top-level visual model that shows the system as a single process interacting with external entities and major data flows.

Main Purpose:
• Defines the system boundary—clearly separating what lies inside the system from outside external actors.`,
    urdu_answer: 'کانٹیکسٹ ڈایاگرام ایک اعلیٰ سطحی تصویر ہے جو پورے سسٹم کو ایک اکائی کے طور پر بیرونی صارفین اور ڈیٹا فلو کے ساتھ دکھاتی ہے۔ اس کا اصل مقصد سسٹم کی حد (System Boundary) واضح کرنا ہے۔'
  },
  {
    id: 616,
    correct: `Requirement Traceability is the ability to link and track each requirement backward to its origin (business need/stakeholder) and forward to design, code, and test cases.

Importance for Change Requests:
• Helps perform impact analysis so teams immediately know which modules, code, and tests will be affected by a proposed change.`,
    urdu_answer: 'ریکوائرمنٹ ٹریسیبلٹی ہر ضرورت کو اس کے ماخذ سے لے کر ڈیزائن، کوڈ اور ٹیسٹ تک ٹریک کرنے کی صلاحیت ہے۔ تبدیلی آنے پر اس سے فوری پتا چلتا ہے کہ کون سے حصے متاثر ہوں گے۔'
  },
  {
    id: 617,
    correct: `System Boundary is the conceptual line separating the automated software system from its external environment (users, hardware, other systems).

How It Is Established:
• By identifying all external entities and deciding which tasks are performed by the software (inside) versus external actors (outside), typically shown in a Context Diagram.`,
    urdu_answer: 'سسٹم باؤنڈری وہ فرضی حد ہے جو سافٹ ویئر کو بیرونی ماحول (صارفین اور دیگر سسٹمز) سے الگ کرتی ہے۔ یہ طے کر کے بنائی جاتی ہے کہ کون سا کام سسٹم کے اندر ہوگا اور کون سا باہر۔'
  },
  {
    id: 618,
    correct: `Why Domain Understanding is Essential:
• Prevents misinterpreting business rules, workflows, and hidden constraints.
• Enables effective communication with clients and realistic feasibility checks.

Domain Gathering Techniques:
• Studying existing documentation, forms, and reports.
• Conducting stakeholder interviews, workshops, and workplace observation.

Bridging the Terminology Gap:
• Create a shared Domain Glossary / Data Dictionary defining business terms in plain language used consistently by both clients and developers.`,
    urdu_answer: 'بزنس ڈومین کو سمجھنا غلط فہمیوں سے بچاتا اور درست ضروریات طے کرنے میں مدد دیتا ہے۔ اسے دستاویزات کے مطالعے، انٹرویوز اور مشاہدے سے سمجھا جاتا ہے، جبکہ اصطلاحات کا فرق ختم کرنے کے لیے ایک مشترکہ گلاسری بنائی جاتی ہے۔'
  },
  {
    id: 619,
    correct: `Document & Diagram Relationship:
1. Business Requirements & Vision/Scope define high-level business goals, project boundaries, and constraints.
2. Context Diagram visually depicts the system boundary and external interactions based on the Vision/Scope.
3. SRS (Software Requirement Specification) elaborates the Vision/Scope into detailed functional and non-functional requirements.

Resolving Conflicting Requirements:
• Prioritize by business value and project scope.
• Negotiate compromises with stakeholders via requirement workshops/reviews.
• Escalate unresolved conflicts to the project sponsor or product owner for final decision.`,
    urdu_answer: 'بزنس ضروریات اور وژن دستاویز ہدف اور حدود طے کرتی ہیں، کانٹیکسٹ ڈایاگرام بیرونی حدود دکھاتا ہے، اور SRS ان کی تفصیل بیان کرتا ہے۔ متضاد ضروریات کو ترجیحات، اسٹیک ہولڈرز سے مشاورت، اور ضرورت پڑنے پر پروجیکٹ اسپانسر کے حتمی فیصلے سے حل کیا جاتا ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 6
  // ==========================================
  {
    id: 628,
    correct: `An Elaborated Use Case is a detailed textual description specifying the step-by-step interaction between actors and the system for a use case.

Main Components:
• Use Case Name & Actors
• Preconditions & Postconditions
• Main Success Scenario (Normal Flow)
• Alternative / Exception Flows`,
    urdu_answer: 'ایلیبوریٹڈ یوز کیس کسی کام کی تفصیلی تحریری وضاحت ہے۔ اس کے اہم اجزاء: نام اور ایکٹرز، پری/پوسٹ کنڈیشنز، نارمل فلو، اور متبادل/استثنائی راستے۔'
  },
  {
    id: 629,
    correct: `• «include» (uses): Mandatory behavior—the base use case always invokes the included use case (e.g., Checkout «include» Verify User).
• «extend»: Optional or conditional behavior—the extending use case adds behavior only under specific conditions (e.g., Apply Discount «extend» Checkout).`,
    urdu_answer: 'uses/include لازمی حصے کو ظاہر کرتا ہے جو ہر بار چلتا ہے، جبکہ extends اختیاری یا مشروط اضافی عمل کو ظاہر کرتا ہے جو صرف خاص صورت میں چلتا ہے۔'
  },
  {
    id: 630,
    correct: `Major steps to build a Use Case Model:
1. Identify system boundaries and Actors.
2. Identify Use Cases (goals each actor achieves with the system).
3. Draw the Use Case Diagram showing actors, use cases, and relationships.
4. Write detailed Use Case descriptions (normal and alternative flows).`,
    urdu_answer: 'یوز کیس ماڈل بنانے کے اہم مراحل: 1) سسٹم کی حد اور ایکٹرز کی شناخت، 2) یوز کیسز کی شناخت، 3) یوز کیس ڈایاگرام بنانا، 4) تفصیلی فلو لکھنا۔'
  },
  {
    id: 631,
    correct: `Automated Library Management System:
• System Boundary: Library Software System (excludes physical books and human staff outside software interaction).
• Actors: Member (Student/Faculty), Librarian, Library Database/Email Service.
• Core Use Cases:
  - Search Book
  - Issue Book / Return Book (Librarian)
  - Reserve Book (Member)
  - Manage Catalog & Members (Librarian)
• Relationships:
  - Issue Book «include» Verify Membership (mandatory check).
  - Return Book «extend» Calculate Fine (only if book is overdue).`,
    urdu_answer: 'لائبریری سسٹم میں ایکٹرز (ممبر، لائبریرین)، سسٹم باؤنڈری (لائبریری سافٹ ویئر)، اور اہم یوز کیسز (کتاب تلاش کرنا، ایشو/واپس کرنا، ریزرو کرنا) شامل ہیں۔ Issue Book میں Verify Membership بطور uses/include اور Return Book میں Calculate Fine بطور extend استعمال ہوتا ہے۔'
  },
  {
    id: 632,
    correct: `Actor Generalization (Inheritance) models a parent-child ("is-a") relationship between a general base actor and specialized sub-actors, shown by a solid line with a hollow triangle pointing to the parent.

Effect on Use Case Availability:
• Sub-actors inherit all use cases associated with the base actor, plus they can participate in their own specialized use cases.

Example:
• Base Actor: Customer -> Sub-actors: Individual Customer, Corporate Customer (both inherit "Place Order", while Corporate Customer may also access "Bulk Billing").
• Base Actor: User -> Sub-actors: Student, Faculty (both inherit "Search Catalog"; Faculty additionally has "Reserve Course Material").`,
    urdu_answer: 'ایکٹر جنرلائزیشن وراثت (Inheritance) دکھاتی ہے جہاں ذیلی ایکٹرز (جیسے Student اور Faculty) بنیادی ایکٹر (User) کے تمام یوز کیسز خودکار طریقے سے حاصل کر لیتے ہیں اور اپنے اضافی یوز کیسز بھی استعمال کر سکتے ہیں۔'
  },

  // ==========================================
  // CS504 - LECTURE 7
  // ==========================================
  {
    id: 642,
    correct: `Source and Sink Analysis tracks every external input (source) and external output (sink) across a DFD to verify flow completeness.

Role in Requirement Analysis:
• Detects missing inputs/outputs, unused data (dead ends), fabricated outputs (miracles), and redundant requirements.`,
    urdu_answer: 'سورس اینڈ سنک اینالیسس DFD میں ہر ان پٹ اور آؤٹ پٹ کو ٹریک کر کے چیک کرتا ہے کہ آیا کوئی ضرورت نامکمل، غیر ضروری یا گم تو نہیں ہے۔'
  },
  {
    id: 643,
    correct: `• Data Flow Diagram (DFD): Models how data flows and transforms through processes; processes can run concurrently; no control/loop logic shown.
• Flow Chart: Models sequential control flow (steps, decisions, loops) showing the exact execution order of a program.`,
    urdu_answer: 'DFD یہ دکھاتا ہے کہ سسٹم میں ڈیٹا کہاں سے آتا اور بدلتا ہے (متوازی کام دکھا سکتا ہے)، جبکہ فلو چارٹ پروگرام کے چلنے کی ترتیب، شرائط اور لوپس کو ظاہر کرتا ہے۔'
  },
  {
    id: 644,
    correct: `• Miracle Process: A process that produces output data flows without receiving any input data flows (outputs created from nothing).
• Black Hole: A process that receives input data flows but produces no output data flows (data disappears inside).`,
    urdu_answer: 'معجزہ (Miracle) وہ پروسیس ہے جو بغیر کسی ان پٹ کے آؤٹ پٹ دے، اور بلیک ہول (Black Hole) وہ پروسیس ہے جو ان پٹ لے مگر کوئی آؤٹ پٹ نہ دے۔'
  },
  {
    id: 645,
    correct: `Illegal Data Flows in DFDs:
1. External Entity to External Entity
2. External Entity directly to Data Store
3. Data Store directly to External Entity
4. Data Store directly to Data Store

Why Direct Communication is Prohibited:
• Every DFD interaction must be transformed or controlled by a Process.
• Two external entities communicating bypass the system completely (outside system scope).
• Direct Entity-to-Data Store flows bypass validation, security, and processing rules.`,
    urdu_answer: 'DFD میں غیر قانونی ڈیٹا فلو: بیرونی اینٹیٹی سے بیرونی اینٹیٹی، اینٹیٹی سے براہِ راست ڈیٹا اسٹور، اور ڈیٹا اسٹور سے ڈیٹا اسٹور۔ اس کی ممانعت اس لیے ہے کہ ہر ڈیٹا فلو لازماً کسی پروسیس سے گزرنا چاہیے تاکہ سسٹم کے دائرہ کار، تصدیق اور کنٹرول برقرار رہیں۔'
  },
  {
    id: 646,
    correct: `Detecting Defects via Source and Sink Analysis:
1. Trace all inputs from Sources (external entities) to confirm they reach a valid process and produce useful outputs.
2. Trace all outputs at Sinks back to required inputs/data stores to verify every output can actually be generated.

Step-by-Step Correction:
• Illegal Connections (Entity-Entity, Entity-Store, Store-Store): Insert an intermediate Process to read, validate, and route the data.
• Miracle Process (output with no input): Add the missing input data flow from an external entity or data store.
• Black Hole (input with no output): Connect the missing output flow to an external sink or data store (or remove the unused input).`,
    urdu_answer: 'سورس اینڈ سنک تجزیے میں تمام ان پٹس اور آؤٹ پٹس کو شروع سے آخر تک ٹریس کیا جاتا ہے۔ غیر قانونی رابطوں کے درمیان پروسیس لگایا جاتا ہے، معجزہ پروسیس کو گمشدہ ان پٹ دی جاتی ہے، اور بلیک ہول پروسیس سے آؤٹ پٹ جوڑا جاتا ہے یا غیر ضروری ان پٹ ہٹائی جاتی ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 8
  // ==========================================
  {
    id: 655,
    correct: `DFD Leveling is decomposing a high-level DFD process into increasingly detailed sub-diagrams (Level 0 -> Level 1 -> Level 2).

Why We Level DFDs:
• Keeps diagrams readable and manageable instead of crowding hundreds of processes and flows onto one huge diagram.`,
    urdu_answer: 'DFD لیولنگ بڑے پروسیس کو مزید چھوٹی اور تفصیلی سطحوں (لیول 0، 1، 2) میں تقسیم کرنے کا عمل ہے تاکہ ڈایاگرام سادہ اور سمجھنے میں آسان رہے۔'
  },
  {
    id: 656,
    correct: `Inter-level Consistency (Balancing) means the net inputs and outputs of a parent process must exactly match the external inputs and outputs of its child DFD.

Error When New Entity Appears in Level-1:
• It causes an unbalanced DFD (inter-level inconsistency), meaning either the Level-0 Context Diagram is missing an external entity or Level-1 includes an out-of-scope entity.`,
    urdu_answer: 'انٹر لیول کنسسٹینسی کا مطلب ہے کہ بالائی پروسیس کے ان پٹس اور آؤٹ پٹس اس کے ذیلی لیول سے مکمل طور پر مطابقت رکھیں۔ اگر لیول-1 میں کوئی نئی بیرونی اینٹیٹی آ جائے تو ڈایاگرام غیر متوازن (Unbalanced) ہو جاتا ہے۔'
  },
  {
    id: 657,
    correct: `A Data Dictionary is a centralized repository storing exact definitions, formats, structures, and meanings of all data flows and data stores in a DFD.

Role:
• Eliminates ambiguity in DFD labels by precisely defining every composite data element (e.g., Patient_Record = Name + ID + Age).`,
    urdu_answer: 'ڈیٹا ڈکشنری تمام ڈیٹا فلو اور ڈیٹا اسٹورز کی درست ساخت اور تفصیل محفوظ رکھنے کا مرکزی ریکارڈ ہے، جو DFD میں استعمال ہونے والے ناموں کا ابہام ختم کرتی ہے۔'
  },
  {
    id: 658,
    correct: `DFD Levels Explained (Patient Monitoring System):
• Level-0 (Context Diagram): Shows the entire system as Process 0 interacting with External Entities (e.g., Patient Sensors -> Vital Signs -> System -> Alerts -> Nurse).
• Level-1 DFD: Breaks Process 0 into major subsystems (e.g., 1. Read Vitals, 2. Check Thresholds, 3. Trigger Alarms, plus Data Stores like Patient Thresholds).
• Level-2 DFD: Further decomposes a single Level-1 process (e.g., Process 2 -> 2.1 Compare Heart Rate, 2.2 Compare Blood Pressure, 2.3 Log Anomaly).

Decomposition Rule:
• Every incoming and outgoing data flow of the parent process must remain identical in name and count on its child diagram.`,
    urdu_answer: 'لیول-0 پورے سسٹم کو ایک پروسیس کے طور پر بیرونی اینٹیٹیز کے ساتھ دکھاتا ہے۔ لیول-1 اسے اہم ذیلی پروسیسز میں تقسیم کرتا ہے، اور لیول-2 کسی ایک پروسیس کی مزید تفصیل بیان کرتا ہے جبکہ والد پروسیس کے تمام ان پٹس اور آؤٹ پٹس برقرار رہتے ہیں۔'
  },
  {
    id: 659,
    correct: `Causes of Inter-level Inconsistency:
• Adding or deleting data flows in Level-1 that do not appear in Level-0.
• Introducing a new External Entity in Level-1 missing from the Context Diagram.
• Renaming data flows across levels without mapping them in the Data Dictionary.

Rules to Keep DFD Levels Balanced:
1. All external entities and boundary data flows in Level-1 must match Level-0 exactly.
2. A child diagram cannot invent new external inputs or outputs not present on its parent process.
3. Internal data stores may appear in lower levels, but external boundary flows must stay conserved.`,
    urdu_answer: 'لیول 0 اور لیول 1 میں عدم توازن تب آتا ہے جب ذیلی لیول میں نئی بیرونی اینٹیٹی یا نیا ڈیٹا فلو شامل کر دیا جائے یا نام بدل دیا جائے۔ توازن برقرار رکھنے کے لیے والد اور ذیلی لیول کے بیرونی ان پٹس، آؤٹ پٹس اور اینٹیٹیز کا یکساں ہونا لازمی ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 9
  // ==========================================
  {
    id: 682,
    correct: `Three transactional function types in Function Point Analysis (FPA):
1. External Input (EI): Processes data entering from outside the boundary to maintain internal data (ILFs).
2. External Output (EO): Sends processed/derived data outside the boundary using calculations or updates.
3. External Inquiry (EQ): Retrieves and displays stored data without calculations or altering internal files.`,
    urdu_answer: 'FPA کے تین ٹرانزیکشنل فنکشنز: 1) EI (باہر سے ڈیٹا لے کر محفوظ کرنا)، 2) EO (حساب کتاب کر کے نتیجہ باہر بھیجنا)، 3) EQ (بغیر تبدیلی یا حساب کے صرف ڈیٹا تلاش کر کے دکھانا)۔'
  },
  {
    id: 683,
    correct: `• External Output (EO): Primary intent is presenting information using mathematical formulas, derived data, or updating an ILF (e.g., generating a monthly salary report with tax deductions).
• External Inquiry (EQ): Primary intent is simple data retrieval and display with NO calculations, NO derived data, and NO ILF updates (e.g., viewing an employee's profile).`,
    urdu_answer: 'EO میں ڈیٹا دکھانے کے لیے فارمولے، حساب کتاب یا فائل اپڈیٹ شامل ہوتا ہے، جبکہ EQ میں بغیر کسی حساب کتاب یا تبدیلی کے صرف محفوظ شدہ ڈیٹا دکھایا جاتا ہے۔'
  },
  {
    id: 684,
    correct: `External Input (EI) is an elementary process that receives data or control information from outside the system boundary.

Primary Intent:
• To maintain one or more Internal Logical Files (ILFs) or alter system behavior.

Examples:
1. Adding a new student record.
2. Updating a customer's shipping address.`,
    urdu_answer: 'ایکسٹرنل ان پٹ (EI) باہر سے ڈیٹا حاصل کر کے سسٹم کی اندرونی فائلوں (ILFs) میں محفوظ یا اپڈیٹ کرتا ہے۔ مثالیں: نیا طالب علم درج کرنا، صارف کا پتہ اپڈیٹ کرنا۔'
  },
  {
    id: 685,
    correct: `Transactional Function Types Comparison:
1. External Input (EI)
   • Direction: Outside -> Inside
   • Primary Intent: Maintain ILFs (Add/Update/Delete) or alter system control
   • Calculations/ILF Update: May calculate; alters ILF data
2. External Output (EO)
   • Direction: Inside -> Outside
   • Primary Intent: Present derived information using processing logic
   • Calculations/ILF Update: Requires formulas, derived data, or updates ILFs
3. External Inquiry (EQ)
   • Direction: Outside request -> Inside lookup -> Outside display
   • Primary Intent: Retrieve and display existing stored data
   • Calculations/ILF Update: No mathematical calculations, no derived data, no ILF updates

Role of Primary Intent (PI):
• PI identifies the main purpose of an elementary process (maintaining data = EI, computing/deriving output = EO, simple lookup = EQ).`,
    urdu_answer: 'پرائمری انٹینٹ (PI) عمل کا بنیادی مقصد طے کرتا ہے: اگر مقصد ڈیٹا محفوظ/تبدیل کرنا ہو تو EI، اگر حساب یا اخذ شدہ معلومات دکھانا ہو تو EO، اور اگر بغیر حساب کے صرف ریکارڈ تلاش کر کے دکھانا ہو تو EQ ہوتا ہے۔'
  },
  {
    id: 686,
    correct: `1. Add New Customer Profile -> EI
   Reason: Accepts external input to create/maintain a record in an Internal Logical File (ILF).
2. Calculate Monthly Compound Interest and Print Statement -> EO
   Reason: Performs mathematical calculations to derive new interest figures and outputs a statement.
3. Search Product Price by SKU Code -> EQ
   Reason: Simple retrieval and display of stored data without calculations or ILF modification.
4. Update Employee Salary Structure -> EI
   Reason: Accepts external updates to modify existing stored data in an ILF.
5. Generate Sales Performance Trend Graph with Quarterly Projections -> EO
   Reason: Processes historical data with formulas/projections to output derived analytical information.`,
    urdu_answer: '1) Add Customer: EI (نیا ریکارڈ محفوظ کرنا)؛ 2) Compound Interest Statement: EO (حساب کتاب سے نتیجہ نکالنا)؛ 3) Search Product Price: EQ (صرف ڈیٹا دکھانا)؛ 4) Update Salary: EI (موجودہ ڈیٹا تبدیل کرنا)؛ 5) Sales Trend Graph: EO (تجزیاتی حسابات دکھانا)۔'
  },

  // ==========================================
  // CS504 - LECTURE 10
  // ==========================================
  {
    id: 816,
    correct: `Three key motivations for User Interface (GUI) Design:
1. Better Communication: Visual screens help users see and validate system concepts clearly.
2. Early Requirement Clarification: Uncovers missing workflows and usability expectations early.
3. Improved Usability & Acceptance: Ensures the system matches real user habits and reduces training effort.`,
    urdu_answer: 'GUI ڈیزائن کے تین اہم محرکات: صارف کے ساتھ بہتر ابلاغ، ضروریات کی بروقت وضاحت، اور سسٹم کے استعمال میں آسانی (Usability)۔'
  },
  {
    id: 817,
    correct: `A Prototype is a partial, working mock-up or preliminary version of a system built quickly to demonstrate behavior and interfaces.

Two Reasons to Choose Prototyping:
1. Clarifies vague, incomplete, or ambiguous requirements through user feedback.
2. Helps evaluate technical feasibility and catch UI/workflow issues before costly full development.`,
    urdu_answer: 'پروٹوٹائپ سسٹم کا ایک ابتدائی اور عارضی نمونہ ہوتا ہے۔ اس کے دو بڑے فائدے: مبہم ضروریات کی وضاحت اور اصل ڈیولپمنٹ سے پہلے ڈیزائن و فنی امکان کی جانچ۔'
  },
  {
    id: 818,
    correct: `Pitfalls of putting detailed GUIs in the SRS:
1. Premature Design Focus: Shifts attention from "what" (analysis) to "how" (design).
2. Distracts Clients: Stakeholders focus on colors/layouts instead of core business logic.
3. High Maintenance Effort: Small requirement changes force frequent rework of screen mockups.
4. Limits Designer Creativity: Locks UI developers into suboptimal early sketches.`,
    urdu_answer: 'SRS میں تفصیلی GUI شامل کرنے کے نقصانات: توجہ "کیا بنانا ہے" سے ہٹ کر "کیسے بنانا ہے" پر چلی جاتی ہے، کلائنٹ رنگ و ڈیزائن میں الجھ جاتا ہے، اور تبدیلیوں پر دستاویز اپڈیٹ کرنا مشکل ہو جاتا ہے۔'
  },
  {
    id: 819,
    correct: `Yes, putting detailed GUI design into the SRS is controversial because it mixes analysis ("what") with design ("how").

Pros of GUI Sketches in SRS:
• Helps non-technical users visualize abstract text requirements.
• Uncovers missing fields, validations, and workflow gaps early.

Cons of GUI Sketches in SRS:
• Shifts focus from business requirements to cosmetic screen details.
• Restricts UI designers from choosing better interface patterns later.
• Increases documentation cost whenever screens change.`,
    urdu_answer: 'جی ہاں، SRS میں GUI شامل کرنا متنازعہ ہے کیونکہ یہ تجزیہ اور ڈیزائن کو خلط ملط کر دیتا ہے۔ فوائد: صارف سسٹم کو بہتر سمجھ پاتا ہے اور گمشدہ فیلڈز سامنے آتی ہیں۔ نقصانات: اصل منطق کے بجائے ظاہری ڈیزائن پر توجہ چلی جاتی ہے اور ڈیزائنرز کی آزادی محدود ہوتی ہے۔'
  },
  {
    id: 820,
    correct: `Prototyping is an iterative technique where a quick preliminary version of the system is built and reviewed with users to refine requirements.

Handling Ambiguous Requirements:
• Users interact with concrete screens/workflows instead of abstract text and immediately point out what is missing or wrong.

Why a Prototype is NOT the Real Product:
• It omits production-grade error handling, security, performance optimization, scalability, and clean architecture—turning a throwaway prototype directly into production causes severe maintenance failure.`,
    urdu_answer: 'پروٹوٹائپنگ صارفین کو سسٹم کا عارضی نمونہ دکھا کر مبہم ضروریات واضح کرنے کی تکنیک ہے۔ پروٹوٹائپ اصل سافٹ ویئر نہیں ہوتا کیونکہ اس میں سیکیورٹی، کارکردگی، ایرر ہینڈلنگ اور مضبوط آرکیٹیکچر شامل نہیں ہوتا۔'
  },

  // ==========================================
  // CS504 - LECTURE 11
  // ==========================================
  {
    id: 910,
    correct: `Abstraction is focusing on essential properties of an entity while hiding unnecessary implementation details.

How It Manages Complexity:
• Lets engineers work with high-level concepts (like a module interface) without being overwhelmed by low-level code details at the same time.`,
    urdu_answer: 'ایبسٹریکشن غیر ضروری تفصیلات چھپا کر صرف اہم خصوصیات کو سامنے لانے کا اصول ہے۔ یہ انجینئرز کو کم سطحی تفصیلات میں الجھے بغیر پیچیدہ سسٹم سنبھالنے میں مدد دیتا ہے۔'
  },
  {
    id: 911,
    correct: `Core principles that achieve Maintainability:
1. Modularity: Divides software into independent components so changes stay localized.
2. High Cohesion & Low Coupling: Keeps related logic together and minimizes dependencies between modules.
3. Abstraction & Information Hiding: Isolates implementation details so internal updates do not break other parts.`,
    urdu_answer: 'سافٹ ویئر مینٹین ایبلٹی کے اہم اصول: ماڈیولیریٹی (آزاد حصوں میں تقسیم)، ہائی کوہیژن اور لو کپلنگ (کم باہمی انحصار)، اور ایبسٹریکشن/انفارمیشن ہائیڈنگ۔'
  },
  {
    id: 912,
    correct: `Software design qualities often trade off against one another; optimizing one parameter can degrade another.

Example Comparison:
• Embedded Control System (e.g., pacemaker or missile guidance): Prioritizes extreme speed and compact memory (efficiency), using tight hardware-specific code—even at the cost of readability and maintainability.
• Ordinary Business System (e.g., payroll or inventory): Prioritizes maintainability, modularity, and clarity so business rules can change easily—even if it uses slightly more memory or CPU.`,
    urdu_answer: 'ڈیزائن کے معیارات میں اکثر توازن (Trade-off) ہوتا ہے: ایک خوبی بڑھانے سے دوسری کم ہو سکتی ہے۔ مثلاً ایمبیڈڈ سسٹم میں رفتار اور میموری (کارکردگی) کو ترجیح دی جاتی ہے چاہے مینٹیننس مشکل ہو، جبکہ بزنس سسٹم میں آسانی سے تبدیلی (Maintainability) کو فوقیت دی جاتی ہے۔'
  },
  {
    id: 913,
    correct: `1. Separation of Concerns: Divides a complex problem into distinct independent aspects (e.g., separating UI, business logic, and database) so each is handled separately.
2. Modularity: Implements those separated concerns as discrete, self-contained modules with well-defined interfaces.
3. Abstraction: Hides internal module complexity behind simple public interfaces.

Combined Effect:
• Together they reduce complexity and produce modules with high cohesion (focused single responsibility) and low coupling (minimal interdependence).`,
    urdu_answer: 'سیپریشن آف کنسرنز مختلف پہلوؤں (UI، منطق، ڈیٹا بیس) کو الگ کرتا ہے، ماڈیولیریٹی انہیں آزاد حصوں میں بناتی ہے، اور ایبسٹریکشن اندرونی پیچیدگی چھپاتی ہے۔ ان کے مجموعے سے ہائی کوہیژن اور لو کپلنگ والا سادہ ڈیزائن بنتا ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 12
  // ==========================================
  {
    id: 921,
    correct: `• System Architecture: The finished structural organization of software components, their properties, and relationships.
• Architectural Design: The creative process of planning and creating that system architecture.`,
    urdu_answer: 'سسٹم آرکیٹیکچر سافٹ ویئر کے اجزاء کا حتمی ڈھانچہ ہے، جبکہ آرکیٹیکچرل ڈیزائن اس ڈھانچے کو تشکیل دینے کا تخلیقی عمل ہے۔'
  },
  {
    id: 922,
    correct: `Yes, architectural design is a creative process. There is no fixed mechanical formula to derive an optimal architecture; it relies on the architect's experience, trade-off judgment, and understanding of domain and quality requirements.`,
    urdu_answer: 'جی ہاں، آرکیٹیکچرل ڈیزائن ایک تخلیقی عمل ہے کیونکہ اس کا کوئی مقررہ فارمولا نہیں ہوتا بلکہ یہ آرکیٹیکٹ کے تجربے، سمجھ اور معیاری تقاضوں کے توازن پر منحصر ہوتا ہے۔'
  },
  {
    id: 923,
    correct: `Role and importance of Architectural Design:
• Establishes the high-level blueprint of components and communication before coding begins.
• Enables stakeholder communication and early trade-off analysis for quality attributes (performance, security, maintainability).
• Supports system-wide reuse across similar projects.`,
    urdu_answer: 'آرکیٹیکچرل ڈیزائن کی اہمیت: یہ سسٹم کا بنیادی نقشہ فراہم کرتا ہے، کارکردگی و سیکیورٹی جیسے معیارات کا بروقت تجزیہ ممکن بناتا ہے، اور حصوں کے دوبارہ استعمال (Reuse) میں مدد دیتا ہے۔'
  },
  {
    id: 924,
    correct: `Kruchten's 4+1 Architectural View Model:
1. Logical View: Functional structure (classes/objects); serves end-users and designers.
2. Process View: Concurrency, synchronization, and runtime performance; serves system integrators.
3. Development (Module) View: Code organization, packages, and libraries; serves programmers and managers.
4. Physical View: Mapping software onto hardware nodes and networks; serves system engineers/deployment teams.
5. Use Case (+1) View: Scenarios tying all four views together and validating requirements; serves all stakeholders.`,
    urdu_answer: 'کروچٹن کے 4+1 ماڈل کے پانچ ویوز: 1) لاجیکل ویو (فنکشنل ساخت)، 2) پروسیس ویو (متوازی عمل اور کارکردگی)، 3) ڈیولپمنٹ ویو (کوڈ کی تنظیم)، 4) فزیکل ویو (ہارڈویئر پر تنصیب)، 5) یوز کیس (+1) ویو (جو باقی چاروں کو جوڑتا اور تصدیق کرتا ہے)۔'
  },
  {
    id: 925,
    correct: `Clements' modified version organizes views around code structure, runtime concurrency, execution, and hardware mapping:
• Code View (Development/Module View): Focuses on how source code, modules, and layers are organized and coupled. It directly supports software maintainability, team coordination, and impact analysis.
• Concurrency View (Process View): Focuses on threads, processes, shared resources, and inter-process communication. It directly governs system performance, throughput, and deadlock avoidance.`,
    urdu_answer: 'کلیمینٹس کے ترمیم شدہ ماڈل میں کوڈ ویو سورس کوڈ اور ماڈیولز کی ترتیب دکھا کر مینٹیننس کو آسان بناتا ہے، جبکہ کنکرنسی ویو تھریڈز اور متوازی عمل کی منصوبہ بندی کر کے سسٹم کی رفتار اور کارکردگی کو یقینی بناتا ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 13
  // ==========================================
  {
    id: 936,
    correct: `• Thin Client: Minimal client (e.g., browser) handling only UI presentation; business logic and data processing stay on the server.
• Fat Client: Heavy client performing substantial business logic and local processing alongside UI; server mostly handles database storage.`,
    urdu_answer: 'تھن کلائنٹ صرف یوزر انٹرفیس چلاتا ہے اور باقی تمام پروسیسنگ سرور پر ہوتی ہے، جبکہ فیٹ کلائنٹ انٹرفیس کے ساتھ بزنس لاجک اور مقامی پروسیسنگ بھی خود کرتا ہے۔'
  },
  {
    id: 937,
    correct: `Zero Install Architecture runs client interfaces through standard web browsers without installing application software on user machines.

Main Advantage:
• Eliminates client-side deployment and update overhead—updating the central server updates the software for all users immediately.`,
    urdu_answer: 'زیرو انسٹال آرکیٹیکچر میں یوزر کے کمپیوٹر پر سافٹ ویئر انسٹال نہیں کرنا پڑتا بلکہ براؤزر سے چلتا ہے۔ اس کا بڑا فائدہ یہ ہے کہ صرف سرور اپڈیٹ کرنے سے سب صارفین خودکار اپڈیٹ ہو جاتے ہیں۔'
  },
  {
    id: 938,
    correct: `Pipe and Filter is a data-flow architectural style where independent processing components (Filters) transform input data streams and pass outputs through connectors (Pipes) to the next filter (e.g., Unix shell commands or compilers).`,
    urdu_answer: 'پائپ اینڈ فلٹر ایسا آرکیٹیکچرل اسٹائل ہے جس میں آزاد حصے (Filters) ڈیٹا کو تبدیل کر کے پائپس (Pipes) کے ذریعے اگلے حصے کو بھیجتے ہیں (جیسے یونیکس کمانڈز یا کمپائلر)۔'
  },
  {
    id: 939,
    correct: `Repository (Data-Centered) Model places a central shared database at the core, accessed by independent subsystems to read and write data.

Advantages:
• Efficient sharing of large data without duplication.
• Centralized backup, security, and consistency control.
• Subsystems remain independent of one another.

Disadvantages:
• Central database is a single point of failure and performance bottleneck.
• Changing the shared data schema affects all subsystems.`,
    urdu_answer: 'ریپوزٹری ماڈل میں ایک مرکزی ڈیٹا بیس ہوتا ہے جسے تمام ذیلی سسٹم استعمال کرتے ہیں۔ فوائد: ڈیٹا کی نقل سے بچاؤ، آسان بیک اپ اور سیکیورٹی۔ نقصانات: مرکزی ڈیٹا بیس خراب ہونے پر پورا سسٹم رک جاتا ہے اور ڈیٹا ماڈل بدلنے سے سب متاثر ہوتے ہیں۔'
  },
  {
    id: 940,
    correct: `Client-Server Architecture splits tasks between Clients (requesting services) and Servers (providing services/data).

2-Tier vs 3-Tier / N-Tier:
• 2-Tier: Client connects directly to Database Server (UI + Business Logic on client or DB); simpler, but hard to scale and maintain.
• 3-Tier / N-Tier: Separates Presentation (Tier 1), Application/Business Logic (Tier 2), and Data Server (Tier 3) into independent layers.

How N-Tier Improves Performance & Scalability:
• Application servers can be load-balanced and scaled independently, database connections can be pooled, and business rules update centrally without redeploying clients.`,
    urdu_answer: 'کلائنٹ سرور آرکیٹیکچر میں کلائنٹ درخواست بھیجتا اور سرور خدمت فراہم کرتا ہے۔ 2-ٹائر میں کلائنٹ براہِ راست ڈیٹا بیس سے جڑتا ہے، جبکہ 3/N-ٹائر میں پریزنٹیشن، بزنس لاجک اور ڈیٹا الگ الگ تہوں میں ہوتے ہیں، جس سے کارکردگی، اسکیل ایبلٹی اور تبدیلیوں کا انتظام بہتر ہو جاتا ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 14
  // ==========================================
  {
    id: 2032,
    correct: `Textual Analysis (Russell Abbot's Technique) extracts object-oriented components directly from a natural-language problem description by mapping grammatical parts of speech (nouns to classes/objects, verbs to operations, adjectives to attributes).`,
    urdu_answer: 'ٹیکسچوئل اینالیسس تحریری بیان سے گرامر کے اجزاء (اسم سے کلاس/آبجیکٹ، فعل سے آپریشنز، صفت سے صفات) کے ذریعے آبجیکٹ اورینٹڈ اجزاء اخذ کرنے کی تکنیک ہے۔'
  },
  {
    id: 2033,
    correct: `The Behavior-Driven perspective defines an object by its externally observable services and how it responds to messages.

Three Fundamental Properties of an Object:
1. State: Data/attribute values held by the object.
2. Behavior: Operations/actions the object can perform.
3. Identity: Unique property distinguishing the object from all other objects.`,
    urdu_answer: 'بیہیویئر ڈریون نقطہ نظر آبجیکٹ کو اس کے ظاہری افعال اور ردعمل سے پہچانتا ہے۔ آبجیکٹ کی تین خصوصیات: 1) اسٹیٹ (حالت/ڈیٹا)، 2) بیہیویئر (افعال)، 3) آئڈینٹیٹی (انفرادی شناخت)۔'
  },
  {
    id: 2034,
    correct: `Entities like "Radio", "Cat", and "Ali" qualify as objects because each has:
1. State: Current status/properties (e.g., Radio: tuned frequency/volume; Cat: hungry/sleeping; Ali: age/address).
2. Behavior: Actions they perform (e.g., Radio: play/tune; Cat: meow/eat; Ali: walk/study).
3. Identity: Each is a distinct, uniquely identifiable entity even if two have identical attributes.`,
    urdu_answer: 'ریڈیو، بلی اور علی آبجیکٹس ہیں کیونکہ ان تینوں کی اپنی اسٹیٹ (حالت)، بیہیویئر (افعال) اور منفرد شناخت (Identity) موجود ہے۔'
  },
  {
    id: 2035,
    correct: `Peter Coad's categories for identifying candidate objects:
• Structures (Gen-Spec and Whole-Part)
• Other Systems
• Devices
• Things or Events Remembered (Transactions)
• Roles Played (Customer, Cashier)
• Operational Procedures
• Sites / Locations
• Organizational Units`,
    urdu_answer: 'پیٹر کوڈ کے مطابق آبجیکٹس ڈھونڈنے کی اہم اقسام: اسٹرکچرز، دیگر سسٹمز، ڈیوائسز، ٹرانزیکشنز/واقعات، کردار (Roles)، طریقہ کار، مقامات، اور تنظیمی اکائیاں۔'
  },
  {
    id: 2036,
    correct: `Russell Abbot's Grammatical Mapping:
• Proper Noun -> Specific Object / Instance (e.g., Tariq -> Cashier object)
• Common Noun -> Class / Type (e.g., Cashier, Basket, Receipt)
• Doing Verb -> Operation / Service / Method (e.g., scans, generates)
• Being Verb -> Inheritance / Classification ("is-a" relationship)
• Having Verb -> Aggregation / Composition ("has-a" relationship)
• Adjective -> Attribute / Property (e.g., fresh, electronic)
• Transitive Verb -> Association / Collaboration between classes`,
    urdu_answer: 'رسل ایبٹ کی میپنگ: اسمِ معرفہ -> آبجیکٹ، اسمِ نکرہ -> کلاس، فعل -> آپریشن/طریقہ، ہونا (Being) -> وراثت (Inheritance)، رکھنا (Having) -> ایگریگیشن (Has-a)، اور صفت -> خصوصیت (Attribute)۔'
  },
  {
    id: 2037,
    correct: `OOA Breakdown from the Scenario:
• Classes: Customer, FruitBasket, FruitItem, CheckoutCounter, Cashier, ElectronicReceipt.
• Objects: Alia (Customer), Tariq (Cashier), the specific basket, apples, oranges, and generated receipt.
• Attributes: freshness ("fresh"), receipt format ("electronic"), item price/name.
• Operations: registerBasket(), scanItem(), generateReceipt().
• Relationships:
  - Alia has-a FruitBasket (Aggregation)
  - FruitBasket contains FruitItem (Aggregation)
  - Cashier scans FruitItem / generates Receipt (Association)`,
    urdu_answer: 'کلاسز: Customer, FruitBasket, FruitItem, Cashier, Receipt؛ آبجیکٹس: عالیہ، طارق؛ صفات: fresh, electronic؛ افعال: registerBasket, scanItem, generateReceipt؛ تعلقات: عالیہ کے پاس ٹوکری ہے (Aggregation)، کیشیئر اسکین اور رسید جاری کرتا ہے (Association)۔'
  },
  {
    id: 2038,
    correct: `Comparison of OOA Approaches:
• Data-Driven: Models data attributes and structures first (similar to ER modeling).
• Responsibility-Driven: Focuses on assigning tasks/responsibilities to objects and their collaborations.
• Behavior-Driven: Focuses on system actions, events, and observable object responses.

Why Peter Coad's Methodology Offers Superior Stability:
• It centers on enduring real-world domain objects, roles, and structures rather than volatile process steps, keeping the core architecture stable as business workflows change.`,
    urdu_answer: 'ڈیٹا ڈریون ڈیٹا پر، رسپانسبلٹی ڈریون ذمہ داریوں پر، اور بیہیویئر ڈریون افعال و ردعمل پر توجہ دیتا ہے۔ پیٹر کوڈ کا طریقہ کار حقیقی دنیا کے مستقل اجزاء اور ڈھانچوں پر مبنی ہونے کی وجہ سے بدلتے کاروباری نظاموں میں زیادہ پائیدار رہتا ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 15
  // ==========================================
  {
    id: 2049,
    correct: `• Association: A general "uses-a" or communication link between independent objects (e.g., Teacher teaches Student).
• Aggregation: A specialized "has-a" / Whole-Part relationship where the whole contains parts (e.g., Store has Cashiers).`,
    urdu_answer: 'ایسوسی ایشن دو آزاد آبجیکٹس کے درمیان عام تعلق ہے (مثلاً استاد اور طالب علم)، جبکہ ایگریگیشن "کل اور جزو" (Whole-Part) کا تعلق ظاہر کرتا ہے (مثلاً اسٹور اور کیشیئر)۔'
  },
  {
    id: 2050,
    correct: `• Association: Independent objects interact with no ownership or lifetime dependency.
• Composition: Strong ownership ("owns-a") where parts cannot exist independently—destroying the whole automatically destroys its parts (e.g., Room inside a Building).`,
    urdu_answer: 'ایسوسی ایشن میں آبجیکٹس کی زندگی آزاد ہوتی ہے، جبکہ کمپوزیشن میں جزو کی بقا کل پر منحصر ہوتی ہے—کل ختم ہونے پر جزو بھی ختم ہو جاتا ہے (جیسے عمارت اور کمرہ)۔'
  },
  {
    id: 2051,
    correct: `Whole-Part structures in Connie's POS case study:
1. Store consists of Cashiers, Registers, and Items.
2. Register contains CashDrawer.
3. Sale consists of SaleLineItems.`,
    urdu_answer: 'کونی کے POS کیس اسٹیڈی میں کل اور جزو (Whole-Part) کے تعلقات: 1) اسٹور میں کیشیئرز، رجسٹرز اور اشیاء، 2) رجسٹر میں کیش ڈراور، 3) سیل (Sale) میں سیل لائن آئٹمز۔'
  },
  {
    id: 2052,
    correct: `• Generalization: Bottom-up grouping of common properties from subclasses into a parent class (e.g., Cash, CreditCard, Check -> Payment).
• Specialization: Top-down creation of subclasses from a parent class by adding specific details (e.g., Payment -> Cash, CreditCard, Check).`,
    urdu_answer: 'جنرلائزیشن نیچے سے اوپر مشترک خصوصیات کو ایک بنیادی کلاس میں جمع کرنے کا عمل ہے، جبکہ اسپیشلائزیشن اوپر سے نیچے بنیادی کلاس سے مخصوص ذیلی کلاسز بنانے کا عمل ہے (مثلاً Payment سے Cash اور CreditCard)۔'
  },
  {
    id: 2053,
    correct: `• Aggregation (Weak Whole-Part): Parts are associated with a whole but maintain independent lifetimes (e.g., Store and Cashier).
• Composition (Strong Whole-Part): Strict ownership and shared lifetime; destroying the whole destroys the parts (e.g., Sale and SaleLineItem).
• Inheritance (Is-A): Models hierarchy where a subclass inherits attributes and methods from a superclass, enabling code reuse and polymorphism (e.g., CreditPayment is-a Payment).`,
    urdu_answer: 'ایگریگیشن کمزور ملکیت ہے جس میں اجزاء آزاد رہ سکتے ہیں، کمپوزیشن مضبوط ملکیت ہے جہاں کل ختم ہونے پر اجزاء بھی ختم ہو جاتے ہیں، اور وراثت (Inheritance) میں ذیلی کلاس بنیادی کلاس کے اوصاف و افعال وراثت میں لیتی ہے۔'
  },
  {
    id: 2054,
    correct: `1. Electric Fan Assembly:
   • Fan — Motor, Blades, Guard, Stand: Composition (parts are assembled strictly to form the fan; fan's destruction breaks the assembly).
   • CeilingFan / PedestalFan — ElectricFan: Inheritance ("is-a" specialized type of fan).
2. University Management System:
   • University — Departments: Composition (departments do not exist independently of the university).
   • Department — Professors: Aggregation (professors can exist or transfer independently of one department).
   • Student — Course: Association (many-to-many link; both exist independently).`,
    urdu_answer: 'الیکٹرک فین: موٹر، بلیڈز وغیرہ سے کمپوزیشن اور CeilingFan کا ElectricFan سے وراثت کا تعلق ہے۔ یونیورسٹی سسٹم: یونیورسٹی و شعبہ جات میں کمپوزیشن، شعبہ و پروفیسرز میں ایگریگیشن، اور طالب علم و کورس میں ایسوسی ایشن کا تعلق ہے۔'
  },
  {
    id: 2055,
    correct: `UML Notation & Code Patterns:
1. Association: Solid line (—). Code: Class A stores a reference/pointer to Class B passed via method/setter.
2. Aggregation: Line with hollow diamond (<>—). Code: Class Whole holds a reference/pointer to externally created Class Part objects.
3. Composition: Line with filled diamond (◆—). Code: Class Whole instantiates and owns Class Part internally (or via member object), destroying it when Whole is destroyed.
4. Inheritance: Solid line with hollow triangle (—▷). Code: Class Child extends/inherits Class Parent (e.g., class Child : public Parent).`,
    urdu_answer: 'ایسوسی ایشن (سیدھی لائن): بیرونی ریفرنس کے ذریعے رابطہ۔ ایگریگیشن (خالی ہیرا): کل باہر بنے جزو کا ریفرنس رکھتا ہے۔ کمپوزیشن (بھرا ہوا ہیرا): کل خود جزو بناتا اور ختم کرتا ہے۔ وراثت (خالی مثلث): چائلڈ کلاس پیرنٹ کلاس کو extend کرتی ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 16
  // ==========================================
  {
    id: 2068,
    correct: `• Synchronous Message: The sender blocks and waits for the receiver to complete execution and return control before continuing (solid arrowhead).
• Asynchronous Message: The sender dispatches the message and continues immediately without waiting for a response (open/stick arrowhead).`,
    urdu_answer: 'سنکرونس میسج میں بھیجنے والا جواب آنے تک انتظار کرتا ہے، جبکہ اے سنکرونس میسج میں پیغام بھیج کر فوراً اگلا کام جاری رکھا جاتا ہے۔'
  },
  {
    id: 2069,
    correct: `A Collaboration Diagram models dynamic interactions among objects by emphasizing their structural links (organization-based view) and showing message order with sequence numbers (1, 1.1, 2).`,
    urdu_answer: 'کولیبوریشن ڈایاگرام آبجیکٹس کے درمیان پیغامات کے تبادلے اور ان کے باہمی ساختی روابط (Organization-based view) کو نمبرنگ کے ساتھ دکھانے کے لیے بنایا جاتا ہے۔'
  },
  {
    id: 2070,
    correct: `An Activation Box (narrow vertical rectangle on a lifeline) represents the duration during which an object is actively executing an operation or waiting for a nested synchronous call to finish.`,
    urdu_answer: 'ایکٹیویشن باکس لائف لائن پر وہ مستطیل ہے جو ظاہر کرتا ہے کہ آبجیکٹ کتنی دیر تک کوئی عمل انجام دے رہا ہے۔'
  },
  {
    id: 2071,
    correct: `• Sequence Diagram: Time-based view emphasizing chronological order of messages top-to-bottom across vertical lifelines.
• Collaboration Diagram: Organization-based view emphasizing structural connections/links between objects using numbered messages.`,
    urdu_answer: 'سیکوئنس ڈایاگرام وقت کی ترتیب (اوپر سے نیچے) پر توجہ دیتا ہے، جبکہ کولیبوریشن ڈایاگرام آبجیکٹس کے باہمی روابط اور تنظیم پر توجہ دیتا ہے۔'
  },
  {
    id: 2072,
    correct: `Relationship Between Sequence Diagrams and Logical Complexity:
• High Control Complexity: If a sequence diagram shows one central controller sending nearly all messages while other objects remain passive data holders, the design has poor OO distribution.
• Balanced Design: Well-designed OO systems distribute responsibilities naturally across collaborating objects.
• Refactoring Signal: Excessively deep, tangled, or branching sequence diagrams indicate overly complex classes that should be simplified or decomposed.`,
    urdu_answer: 'سیکوئنس ڈایاگرام ڈیزائن کی منطقی پیچیدگی کو ظاہر کرتا ہے۔ اگر ایک ہی آبجیکٹ سارے پیغامات بھیج رہا ہو اور باقی بے عمل ہوں تو یہ ناقص ڈیزائن کی علامت ہے۔ اچھے ڈیزائن میں ذمہ داریاں متوازن طور پر تقسیم ہوتی ہیں۔'
  },
  {
    id: 2073,
    correct: `Purpose of Interaction Diagrams:
• Model dynamic runtime behavior by showing how objects collaborate via messages to fulfill a use case.

Comparison (Time vs. Structural Organization):
• Sequence Diagram (Time-Based): Objects sit horizontally; vertical dashed lifelines go downward to clearly show chronological message order, activation periods, and object creation/destruction.
• Collaboration Diagram (Organization-Based): Objects appear in a network connected by links; message sequence is tracked using hierarchical numbering (1, 1.1, 2), highlighting structural coupling rather than timeline.`,
    urdu_answer: 'انٹرایکشن ڈایاگرامز سسٹم کے متحرک رویے اور پیغامات کے تبادلے کو دکھاتے ہیں۔ سیکوئنس ڈایاگرام وقت کی ترتیب کو عمودی لائف لائنز پر واضح کرتا ہے، جبکہ کولیبوریشن ڈایاگرام آبجیکٹس کے باہمی ساختی روابط کو نمبرنگ کے ذریعے نمایاں کرتا ہے۔'
  },
  {
    id: 2074,
    correct: `Sequence Diagram – ATM Cash Withdrawal:
• Lifelines: Customer (Actor), ATM_UI, BankSystem, Account.
• Steps & Notations:
  1. Customer -> ATM_UI: insertCard() & enterPIN() [Synchronous, activates ATM_UI].
  2. ATM_UI -> BankSystem: verifyPIN(card, pin) [Synchronous].
  3. BankSystem -->> ATM_UI: valid [Return dashed arrow].
  4. Customer -> ATM_UI: selectWithdraw(amount).
  5. ATM_UI -> Account: debit(amount) [Synchronous, activates Account].
  6. ATM_UI -> Transaction: <<create>> TransactionRecord [Object creation].
  7. ATM_UI -> Customer: dispenseCash() & ejectCard().`,
    urdu_answer: 'ATM سے رقم نکلوانے کا سیکوئنس ڈایاگرام: کسٹمر کارڈ اور پن داخل کرتا ہے (سیکوئنس میسج)، ATM_UI بینک سسٹم سے تصدیق کراتا ہے، اکاؤنٹ سے رقم کٹتی ہے، نیا ٹرانزیکشن آبجیکٹ (<<create>>) بنتا ہے، اور کیش جاری کر کے کارڈ واپس ملتا ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 17
  // ==========================================
  {
    id: 2083,
    correct: `• State: A condition or situation during an object's life in which it satisfies a condition, performs an activity, or waits for an event (e.g., Idle, Running).
• Event: An external or internal occurrence at a specific moment that triggers a state transition (e.g., buttonPressed, timeout).`,
    urdu_answer: 'اسٹیٹ آبجیکٹ کی زندگی کی وہ حالت ہے جس میں وہ کسی واقعے کا انتظار یا کام کر رہا ہوتا ہے، جبکہ ایونٹ وہ واقعہ ہے جو ایک حالت سے دوسری حالت میں تبدیلی کا باعث بنتا ہے۔'
  },
  {
    id: 2084,
    correct: `A State Transition Diagram (STD) models the complete lifecycle of an object by showing its states, triggering events, guard conditions, and resulting actions.

Role in Documenting Domain Knowledge:
• Captures valid state sequences, business rules, and constraints clearly so developers prevent illegal state changes.`,
    urdu_answer: 'اسٹیٹ ٹرانزیشن ڈایاگرام کسی آبجیکٹ کی تمام ممکنہ حالتوں اور ان کے درمیان تبدیلی کے اصولوں کو ظاہر کرتا ہے۔ یہ کاروباری قوانین اور جائز و ناجائز تبدیلیوں کو محفوظ کرنے میں مدد دیتا ہے۔'
  },
  {
    id: 2085,
    correct: `• Event: Stimulus that triggers a transition (e.g., submitOrder).
• Guard Condition: Boolean check inside brackets [condition] that must be true for the transition to occur (e.g., [paymentValid]).
• Action: Atomic operation executed during the transition written after a slash (e.g., /sendReceipt()).`,
    urdu_answer: 'ایونٹ تبدیلی شروع کرنے والا واقعہ ہے، گارڈ کنڈیشن [ ] میں لکھی شرط ہے جس کا درست ہونا ضروری ہے، اور ایکشن / کے بعد لکھا وہ کام ہے جو تبدیلی کے وقت انجام پاتا ہے۔'
  },
  {
    id: 2086,
    correct: `Components of a State Transition Diagram:
• Initial State (●) & Final State (◉): Mark lifecycle start and end.
• States (Rounded Rectangles): Conditions where an object awaits events.
• Transitions (Arrows): Paths moving from one state to another.
• Transition Label (Event [Guard] / Action): Triggering event, optional boolean guard condition, and resulting action.

Role in Reactive / Event-Driven Systems:
• Clearly specifies how the system must respond to asynchronous events across different internal states without ambiguity.`,
    urdu_answer: 'STD کے اجزاء: ابتدائی و اختتامی حالت، حالتیں (گول مستطیل)، اور تیر کے نشان جن پر ایونٹ [شرط] / ایکشن لکھا ہوتا ہے۔ ایونٹ ڈریون سسٹمز میں یہ واضح کرتا ہے کہ مختلف حالات میں ہر ایونٹ پر کیا ردعمل ہوگا۔'
  },
  {
    id: 2087,
    correct: `State Transition Diagram – Order Processing System:
• Initial State (●) -> Created
• Created --[submitOrder [itemsInStock] / reserveStock()]--> PendingPayment
• PendingPayment --[paymentReceived / generateInvoice()]--> Confirmed
• PendingPayment --[timeout / releaseStock()]--> Cancelled
• Confirmed --[dispatchOrder / notifyCustomer()]--> Shipped
• Shipped --[deliveryConfirmed]--> Delivered -> Final State (◉)
• Cancelled -> Final State (◉)`,
    urdu_answer: 'آرڈر پروسیسنگ STD: ابتدا (Created) -> اسٹاک چیک [itemsInStock] پر PendingPayment -> ادائیگی ملنے پر Confirmed (اور نہ ملنے پر Cancelled) -> روانہ ہونے پر Shipped -> ترسیل مکمل ہونے پر Delivered اور اختتام۔'
  },

  // ==========================================
  // CS504 - LECTURE 18
  // ==========================================
  {
    id: 2093,
    correct: `Whole-Part structures in Connie's case study:
1. Store consists of Cashiers, Registers, and Items.
2. Register contains CashDrawer.
3. Sale consists of SaleLineItems.`,
    urdu_answer: 'کونی کے کیس اسٹیڈی میں کل اور جزو (Whole-Part) کے تعلقات: 1) اسٹور میں کیشیئرز، رجسٹرز اور اشیاء، 2) رجسٹر میں کیش ڈراور، 3) سیل میں سیل لائن آئٹمز۔'
  },
  {
    id: 2094,
    correct: `Peter Coad's "Who I Know" rules of thumb:
1. Actor knows Participants (e.g., Cashier knows Sessions).
2. Participant knows Transactions (e.g., Cashier knows Sales).
3. Transaction knows Transaction Line Items (e.g., Sale knows SaleLineItems).
4. Transaction knows Place/Container (e.g., Sale knows Register and Store).
5. Container knows Contents (e.g., Store knows Cashiers, Registers, Items).`,
    urdu_answer: '"Who I Know" کے اصول: ایکٹر پارٹیسپنٹس کو جانتا ہے، پارٹیسپنٹ ٹرانزیکشنز کو، ٹرانزیکشن لائن آئٹمز اور کنٹینر کو جانتا ہے، اور کنٹینر اپنے اندر موجود چیزوں کو جانتا ہے۔'
  },
  {
    id: 2095,
    correct: `Purpose Statement:
"To support retail point-of-sale checkout operations, track daily sales, manage item inventory, and handle cashier sessions accurately for Connie's Convenience Store." (21 words)`,
    urdu_answer: 'مقصد کا بیان: کونی کے اسٹور کے لیے پوائنٹ آف سیل چیک آؤٹ، روزانہ کی فروخت، انوینٹری، اور کیشیئر سیشنز کا درست ریکارڈ اور انتظام کرنا۔'
  },
  {
    id: 2096,
    correct: `Peter Coad's Object Model Derivation (Connie's POS):
1. System Purpose: Define overall scope in <= 25 words.
2. System Features: List core actions (log in, scan items, compute totals, accept payment).
3. Select Objects by Category:
   • Container Classes: Store, Register, CashDrawer
   • Actors / Roles: Cashier, Customer
   • Transactions & Line Items: Session, Sale, SaleLineItem, Payment
   • Tangible / Catalog Items: Item`,
    urdu_answer: 'پیٹر کوڈ کے طریقہ کار کے مراحل: سسٹم کا مختصر مقصد اور خصوصیات طے کرنا، پھر زمرہ جات کے مطابق کلاسز چننا جیسے کنٹینرز (Store, Register)، کردار (Cashier)، ٹرانزیکشنز (Session, Sale, SaleLineItem)، اور اشیاء (Item)۔'
  },
  {
    id: 2097,
    correct: `"Who I Know" / "Whom I Know" establishes associations between classes by asking what other objects an object must remember to fulfill its responsibilities:
• Store knows Cashiers, Registers, and Items (Container -> Contents).
• Register knows CashDrawer and current Session (Place -> Transaction/Part).
• Session knows Cashier and Sales made during shift (Actor/Transaction link).
• Sale knows SaleLineItems, Register, Cashier, and Payment (Transaction -> Details & Context).`,
    urdu_answer: '"Who I Know" کا اصول یہ طے کرتا ہے کہ ہر کلاس کو کن دوسری کلاسز کا حوالہ رکھنا چاہیے: Store کیشیئرز اور رجسٹرز کو جانتا ہے، Register سیشن کو، Session کیشیئر اور سیلز کو، اور Sale اپنی SaleLineItems اور Payment کو جانتی ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 19
  // ==========================================
  {
    id: 2104,
    correct: `The main objective of "Identify Structures" in Peter Coad's methodology is to organize classes by discovering Inheritance (Gen-Spec) hierarchies and Aggregation (Whole-Part) structures among identified objects.`,
    urdu_answer: '"Identify Structures" کا بنیادی مقصد شناخت شدہ کلاسز کے درمیان وراثت (Gen-Spec) اور کل و جزو (Whole-Part) کے تعلقات کو منظم کرنا ہے۔'
  },
  {
    id: 2105,
    correct: `• Gen-Spec (Inheritance / Is-A): Groups shared attributes/methods in a parent class for reuse by specialized subclasses (e.g., Cash, Check, and CreditCard inherit from Payment).
• Whole-Part (Aggregation / Has-A): Connects a composite object to its constituent parts (e.g., Store contains Cashiers, Registers, and Items).`,
    urdu_answer: 'Gen-Spec (وراثت) مشترک خصوصیات کو بنیادی کلاس میں اکٹھا کرتا ہے (جیسے Payment سے Cash, Check)، جبکہ Whole-Part کل اور اجزاء کا تعلق بناتا ہے (جیسے Store میں Registers اور Items)۔'
  },
  {
    id: 2106,
    correct: `Whole-Part structures in Connie's case study:
1. Store consists of Cashiers, Registers, and Items.
2. Register contains CashDrawer.
3. Sale consists of SaleLineItems.`,
    urdu_answer: 'کونی کے کیس اسٹیڈی میں کل اور جزو (Whole-Part) کے تعلقات: 1) اسٹور میں کیشیئرز، رجسٹرز اور اشیاء، 2) رجسٹر میں کیش ڈراور، 3) سیل میں سیل لائن آئٹمز۔'
  },
  {
    id: 2107,
    correct: `Activity 2 (Identify Structures) consists of two steps:
1. Identify Gen-Spec (Inheritance) Structures:
   • Look for shared attributes/services across classes and factor them into a superclass.
   • Example: Common amount attribute in Cash, Check, and CreditCard moves into superclass Payment.
2. Identify Whole-Part (Aggregation) Structures:
   • Look for container-content, assembly-component, and collection-member relationships.
   • Example: Store aggregates Registers, Cashiers, and Items; Sale aggregates SaleLineItems.`,
    urdu_answer: 'ایکٹیویٹی 2 کے دو مراحل: 1) Gen-Spec: مشترک خصوصیات کو پیرنٹ کلاس میں رکھنا (جیسے Cash, Check, CreditCard کے لیے Payment)۔ 2) Whole-Part: کنٹینر اور اجزاء کا تعلق واضح کرنا (جیسے Store میں Registers، اور Sale میں SaleLineItems)۔'
  },
  {
    id: 2108,
    correct: `Relationships in Payment System & Factory Scenarios:
• Generalization-Specialization (Inheritance): Payment -> Cash, Check, CreditCard. Inheritance eliminates duplicate fields (like amount) by defining them once in Payment and lets subclasses override pay() behavior.
• Aggregation / Composition (Whole-Part): Sugar Factory aggregates/composes ProcessingUnits, StorageTanks, and Conveyors; Sale contains SaleLineItems.
• Association: Cashier interacts with Register; Customer makes Payment.`,
    urdu_answer: 'تعلقات: وراثت (Payment سے Cash, Check) مشترکہ کوڈ کو ایک جگہ رکھ کر تکرار ختم کرتی ہے؛ ایگریگیشن/کمپوزیشن (شوگر فیکٹری اور اس کی مشینیں، یا Sale اور SaleLineItems) کل و جزو دکھاتی ہے؛ اور ایسوسی ایشن (Cashier و Register) عام رابطے کو ظاہر کرتی ہے۔'
  },

  // ==========================================
  // CS504 - LECTURE 20
  // ==========================================
  {
    id: 2117,
    correct: `Four primary purposes of Interaction Diagrams:
1. Capture dynamic behavior of a system (scenarios/use cases).
2. Model message-passing collaborations among objects.
3. Show lifespan and activation timing of objects.
4. Expose overly complex control logic or poorly distributed responsibilities.`,
    urdu_answer: 'انٹرایکشن ڈایاگرامز کے چار اہم مقاصد: 1) سسٹم کے متحرک رویے کو بیان کرنا، 2) آبجیکٹس کے درمیان پیغامات کا تبادلہ دکھانا، 3) آبجیکٹس کا دورانیہ (Lifespan) واضح کرنا، 4) ڈیزائن کی پیچیدگی یا ناقص تقسیم کو بے نقاب کرنا۔'
  },
  {
    id: 2118,
    correct: `Syntax for naming objects in Sequence Diagrams:
  [instanceName] : [className] (underlined)

Examples:
• Named object: ali : Student
• Anonymous object (class only): : Student
• Instance only: ali`,
    urdu_answer: 'سیکوئنس ڈایاگرام میں آبجیکٹ کے نام کی ترکیب: [instanceName] : [className] (انڈرلائن شدہ)۔ مثالیں: نام کے ساتھ ali : Student، یا بغیر نام کے : Student۔'
  },
  {
    id: 2119,
    correct: `• Lifeline: Vertical dashed line extending downward from an object box showing the existence/presence of the object over time.
• Activation Box: Narrow vertical rectangle overlaid on a lifeline showing the exact period when the object is actively executing an operation.`,
    urdu_answer: 'لائف لائن (Lifeline) آبجیکٹ کے نیچے نقطوں والی لکیر ہے جو وقت کے ساتھ اس کی موجودگی دکھاتی ہے، جبکہ ایکٹیویشن باکس (Activation Box) اس پر بنی مستطیل ہے جو ظاہر کرتی ہے کہ آبجیکٹ کب کام کر رہا ہے۔'
  },
  {
    id: 2120,
    correct: `Sequence Diagrams capture dynamic object collaborations over time using these core notations:
• Objects: Rectangles at top labeled [instanceName][:className] (underlined).
• Lifelines: Vertical dashed lines representing object existence through time.
• Activation Boxes: Thin vertical rectangles on lifelines marking active execution periods.
• Messages: Horizontal arrows between lifelines labeled with method names, parameters, and optional guard conditions [condition] (solid arrow = synchronous, stick arrow = asynchronous, dashed arrow = return).`,
    urdu_answer: 'سیکوئنس ڈایاگرام کے اہم نشانات: اوپر انڈرلائن شدہ آبجیکٹ [instanceName][:className]، نیچے نقطوں والی لائف لائنز، عمل کے دوران ایکٹیویشن باکسز، اور پیغامات کے لیے تیر کے نشان (ساتھ شرائط [condition]) جو سنکرونس، اے سنکرونس یا واپسی کو ظاہر کرتے ہیں۔'
  },
  {
    id: 2121,
    correct: `Comparison:
• Time-Based View (Sequence Diagram): Arranges interactions chronologically top-to-bottom along vertical lifelines.
  - Advantage: Very easy to read message order, timing, and activation durations.
  - Limitation: Becomes wide and harder to trace structural object links in large scenarios.
• Organization-Based View (Collaboration Diagram): Places objects in a graph showing structural links and numbered messages (1, 1.1).
  - Advantage: Clearly highlights object associations and coupling.
  - Limitation: Harder to follow exact temporal execution sequence at a glance.`,
    urdu_answer: 'سیکوئنس ڈایاگرام (Time-Based) وقت کے مطابق پیغامات کی ترتیب واضح دکھاتا ہے مگر زیادہ آبجیکٹس ہونے پر چوڑا ہو جاتا ہے۔ کولیبوریشن ڈایاگرام (Organization-Based) آبجیکٹس کے باہمی روابط نمایاں کرتا ہے مگر وقت کی ترتیب فوراً سمجھنا مشکل ہوتا ہے۔'
  }
];

const stmt = db.prepare('UPDATE questions SET correct = ?, urdu_answer = ? WHERE id = ?');

const runUpdates = db.transaction((items) => {
  let updated = 0;
  for (const item of items) {
    const info = stmt.run(item.correct, item.urdu_answer, item.id);
    if (info.changes !== 1) {
      throw new Error(`Expected 1 row updated for id=${item.id}, got ${info.changes}`);
    }
    updated += info.changes;
  }
  return updated;
});

const count = runUpdates(updates);

// Verify all CS504 short/long questions were covered
const totalSubjectives = db.prepare(`
  SELECT COUNT(*) as cnt
  FROM questions q
  JOIN lectures l ON q.lecture_id = l.id
  JOIN subjects s ON l.subject_id = s.id
  WHERE s.slug = 'cs504' AND q.type IN ('short', 'long')
`).get();

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();

console.log(`Updated ${count} CS504 short/long questions (DB total: ${totalSubjectives.cnt}).`);
if (count !== totalSubjectives.cnt) {
  process.exitCode = 1;
}
