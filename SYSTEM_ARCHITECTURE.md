# System architecture

## Current, verified at source level

The retail workspace ([root manifest](package.json)) and [marketing site](website/package.json) are separate React/Vite frontends. The retail app uses [browser-local state](src/context/RetailContext.jsx), a [business rules adapter](src/services/dataAdapter.js) and synthetic demo records. The [assistant router](src/ai/SaathiAgentRouter.js) is scripted. Client roles, simulated approvals, and example SQL are not operational security or a system of record. The independently hosted marketing build is not evidence of a backend or an exact match to the editable source.

```mermaid
flowchart LR
  U["Owner or staff"] --> UI["Retail demo: React and Vite"]
  UI --> RULES["In-browser business rules"]
  RULES --> LOCAL["Synthetic records and browser storage"]
  UI --> SCRIPT["Scripted assistant"]
  SITE["Marketing site and review build"] --> DEMO["Separate public product demos"]
```

## Target, not implemented

Start with an authenticated **business core** that owns sales, stock movements, staff scope and reconciliation. The PWA would read and write via typed contracts. The admin app, ERP integration, commerce adapters, document processing and assistant workflow have separate planned boundaries. Decide which service owns each record before introducing connectors; no client or assistant should write directly to another service’s data.

The first vertical slice is quote → accepted sale → stock movement → sales summary with a shared source of record. Align this with [data design](DATABASE_DESIGN.md), [contracts](API_CONTRACTS.md) and the [repository migration map](REPOSITORY_LAYOUT.md). Does not disclose operational configuration or assert any deployed server.

```mermaid
flowchart LR
  USER["Owner or staff"] --> APPS["Planned: web app and admin"]
  APPS --> CORE["Planned: business core"]
  CORE --> STORE["Planned: sales and stock ledger"]
  CORE -.-> OPS["Later: ERP and finance"]
  CORE -.-> CONNECT["Later: storefront and service integrations"]
  APPS -.-> TOOLS["Later: brand and document workflows"]
```

## First vertical slice: quote to sales summary

```mermaid
sequenceDiagram
  participant P as POS
  participant B as Planned business core
  participant L as Planned ledger
  P->>B: Request quote for item and quantity
  B-->>P: Return priced lines and tax
  P->>B: Confirm that quote
  B->>L: Commit sale and stock movement together
  L-->>B: Return the recorded sale and stock change
  B-->>P: Show receipt and refresh sales summary
```

| Decision | Why it matters | Release check |
| --- | --- | --- |
| A quote and its receipt must use the same math | The current demo has a verified tax mismatch; duplicate formulas drift | Compare mixed-rate lines, discounts, rounding and saved receipt totals |
| A sale and its stock movement commit together | The current selected-location view can diverge from aggregate stock | Verify the same location totals and receipt across two authorized sessions |
| Summary reads the sales record, not a demo counter | Printed bill, stock and reporting should tell the same story | Reconcile sample sales, returns and corrections |
| No live connector in the proof path | Core records should work before any third-party integration | Prove the workflow without supplier, payment or logistics credentials |

This sequence is a proposed contract, not an implemented network route. The app still uses browser storage. [Status and evidence](FEATURE_STATUS.md) · [Release gates](ROADMAP.md)

## Proposed connection map: where data flows

```mermaid
flowchart LR
  W["Planned PWA and Admin"] --> A["Typed HTTP API"]
  A --> B["Business Core"]
  B --> PG[("PostgreSQL: sales and stock")]
  PG --> R["Sales summary and scoped exports"]
  CSV["Approved curated import"] --> V["Validate, preview, approve"]
  V --> B
  FILES["Private source-file storage"] -.-> V
  B -.-> G["Later: ERP and connector adapters"]
```

The client does not connect to the database. The API derives business and location access from authenticated membership. The core persists a quote, accepted sale and stock movement. Reports read reconciled records. Imported rows take the same authorized write path. Adapters sit outside the core and use versioned contracts, not shared tables.

[Stack and SQL/NoSQL decisions](TECH_STACK.md) · [Curated-data pipeline](DATA_PIPELINE.md) · [Developer handoff](DEVELOPER_HANDOFF.md)
