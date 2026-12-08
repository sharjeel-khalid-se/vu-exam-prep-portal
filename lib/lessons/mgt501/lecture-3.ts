import type { InteractiveLesson } from '../types';

export const mgt501Lecture3: InteractiveLesson = {
  subjectSlug: 'mgt501',
  lectureNumber: 3,
  durationMinutes: 35,
  source: 'authored',
  title: {
    roman: 'Organization aur Uske Components, Systems Theory, Hawthorne Studies & Modern Challenges',
    en: 'Organization & Its Components, Systems Theory, Hawthorne Studies & Modern Challenges',
  },
  subtitle: {
    roman: '35-Minute Interactive Class (Lesson 3): Systems Loop, Hawthorne Effect, Maslow aur 6 Challenges',
    en: '35-Minute Interactive Class (Lesson 3): Open Systems, Hawthorne Effect, Maslow & Modern Challenges',
  },
  teacherIntro: {
    roman:
      'Assalam-o-Alaikum class! Managers hamesha Organizations ke andar kaam karte hain. Aaj Lesson 3 mein hum dekheinge ke Organization banti kin 4 cheezon se hai, Open System kaise kaam karta hai, aur 1924 mein ek factory ki lights madham karne par bhi workers ki speed kyun barh gayi (Hawthorne Effect)!',
    en:
      'Welcome to Lesson 3! Managers always operate inside Organizations. Today we unpack what makes an organization, its 4 core components, how Open Systems & Synergy work, the famous Hawthorne Studies experiment, and the 6 challenges facing modern organizations!',
  },
  objectives: [
    {
      roman: 'Organization ki tareef, Formal vs Informal types, aur 4 components (Task, People, Structure, Technology) samajhna.',
      en: 'Define Organization, distinguish Formal vs. Informal types, and master the 4 Components of an Organization.',
    },
    {
      roman: 'Systems Approach, Open vs Closed Systems, Subsystems aur Synergy ("whole > sum of parts") samajhna.',
      en: 'Explain Systems Approach, Open vs. Closed Systems, Subsystems, and Synergy.',
    },
    {
      roman: 'Human Relations Approach, Hawthorne Effect (1924–1932) aur Maslow ki 5-level hierarchy samajhna.',
      en: 'Understand the Human Relations Approach, Hawthorne Studies (1924–1932), and Maslow’s hierarchy of needs.',
    },
    {
      roman: 'Aaj ki organizations ke 6 baray challenges aur Diversity barriers pehchanna.',
      en: 'Identify the 6 challenges of today’s organizations and barriers to managing workforce diversity.',
    },
  ],
  takeaways: [
    {
      roman: '4 Components of Organization: Task (mission/purpose), People (workforce), Structure (arrangement of people), Technology (transformation process).',
      en: '4 Components of Organization: Task, People, Structure, and Technology.',
    },
    {
      roman: 'Tamam organizations Open Systems hain (Inputs -> Transformation -> Outputs -> External Environment Feedback).',
      en: 'All real organizations are Open Systems interacting continuously with the external environment via feedback loops.',
    },
    {
      roman: 'Hawthorne Effect: Workers ne lighting ki wajah se nahi balke observation aur social group dynamics ki wajah se zyada produce kiya!',
      en: 'Hawthorne Effect: Worker productivity rose because employees were being observed and influenced by social group factors, not just lighting.',
    },
    {
      roman: '6 Modern Challenges: Technology, Diverse Workforce, Multiple Stakeholders, Responsiveness, Rapid Changes, Globalization.',
      en: '6 Modern Challenges: Technology, Diverse Workforce, Multiple Stakeholders, Responsiveness, Rapid Changes, and Globalization.',
    },
  ],
  revisionItems: [
    {
      category: 'MUST_MEMORIZE',
      title: { roman: '4 Components of an Organization', en: '4 Components of an Organization' },
      detail: {
        roman: '1) Task (mission/purpose), 2) People (workforce), 3) Structure (basic arrangement of people), 4) Technology (intellectual & mechanical transformation processes).',
        en: '1) Task (mission/purpose), 2) People (human workforce), 3) Structure (arrangement of people), 4) Technology (processes transforming inputs to outputs).',
      },
    },
    {
      category: 'MUST_MEMORIZE',
      title: { roman: 'Formal vs. Informal Organization', en: 'Formal vs. Informal Organization' },
      detail: {
        roman: 'Formal: jis ko official recognition aur legitimacy hasil ho. Informal: unofficial social groups aur friendships.',
        en: 'Formal: official structure with legitimacy and formal recognition. Informal: unofficial social relationships.',
      },
    },
    {
      category: 'MUST_UNDERSTAND',
      title: { roman: 'Open System, Subsystem & Synergy', en: 'Open System, Subsystem & Synergy' },
      detail: {
        roman: 'Open System bahar se inputs le kar outputs deta aur feedback se seekhta hai. Subsystem ek baray system ka hissa hai (PAF -> Defense). Synergy = "whole > sum of its parts" (3M adhesives).',
        en: 'Open systems exchange inputs/outputs/feedback with environment. Subsystems are interdependent parts. Synergy = whole is greater than sum of parts (e.g. 3M).',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: 'Hawthorne Studies (1924–1932) & Hawthorne Effect', en: 'Hawthorne Studies (1924–1932) & Hawthorne Effect' },
      detail: {
        roman: 'Elton Mayo aur Fritz Roethlisberger ne Western Electric (Chicago) mein research ki: observation ki wajah se productivity barhna = Hawthorne Effect.',
        en: 'Elton Mayo & Fritz Roethlisberger at Western Electric: workers performed differently because researchers observed them (Hawthorne Effect).',
      },
    },
    {
      category: 'EXAM_IMPORTANT',
      title: { roman: '6 Challenges of Today’s Organizations', en: '6 Challenges of Today’s Organizations' },
      detail: {
        roman: 'Technology, Diverse Workforce, Multiple Stakeholders, Responsiveness, Rapid Changes, Globalization.',
        en: 'Technology, Diverse Workforce, Multiple Stakeholders, Responsiveness, Rapid Changes, and Globalization.',
      },
    },
    {
      category: 'EXTRA_KNOWLEDGE',
      title: { roman: 'Barriers to Diversity & Maslow (1943)', en: 'Barriers to Diversity & Maslow (1943)' },
      detail: {
        roman: 'Diversity barriers: stereotyping, prejudice, ethnocentrism, discrimination, tokenism, gender-role stereotypes. Maslow ne 5 needs dein (Physical se Self-Actualization tak).',
        en: 'Diversity barriers: stereotyping, prejudice, ethnocentrism, discrimination, tokenism, gender-role stereotypes. Maslow proposed 5 need levels (1943).',
      },
    },
  ],
  segments: [
    {
      id: 'org-components',
      minutes: 6,
      tag: { roman: '1. Org & 4 Components', en: '1. Org & 4 Components' },
      title: {
        roman: 'Organization Kya Hai? (Formal vs Informal) aur Iske 4 Components',
        en: 'What Is an Organization? Formal vs. Informal & Its 4 Core Components',
      },
      teacherTalk: [
        {
          roman:
            'Kisi bus stop par 50 log kharay hon to kya woh "Organization" hai? Nahi! Kyunki woh ittefaq se jama hue hain. Organization ek deliberately structured, goal-oriented social entity hai jo log jaan-boojh kar banate hain taake woh goals hasil hon jo akelay nahi ho sakte. Har business ke 4 objectives hote hain: Profit kamana, Goods/Services dena, Employees ko income dena, aur Sab ki satisfaction barhana!',
          en:
            'Is a random crowd waiting at a bus stop an Organization? No! An organization is a deliberately structured, goal-oriented social entity established consciously to achieve goals individuals cannot reach alone. Business organizations pursue 4 goals: profit, goods/services, employee income, and stakeholder satisfaction.',
        },
        {
          roman:
            'Har organization mein 2 pehlu hote hain: Formal (official chart aur rules) aur Informal (lunch table ki dosti aur unofficial groups). Aur har organization ke 4 bunyadi Components hote hain — cards par click kar ke har ek ko samjhein:',
          en:
            'Organizations have a Formal side (official legitimacy) and an Informal side (unofficial social ties), built from 4 core components. Tap each card below:',
        },
      ],
      visual: {
        kind: 'cards',
        caption: {
          roman: 'Organization ke 4 Components (Tap kar ke dekhein)',
          en: 'The 4 Components of an Organization (Tap to inspect)',
        },
        items: [
          {
            badge: '01',
            tag: 'MUST_MEMORIZE',
            accent: 'violet',
            title: { roman: 'Task', en: 'Task' },
            detail: {
              roman: 'Organization ke wajood ka mission ya purpose — goods/services bana kar maqsad poora karna.',
              en: 'The mission or purpose of existence — accomplished by producing goods or services.',
            },
          },
          {
            badge: '02',
            tag: 'MUST_MEMORIZE',
            accent: 'blue',
            title: { roman: 'People', en: 'People' },
            detail: {
              roman: 'Workforce ya insani hissa jo organization ke mukhtalif operations perform karta hai.',
              en: 'The workforce or human element performing all operations in the organization.',
            },
          },
          {
            badge: '03',
            tag: 'MUST_MEMORIZE',
            accent: 'emerald',
            title: { roman: 'Structure', en: 'Structure' },
            detail: {
              roman: 'Organization mein logon ki bunyadi tarteeb (kaun kisko report karega, roles aur teams).',
              en: 'The basic arrangement and hierarchy of people within the organization.',
            },
          },
          {
            badge: '04',
            tag: 'MUST_MEMORIZE',
            accent: 'amber',
            title: { roman: 'Technology', en: 'Technology' },
            detail: {
              roman: 'Woh intellectual aur mechanical processes jo inputs ko products ya services mein badalte hain.',
              en: 'Intellectual and mechanical processes transforming raw inputs into products or services.',
            },
          },
        ],
      },
      task: {
        kind: 'match',
        prompt: {
          roman: 'Match-the-Following: Har Organization Component ko uski exact definition se match karein:',
          en: 'Match-the-Following: Pair each Component of Organization with its exact meaning:',
        },
        pairs: [
          {
            id: 'c1',
            left: { roman: 'Task', en: 'Task' },
            right: { roman: 'Organization ke wajood ka mission ya purpose', en: 'Mission or purpose of existence' },
          },
          {
            id: 'c2',
            left: { roman: 'People', en: 'People' },
            right: { roman: 'Operations chalane wali human workforce', en: 'Workforce performing operations' },
          },
          {
            id: 'c3',
            left: { roman: 'Structure', en: 'Structure' },
            right: { roman: 'Logon ki bunyadi tarteeb aur arrangement', en: 'Basic arrangement of people' },
          },
          {
            id: 'c4',
            left: { roman: 'Technology', en: 'Technology' },
            right: { roman: 'Inputs ko outputs mein badalne wale processes', en: 'Processes transforming inputs into outputs' },
          },
        ],
        xp: 35,
      },
    },
    {
      id: 'open-closed-systems',
      minutes: 6,
      tag: { roman: '2. Open Systems Theory', en: '2. Open Systems' },
      title: {
        roman: 'Systematic Approach & Open vs. Closed Systems — Feedback Loop Kyun Zaroori Hai?',
        en: 'Systematic Approach & Open vs. Closed Systems',
      },
      teacherTalk: [
        {
          roman:
            'System ek aisi cheez hai jiske interdependent hissay mil kar ek maqsad poora karte hain (jaise insani jism ke organs). Purane zamane ke classical managers organization ko ek "Closed System" samajhte thay — yani bas andar factory tez chala lo, bahar ke customers ya government se koi gharz nahi!',
          en:
            'A System is a purposeful entity of interdependent parts. Classical managers often treated firms as "Closed Systems" — focusing purely on internal operations while ignoring the outside world.',
        },
        {
          roman:
            'Haqeeqat mein HAR organization ek "Open System" hai: bahar se Inputs (raw material, capital, people) leti hai, unhein Goods/Services (Outputs) mein transform karti hai, aur External Environment (customers, competitors, suppliers, investors) se Feedback le kar aglay cycle mein behtar hoti hai!',
          en:
            'In reality, ALL organizations are "Open Systems": drawing Inputs from outside, transforming them into Goods/Services (Outputs), and learning from External Environment Feedback (customers, competitors, suppliers, investors) for the next cycle!',
        },
      ],
      keyTerm: {
        term: 'Open System & Feedback Loop',
        meaning: {
          roman: 'Aisa system jo bahar se inputs le, outputs de aur external environment se feedback loop ke zariye seekh kar khud ko adjust kare.',
          en: 'A system interacting continuously with its environment via inputs, transformation outputs, and an external feedback loop.',
        },
      },
      quickRecap: {
        roman: 'Closed system environment ko ignore karta hai; Open system customers aur market ke feedback se aglay cycle ko behtar banata hai.',
        en: 'Closed systems ignore the outside world; Open systems adapt continuously through external environment feedback.',
      },
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 1: Open-System Perspective (Inputs -> Transformation -> Outputs -> Feedback Loop)',
          en: 'Figure 1: The Open-System Model & External Environment Feedback Loop',
        },
        chart: `flowchart LR
  IN["A. External Inputs"] --> TR["B. Transformation Process"]
  TR --> OUT["C. Outputs (Goods/Services)"]
  OUT --> ENV["External Environment"]
  ENV -->|"D. ??? (Returns to Cycle)"| IN`,
      },
      task: {
        kind: 'diagram-identify',
        prompt: {
          roman: 'Diagram Challenge: Upar Open-System diagram mein edge "D" (jo External Environment se wapas Inputs ki taraf ja rahi hai) kya kehlati hai?',
          en: 'Diagram Challenge: In the Open-System diagram above, what is component "D" returning from the External Environment back to Inputs?',
        },
        chart: `flowchart LR
  IN["External Inputs"] --> TR["Transformation Process"]
  TR --> OUT["Goods & Services"]
  OUT --> ENV["External Environment"]
  ENV -->|"Component D"| IN`,
        options: [
          { id: 'a', text: { roman: 'Closed Boundary', en: 'Closed Boundary' } },
          { id: 'b', text: { roman: 'Feedback Loop', en: 'Feedback Loop' } },
          { id: 'c', text: { roman: 'Hawthorne Effect', en: 'Hawthorne Effect' } },
        ],
        correctId: 'b',
        hint: {
          roman: 'Sochain: environment outputs par react kar ke system ko naya input kis ke zariye deta hai?',
          en: 'Think: how does market reaction travel back as an input for the next business cycle?',
        },
        reactionRight: {
          roman: 'Bilkul durust! Component D "Feedback Loop" hai — jo customer reaction ko aglay cycle ke input mein badalta hai!',
          en: 'Spot on! Component D is the Feedback Loop — turning external reactions into fresh inputs for the next cycle!',
        },
        reactionWrong: {
          roman: 'Ghalat! Open System mein environment outputs par "Feedback Loop" ke zariye react karta hai.',
          en: 'Not quite! In an Open System, the environment sends signals back through a Feedback Loop.',
        },
        simpleReexplanation: {
          roman: 'Jaise customer review (Output reaction) dekh kar company apni agli product design (Input) badalti hai — yahi Feedback Loop hai!',
          en: 'Just like customer reviews guide a company’s next product update — that cycle is the Feedback Loop.',
        },
        xp: 25,
      },
    },
    {
      id: 'subsystems-synergy',
      minutes: 5,
      tag: { roman: '3. Subsystems & Synergy', en: '3. Subsystems & Synergy' },
      title: {
        roman: 'Subsystems aur Synergy ("2 + 2 = 5" — 3M Company ki Misaal)',
        en: 'Subsystems & Synergy ("The Whole Is Greater Than the Sum of Its Parts")',
      },
      teacherTalk: [
        {
          roman:
            'Systems Theory ke do aur super-important concepts hain:\n1) Subsystem: Har organization khud ek baray system ka hissa hoti hai aur uske andar chhotay hissay hote hain. Jaise Defense Industry -> Pakistan Air Force (subsystem) -> Flight Crews (uska subsystem)!',
          en:
            'Systems Theory highlights two vital ideas:\n1) Subsystems: Organizations sit inside nested, interdependent layers — e.g., Flight Crews are a subsystem of the Pakistan Air Force, which is a subsystem of the defense industry!',
        },
        {
          roman:
            '2) Synergy: "Whole is greater than the sum of its parts" (1 + 1 = 3!). Misaal: 3M company ke paas adhesives (chipakne wali technology) ka ilm tha — usi ek technology se usne industrial sealers bhi banaye aur duniya bhar mein mashoor Post-it Notes bhi bina zero se shuru kiye!',
          en:
            '2) Synergy: "The whole is greater than the sum of its parts." For instance, 3M leveraged its core adhesives technology across industrial sealers AND Post-it notes without starting from scratch for every product!',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 2: Nested Subsystems (PAF Example) aur Synergy Concept',
          en: 'Figure 2: Nested Subsystems & Shared Technology Synergy',
        },
        chart: `flowchart TD
  D["Defense Industry (System)"] --> PAF["Pakistan Air Force (Subsystem)"] --> FC["Flight Crews (Sub-subsystem)"]
  T["3M Core Adhesives Tech"] --> S1["Industrial Sealers"]
  T --> S2["Post-it Notes (Synergy!)"]`,
      },
      task: {
        kind: 'true-false',
        prompt: {
          roman: 'True or False: Synergy ka matlab hai ke poora system apne hisson ke sada jor ke bilkul barabar hota hai (Whole = Sum of parts).',
          en: 'True or False: Synergy states that the whole is strictly equal to the sum of its individual parts.',
        },
        correct: false,
        reactionRight: {
          roman: 'Sahi pakra (False)! Synergy kehti hai ke Whole apne parts ke sum se GREATER (bara) hota hai!',
          en: 'Spot on (False)! Synergy means the whole is GREATER than the sum of its parts!',
        },
        reactionWrong: {
          roman: 'Ghalat! Synergy mein parts mil kar akele se zyada result dete hain — "Whole is GREATER than the sum of its parts".',
          en: 'Incorrect! Synergy means combining parts creates MORE value than adding them separately — Whole > Sum of parts.',
        },
        simpleReexplanation: {
          roman: '1 + 1 = 2 aam math hai; jab do teams mil kar 3 ke barabar kaam karein to usay Synergy kehte hain!',
          en: 'Normal math is 1 + 1 = 2; when teamwork yields 3 units of value, that is Synergy!',
        },
        xp: 20,
      },
    },
    {
      id: 'hawthorne-maslow',
      minutes: 8,
      tag: { roman: '4. Hawthorne & Maslow', en: '4. Hawthorne & Maslow' },
      title: {
        roman: 'Hawthorne Studies (1924–1932) — Moonlight mein Bhi Productivity Kyun Barhi?!',
        en: 'Human Relations Approach, Hawthorne Studies (1924–1932) & Maslow',
      },
      teacherTalk: [
        {
          roman:
            '1924 se 1932 tak Harvard ke researchers (Elton Mayo aur Fritz Roethlisberger) ne Chicago mein Western Electric factory mein ek hairan-kun experiment kiya (Hawthorne Studies). Unhon ne factory ki lights kam ki, phir mazeed kam ki — yahan tak ke chandni (moonlight) jitni roshni reh gayi!',
          en:
            'From 1924 to 1932, Harvard researchers Elton Mayo and Fritz Roethlisberger tested physical working conditions at Western Electric near Chicago (the Hawthorne Studies). During Illumination Experiments, they dimmed factory lighting all the way down to moonlight levels!',
        },
        {
          roman:
            'Hairangi ki baat: productivity phir bhi BARHTI rahi! Researchers samjhe ke workers lights ki wajah se nahi, balke is liye behtar kaam kar rahe thay kyunki unhein ehsaas tha ke koi unhein observe aur value kar raha hai — isay "Hawthorne Effect" kehte hain! Is se Human Relations Approach shuru hui (informal groups, welfare, motivation) aur 1943 mein Abraham Maslow ne 5-level Needs Pyramid diya.',
          en:
            'Shockingly, productivity STILL increased! Workers reacted because researchers were paying attention and observing them — the famous "Hawthorne Effect"! This launched the Human Relations Approach (emphasizing informal work groups & social needs), later enriched by Abraham Maslow’s 5-level hierarchy of needs (1943) from physical survival up to self-actualization.',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 3: Abraham Maslow (1943) — 5 Levels of Human Needs (Neeche se Upar Progression)',
          en: 'Figure 3: Maslow’s Hierarchy of Needs (1943) — Lower Needs to Self-Actualization',
        },
        chart: `flowchart BT
  N1["1. Physical Needs (Food, Water, Shelter)"] --> N2["2. Safety Needs"]
  N2 --> N3["3. Social / Belonging Needs"]
  N3 --> N4["4. Esteem Needs"]
  N4 --> N5["5. Self-Actualization (Personal Fulfillment)"]`,
      },
      task: {
        kind: 'guess',
        prompt: {
          roman: 'Exam Favorite: Hawthorne Illumination Experiments mein factory ki lights chandni jitni kam karne par bhi productivity kyun barhi?',
          en: 'Exam Favorite: In the Hawthorne Illumination Experiments, why did productivity keep increasing even at moonlight illumination?',
        },
        options: [
          { id: 'a', text: { roman: 'Kam roshni se aankhein tez ho gayin', en: 'Dim light improved workers’ eyesight' } },
          {
            id: 'b',
            text: {
              roman: 'Researchers unhein observe kar rahe thay (Hawthorne Effect) aur social factors ka asar tha',
              en: 'Workers reacted because researchers were observing them (Hawthorne Effect) & social dynamics',
            },
          },
          { id: 'c', text: { roman: 'Managers ne salaries double kar dein', en: 'Salaries were doubled immediately' } },
        ],
        correctId: 'b',
        reactionRight: {
          roman: 'Bilkul sahi! Psychological aur social factors (observation + group dynamics) ne physical lighting se zyada asar dala — yehi Hawthorne Effect hai!',
          en: 'Spot on! Psychological and social factors (being observed + informal work groups) outweighed physical lighting — the Hawthorne Effect!',
        },
        reactionWrong: {
          roman: 'Ghalat! Asal wajah "Hawthorne Effect" thi — workers ko feel hua ke unhein observe aur value kiya ja raha hai, plus informal group support.',
          en: 'Not quite! The real cause was the Hawthorne Effect — employees changed behavior because they knew researchers were observing them.',
        },
        simpleReexplanation: {
          roman: 'Insaan machine nahi hai: jab boss ya team unhein tawajjah aur izzat deti hai to woh mushkil haalat mein bhi behtar perform karte hain!',
          en: 'People are not machines: feeling noticed, valued, and socially supported boosts output even in imperfect physical settings.',
        },
        xp: 25,
      },
    },
    {
      id: 'today-challenges',
      minutes: 7,
      tag: { roman: '5. Today’s 6 Challenges', en: '5. Modern Challenges' },
      title: {
        roman: 'Aaj ki Organizations ke 6 Baray Challenges aur Workforce Diversity Barriers',
        en: '6 Challenges of Today’s Organizations & Diversity Barriers',
      },
      teacherTalk: [
        {
          roman:
            '20 saal pehle ek computer poore kamray jitna hota tha aur log fax use karte thay! Aaj Technology, Globalization, aur Rapid Changes ne duniya badal di hai. Handout page 14 ke mutabiq aaj ki organizations 6 baray challenges face kar rahi hain:',
          en:
            'Only 20 years ago, computers filled entire rooms! Today’s organizations navigate 6 dynamic challenges highlighted in your handout:',
        },
        {
          roman:
            '1) Technology, 2) Diverse Workforce (age, gender, education ka farq — jismein stereotyping, prejudice, ethnocentrism, discrimination, tokenism aur gender-role stereotypes rukawat bante hain), 3) Multiple Stakeholders (customers, suppliers, investors, lenders), 4) Responsiveness (tezi se jawab dena), 5) Rapid Changes (flexibility), aur 6) Globalization (cross-cultural management).',
          en:
            '1) Technology, 2) Diverse Workforce (challenged by stereotyping, prejudice, ethnocentrism, discrimination, tokenism, gender-role stereotypes), 3) Multiple Stakeholders, 4) Responsiveness, 5) Rapid Changes, and 6) Globalization.',
        },
      ],
      visual: {
        kind: 'mermaid',
        caption: {
          roman: 'Figure 4 (Handout Page 14): Today’s Organizations aur 6 Connected Challenges',
          en: 'Figure 4 (Handout p. 14): The 6 Challenges Facing Today’s Organizations',
        },
        chart: `flowchart TD
  TO["Today's Organizations"] --> T1["Technology"]
  TO --> T2["Diverse Workforce"]
  TO --> T3["Multiple Stakeholders"]
  TO --> T4["Responsiveness"]
  TO --> T5["Rapid Changes"]
  TO --> T6["Globalization"]`,
      },
      task: {
        kind: 'classify',
        prompt: {
          roman: 'Drag or Tap Task: Har item ko sahi group ("Diversity Barrier" vs "External / Modern Org Challenge") mein sort karein:',
          en: 'Drag or Tap Task: Sort each item into "Diversity Barrier" vs "Modern Org Challenge":',
        },
        categoryA: { roman: 'Diversity Barrier', en: 'Diversity Barrier' },
        categoryB: { roman: 'Modern Org Challenge', en: 'Modern Org Challenge' },
        items: [
          {
            id: 'db1',
            text: { roman: 'Stereotyping, Prejudice aur Ethnocentrism', en: 'Stereotyping, Prejudice & Ethnocentrism' },
            answer: 'A',
          },
          {
            id: 'mc1',
            text: { roman: 'Globalization (abroad cultural differences manage karna)', en: 'Globalization & cross-cultural business' },
            answer: 'B',
          },
          {
            id: 'db2',
            text: { roman: 'Tokenism aur Gender-Role Stereotypes', en: 'Tokenism & Gender-Role Stereotypes' },
            answer: 'A',
          },
          {
            id: 'mc2',
            text: { roman: 'Rapid Changes & Quick Responsiveness', en: 'Rapid Changes & Quick Responsiveness' },
            answer: 'B',
          },
        ],
        xp: 35,
      },
    },
    {
      id: 'l3-case-wrap',
      minutes: 4,
      tag: { roman: '6. Scenario & Key Terms', en: '6. Scenario & Key Terms' },
      title: {
        roman: 'Final Scenario Diagnosis — Scientific Efficiency vs. Human & Open Systems',
        en: 'Final Scenario Diagnosis — Bringing Lesson 3 Together',
      },
      teacherTalk: [
        {
          roman:
            'Lesson 3 complete karne se pehle is practical business case ko diagnose karein, phir niche Final Revision & Quiz tab par ja kar apna score dekhein!',
          en:
            'Diagnose this real-world company problem using Lesson 3 concepts, then check your mastery in the Final Revision & Assessment studio!',
        },
      ],
      task: {
        kind: 'reveal-check',
        prompt: {
          roman: 'Case Challenge (5 Marks): "Noor Textiles mein management sirf machines aur efficiency par dhyan deti hai (Closed-System mindset). Woh customers ki badalti pasand nahi sunti, alag departments ek doosray ke saath mil kar kaam nahi karte (zero teamwork), aur employees ko sirf paisa de kar social respect aur group satisfaction ignore ki jati hai." Lesson 3 ke kaun se 3 concepts yahan violate ho rahe hain?',
          en: 'Case Challenge (5 Marks): "Noor Textiles focuses purely on internal machine efficiency (closed mindset), ignores shifting customer feedback, keeps departments siloed instead of collaborating, and ignores worker morale and informal groups." Which 3 Lesson 3 concepts are being violated here?',
        },
        hint: {
          roman: 'Hint: Open System Feedback, Synergy ("whole > sum"), aur Human Relations / Hawthorne insight sochein!',
          en: 'Hint: Think of Open System & Effectiveness, Synergy, and the Human Relations Approach.',
        },
        answer: {
          roman: '1) Open System & Effectiveness ki khilaf-warzi: External environment (customers) se feedback na lene se closed-system failure hota hai. 2) Synergy ki kami: Departments mil kar kaam nahi kar rahe (whole > sum of parts hasil nahi ho raha). 3) Human Relations / Hawthorne lesson nazar-andaz: Social needs, informal work groups aur employee welfare ko ignore karne se morale aur productivity girti hai.',
          en: '1) Ignoring Open System Feedback & Effectiveness: Treating the firm as a closed system disconnects outputs from customer needs. 2) Missing Synergy: Siloed subsystems fail to achieve "whole > sum of parts". 3) Ignoring Human Relations (Hawthorne insight): Neglecting social/psychological factors and informal groups hurts motivation and performance.',
        },
        xp: 30,
      },
    },
  ],
  finalQuiz: [
    {
      id: 'mgt3-q1',
      segmentId: 'org-components',
      topicTag: { roman: 'Organization Components', en: 'Components of Organization' },
      prompt: {
        roman: 'Organization ke 4 components mein "Task" se kya murad hai?',
        en: 'Among the 4 components of an organization, how is "Task" defined?',
      },
      options: [
        { id: 'a', text: { roman: 'Logon ki hierarchy aur reporting lines', en: 'The arrangement of people in the hierarchy' } },
        { id: 'b', text: { roman: 'Organization ke wajood ka mission ya purpose (goods/services banana)', en: 'The mission or purpose of the organization’s existence' } },
        { id: 'c', text: { roman: 'Sirf mechanical machinery', en: 'Only mechanical machinery' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Task organization ke wajood ka mission/purpose hai jo goods aur services produce kar ke poora hota hai. Structure arrangement of people hai.',
        en: 'Task is the organization’s mission or purpose accomplished by producing goods/services; Structure is the arrangement of people.',
      },
    },
    {
      id: 'mgt3-q2',
      segmentId: 'open-closed-systems',
      topicTag: { roman: 'Open Systems', en: 'Open vs. Closed Systems' },
      prompt: {
        roman: 'Open system mein external environment outputs par kis cheez ke zariye react karta hai jo aglay cycle ka input banti hai?',
        en: 'In an open-system model, how does the external environment react to outputs to inform the next cycle?',
      },
      options: [
        { id: 'a', text: { roman: 'Feedback loop', en: 'Feedback loop' } },
        { id: 'b', text: { roman: 'Closed boundary', en: 'Closed boundary' } },
        { id: 'c', text: { roman: 'Tokenism', en: 'Tokenism' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'External environment outputs par Feedback loop ke zariye react karta hai jo aglay cycle ke liye naya input ban jata hai.',
        en: 'The environment reacts to outputs via a feedback loop, becoming a fresh input for the next organizational cycle.',
      },
    },
    {
      id: 'mgt3-q3',
      segmentId: 'subsystems-synergy',
      topicTag: { roman: 'Synergy', en: 'Synergy Concept' },
      prompt: {
        roman: '3M company ne apni adhesives technology ko industrial sealers aur Post-it notes dono mein use kiya — yeh kis concept ki misaal hai?',
        en: '3M applying its core adhesives technology to both industrial sealers and Post-it notes illustrates which concept?',
      },
      options: [
        { id: 'a', text: { roman: 'Closed system', en: 'Closed system' } },
        { id: 'b', text: { roman: 'Synergy', en: 'Synergy' } },
        { id: 'c', text: { roman: 'Ethnocentrism', en: 'Ethnocentrism' } },
      ],
      correctId: 'b',
      explanation: {
        roman: 'Synergy kehti hai "whole is greater than the sum of its parts" — mojooda expertise ko multiple products mein share karna.',
        en: 'Synergy means the whole is greater than the sum of its parts — leveraging shared capability across multiple offerings.',
      },
    },
    {
      id: 'mgt3-q4',
      segmentId: 'hawthorne-maslow',
      topicTag: { roman: 'Hawthorne Studies', en: 'Hawthorne Effect' },
      prompt: {
        roman: 'Hawthorne Studies (1924–1932) kis company mein ki gayin aur inke leaders kaun thay?',
        en: 'Where were the Hawthorne Studies conducted (1924–1932) and who led the Harvard research team?',
      },
      options: [
        { id: 'a', text: { roman: 'Western Electric Company — Elton Mayo & Fritz Roethlisberger', en: 'Western Electric Company — Elton Mayo & Fritz Roethlisberger' } },
        { id: 'b', text: { roman: '3M Company — Abraham Maslow', en: '3M Company — Abraham Maslow' } },
        { id: 'c', text: { roman: 'Ford Motors — Frederick Taylor', en: 'Ford Motors — Frederick Taylor' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Harvard team led by Elton Mayo & Fritz Roethlisberger ne Chicago ke bahar Western Electric factory mein Hawthorne Studies conduct kein.',
        en: 'Elton Mayo and Fritz Roethlisberger led the Harvard researchers at Western Electric Company outside Chicago.',
      },
    },
    {
      id: 'mgt3-q5',
      segmentId: 'today-challenges',
      topicTag: { roman: 'Diversity Barriers', en: 'Workforce Diversity' },
      prompt: {
        roman: 'In mein se kaun sa group Diverse Workforce ko deal karne ki barriers mein shamil hai?',
        en: 'Which set lists barriers encountered when managing a Diverse Workforce?',
      },
      options: [
        { id: 'a', text: { roman: 'Stereotyping, prejudice, ethnocentrism, discrimination, tokenism', en: 'Stereotyping, prejudice, ethnocentrism, discrimination, tokenism' } },
        { id: 'b', text: { roman: 'Planning, organizing, leading, controlling', en: 'Planning, organizing, leading, controlling' } },
        { id: 'c', text: { roman: 'Inputs, outputs, feedback loop', en: 'Inputs, outputs, feedback loop' } },
      ],
      correctId: 'a',
      explanation: {
        roman: 'Handout ke mutabiq stereotyping, prejudice, ethnocentrism, discrimination, tokenism aur gender-role stereotypes diversity barriers hain.',
        en: 'Barriers to managing diversity include stereotyping, prejudice, ethnocentrism, discrimination, tokenism, and gender-role stereotypes.',
      },
    },
  ],
};
