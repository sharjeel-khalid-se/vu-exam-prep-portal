import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const localDbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(localDbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// 1. Locate MGT501
const mgt501 = db.prepare("SELECT id FROM subjects WHERE slug = 'mgt501'").get();
if (!mgt501) {
  console.error('MGT501 subject not found in database!');
  process.exit(1);
}

// 2. Create or fetch Lecture 14
let lec14 = db.prepare("SELECT id FROM lectures WHERE subject_id = ? AND number = 14").get(mgt501.id);
if (!lec14) {
  const res = db.prepare(`
    INSERT INTO lectures (subject_id, number, title)
    VALUES (?, 14, 'Job Evaluation & Job Worth / Compensation Frameworks')
  `).run(mgt501.id);
  lec14 = { id: res.lastInsertRowid };
  console.log(`Created MGT501 Lecture 14 with ID: ${lec14.id}`);
} else {
  db.prepare("UPDATE lectures SET title = ? WHERE id = ?")
    .run('Job Evaluation & Job Worth / Compensation Frameworks', lec14.id);
  console.log(`MGT501 Lecture 14 already exists with ID: ${lec14.id}`);
}

const lId = lec14.id;

// 3. Clear existing questions for idempotency
const del = db.prepare("DELETE FROM questions WHERE lecture_id = ?").run(lId);
console.log(`Cleared ${del.changes} prior questions for Lecture 14.`);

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

// 15 MCQs
const mcqs = [
  {
    stem: 'Job evaluation is based on the:',
    options: {
      a: 'Physical skills required by the job',
      b: 'Relative job worth for an organization',
      c: 'Complexity of the job to perform',
      d: 'Conceptual skill required by the job'
    },
    correct: 'b',
    explanation: 'Job evaluation systematically determines the relative worth of each job to the organization to establish internal pay equity (Appeared in 22 past paper files; MGT501 Lesson 14).',
    urdu_answer: 'جاب ایویلیوایشن (Job evaluation) کی بنیاد ادارے کے لیے ملازمت کی نسبتی قدر و اہمیت (Relative job worth) پر ہوتی ہے۔'
  },
  {
    stem: 'Which of the following specifies the relative value or worth of each job in an organization, ensuring jobs with similar demands in skills, knowledge & abilities are placed in common compensation groups?',
    options: {
      a: 'Job analysis',
      b: 'Job description',
      c: 'Job specification',
      d: 'Job evaluation'
    },
    correct: 'd',
    explanation: 'Job evaluation uses job analysis information to determine a job’s relative worth and group roles with similar skill, knowledge, and ability demands into common pay structures (Appeared in 19 past paper files).',
    urdu_answer: 'جاب ایویلیوایشن (Job evaluation) ہر ملازمت کی نسبتی قدر متعین کرتی ہے تاکہ یکساں مہارت اور قابلیت والے عہدوں کو مشترکہ تنخواہ کے گروپوں میں رکھا جا سکے۔'
  },
  {
    stem: 'According to which of the following method, each job is assigned to a particular grade/category depending on the type of jobs the organization requires?',
    options: {
      a: 'Ranking method',
      b: 'Classification method',
      c: 'Factor comparison method',
      d: 'Point factor method'
    },
    correct: 'b',
    explanation: 'The Classification (Grading) Method defines predetermined job grades or classes first and then assigns each job into the category that best matches its description (Appeared in 18 past paper files).',
    urdu_answer: 'کلاسیفیکیشن میتھڈ (Classification method) میں پہلے سے طے شدہ گریڈز یا کیٹیگریز بنائی جاتی ہیں اور ہر جاب کو اس کی نوعیت کے مطابق مخصوص گریڈ میں شامل کیا جاتا ہے۔'
  },
  {
    stem: 'According to which of the following job evaluation method, a set of compensable aspects/factors are identified for determining the job worth?',
    options: {
      a: 'Essay method',
      b: 'Ranking method',
      c: 'Classification method',
      d: 'Factor comparison method'
    },
    correct: 'd',
    explanation: 'The Factor Comparison Method identifies specific universal compensable factors (such as mental requirements, skills, physical effort, responsibility, and working conditions) to evaluate benchmark jobs and establish pay rates (Appeared in 16 past paper files).',
    urdu_answer: 'فیکٹر کمپیریزن میتھڈ (Factor comparison method) میں ملازمت کی قدر طے کرنے کے لیے معاوضہ جاتی عوامل (Compensable factors) کی شناخت کی جاتی ہے۔'
  },
  {
    stem: 'The point method to evaluate jobs is an extension/variation of:',
    options: {
      a: 'Ranking method',
      b: 'Factor comparison method',
      c: 'Classification method',
      d: 'Point factor method'
    },
    correct: 'b',
    explanation: 'The Point Method extends the Factor Comparison approach by assigning quantitative numerical point scales to defined degrees of each compensable factor rather than comparing directly against monetary benchmark scales (Appeared in 15 past paper files).',
    urdu_answer: 'پوائنٹ میتھڈ (Point method) دراصل فیکٹر کمپیریزن میتھڈ ہی کی ایک توسیع شدہ اور عددی شکل ہے۔'
  },
  {
    stem: 'One of the main flaws of the Classification method to evaluate jobs is:',
    options: {
      a: 'It is an expensive method',
      b: 'Only beneficial for small organizations',
      c: 'Maximum probability of biasness',
      d: 'Not useful when jobs are different'
    },
    correct: 'd',
    explanation: 'The Classification Method struggles when jobs across an organization are highly diverse and complex because broad grade descriptions cannot cleanly fit dissimilar duties (Appeared in 14 past paper files; subjective judgment/bias is also a secondary concern).',
    urdu_answer: 'کلاسیفیکیشن میتھڈ کا ایک بڑا نقص یہ ہے کہ جب ادارے میں ملازمتیں ایک دوسرے سے بہت مختلف نوعیت کی ہوں تو یہ طریقہ مؤثر نہیں رہتا۔'
  },
  {
    stem: 'Groups are called ______________ if jobs are similar.',
    options: {
      a: 'Classes',
      b: 'Grades',
      c: 'Scales',
      d: 'Roles'
    },
    correct: 'a',
    explanation: 'In the job classification system, groups containing jobs that are essentially similar in kind and duties are called Classes (Appeared in 12 past paper files).',
    urdu_answer: 'اگر ملازمتیں نوعیت کے لحاظ سے ایک جیسی ہوں تو ان کے گروہ کو کلاسز (Classes) کہا جاتا ہے۔'
  },
  {
    stem: 'Grouping of different jobs having similar job responsibilities & duties is called:',
    options: {
      a: 'Classes',
      b: 'Grades',
      c: 'Scales',
      d: 'Roles'
    },
    correct: 'b',
    explanation: 'Grades group different jobs together that share similar levels of difficulty, responsibilities, or duties even if their specific job titles or functions differ (Appeared in 10 past paper files).',
    urdu_answer: 'مختلف نوعیت کی ملازمتوں کو ان کی یکساں ذمہ داریوں اور فرائض کی بنیاد پر یکجا کرنا گریڈز (Grades) کہلاتا ہے۔'
  },
  {
    stem: "To make the 'Ranking Method' of job evaluation more effective, managers should:",
    options: {
      a: 'Perform performance appraisals on regular basis',
      b: 'Train employees prior to appraisals',
      c: 'Develop high compensation packages',
      d: 'Clearly define job description initially'
    },
    correct: 'd',
    explanation: 'Because the Ranking Method evaluates each job as a whole against other jobs, having clear, accurate job descriptions from the outset ensures raters base rankings on true job duties rather than impressions (Appeared in 11 past paper files).',
    urdu_answer: 'رینکنگ میتھڈ کو زیادہ مؤثر بنانے کے لیے مینیجرز کو چاہیے کہ وہ ابتدا ہی میں جاب ڈسکرپشن (Job description) واضح طور پر متعین کریں۔'
  },
  {
    stem: 'Raters examine the description of each job being evaluated and arrange the jobs in order according to their value to the company from highest to lowest in which method?',
    options: {
      a: 'Classification method',
      b: 'Ranking method',
      c: 'Factor comparison method',
      d: 'Point method'
    },
    correct: 'b',
    explanation: 'The Ranking Method is the simplest non-analytical approach where raters review job descriptions and order whole jobs from highest to lowest value to the organization (Appeared in 14 past paper files).',
    urdu_answer: 'رینکنگ میتھڈ میں جائزہ لینے والے جاب ڈسکرپشن دیکھ کر تمام ملازمتوں کو ادارے کے لیے ان کی قدر کے لحاظ سے اوپر سے نیچے (زیادہ سے کم) ترتیب دیتے ہیں۔'
  },
  {
    stem: 'Which of the following is served as criteria for declaring a particular job as worth-full?',
    options: {
      a: 'Physical motion',
      b: 'Significance of task',
      c: 'Mental stress',
      d: 'Long working hours'
    },
    correct: 'b',
    explanation: 'Task significance—the importance and impact of the job’s duties on organizational goals—serves as a central criterion for evaluating a job as worthwhile (Appeared in 15 past paper files).',
    urdu_answer: 'کسی ملازمت کو قیمتی یا اہم قرار دینے کے لیے کام کی اہمیت (Significance of task) کو بنیادی معیار کے طور پر دیکھا جاتا ہے۔'
  },
  {
    stem: 'In order to ensure better compensation & salary packages for employees, organization should develop:',
    options: {
      a: 'Job description',
      b: 'Job specification',
      c: 'Job evaluation',
      d: 'All of the given options'
    },
    correct: 'd',
    explanation: 'Fair and competitive compensation relies on accurate Job Descriptions and Job Specifications (derived from Job Analysis) together with formal Job Evaluation to price jobs equitably (Appeared in 13 past paper files).',
    urdu_answer: 'ملازمین کے لیے بہتر تنخواہ اور معاوضے کے پیکجز یقینی بنانے کے لیے ادارے کو جاب ڈسکرپشن، جاب سپیسیفیکیشن اور جاب ایویلیوایشن تینوں تیار کرنی چاہئیں۔'
  },
  {
    stem: 'Placing a dollar value on the worth of a job is known as:',
    options: {
      a: 'Job Pricing',
      b: 'Pay Grades',
      c: 'Pay Ranges',
      d: 'Single-Rate System'
    },
    correct: 'a',
    explanation: 'Job Pricing follows job evaluation and translates each job’s evaluated relative worth or grade into an actual monetary/dollar pay rate or salary range (Appeared in 8 past paper files).',
    urdu_answer: 'کسی ملازمت کی قدر کے بدلے باقاعدہ مالی یا ڈالر ویلیو متعین کرنے کے عمل کو جاب پرائسنگ (Job Pricing) کہا جاتا ہے۔'
  },
  {
    stem: 'Raters assign numerical values to specific job components, and the sum of these values provides a quantitative assessment of a job’s relative worth in which method?',
    options: {
      a: 'Ranking method',
      b: 'Classification method',
      c: 'Factor comparison method',
      d: 'Point method'
    },
    correct: 'd',
    explanation: 'In the Point Method (Point Factor Method), numerical point values are assigned to weighted job factors and summed to produce an objective quantitative score of relative worth (Appeared in 12 past paper files).',
    urdu_answer: 'پوائنٹ میتھڈ (Point method) میں ملازمت کے مخصوص اجزاء کو عددی پوائنٹس دیے جاتے ہیں جن کا مجموعہ ملازمت کی نسبتی قدر کا مقداری اندازہ فراہم کرتا ہے۔'
  },
  {
    stem: 'A basic underlying assumption of the Factor Comparison Method is that there are _____ universal job factors.',
    options: {
      a: 'Three',
      b: 'Four',
      c: 'Five',
      d: 'Seven'
    },
    correct: 'c',
    explanation: 'The Factor Comparison Method assumes five universal compensable job factors: (1) Mental Requirements, (2) Skills, (3) Physical Requirements, (4) Responsibilities, and (5) Working Conditions (Appeared in 11 past paper files).',
    urdu_answer: 'فیکٹر کمپیریزن میتھڈ کا بنیادی مفروضہ یہ ہے کہ ملازمت کے پانچ (Five) آفاقی عوامل ہوتے ہیں: ذہنی تقاضے، مہارتیں، جسمانی تقاضے، ذمہ داریاں، اور کام کے حالات۔'
  }
];

for (const m of mcqs) {
  insMcq.run(lId, m.stem, JSON.stringify(m.options), m.correct, m.explanation, m.urdu_answer);
}
console.log(`Inserted ${mcqs.length} MCQs for MGT501 Lecture 14.`);

// 5 Short Questions (3 marks each)
const shortQuestions = [
  {
    stem: 'What is Job Evaluation? What is its main purpose in human resource management?',
    correct: `<p><strong>1. Definition of Job Evaluation:</strong> Job evaluation is the systematic, formal process of determining the relative value or worth of each job within an organization by comparing jobs against one another using job analysis data (MGT501 Lesson 14, pg 74–75).</p>
<p><strong>2. Main Purposes in HRM:</strong></p>
<ul>
  <li><strong>Establish Internal Equity:</strong> Ensures employees performing jobs of equal or comparable worth receive fair and consistent compensation relative to other roles in the organization.</li>
  <li><strong>Group Jobs into Compensation Structures:</strong> Places jobs with similar demands in skills, knowledge, and abilities into common pay classes or grades.</li>
  <li><strong>Support Job Pricing:</strong> Provides an objective foundation for attaching dollar/monetary pay scales and resolving wage grievances systematically.</li>
</ul>`,
    explanation: 'References: MGT501 Handouts (Lesson 14, pg 74–75 / pg 130); MGT501 SOLVED FOR MIDTERM MCQS MEGA FILE.pdf; MGT501 MIDTERM solved.pdf.',
    urdu_answer: 'جاب ایویلیوایشن ادارے میں ہر ملازمت کی نسبتی قدر (Relative worth) معلوم کرنے کا منظم عمل ہے۔ اس کا بنیادی مقصد ادارے میں اندرونی مساوات (Internal equity) قائم کرنا، یکساں ملازمتوں کو مشترکہ پے گریڈز میں رکھنا اور منصفانہ تنخواہوں کا ڈھانچہ طے کرنا ہے۔'
  },
  {
    stem: 'Differentiate between Classes and Grades in the context of job evaluation and classification.',
    correct: `<p>Both <strong>Classes</strong> and <strong>Grades</strong> are used in the Classification/Grading Method of job evaluation to organize jobs for compensation, but they differ in job similarity (MGT501 Lesson 14, pg 75):</p>
<ul>
  <li><strong>Classes:</strong> Groups containing jobs that are <em>essentially similar in kind, nature, and duties</em> (e.g., grouping Clerk I, Clerk II, and Senior Clerk into a Clerical Class).</li>
  <li><strong>Grades:</strong> Groups containing <em>different types of jobs</em> that share similar levels of job responsibilities, difficulty, and duties (e.g., placing an Accountant, HR Officer, and IT Analyst into Pay Grade 16).</li>
</ul>`,
    explanation: 'References: MGT501 Handouts (Lesson 14, pg 75); MGT501 MIDTERM solved.pdf (Q15 & Q12); MGT501 Midterm SolvedMCQs.pdf.',
    urdu_answer: 'جاب ایویلیوایشن میں جب ایک ہی جیسی ملازمتوں کا گروپ بنایا جائے تو اسے کلاسز (Classes) کہتے ہیں، جبکہ مختلف نوعیت کی ملازمتوں کو یکساں ذمہ داریوں اور فرائض کی بنیاد پر یکجا کیا جائے تو اسے گریڈز (Grades) کہا جاتا ہے۔'
  },
  {
    stem: 'Enlist the four traditional methods used for Job Evaluation.',
    correct: `<p>The four traditional methods used for Job Evaluation (MGT501 Lesson 14, pg 75–76) are:</p>
<ol class="list-decimal pl-5 space-y-1">
  <li><strong>Ranking Method:</strong> Compares whole jobs against one another and orders them from highest to lowest value.</li>
  <li><strong>Classification (Grading) Method:</strong> Assigns jobs to predetermined grades or classes based on written grade descriptions.</li>
  <li><strong>Factor Comparison Method:</strong> Evaluates benchmark jobs factor-by-factor across five universal compensable factors and links each factor to monetary pay rates.</li>
  <li><strong>Point Method (Point Factor Method):</strong> Assigns numerical point weights to specific degrees of compensable factors and sums them for a quantitative job score.</li>
</ol>`,
    explanation: 'References: MGT501 Handouts (Lesson 14, pg 75–76); MGT501 - solved5inonefileMIDTERMEXAMINATIONHuma.pdf (Q54); MGT501 SOLVED FOR MIDTERM MCQS MEGA FILE.pdf.',
    urdu_answer: 'جاب ایویلیوایشن کے چار روایتی طریقے یہ ہیں: (1) رینکنگ میتھڈ، (2) کلاسیفیکیشن یا گریڈنگ میتھڈ، (3) فیکٹر کمپیریزن میتھڈ، اور (4) پوائنٹ یا پوائنٹ فیکٹر میتھڈ۔'
  },
  {
    stem: 'What are "Compensable Factors"? List the five universal job factors used in the Factor Comparison Method.',
    correct: `<p><strong>1. Compensable Factors:</strong> Fundamental, identifiable job elements or characteristics (such as required knowledge, effort, accountability, and environment) that an organization values and agrees to pay for when determining a job's relative worth (MGT501 Lesson 14, pg 75).</p>
<p><strong>2. Five Universal Job Factors (Factor Comparison Method):</strong></p>
<ol class="list-decimal pl-5 space-y-1">
  <li><strong>Mental Requirements:</strong> Intelligence, judgment, analytical ability, and educational background required.</li>
  <li><strong>Skills:</strong> Manual dexterity, coordination, technical proficiency, and job-specific experience.</li>
  <li><strong>Physical Requirements:</strong> Physical strength, stamina, posture, and bodily effort needed.</li>
  <li><strong>Responsibilities:</strong> Accountability for equipment, money, supervision, materials, and operational outcomes.</li>
  <li><strong>Working Conditions:</strong> Physical environment hazards, noise, temperature, and workplace risks.</li>
</ol>`,
    explanation: 'References: MGT501 Handouts (Lesson 14, pg 75); MGT501 - solved5inonefileMIDTERMEXAMINATIONHuma.pdf.',
    urdu_answer: 'کمپنسیبل فیکٹرز (Compensable Factors) ملازمت کے وہ بنیادی اجزاء ہیں جن کی بنیاد پر تنخواہ طے کی جاتی ہے۔ فیکٹر کمپیریزن میتھڈ کے پانچ آفاقی عوامل یہ ہیں: ذہنی تقاضے، مہارتیں، جسمانی تقاضے، ذمہ داریاں، اور کام کے حالات۔'
  },
  {
    stem: 'Differentiate between non-analytical methods (Ranking and Classification) and analytical quantitative methods (Factor Comparison and Point Method) of job evaluation.',
    correct: `<table class="border border-slate-300 w-full text-xs text-left">
  <thead class="bg-slate-100">
    <tr>
      <th class="p-2 border">Dimension</th>
      <th class="p-2 border">Non-Analytical Methods (Ranking &amp; Classification)</th>
      <th class="p-2 border">Analytical Quantitative Methods (Factor Comparison &amp; Point Method)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="p-2 border font-bold">Unit of Comparison</td>
      <td class="p-2 border">Evaluates each job as a <strong>whole unit</strong> without breaking it into separate elements.</td>
      <td class="p-2 border">Breaks jobs down into specific <strong>compensable factors</strong> and evaluates each component separately.</td>
    </tr>
    <tr>
      <td class="p-2 border font-bold">Output</td>
      <td class="p-2 border">Produces a qualitative rank order or broad grade/class assignment.</td>
      <td class="p-2 border">Produces objective monetary factor rates or summed numerical point scores.</td>
    </tr>
    <tr>
      <td class="p-2 border font-bold">Best Fit &amp; Cost</td>
      <td class="p-2 border">Simple, fast, and inexpensive; suited for smaller organizations with uniform roles.</td>
      <td class="p-2 border">More complex and costly to design, but highly defensible and accurate for large, diverse firms.</td>
    </tr>
  </tbody>
</table>`,
    explanation: 'References: MGT501 Handouts (Lesson 14, pg 75–76); MGT501-MIDTERM NOTES BY SONU.pdf.',
    urdu_answer: 'غیر تجزیاتی طریقوں (رینکنگ اور کلاسیفیکیشن) میں پوری ملازمت کو مجموعی طور پر دیکھا جاتا ہے جو سادہ مگر بڑی کمپنیوں کے لیے کم موزوں ہیں، جبکہ مقداری تجزیاتی طریقوں (فیکٹر کمپیریزن اور پوائنٹ میتھڈ) میں ملازمت کو مختلف عوامل میں تقسیم کر کے عددی یا مالی سکور دیا جاتا ہے۔'
  }
];

for (const s of shortQuestions) {
  insShort.run(lId, s.stem, s.correct, s.explanation, s.urdu_answer);
}
console.log(`Inserted ${shortQuestions.length} Short Questions for MGT501 Lecture 14.`);

// 2 Long Questions (5 marks each)
const longQuestions = [
  {
    stem: `Explain in detail the four primary methods of Job Evaluation:
1. Ranking Method
2. Classification Method
3. Factor Comparison Method
4. Point Method
Discuss the step-by-step procedures, advantages, and key limitations of each method.`,
    correct: `<p><strong>Overview:</strong> Job evaluation systematically determines the relative worth of jobs inside an organization using four traditional methods (MGT501 Lesson 14, pg 75–76):</p>
<ol class="list-decimal pl-5 space-y-3">
  <li>
    <strong>Ranking Method (Non-Analytical):</strong>
    <ul>
      <li><em>Procedure:</em> Obtain clear job descriptions, select raters, review each whole job, and arrange jobs sequentially from highest to lowest value to the company (using alternation ranking or paired comparisons).</li>
      <li><em>Advantages:</em> Simple, fast, easy to understand, and inexpensive to administer.</li>
      <li><em>Limitations:</em> Highly subjective, lacks defined criteria, does not show <em>how much</em> more valuable one job is than another, and becomes unmanageable in large organizations with many jobs.</li>
    </ul>
  </li>
  <li>
    <strong>Classification / Grading Method (Non-Analytical):</strong>
    <ul>
      <li><em>Procedure:</em> Define predetermined job classes (similar jobs) or grades (different jobs with similar responsibility levels), write grade descriptions, and assign each job to the grade that best matches its description.</li>
      <li><em>Advantages:</em> Widely used in government/public sectors, easy to administer once grade standards are set, and groups many roles neatly into pay bands.</li>
      <li><em>Limitations:</em> Not useful when jobs across the firm are very different, writing unambiguous grade definitions is difficult, and classification decisions carry high probability of bias.</li>
    </ul>
  </li>
  <li>
    <strong>Factor Comparison Method (Analytical Quantitative):</strong>
    <ul>
      <li><em>Procedure:</em> Identify key benchmark jobs, select the five universal compensable factors (<em>Mental Requirements, Skills, Physical Requirements, Responsibilities, Working Conditions</em>), rank benchmark jobs under each factor, allocate existing benchmark pay across the five factors, and evaluate non-benchmark jobs against the resulting monetary factor scale.</li>
      <li><em>Advantages:</em> Systematic job-to-job comparison using concrete compensable factors and existing market/internal pay rates.</li>
      <li><em>Limitations:</em> Complex and difficult to explain to employees, relies on subjective judgment when selecting benchmark jobs, and assumes benchmark wages are already fair.</li>
    </ul>
  </li>
  <li>
    <strong>Point Method / Point Factor Method (Analytical Quantitative):</strong>
    <ul>
      <li><em>Procedure:</em> Select compensable factors, assign percentage weights to each factor, divide factors into defined degrees with point values (e.g., 10 to 100 points), evaluate each job's description factor-by-factor, and sum all points to determine total job worth for job pricing.</li>
      <li><em>Advantages:</em> Most widely used method; objective, defensible, consistent, and easily adapted as jobs evolve.</li>
      <li><em>Limitations:</em> Time-consuming and expensive to design a custom point manual initially.</li>
    </ul>
  </li>
</ol>`,
    explanation: 'References: MGT501 Handouts (Lesson 14, pg 75–76); MGT501 - solved5inonefileMIDTERMEXAMINATIONHuma.pdf (Q54, 10 Marks); MGT501 SOLVED FOR MIDTERM MCQS MEGA FILE.pdf.',
    urdu_answer: 'جاب ایویلیوایشن کے چار اہم طریقے: (1) رینکنگ میتھڈ میں پوری ملازمت کو اوپر سے نیچے ترتیب دیا جاتا ہے، یہ سادہ مگر ذاتی رائے پر مبنی ہوتا ہے؛ (2) کلاسیفیکیشن میتھڈ میں ملازمتوں کو پہلے سے طے شدہ گریڈز میں ڈالا جاتا ہے مگر مختلف نوعیت کی ملازمتوں میں مشکل پیش آتی ہے؛ (3) فیکٹر کمپیریزن میتھڈ میں پانچ آفاقی عوامل کی بنیاد پر بینچ مارک جابز کا موازنہ کیا جاتا ہے؛ اور (4) پوائنٹ میتھڈ میں ہر فیکٹر کو عددی پوائنٹس دے کر جمع کیا جاتا ہے جو سب سے زیادہ منظم اور قابلِ اعتماد طریقہ ہے۔'
  },
  {
    stem: `"In order to get advantage of each method, will it be a sensible decision to simultaneously apply all the four methods of job evaluation?" Provide logical arguments analyzing whether combining these methods is practical or redundant in establishing internal equity and job pricing.`,
    correct: `<p><strong>Conclusion:</strong> <strong>No</strong> — simultaneously applying all four job evaluation methods to the same set of jobs is <strong>neither sensible nor practical</strong>; it is operationally redundant and counterproductive.</p>
<p><strong>Logical Arguments Against Simultaneous Application:</strong></p>
<ol class="list-decimal pl-5 space-y-2">
  <li><strong>Substantial Duplication &amp; Redundancy:</strong> All four methods share the exact same goal — establishing a hierarchy of relative job worth to ensure internal pay equity and guide job pricing. Running four parallel evaluations measures the same jobs four times without adding proportional decision value.</li>
  <li><strong>Excessive Cost &amp; Time Consumption:</strong> Quantitative methods like the Point Method and Factor Comparison already require heavy committee hours, factor weighting, and administrative upkeep. Adding Ranking and Classification alongside them wastes HR time and budget.</li>
  <li><strong>Conflicting &amp; Confusing Results:</strong> Non-analytical methods (Ranking, Classification) rely on whole-job impressions and can produce rankings that contradict quantitative point scores. Contradictory pay hierarchies undermine employee trust, spark compensation grievances, and weaken perceived fairness.</li>
  <li><strong>Right Strategic Choice Instead:</strong> An organization should select the <em>single method best suited to its size and job diversity</em> (e.g., Ranking for a small firm with few uniform jobs, or the Point Method for a large, diverse enterprise). Occasionally, different job families (e.g., executive vs. clerical) may use tailored schemes, or a benchmark check may validate results, rather than running all four methods simultaneously.</li>
</ol>`,
    explanation: 'References: MGT501 - solved5inonefileMIDTERMEXAMINATIONHuma.pdf (Q54, 10 Marks); MGT501 MIDTERM solved_2.pdf (Q54).',
    urdu_answer: 'ایک ہی وقت میں جاب ایویلیوایشن کے چاروں طریقوں کو بیک وقت لاگو کرنا عقلمندانہ فیصلہ نہیں ہے کیونکہ یہ غیر ضروری تکرار، وقت اور لاگت کے ضیاع، اور متضاد نتائج پیدا کرنے کا باعث بنتا ہے۔ تمام طریقوں کا مقصد ایک ہی (اندرونی مساوات اور تنخواہ کا تعین) ہے، اس لیے ادارے کو اپنے حجم اور ملازمتوں کی نوعیت کے مطابق کوئی ایک بہترین طریقہ (مثلاً بڑے اداروں کے لیے پوائنٹ میتھڈ) منتخب کرنا چاہیے۔'
  }
];

for (const l of longQuestions) {
  insLong.run(lId, l.stem, l.correct, l.explanation, l.urdu_answer);
}
console.log(`Inserted ${longQuestions.length} Long Questions for MGT501 Lecture 14.`);

const total = db.prepare("SELECT COUNT(*) as c FROM questions WHERE lecture_id = ?").get(lId);
console.log(`Total questions for MGT501 Lecture 14 in local DB: ${total.c}`);
