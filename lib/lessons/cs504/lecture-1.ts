import type { InteractiveLesson } from '../types';

export const cs504Lecture1: InteractiveLesson = {
  subjectSlug: 'cs504',
  lectureNumber: 1,
  durationMinutes: 35,
  source: 'authored',
  title: {
    roman: 'Software Engineering ka Taaruf, Software Crisis & Bunyadi Asool',
    en: 'Introduction to Software Engineering, Software Crisis & Core Principles',
  },
  subtitle: {
    roman: '35-Minute Interactive Class: Kahaniyon, live simulators aur fun tasks ke saath',
    en: '35-Minute Interactive Class with stories, live simulators, and hands-on tasks',
  },
  teacherIntro: {
    roman:
      'Assalam-o-Alaikum class! Aaj CS504 ka pehla lecture boring definition ratne ke liye nahi, balke yeh samajhne ke liye hai ke 1960s mein poori tech duniya kyun phans gayi thi aur "Software Engineering" kyun paida hui. Chalein 35 minute mein poora concept crystal-clear karte hain!',
    en:
      'Welcome to class! Today we are not memorizing dry definitions. Instead, we will discover why the tech industry hit a massive wall in the 1960s, why "Software Engineering" was born, and how engineers balance cost, time, and quality in 35 crisp minutes.',
  },
  objectives: [
    {
      roman: '1960s ke Software Crisis ki asli wajah samajhna aur IEEE definition seekhna.',
      en: 'Understand the root cause of the 1960s Software Crisis and the IEEE definition of Software Engineering.',
    },
    {
      roman: 'Software ke 3 ajza (Program + Data + Documentation) pehchanna.',
      en: 'Identify the three constituents of software (Program + Data + Documentation).',
    },
    {
      roman: 'Hardware wear-out vs. Software deterioration ka farq live curve se dekhna.',
      en: 'Compare Hardware physical wear-out vs. Software change-based deterioration.',
    },
    {
      roman: 'Balancing Act aur Law of Diminishing Returns ko numerical/real examples se samajhna.',
      en: 'Apply the Law of Balancing Act and Law of Diminishing Returns to project quality and cost.',
    },
  ],
  takeaways: [
    {
      roman: 'Software Crisis (1960s): Hardware tez ho gaya magar software late, mehnga aur buggy ban raha tha.',
      en: 'Software Crisis (1960s): Hardware grew rapidly, while unsystematic coding caused late, over-budget, buggy software.',
    },
    {
      roman: 'Software = Program (Code) + Data + Documentation (sirf code kafi nahi hota).',
      en: 'Software = Program (Code) + Data + Documentation (code alone is never complete software).',
    },
    {
      roman: 'Software physically ghista (wear out) nahi, balke bar bar changes aur patches se deteriorate hota hai.',
      en: 'Software does not physically wear out; it deteriorates over time due to repeated change requests.',
    },
    {
      roman: 'Balancing Act & Law of Diminishing Returns: Perfection ke peeche cost barhti hai, is liye "good enough" quality target ki jati hai.',
      en: 'Balancing Act & Diminishing Returns: Chasing 100% perfection spikes cost exponentially, so engineers aim for optimal "good enough" quality.',
    },
  ],
  revisionItems: [
    {
      category: 'MUST_MEMORIZE',
      title: { roman: 'IEEE Software Engineering Definition', en: 'IEEE Definition of Software Engineering' },
      detail: {
        roman: 'Systematic, disciplined, quantifiable approach ka itlaq software ki development, operation aur maintenance par.',
        en: 'The application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software.',
      },
    },
    {
      category: 'MUST_MEMORIZE',
      title: { roman: 'Software ke 3 Constituents', en: 'Three Constituents of Software' },
      detail: {
        roman: 'Software = Programs (Code) + Data Structures + Documentation.',
        en: 'Software = Programs (instructions) + Data structures + Documentation.',
      },
    },
    {
      category: 'MUST_UNDERSTAND',
      title: { roman: 'Software Deterioration vs Wear Out', en: 'Software Deterioration vs. Wear Out' },
      detail: {
        roman: 'Hardware zang/friction se ghista hai; software bar bar Change Requests aur complex interactions se kharab hota hai.',
        en: 'Hardware wears out physically; software deteriorates logically when repeated change requests introduce bugs.',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: 'Law of Balancing Act & Diminishing Returns', en: 'Law of Balancing Act & Diminishing Returns' },
      detail: {
        roman: 'Balancing pairs: Cost vs Quality, Time vs Functionality, Maintainability vs Speed. Diminishing returns par "good enough" quality target hoti hai.',
        en: 'Balance Cost vs Quality, Time vs Functionality, Maintainability vs Speed. Aim for "good enough" quality before cost spikes exponentially.',
      },
    },
    {
      category: 'EXTRA_KNOWLEDGE',
      title: { roman: 'Hardware Bathtub Curve', en: 'Hardware Bathtub Curve' },
      detail: {
        roman: 'Bathtub shape mein shuru mein infant mortality, beech mein useful life, aur aakhir mein physical wear-out aata hai.',
        en: 'Shows early infant-mortality defects, a flat useful-life plateau, and rising failures during physical wear-out.',
      },
    },
  ],
  segments: [
    {
      id: 'crisis-story',
      minutes: 5,
      tag: { roman: '1. Warm-Up Kahani', en: '1. Warm-Up Story' },
      title: {
        roman: '1960s ka "Software Crisis" — Jab Computers Tez Hue aur Projects Fail!',
        en: 'The 1960s "Software Crisis" — Faster Hardware, Failing Projects',
      },
      teacherTalk: [
        {
          roman:
            'Sochain aap ek builder hain. Kal tak aap sirf 1-kamray ki jhopri banate thay (bina naqshay ke). Achanak client kehta hai: "Mujhe 50-manzila plaza chahiye!" Agar aap wohi bina plan tareeqa lagayein, to building giray gi ya nahi?',
          en:
            'Imagine you are a builder used to constructing 1-room huts without blueprints. Suddenly, clients demand 50-story skyscrapers! If you use the same ad-hoc habits without engineering discipline, cost explodes and walls collapse.',
        },
        {
          roman:
            '1960s mein bilkul yahi hua! Hardware super powerful ho gaya, logon ne baray software mangay, magar programmers bina kisi discipline ke coding karte thay. Nateeja: projects late, budget se bahar, aur crashes — isay "Software Crisis" kaha gaya!',
          en:
            'That exact disaster hit computing in the early 1960s. Hardware became much more powerful, triggering huge, complex software demands. Ad-hoc coding led to delayed schedules, blown budgets, and unreliable software — known as the Software Crisis.',
        },
      ],
      callout: {
        tone: 'pause',
        badge: 'EXAM_IMPORTANT',
        label: { roman: 'Rukein aur Sochein!', en: 'Wait — Pause & Think!' },
        body: {
          roman: 'Software Crisis early 60s mein aaya aur iski bunyadi wajah "unsystematic software development technique" thi — na ke hardware ki kharabi.',
          en: 'The Software Crisis appeared in the early 1960s, primarily caused by unsystematic software development techniques — not failing hardware.',
        },
      },
      keyTerm: {
        term: 'Software Crisis (1960s)',
        meaning: {
          roman: 'Baray aur complex software projects ka late hona, budget se bahar jana aur unreliable hona kyunki unsystematic coding techniques use ki gayin.',
          en: 'Failure of large-scale 1960s software projects (over-budget, delayed, buggy) caused by unsystematic development techniques.',
        },
      },
      quickRecap: {
        roman: 'Hardware tez hua -> baray software mange gaye -> bina discipline coding fail hui (Software Crisis) -> Software Engineering shuru hui.',
        en: 'Faster hardware -> complex demands -> ad-hoc coding failed (Software Crisis) -> Software Engineering was born.',
      },
      visual: {
        kind: 'diagram-explorer',
        caption: {
          roman: 'Interactive Diagram: Har stage par click kar ke uska role dekhein',
          en: 'Interactive Diagram: Click any stage below to inspect its role',
        },
        chart: `flowchart LR
  A["1. Powerful Hardware"] --> B["2. Complex Demands"]
  B --> C["3. Ad-Hoc Coding"]
  C --> D["4. Software Crisis"]
  D --> E["5. Software Engineering"]`,
        nodes: [
          {
            id: 'hw',
            title: { roman: '1. Powerful Hardware', en: '1. Powerful Hardware' },
            role: {
              roman: 'Computers saste aur tez hue, jis se logon ne baray software mangna shuru kiye.',
              en: 'Rapid hardware growth created demand for massive, complex software systems.',
            },
          },
          {
            id: 'adhoc',
            title: { roman: '3. Ad-Hoc Coding', en: '3. Ad-Hoc Coding' },
            role: {
              roman: 'Bina documentation, planning ya testing strategy ke seedha coding karna.',
              en: 'Writing code without architecture, planning, or quality discipline.',
            },
          },
          {
            id: 'crisis',
            title: { roman: '4. Software Crisis', en: '4. Software Crisis' },
            role: {
              roman: 'Projects time aur budget se bahar nikal gaye aur crashes barh gaye (early 1960s).',
              en: 'Projects ran over budget, missed schedules, and suffered poor quality.',
            },
          },
          {
            id: 'se',
            title: { roman: '5. Software Engineering', en: '5. Software Engineering' },
            role: {
              roman: 'Systematic, disciplined aur quantifiable tareeqa jis se crisis solve hua.',
              en: 'Systematic, disciplined, quantifiable approach introduced to tame complexity.',
            },
          },
        ],
      },
      task: {
        kind: 'guess',
        prompt: {
          roman: 'Quick Class Poll: 1960s mein Software Crisis ki SAB SE BARI wajah kya thi?',
          en: 'Quick Class Poll: What was the PRIMARY underlying cause of the 1960s Software Crisis?',
        },
        hint: {
          roman: 'Sochein: masla computer ki hardware speed mein tha ya software banane ke tareeqay mein?',
          en: 'Think: was the failure inside computer chips or in how humans built software?',
        },
        options: [
          { id: 'a', text: { roman: 'Hardware jaldi jal jata tha', en: 'Hardware physically burned out too fast' } },
          {
            id: 'b',
            text: {
              roman: 'Bina plan aur discipline ke software banana (unsystematic techniques)',
              en: 'Unsystematic software development techniques for large complex systems',
            },
          },
          { id: 'c', text: { roman: 'Internet ki speed kam thi', en: 'Slow internet bandwidth' } },
        ],
        correctId: 'b',
        reactionRight: {
          roman: 'Shabash! Bilkul sahi — hardware tez tha, magar software banane ka tareeqa bina engineering discipline ke fail ho gaya.',
          en: 'Spot on! Hardware capability raced ahead, while unsystematic coding habits collapsed under complexity.',
        },
        reactionWrong: {
          roman: 'Ghalat! Asli wajah hardware ya internet nahi balke bina plan aur discipline ke software banana tha.',
          en: 'Not quite! Hardware and bandwidth were not the cause — ad-hoc, unsystematic coding was.',
        },
        simpleReexplanation: {
          roman: 'Aasan lafzon mein: jab projects baray hue to bina naqshay aur planning ke code likhne se projects fail hone lagay — isi ko Software Crisis kehte hain.',
          en: 'In simple words: writing large systems without blueprints, planning, or discipline caused delays and crashes.',
        },
        xp: 20,
      },
    },
    {
      id: 'what-is-se',
      minutes: 6,
      tag: { roman: '2. Concept Reveal', en: '2. Concept Reveal' },
      title: {
        roman: 'Software Sirf Code Nahi Hota — Aur Software Engineering Kya Hai?',
        en: 'Software Is More Than Just Code — What Is Software Engineering?',
      },
      teacherTalk: [
        {
          roman:
            'Aksar students samajhte hain ke code likhna hi software hai. Class mein yeh ghalti kabhi mat karna! Software 3 cheezon ka majmooa hai: Program (Code) + Data + Documentation.',
          en:
            'Students often think writing code equals software. Never fall for that trap! Complete software consists of three pillars: Program instructions + Data structures + Documentation.',
        },
        {
          roman:
            'IEEE ke mutabiq Software Engineering ek "systematic, disciplined, quantifiable approach" hai. Neeche cards par click kar ke har pillar aur uska exam tag dekhein:',
          en:
            'According to IEEE, Software Engineering applies a systematic, disciplined, quantifiable approach. Click each card below to inspect every core pillar:',
        },
      ],
      visual: {
        kind: 'cards',
        caption: {
          roman: 'Interactive Cards: Click kar ke har pillar ko samjhein',
          en: 'Interactive Cards: Click any card to inspect its role',
        },
        items: [
          {
            badge: '01',
            tag: 'MUST_MEMORIZE',
            accent: 'violet',
            title: { roman: 'Programs (Code)', en: 'Programs (Code)' },
            detail: {
              roman: 'Instructions jo computer ko batati hain ke kya aur kaise process karna hai.',
              en: 'Executable instructions that deliver the required functions and performance.',
            },
          },
          {
            badge: '02',
            tag: 'MUST_MEMORIZE',
            accent: 'blue',
            title: { roman: 'Data Structures', en: 'Data Structures' },
            detail: {
              roman: 'Databases, files aur tables jahan program ka data organized rehta hai.',
              en: 'Organized files, databases, and tables enabling programs to manipulate information.',
            },
          },
          {
            badge: '03',
            tag: 'MUST_MEMORIZE',
            accent: 'emerald',
            title: { roman: 'Documentation', en: 'Documentation' },
            detail: {
              roman: 'SRS, design diagrams aur user manuals jo operation aur maintenance aasan banate hain.',
              en: 'Requirements, design diagrams, and user manuals describing how the system works and runs.',
            },
          },
          {
            badge: '04',
            tag: 'EXAM_IMPORTANT',
            accent: 'amber',
            title: { roman: 'Tools + Techniques + Processes', en: 'Tools + Techniques + Processes' },
            detail: {
              roman: 'Software Engineering bunyadi tor par tools, techniques aur processes ka majmooa hai!',
              en: 'Software Engineering is fundamentally the combination of tools, techniques, and processes.',
            },
          },
        ],
      },
      task: {
        kind: 'fill-blank',
        prompt: {
          roman: 'Fill in the Blank (VU Exam Favorite): Software consists of Data, Program, and ______.',
          en: 'Fill in the Blank (VU Exam Favorite): Software consists of Data, Program, and ______.',
        },
        wordBank: ['Hardware', 'Documentation', 'Network', 'Compiler'],
        correctWord: 'Documentation',
        reactionRight: {
          roman: 'Perfect! Data + Program + Documentation — yeh teeno mil kar mukammal software banate hain.',
          en: 'Perfect! Data + Program + Documentation together constitute complete software.',
        },
        reactionWrong: {
          roman: 'Ghalat! Hardware, Network ya Compiler software ke constituents nahi hain. Sahi jawab "Documentation" hai.',
          en: 'Incorrect! Hardware, Network, and Compiler are separate infrastructure/tools. The third constituent is Documentation.',
        },
        simpleReexplanation: {
          roman: 'Aasan misaal: bina user manual aur design docs ke code ko baad mein koi doosra developer samajh ya maintain nahi kar sakta.',
          en: 'Simple idea: without user guides and design documents, future engineers cannot safely maintain the code.',
        },
        xp: 20,
      },
    },
    {
      id: 'wear-out',
      minutes: 8,
      tag: { roman: '3. Interactive Lab', en: '3. Interactive Lab' },
      title: {
        roman: 'Hardware vs. Software — Kya Software "Zang" Khata Hai?',
        en: 'Hardware vs. Software — Does Software Physically Wear Out?',
      },
      teacherTalk: [
        {
          roman:
            'Ek car ya bridge waqt ke saath zang lag kar ya ghis kar kharab ho jata hai (Hardware Bathtub Curve). Kya aap ka Windows ya WhatsApp purana hone se physically ghis jata hai? Bilkul nahi!',
          en:
            'A car engine or bridge physically wears down with friction and weather (the Hardware Bathtub Curve). Does software physically rust or grind down? Never!',
        },
        {
          roman:
            'Lekin phir software purana hone par crash kyun hota hai? Kyunki log baar baar "Naya feature add karo! UI badlo!" (Change Requests) maangte hain. Har change ke saath design ulajhta hai aur naye bugs aate hain — isay kehte hain Software Deterioration.',
          en:
            'So why does software degrade over time? Because users constantly demand new features and fixes (Change Requests). Each patch twists the original design and introduces side-effect defects — called Software Deterioration.',
        },
      ],
      visual: {
        kind: 'widget',
        widgetId: 'wear-out-curve',
        caption: {
          roman: 'Interactive Simulator: Hardware Bathtub Curve vs. Software Deterioration Curve test karein',
          en: 'Interactive Simulator: Compare the Hardware Bathtub Curve vs. Software Change Deterioration',
        },
      },
      task: {
        kind: 'classify',
        prompt: {
          roman: 'Drag or Tap Task: Har statement ko sahi box (Traditional Hardware vs Software) mein daalein:',
          en: 'Drag or Tap Task: Classify each trait into Traditional Hardware or Software:',
        },
        categoryA: { roman: 'Traditional Hardware', en: 'Traditional Hardware' },
        categoryB: { roman: 'Software', en: 'Software' },
        items: [
          {
            id: 'h1',
            text: { roman: 'Physically ghis kar ya zang lag kar kharab hota hai', en: 'Physically wears out from friction or environment' },
            answer: 'A',
          },
          {
            id: 's1',
            text: { roman: 'Bar bar Change Requests ki wajah se deteriorate hota hai', en: 'Deteriorates due to repeated change requests' },
            answer: 'B',
          },
          {
            id: 's2',
            text: { roman: 'Original banne ke baad copy/manufacturing cost zero ke barabar', en: 'Duplicate manufacturing cost is nearly zero' },
            answer: 'B',
          },
          {
            id: 'h2',
            text: { roman: 'Har unit banane mein raw material aur factory cost lagti hai', en: 'Every copy requires raw materials and manufacturing cost' },
            answer: 'A',
          },
        ],
        xp: 30,
      },
    },
    {
      id: 'balancing-act',
      minutes: 7,
      tag: { roman: '4. Balance Simulator', en: '4. Balance Simulator' },
      title: {
        roman: 'Law of Balancing Act — Quality, Cost aur Time ki Tug-of-War',
        en: 'Law of Balancing Act — The Quality, Cost & Time Tug-of-War',
      },
      teacherTalk: [
        {
          roman:
            'Class ka sab se mazedar hissa! Sochain client aata hai aur kehta hai: "Mujhe 100% Ferrari level ki quality chahiye, budget sirf cycle jitna hai, aur delivery kal subah chahiye!" Kya yeh mumkin hai? Kabhi nahi!',
          en:
            'Imagine a client demands Ferrari-grade quality on a bicycle budget by tomorrow morning. Impossible! Software Engineering is literally a Balancing Act between conflicting constraints.',
        },
        {
          roman:
            'Neeche live sliders ko khud aage peeche kar ke dekhein ke ek cheez ko zabardasti kheenchne se doosri cheezon par kya asar parta hai:',
          en:
            'Play with the live Balancing Act simulator below to see how pushing one constraint impacts the rest of the project:',
        },
      ],
      visual: {
        kind: 'widget',
        widgetId: 'balancing-act',
        caption: {
          roman: 'Live Engineering Triangle: Sliders adjust kar ke engineering balance dekhein',
          en: 'Live Engineering Triangle: Adjust sliders to observe project trade-offs',
        },
      },
      callout: {
        tone: 'tip',
        badge: 'MUST_MEMORIZE',
        label: { roman: 'Exam Tip', en: 'Exam Tip' },
        body: {
          roman: 'Short question aaye ke "Software Engineering is a Balancing Act" — to yeh 3 pairs zaroor likhein: Cost vs Quality, Time vs Functionality, Maintainability vs Execution Speed.',
          en: 'If asked how Software Engineering is a "Balancing Act", always list: Cost vs Quality, Time-to-Market vs Functionality, and Maintainability vs Speed.',
        },
      },
      task: {
        kind: 'true-false',
        prompt: {
          roman: 'True or False: Software engineering mein client ko bina budget aur time barhaye ek hi waqt mein har feature aur 100% quality di ja sakti hai.',
          en: 'True or False: Software engineers can deliver maximum scope and 100% quality without increasing cost or schedule.',
        },
        correct: false,
        reactionRight: {
          roman: 'Bilkul sahi (False)! Resources mehdood hote hain, is liye hamesha Cost, Time aur Quality mein trade-off aur balancing karni parti hai.',
          en: 'Spot on (False)! Limited resources force a continuous balancing act across cost, schedule, and quality.',
        },
        reactionWrong: {
          roman: 'Ghalat! Yeh statement FALSE hai kyunki mehdood resources mein ek cheez barhane se doosri mutasir hoti hai.',
          en: 'Incorrect! This is FALSE because finite resources force trade-offs between cost, schedule, and quality.',
        },
        simpleReexplanation: {
          roman: 'Yad rakhein: agar deadline bohot kam karein ge to ya cost barhay gi ya quality kam hogi — isi ko Law of Balancing Act kehte hain.',
          en: 'Remember: squeezing the schedule either raises cost or reduces quality — that is the Law of Balancing Act.',
        },
        xp: 20,
      },
    },
    {
      id: 'diminishing-returns',
      minutes: 5,
      tag: { roman: '5. Biryani Analogy', en: '5. Economics Analogy' },
      title: {
        roman: 'Law of Diminishing Returns — "Good Enough" Quality Kyun Behtar Hai?',
        en: 'Law of Diminishing Returns — Why Engineers Target "Good Enough"',
      },
      teacherTalk: [
        {
          roman:
            'Jab aap ko shadeed bhook lagi ho, to biryani ki pehli plate bohat maza deti hai! Doosri plate theek lagti hai, teesri par bhook khatam, aur chauthi plate zabardasti khayein to maza ulta kam ho jata hai. Khet mein zyada khaad (fertilizer) daalna bhi bilkul aisa hi hai!',
          en:
            'When you are starving, the first plate of food brings huge satisfaction. The second helps less, and forcing a fourth brings almost zero extra joy. Adding extra fertilizer to crops behaves the exact same way!',
        },
        {
          roman:
            'Software mein bhi yahi hota hai: 0% se 90% quality tak pahunchne mein munasib waqt lagta hai, magar 99% se 100% (zero defects) ke peeche lagne se cost aur waqt aasman par pohanch jate hain jabke faida na-hone ke barabar hota hai!',
          en:
            'Software obeys the exact same Law of Diminishing Returns: going from 0% to 90% quality delivers huge value per dollar, but chasing 100% zero-defect perfection spikes cost exponentially for tiny gains.',
        },
      ],
      visual: {
        kind: 'widget',
        widgetId: 'diminishing-returns',
        caption: {
          roman: 'Interactive Curve: Effort barha kar dekhein ke kab Diminishing Returns shuru hota hai',
          en: 'Interactive Curve: Slide effort up to observe where Diminishing Returns kicks in',
        },
      },
      task: {
        kind: 'reveal-check',
        prompt: {
          roman: 'Past Paper Scenario (5 Marks): Agar client 99.9% se 100% perfection mange to Law of Diminishing Returns ke mutabiq engineer kya faisla karega?',
          en: 'Past Paper Scenario (5 Marks): Using the Law of Diminishing Returns, explain why engineers aim for "good enough" instead of absolute perfection.',
        },
        hint: {
          roman: 'Hint: Ek optimal point ke baad mazeed effort aur cost ka quality par asar sochein.',
          en: 'Hint: Think about how cost rises vs. how little quality improves after the optimal threshold.',
        },
        answer: {
          roman: 'Ek hadd ke baad mazeed waqt aur paisa lagane se quality mein bohat kam behtari aati hai jabke cost kai guna barh jati hai. Is liye engineers budget aur deadline ke andar "good enough" (optimal) quality deliver karte hain.',
          en: 'Beyond an optimal threshold, extra effort yields tiny quality improvements while multiplying cost exponentially. Therefore, engineers target "good enough" quality that satisfies requirements within budget and schedule.',
        },
        xp: 30,
      },
    },
    {
      id: 'boss-sprint',
      minutes: 4,
      tag: { roman: '6. Term Matching & Wrap-Up', en: '6. Term Matching & Wrap-Up' },
      title: {
        roman: 'Match-the-Following & Quick Comparison — Ab Final Assessment Ki Bari!',
        en: 'Match-the-Following & Comparison — Ready for Final Assessment!',
      },
      teacherTalk: [
        {
          roman:
            'Class khatam hone se pehle ek mazedaar Match-the-Following task karein taake Lecture 1 ke saaray concepts pakkay ho jayein, phir Final Revision & Assessment kholein!',
          en:
            'Before wrapping up, solve this quick Match-the-Following exercise to lock in every Lecture 1 term, then open the Final Revision & Assessment!',
        },
      ],
      visual: {
        kind: 'comparison',
        leftTitle: { roman: 'Ghalat Soch (Common Myth)', en: 'Common Myth' },
        rightTitle: { roman: 'Asal Engineering Haqeeqat', en: 'Engineering Reality' },
        rows: [
          {
            label: { roman: 'Software kya hai?', en: 'What is Software?' },
            left: { roman: 'Sirf source code / .exe file', en: 'Only source code / executable' },
            right: { roman: 'Program + Data + Documentation', en: 'Program + Data + Documentation' },
          },
          {
            label: { roman: 'Software kharab kyun hota hai?', en: 'Why does it degrade?' },
            left: { roman: 'Waqt ke saath physically ghis jata hai', en: 'Physically wears out over time' },
            right: { roman: 'Change requests aur complexity se deteriorate hota hai', en: 'Deteriorates from repeated changes' },
          },
          {
            label: { roman: 'Quality ka target?', en: 'Quality target?' },
            left: { roman: 'Hamesha 100% zero-defect chahe cost kuch bhi ho', en: '100% perfection regardless of cost' },
            right: { roman: 'Budget & schedule mein "good enough" optimal quality', en: 'Optimal "good enough" quality within constraints' },
          },
        ],
      },
      task: {
        kind: 'match',
        prompt: {
          roman: 'Match-the-Following: Har left term par click karein aur usay sahi right concept se match karein:',
          en: 'Match-the-Following: Click a term on the left and match it with its concept on the right:',
        },
        pairs: [
          {
            id: 'p1',
            left: { roman: 'Software Crisis (1960s)', en: 'Software Crisis (1960s)' },
            right: { roman: 'Unsystematic coding se projects late aur over-budget', en: 'Late, over-budget projects from ad-hoc coding' },
          },
          {
            id: 'p2',
            left: { roman: 'Software Deterioration', en: 'Software Deterioration' },
            right: { roman: 'Bar bar Change Requests se defects barhna', en: 'Rising defects caused by repeated change requests' },
          },
          {
            id: 'p3',
            left: { roman: 'Balancing Act', en: 'Balancing Act' },
            right: { roman: 'Cost, Time aur Quality mein tawazun', en: 'Trading off Cost, Schedule, and Quality' },
          },
          {
            id: 'p4',
            left: { roman: 'Diminishing Returns', en: 'Diminishing Returns' },
            right: { roman: 'Ek hadd ke baad extra effort se bohat kam faida', en: 'Tiny extra gain after optimal quality threshold' },
          },
        ],
        xp: 40,
      },
    },
  ],
  finalQuiz: [
    {
      id: 'fq1',
      segmentId: 'crisis-story',
      topicTag: { roman: 'Software Crisis', en: 'Software Crisis' },
      prompt: {
        roman: 'Software crisis kab samne aaya aur iski bunyadi wajah kya thi?',
        en: 'Software crisis appeared in ______ and its primary underlying cause was ______.',
      },
      options: [
        { id: 'a', text: { roman: 'Early 60s, Software development technique', en: 'Early 60s, Software development technique' } },
        { id: 'b', text: { roman: 'Early 50s, Hardware failures', en: 'Early 50s, Hardware failures' } },
        { id: 'c', text: { roman: 'Early 80s, Slow networks', en: 'Early 80s, Network bottlenecks' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Early 1960s mein tez hardware ki wajah se baray systems mange gaye magar purani ghair-munazzam development techniques fail ho gayin.',
        en: 'In the early 1960s, rapid hardware growth created huge software demands that ad-hoc development techniques could not handle.',
      },
    },
    {
      id: 'fq2',
      segmentId: 'what-is-se',
      topicTag: { roman: 'SE Fundamentals', en: 'SE Fundamentals' },
      prompt: {
        roman: 'Software Engineering bunyadi tor par tools, techniques aur ______ ka majmooa hai.',
        en: 'Software Engineering is fundamentally the combination of tools, techniques, and ______.',
      },
      options: [
        { id: 'a', text: { roman: 'Testing', en: 'Testing' } },
        { id: 'b', text: { roman: 'Processes', en: 'Processes' } },
        { id: 'c', text: { roman: 'Marketing', en: 'Marketing' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Processes tools aur techniques ko ek munazzam framework mein jortay hain.',
        en: 'Processes bind tools and techniques together into a disciplined engineering workflow.',
      },
    },
    {
      id: 'fq3',
      segmentId: 'wear-out',
      topicTag: { roman: 'Wear Out vs Deterioration', en: 'Wear Out vs. Deterioration' },
      prompt: {
        roman: 'Software physical hardware ki tarah ghisne ke bajaye deteriorate kyun hota hai?',
        en: 'Why does software deteriorate rather than physically wear out?',
      },
      options: [
        { id: 'a', text: { roman: 'Zyada chalane se CPU garam ho jata hai', en: 'Overheating after repeated execution' } },
        { id: 'b', text: { roman: 'Multiple change requests components mein naye defects dalti hain', en: 'Multiple change requests introduce errors in component interactions' } },
        { id: 'c', text: { roman: 'Spare parts nahi milte', en: 'Spare parts become harder to order' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Har change request code aur design ko mazeed complex karti hai, jis se naye side-effect bugs paida hote hain.',
        en: 'Each change request adds complexity and introduces unintended side-effect defects across interacting components.',
      },
    },
    {
      id: 'fq4',
      segmentId: 'diminishing-returns',
      topicTag: { roman: 'Economics of Quality', en: 'Economics of Quality' },
      prompt: {
        roman: 'Ek munasib quality level par pahunchne ke baad hum perfection ke peeche kyun nahi bhagte?',
        en: 'After reaching a reasonable level of quality, why do we not keep pushing endlessly for perfection?',
      },
      options: [
        { id: 'a', text: { roman: 'Law of Diminishing Returns ki wajah se', en: 'Because of the Law of Diminishing Returns' } },
        { id: 'b', text: { roman: 'Saturated law ki wajah se', en: 'Because of the Saturated law' } },
        { id: 'c', text: { roman: 'Hardware limit ki wajah se', en: 'Because hardware prevents updates' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Law of Diminishing Returns ke mutabiq ek optimal hadd ke baad mazeed effort bohat kam quality barhata hai magar cost bohot badha deta hai.',
        en: 'Per the Law of Diminishing Returns, effort past the optimal point brings tiny quality gains at huge extra cost.',
      },
    },
  ],
};
