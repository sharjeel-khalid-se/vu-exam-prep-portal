import type { InteractiveLesson } from '../types';

export const mgt501Lecture2: InteractiveLesson = {
  subjectSlug: 'mgt501',
  lectureNumber: 2,
  durationMinutes: 35,
  source: 'authored',
  title: {
    roman: 'Essentials of Management — Functions, Levels, Skills, Roles & HRM Connection',
    en: 'Essentials of Management — Functions, Levels, Skills, Roles & HRM Connection',
  },
  subtitle: {
    roman: '35-Minute Interactive Class (Lesson 2): Managerial Skills Simulator, POLC aur Mintzberg Roles',
    en: '35-Minute Interactive Class (Lesson 2): Skills Simulator, POLC Functions & Mintzberg Roles',
  },
  teacherIntro: {
    roman:
      'Assalam-o-Alaikum class! Lesson 1 mein hum ne dekha ke HRM logon ko manage karta hai. Aaj Lesson 2 mein hum seekheinge ke "Management" khud kya hai, achay managers Effective aur Efficient dono kaise hote hain, kaun si skills kis level par chahiyein, aur HR Manager Line ya Staff manager hota hai!',
    en:
      'Welcome back! In Lesson 1 we saw that HRM manages people. Today in Lesson 2 we uncover Management itself: Effectiveness vs. Efficiency, the 4 POLC functions, Management Levels & Skills, Mintzberg’s 10 Roles, and how Line vs. Staff managers work with HRM!',
  },
  objectives: [
    {
      roman: 'Management ki tareef aur Effectiveness ("Doing the Right Things") vs Efficiency ("Doing Things Right") ka farq samajhna.',
      en: 'Define Management and contrast Effectiveness ("Doing the Right Things") vs. Efficiency ("Doing Things Right").',
    },
    {
      roman: 'Management ke 4 functions (Planning, Organizing, Leading, Controlling) aur unke outcomes yaad karna.',
      en: 'Master the 4 functions of management (Planning, Organizing, Leading, Controlling) and their exact outcomes.',
    },
    {
      roman: 'Managers ki 3 types/levels, 3 managerial skills (Technical, Human, Conceptual) aur Mintzberg ke 10 roles samajhna.',
      en: 'Distinguish the 3 managerial levels, 3 skill sets, and 10 managerial roles.',
    },
    {
      roman: 'Line Manager vs Staff Manager aur Management-HRM relationship samajhna.',
      en: 'Differentiate Line vs. Staff managers and explain how HRM boosts overall organizational performance.',
    },
  ],
  takeaways: [
    {
      roman: 'Productivity = Efficiency (minimum waste: Doing Things Right) × Effectiveness (achieving right goals: Doing the Right Things).',
      en: 'Productivity = Efficiency (Doing Things Right) × Effectiveness (Doing the Right Things).',
    },
    {
      roman: 'Outcomes: Planning -> Strategy | Organizing -> Organizational Structure | Leading -> Motivation & Commitment | Controlling -> Performance Measurement.',
      en: 'Outcomes: Planning -> Strategy | Organizing -> Structure | Leading -> Motivation & Commitment | Controlling -> Performance Regulation.',
    },
    {
      roman: 'Top Managers ko Conceptual skills sab se zyada, First-Line ko Technical skills sab se zyada, aur Human skills har level par aham hain.',
      en: 'Top Managers need Conceptual skills most, First-Line need Technical skills most, and Human skills matter equally at every level.',
    },
    {
      roman: 'Line Manager subordinates ko direct karta hai; Staff Manager advise/assist karta hai — HR Managers aam tor par Staff Managers hote hain.',
      en: 'Line Managers direct subordinates; Staff Managers advise/assist them — HR managers are generally Staff Managers.',
    },
  ],
  revisionItems: [
    {
      category: 'MUST_MEMORIZE',
      title: { roman: 'Efficiency vs. Effectiveness Formula', en: 'Efficiency vs. Effectiveness Formula' },
      detail: {
        roman: 'Productivity = Efficiency (Outputs/Inputs, "Doing Things Right") × Effectiveness (Choosing & achieving right goals, "Doing the Right Things").',
        en: 'Productivity = Efficiency ("Doing Things Right", minimal waste) × Effectiveness ("Doing the Right Things Right", right goal achievement).',
      },
    },
    {
      category: 'MUST_MEMORIZE',
      title: { roman: '4 Management Functions & Their Outcomes', en: '4 Management Functions & Outcomes' },
      detail: {
        roman: 'Planning -> Strategy | Organizing -> Structure | Leading -> Motivation & Commitment | Controlling -> Performance measurement & regulation.',
        en: 'Planning -> Strategy | Organizing -> Structure | Leading -> Motivation & Commitment | Controlling -> Performance measurement & adjustment.',
      },
    },
    {
      category: 'MUST_UNDERSTAND',
      title: { roman: '3 Managerial Levels & 3 Skills', en: '3 Managerial Levels & 3 Skills' },
      detail: {
        roman: 'Strategic/Top -> Conceptual skills max. Tactical/Middle ("Working Leaders") -> Balanced. Operational/First-Line -> Technical skills max. Human skills har jagah vital!',
        en: 'Top -> Conceptual max. Middle ("Working Leaders") -> Balanced. First-Line -> Technical max. Human/Interpersonal skills vital at ALL levels.',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: 'Mintzberg ke 10 Managerial Roles (3 Groups)', en: 'Mintzberg’s 10 Roles (3 Categories)' },
      detail: {
        roman: 'Interpersonal (Figurehead, Leader, Liaison) | Informational (Monitor, Disseminator, Spokesperson) | Decisional (Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator).',
        en: 'Interpersonal (Figurehead, Leader, Liaison) | Informational (Monitor, Disseminator, Spokesperson) | Decisional (Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator).',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: 'Line Manager vs. Staff Manager', en: 'Line Manager vs. Staff Manager' },
      detail: {
        roman: 'Line Manager: Boss hota hai aur basic goals poora karne ke liye subordinates ko direct karta hai. Staff Manager: Line managers ko advise/assist karta hai (jaise HR Manager).',
        en: 'Line Manager directs subordinates toward core goals. Staff Manager assists and advises line managers (HR managers are typically Staff Managers).',
      },
    },
    {
      category: 'EXTRA_KNOWLEDGE',
      title: { roman: '6 Factors Managed with HRM Help', en: '6 Factors Improved by HRM' },
      detail: {
        roman: 'Productivity, Operations, Relationships, Conflict, Stress, aur Reward Systems. Effective HRM -> Effective Organization!',
        en: 'Productivity, Operations, Relationships, Conflict, Stress, and Reward Systems. Effective HRM drives Effective Organizations.',
      },
    },
  ],
  segments: [
    {
      id: 'mgmt-eff',
      minutes: 5,
      tag: { roman: '1. Efficiency vs Effectiveness', en: '1. Efficiency vs Effectiveness' },
      title: {
        roman: 'Management Kya Hai? — "Doing Things Right" vs. "Doing the Right Things"',
        en: 'What Is Management? — Efficiency vs. Effectiveness',
      },
      teacherTalk: [
        {
          roman:
            'Management resources (insan, paisa, waqt, saman) ke saath mil kar organization ke goals hasil karne ka process hai. Magar ek "acha manager" do cheezon par ek saath nazar rakhta hai: Effectiveness aur Efficiency!',
          en:
            'Management is the process of working with resources to accomplish organizational goals. Great managers never focus on just one metric — they balance BOTH Effectiveness and Efficiency.',
        },
        {
          roman:
            'Ek funny misaal sochein: Ek banda behtareen machine se 10 minute mein bina paisa zaya kiye ek bohat gehra kuan (well) khod deta hai — woh bohot EFFICIENT hai! Magar jab dekha to pata chala zameen mein neeche pani hi nahi tha, ghalat jagah khod diya — yani EFFECTIVE bilkul nahi! Yaad rakhein: Productivity = Efficiency × Effectiveness.',
          en:
            'Imagine drilling a well super fast with zero wasted fuel — high Efficiency ("Doing Things Right")! Yet if you drilled in a dry spot where nobody needs water, you achieved the wrong goal — zero Effectiveness ("Doing the Right Things"). Remember: Productivity = Efficiency × Effectiveness!',
        },
      ],
      visual: {
        kind: 'comparison',
        leftTitle: { roman: 'Efficiency ("Doing Things Right")', en: 'Efficiency ("Doing Things Right")' },
        rightTitle: { roman: 'Effectiveness ("Doing the Right Things")', en: 'Effectiveness ("Doing the Right Things")' },
        rows: [
          {
            label: { roman: 'Asal Matlab', en: 'Meaning' },
            left: { roman: 'Kam se kam wastage ke saath goals hasil karna (money, time, materials)', en: 'Minimum waste of money, time, materials, and people' },
            right: { roman: 'Sahi goals chunna aur unhein hasil karna', en: 'Choosing the right goals and achieving them' },
          },
          {
            label: { roman: 'Measure / Ratio', en: 'Measure' },
            left: { roman: 'Outputs / Inputs ka ratio', en: 'Ratio of outputs to inputs' },
            right: { roman: 'External environment (customers, suppliers, regulators) ki zaroorat se mutabiqat', en: 'Degree outputs match external environment needs' },
          },
        ],
      },
      task: {
        kind: 'true-false',
        prompt: {
          roman: 'VU Trap Check (True / False): Efficiency ka matlab hai "Doing the Right Things", aur Effectiveness ka matlab hai "Doing Things Right".',
          en: 'VU Trap Check (True / False): Efficiency means "Doing the Right Things", while Effectiveness means "Doing Things Right".',
        },
        correct: false,
        reactionRight: {
          roman: 'Shabash! Aap ne classic trap pakar liya — yeh ulta likha tha! Efficiency = Doing Things Right (resources bachana), Effectiveness = Doing the Right Things (sahi goal).',
          en: 'Spot on! You dodged the classic exam trap — they were swapped! Efficiency = Doing Things Right; Effectiveness = Doing the Right Things Right.',
        },
        reactionWrong: {
          roman: 'Phans gaye! Yeh statement FALSE hai. Trick yaad rakhein: "EffiCIency" = things right (inputs/cost), "EffeCTiveness" = Right Things (target/goal).',
          en: 'Caught in the trap! This is FALSE. Memory hook: Efficiency = Doing Things Right (low waste); Effectiveness = Doing the Right Things (right goal).',
        },
        simpleReexplanation: {
          roman: 'Efficiency andar ke kaam ki safai aur bachat dekhti hai; Effectiveness bahar ke customer ke mutabiq sahi goal poora karne ko kehti hai.',
          en: 'Efficiency is about minimal internal waste; Effectiveness is about hitting the right external goal.',
        },
        xp: 25,
      },
    },
    {
      id: 'polc-functions',
      minutes: 7,
      tag: { roman: '2. POLC Functions', en: '2. POLC Functions' },
      title: {
        roman: 'Management ke 4 Bunyadi Functions: Planning, Organizing, Leading & Controlling',
        en: 'The 4 Traditional Functions of Management & Their Exact Outcomes',
      },
      teacherTalk: [
        {
          roman:
            'Koi bhi manager effective aur efficient banne ke liye 4 traditional functions chalata hai: Planning (sochna aur strategy banana), Organizing (banday aur resources jorna), Leading (motivate karna), aur Controlling (check aur adjust karna).',
          en:
            'To achieve efficiency and effectiveness, every manager executes four traditional functions: Planning, Organizing, Leading, and Controlling.',
        },
        {
          roman:
            'Exam mein aksar har function ka EXACT OUTCOME poocha jata hai — diagram dekhein aur phir Match-the-Following se pakka karein:',
          en:
            'Exams frequently test the EXACT OUTCOME produced by each function — inspect the loop below and lock them in with the matching task:',
        },
      ],
      keyTerm: {
        term: 'POLC Management Functions',
        meaning: {
          roman: 'Planning (Strategy), Organizing (Structure), Leading (Motivation & Commitment), aur Controlling (Performance measurement & adjustment).',
          en: 'Planning (Strategy), Organizing (Structure), Leading (Motivation & Commitment), and Controlling (Performance measurement & regulation).',
        },
      },
      quickRecap: {
        roman: 'Pehle Plan (Strategy), phir Organize (Structure), phir Lead (Motivate), aur aakhir mein Control (Measure & Fix)!',
        en: 'First Plan (Strategy), then Organize (Structure), then Lead (Motivate), and finally Control (Measure & Adjust)!',
      },
      visual: {
        kind: 'stepper',
        caption: {
          roman: 'Step-by-Step Walkthrough: 4 Management Functions',
          en: 'Step-by-Step Walkthrough: 4 Management Functions',
        },
        steps: [
          {
            badge: '1',
            title: { roman: 'Planning -> Strategy', en: 'Planning -> Strategy' },
            detail: {
              roman: 'Goals tay karna, current situation analyze karna aur future actions decide karna. Outcome: Organization’s Strategy.',
              en: 'Specifying goals to achieve and deciding actions in advance. Outcome: Organization’s Strategy.',
            },
          },
          {
            badge: '2',
            title: { roman: 'Organizing -> Org Structure', en: 'Organizing -> Org Structure' },
            detail: {
              roman: 'Human, financial, physical resources ko jama kar ke jobs aur units mein baantna. Outcome: Organizational Structure.',
              en: 'Assembling and coordinating resources, grouping jobs into units. Outcome: Organizational Structure.',
            },
          },
          {
            badge: '3',
            title: { roman: 'Leading -> Motivation', en: 'Leading -> Motivation' },
            detail: {
              roman: 'Logon ko direct, communicate aur inspire karna taake woh high performers banein. Outcome: High Motivation & Commitment.',
              en: 'Stimulating, directing, and motivating people toward goals. Outcome: High Motivation & Commitment.',
            },
          },
          {
            badge: '4',
            title: { roman: 'Controlling -> Regulation', en: 'Controlling -> Regulation' },
            detail: {
              roman: 'Progress monitor karna ("Kya results goals ke mutabiq hain?") aur masail theek karna. Outcome: Performance measurement & regulation.',
              en: 'Monitoring progress against standards and correcting problems. Outcome: Performance measurement & regulation.',
            },
          },
        ],
      },
      task: {
        kind: 'order-steps',
        prompt: {
          roman: 'Order the Steps: Management Process ke 4 functions ko sahi logical tarteeb (Step 1 se Step 4) mein lagayein:',
          en: 'Order the Steps: Arrange the 4 Management Functions in their logical process sequence (1 to 4):',
        },
        steps: [
          { id: 's1', text: { roman: 'Planning (Goals aur strategy tay karna)', en: 'Planning (Specify goals & strategy)' } },
          { id: 's2', text: { roman: 'Organizing (Structure aur resources arrange karna)', en: 'Organizing (Build structure & allocate resources)' } },
          { id: 's3', text: { roman: 'Leading (Team ko motivate aur guide karna)', en: 'Leading (Motivate & direct people)' } },
          { id: 's4', text: { roman: 'Controlling (Performance check aur adjust karna)', en: 'Controlling (Monitor & correct deviations)' } },
        ],
        reactionRight: {
          roman: 'Perfect order! Planning -> Organizing -> Leading -> Controlling har manager ka golden loop hai!',
          en: 'Perfect order! Planning -> Organizing -> Leading -> Controlling is the classic management cycle!',
        },
        reactionWrong: {
          roman: 'Abhi tarteeb sahi nahi hai — yaad rakhein pehle Plan banta hai, phir Organize, phir Lead, aur end par Control!',
          en: 'Not quite in order — remember: first Plan, then Organize, then Lead, and finally Control!',
        },
        xp: 35,
      },
    },
    {
      id: 'levels-skills',
      minutes: 8,
      tag: { roman: '3. Levels & Skills Lab', en: '3. Levels & Skills Lab' },
      title: {
        roman: 'Managers ki 3 Levels aur Kaun Si Skill Kis Level Par Sab Se Zaroori?',
        en: '3 Managerial Levels, Universality & Interactive Skills Simulator',
      },
      teacherTalk: [
        {
          roman:
            'Football team haar jaye to owner players nahi badalta, pehle COACH ko fire karta hai! Kyunki managers "Universal" hain (har idaray — hospital, school, business — mein hote hain) aur kamyabi ya nakaami ki zimmedari manager par hoti hai.',
          en:
            'When a football team keeps losing, the owner fires the coach, not the team! Why? Management is universal across schools, hospitals, and corporations — and managers carry responsibility for success or failure.',
        },
        {
          roman:
            'Traditionally managers 3 levels par hote hain: Top/Strategic Managers (long-term vision), Middle/Tactical Managers ("Working Leaders" jo strategy ko actions mein badalte hain), aur First-Line/Operational Managers (Supervisors — aap ki pehli management job!). Neeche tabs click kar ke har level ki skills animate hote dekhein:',
          en:
            'Organizations traditionally have 3 levels: Strategic/Top Managers (long-term goals), Tactical/Middle Managers ("Working Leaders" translating plans), and Operational/First-Line Managers (Supervisors — likely your first management role!). Tap each level below to see how Technical, Human, and Conceptual skills shift:',
        },
      ],
      visual: {
        kind: 'widget',
        widgetId: 'managerial-skills',
        caption: {
          roman: 'Interactive Simulator (Handout Page 9): Managerial Level chunein aur Skill levels dekhein',
          en: 'Interactive Simulator (Handout p. 9): Switch Manager Levels to inspect Skill Proportions',
        },
      },
      task: {
        kind: 'fill-blank',
        prompt: {
          roman: 'Exam Check: ______ skills are equally vital at EVERY level of management, while Conceptual skills are most needed by Top Managers.',
          en: 'Exam Check: ______ skills are equally vital at EVERY level of management, while Conceptual skills are most needed by Top Managers.',
        },
        wordBank: ['Technical', 'Human / Interpersonal', 'Accounting', 'Coding'],
        correctWord: 'Human / Interpersonal',
        reactionRight: {
          roman: '100% sahi! Logon ke saath kaam karne ki salahiyat (Human/Interpersonal skills) Top, Middle aur First-Line teeno levels par bohot zaroori hoti hai.',
          en: '100% right! Human/Interpersonal skills — communicating, motivating, and understanding people — stay crucial at every level.',
        },
        reactionWrong: {
          roman: 'Ghalat! Technical skills First-Line managers ko sab se zyada chahiyein, jabke Human / Interpersonal skills HAR level par equally zaroori hoti hain.',
          en: 'Not quite! Technical skills peak at First-Line level, whereas Human / Interpersonal skills are vital at EVERY level.',
        },
        simpleReexplanation: {
          roman: 'Sochain: CEO ho ya Supervisor, dono ko insanon se hi kaam karwana hai — is liye Human skills har jagah zaroori hain!',
          en: 'Think about it: whether CEO or Supervisor, every manager works through people — so Human skills never drop!',
        },
        xp: 25,
      },
    },
    {
      id: 'manager-roles',
      minutes: 7,
      tag: { roman: '4. Manager’s 10 Roles', en: '4. 10 Managerial Roles' },
      title: {
        roman: 'Manager ke 10 Roles (Interpersonal, Informational, Decisional)',
        en: 'The 10 Managerial Roles — People, Information & Decisions',
      },
      teacherTalk: [
        {
          roman:
            'Rozana ek manager ko sirf ek nahi balke 10 mukhtalif kirdar (roles) ada karne parte hain, jinhein 3 groups mein baanta gaya hai:',
          en:
            'Day-to-day, a manager wears 10 different hats grouped into 3 clean categories:',
        },
        {
          roman:
            '1) Interpersonal Roles (logon se milna-julna): Figurehead (ceremonial ribbon-cutting), Leadership (hire, train, motivate), Liaison (bahar/andar contacts banana).\n2) Informational Roles (maloomat ka markaz): Monitor (data jama karna), Disseminator (team mein info phelana), Spokesperson (bahar company ki numaindagi).\n3) Decisional Roles (faislay lena): Entrepreneur (naye projects), Disturbance Handler (achanak masail/crisis hal karna), Resource Allocator (budget/staff baantna), Negotiator (units ke saath deal karna).',
          en:
            '1) Interpersonal: Figurehead (ceremonial duties), Leadership (hire/train/motivate), Liaison (outside/inside contacts).\n2) Informational: Monitor (collect info), Disseminator (transmit info inside), Spokesperson (represent org outside).\n3) Decisional: Entrepreneur (new projects), Disturbance Handler (fix sudden crises), Resource Allocator (assign money/people), Negotiator (bargain for unit).',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 2: Manager ke 3 Role Categories aur 10 Sub-Roles',
          en: 'Figure 2: The 3 Categories and 10 Managerial Roles',
        },
        chart: `flowchart TD
  R["10 Managerial Roles"] --> I["Interpersonal: Figurehead, Leadership, Liaison"]
  R --> INF["Informational: Monitor, Disseminator, Spokesperson"]
  R --> D["Decisional: Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator"]`,
      },
      task: {
        kind: 'classify',
        prompt: {
          roman: 'Drag or Tap Task: In manager actions ko sahi group ("Informational Role" vs "Decisional Role") mein sort karein:',
          en: 'Drag or Tap Task: Sort each real manager action into "Informational Role" vs "Decisional Role":',
        },
        categoryA: { roman: 'Informational Role', en: 'Informational Role' },
        categoryB: { roman: 'Decisional Role', en: 'Decisional Role' },
        items: [
          {
            id: 'r1',
            text: { roman: 'Press conference mein company ka mauqaf bayan karna (Spokesperson)', en: 'Representing the company to media (Spokesperson)' },
            answer: 'A',
          },
          {
            id: 'r2',
            text: { roman: 'Factory strike ya achanak crisis foran solve karna (Disturbance Handler)', en: 'Fixing an unexpected crisis/strike (Disturbance Handler)' },
            answer: 'B',
          },
          {
            id: 'r3',
            text: { roman: 'Market reports se jama maloomat team ko email karna (Disseminator)', en: 'Sharing collected policy memos with staff (Disseminator)' },
            answer: 'A',
          },
          {
            id: 'r4',
            text: { roman: 'Naya product project launch karna & budget baantna (Entrepreneur / Allocator)', en: 'Launching new improvement project & dividing budget' },
            answer: 'B',
          },
        ],
        xp: 35,
      },
    },
    {
      id: 'line-staff-hrm',
      minutes: 5,
      tag: { roman: '5. Line vs Staff & HRM', en: '5. Line vs Staff & HRM' },
      title: {
        roman: 'Line Manager vs. Staff Manager & Management ka HRM se Talluq',
        en: 'Line vs. Staff Managers & Relationship Between Management and HRM',
      },
      teacherTalk: [
        {
          roman:
            'Aham farq samjhein: "Line Manager" woh hota hai jis ke paas authority hoti hai subordinates ko direct order dene ki (hamesha kisi ka boss hota hai, jaise Production ya Sales Manager). Jabke "Staff Manager" line managers ko mashwara aur madad (advise & assist) deta hai — aur HR Managers aam tor par STAFF Managers hote hain!',
          en:
            'Spot the key difference: a Line Manager has authority to direct subordinates’ work (always someone’s boss, driving core goals). A Staff Manager advises and assists line managers — and HR Managers are generally Staff Managers!',
        },
        {
          roman:
            'Tamam managers 5 activities mein masroof rehte hain (Staffing, Retention, Development, Adjustment, Managing Change). Aur HRM 6 cheezon ko manage karne mein madad deta hai: Productivity, Operations, Relationships, Conflict, Stress, aur Reward Systems. Seedha rule: Effective HRM -> Effective Manpower -> Effective Organization!',
          en:
            'All managers focus on Staffing, Retention, Development, Adjustment, and Managing Change. HRM directly helps manage 6 organizational factors: Productivity, Operations, Relationships, Conflict, Stress, and Reward Systems. Bottom line: Effective HRM builds an Effective Organization!',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 3: Effective HRM se Effective Organization (6 Managed Factors)',
          en: 'Figure 3: Effective HRM -> 6 Improved Organizational Factors -> Effective Organization',
        },
        chart: `flowchart LR
  H["Effective HRM"] --> F["Improves Productivity, Operations, Relationships, Conflict, Stress & Rewards"]
  F --> E["Effective Manpower"]
  E --> O["Effective Organization"]`,
      },
      task: {
        kind: 'guess',
        prompt: {
          roman: 'Exam Favorite: Who advises and assists Line Managers in achieving core goals, and which category do HR Managers generally belong to?',
          en: 'Exam Favorite: Who advises and assists Line Managers, and which category do HR Managers generally fit into?',
        },
        options: [
          { id: 'a', text: { roman: 'Staff Manager', en: 'Staff Manager' } },
          { id: 'b', text: { roman: 'First-Line Supervisor only', en: 'First-Line Supervisor only' } },
          { id: 'c', text: { roman: 'External Regulator', en: 'External Regulator' } },
        ],
        correctId: 'a',
        reactionRight: {
          roman: 'Bilkul sahi! HR managers generally Staff Managers hote hain jo line managers ko hiring, compensation aur legal compliance mein advise & assist karte hain.',
          en: 'Correct! HR managers are generally Staff Managers who assist and advise line managers on achieving goals.',
        },
        reactionWrong: {
          roman: 'Yaad rakhein: Line manager order deta hai, jabke Staff Manager advise & assist karta hai — HR managers Staff Managers hote hain.',
          en: 'Remember: Line managers direct subordinates; Staff managers advise and assist them (which describes HR managers).',
        },
        simpleReexplanation: {
          roman: 'Hospital mein Doctor Line work karta hai (ilaj), jabke HR Department Staff function karta hai (doctors ki hiring, salaries aur rules sambhalna).',
          en: 'Like a hospital: doctors/department heads lead operations (Line), while HR advises and supports staffing/pay (Staff).',
        },
        xp: 25,
      },
    },
    {
      id: 'l2-scenario-wrap',
      minutes: 3,
      tag: { roman: '6. Case Challenge', en: '6. Case Challenge' },
      title: {
        roman: 'Final Case Puzzle — Concepts ko Real Problem par Lagayein!',
        en: 'Final Case Puzzle — Apply Lesson 2 Concepts Together',
      },
      teacherTalk: [
        {
          roman:
            'Lesson 2 khatam karne se pehle is real case study ko solve karein, phir niche Final Revision & Assessment tab par ja kar apna score check karein!',
          en:
            'Before jumping to Final Revision & Assessment, diagnose this quick real-world management scenario:',
        },
      ],
      task: {
        kind: 'reveal-check',
        prompt: {
          roman: 'Case Puzzle (5 Marks): Manager Zafar ne apni team se bohat kam cost par 5,000 winter jackets July ki garmi mein tayar karwa lein, magar kisi customer ne na khareedi. Doosri taraf factory mein achanak bijli aur machine kharab ho gayi jise usne foran theek karwaya. (1) Zafar Efficient tha ya Effective? (2) Machine crisis par usne kaun sa Mintzberg role ada kiya?',
          en: 'Case Puzzle (5 Marks): Manager Zafar produced 5,000 heavy winter jackets at record-low cost in mid-July, yet zero customers bought them. Meanwhile, a sudden factory breakdown occurred and he stepped in to fix it immediately. (1) Was Zafar Efficient or Effective? (2) Which Mintzberg role did he play during the breakdown?',
        },
        hint: {
          roman: 'Hint: Kam cost = Efficiency; Wrong goal/product = Effectiveness missing; Breakdown fix = Decisional category ka ek role!',
          en: 'Hint: Low waste = Efficiency; Wrong market goal = low Effectiveness; Crisis handling = a specific Decisional role.',
        },
        answer: {
          roman: '1) Zafar EFFICIENT tha (kam waste aur cost par production — "Doing Things Right"), magar EFFECTIVE nahi tha (ghalat season/product chuna, market demand se match nahi hua). 2) Machine crisis sambhalne par usne Mintzberg ka Decisional Role: "Disturbance Handler" ada kiya!',
          en: '1) Zafar was EFFICIENT (minimal resource waste — "Doing Things Right"), but NOT EFFECTIVE (chose the wrong goal for market demand). 2) Fixing the sudden breakdown is the Decisional Role of "Disturbance Handler".',
        },
        xp: 30,
      },
    },
  ],
  finalQuiz: [
    {
      id: 'mgt2-q1',
      segmentId: 'mgmt-eff',
      topicTag: { roman: 'Efficiency vs Effectiveness', en: 'Efficiency vs. Effectiveness' },
      prompt: {
        roman: 'Productivity kin do cheezon ka product hai?',
        en: 'Productivity = ______ × ______.',
      },
      options: [
        { id: 'a', text: { roman: 'Efficiency × Effectiveness', en: 'Efficiency × Effectiveness' } },
        { id: 'b', text: { roman: 'Planning × Salary', en: 'Planning × Salary' } },
        { id: 'c', text: { roman: 'Staffing × Turnover', en: 'Staffing × Turnover' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Productivity tab barhti hai jab manager resources bhi bachaye (Efficiency) aur sahi goals bhi hasil kare (Effectiveness).',
        en: 'High productivity requires both Efficiency (minimal waste) and Effectiveness (achieving the right goals).',
      },
    },
    {
      id: 'mgt2-q2',
      segmentId: 'polc-functions',
      topicTag: { roman: 'Management Functions', en: 'Functions of Management' },
      prompt: {
        roman: 'Organizing function ka direct outcome kya hota hai?',
        en: 'What is the outcome of the Organizing function of management?',
      },
      options: [
        { id: 'a', text: { roman: 'Organizational Strategy', en: 'Organizational Strategy' } },
        { id: 'b', text: { roman: 'Organizational Structure', en: 'Organizational Structure' } },
        { id: 'c', text: { roman: 'Cost Cutting', en: 'Cost Cutting' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Planning ka outcome Strategy hai, Organizing ka outcome Organizational Structure hai, aur Leading ka outcome Motivation & Commitment hai.',
        en: 'Planning yields Strategy; Organizing yields Organizational Structure; Leading yields Motivation and Commitment.',
      },
    },
    {
      id: 'mgt2-q3',
      segmentId: 'levels-skills',
      topicTag: { roman: 'Managerial Skills', en: 'Managerial Skills' },
      prompt: {
        roman: 'Top Managers (CEOs) ko in mein se kaun si skill SAB SE ZYADA chahiye hoti hai?',
        en: 'Which managerial skill do Top Managers / CEOs need the MOST?',
      },
      options: [
        { id: 'a', text: { roman: 'Technical Skills', en: 'Technical Skills' } },
        { id: 'b', text: { roman: 'Conceptual Skills', en: 'Conceptual Skills' } },
        { id: 'c', text: { roman: 'Typing Skills', en: 'Typing Skills' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Top Managers ko poori organization ko ek unit ke tor par samajhne aur complex situations analyze karne ke liye Conceptual skills sab se zyada chahiyein.',
        en: 'Top Managers need Conceptual skills most to visualize the whole organization and handle abstract strategic complexity.',
      },
    },
    {
      id: 'mgt2-q4',
      segmentId: 'manager-roles',
      topicTag: { roman: 'Mintzberg Roles', en: 'Managerial Roles' },
      prompt: {
        roman: '"Monitor", "Disseminator" aur "Spokesperson" manager ke kis role group mein aate hain?',
        en: '"Monitor", "Disseminator", and "Spokesperson" belong to which category of managerial roles?',
      },
      options: [
        { id: 'a', text: { roman: 'Interpersonal Roles', en: 'Interpersonal Roles' } },
        { id: 'b', text: { roman: 'Informational Roles', en: 'Informational Roles' } },
        { id: 'c', text: { roman: 'Decisional Roles', en: 'Decisional Roles' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Monitor (info jama karna), Disseminator (andar bhejna), aur Spokesperson (bahar numaindagi) teeno Informational roles hain.',
        en: 'Monitor, Disseminator, and Spokesperson all center on gathering and sharing information (Informational roles).',
      },
    },
    {
      id: 'mgt2-q5',
      segmentId: 'line-staff-hrm',
      topicTag: { roman: 'Line vs Staff Managers', en: 'Line vs. Staff Managers' },
      prompt: {
        roman: 'Aam tor par HR Managers kis category mein aate hain?',
        en: 'HR Managers are generally classified as which type of managers?',
      },
      options: [
        { id: 'a', text: { roman: 'Line Managers', en: 'Line Managers' } },
        { id: 'b', text: { roman: 'Staff Managers', en: 'Staff Managers' } },
        { id: 'c', text: { roman: 'External Auditors', en: 'External Auditors' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'HR managers Line Managers ko advise aur assist karte hain, is liye woh aam tor par Staff Managers hote hain.',
        en: 'HR managers assist and advise line managers toward organizational goals, making them Staff Managers.',
      },
    },
  ],
};
