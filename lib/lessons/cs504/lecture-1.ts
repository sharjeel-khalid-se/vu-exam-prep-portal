import { InteractiveLesson } from '../types';

export const cs504Lecture1: InteractiveLesson = {
  subjectSlug: 'cs504',
  lectureNumber: 1,
  durationMinutes: 35,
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
            'Sochain aap ek builder hain. Kal tak aap sirf 1-kamray ki jhopri banate thay (bina naqshay ke). Achanak client kehta hai: "Mujhe 50-manzila plaza chahiye!" Agar aap wohi jhopri wala bina plan tareeqa lagayein, to building giray gi ya nahi?',
          en:
            'Imagine you are a builder used to constructing 1-room huts without blueprints. Suddenly, clients demand 50-story skyscrapers! If you use the same ad-hoc habits without engineering discipline, what happens? Cost explodes and walls collapse.',
        },
        {
          roman:
            '1960s mein bilkul yahi hua! Hardware super powerful ho gaya, logon ne baray software mangay, magar programmers bina kisi discipline ke coding karte thay. Nateeja: projects late, budget se bahar, aur crashes — isay "Software Crisis" kaha gaya!',
          en:
            'That exact disaster hit computing in the early 1960s. Hardware became much more powerful, triggering huge, complex software demands. Ad-hoc, unsystematic coding led to delayed schedules, blown budgets, and unreliable software — known as the Software Crisis.',
        },
      ],
      callout: {
        tone: 'pause',
        label: { roman: 'Rukein aur Sochein!', en: 'Wait — Pause & Think!' },
        body: {
          roman: 'Kya "Software Crisis" ka matlab yeh tha ke computers kharab ho gaye thay? Nahi! Asal masla software banane ka ghair-munazzam tareeqa tha.',
          en: 'Did "Software Crisis" mean hardware was failing? No! The root cause was unsystematic software development techniques.',
        },
      },
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 1: Hardware ki taraqqi se Software Crisis aur Software Engineering tak ka safar',
          en: 'Figure 1: How hardware power triggered the Software Crisis and led to Software Engineering',
        },
        chart: `flowchart LR
  A["Powerful Hardware"] --> B["Huge & Complex Demands"]
  B --> C["Ad-Hoc / Unplanned Coding"]
  C --> D["Software Crisis (Late, Over-Budget, Buggy)"]
  D --> E["Software Engineering (Systematic & Disciplined)"]`,
      },
      task: {
        kind: 'guess',
        prompt: {
          roman: 'Quick Class Poll: 1960s mein Software Crisis ki SAB SE BARI wajah kya thi?',
          en: 'Quick Class Poll: What was the PRIMARY underlying cause of the 1960s Software Crisis?',
        },
        options: [
          {
            id: 'a',
            text: { roman: 'Hardware jaldi jal jata tha', en: 'Hardware physically burned out too fast' },
          },
          {
            id: 'b',
            text: {
              roman: 'Bina plan aur discipline ke software banana (unsystamatic techniques)',
              en: 'Unsystematic software development techniques for large complex systems',
            },
          },
          {
            id: 'c',
            text: { roman: 'Internet ki speed kam thi', en: 'Slow internet bandwidth' },
          },
        ],
        correctId: 'b',
        reactionRight: {
          roman: 'Shabash! Bilkul sahi — hardware tez tha, magar software banane ka tareeqa bina engineering discipline ke fail ho gaya.',
          en: 'Spot on! Hardware capability raced ahead, while unsystematic coding habits collapsed under complexity.',
        },
        reactionWrong: {
          roman: 'Qareeb thay, magar asli wajah "bina plan aur discipline ke coding" thi jab systems baray ho gaye.',
          en: 'Not quite — the real culprit was unsystematic coding techniques failing as systems grew large.',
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
            'IEEE ke mutabiq Software Engineering ek "systematic, disciplined, quantifiable approach" hai jo software ki development, operation aur maintenance par lagayi jati hai. Neeche cards par click kar ke har hissay ko khol kar dekhein:',
          en:
            'According to IEEE, Software Engineering is the application of a systematic, disciplined, quantifiable approach to developing, operating, and maintaining software. Click each card below to inspect the core building blocks:',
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
            accent: 'violet',
            title: { roman: 'Programs (Code)', en: 'Programs (Code)' },
            detail: {
              roman: 'Instructions jo computer ko batati hain ke kya aur kaise process karna hai.',
              en: 'Executable instructions that deliver the required functions and performance.',
            },
          },
          {
            badge: '02',
            accent: 'blue',
            title: { roman: 'Data Structures', en: 'Data Structures' },
            detail: {
              roman: 'Databases, files aur tables jahan program ka data organized rehta hai.',
              en: 'Organized files, databases, and tables enabling programs to manipulate information.',
            },
          },
          {
            badge: '03',
            accent: 'emerald',
            title: { roman: 'Documentation', en: 'Documentation' },
            detail: {
              roman: 'SRS, design diagrams aur user manuals jo operation aur maintenance aasan banate hain.',
              en: 'Requirements, design diagrams, and user manuals describing how the system works and runs.',
            },
          },
          {
            badge: '04',
            accent: 'amber',
            title: { roman: 'Engineering Approach', en: 'Engineering Approach' },
            detail: {
              roman: 'Processes, methods aur tools ka systematic istemal — sirf coding nahi!',
              en: 'Combination of tools, techniques, and processes (never random trial-and-error).',
            },
          },
        ],
      },
      task: {
        kind: 'guess',
        prompt: {
          roman: 'Sochain: Agar developer client ko sirf compiled code de de aur user manual / design docs gayab kar de, to kya yeh mukammal software kehlayega?',
          en: 'Think: If a developer hands over compiled code with zero documentation or manuals, is it complete software?',
        },
        options: [
          { id: 'yes', text: { roman: 'Haan, bas code chalna chahiye', en: 'Yes, running code is all that matters' } },
          {
            id: 'no',
            text: {
              roman: 'Nahi, software mein Data aur Documentation dono lazmi shamil hote hain',
              en: 'No — software requires Code, Data, and Documentation together',
            },
          },
        ],
        correctId: 'no',
        reactionRight: {
          roman: 'Bilkul! Bina documentation ke software ko maintain aur use karna almost namumkin ho jata hai.',
          en: 'Correct! Without documentation and structured data, maintaining or operating software becomes chaotic.',
        },
        reactionWrong: {
          roman: 'Yaad rakhein: Software = Code + Data + Documentation. Sirf code adhooora hai!',
          en: 'Remember the VU formula: Software = Code + Data + Documentation. Code alone is incomplete.',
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
          roman: 'Mini Task: Har statement par click kar ke batayein ke yeh Traditional Hardware hai ya Software:',
          en: 'Mini Task: Classify each trait as Traditional Hardware or Software:',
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
            'Class ka sab se mazedar hissa! Sochain client aata hai aur kehta hai: "Mujhe 100% Ferrari level ki quality chahiye, budget sirf Mehrans jitna hai, aur delivery kal subah chahiye!" Kya yeh mumkin hai? Kabhi nahi!',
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
        label: { roman: 'Exam Tip', en: 'Exam Tip' },
        body: {
          roman: 'Short question aaye ke "Software Engineering is a Balancing Act" — to yeh 3 pairs zaroor likhein: Cost vs Quality, Time vs Functionality, Maintainability vs Execution Speed.',
          en: 'If asked how Software Engineering is a "Balancing Act", always list: Cost vs Quality, Time-to-Market vs Functionality, and Maintainability vs Speed.',
        },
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
          roman: 'Past Paper Challenge (5 Marks): Agar client 99.9% se 100% perfection mange to Law of Diminishing Returns ke mutabiq engineer kya faisla karega?',
          en: 'Past Paper Challenge (5 Marks): Using the Law of Diminishing Returns, explain why engineers aim for "good enough" instead of absolute perfection.',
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
      tag: { roman: '6. Final Class Sprint', en: '6. Final Class Sprint' },
      title: {
        roman: 'Class Over Summary — Ab Exam Ke Liye 100% Ready!',
        en: 'Wrap-Up Sprint — Ready for Exam Questions!',
      },
      teacherTalk: [
        {
          roman:
            'Mubarak ho! Aap ne sirf 35 minute mein poora Lecture 1 practical visuals aur live simulators ke saath complete kar liya. Neeche quick comparison table par ek nazar daalein aur phir seedha Quiz ya Q&A Review start karein!',
          en:
            'Well done! You just mastered Lecture 1 in a focused 35-minute session. Scan this crisp cheat-sheet table below, then jump straight into the Lecture 1 Quiz or Q&A Review!',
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
        kind: 'guess',
        prompt: {
          roman: 'Final Boss Check: Software Engineering bunyadi tor par kin 3 cheezon ka majmooa hai? (VU Past Paper MCQ)',
          en: 'Final Boss Check: Software Engineering is fundamentally the combination of tools, techniques, and ______?',
        },
        options: [
          { id: 'a', text: { roman: 'Hardware', en: 'Hardware' } },
          { id: 'b', text: { roman: 'Processes', en: 'Processes' } },
          { id: 'c', text: { roman: 'Marketing', en: 'Marketing' } },
        ],
        correctId: 'b',
        reactionRight: {
          roman: '10/10! Tools + Techniques + Processes = Software Engineering. Aap Lecture 1 Quiz ke liye bilkul tayar hain!',
          en: '10/10! Tools + Techniques + Processes = Software Engineering. You are ready to ace the Lecture 1 Quiz!',
        },
        reactionWrong: {
          roman: 'Yaad rakhein: Tools + Techniques + Processes! Yeh bohat common past paper MCQ hai.',
          en: 'Remember: Tools + Techniques + Processes! That is a classic VU past paper MCQ.',
        },
        xp: 30,
      },
    },
  ],
};
