import type { InteractiveLesson } from '../types';

export const mgt501Lecture1: InteractiveLesson = {
  subjectSlug: 'mgt501',
  lectureNumber: 1,
  durationMinutes: 35,
  source: 'authored',
  title: {
    roman: 'Introduction to HRM — Logon Ko Manage Karne Ka Fun',
    en: 'Introduction to HRM — Managing People Effectively',
  },
  subtitle: {
    roman: '35-Minute Interactive Class (Dr. Mukhtar Ahmed Lecture 1): Examples, Diagrams & Activities ke Saath',
    en: '35-Minute Interactive Class (Lesson 1): Stories, Diagrams & Hands-On Activities',
  },
  teacherIntro: {
    roman:
      'Assalam-o-Alaikum class! Aaj hum MGT501 (Human Resource Management) ka pehla lecture parheinge. Yaad rakhein: har company ke paas paisa, machines aur buildings hoti hain, magar jo cheez ek company ko number-1 banati hai woh uske LOG (Human Resources) hain. Chalein 35 minute mein poora Lesson 1 crystal-clear karte hain!',
    en:
      'Welcome to MGT501! Every company can buy machines, buildings, and technology — yet only ONE resource creates a lasting difference: its PEOPLE. In the next 35 minutes, we will turn Lesson 1 into an interactive class with visuals and real-world challenges.',
  },
  objectives: [
    {
      roman: 'HRM ki tareef, Organization ke 3 ajza aur Management ke functions samajhna.',
      en: 'Describe HRM, the three components of an organization, and core management functions.',
    },
    {
      roman: 'HRM ke 8 bunyadi functions aur 6 growing importance factors pehchanna.',
      en: 'Explain the core functions of HRM and the 6 factors behind its growing importance.',
    },
    {
      roman: 'Competitive Advantage, 7 personnel mistakes aur 4 modern HR challenges samajhna.',
      en: 'Explain why HRM matters (results, avoiding mistakes, competitive advantage) and 4 modern challenges.',
    },
    {
      roman: 'Course ke 42-module road-map aur 6 key terms (Stakeholders, Motivation, etc.) par grip banana.',
      en: 'Overview the HRM course road-map and master all 6 key handout definitions.',
    },
  ],
  takeaways: [
    {
      roman: 'Organization = People + Purpose + Structure. HRM staffing (people) function ko handle karta hai.',
      en: 'Organization = People + Purpose + Structure. HRM carries out the staffing (people) function of management.',
    },
    {
      roman: 'HRM sirf hiring nahi: ismein Staffing, Development, Compensation, Safety, Labor Relations, Records aur Research shamil hain.',
      en: 'HRM covers Staffing, Development, Compensation & Benefits, Safety & Health, Labor Relations, Records, and HR Research.',
    },
    {
      roman: 'Logon ki skills (People-embodied know-how) hi Organization ki Core Competencies aur Competitive Advantage banati hain.',
      en: 'People-embodied know-how builds an organization’s Core Competencies and unmatched Competitive Advantage.',
    },
    {
      roman: 'Aaj ke 4 baray HR challenges: Attract, Develop, Motivate, aur Retain (Keep) talented people.',
      en: 'Four present-era HR challenges: Attract, Develop, Motivate, and Keep (Retain) talented people.',
    },
  ],
  revisionItems: [
    {
      category: 'MUST_MEMORIZE',
      title: { roman: 'Organization ke 3 Components', en: 'Three Components of an Organization' },
      detail: {
        roman: '1) People, 2) Purpose, 3) Structure — Organization logon ki ek systematic tarteeb hai jo kisi khas maqsad ke liye kaam karti hai.',
        en: '1) People, 2) Purpose, 3) Structure — a systematic arrangement of people to accomplish a specific purpose.',
      },
    },
    {
      category: 'MUST_MEMORIZE',
      title: { roman: 'HRM & Core Key Terms (Handout p. 6)', en: 'HRM & Core Key Terms (Handout p. 6)' },
      detail: {
        roman: 'HRM = staffing function. Manager = jo doosron ki activities direct kare. Stakeholders = jo organization ke faislon se direct/indirect mutasir hon.',
        en: 'HRM = staffing/people policies & practices. Manager = directs others’ activities. Stakeholders = anyone directly/indirectly affected by org decisions.',
      },
    },
    {
      category: 'MUST_UNDERSTAND',
      title: { roman: 'Core Competencies & Competitive Advantage', en: 'Core Competencies & Competitive Advantage' },
      detail: {
        roman: 'Competitors technology aur paisa copy kar sakte hain, magar skilled aur creative workforce (people-embodied know-how) copy nahi ho sakti.',
        en: 'Rivals can copy machinery and capital, but people-embodied know-how creates unique Core Competencies and Competitive Advantage.',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: '7 Common Personnel Mistakes', en: '7 Common Personnel Mistakes Avoided by HRM' },
      detail: {
        roman: 'Ghalat banda hire karna, high turnover, kam effort, discrimination lawsuits, unsafe practices, training ki kami, aur unfair labor practices.',
        en: 'Wrong hiring, high turnover, poor effort, court lawsuits for discrimination, safety citations, lack of training, and unfair labor practices.',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: '6 Factors of Growing HRM Importance', en: '6 Factors Behind Growing Importance of HRM' },
      detail: {
        roman: 'Worker needs, Manager job complexity, Legislation/litigation, Consistency/equity, Special expertise (testing/pay), aur High Labor Cost.',
        en: 'Worker needs accommodation, job complexity, legislation/litigation, consistency/equity, specialized HR expertise, and high labor cost.',
      },
    },
    {
      category: 'EXTRA_KNOWLEDGE',
      title: { roman: '3 Stakeholders of Successful HRM', en: '3 Stakeholders Benefiting from Successful HRM' },
      detail: {
        roman: 'Organization (zyada profit/market value), Employees (job security, high wages), aur Society (behtar standard of living, strong ethics).',
        en: 'Organization (profitability & market value), Employees (job security & wages), and Society (higher standard of living & ethics).',
      },
    },
  ],
  segments: [
    {
      id: 'hrm-basics',
      minutes: 4,
      tag: { roman: '1. Intro & Basics', en: '1. Intro & Basics' },
      title: {
        roman: 'Organization Kya Hai aur "Human + Resource + Management" Ka Asal Matlab?',
        en: 'What Is an Organization & Breaking Down "Human + Resource + Management"',
      },
      teacherTalk: [
        {
          roman:
            'Sochain ek cricket team, ek hospital, ya ek software company — yeh sab "Organizations" hain. Har organization 3 cheezon se banti hai: People (log), Purpose (maqsad), aur Structure (kaam ki tarteeb). Agar in mein se ek bhi nikal dein to organization khatam!',
          en:
            'Think of a cricket team, a hospital, or a software house — all of them are Organizations built on 3 pillars: People, Purpose, and Structure. Remove any single pillar and the organization collapses.',
        },
        {
          roman:
            'Ab lafz "HRM" ko 3 tukron mein torein: Human (insan — ek social animal), Resource (company ke wasail: Human, Physical, Financial, Technical, Informational), aur Management (Planning, Organizing, Leading, Controlling). Simple lafzon mein: HRM woh managerial function hai jo company ki zarooriyat ko employees ki skills aur abilities se match karta hai!',
          en:
            'Now break "HRM" into three words: Human (social beings), Resources (Human, Physical, Financial, Technical, Informational), and Management (Planning, Organizing, Leading, Controlling). Simply put, HRM matches an organization’s needs to the skills and abilities of its employees!',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 1: Organization ke 3 Pillars se HRM aur Goal Achievement tak ka safar',
          en: 'Figure 1: From Organization Components and Management Functions to HRM',
        },
        chart: `flowchart LR
  O["Organization: People + Purpose + Structure"] --> M["Management: Plan, Organize, Staff, Lead, Control"]
  M --> H["HRM (Staffing Function)"]
  H --> G["Match Org Needs with Employee Skills"]`,
      },
      task: {
        kind: 'fill-blank',
        prompt: {
          roman: 'Quick Check: Every organization has three basic components — People, Purpose, and ______.',
          en: 'Quick Check: Every organization has three basic components — People, Purpose, and ______.',
        },
        wordBank: ['Machinery', 'Structure', 'Marketing', 'Profit'],
        correctWord: 'Structure',
        reactionRight: {
          roman: 'Shabash! People + Purpose + Structure — yeh teeno mil kar har organization ki bunyad banate hain.',
          en: 'Spot on! People, Purpose, and Structure form the three foundational pillars of every organization.',
        },
        reactionWrong: {
          roman: 'Qareeb thay, magar sahi jawab "Structure" hai! People, Purpose aur Structure teen basic components hain.',
          en: 'Not quite! The third basic component is "Structure" (alongside People and Purpose).',
        },
        simpleReexplanation: {
          roman: 'Aasan misaal: log jama hon (People) aur match jeetne ka goal ho (Purpose), magar captain, bowler aur batsman ke roles tay na hon (Structure) to team nahi chal sakti!',
          en: 'Simple analogy: even with players (People) and a goal to win (Purpose), without clear team roles (Structure), a cricket team falls apart.',
        },
        xp: 20,
      },
    },
    {
      id: 'hrm-functions',
      minutes: 6,
      tag: { roman: '2. 8 HRM Functions', en: '2. 8 HRM Functions' },
      title: {
        roman: 'HRM Department Asal Mein Kya Kya Kaam Karta Hai?',
        en: 'What Does an HR Department Actually Do? (8 Core Functions)',
      },
      teacherTalk: [
        {
          roman:
            'Bohat log samajhte hain ke HR ka kaam sirf interviews lena aur chhutiyan approve karna hai. Bilkul ghalat! Har manager 5 kaam karta hai (Planning, Organizing, Staffing, Leading, Controlling), aur HRM khaas tor par "Staffing" (people management) policies aur practices sambhalta hai.',
          en:
            'Many students think HR only conducts interviews and approves leave. Not true! Every manager performs five functions (Planning, Organizing, Staffing, Leading, Controlling), and HRM handles the policies and practices for the Staffing (people) function.',
        },
        {
          roman:
            'Company chhoti ho ya bari, HR department ko yeh 8 aham functions karne parte hain. Har card par click kar ke dekhein:',
          en:
            'Regardless of company size, an HR department performs these interconnected functions. Tap any card to inspect it:',
        },
      ],
      visual: {
        kind: 'cards',
        caption: {
          roman: 'HRM ke Bunyadi Functions (Click kar ke detail kholein)',
          en: 'Core Functions of HRM (Tap to expand each function)',
        },
        items: [
          {
            badge: '01',
            tag: 'MUST_MEMORIZE',
            accent: 'violet',
            title: { roman: 'Staffing (Planning, Recruitment, Selection)', en: 'Staffing (HRP, Recruitment & Selection)' },
            detail: {
              roman: 'Sahi logon ko organization mein lana aur sahi job par rakhna.',
              en: 'Planning workforce needs, attracting candidates, and selecting the right people.',
            },
          },
          {
            badge: '02',
            tag: 'MUST_UNDERSTAND',
            accent: 'blue',
            title: { roman: 'Human Resource Development', en: 'Human Resource Development' },
            detail: {
              roman: 'Employees ko training aur career growth ke mawaqay dena taake performance barhay.',
              en: 'Training and developing employees so their skills stay sharp and future-ready.',
            },
          },
          {
            badge: '03',
            tag: 'MUST_UNDERSTAND',
            accent: 'emerald',
            title: { roman: 'Compensation & Benefits', en: 'Compensation & Benefits' },
            detail: {
              roman: 'Fair salary, bonuses, medical aur allowances ka nizam banana.',
              en: 'Rewarding employees fairly through salaries, incentives, and benefits packages.',
            },
          },
          {
            badge: '04',
            tag: 'EXAM_IMPORTANT',
            accent: 'amber',
            title: { roman: 'Safety, Health & Labor Relations', en: 'Safety, Health & Labor Relations' },
            detail: {
              roman: 'Workplace ko mehfooz rakhna, records maintain karna, HR research aur functions ko aapas mein jorna.',
              en: 'Ensuring safe work conditions, managing employee/union relations, keeping records, and HR research.',
            },
          },
        ],
      },
      task: {
        kind: 'guess',
        prompt: {
          roman: 'Concept Check: Management ke 5 basic functions mein se HRM kis function ki policies aur practices sambhalta hai?',
          en: 'Concept Check: Out of the 5 management functions, which one does HRM directly carry out?',
        },
        options: [
          { id: 'a', text: { roman: 'Staffing (People function)', en: 'Staffing (the people function)' } },
          { id: 'b', text: { roman: 'Manufacturing & Accounting', en: 'Manufacturing & Accounting' } },
          { id: 'c', text: { roman: 'Hardware Engineering', en: 'Hardware Engineering' } },
        ],
        correctId: 'a',
        reactionRight: {
          roman: 'Bilkul sahi! HRM management ke "Staffing" function (bringing people in, helping them perform, compensating & solving problems) ko handle karta hai.',
          en: 'Correct! HRM carries out the Staffing function — bringing people in, helping them perform, compensating them, and solving issues.',
        },
        reactionWrong: {
          roman: 'Yaad rakhein: Planning, Organizing, Staffing, Leading, Controlling mein se HRM "Staffing" function sambhalta hai.',
          en: 'Remember: among Planning, Organizing, Staffing, Leading, and Controlling, HRM specifically handles Staffing.',
        },
        simpleReexplanation: {
          roman: 'Staffing ka seedha matlab hai "logon se mutaliq har intezam" — hiring se le kar salary aur training tak.',
          en: 'Staffing simply means managing the people side of the organization from hiring to rewarding.',
        },
        xp: 20,
      },
    },
    {
      id: 'growing-importance',
      minutes: 8,
      tag: { roman: '3. Why HRM Grew (6 Factors)', en: '3. Growing Importance' },
      title: {
        roman: 'Pehle Sirf "Clerk" Hota Tha, Aaj HRM Itna Important Kyun Ban Gaya?',
        en: '6 Factors Driving the Growing Importance of HRM',
      },
      teacherTalk: [
        {
          roman:
            'Aaj ki companies ki kamyabi "people-embodied know-how" (logon ke andar mojood ilm aur hunar) par tikki hai — yehi knowledge company ki Core Competencies banati hai jo usay competitors se alag karti hai!',
          en:
            'Modern organizational success relies on "people-embodied know-how" — the skills and knowledge inside employees that build Core Competencies and set a company apart from rivals.',
        },
        {
          roman:
            'Handout mein 6 baray factors bataye gaye hain jinhon ne HRM ko har CEO ke liye zaroori bana diya: Workers ki personal needs, Manager ki barhti complexity, Laws & lawsuits, Consistency, Statistical selection expertise, aur High labor costs!',
          en:
            'Your handout highlights 6 forces behind HRM’s rise: accommodating worker needs, increased job complexity, legislation & lawsuits, consistency/equity, specialized HR expertise, and high labor costs.',
        },
      ],
      callout: {
        tone: 'story',
        badge: 'EXAM_IMPORTANT',
        label: { roman: 'Real-Life Misaal (Legislation & Equity)', en: 'Real-Life Example (Legislation & Equity)' },
        body: {
          roman: 'Agar ek company mein safety ya equal employment laws ki khilaf-warzi ho jaye to lakho-karoro ke lawsuits aur back-pay penalties lag sakte hain — aur bina HR coordination ke managers alag-alag unfair salaries de kar team mein narazgi paida kar dete hain.',
          en: 'Violating equal-employment or safety laws triggers costly lawsuits and penalties, while uncoordinated manager pay decisions destroy internal salary fairness.',
        },
      },
      task: {
        kind: 'match',
        prompt: {
          roman: 'Match-the-Following: Left side par HRM factor chunein aur right side par uske asli asar se milayein:',
          en: 'Match-the-Following: Pair each factor driving HRM’s importance with its real impact:',
        },
        pairs: [
          {
            id: 'f1',
            left: { roman: 'Accommodation to Workers’ Needs', en: 'Accommodation to Workers’ Needs' },
            right: { roman: 'Flexible schedules, parental leave & job sharing', en: 'Flexible schedules, parental leave & job sharing' },
          },
          {
            id: 'f2',
            left: { roman: 'Legislation & Litigation', en: 'Legislation & Litigation' },
            right: { roman: 'Equal pay, safety laws & lawsuits se bachao', en: 'Compliance with labor laws & avoiding penalties' },
          },
          {
            id: 'f3',
            left: { roman: 'Consistency', en: 'Consistency' },
            right: { roman: 'Fair salary structure aur promotion decisions', en: 'Fairness in compensation and promotions' },
          },
          {
            id: 'f4',
            left: { roman: 'Cost of Human Resource', en: 'Cost of Human Resource' },
            right: { roman: 'Absenteeism aur tardiness se barhta labor expense', en: 'Labor is largest expense; absenteeism raises cost' },
          },
        ],
        xp: 35,
      },
    },
    {
      id: 'why-concerned',
      minutes: 7,
      tag: { roman: '4. Competitive Advantage', en: '4. Competitive Advantage' },
      title: {
        roman: 'Hum HRM Ki Parwah Kyun Karein? (3 Reasons, 7 Mistakes & Stakeholder Win-Win)',
        en: 'Why Care About HRM? Results, Avoiding 7 Mistakes & Competitive Advantage',
      },
      teacherTalk: [
        {
          roman:
            'Koi bhi naya businessman pooch sakta hai: "Mujhe HRM kyun seekhna chahiye?" Iske 3 zabardast jawab hain: 1) Managers doosron ke zariye results hasil karte hain, 2) 7 aam personnel ghaltiyon (ghalat hiring, high turnover, lawsuits, training ki kami waghera) se bachne ke liye, aur 3) Competitive Advantage hasil karne ke liye!',
          en:
            'Why should ANY manager care about HRM? Three huge reasons: (1) Managers get results through others, (2) HRM prevents 7 costly personnel mistakes (wrong hires, high turnover, court lawsuits, unsafe practices, poor training), and (3) Only people create a lasting Competitive Advantage!',
        },
        {
          roman:
            'Sochain: Do companies ek hi tarah ke laptops, ek hi software aur ek hi raw material kharid sakti hain. To farq kaun dalta hai? Sirf Workforce ki creativity aur innovation! Jab HRM kamyab hota hai to teeno Stakeholders jeet-te hain:',
          en:
            'Think about it: rivals can buy the exact same computers, capital, and raw materials. The ONLY differentiator is an innovative, motivated workforce! Successful HRM rewards all three stakeholders:',
        },
      ],
      keyTerm: {
        term: 'Competitive Advantage',
        meaning: {
          roman: 'Koi bhi factor jo organization ko apni product/service competitors se alag karne aur market share barhane mein madad de (People sab se bada source hain).',
          en: 'Any factor allowing an organization to differentiate its products/services from competitors to grow market share.',
        },
      },
      quickRecap: {
        roman: 'HRM managers ko doosron se results dilwata hai, 7 ghaltiyon se bachata hai, aur teeno stakeholders (Org, Employee, Society) ke liye Competitive Advantage banata hai.',
        en: 'HRM gets results through others, prevents 7 personnel mistakes, and creates Competitive Advantage benefiting Org, Employees, and Society.',
      },
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 2: Successful HRM se teeno Stakeholders (Organization, Employee, Society) ko faida',
          en: 'Figure 2: How Successful HRM creates a Win-Win across Organization, Employees, and Society',
        },
        chart: `flowchart TD
  S["Successful HRM"] --> O["Organization: High Profitability, Sales/Employee & Market Value"]
  S --> E["Employee: Job Security, Opportunities & High Wages"]
  S --> SO["Society: Higher Standard of Living & Stronger Ethics"]`,
      },
      task: {
        kind: 'find-error',
        prompt: {
          roman: 'Spot the Error: Neeche ek student ke note mein ek concept ghalat likha hai — ghalati pehchanein:',
          en: 'Spot the Error: Identify the inaccurate claim inside this student note:',
        },
        statementOrCode: {
          roman: '"Aaj ki companies mein raw materials aur latest machinery sab se bara Competitive Advantage banati hain kyunki workforce ko to aasani se copy kiya ja sakta hai."',
          en: '"In modern firms, raw materials and identical machinery create the real Competitive Advantage, while employees are easily copied."',
        },
        options: [
          { id: 'a', text: { roman: 'Raw materials aur machines copy ho sakti hain — asli Competitive Advantage sirf Workforce banati hai', en: 'Machines/materials can be copied — ONLY Workforce creates real Competitive Advantage' } },
          { id: 'b', text: { roman: 'Competitive Advantage ka talluq sirf marketing budget se hota hai', en: 'Competitive Advantage depends strictly on advertising budget' } },
          { id: 'c', text: { roman: 'Is statement mein koi ghalati nahi hai', en: 'There is no error in this statement' } },
        ],
        correctId: 'a',
        hint: {
          roman: 'Sochein: do competitors ek hi factory machine kharid sakte hain ya ek jaisi creative team?',
          en: 'Think: can two competitors buy the exact same machine or clone creative, skilled people?',
        },
        reactionRight: {
          roman: 'Bilkul sahi error pakra! Tamam companies same tech aur raw material le sakti hain, sirf Workforce innovation aur Competitive Advantage banati hai.',
          en: 'Exact catch! Rivals can copy technology and raw materials; only Human Resources generate lasting Competitive Advantage.',
        },
        reactionWrong: {
          roman: 'Dubara dekhein! Raw materials aur machines copy ho sakti hain — logon (Manpower) ki creativity copy nahi ho sakti.',
          en: 'Look closer! Raw materials and machines are easily duplicated — only people create unmatched differentiation.',
        },
        simpleReexplanation: {
          roman: 'Misaal: do restaurants ek jaisa oven kharid lein, magar chef ki skill hi customer ko wapas laati hai!',
          en: 'Analogy: two restaurants can buy identical ovens, yet skilled chefs create the real competitive advantage.',
        },
        xp: 25,
      },
    },
    {
      id: 'challenges-roadmap',
      minutes: 7,
      tag: { roman: '5. Challenges & Roadmap', en: '5. Challenges & Roadmap' },
      title: {
        roman: 'Aaj ke 4 Baray HR Challenges aur Poore Course ka 42-Module Road-Map',
        en: '4 Present-Era HR Challenges & Your 42-Module Course Road-Map',
      },
      teacherTalk: [
        {
          roman:
            'Aaj ke dor mein HR managers ke samne 4 baray challenges kharay hain: (a) Achay logon ko Attract karna (acha mahol aur benefits de kar), (b) Unhein Develop karna (training ke zariye), (c) Unhein Motivate rakhna, aur (d) Talented logon ko Retain/Keep karna taake woh chor kar na jayein!',
          en:
            'Today’s HR managers face four big workforce challenges: (a) Attracting good people with strong work environments/benefits, (b) Developing skills through targeted training, (c) Motivating performance toward goals, and (d) Keeping/Retaining talented workers from leaving.',
        },
        {
          roman:
            'Aur poore MGT501 course mein hum inhi cheezon ko 42 modules mein step-by-step parheinge: Basics & Diversity -> HRP & Job Analysis -> Recruitment & Selection -> Training & Career -> Performance Appraisal & Compensation -> Health, Unions, Conflict, Leadership & International HRM!',
          en:
            'Across our 42-module MGT501 Road-Map, you will explore every stage step by step: Foundations & Diversity -> HRP & Job Analysis -> Recruitment & Selection -> Training & Career -> Appraisal & Compensation -> Safety, Unions, Leadership & International HRM!',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 3: HR Talent Lifecycle (4 Challenges) & Course Road-Map Flow',
          en: 'Figure 3: The 4 Modern HR Challenges & MGT501 Course Progression',
        },
        chart: `flowchart LR
  C1["1. Attract People"] --> C2["2. Develop (Training)"]
  C2 --> C3["3. Motivate Performance"]
  C3 --> C4["4. Keep / Retain Talent"]`,
      },
      task: {
        kind: 'classify',
        prompt: {
          roman: 'Drag or Tap Task: In scenarios ko sahi group ("HR Mistake to Avoid" vs "Modern HR Challenge") mein sort karein:',
          en: 'Drag or Tap Task: Sort each scenario into "HR Mistake to Avoid" vs "Modern HR Challenge":',
        },
        categoryA: { roman: 'HR Mistake to Avoid', en: 'HR Mistake to Avoid' },
        categoryB: { roman: 'Modern HR Challenge', en: 'Modern HR Challenge' },
        items: [
          {
            id: 'm1',
            text: { roman: 'Safety laws ki khilaf-warzi par company ko court notice milna', en: 'Company cited under safety laws or sued for discrimination' },
            answer: 'A',
          },
          {
            id: 'c1',
            text: { roman: 'Best engineers ko competitor company jane se rokna (Retention)', en: 'Keeping talented workers from detaching/leaving' },
            answer: 'B',
          },
          {
            id: 'm2',
            text: { roman: 'Bina training aur verification ke ghalat banda hire kar lena', en: 'Hiring the wrong person and skipping proper training' },
            answer: 'A',
          },
          {
            id: 'c2',
            text: { roman: 'Acha environment aur benefits de kar top talent ko bulana', en: 'Attracting skilled applicants with great environment/benefits' },
            answer: 'B',
          },
        ],
        xp: 35,
      },
    },
    {
      id: 'key-terms-wrap',
      minutes: 4,
      tag: { roman: '6. Key Terms & Case', en: '6. Key Terms & Case' },
      title: {
        roman: 'Handout ke 6 Key Terms & Real Scenario Challenge',
        en: '6 Handout Key Terms & Real-World Scenario Challenge',
      },
      teacherTalk: [
        {
          roman:
            'Lecture 1 ke aakhir mein diye gaye 6 Key Terms exam mein bar bar MCQs aur Short Questions mein aate hain. Neeche table mein inhein ek nazar mein pakka karein aur scenario puzzle solve karein!',
          en:
            'The 6 Key Terms at the end of Lesson 1 appear frequently in VU MCQs and Short Questions. Review this quick reference table and solve the final scenario challenge!',
        },
      ],
      visual: {
        kind: 'comparison',
        leftTitle: { roman: 'Key Term', en: 'Key Term' },
        rightTitle: { roman: 'Exact Definition', en: 'Handout Definition' },
        rows: [
          {
            label: { roman: 'Manager', en: 'Manager' },
            left: { roman: 'Activities direct karne wala fard', en: 'Person directing others' },
            right: {
              roman: 'Organization ka woh fard jo doosron ki activities direct kare aur management functions kare.',
              en: 'Individual in an organization who directs the activities of others.',
            },
          },
          {
            label: { roman: 'Motivation', en: 'Motivation' },
            left: { roman: 'Performance ko influence karna', en: 'Redirecting effort' },
            right: {
              roman: 'Motivational tools ke zariye doosron ki koshishon ko organization ke maqsad ki taraf morna.',
              en: 'Influencing performance and redirecting efforts toward organizational goals.',
            },
          },
          {
            label: { roman: 'Competitive Advantage', en: 'Competitive Advantage' },
            left: { roman: 'Market share barhane wala farq', en: 'Differentiation factor' },
            right: {
              roman: 'Koi bhi aisa factor jo product/service ko competitors se alag kare aur market share barhaye.',
              en: 'Any factor allowing an organization to differentiate its offering and grow market share.',
            },
          },
          {
            label: { roman: 'Stakeholders', en: 'Stakeholders' },
            left: { roman: 'Direct/indirect mutasir afraad', en: 'Affected individuals/groups' },
            right: {
              roman: 'Woh tamam individuals aur groups jo organization ke faislon se direct ya indirect mutasir hon.',
              en: 'All individuals and groups directly or indirectly affected by an organization’s decisions.',
            },
          },
        ],
      },
      task: {
        kind: 'reveal-check',
        prompt: {
          roman: 'Real Scenario (5 Marks): "Alpha Tech ke paas latest servers aur bara budget hai, magar managers bina HR se pooche alag salaries dete hain, staff chhutiyan zyada karta hai, aur talented developers company chor kar ja rahe hain." Lesson 1 ke kaun se 3 concepts yahan missing hain?',
          en: 'Real Scenario (5 Marks): "Alpha Tech has modern servers and huge capital, yet managers award uneven pay without consulting HR, absenteeism is soaring, and top developers are quitting." Which 3 Lesson 1 concepts explain these failures?',
        },
        hint: {
          roman: 'Hint: Factors "Consistency", "Cost of Human Resource", aur Challenge "To Keep Talented People" sochein!',
          en: 'Hint: Think of Consistency, Cost of HR (absenteeism), and Talent Retention.',
        },
        answer: {
          roman: '1) Consistency & Equity ki kami (HR ke baghair uneven salary decisions), 2) Cost of Human Resource masla (absenteeism/tardiness se laagat barh rahi hai), 3) Talent Retention failure ("To Keep Talented People" challenge hal nahi hua, jis se Competitive Advantage khatam ho raha hai).',
          en: '1) Lack of Consistency/Equity (uncoordinated manager pay decisions), 2) High Cost of HR (rising labor cost due to absenteeism), and 3) Failure in Keeping Talented People (losing skilled workforce and Competitive Advantage).',
        },
        xp: 30,
      },
    },
  ],
  finalQuiz: [
    {
      id: 'mgt1-q1',
      segmentId: 'hrm-basics',
      topicTag: { roman: 'Organization Components', en: 'Organization Components' },
      prompt: {
        roman: 'Organization ke teen bunyadi components kaun se hain?',
        en: 'What are the three basic components of an organization?',
      },
      options: [
        { id: 'a', text: { roman: 'Machines, Money, Building', en: 'Machines, Money, Building' } },
        { id: 'b', text: { roman: 'People, Purpose, Structure', en: 'People, Purpose, Structure' } },
        { id: 'c', text: { roman: 'Sales, Marketing, Profit', en: 'Sales, Marketing, Profit' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Organization logon (People) ki ek munazzam tarteeb (Structure) hai jo kisi maqsad (Purpose) ko poora karne ke liye kaam karti hai.',
        en: 'An organization consists of People arranged in a Structure to achieve a specific Purpose.',
      },
    },
    {
      id: 'mgt1-q2',
      segmentId: 'growing-importance',
      topicTag: { roman: 'Legislation & HRM Factors', en: 'Legislation & HRM Factors' },
      prompt: {
        roman: 'Kaun se chaar areas legislation (state laws) se sab se zyada mutasir hue hain?',
        en: 'Which four areas in HRM have been influenced most by legislation?',
      },
      options: [
        { id: 'a', text: { roman: 'Equal employment, Compensation, Safety, Labor relations', en: 'Equal employment, Compensation, Safety, Labor relations' } },
        { id: 'b', text: { roman: 'Advertising, Logo design, Packaging, Sales', en: 'Advertising, Logo design, Packaging, Sales' } },
        { id: 'c', text: { roman: 'Hardware repair, Transport, Electricity, Rent', en: 'Hardware repair, Transport, Electricity, Rent' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Handout ke mutabiq Equal employment, Compensation, Safety aur Labor relations qanooni tor par sab se zyada sensitive hain.',
        en: 'Legislation heavily regulates equal employment, compensation, workplace safety, and labor relations.',
      },
    },
    {
      id: 'mgt1-q3',
      segmentId: 'why-concerned',
      topicTag: { roman: 'Competitive Advantage', en: 'Competitive Advantage' },
      prompt: {
        roman: 'Tamam resources mein se kaun sa resource company ko asli Competitive Advantage deta hai?',
        en: 'Among all resources possessed by an organization, which one truly creates Competitive Advantage?',
      },
      options: [
        { id: 'a', text: { roman: 'Raw Material', en: 'Raw Material' } },
        { id: 'b', text: { roman: 'Manpower / Human Resources', en: 'Manpower / Human Resources' } },
        { id: 'c', text: { roman: 'Office Building', en: 'Office Building' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Technology, capital aur raw material copy ho sakte hain, sirf Workforce innovation aur creativity ke zariye Competitive Advantage banati hai.',
        en: 'Rivals can acquire the same tech and finance, whereas only Human Resources generate unique innovation and competitive edge.',
      },
    },
    {
      id: 'mgt1-q4',
      segmentId: 'challenges-roadmap',
      topicTag: { roman: 'Present-Era Challenges', en: 'Present-Era HR Challenges' },
      prompt: {
        roman: 'In mein se kaun sa aaj ke dor ke 4 HR challenges mein shamil HAI?',
        en: 'Which of the following is one of the 4 main HR challenges in the present era?',
      },
      options: [
        { id: 'a', text: { roman: 'To Attract, Develop, Motivate, and Keep Talented People', en: 'To Attract, Develop, Motivate, and Keep Talented People' } },
        { id: 'b', text: { roman: 'To Stop Training Employees', en: 'To Stop Training Employees' } },
        { id: 'c', text: { roman: 'To Ignore Worker Personal Needs', en: 'To Ignore Worker Personal Needs' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Aaj ke 4 baray challenges hain: Attract, Develop, Motivate, aur Keep (Retain) talented people.',
        en: 'Managers must attract, develop, motivate, and retain talented people to sustain organizational goals.',
      },
    },
    {
      id: 'mgt1-q5',
      segmentId: 'key-terms-wrap',
      topicTag: { roman: 'Core Competencies', en: 'Core Competencies' },
      prompt: {
        roman: 'Organization ke members ke andar mojood ilm aur skills ("people-embodied know-how") kis cheez ki bunyad rakhti hain?',
        en: 'People-embodied know-how embedded in an organization’s members is the foundation of its ______.',
      },
      options: [
        { id: 'a', text: { roman: 'Core competencies', en: 'Core competencies' } },
        { id: 'b', text: { roman: 'Absenteeism', en: 'Absenteeism' } },
        { id: 'c', text: { roman: 'Personnel mistakes', en: 'Personnel mistakes' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Yeh integrated knowledge base Core Competencies banati hai jo company ko competitors se alag kar ke customers ko value deti hai.',
        en: 'This knowledge base forms an organization’s Core Competencies, distinguishing it from competitors and delivering customer value.',
      },
    },
  ],
};
