import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(dbPath);

const updatesById = {
  305: {
    en: `| Aspect | Functional Requirements | Non-Functional Requirements |
| --- | --- | --- |
| Focus | What the system must do (features/services) | How well the system performs (quality/constraints) |
| Example | Word processor highlights misspelled words | Spell check completes within 2 seconds |`,
    ru: `| Pehlu | Functional Requirements | Non-Functional Requirements |
| --- | --- | --- |
| Focus | System ko kya kaam karna hai (features) | System kitna behtar chalega (quality/constraints) |
| Misaal | Word processor ghalat lafz highlight kare | Spell check 2 seconds mein mukammal ho |`
  },

  309: {
    en: `| Aspect | Requirement Statement (Definition) | Requirement Specification (SRS) |
| --- | --- | --- |
| Audience | Customers and management | Developers and testers |
| Style | Plain, high-level language | Detailed, precise technical specification |
| Purpose | Summarize what system should do | Guide design, coding, and testing |

Characteristics of a Quality Requirement Statement:
• Correct, Complete, Unambiguous, Consistent, Verifiable, Modifiable, and Traceable.`,
    ru: `| Pehlu | Requirement Statement (Definition) | Requirement Specification (SRS) |
| --- | --- | --- |
| Audience | Customers aur management | Developers aur testers |
| Andaaz | Aam zaban mein aala satah ka khulasa | Tafseeli aur durust technical wazahat |
| Maqsad | Batana ke system ko kya karna hai | Design, coding aur testing ki rehnumai |

Quality Requirement Statement ki Khusoosiyat:
• Correct, Complete, Unambiguous, Consistent, Verifiable, Modifiable, aur Traceable.`
  },

  2495: {
    en: `| Requirement | Type | Category |
| --- | --- | --- |
| 1. Easy to use, even by a middle-standard user | Non-Functional | Usability |
| 2. Supports partial payment of invoices | Functional | Business Feature |
| 3. Easily maintainable | Non-Functional | Maintainability |`,
    ru: `| Requirement | Qisam | Category |
| --- | --- | --- |
| 1. Aam user ke liye bhi aasan istemal | Non-Functional | Usability |
| 2. Invoices ki partial payment support | Functional | Business Feature |
| 3. Aasani se maintainable | Non-Functional | Maintainability |`
  },

  629: {
    en: `| Aspect | «include» (uses) | «extend» |
| --- | --- | --- |
| Execution | Mandatory (always runs) | Optional / conditional |
| Purpose | Reuse common shared steps | Add extra behavior in special cases |
| Example | Checkout «include» Verify User | Apply Discount «extend» Checkout |`,
    ru: `| Pehlu | «include» (uses) | «extend» |
| --- | --- | --- |
| Execution | Lazmi (hamesha chalta hai) | Ikhtiyari / mashroot |
| Maqsad | Common shared steps reuse karna | Khas sharaait mein izafi kaam add karna |
| Misaal | Checkout «include» Verify User | Apply Discount «extend» Checkout |`
  },

  643: {
    en: `| Aspect | Data Flow Diagram (DFD) | Flow Chart |
| --- | --- | --- |
| Focus | Data flow and transformation | Sequential control flow and logic |
| Concurrency | Processes can run in parallel | Strictly step-by-step execution |
| Control Logic | No loops or if-else branches shown | Shows decisions, conditions, and loops |`,
    ru: `| Pehlu | Data Flow Diagram (DFD) | Flow Chart |
| --- | --- | --- |
| Focus | Data ka bahao aur tabdeeli | Chalne ki tarteeb aur logic |
| Concurrency | Processes ek saath chal sakte hain | Sakht step-by-step execution |
| Control Logic | Loops ya conditions nahi hotin | Decisions, conditions aur loops hoti hain |`
  },

  683: {
    en: `| Aspect | External Output (EO) | External Inquiry (EQ) |
| --- | --- | --- |
| Primary Intent | Present derived/calculated info | Retrieve and display stored data |
| Math / Formulas | Uses calculations or derived data | No mathematical calculations |
| ILF Update | May update an ILF | Never updates any ILF |
| Example | Monthly salary report with tax | View employee profile |`,
    ru: `| Pehlu | External Output (EO) | External Inquiry (EQ) |
| --- | --- | --- |
| Primary Intent | Calculated/derived maloomat dikhana | Stored data nikal kar dikhana |
| Math / Formulas | Formulas aur calculations hoti hain | Koi math calculations nahi hotin |
| ILF Update | ILF ko update kar sakta hai | Kabhi ILF update nahi karta |
| Misaal | Tax ke saath monthly salary report | Employee profile dekhna |`
  },

  685: {
    en: `| Function Type | Direction | Primary Intent (PI) | Calculations / ILF Update |
| --- | --- | --- | --- |
| External Input (EI) | Outside -> Inside | Maintain ILFs (Add/Update/Delete) or alter control | May calculate; alters ILF data |
| External Output (EO) | Inside -> Outside | Present derived/processed information | Requires formulas, derived data, or ILF update |
| External Inquiry (EQ) | Request -> Lookup -> Display | Retrieve and display existing stored data | No math calculations, no derived data, no ILF updates |

Role of Primary Intent (PI):
• PI determines the main purpose of an elementary process: maintaining data = EI, computing/deriving output = EO, simple lookup = EQ.`,
    ru: `| Function Type | Simt | Primary Intent (PI) | Calculations / ILF Update |
| --- | --- | --- | --- |
| External Input (EI) | Bahar -> Andar | ILFs maintain karna (Add/Update/Delete) | Calculate kar sakta hai; ILF badalta hai |
| External Output (EO) | Andar -> Bahar | Derived/processed maloomat dikhana | Formulas, derived data ya ILF update zaroori |
| External Inquiry (EQ) | Request -> Lookup -> Display | Mojooda stored data nikal kar dikhana | Koi calculations nahi, koi ILF update nahi |

Primary Intent (PI) ka Kirdar:
• PI bunyadi maqsad tay karta hai: data maintain = EI, output compute/derive = EO, saada lookup = EQ.`
  },

  686: {
    en: `| System Function | Type | Justification |
| --- | --- | --- |
| 1. Add New Customer Profile | EI | Accepts external input to create a record in an ILF |
| 2. Calculate Monthly Compound Interest and Print Statement | EO | Uses mathematical calculations to produce derived output |
| 3. Search Product Price by SKU Code | EQ | Simple lookup and display without calculations or ILF updates |
| 4. Update Employee Salary Structure | EI | Accepts external updates to modify existing ILF data |
| 5. Generate Sales Performance Trend Graph with Projections | EO | Processes historical data with formulas/projections for output |`,
    ru: `| System Function | Type | Wajah |
| --- | --- | --- |
| 1. Add New Customer Profile | EI | ILF mein naya record banane ke liye external input leta hai |
| 2. Calculate Monthly Compound Interest & Print Statement | EO | Math calculations se derived statement output deta hai |
| 3. Search Product Price by SKU Code | EQ | Baghair calculations ya ILF badle saada lookup aur display |
| 4. Update Employee Salary Structure | EI | Mojooda ILF data tabdeel karne ke liye external update leta hai |
| 5. Generate Sales Trend Graph with Projections | EO | Formulas/projections se derived analytical graph banata hai |`
  },

  921: {
    en: `| Term | Meaning |
| --- | --- |
| System Architecture | Finished structural organization of components and relationships |
| Architectural Design | Creative process of planning and creating that architecture |`,
    ru: `| Istilah | Matlab |
| --- | --- |
| System Architecture | Components aur talluqat ka tayar shuda structural nizam |
| Architectural Design | Us system architecture ko plan aur takhleeq karne ka creative amal |`
  },

  936: {
    en: `| Aspect | Thin Client | Fat Client |
| --- | --- | --- |
| Client Role | Minimal UI presentation (e.g., browser) | Runs UI plus heavy business logic locally |
| Server Role | Handles business logic and data processing | Mostly handles database storage |`,
    ru: `| Pehlu | Thin Client | Fat Client |
| --- | --- | --- |
| Client ka Kirdar | Sirf mukhtasar UI presentation (maslan browser) | UI ke saath business logic aur local processing |
| Server ka Kirdar | Business logic aur data processing sambhalta hai | Zyada tar database storage sambhalta hai |`
  },

  940: {
    en: `| Aspect | 2-Tier Architecture | 3-Tier / N-Tier Architecture |
| --- | --- | --- |
| Layers | Client connects directly to Database Server | Separates Presentation, Business Logic, and Data |
| Scalability | Harder to scale and maintain | High scalability via load-balanced app servers |
| Updates | Logic updates often require client updates | Business rules update centrally on middle tier |

How N-Tier Improves Performance & Scalability:
• Application servers scale independently, DB connections are pooled, and business logic updates centrally without redeploying clients.`,
    ru: `| Pehlu | 2-Tier Architecture | 3-Tier / N-Tier Architecture |
| --- | --- | --- |
| Layers | Client seedha Database Server se jurta hai | Presentation, Business Logic aur Data alag layers mein |
| Scalability | Scale aur maintain karna mushkil | Load-balanced app servers se high scalability |
| Updates | Aksar client updates zaroori hoti hain | Business rules markazi tor par middle tier par update hote hain |

N-Tier Performance aur Scalability Kaise Barhata Hai:
• Application servers azaad scale hote hain, DB connections pool hote hain, aur logic clients ko redeploy kiye baghair update hoti hai.`
  },

  2036: {
    en: `| Part of Speech | OO Component | Example |
| --- | --- | --- |
| Proper Noun | Specific Object / Instance | Tariq -> Cashier object |
| Common Noun | Class / Type | Cashier, Basket, Receipt |
| Doing Verb | Operation / Method | scans, generates |
| Being Verb | Inheritance ("is-a") | Student is a Person |
| Having Verb | Aggregation / Composition ("has-a") | Basket has Fruit |
| Adjective | Attribute / Property | fresh, electronic |
| Transitive Verb | Association / Collaboration | Cashier scans Item |`,
    ru: `| Part of Speech | OO Component | Misaal |
| --- | --- | --- |
| Proper Noun | Specific Object / Instance | Tariq -> Cashier object |
| Common Noun | Class / Type | Cashier, Basket, Receipt |
| Doing Verb | Operation / Method | scans, generates |
| Being Verb | Inheritance ("is-a") | Student is a Person |
| Having Verb | Aggregation / Composition ("has-a") | Basket has Fruit |
| Adjective | Attribute / Property | fresh, electronic |
| Transitive Verb | Association / Collaboration | Cashier scans Item |`
  },

  2038: {
    en: `| Approach | Primary Focus |
| --- | --- |
| Data-Driven | Models data attributes and structures first (like ER modeling) |
| Responsibility-Driven | Assigns tasks/responsibilities to objects and collaborations |
| Behavior-Driven | Focuses on system actions, events, and observable responses |

Why Peter Coad's Methodology Offers Superior Stability:
• It centers on enduring real-world domain objects, roles, and structures rather than volatile process steps, keeping the core architecture stable as workflows change.`,
    ru: `| Approach | Bunyadi Focus |
| --- | --- |
| Data-Driven | Pehle data attributes aur structures model karta hai (ER jaisa) |
| Responsibility-Driven | Objects ko zimmedariyan aur collaborations dene par focus |
| Behavior-Driven | System actions, events aur nazar aane wale responses par focus |

Peter Coad ka Tareeqa Zyada Stable Kyun Hai:
• Yeh badalte process steps ke bajaye paidaar real-world domain objects, roles aur structures par markooz hota hai.`
  },

  2049: {
    en: `| Aspect | Association | Aggregation |
| --- | --- | --- |
| Meaning | General "uses-a" communication link | Specialized "has-a" Whole-Part link |
| Ownership | No whole-part containment | Whole contains parts |
| Example | Teacher teaches Student | Store has Cashiers |`,
    ru: `| Pehlu | Association | Aggregation |
| --- | --- | --- |
| Maani | Aam "uses-a" communication link | Khas "has-a" Whole-Part talluq |
| Malkiyat | Koi whole-part containment nahi | Whole ke andar parts hote hain |
| Misaal | Teacher teaches Student | Store has Cashiers |`
  },

  2050: {
    en: `| Aspect | Association | Composition |
| --- | --- | --- |
| Ownership | Independent objects, no ownership | Strong ownership ("owns-a") |
| Lifetime | Independent lifetimes | Part dies when Whole is destroyed |
| Example | Student — Course | Building ◆— Room |`,
    ru: `| Pehlu | Association | Composition |
| --- | --- | --- |
| Malkiyat | Azaad objects, koi malkiyat nahi | Mazboot malkiyat ("owns-a") |
| Zindagi | Azaad zindagi | Whole khatam hone par Part bhi khatam |
| Misaal | Student — Course | Building ◆— Room |`
  },

  2052: {
    en: `| Aspect | Generalization | Specialization |
| --- | --- | --- |
| Direction | Bottom-up (subclasses -> superclass) | Top-down (superclass -> subclasses) |
| Purpose | Group common properties together | Add specific details to child classes |
| Example | Cash, CreditCard, Check -> Payment | Payment -> Cash, CreditCard, Check |`,
    ru: `| Pehlu | Generalization | Specialization |
| --- | --- | --- |
| Simt | Neeche se upar (subclasses -> superclass) | Upar se neeche (superclass -> subclasses) |
| Maqsad | Common properties ek jagah jama karna | Child classes mein khas tafseelat dalna |
| Misaal | Cash, CreditCard, Check -> Payment | Payment -> Cash, CreditCard, Check |`
  },

  2055: {
    en: `| Relationship | UML Notation | Code Implementation Pattern |
| --- | --- | --- |
| Association | Solid line (—) | Class A holds reference/pointer to Class B via setter/method |
| Aggregation | Hollow diamond (<>—) | Whole holds reference to externally created Part object |
| Composition | Filled diamond (◆—) | Whole creates/owns Part internally and destroys it on exit |
| Inheritance | Hollow triangle (—▷) | Child extends/inherits Parent (class Child : public Parent) |`,
    ru: `| Relationship | UML Notation | Code Implementation Pattern |
| --- | --- | --- |
| Association | Solid line (—) | Class A setter/method se Class B ka reference rakhti hai |
| Aggregation | Khali diamond (<>—) | Whole bahar bane Part object ka reference rakhti hai |
| Composition | Bhara diamond (◆—) | Whole khud andar Part banati aur khatam karti hai |
| Inheritance | Khali triangle (—▷) | Child Parent ko extend/inherit karti hai |`
  },

  2071: {
    en: `| Aspect | Sequence Diagram | Collaboration Diagram |
| --- | --- | --- |
| Primary View | Time-based view | Organization-based view |
| Emphasis | Chronological order of messages (top-to-bottom) | Structural links between objects |
| Ordering | Vertical lifelines show time flow | Sequence numbers (1, 1.1, 2) show order |`,
    ru: `| Pehlu | Sequence Diagram | Collaboration Diagram |
| --- | --- | --- |
| Bunyadi View | Time-based view | Organization-based view |
| Zor | Messages ki waqti tarteeb (upar se neeche) | Objects ke darmiyan structural links |
| Tarteeb | Vertical lifelines waqt dikhati hain | Sequence numbers (1, 1.1, 2) tarteeb batate hain |`
  },

  2085: {
    en: `| Concept | Meaning | Notation Example |
| --- | --- | --- |
| Event | Stimulus triggering a transition | submitOrder |
| Guard Condition | Boolean check that must be true | [paymentValid] |
| Action | Atomic operation executed on transition | /sendReceipt() |`,
    ru: `| Tasawur | Maani | Notation Misaal |
| --- | --- | --- |
| Event | Transition shuru karne wala waqia | submitOrder |
| Guard Condition | Boolean shart jiska true hona lazmi hai | [paymentValid] |
| Action | Transition par chalne wala chhota amal | /sendReceipt() |`
  },

  2105: {
    en: `| Structure | Relationship | Purpose | Connie POS Example |
| --- | --- | --- | --- |
| Gen-Spec | Inheritance (Is-A) | Share common attributes/methods | Cash, Check, CreditCard -> Payment |
| Whole-Part | Aggregation (Has-A) | Connect composite object to parts | Store contains Cashiers, Registers, Items |`,
    ru: `| Structure | Relationship | Maqsad | Connie POS Misaal |
| --- | --- | --- | --- |
| Gen-Spec | Inheritance (Is-A) | Common attributes/methods share karna | Cash, Check, CreditCard -> Payment |
| Whole-Part | Aggregation (Has-A) | Composite object ko parts se jorna | Store mein Cashiers, Registers, Items |`
  },

  2119: {
    en: `| Element | Visual Symbol | Meaning |
| --- | --- | --- |
| Lifeline | Vertical dashed line below object | Existence of the object over time |
| Activation Box | Narrow vertical rectangle on lifeline | Period when object is actively executing |`,
    ru: `| Element | Nishan | Maani |
| --- | --- | --- |
| Lifeline | Object ke neeche vertical dashed line | Waqt ke saath object ki mojoodgi |
| Activation Box | Lifeline par patli vertical rectangle | Woh waqt jab object actively kaam kar raha ho |`
  },

  2121: {
    en: `| Aspect | Time-Based (Sequence Diagram) | Organization-Based (Collaboration Diagram) |
| --- | --- | --- |
| Layout | Chronological top-to-bottom lifelines | Network graph with structural links |
| Advantage | Easy to read message order and timing | Highlights object associations and coupling |
| Limitation | Gets wide and hard to trace links in large cases | Harder to follow temporal execution order at a glance |`,
    ru: `| Pehlu | Time-Based (Sequence Diagram) | Organization-Based (Collaboration Diagram) |
| --- | --- | --- |
| Layout | Waqt ki tarteeb upar se neeche lifelines par | Structural links ke saath network graph |
| Faida | Message order aur timing parhna aasan | Object associations aur coupling saaf dikhti hai |
| Kami | Baray scenarios mein chora aur mushkil ho jata hai | Ek nazar mein execution order samajhna mushkil |`
  }
};

const getStmt = db.prepare('SELECT id, correct FROM questions WHERE id = ?');
const updateStmt = db.prepare('UPDATE questions SET correct = ? WHERE id = ?');

let updated = 0;

const run = db.transaction(() => {
  for (const [idStr, data] of Object.entries(updatesById)) {
    const id = Number(idStr);
    const row = getStmt.get(id);
    if (!row) {
      throw new Error(`Question id=${id} not found`);
    }

    const mermaidIdx = row.correct.indexOf('```mermaid');
    const mermaidPart = mermaidIdx !== -1 ? row.correct.slice(mermaidIdx).trim() : '';

    const nextCorrect = mermaidPart
      ? `${data.en.trim()}\n\nRoman Urdu:\n${data.ru.trim()}\n\n${mermaidPart}`
      : `${data.en.trim()}\n\nRoman Urdu:\n${data.ru.trim()}`;

    updateStmt.run(nextCorrect, id);
    updated++;
  }
});

run();
db.pragma('wal_checkpoint(TRUNCATE)');
db.close();

console.log(`Updated ${updated} CS504 questions to clean tabular format.`);
