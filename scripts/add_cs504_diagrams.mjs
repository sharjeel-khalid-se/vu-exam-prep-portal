import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? path.join(process.cwd(), 'data', 'exam.db')
  : path.join(process.cwd(), 'exam-portal', 'data', 'exam.db');

const db = new Database(dbPath);

const diagramsById = {
  194: `\`\`\`mermaid
flowchart LR
  A["1. Problem Definition"] --> B["2. Technical Development"]
  B --> C["3. Solution Integration"]
  C --> D["4. Status Quo / Maintenance"]
  D --> A
\`\`\``,

  615: `\`\`\`mermaid
flowchart LR
  E1["External Entity A"] -->|"Input Data"| S(("0. Software System"))
  S -->|"Output Reports"| E2["External Entity B"]
\`\`\``,

  631: `\`\`\`mermaid
flowchart LR
  M["Member"] --> UC1(["Search Book"])
  M --> UC2(["Reserve Book"])
  L["Librarian"] --> UC3(["Issue Book"])
  L --> UC4(["Return Book"])
  UC3 -.->|"«include»"| UC5(["Verify Membership"])
  UC6(["Calculate Fine"]) -.->|"«extend»"| UC4
\`\`\``,

  632: `\`\`\`mermaid
classDiagram
  User <|-- Student
  User <|-- Faculty
  Customer <|-- IndividualCustomer
  Customer <|-- CorporateCustomer
\`\`\``,

  644: `\`\`\`mermaid
flowchart LR
  M(("Miracle Process")) -->|"Output without Input"| O["Sink"]
  I["Source"] -->|"Input without Output"| B(("Black Hole Process"))
\`\`\``,

  645: `\`\`\`mermaid
flowchart LR
  E1["External Entity 1"] -. "Illegal" .-> E2["External Entity 2"]
  E1 -. "Illegal" .-> D1[("Data Store 1")]
  D1 -. "Illegal" .-> D2[("Data Store 2")]
\`\`\``,

  658: `\`\`\`mermaid
flowchart LR
  subgraph L0["Level-0 Context"]
    PS["Patient Sensors"] -->|"Vitals"| P0(("0. Patient Monitoring")) -->|"Alerts"| N["Nurse"]
  end
  subgraph L1["Level-1 Decomposition"]
    P1(("1. Read Vitals")) --> P2(("2. Check Thresholds")) --> P3(("3. Trigger Alarms"))
    DS[("Patient Thresholds")] --> P2
  end
\`\`\``,

  2500: `\`\`\`mermaid
flowchart LR
  subgraph Low["Low Coupling (Good)"]
    A1["Mod A"] --> B1["Mod B"]
    B1 --> C1["Mod C"]
  end
  subgraph High["High Coupling (Bad)"]
    A2["Mod A"] <--> B2["Mod B"]
    A2 <--> C2["Mod C"]
    B2 <--> C2
    A2 <--> D2["Mod D"]
    C2 <--> D2
  end
\`\`\``,

  924: `\`\`\`mermaid
flowchart TD
  UC["+1 Use Case View"] --> L["Logical View"]
  UC --> P["Process View"]
  UC --> D["Development View"]
  UC --> PH["Physical View"]
\`\`\``,

  938: `\`\`\`mermaid
flowchart LR
  In["Input Stream"] -->|"Pipe"| F1["Filter 1"] -->|"Pipe"| F2["Filter 2"] -->|"Pipe"| Out["Output Stream"]
\`\`\``,

  939: `\`\`\`mermaid
flowchart TD
  S1["Subsystem A"] <--> DB[("Central Shared Repository")]
  S2["Subsystem B"] <--> DB
  S3["Subsystem C"] <--> DB
\`\`\``,

  940: `\`\`\`mermaid
flowchart LR
  subgraph T2["2-Tier"]
    C1["Client (UI + Logic)"] <--> DB1[("Database")]
  end
  subgraph T3["3-Tier / N-Tier"]
    C2["Presentation Tier"] <--> APP["Application / Logic Tier"] <--> DB2[("Data Tier")]
  end
\`\`\``,

  2055: `\`\`\`mermaid
classDiagram
  Teacher --> Student : Association
  Store o-- Cashier : Aggregation
  Building *-- Room : Composition
  Parent <|-- Child : Inheritance
\`\`\``,

  2073: `\`\`\`mermaid
sequenceDiagram
  participant C as Client
  participant S as Service
  C->>S: requestData()
  S-->>C: response
\`\`\``,

  2074: `\`\`\`mermaid
sequenceDiagram
  actor Customer
  participant ATM as ATM_UI
  participant Bank as BankSystem
  participant Acc as Account
  Customer->>ATM: insertCard() & enterPIN()
  ATM->>Bank: verifyPIN(card, pin)
  Bank-->>ATM: valid
  Customer->>ATM: selectWithdraw(amount)
  ATM->>Acc: debit(amount)
  ATM-->>Customer: dispenseCash() & ejectCard()
\`\`\``,

  2086: `\`\`\`mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Active : triggerEvent [guard] / action()
  Active --> [*]
\`\`\``,

  2087: `\`\`\`mermaid
stateDiagram-v2
  [*] --> Created
  Created --> PendingPayment : submitOrder [itemsInStock] / reserveStock()
  PendingPayment --> Confirmed : paymentReceived / generateInvoice()
  PendingPayment --> Cancelled : timeout / releaseStock()
  Confirmed --> Shipped : dispatchOrder / notifyCustomer()
  Shipped --> Delivered : deliveryConfirmed
  Delivered --> [*]
  Cancelled --> [*]
\`\`\``,

  2107: `\`\`\`mermaid
classDiagram
  Payment <|-- Cash
  Payment <|-- Check
  Payment <|-- CreditCard
  Store o-- Register
  Store o-- Cashier
  Sale *-- SaleLineItem
\`\`\``,

  2120: `\`\`\`mermaid
sequenceDiagram
  participant O1 as ali : Student
  participant O2 as : CourseSystem
  activate O1
  O1->>+O2: enroll(courseId) [isEligible]
  O2-->>-O1: confirmation
  deactivate O1
\`\`\``
};

const getStmt = db.prepare('SELECT id, correct FROM questions WHERE id = ?');
const updateStmt = db.prepare('UPDATE questions SET correct = ? WHERE id = ?');

let updated = 0;
let skipped = 0;

const run = db.transaction(() => {
  for (const [idStr, diagram] of Object.entries(diagramsById)) {
    const id = Number(idStr);
    const row = getStmt.get(id);
    if (!row) {
      throw new Error(`Question id=${id} not found`);
    }
    if (row.correct.includes('```mermaid')) {
      skipped++;
      continue;
    }
    const nextCorrect = `${row.correct.trim()}\n\n${diagram}`;
    updateStmt.run(nextCorrect, id);
    updated++;
  }
});

run();
db.pragma('wal_checkpoint(TRUNCATE)');
db.close();

console.log(`Added Mermaid diagrams: updated=${updated}, skipped=${skipped}`);
