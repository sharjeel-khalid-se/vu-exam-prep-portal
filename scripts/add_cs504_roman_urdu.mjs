import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(dbPath);

const romanUrduById = {
  // Lecture 1
  184: 'Software Engineering ek balancing act hai kyunki mehdood resources ke andar cost vs quality, time vs functionality, aur maintainability vs speed mein tawazun rakhna parta hai.',
  185: 'Aam physical engineering ke baraks software nazar nahi aata (logical hota hai), physically ghista nahi balke tabdeeliyon se pechida hota hai, aur iski asal cost design aur development mein aati hai.',
  186: 'Yeh Law of Diminishing Returns hai. Software mein ek hadd ke baad mazeed waqt ya paisa lagane se quality mein bohat kam behtari aati hai jabke cost tezi se barh jati hai, is liye "good enough" quality par focus kiya jata hai.',
  2490: 'Achay software ki 5 khoobiyan: Maintainability (aasani se change ho sake), Dependability/Reliability (bharosemand aur secure ho), Efficiency (kam CPU/memory use kare), Usability (use karne mein aasan ho), aur Reusability.',
  2491: 'Code ke ilawa software ke 4 hissay: 1) Data (databases aur files), 2) Documentation (SRS aur user manuals), 3) Operating Procedures (install aur chalane ke tareeqay), 4) Test Cases.',
  2507: 'Development ke dauran jin cheezon mein tawazun rakhna parta hai: Cost vs Quality, Time-to-Market vs Functionality, aur Efficiency vs Maintainability.',

  // Lecture 2
  193: 'Software Engineering Framework ki 4 layers: 1) Quality Focus (bunyadi asool), 2) Process (kaam ka tareeqa aur schedule), 3) Methods (analysis, design, coding, testing), 4) Tools (IDEs waghera).',
  194: 'Software Development Loop ke 4 marhalay: 1) Problem Definition (masla samajhna), 2) Technical Development (design aur code banana), 3) Solution Integration (system ko real environment mein jorna), 4) Status Quo / Maintenance (dekh bhaal aur updates).',
  195: 'Software Construction phase ki aham activities: detailed design aur coding, unit testing aur debugging, integration/system testing, aur documentation tayar karna.',
  196: 'Software development ke 4 bunyadi phases: 1) Vision (scope aur maqsad), 2) Definition (requirements tay karna), 3) Development (design, code, testing), 4) Maintenance (release ke baad bugs fix aur updates karna).',
  197: 'Agle har phase mein bug fix karne ki cost kai guna barh jati hai (1x se 100x+ tak). Shuru mein ghalti pakri jaye to sirf document badalna parta hai, baad mein poora design, code aur testing dohrani parti hai.',
  2492: 'Software engineering ke 3 aham marhalay: 1) Designing (naqsha banana), 2) Coding (code likhna), 3) Testing (ghaltiyan check karna).',
  2508: 'Purane exam software ko update aur merge karne ke 4 steps: 1) Problem Definition (nayi requirements aur compatibility samajhna), 2) Technical Development (naye modules banana), 3) Solution Integration (purane system mein merge aur deploy karna), 4) Maintenance (chalne ke baad dekh bhaal).',

  // Lecture 3
  206: 'Requirement Engineering software ki zarooriyat dhoondne, samajhne, likhne aur check karne ka munazzam amal hai. Iska asal focus yeh tay karna hai ke system ko "kya" karna hai (na ke "kaise").',
  207: 'Requirements jama karna is liye zaroori hai kyunki 40 se 60% software bugs ghalat ya adhoori requirements ki wajah se aate hain, jis se rework, cost aur waqt barh jata hai.',
  208: 'SRD/SRS pooray SDLC ki bunyad hai: yeh client aur developer ke darmiyan contract ka kaam karta hai, design aur coding ki hidayat deta hai, testing ka meyar banta hai, aur future changes evaluate karne mein madad deta hai.',
  209: 'Fred Brooks ke mutabiq software banane ka sab se mushkil kaam yeh tay karna hai ke "kya banana hai", kyunki clients khud apni zaroorat wazeh bayan nahi kar paate aur requirements badalti rehti hain.',
  2509: 'Aakhri marhalon mein nayi requirements add karne (Creeping Requirements) ke 3 nuksanat: 1) Schedule mein takheer, 2) Cost aur rework mein izafa, 3) Jaldi mein patches lagane se quality aur architecture kharab hona.',

  // Lecture 4
  305: 'Functional requirements batati hain ke system kya kaam karega (maslan spell-checker ghalat lafz highlight kare), jabke Non-Functional requirements quality aur pabandiyan batati hain (maslan check 2 second mein mukammal ho).',
  306: 'Achay Requirement Statement ki 4 khoobiyan: Complete (mukammal), Consistent (aapas mein mutazad na ho), Unambiguous (ek hi wazeh matlab ho), aur Verifiable (check kiya ja sake).',
  307: 'Stakeholders woh tamam log ya idaray hain jo project se juray hon ya us se mutasir hon (users, clients, managers, developers). Sab ko pehchanna zaroori hai taake koi aham zaroorat miss na ho.',
  308: 'Requirements ke 4 levels: 1) Business (idaray ka bara maqsad), 2) User (user ke kaam), 3) Functional (system ke features), 4) Non-Functional (speed, memory aur security jaisi sharaait).',
  309: 'Requirement Statement client ke liye aam zaban mein khulasa hota hai, jabke SRS developers aur testers ke liye tafseeli technical document hota hai. Quality statement complete, consistent, unambiguous aur verifiable hona chahiye.',
  2495: '1) Use karne mein aasan -> Non-Functional (Usability), 2) Partial payment support -> Functional requirement, 3) Easily maintainable -> Non-Functional (Maintainability).',
  2510: 'Requirements se ibham (ambiguity) khatam karne ke 3 tareeqay: 1) Prototyping (mockups dikha kar clear karna), 2) Use Case Modeling (step-by-step flow likhna), 3) Data Dictionary aur DFD/Context Diagrams.',
  2511: 'Requirements ki mukammali aur consistency check karne ke liye analyst Requirements Review / Inspection (aur Traceability / Source & Sink Analysis) istemal karta hai.',

  // Lecture 5
  615: 'Context Diagram aik top-level naqsha hai jo pooray system ko ek process ke tor par external entities ke saath dikhata hai. Iska maqsad System Boundary wazeh karna hai.',
  616: 'Requirement Traceability har requirement ko uski shuruat se design, code aur test cases tak track karne ki salahiyat hai. Change aane par is se foran pata chalta hai ke kaun se hissay mutasir honge.',
  617: 'System Boundary woh hadd hai jo software system ko bahar ke mahol (users, hardware, doosray systems) se alag karti hai. Yeh Context Diagram ke zariye tay ki jati hai.',
  618: 'Business domain samajhna ghalat-fehmiyon se bachata hai. Isay purani files, forms, interviews aur observation se samjha jata hai, aur terminology ka farq khatam karne ke liye shared Domain Glossary banayi jati hai.',
  619: 'Business requirements aur Vision/Scope hadd tay karte hain, Context Diagram boundary dikhata hai, aur SRS tafseel likhta hai. Mutazad requirements ko priorities, stakeholder negotiation aur sponsor ke faislay se hal kiya jata hai.',

  // Lecture 6
  628: 'Elaborated Use Case kisi use case ki step-by-step tehreeri wazahat hai. Iske aham hissay: Use Case Name aur Actors, Preconditions/Postconditions, Main Success Scenario, aur Alternative/Exception flows.',
  629: '«include» (uses) lazmi hissa hota hai jo har bar chalta hai (maslan Checkout mein Verify User), jabke «extend» ikhtiyari ya mashroot amal hai jo sirf khaas haalat mein chalta hai (maslan Apply Discount).',
  630: 'Use Case Model banane ke 4 steps: 1) System boundary aur Actors dhoondna, 2) Use Cases pehchanna, 3) Diagram banana, 4) Normal aur alternative flows ki tafseel likhna.',
  631: 'Library system mein Actors (Member, Librarian), Boundary (Library Software), aur Use Cases (Search, Issue, Return, Reserve Book) hote hain. Issue Book mein Verify Membership «include» aur Return Book mein Calculate Fine «extend» hota hai.',
  632: 'Actor Generalization inheritance dikhati hai jahan child actors (jaise Student aur Faculty) parent actor (User) ke tamam use cases hasil kar lete hain aur apne extra use cases bhi rakh sakte hain.',
  2496: 'Use Case Model ke 5 ajza: 1) System Boundary, 2) Actors, 3) Use Cases, 4) Relationships (Association, include, extend, Generalization), 5) Use Case Descriptions.',
  2512: 'Use Case Diagrams mein «include» («uses») relationship reusability deta hai kyunki common kaam (maslan Verify Login) ko ek jagah likh kar kai use cases mein use kiya ja sakta hai.',
  2513: 'Student Registration System ke 3 Actors hain: Registrar, Instructor, aur Student.',

  // Lecture 7
  642: 'Source and Sink Analysis DFD mein har input (source) aur output (sink) ko shuru se aakhir tak trace kar ke check karta hai ke koi requirement miss ya bekar to nahi.',
  643: 'DFD data ka bahao aur tabdeeli dikhata hai (parallel kaam dikha sakta hai), jabke Flow Chart program chalne ki tarteeb, loops aur conditions ko dikhata hai.',
  644: 'Miracle Process woh hai jo baghair kisi input ke output banaye, aur Black Hole woh process hai jo input le magar koi output na de.',
  645: 'DFD mein ghair-qanooni flows: Entity se Entity, Entity se seedha Data Store, aur Data Store se Data Store. Har flow ka Process se guzarna lazmi hai taake validation aur system scope barqarar rahe.',
  646: 'Source & Sink analysis se tamam inputs aur outputs trace kiye jate hain. Illegal connections ke beech Process lagaya jata hai, Miracle ko missing input diya jata hai, aur Black Hole se output jora jata hai.',
  2498: 'Source woh external entity hai jo system ko input data bhejti hai, aur Sink woh external entity hai jo system se aakhri output wasool karti hai. Boundary ke bahar arrows dekh kar inki pehchan hoti hai.',

  // Lecture 8
  655: 'DFD Leveling baray process ko chhoti aur tafseeli layers (Level 0, Level 1, Level 2) mein taqseem karne ka amal hai taake diagram saaf aur samajhne mein aasan rahe.',
  656: 'Inter-level Consistency (Balancing) ka matlab hai ke parent process ke inputs/outputs child diagram se bilkul match karein. Agar Level-1 mein koi nayi external entity aa jaye to diagram unbalanced ho jata hai.',
  657: 'Data Dictionary ek central record hai jismein DFD ke tamam data flows aur data stores ki exact structure aur definitions likhi hoti hain taake koi ibham na rahe.',
  658: 'Level-0 pooray system ko ek process ke tor par dikhata hai, Level-1 usay main sub-processes mein torta hai, aur Level-2 kisi ek sub-process ki mazeed tafseel dikhata hai jabke inputs/outputs barabar rehte hain.',
  659: 'Level 0 aur 1 mein farq tab aata hai jab Level-1 mein naya flow ya nayi external entity add/delete ki jaye ya naam badal diya jaye. Balance rakhne ke liye boundary inputs/outputs aur entities bilkul same honi chahiyein.',
  2514: 'Complex DFDs ko manage karne ke liye DFD Leveling (Hierarchical Decomposition: Level-0, Level-1, Level-2) istemal ki jati hai.',

  // Lecture 9
  682: 'FPA ke 3 transactional functions: 1) EI (bahar se data le kar ILF mein save/update karna), 2) EO (calculation/formula se derived output bahar bhejna), 3) EQ (baghair calculation ke sirf stored data dhoond kar dikhana).',
  683: 'EO mein output dikhane ke liye mathematical formulas, derived data ya ILF update shamil hota hai, jabke EQ mein baghair kisi calculation ya tabdeeli ke sirf saved data dikhaya jata hai.',
  684: 'External Input (EI) bahar se data ya control info le kar andar ki ILF files ko maintain (add/update/delete) karta hai. Maslan: naya student record add karna, customer address update karna.',
  685: 'Primary Intent (PI) batata hai ke function ka asal maqsad kya hai: agar data save/maintain karna ho to EI, calculation kar ke report dena ho to EO, aur sirf lookup kar ke dikhana ho to EQ hota hai.',
  686: '1) Add Customer -> EI (record save karna), 2) Compound Interest Statement -> EO (hisab kitab aur statement), 3) Search Price -> EQ (sirf lookup), 4) Update Salary -> EI (record badalna), 5) Sales Trend Graph -> EO (analytical projections).',

  // Lecture 10
  816: 'GUI design ke 3 faiday: 1) Client ke saath behtar samajh boojh, 2) Missing fields aur requirements ka shuru mein pata chalna, 3) Software use karne mein aasani aur user acceptance.',
  817: 'Prototype system ka ek jaldi banaya gaya aarzi namoona hota hai. Do faiday: 1) Mubham requirements ko user feedback se clear karna, 2) Full development se pehle UI aur feasibility check karna.',
  818: 'SRS mein detailed GUI daalne ke nuksanat: focus "kya" se hat kar "kaise" par chala jata hai, clients rang aur layout mein ulajh jate hain, har change par mockups update karne parte hain, aur designers ki azaadi kam hoti hai.',
  819: 'Haan, SRS mein GUI daalna mutanaza hai kyunki yeh analysis aur design ko mix karta hai. Faida: non-technical users ko samajh aati hai. Nuksan: business logic se dhyan hat kar cosmetic design par chala jata hai.',
  820: 'Prototyping mein user aarzi screens chala kar batata hai ke kya ghalat ya missing hai. Lekin prototype asal product nahi hota kyunki ismein security, error handling, performance aur clean architecture nahi hota.',
  2515: 'Prototyping ke 2 istemal: 1) User feedback se mubham requirements clear karna, 2) Poori coding shuru karne se pehle usability aur feasibility test karna.',

  // Lecture 11
  910: 'Abstraction ka matlab zaroori khoobiyon par focus karna aur andarooni pechida details chhupana hai. Is se engineer high-level interfaces par kaam kar ke complexity ko aasani se sambhal sakta hai.',
  911: 'Maintainability badhane wale asool: 1) Modularity (alag hisson mein taqseem), 2) High Cohesion aur Low Coupling (har module ka ek kaam aur kam dependencies), 3) Abstraction aur Information Hiding.',
  912: 'Design qualities mein aksar trade-off hota hai: Embedded system (jaise pacemaker) mein speed aur kam memory (efficiency) ko tarjeeh di jati hai chahe maintainability kam ho; jabke Business system (payroll) mein aasani se change hona (maintainability) zaroori hota hai.',
  913: 'Separation of Concerns alag pehluon (UI, logic, DB) ko alag karta hai, Modularity unhein independent modules mein banati hai, aur Abstraction andar ki details chhupati hai. In se High Cohesion aur Low Coupling hasil hoti hai.',
  2500: 'Module diagrams mein agar modules ke darmiyan lines kam aur saaf hon to Low Coupling (acha), aur agar bohat zyada uljhi hui lines hon to High Coupling (bura) hoti hai.',
  2501: 'High Cohesion (Acha): ek module mein sirf ek hi related kaam ho. Low Cohesion (Bura): ek module mein be-rabt kaam jama hon. Low Coupling (Acha): modules ka aapas mein kam inhisar. High Coupling (Bura): ek module badalne se doosray toot jayein.',
  2502: 'University system mein Separation of Concerns se Enrollment, Sports, Alumni aur Grades ko alag kiya jata hai; Modularity se har ek ka alag module banta hai; aur Abstraction se DB queries chhupa kar sirf enrollStudent() jaise simple methods diye jate hain.',
  2516: 'Ghar ka electrical subsystem High Cohesion (saaray purzay sirf bijli ki mehfooz farahmi ke liye kaam karte hain) aur Low Coupling (plumbing ya deewaron se azaad) ki misaal hai.',
  2517: 'Software design ko parakhne ke parameters: Efficiency, Compactness, Reusability, aur Maintainability (saath High Cohesion aur Low Coupling).',
  2518: 'Nahi, yeh Order class Low Cohesion rakhti hai kyunki yeh items, payment, email aur database sab khud kar rahi hai. Isay cohesive banane ke liye PaymentService, NotificationService aur OrderRepository alag classes mein nikalna hoga.',

  // Lecture 12
  921: 'System Architecture software ke components ka tayar shuda dhancha hai, jabke Architectural Design us dhanche ko plan aur tayar karne ka creative amal hai.',
  922: 'Haan, architectural design ek creative process hai kyunki iska koi fix formula nahi hota; yeh architect ke tajurbay aur quality trade-offs ki samajh par mabni hota hai.',
  923: 'Architectural Design coding se pehle system ka high-level blueprint deta hai, stakeholders ke darmiyan communication aasan banata hai, quality attributes (speed, security) ka jaiza lene deta hai, aur reuse mein madad karta hai.',
  924: 'Kruchten 4+1 View Model ke 5 views: 1) Logical (classes/features), 2) Process (concurrency/performance), 3) Development (code modules), 4) Physical (hardware deployment), aur 5) +1 Use Case View (jo baqi chaaron ko jorta aur verify karta hai).',
  925: 'Clements ke model mein Code View source code aur modules ki tarteeb dikha kar maintainability behtar banata hai, jabke Concurrency View threads aur processes ko manage kar ke performance aur deadlock se bachao yaqeeni banata hai.',
  2519: 'Development View ke 4 maqsad: 1) Code ko modules aur packages mein organize karna, 2) Libraries aur dependencies manage karna, 3) Teams mein kaam taqseem karna, 4) Impact analysis aur maintainability aasan banana.',

  // Lecture 13
  936: 'Thin Client (jaise browser) sirf UI dikhata hai aur baqi sara kaam server par hota hai, jabke Fat Client UI ke saath business logic aur local processing bhi khud karta hai.',
  937: 'Zero Install Architecture mein user ke PC par kuch install nahi hota balke software browser mein chalta hai. Bara faida: sirf server update karne se tamam users foran update ho jate hain.',
  938: 'Pipe and Filter architecture mein azaad Filters input data ko process kar ke Pipes ke zariye aglay filter ko bhejte hain (jaise Unix commands ya compilers).',
  939: 'Repository Model mein ek central database hota hai jahan se tamam subsystems data parhte aur likhte hain. Faida: data duplication nahi hoti aur backup/security central hoti hai. Nuksan: central DB fail ho to sab ruk jata hai aur schema badalne se sab mutasir hote hain.',
  940: 'Client-Server mein Client request karta hai aur Server jawab deta hai. 2-Tier mein client seedha DB se jurta hai; 3/N-Tier mein UI, Business Logic aur Database alag layers mein hote hain jis se scalability, load balancing aur maintenance behtar hoti hai.',

  // Lecture 14
  2032: 'Textual Analysis (Russell Abbot) English ibarat ke grammar hisson (nouns se classes/objects, verbs se operations, adjectives se attributes) ke zariye OOP components nikalne ki technique hai.',
  2033: 'Behavior-Driven nazar mein object ko uske bahar se nazar aane wale kaamon se samjha jata hai. Object ki 3 bunyadi khoobiyan: 1) State (data), 2) Behavior (kaam/methods), 3) Identity (munfarid pehchan).',
  2034: 'Radio, Cat aur Ali objects hain kyunki har ek ki State (jaise volume, bhook, umar), Behavior (chalna, bolna, parhna) aur apni munfarid Identity hoti hai.',
  2035: 'Peter Coad ki object dhoondne ki categories: Structures, Other Systems, Devices, Transactions/Events, Roles Played, Operational Procedures, Sites/Locations, aur Organizational Units.',
  2036: 'Russell Abbot mapping: Proper Noun -> Object, Common Noun -> Class, Doing Verb -> Method/Operation, Being Verb ("is a") -> Inheritance, Having Verb ("has a") -> Aggregation/Composition, Adjective -> Attribute.',
  2037: 'Scenario se Classes: Customer, FruitBasket, FruitItem, CheckoutCounter, Cashier, ElectronicReceipt; Objects: Alia, Tariq; Attributes: fresh, electronic; Operations: registerBasket(), scanItem(), generateReceipt().',
  2038: 'Data-Driven data par, Responsibility-Driven zimmedariyon par, aur Behavior-Driven actions par focus karta hai. Peter Coad ka tareeqa real-world objects aur structures par mabni hone ki wajah se badalte systems mein zyada stable rehta hai.',
  2504: 'University Management System ki bunyadi classes: Student, Course, Professor (saath Department, Enrollment, Transcript).',
  2505: 'Tangible objects woh physical cheezein ya devices hain jo scenario mein nazar aati hain, maslan Shelf, Register, CashDrawer, Computer, Book.',
  2520: 'Ali as an object ki 3 khoobiyan: 1) State (naam, umar, roll number), 2) Behavior (parhna, chalna, course register karna), 3) Identity (munfarid pehchan).',
  2521: 'Concrete object instance ke liye 4 lazmi cheezein: 1) Identity (alag pehchan), 2) State (stored values), 3) Behavior (methods/operations), 4) Class/Type Membership (allocated memory instance).',
  2522: 'Textual Analysis mein: Proper Noun -> makhsoos Object, Common Noun -> Class, Being Verb ("is a") -> Inheritance, aur Having Verb ("has a") -> Aggregation/Composition.',

  // Lecture 15
  2049: 'Association do azaad objects ka aam "uses-a" link hai (jaise Teacher aur Student), jabke Aggregation "has-a" / Whole-Part talluq hai jismein bara object chhotay hissay rakhta hai (jaise Store aur Cashiers).',
  2050: 'Association mein objects ki zindagi azaad hoti hai, jabke Composition mein sakht malkiyat hoti hai—agar whole khatam ho to uske parts bhi khatam ho jate hain (jaise Building aur Room).',
  2051: 'Connie POS case study ke Whole-Part talluqat: 1) Store mein Cashiers, Registers aur Items, 2) Register mein CashDrawer, 3) Sale mein SaleLineItems.',
  2052: 'Generalization neeche se upar common cheezon ko parent class mein jama karna hai, jabke Specialization upar se neeche parent se khas child classes banana hai (jaise Payment se Cash, CreditCard, Check).',
  2053: 'Aggregation kamzor Whole-Part hai jahan parts azaad reh sakte hain; Composition mazboot Whole-Part hai jahan whole khatam hone par parts khatam ho jate hain; aur Inheritance ("is-a") code reuse aur polymorphism deti hai.',
  2054: 'Electric Fan mein Motor/Blades Composition hain aur CeilingFan Inheritance hai. University mein University-Department Composition, Department-Professor Aggregation, aur Student-Course Association hai.',
  2055: 'UML notations: Association (seedhi line), Aggregation (khali diamond), Composition (bhara hua diamond), aur Inheritance (khali triangle arrow). Code mein Composition class ke andar part object khud banati aur destroy karti hai.',
  2523: 'Encapsulation: data aur methods ko band kar ke andar ki details chhupana; Inheritance: ek parent se khoobiyan lena; Multiple Inheritance: ek se zyada parents se inherit karna; Association: azaad classes ka link.',

  // Lecture 16
  2068: 'Synchronous message mein bhejne wala jawab aane tak wait karta hai (solid arrow), jabke Asynchronous message mein message bhej kar foran agla kaam jari rakha jata hai (open arrow).',
  2069: 'Collaboration Diagram objects ke darmiyan structural links (organization-based view) aur numbered messages (1, 1.1, 2) ke zariye interaction dikhata hai.',
  2070: 'Activation Box lifeline par woh patli rectangle hai jo batati hai ke object kitni der tak koi operation execute kar raha hai.',
  2071: 'Sequence Diagram time-based view hai jo upar se neeche waqt ki tarteeb dikhata hai, jabke Collaboration Diagram organization-based view hai jo objects ke links aur numbered messages dikhata hai.',
  2072: 'Agar Sequence Diagram mein ek hi controller object saaray messages bhej raha ho aur baqi objects sirf data holder hon to yeh kharab OO design aur high complexity ki nishani hai. Achay design mein kaam barabar taqseem hota hai.',
  2073: 'Interaction Diagrams system ka dynamic behavior dikhate hain. Sequence Diagram vertical lifelines par waqt ki tarteeb wazeh karta hai, jabke Collaboration Diagram objects ke aapas ke connections aur coupling ko numayan karta hai.',
  2074: 'ATM Withdrawal Sequence: Customer card aur PIN dalta hai -> ATM_UI BankSystem se verify karata hai -> Account se raqam debit hoti hai -> Transaction record banta hai -> ATM cash aur card wapas deta hai.',
  2524: 'UML Interaction Diagrams ki 2 qismein: 1) Sequence Diagram (Time-based), 2) Collaboration Diagram (Organization-based).',

  // Lecture 17
  2083: 'State object ki zindagi ki woh haalat hai jismein woh kisi event ka intezar ya kaam kar raha ho (jaise Idle), aur Event woh waqia hai jo state badalne ki wajah banta hai (jaise buttonPressed).',
  2084: 'State Transition Diagram (STD) object ki tamam states, events, guard conditions aur actions dikhata hai taake developers ghalat state changes se bach sakein.',
  2085: 'Event tabdeeli shuru karne wala waqia hai, Guard Condition [brackets] mein woh shart hai jiska true hona zaroori hai, aur Action / ke baad likha woh kaam hai jo transition par hota hai.',
  2086: 'STD ke hissay: Initial State, Final State, States (rounded boxes), aur Arrows jin par Event [Guard] / Action likha hota hai. Event-driven systems mein yeh batata hai ke har state mein kis event par kya reaction hoga.',
  2087: 'Order STD: Created -> [itemsInStock] par PendingPayment -> payment milne par Confirmed (warna Cancelled) -> dispatch par Shipped -> delivery par Delivered aur khatam.',

  // Lecture 18
  2093: 'Connie case study ke Whole-Part talluqat: 1) Store mein Cashiers, Registers aur Items, 2) Register mein CashDrawer, 3) Sale mein SaleLineItems.',
  2094: 'Peter Coad ke "Who I Know" asool: Actor Participants ko janta hai, Participant Transactions ko, Transaction Line Items aur Place/Container ko janta hai, aur Container apne Contents ko janta hai.',
  2095: 'Purpose Statement (21 words): Connie ke Convenience Store ke liye POS checkout, rozana ki sales, inventory aur cashier sessions ka durust record aur intizam karna.',
  2096: 'Peter Coad Derivation: pehle <= 25 words ka Purpose aur Features tay karna, phir categories ke mutabiq classes chunna: Containers (Store, Register), Actors (Cashier), Transactions (Session, Sale, Payment), aur Tangible Items (Item).',
  2097: '"Who I Know" / "Whom I Know" batata hai ke har object ko apna kaam karne ke liye kin doosray objects ka reference rakhna hai: Store Cashiers/Registers ko, Register CashDrawer/Session ko, Session Cashier/Sales ko, aur Sale apni SaleLineItems aur Payment ko janta hai.',
  2506: 'Place objects: 2. Store aur 5. Shelf (yeh physical jaghein hain jahan kaam hota ya saman rakha jata hai). Sale transaction hai, Computer device hai, aur Cashier role hai.',
  2525: 'Folder (container) aur Cash Drawer (hardware device) Transaction nahi hain; jabke Return, Session aur Payment valid Transactions hain.',

  // Lecture 19
  2104: '"Identify Structures" ka bunyadi maqsad objects ke darmiyan Inheritance (Gen-Spec) aur Aggregation (Whole-Part) talluqat dhoond kar classes ko munazzam karna hai.',
  2105: 'Gen-Spec (Inheritance) common attributes ko parent class mein rakhta hai (jaise Payment se Cash, Check, CreditCard), jabke Whole-Part (Aggregation) composite object ko uske hisson se jorta hai (jaise Store mein Registers).',
  2106: 'Connie case study ke Whole-Part talluqat: 1) Store mein Cashiers, Registers aur Items, 2) Register mein CashDrawer, 3) Sale mein SaleLineItems.',
  2107: 'Activity 2 ke 2 steps: 1) Gen-Spec: common properties ko superclass mein nikalna (Cash/Check/CreditCard -> Payment), 2) Whole-Part: container-content talluqat banana (Store -> Registers/Items, Sale -> SaleLineItems).',
  2108: 'Payment system mein Payment -> Cash/Check/CreditCard Inheritance hai jo code duplication khatam karti hai; Sugar Factory mein machines Composition/Aggregation hain; aur Cashier-Register Association hai.',

  // Lecture 20
  2117: 'Interaction Diagrams ke 4 maqsad: 1) System ka dynamic behavior dikhana, 2) Objects ke darmiyan messages dikhana, 3) Objects ka lifespan aur activation dikhana, 4) Complex ya kharab design ko pakarna.',
  2118: 'Sequence Diagram mein object naming syntax: [instanceName] : [className] (underlined), maslan ali : Student (named) ya : Student (anonymous).',
  2119: 'Lifeline object ke neeche dashed line hai jo waqt ke saath object ki mojoodgi dikhati hai, jabke Activation Box us par bani patli rectangle hai jo batati hai ke object kab kaam kar raha hai.',
  2120: 'Sequence Diagram notations: upar underlined objects [instance][:class], neeche dashed lifelines, kaam ke waqt activation boxes, aur messages ke arrows [guard] ke saath (synchronous, asynchronous, return).',
  2121: 'Sequence Diagram (Time-Based) waqt ki tarteeb aasani se dikhata hai magar zyada objects par chora ho jata hai. Collaboration Diagram (Organization-Based) objects ke links saaf dikhata hai magar execution order samajhna thora mushkil hota hai.'
};

const getStmt = db.prepare('SELECT id, correct FROM questions WHERE id = ?');
const updateStmt = db.prepare('UPDATE questions SET correct = ? WHERE id = ?');

let updated = 0;
let skipped = 0;

const run = db.transaction(() => {
  for (const [idStr, romanUrdu] of Object.entries(romanUrduById)) {
    const id = Number(idStr);
    const row = getStmt.get(id);
    if (!row) {
      throw new Error(`Question id=${id} not found`);
    }
    if (row.correct.includes('Roman Urdu:')) {
      skipped++;
      continue;
    }

    const mermaidIdx = row.correct.indexOf('```mermaid');
    let nextCorrect;
    const romanBlock = `Roman Urdu (Samajhne ke liye):\n${romanUrdu}`;

    if (mermaidIdx !== -1) {
      const beforeMermaid = row.correct.slice(0, mermaidIdx).trim();
      const mermaidPart = row.correct.slice(mermaidIdx).trim();
      nextCorrect = `${beforeMermaid}\n\n${romanBlock}\n\n${mermaidPart}`;
    } else {
      nextCorrect = `${row.correct.trim()}\n\n${romanBlock}`;
    }

    updateStmt.run(nextCorrect, id);
    updated++;
  }
});

run();

const totalSubj = db.prepare(`
  SELECT COUNT(*) as cnt
  FROM questions q
  JOIN lectures l ON q.lecture_id = l.id
  JOIN subjects s ON l.subject_id = s.id
  WHERE s.slug = 'cs504' AND q.type != 'mcq'
`).get();

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();

console.log(`Roman Urdu added: updated=${updated}, skipped=${skipped}, cs504_subj_total=${totalSubj.cnt}`);
if (updated + skipped !== totalSubj.cnt) {
  process.exitCode = 1;
}
