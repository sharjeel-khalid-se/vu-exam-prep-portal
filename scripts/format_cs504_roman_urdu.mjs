import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(dbPath);

const romanById = {
  // Lecture 1
  184: `Software Engineering ek balancing act hai kyunki engineers ko mehdood resources mein mutazad sharaait ke darmiyan tawazun rakhna parta hai:
• Cost vs. Quality (Laagat banam Mayar)
• Time-to-Market vs. Functionality (Waqt banam Khusoosiyat)
• Maintainability vs. Immediate Execution Speed (Asaan Tabdeeli banam Fori Raftar)`,

  185: `Physical engineering artifacts (pulon, imaraton) ke baraks:
• Software ghair-mar'i (intangible) aur logical hota hai, physical nahi.
• Software physically ghista nahi; balke change requests aur complexity ki wajah se kharab hota hai.
• Manufacturing cost design aur development cost ke muqablay mein na-hone ke barabar hoti hai.`,

  186: `Yeh Law of Diminishing Returns ko zahir karta hai.

Software Engineering par Itlaq:
• Ek behtareen hadd ke baad mazeed koshish, resources ya waqt lagane se software quality ya productivity mein bohat kam izafa hota hai.
• Perfection (zero defects) ke peeche bhagne se cost tezi se barh jati hai.
• Engineers "good enough" quality par focus karte hain jo budget aur schedule ke andar requirements poori kare.`,

  2490: `Well-engineered software ki paanch khusoosiyat:
1. Maintainability: Tabdeel karna, bugs theek karna aur nayi zarooriyat ke mutabiq dhalna aasan ho.
2. Dependability / Reliability: Baghair ghalat nakaami ke durust kaam kare aur data ko mehfooz rakhe.
3. Efficiency: System resources (CPU, memory) ka kam aur behtar istemal kare.
4. Usability: Matlooba users ke liye seekhna aur chalana aasan ho aur interface wazeh ho.
5. Reusability / Acceptability: User ki zarooriyat poori kare aur iske components doosray systems mein bhi istemal ho sakein.`,

  2491: `Code ke ilawa software ke chaar components:
1. Data: Databases, configuration files aur operational records jo program istemal karta hai.
2. Documentation: SRS, design documents aur user manuals jo batate hain ke software kaise kaam karta hai.
3. Operating Procedures: Software install, configure aur chalane ki step-by-step hidayat.
4. Test Cases & Verification Artifacts: Maintenance ke dauran durustagi check karne wale test scripts aur plans.`,

  2507: `Software development ke dauran tawazun rakhne wale aham mutazad constraints:
• Cost vs. Quality
• Time-to-Market (Schedule) vs. Functionality
• Efficiency vs. Maintainability`,

  // Lecture 2
  193: `Software Engineering Framework ki chaar layers:
1. Quality Focus: Aala mayar ka software dene ka bunyadi azam.
2. Process: Framework jo technology, schedules aur management ko aapas mein jorta hai.
3. Methods: Technical "how-to" marahil (analysis, design, coding, testing).
4. Tools: Process aur methods ke liye automated ya semi-automated madad (CASE tools, IDEs).`,

  194: `Software Development Loop ke chaar marahil:
1. Problem Definition: Maslay ko samajhna aur requirements jama karna.
2. Technical Development: Solution ko design aur implement karna.
3. Solution Integration: Components ko jorna aur real environment mein deploy karna.
4. Status Quo / Maintenance: Chalana, support dena aur naye masail aane par update karna.`,

  195: `Software Construction phase ki aham activities:
• Detailed design aur coding
• Unit testing aur debugging
• Integration aur system testing
• User aur technical documentation tayar karna`,

  196: `Software development ke chaar bunyadi phases:
1. Vision: Project ka scope, aham maqasid aur feasibility tay karna.
2. Definition: Tafseeli requirements jama aur document karna (kya banana hai).
3. Development: Software ko design, code aur test karna (kaise banana hai).
4. Maintenance: Release ke baad bugs theek karna, mahol ki tabdeeliyon ke mutabiq dhalna aur enhancements add karna.`,

  197: `Phases ke Saath Bug Fix karne ki Cost:
• Agle har phase mein cost tezi se barhti hai (amooman requirements mein 1x, design/coding mein ~5–10x, aur release ke baad 10x–100x+).

Early Detection Kyun Zaroori Hai:
• Requirement ki ghalti shuru mein pakri jaye to sirf ek document update karna parta hai.
• Deployment ke baad theek karne ke liye requirements, design, code, regression testing aur customer patches sab dobara karne parte hain.`,

  2492: `Software engineering ke teen phases/activities:
1. Designing: System architecture aur detailed component structure tay karna.
2. Coding: Design specification ke mutabiq source code likhna.
3. Testing: Requirements ke mutabiq software check karna aur defects theek karna.`,

  2508: `Exam software ko update aur merge karne ke liye Software Development Loop ke chaar marahil:
1. Problem Definition: Nayi exam requirements, compatibility rules aur mojooda system ke saath integration constraints pehchanna.
2. Technical Development: Naye exam software modules ko design, code aur unit-test karna.
3. Solution Integration: Naye modules ko mojooda exam software mein merge karna, integration testing karna aur deploy karna.
4. Status Quo / Maintenance: Live operation ki nigrani, post-merge bugs theek karna aur mustaqbil ki updates ko support karna.`,

  // Lecture 3
  206: `Requirement Engineering (RE) software requirements ko dhoondne, tajziya karne, document karne, tasdeeq karne aur manage karne ka munazzam amal hai.

Bunyadi Focus:
• Yeh tay karna ke system ko "kya" karna hai, na ke "kaise" implement kiya jayega.`,

  207: `Requirement gathering is liye aham hai kyunki:
• 40–60% software defects adhoori, mubham ya ghalat requirements ki wajah se paida hote hain.
• Naqis requirements ki wajah se rework, budget se tajawuz, missed deadlines aur aise products bante hain jo user ki tawaqqoat par poore nahi utarte.`,

  208: `Poore SDLC mein SRD/SRS ka markazi kirdar:
1. Contract Baseline: Client aur developers ke darmiyan aapsi razamandi tay karta hai ke kya banaya jayega.
2. Design Input: Architects aur designers ko system structure ke liye rehnumai deta hai.
3. Construction Reference: Programmers ke liye durust specifications faraham karta hai.
4. Testing Basis: Test cases aur acceptance testing ke liye meyar ka kaam karta hai.
5. Maintenance & Change Control: Aane wali change requests ke asar ka jaiza lene mein madad deta hai.`,

  209: `Fred Brooks ka Nuqta-e-Nazar:
"Software system banane ka sab se mushkil ek hissa yeh durust faisla karna hai ke kya banana hai." Koi aur hissa ghalat hone par itna nuqsan nahi deta aur na hi baad mein theek karna itna mushkil hota hai.

Yeh Tay Karna Sab Se Mushkil Kyun Hai:
• Clients ke paas aksar technical wazahat ya apni zarooriyat ki mukammal samajh nahi hoti.
• Stakeholders ke khayalat mutazad hote hain aur business needs badalti rehti hain.
• Aam zaban ke ibham se users aur developers ke darmiyan ghalat-fehmiyan paida hoti hain.`,

  2509: `Creeping requirements se hone wale teen baray masail:
1. Schedule Delays: Aakhri waqt ki tabdeeliyan tay shuda milestones aur deadlines ko peeche dhakel deti hain.
2. Cost Overruns: Design, code aur test cases dobara karne se budget bohat barh jata hai.
3. Quality Degradation: Jaldi mein lagaye gaye patches bugs paida karte hain aur system architecture ko kamzor karte hain.`,

  // Lecture 4
  305: `• Functional Requirements: Khas behaviors, services ya kaam bayan karti hain jo system ko karne hain. Misaal: Word processor ko ghalat lafz highlight karne chahiyein.
• Non-Functional Requirements: System par quality attributes aur pabandiyan batati hain. Misaal: Spell check 2 seconds ke andar mukammal hona chahiye.`,

  306: `Achay Requirement Statement ki chaar khusoosiyat:
1. Complete (tamam zaroori tafseelat shamil hon)
2. Consistent (aapas mein koi tazad na ho)
3. Unambiguous (sirf ek hi wazeh matlab ho)
4. Verifiable / Testable (objecively check kiya ja sake)`,

  307: `Stakeholders woh afraad, groups ya idaray hain jo project mein shamil hon ya uske nateeje se mutasir hon (maslan customers, end users, managers, developers).

Ahmiyat:
• Yaqeeni banata hai ke koi aham requirement ya pabandi miss na ho aur mutazad tawaqqoat shuru mein hi hal ho jayein.`,

  308: `Requirements ki chaar levels (Word Processor / Spell Checker ki misaal):
1. Business Requirements: Aala idara-jati maqasid (maslan built-in error checking de kar market share barhana).
2. User Requirements: Woh kaam jo users karna chahte hain (maslan user spelling mistakes jaldi dhoondna aur theek karna chahta hai).
3. Functional Requirements: Khas system behavior (maslan ghalat alfaz ko surkh highlight karna aur badal tajweez karna).
4. Non-Functional Requirements: Quality pabandiyan (maslan memory < 50 MB, 10 safhat < 1 second mein check hon).`,

  309: `Muwazna:
• Requirement Statement (Definition): Aam zaban mein aala satah ka khulasa ke system ko kya karna chahiye, jo customers aur management ke liye likha jata hai.
• Requirement Specification (SRS): Developers aur testers ke liye requirements ki tafseeli aur durust technical wazahat.

Quality Requirement Statement ki Khusoosiyat:
• Correct, Complete, Unambiguous, Consistent, Verifiable, Modifiable, aur Traceable.`,

  2495: `1. Aasan istemal -> Non-Functional Requirement (Usability)
2. Invoices ki partial payment support -> Functional Requirement (khas business behavior)
3. Aasani se maintainable -> Non-Functional Requirement (Maintainability)`,

  2510: `Requirements se ibham aur ghalat-fehmi door karne ki teen techniques:
1. Prototyping: Shuru mein hi ghalat ya mubham tawaqqoat clear karne ke liye visual mockups banana.
2. Use Case Modeling / Scenarios: Actor aur system ke darmiyan step-by-step interactions wazeh karna.
3. Data Dictionary & Context/DFD Modeling: Terminology, boundaries aur data formats ko standard banana.`,

  2511: `Analyst mukammali aur consistency ki aazadana tasdeeq ke liye Requirements Review / Inspection (jismein Requirement Traceability aur Source & Sink Analysis madad karte hain) istemal karta hai.`,

  // Lecture 5
  615: `Context Diagram ek top-level visual model hai jo poore system ko ek wahid process ke tor par external entities aur baray data flows ke saath dikhata hai.

Bunyadi Maqsad:
• System boundary ko define karna—wazeh taur par alag karna ke system ke andar kya hai aur bahar external actors kaun hain.`,

  616: `Requirement Traceability har requirement ko peeche uski asal (business need/stakeholder) aur aage design, code aur test cases tak link aur track karne ki salahiyat hai.

Change Requests ke Liye Ahmiyat:
• Impact analysis karne mein madad deta hai taake teams foran jaan sakein ke tajweez shuda change se kaun se modules, code aur tests mutasir honge.`,

  617: `System Boundary woh tasawurati khat hai jo automated software system ko uske external mahol (users, hardware, doosray systems) se alag karta hai.

Yeh Kaise Qaim Ki Jati Hai:
• Tamam external entities ki pehchan kar ke aur yeh faisla kar ke ke kaun se kaam software (andar) karega aur kaun se external actors (bahar), jo aam taur par Context Diagram mein dikhaya jata hai.`,

  618: `Domain Samajhna Kyun Zaroori Hai:
• Business rules, workflows aur posheeda pabandiyon ka ghalat matlab nikalne se bachata hai.
• Clients ke saath moassar rabtay aur haqeeqi feasibility checks ko mumkin banata hai.

Domain Gathering Techniques:
• Mojooda documentation, forms aur reports ka mutala karna.
• Stakeholder interviews, workshops aur workplace observation karna.

Terminology Gap Khatam Karna:
• Ek mushtarka Domain Glossary / Data Dictionary banana jo business terms ko aam zaban mein bayan kare taake clients aur developers ek hi matlab samjhein.`,

  619: `Documents aur Diagram ka Talluq:
1. Business Requirements & Vision/Scope aala business goals, project ki hudood aur constraints tay karte hain.
2. Context Diagram Vision/Scope ki bunyad par system boundary aur external interactions dikhata hai.
3. SRS (Software Requirement Specification) Vision/Scope ko tafseeli functional aur non-functional requirements mein bayan karta hai.

Mutazad Requirements Hal Karna:
• Business value aur project scope ke mutabiq tarjeeh dena.
• Workshops/reviews ke zariye stakeholders se samjhauta karna.
• Hal na hone wale ikhtilafat ko aakhri faislay ke liye project sponsor ya product owner ke paas bhejna.`,

  // Lecture 6
  628: `Elaborated Use Case ek tafseeli tehreeri bayan hai jo kisi use case ke liye actors aur system ke darmiyan step-by-step interaction batata hai.

Bunyadi Ajza:
• Use Case Name & Actors
• Preconditions & Postconditions
• Main Success Scenario (Normal Flow)
• Alternative / Exception Flows`,

  629: `• «include» (uses): Lazmi behavior—base use case hamesha included use case ko chalata hai (maslan Checkout «include» Verify User).
• «extend»: Ikhtiyari ya mashroot behavior—extending use case sirf khas sharaait mein behavior add karta hai (maslan Apply Discount «extend» Checkout).`,

  630: `Use Case Model banane ke aham marahil:
1. System boundaries aur Actors ki pehchan karna.
2. Use Cases ki pehchan karna (maqasid jo har actor system se hasil karta hai).
3. Use Case Diagram banana jo actors, use cases aur relationships dikhaye.
4. Tafseeli Use Case descriptions likhna (normal aur alternative flows).`,

  631: `Automated Library Management System:
• System Boundary: Library Software System (software interaction se bahar physical kitabein aur staff shamil nahi).
• Actors: Member (Student/Faculty), Librarian, Library Database/Email Service.
• Bunyadi Use Cases:
  - Search Book
  - Issue Book / Return Book (Librarian)
  - Reserve Book (Member)
  - Manage Catalog & Members (Librarian)
• Relationships:
  - Issue Book «include» Verify Membership (lazmi check).
  - Return Book «extend» Calculate Fine (sirf jab kitab late ho).`,

  632: `Actor Generalization (Inheritance) ek general base actor aur specialized sub-actors ke darmiyan parent-child ("is-a") talluq dikhata hai, jise parent ki taraf ishaara karti hui khali triangle wali solid line se dikhaya jata hai.

Use Case Availability par Asar:
• Sub-actors base actor ke tamam use cases wirasat mein lete hain aur apne makhsoos use cases mein bhi hissa le sakte hain.

Misaal:
• Base Actor: Customer -> Sub-actors: Individual Customer, Corporate Customer (dono "Place Order" wirasat mein lete hain, jabke Corporate Customer ke paas "Bulk Billing" bhi ho sakti hai).
• Base Actor: User -> Sub-actors: Student, Faculty (dono "Search Catalog" wirasat mein lete hain; Faculty ke paas izafi "Reserve Course Material" hota hai).`,

  2496: `Use Case Model ke Ajza:
1. System Boundary: Software ke andar aur bahar ki hadd tay karti hai.
2. Actors: External users, roles ya systems jo system se rabta karte hain.
3. Use Cases: Khas maqasid ya services jo system actors ko deta hai.
4. Relationships: Association, «include» (uses), «extend», aur Actor Generalization.
5. Use Case Descriptions: Preconditions, postconditions, normal flow aur alternative/exception flows.`,

  2512: `Use Case Diagrams mein «include» («uses») relationship reusability faraham karta hai kyunki common behavior (maslan Verify Login) ko ek shared use case mein nikal kar kai base use cases se chalaya ja sakta hai.`,

  2513: `Student Registration Management System ke Actors:
1. Registrar
2. Instructor
3. Student`,

  // Lecture 7
  642: `Source and Sink Analysis DFD mein har external input (source) aur external output (sink) ko track kar ke flow ki mukammali tasdeeq karta hai.

Requirement Analysis mein Kirdar:
• Missing inputs/outputs, bekar data (dead ends), baghair input ke outputs (miracles) aur izafi requirements pakarta hai.`,

  643: `• Data Flow Diagram (DFD): Dikhata hai ke data processes ke zariye kaise behta aur badalta hai; processes ek saath chal sakte hain; koi control/loop logic nahi hota.
• Flow Chart: Program ke chalne ki tarteeb dikhane ke liye sequential control flow (steps, decisions, loops) dikhata hai.`,

  644: `• Miracle Process: Aisa process jo baghair koi input data flow liye output data flow paida kare (kuch nahi se output banana).
• Black Hole: Aisa process jo input data flow le magar koi output data flow na banaye (data andar ghayab ho jaye).`,

  645: `DFDs mein Illegal Data Flows:
1. External Entity se External Entity
2. External Entity se seedha Data Store
3. Data Store se seedha External Entity
4. Data Store se seedha Data Store

Direct Communication Mana Kyun Hai:
• Har DFD interaction ka kisi Process ke zariye tabdeel ya control hona zaroori hai.
• Do external entities ka aapas mein rabta system ko bypass karta hai (system scope se bahar).
• Entity-to-Data Store direct flows validation, security aur processing rules ko bypass karte hain.`,

  646: `Source and Sink Analysis se Defects Pakarna:
1. Sources (external entities) se tamam inputs trace karein ke woh sahi process tak pahunch kar mufeed outputs banate hain ya nahi.
2. Sinks par tamam outputs ko peeche zaroori inputs/data stores tak trace karein ke har output waqai ban sakta hai.

Step-by-Step Durustagi:
• Illegal Connections (Entity-Entity, Entity-Store, Store-Store): Data read, validate aur route karne ke liye darmiyan mein ek Process lagayein.
• Miracle Process (input ke baghair output): External entity ya data store se missing input data flow shamil karein.
• Black Hole (output ke baghair input): Missing output flow ko external sink ya data store se jorein (ya bekar input hata dein).`,

  2498: `Scenario mein Source aur Sink ki Pehchan:
• Source: Koi bhi external entity (user, sensor ya external system) jo system boundary mein dakhil hone wala input data deti hai.
• Sink: Koi bhi external entity jo system boundary se bahar jane wala aakhri output, report ya notification wasool karti hai.

Pehchan Karne ka Tareeqa:
1. System boundary ke bahar tamam external entities ki list banayein.
2. Jin entities se system ke andar arrows ja rahe hon unhein Sources mark karein.
3. Jin entities ki taraf system se arrows aa rahe hon unhein Sinks mark karein (ek entity Source aur Sink dono ho sakti hai).`,

  // Lecture 8
  655: `DFD Leveling ek high-level DFD process ko mazeed tafseeli sub-diagrams (Level 0 -> Level 1 -> Level 2) mein taqseem karna hai.

Hum DFDs ko Level Kyun Karte Hain:
• Diagrams ko parhne aur sambhalne ke qabil rakhta hai bajaye iske ke sainkron processes ek hi baray diagram mein bhar diye jayein.`,

  656: `Inter-level Consistency (Balancing) ka matlab hai ke parent process ke net inputs aur outputs uske child DFD ke external inputs aur outputs se bilkul match karein.

Level-1 mein Nayi Entity Aane par Error:
• Is se unbalanced DFD (inter-level inconsistency) paida hoti hai, yani Level-0 Context Diagram mein koi external entity miss hai ya Level-1 mein out-of-scope entity aa gayi hai.`,

  657: `Data Dictionary ek central repository hai jismein DFD ke tamam data flows aur data stores ki durust definitions, formats, structures aur maani save hote hain.

Kirdar:
• Har composite data element ko durust tareeqay se define kar ke DFD labels ka ibham khatam karta hai (maslan Patient_Record = Name + ID + Age).`,

  658: `DFD Levels ki Wazahat (Patient Monitoring System):
• Level-0 (Context Diagram): Poore system ko Process 0 ke tor par External Entities ke saath dikhata hai (maslan Patient Sensors -> Vital Signs -> System -> Alerts -> Nurse).
• Level-1 DFD: Process 0 ko baray subsystems mein torta hai (maslan 1. Read Vitals, 2. Check Thresholds, 3. Trigger Alarms, saath Data Stores jaise Patient Thresholds).
• Level-2 DFD: Ek Level-1 process ko mazeed taqseem karta hai (maslan Process 2 -> 2.1 Compare Heart Rate, 2.2 Compare Blood Pressure, 2.3 Log Anomaly).

Decomposition Rule:
• Parent process ke tamam aane aur jane wale data flows ka naam aur tadaad child diagram mein bilkul ek jaisi rehni chahiye.`,

  659: `Inter-level Inconsistency ki Wajoohaat:
• Level-1 mein aise data flows add ya delete karna jo Level-0 mein na hon.
• Level-1 mein nayi External Entity lana jo Context Diagram mein na ho.
• Data Dictionary mein map kiye baghair levels mein data flows ke naam badalna.

DFD Levels Balanced Rakhne ke Qawaneen:
1. Level-1 ki tamam external entities aur boundary data flows Level-0 se bilkul match karein.
2. Child diagram aise naye external inputs ya outputs nahi bana sakta jo parent process par na hon.
3. Internal data stores nichli levels mein aa sakte hain, magar external boundary flows mehfooz rehne chahiyein.`,

  2514: `Complex Data Flow Diagrams ko sambhalne ke liye DFD Leveling (Hierarchical Decomposition) istemal ki jati hai jo baray DFD ko Level-0, Level-1 aur Level-2 mein taqseem karti hai.`,

  // Lecture 9
  682: `Function Point Analysis (FPA) mein teen transactional function types:
1. External Input (EI): Boundary ke bahar se aane wale data ko process kar ke internal data (ILFs) maintain karta hai.
2. External Output (EO): Calculations ya updates istemal kar ke processed/derived data boundary se bahar bhejta hai.
3. External Inquiry (EQ): Baghair calculations ya internal files badle stored data nikal kar dikhata hai.`,

  683: `• External Output (EO): Bunyadi maqsad mathematical formulas, derived data ya ILF update ke zariye maloomat dikhana hai (maslan tax deductions ke saath monthly salary report).
• External Inquiry (EQ): Bunyadi maqsad sirf data nikalna aur dikhana hai—KOI calculations nahi, KOI derived data nahi aur KOI ILF update nahi (maslan employee profile dekhna).`,

  684: `External Input (EI) ek bunyadi process hai jo system boundary ke bahar se data ya control information wasool karta hai.

Bunyadi Maqsad:
• Ek ya zyada Internal Logical Files (ILFs) ko maintain karna ya system behavior tabdeel karna.

Misaalein:
1. Naya student record add karna.
2. Customer ka shipping address update karna.`,

  685: `Transactional Function Types ka Muwazna:
1. External Input (EI)
   • Simt: Bahar -> Andar
   • Primary Intent: ILFs maintain karna (Add/Update/Delete) ya system control badalna
   • Calculations/ILF Update: Calculate kar sakta hai; ILF data badalta hai
2. External Output (EO)
   • Simt: Andar -> Bahar
   • Primary Intent: Processing logic ke zariye derived maloomat pesh karna
   • Calculations/ILF Update: Formulas, derived data ya ILFs update zaroori hai
3. External Inquiry (EQ)
   • Simt: Bahar se request -> Andar lookup -> Bahar display
   • Primary Intent: Mojooda stored data nikalna aur dikhana
   • Calculations/ILF Update: Koi math calculations nahi, koi derived data nahi, koi ILF update nahi

Primary Intent (PI) ka Kirdar:
• PI bunyadi maqsad tay karta hai (data maintain = EI, output compute/derive = EO, saada lookup = EQ).`,

  686: `1. Add New Customer Profile -> EI
   Wajah: Internal Logical File (ILF) mein naya record banane/maintain karne ke liye external input leta hai.
2. Calculate Monthly Compound Interest and Print Statement -> EO
   Wajah: Naye interest figures nikalne ke liye math calculations karta hai aur statement output deta hai.
3. Search Product Price by SKU Code -> EQ
   Wajah: Baghair calculations ya ILF badle stored data ki saada retrieval aur display.
4. Update Employee Salary Structure -> EI
   Wajah: ILF mein mojooda stored data tabdeel karne ke liye external updates leta hai.
5. Generate Sales Performance Trend Graph with Quarterly Projections -> EO
   Wajah: Derived analytical maloomat dene ke liye historical data ko formulas/projections se process karta hai.`,

  // Lecture 10
  816: `User Interface (GUI) Design ki teen aham wajoohaat:
1. Behtar Communication: Visual screens users ko system concepts saaf dekhne aur tasdeeq karne mein madad deti hain.
2. Early Requirement Clarification: Missing workflows aur usability expectations shuru mein hi samne aa jati hain.
3. Behtar Usability aur Acceptance: System asli user aadaat se match karta hai aur training ki mehnat kam hoti hai.`,

  817: `Prototype ek system ka juzwi, chalne wala mock-up ya ibtidai namoona hai jo behavior aur interfaces dikhane ke liye jaldi banaya jata hai.

Prototyping Chunne ki Do Wajoohaat:
1. User feedback ke zariye mubham, adhoori ya ghair-wazeh requirements ko clear karta hai.
2. Mehngi mukammal development se pehle technical feasibility aur UI/workflow masail pakarne mein madad deta hai.`,

  818: `SRS mein detailed GUIs daalne ke nuqsanat:
1. Waqt se Pehle Design Focus: Tawajjah "kya" (analysis) se hat kar "kaise" (design) par chali jati hai.
2. Clients ka Dhyan Bhatakna: Stakeholders asal business logic ke bajaye rangon aur layouts par focus karne lagte hain.
3. High Maintenance Effort: Chhoti requirement changes par bhi screen mockups bar bar badalne parte hain.
4. Designer ki Takhliqi Azaadi Mehdood Hona: UI developers shuruati kachay sketches mein qaid ho jate hain.`,

  819: `Haan, SRS mein detailed GUI design daalna mutanaza hai kyunki yeh analysis ("kya") ko design ("kaise") ke saath mix karta hai.

SRS mein GUI Sketches ke Faiday:
• Non-technical users ko mushkil text requirements samajhne mein madad milti hai.
• Missing fields, validations aur workflow gaps shuru mein hi samne aa jate hain.

Nuqsanat:
• Focus business requirements se hat kar zahiri screen details par chala jata hai.
• UI designers ko baad mein behtar interface patterns chunne se rokta hai.
• Jab bhi screens badalti hain documentation cost barh jati hai.`,

  820: `Prototyping ek iterative technique hai jismein system ka ek tez ibtidai version bana kar users se review karwaya jata hai taake requirements behtar hon.

Mubham Requirements Sambhalna:
• Users text ke bajaye asli screens/workflows chala kar foran bata dete hain ke kya ghalat ya missing hai.

Prototype Asal Product Kyun NAHI Hota:
• Ismein production-grade error handling, security, performance optimization, scalability aur saaf architecture nahi hota—throwaway prototype ko seedha production mein badalna sakht maintenance nakaami ka sabab banta hai.`,

  2515: `Prototyping ke do istemal:
1. Shuruati user feedback ke zariye mubham ya adhoori requirements ko wazeh karta hai.
2. Mukammal development se pehle UI usability aur technical feasibility check karta hai.`,

  // Lecture 11
  910: `Abstraction kisi cheez ki zaroori khusoosiyat par focus karne aur ghair-zaroori implementation details chhupane ko kehte hain.

Complexity Kaise Sambhalta Hai:
• Engineers ko high-level concepts (jaise module interface) par kaam karne deta hai baghair ek hi waqt mein low-level code details mein uljhe.`,

  911: `Maintainability hasil karne wale bunyadi asool:
1. Modularity: Software ko azaad components mein taqseem karta hai taake changes ek hi jagah mehdood rahein.
2. High Cohesion & Low Coupling: Related logic ko ek saath rakhta hai aur modules ke darmiyan dependencies kam karta hai.
3. Abstraction & Information Hiding: Implementation details ko alag rakhta hai taake andarooni updates doosray hisson ko na torein.`,

  912: `Software design qualities aksar ek doosray ke mukhalif trade-off hoti hain; ek parameter behtar karne se doosra kam ho sakta hai.

Misaal ka Muwazna:
• Embedded Control System (maslan pacemaker ya missile guidance): Tez raftar aur kam memory (efficiency) ko tarjeeh deta hai, hardware-specific code use karta hai—chahe readability aur maintainability kam ho.
• Aam Business System (maslan payroll ya inventory): Maintainability, modularity aur wazahat ko tarjeeh deta hai taake business rules aasani se badal sakein—chahe thori zyada memory ya CPU use ho.`,

  913: `1. Separation of Concerns: Ek pechida maslay ko alag azaad pehluon (maslan UI, business logic aur database) mein taqseem karta hai taake har ek alag handle ho.
2. Modularity: Un alag concerns ko wazeh interfaces wale khud-mukhtar modules ke tor par banata hai.
3. Abstraction: Saada public interfaces ke peeche module ki andarooni pechidaagi chhupata hai.

Mushtarka Asar:
• Mil kar yeh complexity kam karte hain aur aise modules banate hain jinmein high cohesion (ek focused zimmedari) aur low coupling (kam se kam aapsi inhisar) hoti hai.`,

  2500: `• Low Coupling: Aise diagram se zahir hota hai jismein modules ke darmiyan kam aur saaf lines hon (kam se kam aapsi inhisar).
• High Coupling: Aise diagram se zahir hota hai jismein modules ke darmiyan bohat zyada aur uljhi hui lines hon (sakht aapsi inhisar).`,

  2501: `1. High Cohesion (Matlooba): Ek module ke andar tamam hissay ek hi wazeh zimmedari par mil kar kaam karte hain.
2. Low Cohesion (Ghair-matlooba): Ek hi module mein ghair-mutaliqa kaam jama hote hain, jise samajhna aur sambhalna mushkil hota hai.
3. Low Coupling (Matlooba): Modules doosray modules par kam se kam aur wazeh dependencies rakhte hain, is liye changes ek jagah rehti hain.
4. High Coupling (Ghair-matlooba): Modules doosray modules ki andarooni details par sakht munhasir hote hain; ek ko badalne se doosray toot jate hain.`,

  2502: `University Management System par design principles ka itlaq:
1. Separation of Concerns: Mukhtalif university shobon (Enrollment, Sports, Alumni, Grades) ko alag functional areas mein taqseem karein taake har ek alag design aur update ho.
2. Modularity: Har shobay ko wazeh interfaces wale ek khud-mukhtar module (EnrollmentModule, SportsModule, AlumniModule, GradingModule) ke tor par banayein.
3. Abstraction: Andarooni database queries aur GPA/fee formulas ko saada public methods (maslan enrollStudent(), calculateGPA()) ke peeche chhupayein.`,

  2516: `• High Cohesion: Tamam electrical hissay (wiring, switches, circuit breakers) ek hi focused maqsad—mehfooz bijli ki taqseem—ke liye mil kar kaam karte hain.
• Low Coupling: Yeh plumbing ya structural subsystems se azaad kaam karta hai aur sirf saaf, mehdood interfaces par rabta karta hai.`,

  2517: `Software design ko analyze karne ke quality parameters:
• Efficiency
• Compactness
• Reusability
• Maintainability
(High Cohesion aur Low Coupling ke saath)`,

  2518: `Nahi, is Order class mein Low Cohesion hai kyunki yeh ghair-mutaliqa zimmedariyan (business data, payments, notifications aur database persistence) ek saath mila rahi hai.

Isay Cohesive Kaise Banayein:
1. Separation of Concerns aur Single Responsibility Principle lagayein.
2. Order ke andar sirf order ka data aur logic (items, quantities, total calculation) rakhein.
3. Ghair-mutaliqa kaam alag classes mein nikal dein:
   • PaymentService (payment processing)
   • NotificationService (email alerts)
   • OrderRepository (database persistence)`,

  // Lecture 12
  921: `• System Architecture: Software components, unki khusoosiyat aur talluqat ka tayar shuda structural nizam.
• Architectural Design: Us system architecture ko plan aur takhleeq karne ka creative amal.`,

  922: `Haan, architectural design ek creative process hai. Behtareen architecture nikalne ka koi fix mechanical formula nahi hota; yeh architect ke tajurbay, trade-off faislon aur domain/quality requirements ki samajh par munhasir hota hai.`,

  923: `Architectural Design ka kirdar aur ahmiyat:
• Coding shuru hone se pehle components aur communication ka high-level blueprint qaim karta hai.
• Stakeholders ki communication aur quality attributes (performance, security, maintainability) ka shuru mein trade-off analysis mumkin banata hai.
• Milte julte projects mein system-wide reuse ko support karta hai.`,

  924: `Kruchten ka 4+1 Architectural View Model:
1. Logical View: Functional structure (classes/objects); end-users aur designers ke liye.
2. Process View: Concurrency, synchronization aur runtime performance; system integrators ke liye.
3. Development (Module) View: Code organization, packages aur libraries; programmers aur managers ke liye.
4. Physical View: Hardware nodes aur networks par software ki mapping; system engineers/deployment teams ke liye.
5. Use Case (+1) View: Woh scenarios jo charon views ko jorte aur requirements ki tasdeeq karte hain; tamam stakeholders ke liye.`,

  925: `Clements ka modified version views ko code structure, runtime concurrency, execution aur hardware mapping par tartib deta hai:
• Code View (Development/Module View): Focus karta hai ke source code, modules aur layers kaise organize aur coupled hain. Yeh seedha maintainability, team coordination aur impact analysis ko support karta hai.
• Concurrency View (Process View): Threads, processes, shared resources aur inter-process communication par focus karta hai. Yeh seedha performance, throughput aur deadlock se bachao ko control karta hai.`,

  2519: `Development View ke chaar aham istemal:
1. Source code ko modules, packages aur subsystems mein organize karta hai.
2. Shared libraries, build dependencies aur code reuse ko manage karta hai.
3. Programming teams ke darmiyan kaam ki taqseem aur coordination ko support karta hai.
4. Impact analysis aur software maintainability ko aasan banata hai.`,

  // Lecture 13
  936: `• Thin Client: Mukhtasar client (maslan browser) jo sirf UI presentation sambhalta hai; business logic aur data processing server par rehti hai.
• Fat Client: Bhari client jo UI ke saath aham business logic aur local processing khud karta hai; server zyada tar database storage sambhalta hai.`,

  937: `Zero Install Architecture user machines par application software install kiye baghair standard web browsers ke zariye client interfaces chalata hai.

Bunyadi Faida:
• Client-side deployment aur update ki mehnat khatam karta hai—central server update karne se tamam users ke liye software foran update ho jata hai.`,

  938: `Pipe and Filter ek data-flow architectural style hai jahan azaad processing components (Filters) input data streams ko tabdeel kar ke connectors (Pipes) ke zariye aglay filter ko bhejte hain (maslan Unix shell commands ya compilers).`,

  939: `Repository (Data-Centered) Model markaz mein ek central shared database rakhta hai, jahan se azaad subsystems data parhte aur likhte hain.

Faiday:
• Duplication ke baghair baray data ki moassar sharing.
• Central backup, security aur consistency control.
• Subsystems ek doosray se azaad rehte hain.

Nuqsanat:
• Central database single point of failure aur performance bottleneck ban jata hai.
• Shared data schema badalne se tamam subsystems mutasir hote hain.`,

  940: `Client-Server Architecture kaam ko Clients (services mangne wale) aur Servers (services/data dene wale) mein taqseem karta hai.

2-Tier vs 3-Tier / N-Tier:
• 2-Tier: Client seedha Database Server se jurta hai (UI + Business Logic client ya DB par); saada magar scale aur maintain karna mushkil.
• 3-Tier / N-Tier: Presentation (Tier 1), Application/Business Logic (Tier 2) aur Data Server (Tier 3) ko azaad layers mein alag karta hai.

N-Tier Performance aur Scalability Kaise Barhata Hai:
• Application servers ko load-balance aur azaad scale kiya ja sakta hai, DB connections pool ho sakte hain, aur business rules clients ko redeploy kiye baghair markazi tor par update hote hain.`,

  // Lecture 14
  2032: `Textual Analysis (Russell Abbot's Technique) aam zaban ke problem description se grammar ke hisson ko map kar ke (nouns se classes/objects, verbs se operations, adjectives se attributes) seedha object-oriented components nikalti hai.`,

  2033: `Behavior-Driven perspective ek object ko uski bahar se nazar aane wali services aur messages par jawab dene ke tareeqay se define karta hai.

Object ki Teen Bunyadi Khusoosiyat:
1. State: Data/attribute values jo object ke paas hon.
2. Behavior: Operations/actions jo object kar sake.
3. Identity: Munfarid khusoosiyat jo object ko baqi sab objects se alag kare.`,

  2034: `"Radio", "Cat" aur "Ali" jaisi cheezein objects kehlati hain kyunki har ek ke paas:
1. State: Mojooda haalat/properties (maslan Radio: frequency/volume; Cat: bhook/neend; Ali: umar/address).
2. Behavior: Woh kaam jo karte hain (maslan Radio: play/tune; Cat: meow/eat; Ali: walk/study).
3. Identity: Har ek apni jagah alag, munfarid pehchan rakhta hai chahe do ki attributes ek jaisi hon.`,

  2035: `Candidate objects dhoondne ke liye Peter Coad ki categories:
• Structures (Gen-Spec aur Whole-Part)
• Other Systems
• Devices
• Things or Events Remembered (Transactions)
• Roles Played (Customer, Cashier)
• Operational Procedures
• Sites / Locations
• Organizational Units`,

  2036: `Russell Abbot ki Grammatical Mapping:
• Proper Noun -> Specific Object / Instance (maslan Tariq -> Cashier object)
• Common Noun -> Class / Type (maslan Cashier, Basket, Receipt)
• Doing Verb -> Operation / Service / Method (maslan scans, generates)
• Being Verb -> Inheritance / Classification ("is-a" relationship)
• Having Verb -> Aggregation / Composition ("has-a" relationship)
• Adjective -> Attribute / Property (maslan fresh, electronic)
• Transitive Verb -> Classes ke darmiyan Association / Collaboration`,

  2037: `Scenario se OOA Breakdown:
• Classes: Customer, FruitBasket, FruitItem, CheckoutCounter, Cashier, ElectronicReceipt.
• Objects: Alia (Customer), Tariq (Cashier), khas basket, apples, oranges aur bani hui receipt.
• Attributes: freshness ("fresh"), receipt format ("electronic"), item price/name.
• Operations: registerBasket(), scanItem(), generateReceipt().
• Relationships:
  - Alia has-a FruitBasket (Aggregation)
  - FruitBasket contains FruitItem (Aggregation)
  - Cashier scans FruitItem / generates Receipt (Association)`,

  2038: `OOA Approaches ka Muwazna:
• Data-Driven: Pehle data attributes aur structures model karta hai (ER modeling jaisa).
• Responsibility-Driven: Objects ko zimmedariyan dene aur unke collaboration par focus karta hai.
• Behavior-Driven: System actions, events aur object ke nazar aane wale responses par focus karta hai.

Peter Coad ka Tareeqa Zyada Stable Kyun Hai:
• Yeh badalte process steps ke bajaye paidaar real-world domain objects, roles aur structures par markooz hota hai, jis se business workflows badalne par bhi bunyadi architecture stable rehta hai.`,

  2504: `University management system ki bunyadi classes:
• Student
• Course
• Professor
(Madadgar classes: Department, Enrollment, Transcript)`,

  2505: `Tangible objects woh physical, asli duniya ki cheezein ya devices hain jo problem statement mein aati hain aur state, behavior aur identity rakhti hain.

Misaalein:
• Shelf, Register, CashDrawer, Computer, Book, ReceiptPrinter.`,

  2520: `Batoor object "Ali" ki khusoosiyat:
1. State: Ali ko bayan karne wali attribute values (maslan naam, umar, roll number, address).
2. Behavior: Woh kaam jo Ali kar sakta hai (maslan study, walk, registerCourse).
3. Identity: Munfarid mojoodgi jo Ali ko baqi tamam objects se alag karti hai.`,

  2521: `Ek concrete object instance ke chaar lazmi pehlu:
1. Identity: Ek jaisa data hone ke bawajood doosray har object se alag pehchan.
2. State: Kisi khaas waqt par instance ke paas mojood specific attribute values.
3. Behavior: Operations/methods ka majmooa jo object chala sakta hai.
4. Class/Type Membership: Defined blueprint jisse allocated memory ke saath object banaya jata hai.`,

  2522: `Russell Abbot ki Textual Analysis mein Maani:
1. Proper Noun -> Specific Object / Instance (maslan "Ali" -> Student object).
2. Common (Improper) Noun -> Class / Type (maslan "Student", "Book").
3. Being Verb ("is a") -> Inheritance / Gen-Spec relationship (maslan "Student is a Person").
4. Having Verb ("has a") -> Aggregation / Composition (Whole-Part) relationship (maslan "Library has Books").`,

  // Lecture 15
  2049: `• Association: Azaad objects ke darmiyan ek aam "uses-a" ya communication link (maslan Teacher teaches Student).
• Aggregation: Ek khas "has-a" / Whole-Part relationship jahan whole ke andar parts hote hain (maslan Store has Cashiers).`,

  2050: `• Association: Azaad objects baghair kisi malkiyat ya lifetime dependency ke interact karte hain.
• Composition: Mazboot malkiyat ("owns-a") jahan parts azaad nahi reh sakte—whole khatam hone par parts khud-bakhud khatam ho jate hain (maslan Building ke andar Room).`,

  2051: `Connie ke POS case study mein Whole-Part structures:
1. Store Cashiers, Registers aur Items par mushtamil hai.
2. Register ke andar CashDrawer hota hai.
3. Sale SaleLineItems par mushtamil hoti hai.`,

  2052: `• Generalization: Subclasses se common properties ko neeche se upar ek parent class mein jama karna (maslan Cash, CreditCard, Check -> Payment).
• Specialization: Parent class se upar se neeche khas tafseelat add kar ke subclasses banana (maslan Payment -> Cash, CreditCard, Check).`,

  2053: `• Aggregation (Weak Whole-Part): Parts whole se juray hote hain magar apni azaad zindagi rakhte hain (maslan Store aur Cashier).
• Composition (Strong Whole-Part): Sakht malkiyat aur mushtarka zindagi; whole tabah hone par parts tabah ho jate hain (maslan Sale aur SaleLineItem).
• Inheritance (Is-A): Hierarchy dikhata hai jahan subclass superclass se attributes aur methods wirasat mein leti hai, jis se code reuse aur polymorphism milti hai (maslan CreditPayment is-a Payment).`,

  2054: `1. Electric Fan Assembly:
   • Fan — Motor, Blades, Guard, Stand: Composition (parts khas fan banane ke liye joray jate hain; fan tootne par assembly khatam).
   • CeilingFan / PedestalFan — ElectricFan: Inheritance (fan ki khas qisam "is-a").
2. University Management System:
   • University — Departments: Composition (departments university se alag azaad nahi reh sakte).
   • Department — Professors: Aggregation (professors ek department se alag reh ya transfer ho sakte hain).
   • Student — Course: Association (many-to-many link; dono azaad rehte hain).`,

  2055: `UML Notation aur Code Patterns:
1. Association: Solid line (—). Code: Class A method/setter se mile Class B ke reference/pointer ko store karti hai.
2. Aggregation: Khali diamond wali line (<>—). Code: Class Whole bahar banaye gaye Class Part objects ka reference/pointer rakhti hai.
3. Composition: Bharay hue diamond wali line (◆—). Code: Class Whole khud andar Class Part banati aur maalik hoti hai, aur Whole khatam hone par use destroy karti hai.
4. Inheritance: Khali triangle wali solid line (—▷). Code: Class Child Class Parent ko extend/inherit karti hai (maslan class Child : public Parent).`,

  2523: `1. Encapsulation: Class mein data aur methods ko ek saath band karna jabke andarooni details ko public interface ke peeche chhupana.
2. Inheritance: Aisa mechanism jahan subclass ek single parent class se attributes aur methods leti hai ("is-a").
3. Multiple Inheritance: Ek subclass ka ek se zyada parent classes se attributes aur behaviors wirasat mein lena.
4. Association: Azaad classes ke darmiyan ek aam communication ya collaboration relationship.`,

  // Lecture 16
  2068: `• Synchronous Message: Bhejne wala rukta aur receiver ke kaam mukammal karne aur control wapas karne ka intezar karta hai (solid arrowhead).
• Asynchronous Message: Bhejne wala message bhej kar jawab ka intezar kiye baghair foran aage barh jata hai (open/stick arrowhead).`,

  2069: `Collaboration Diagram objects ke darmiyan dynamic interactions ko unke structural links (organization-based view) par zor dete hue sequence numbers (1, 1.1, 2) se message order dikhata hai.`,

  2070: `Activation Box (lifeline par patli vertical rectangle) woh waqt dikhata hai jis ke dauran ek object actively koi operation chala raha hota hai ya nested synchronous call khatam hone ka intezar kar raha hota hai.`,

  2071: `• Sequence Diagram: Time-based view jo vertical lifelines par upar se neeche messages ki waqti tarteeb par zor deta hai.
• Collaboration Diagram: Organization-based view jo numbered messages istemal kar ke objects ke darmiyan structural connections/links par zor deta hai.`,

  2072: `Sequence Diagrams aur Logical Complexity ka Talluq:
• High Control Complexity: Agar sequence diagram dikhaye ke ek markazi controller taqreeban tamam messages bhej raha hai aur baqi objects sirf be-amal data holders hain, to design mein OO distribution kharab hai.
• Balanced Design: Achay OO systems zimmedariyan collaborating objects mein qudrati taur par taqseem karte hain.
• Refactoring Signal: Bohat gehray, uljhe ya branching sequence diagrams batate hain ke classes bohat pechida hain aur unhein saada ya taqseem karna chahiye.`,

  2073: `Interaction Diagrams ka Maqsad:
• Use case poora karne ke liye objects messages ke zariye kaise mil kar kaam karte hain, yeh dikha kar dynamic runtime behavior model karna.

Muwazna (Waqt banam Structural Organization):
• Sequence Diagram (Time-Based): Objects horizontally hote hain; vertical dashed lifelines neeche jati hain taake waqti tarteeb, activation periods aur object creation/destruction saaf dikhein.
• Collaboration Diagram (Organization-Based): Objects links se juray network mein hote hain; message sequence numbers (1, 1.1, 2) se track hoti hai, jo timeline ke bajaye structural coupling dikhati hai.`,

  2074: `Sequence Diagram – ATM Cash Withdrawal:
• Lifelines: Customer (Actor), ATM_UI, BankSystem, Account.
• Steps & Notations:
  1. Customer -> ATM_UI: insertCard() & enterPIN() [Synchronous, ATM_UI activate hota hai].
  2. ATM_UI -> BankSystem: verifyPIN(card, pin) [Synchronous].
  3. BankSystem -->> ATM_UI: valid [Return dashed arrow].
  4. Customer -> ATM_UI: selectWithdraw(amount).
  5. ATM_UI -> Account: debit(amount) [Synchronous, Account activate hota hai].
  6. ATM_UI -> Transaction: <<create>> TransactionRecord [Object creation].
  7. ATM_UI -> Customer: dispenseCash() & ejectCard().`,

  2524: `UML Interaction Diagrams ki do qismein:
1. Sequence Diagram (Time-based view)
2. Collaboration Diagram (Organization-based view)`,

  // Lecture 17
  2083: `• State: Object ki zindagi ki ek haalat ya soorat-e-haal jismein woh kisi shart ko poora karta, koi kaam karta ya kisi event ka intezar karta hai (maslan Idle, Running).
• Event: Kisi khaas lamhay mein bahar ya andar hone wala waqia jo state transition shuru karta hai (maslan buttonPressed, timeout).`,

  2084: `State Transition Diagram (STD) ek object ka poora lifecycle uski states, triggering events, guard conditions aur nateeje mein hone wale actions dikha kar model karta hai.

Domain Knowledge Document Karne mein Kirdar:
• Valid state sequences, business rules aur constraints ko saaf record karta hai taake developers ghalat state changes se bachein.`,

  2085: `• Event: Woh ishaara jo transition shuru karta hai (maslan submitOrder).
• Guard Condition: Brackets [condition] ke andar boolean check jiska transition hone ke liye true hona lazmi hai (maslan [paymentValid]).
• Action: Slash ke baad likha chhota operation jo transition ke dauran chalta hai (maslan /sendReceipt()).`,

  2086: `State Transition Diagram ke Ajza:
• Initial State (●) & Final State (◉): Lifecycle ka aaghaz aur ikhtitam dikhate hain.
• States (Rounded Rectangles): Woh haalatein jahan object events ka intezar karta hai.
• Transitions (Arrows): Ek state se doosri state mein jane ke rastay.
• Transition Label (Event [Guard] / Action): Triggering event, optional boolean guard condition aur action.

Reactive / Event-Driven Systems mein Kirdar:
• Baghair kisi ibham ke wazeh karta hai ke mukhtalif internal states mein system ko asynchronous events par kya jawab dena hai.`,

  2087: `State Transition Diagram – Order Processing System:
• Initial State (●) -> Created
• Created --[submitOrder [itemsInStock] / reserveStock()]--> PendingPayment
• PendingPayment --[paymentReceived / generateInvoice()]--> Confirmed
• PendingPayment --[timeout / releaseStock()]--> Cancelled
• Confirmed --[dispatchOrder / notifyCustomer()]--> Shipped
• Shipped --[deliveryConfirmed]--> Delivered -> Final State (◉)
• Cancelled -> Final State (◉)`,

  // Lecture 18
  2093: `Connie ke case study mein Whole-Part structures:
1. Store Cashiers, Registers aur Items par mushtamil hai.
2. Register ke andar CashDrawer hota hai.
3. Sale SaleLineItems par mushtamil hoti hai.`,

  2094: `Peter Coad ke "Who I Know" ke asool:
1. Actor Participants ko janta hai (maslan Cashier Sessions ko janta hai).
2. Participant Transactions ko janta hai (maslan Cashier Sales ko janta hai).
3. Transaction Transaction Line Items ko janta hai (maslan Sale SaleLineItems ko janti hai).
4. Transaction Place/Container ko janta hai (maslan Sale Register aur Store ko janti hai).
5. Container apne Contents ko janta hai (maslan Store Cashiers, Registers, Items ko janta hai).`,

  2095: `Purpose Statement:
"Connie ke Convenience Store ke liye retail point-of-sale checkout operations, rozana ki sales track karne, item inventory manage karne aur cashier sessions durust tareeqay se sambhalne ke liye." (21 words)`,

  2096: `Peter Coad ki Object Model Derivation (Connie's POS):
1. System Purpose: <= 25 alfaz mein poora scope bayan karna.
2. System Features: Bunyadi kaam likhna (log in, scan items, compute totals, accept payment).
3. Category ke Mutabiq Objects Chunna:
   • Container Classes: Store, Register, CashDrawer
   • Actors / Roles: Cashier, Customer
   • Transactions & Line Items: Session, Sale, SaleLineItem, Payment
   • Tangible / Catalog Items: Item`,

  2097: `"Who I Know" / "Whom I Know" classes ke darmiyan associations banata hai yeh pooch kar ke apni zimmedariyan poori karne ke liye ek object ko kin doosray objects ko yaad rakhna zaroori hai:
• Store Cashiers, Registers aur Items ko janta hai (Container -> Contents).
• Register CashDrawer aur mojooda Session ko janta hai (Place -> Transaction/Part).
• Session Cashier aur shift mein hui Sales ko janta hai (Actor/Transaction link).
• Sale SaleLineItems, Register, Cashier aur Payment ko janti hai (Transaction -> Details & Context).`,

  2506: `Place Object(s):
• 2. Store
• 5. Shelf

Wajah (Peter Coad's Categories):
• Store aur Shelf physical jaghein ya containers dikhate hain jahan saman rakha jata hai aur transactions hoti hain (Sites/Locations).
• Sale = Transaction / Event remembered.
• Computer = Device / Tangible thing.
• Cashier = Insaan ka ada kiya gaya role.`,

  2525: `"Transaction" ki Misaalein NAHI Hain:
• Folder (container / physical cheez)
• Cash Drawer (device / Register ka hardware hissa)

Durust Transaction Misaalein (Things/Events Remembered):
• Return, Session, Payment`,

  // Lecture 19
  2104: `Peter Coad ke tareeqay mein "Identify Structures" ka bunyadi maqsad pehchane gaye objects mein Inheritance (Gen-Spec) hierarchies aur Aggregation (Whole-Part) structures dhoond kar classes ko munazzam karna hai.`,

  2105: `• Gen-Spec (Inheritance / Is-A): Specialized subclasses ke reuse ke liye common attributes/methods ko ek parent class mein jama karta hai (maslan Cash, Check aur CreditCard Payment se inherit karte hain).
• Whole-Part (Aggregation / Has-A): Ek composite object ko uske hisson se jorta hai (maslan Store mein Cashiers, Registers aur Items hote hain).`,

  2106: `Connie ke case study mein Whole-Part structures:
1. Store Cashiers, Registers aur Items par mushtamil hai.
2. Register ke andar CashDrawer hota hai.
3. Sale SaleLineItems par mushtamil hoti hai.`,

  2107: `Activity 2 (Identify Structures) do marahil par mushtamil hai:
1. Identify Gen-Spec (Inheritance) Structures:
   • Classes mein common attributes/services dekhein aur unhein superclass mein nikal dein.
   • Misaal: Cash, Check aur CreditCard mein common amount attribute superclass Payment mein chala jata hai.
2. Identify Whole-Part (Aggregation) Structures:
   • Container-content, assembly-component aur collection-member relationships dekhein.
   • Misaal: Store Registers, Cashiers aur Items ko aggregate karta hai; Sale SaleLineItems ko aggregate karti hai.`,

  2108: `Payment System aur Factory Scenarios mein Relationships:
• Generalization-Specialization (Inheritance): Payment -> Cash, Check, CreditCard. Inheritance Payment mein ek baar define kar ke duplicate fields (jaise amount) khatam karti hai aur subclasses ko pay() override karne deti hai.
• Aggregation / Composition (Whole-Part): Sugar Factory ProcessingUnits, StorageTanks aur Conveyors ko aggregate/compose karti hai; Sale mein SaleLineItems hoti hain.
• Association: Cashier Register se interact karta hai; Customer Payment karta hai.`,

  // Lecture 20
  2117: `Interaction Diagrams ke chaar bunyadi maqasid:
1. System ka dynamic behavior (scenarios/use cases) record karna.
2. Objects ke darmiyan message-passing collaborations model karna.
3. Objects ka lifespan aur activation timing dikhana.
4. Bohat pechida control logic ya kharab taqseem shuda zimmedariyan pakarna.`,

  2118: `Sequence Diagrams mein objects ko naam dene ka syntax:
  [instanceName] : [className] (underlined)

Misaalein:
• Named object: ali : Student
• Anonymous object (sirf class): : Student
• Sirf instance: ali`,

  2119: `• Lifeline: Object box se neeche jati hui vertical dashed line jo waqt ke saath object ki mojoodgi dikhati hai.
• Activation Box: Lifeline par bani patli vertical rectangle jo woh durust waqt dikhati hai jab object actively koi operation chala raha hota hai.`,

  2120: `Sequence Diagrams in bunyadi notations ke zariye waqt ke saath dynamic object collaborations dikhate hain:
• Objects: Upar rectangles jin par [instanceName][:className] (underlined) likha hota hai.
• Lifelines: Vertical dashed lines jo waqt ke saath object ki mojoodgi batati hain.
• Activation Boxes: Lifelines par patli vertical rectangles jo active execution periods dikhati hain.
• Messages: Lifelines ke darmiyan horizontal arrows jin par method names, parameters aur optional guard conditions [condition] likhe hote hain (solid arrow = synchronous, stick arrow = asynchronous, dashed arrow = return).`,

  2121: `Muwazna:
• Time-Based View (Sequence Diagram): Vertical lifelines par interactions ko waqt ki tarteeb mein upar se neeche rakhta hai.
  - Faida: Message order, timing aur activation durations parhna bohat aasan hota hai.
  - Kami: Baray scenarios mein chora ho jata hai aur structural object links trace karna mushkil hota hai.
• Organization-Based View (Collaboration Diagram): Objects ko ek graph mein structural links aur numbered messages (1, 1.1) ke saath rakhta hai.
  - Faida: Object associations aur coupling ko saaf numayan karta hai.
  - Kami: Ek nazar mein durust waqti execution sequence samajhna mushkil hota hai.`
};

const getStmt = db.prepare('SELECT id, correct FROM questions WHERE id = ?');
const updateStmt = db.prepare('UPDATE questions SET correct = ? WHERE id = ?');

let updated = 0;

const run = db.transaction(() => {
  for (const [idStr, romanText] of Object.entries(romanById)) {
    const id = Number(idStr);
    const row = getStmt.get(id);
    if (!row) {
      throw new Error(`Question id=${id} not found`);
    }

    // Separate existing mermaid diagram if present
    const mermaidIdx = row.correct.indexOf('```mermaid');
    let bodyWithoutMermaid = mermaidIdx !== -1 ? row.correct.slice(0, mermaidIdx).trim() : row.correct.trim();
    const mermaidPart = mermaidIdx !== -1 ? row.correct.slice(mermaidIdx).trim() : '';

    // Strip any previous Roman Urdu section so we stay clean & idempotent
    bodyWithoutMermaid = bodyWithoutMermaid
      .replace(/\n*Roman Urdu(?:\s*\(Samajhne ke liye\))?:\s*[\s\S]*$/i, '')
      .trim();

    const romanSection = `Roman Urdu:\n${romanText.trim()}`;
    const finalCorrect = mermaidPart
      ? `${bodyWithoutMermaid}\n\n${romanSection}\n\n${mermaidPart}`
      : `${bodyWithoutMermaid}\n\n${romanSection}`;

    updateStmt.run(finalCorrect, id);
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

console.log(`Formatted Roman Urdu: updated=${updated}, cs504_subj_total=${totalSubj.cnt}`);
if (updated !== totalSubj.cnt) {
  process.exitCode = 1;
}
