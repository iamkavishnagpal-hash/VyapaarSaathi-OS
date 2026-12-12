# VyapaarSaathi Business OS

<img src="VyapaarSaathi-cover.svg" alt="VyapaarSaathi product vision: build a brand and website, sell and manage stock, and run business operations" width="100%" />

**[Visit the website](https://vyapaarsaathi-os-pwa.vercel.app/)** · [Try the retail demo](https://vyapaarsaathi-os-pwa.vercel.app/#product) · [Investor overview](INVESTOR.md) · [Developer handoff](PRODUCT-WALKTHROUGH.md)

VyapaarSaathi is designed to help a business **build its brand and storefront, sell online or at the counter, and run the work behind each sale** without reconciling separate records by hand.

## Explore the repository

| Start here | Where to go |
| --- | --- |
| See the product | [Live website and demo](https://vyapaarsaathi-os-pwa.vercel.app/#product) · [3D walkthrough](#from-first-setup-to-first-sale) |
| Understand the system | [How it works](#how-it-works) · [Architecture pipeline](#business-architecture-pipeline) · [Module responsibilities](#architecture-and-module-responsibilities) · [Data design](#data-design) |
| Review the scope | [Why I built this](#why-i-built-this) · [Product vision and requirements](#product-vision-prd-and-trd) · [PRD](PRD.md) · [TRD](TRD.md) |
| Inspect the implementation | [Repository structure](#repository-structure) · [Local setup](#local-development-and-setup) · [Tests](tests/) · [Technical evidence](#technical-evidence) |
| Evaluate the product | [Financial and strategic evaluation](#financial-and-strategic-evaluation) · [Controls](#control-and-safety) · [Data principles](#data-and-safety-principles) |

## Why I built this

I wanted to make running a business less fragmented. A shop owner can build a website in one tool, bill a sale in another, and still have to count stock by hand to close the day. The first job worth solving is simple: when one hoodie sells, the bill, stock count and sales summary should agree.

VyapaarSaathi starts with that everyday job. The wider vision connects a business's brand and storefront to the records it needs to operate. Retail is the first proof point; other industries need workflows of their own, not the same screen with different labels.

## How it works

| Step | What the owner sees |
| --- | --- |
| Set up | Open the workspace and choose a business. The website and brand previews show how a storefront could look. |
| Sell | Scan a sample item in the retail demo. The bill shows the sale and the stock preview updates. |
| Review | See what sold, available stock and the sales summary. The proposed backend would reconcile these from committed records. |

The website/branding experience illustrates the direction; the retail flow uses sample data. This does not publish a real store, process a payment or provide shipping.

### Business Architecture Pipeline

<img src="business-architecture-motion.gif" alt="Animated architecture model: a record capsule moves through request, authenticated API, Business Core, PostgreSQL and the receipt, stock and reporting outputs" width="100%" />

In this **proposed production design**, a sample record moves through the pipe: request → authenticated API → Business Core → PostgreSQL → receipt, stock and reports. The moving cylinder represents a record, not a payment or a shipment. PostgreSQL is not connected to the browser demo.

[Open or replay the animation](business-architecture-motion.gif) · [Read the static pipeline diagram](business-architecture-pipeline.svg)

### From first setup to first sale

<img src="business-pipeline-3d.gif" alt="Product vision: an owner opens VyapaarSaathi, builds a website, sets up a brand, makes a sample POS sale, and sees updated stock and sales totals" width="100%" />

The owner opens VyapaarSaathi, builds a sample website, gives it a brand, and scans a hoodie at the counter. Stock goes from six to five, and the sales summary reflects the sale. The film illustrates the journey: website and branding are previews or planned, while the POS and stock interaction uses sample demo data. [Read the steps without animation](PRODUCT-WALKTHROUGH.md#from-first-setup-to-first-sale).

### What you can try

| Area | Status |
| --- | --- |
| Billing, stock, orders and purchasing | Interactive retail demo with sample data. Scan an item and see the bill and stock change across the desktop and phone previews. |
| Food and manufacturing | [Interactive industry examples](https://vyapaarsaathi-os-pwa.vercel.app/connected/prototypes/), not live operations software. |
| Brand and website | Website Builder preview in the [reviewed website package](VyapaarSaathi-reviewed-website.zip). Customize sample fashion and engineering sites; it does not publish them. Brand tools and marketing are part of the wider vision. |
| ERP and business operations | Broader finance, payroll, projects, tenders and live integrations are planned. |

## Architecture and module responsibilities

| Module | Owns | Evidence or status |
| --- | --- | --- |
| Retail PWA | Store setup and day-to-day sales, stock and reports | [Browser demo source](src/); production authentication and persistence are planned. |
| Website and Brand Studio | Storefront preview, brand settings and publishing flow | Website Builder review prototype; live publishing is planned. |
| Admin | Staff access, business settings and import review | Target module; not a separate shipped admin app. |
| Business Core | Quote, sale, receipt, stock movement and reporting rules | [Browser-side rules today](src/services/dataAdapter.js); authoritative server and SQL ledger are planned. |
| Data ingestion | Source validation, field mapping, preview, approval and lineage | [Designed workflow](#curated-data-pipeline), not a live ingestion service. |
| Assistant, document and integration services | Drafts, extracted fields and external adapters | Scripted assistant in the demo. Production services are planned; they do not own the ledger. |

A future ERP or provider adapter exchanges versioned records with the core. It does not bypass business rules or write into shared ledger tables.

### Architecture plan

[Read the detailed architecture plan](SYSTEM_ARCHITECTURE.md)

**Today:** The React retail demo uses synthetic records and browser-local storage. The marketing site and review build are separate. The browser rules and scripted assistant do not connect to a production ledger.

```mermaid
flowchart LR
  OWNER["Owner or staff"] --> UI["Retail demo"]
  UI --> RULE["Browser business rules"]
  RULE --> DEMO["Synthetic data and localStorage"]
  UI --> SCRIPT["Scripted assistant"]
  WEB["Marketing site"] --> EXAMPLE["Separate sample workflows"]
```

**Target:** The web PWA and admin use an authenticated API. One Business Core owns the sale, receipt and stock movement; PostgreSQL stores the authoritative records. Reporting reads those records. ERP and external connections come later and do not write directly into the database.

```mermaid
flowchart LR
  STAFF["Owner and staff"] --> PWA["Web PWA and admin"]
  PWA --> API["Authenticated API"]
  API --> CORE["Business Core: quote, sales, stock"]
  CORE --> DB[("PostgreSQL ledger")]
  DB --> READ["Sales summary and exports"]
  IMPORT["Approved catalog import"] --> CORE
  CORE -.-> ADAPTER["Later: ERP and storefront adapters"]
```

### How a counter sale reaches the ledger

```mermaid
sequenceDiagram
  participant POS as Planned POS
  participant CORE as Planned Business Core
  participant DB as Planned PostgreSQL ledger
  POS->>CORE: Request quote for SKU and quantity
  CORE-->>POS: Return line prices, tax and total
  POS->>CORE: Confirm the accepted quote
  CORE->>DB: Save sale, receipt totals and stock movement together
  DB-->>CORE: Return committed sale
  CORE-->>POS: Show receipt and refreshed totals
```

**Acceptance:** The displayed quote and saved receipt agree for mixed tax rates. Retrying must not create a second sale. Stock decreases for the correct location. The sales summary reconciles to accepted sales and returns.

### Data design

[Read the detailed data design](DATABASE_DESIGN.md)

This is the **proposed logical model**, not a deployed database. The business owns locations and catalog records. A location owns sales; each sale snapshots prices, discounts and tax on its lines. Inventory changes are tracked by SKU and location. Returns and adjustments create traceable movements instead of rewriting prior sales.

```mermaid
erDiagram
  BUSINESS ||--o{ LOCATION : operates
  BUSINESS ||--o{ SKU : catalogs
  LOCATION ||--o{ SALE : records
  SALE ||--|{ SALE_LINE : contains
  SKU ||--o{ SALE_LINE : identifies
  LOCATION ||--o{ STOCK_MOVEMENT : records
  SKU ||--o{ STOCK_MOVEMENT : changes
  SALE o|--o{ STOCK_MOVEMENT : may_create
```

| Record | What it stores | Rule |
| --- | --- | --- |
| Business and location | Membership, store scope and operating settings | The server derives access from authenticated membership. |
| SKU | Product variant, unit and catalog identity | Invalid units and unresolved variants fail validation. |
| Sale and sale line | Currency, exact amounts, tax, discount and sale status | Catalog edits must not change saved receipts. |
| Stock movement | SKU, location, quantity delta, source and reason | Sales, returns and corrections are auditable. |
| Import batch | Source version, mapping, validation outcome and approval | The same accepted file cannot silently apply twice. |

### Curated data pipeline

[Read the full import contract](DATA_PIPELINE.md)

```mermaid
flowchart LR
  SRC["Approved CSV or curated source"] --> VALIDATE["Validate and map fields"]
  VALIDATE --> REJECT["Reject rows with reasons"]
  VALIDATE --> PREVIEW["Preview row changes"]
  PREVIEW --> APPROVE["Approve the exact version"]
  APPROVE --> CORE["Business Core import"]
  CORE --> DB[("PostgreSQL catalog and lineage")]
  DB --> CHECK["Reconcile rows and opening stock"]
```

For example, a clothing store imports SKUs and opening quantities. Invalid rows are shown before apply. The owner approves the exact file and mapping; the system verifies accepted rows and stock totals afterward. Raw files stay restricted. Only synthetic examples belong in this public repository.

### Evidence grounding and matching

| Claim or business record | What it must be traceable to | What happens if it does not match |
| --- | --- | --- |
| Raised or recorded sale | The accepted quote, receipt ID, priced line items and sale timestamp | Flag reconciliation; do not call unequal totals a successful checkout. |
| Available quantity | The same business, location, SKU and recorded movement | Compare by stable identifiers; do not merge on product name alone or hide differences. |
| Curated catalog row | Approved source, mapping revision, row ID and import batch | Preview ambiguous rows for review; reject invalid ones with a reason. |
| Assistant draft | The specific source records or reviewed documents used | Label uncertainty and ask for review; the assistant does not invent values or approve writes. |
| Product status or milestone | A test, source path, demo or completed PR | Use [the four feature statuses](FEATURE_STATUS.md); keep unverified claims and future plans clearly labeled. |

**Today:** deterministic demo records and unit checks support limited claims. Durable record matching, import lineage and production assistant citations are target requirements.

## Financial and strategic evaluation

The pilot tests whether a retailer can reconcile sales and stock with less effort, not whether a broad suite sounds compelling. First, measure the shop's existing workflow; then compare the same tasks on the pilot.

| Decision | Measure | Evidence before committing further |
| --- | --- | --- |
| Is the problem worth solving? | Time to close, number of corrections and stock discrepancies | Before/after results with dates, sample size and exceptions. |
| Can a store switch without disruption? | Time to import a catalog, completion of the first sale and support needed | Controlled parallel run and a tested rollback. |
| Can the pilot be supported sustainably? | Hosting and tooling, setup effort, support time and integration effort per store | Observed costs before pricing or margin assumptions. |
| What should be built next? | Repeat use and unmet jobs across pilot stores | Expand brand, industry packs or integrations only where the evidence supports it. |

[Investor overview](INVESTOR.md) · [Pilot plan](PILOT_PLAN.md) · [Proposed use of funds](INVESTOR_USE_OF_FUNDS.md). These are evaluation criteria, not actual revenue, customer traction, margin or savings claims.

## Implementation status

### Technical evidence

**Source and demo are not production readiness.** The retail prototype uses browser-local data and a scripted assistant. The clean-source baseline records **17/17 retail tests** and **3/4 marketing tests**; both builds passed. The website test failure is a missing screenshot fixture. The checkout quote/receipt mismatch and other pilot blockers remain open.

| Start here | Documents |
| --- | --- |
| What we are building | [Product vision](PRODUCT_VISION.md) · [MVP scope](MVP_SCOPE.md) · [Feature status and audit gaps](FEATURE_STATUS.md) |
| How it would work | [Current vs. target architecture](SYSTEM_ARCHITECTURE.md) · [Data design](DATABASE_DESIGN.md) · [API contracts](API_CONTRACTS.md) |
| Engineering and safety | [Repository map](REPOSITORY_LAYOUT.md) · [Contributing](CONTRIBUTING.md) · [Test results and strategy](TEST_STRATEGY.md) · [Security](SECURITY_MODEL.md) · [Threat model](THREAT_MODEL.md) · [Licenses](OPEN_SOURCE_LICENSES.md) |
| Investor and pilot | [Pilot plan](PILOT_PLAN.md) · [Proposed use of funds](INVESTOR_USE_OF_FUNDS.md) |

### Delivery record

| Milestone | Evidence |
| --- | --- |
| Product identity and owner journey | [Green-and-ivory cover](https://github.com/iamkavishnagpal-hash/VyapaarSaathi-OS/pull/6) and [3D walkthrough](https://github.com/iamkavishnagpal-hash/VyapaarSaathi-OS/pull/8) |
| Technical evidence baseline | [MVP tests, audit gaps, security and pilot docs](https://github.com/iamkavishnagpal-hash/VyapaarSaathi-OS/pull/9) |
| Developer build brief | [Architecture, stack decisions and curated import blueprint](https://github.com/iamkavishnagpal-hash/VyapaarSaathi-OS/pull/11) |
| Next engineering milestone | Fix checkout and location stock with regression tests before using real data. Planned, not a closed milestone. |

### Run the review build locally

Extract [the reviewed website package](VyapaarSaathi-reviewed-website.zip) into a folder called `reviewed`, then run:

```bash
python -m http.server 4174 --directory reviewed
```

Open `http://localhost:4174/`. This static package includes the Website Builder review preview. The [React marketing source](website/src/) is a separate earlier version and does not reproduce this exact build.

## Engineering design and technical decisions

### Tech stack and decisions

[Read the stack decision record](TECH_STACK.md)

| Layer | Current evidence | Target |
| --- | --- | --- |
| Web | Separate React/Vite retail and marketing frontends | React/TypeScript PWA, scoped admin and accessible shared UI where needed |
| Business logic | Browser adapter and scripted responses | One typed Business Core API first; split only after a demonstrated need |
| Operational data | Browser-local demo records | **PostgreSQL** for sales, stock and staff scope; **JSONB** for optional metadata |
| Files | Public review assets and local samples | Private object storage for approved imports and documents; provenance in SQL |
| ERP and integrations | Planned | Versioned adapters after the retail pilot, no shared-table writes |
| NoSQL | Not in the MVP | Revisit only for a measured workload PostgreSQL cannot meet cleanly |

### Product vision, PRD and TRD

**Product vision:** Help an owner build a recognizable brand and website, sell at the counter, and run daily operations from consistent business records. Start with retail; food, manufacturing and engineering each have separate workflows, not reskinned copies of the same demo.

| Requirements | First delivery | Acceptance check |
| --- | --- | --- |
| PRD: owner and staff set up the store | Store setup, permissions, catalog and opening stock | Approve validated imported rows; stock and access match the selected store. |
| PRD: staff record a sale and owner closes the day | POS, receipts, stock and sales summary | A sale is counted once and reconciles to the daily export. |
| TRD: make those records dependable | Typed API, shared pricing, transactional SQL writes | Quote and saved receipt agree; retry does not double-post; access stays scoped. |
| TRD: prove readiness | Unit, integration, end-to-end, access and recovery checks | Run against synthetic fixtures, publish results and leave known gaps visible. |

[Read the full PRD](PRD.md) · [Read the full TRD](TRD.md) · [Product vision](PRODUCT_VISION.md)

### Build order and done criteria

[Read the developer handoff](DEVELOPER_HANDOFF.md)

| Order | Deliverable | Proof before moving on |
| --- | --- | --- |
| 1 | Business setup, catalog and opening stock | Valid import preview; role-scoped access; import reconciles |
| 2 | POS quote, sale and receipt | Quote matches saved receipt; no duplicates; stock updates at the correct location |
| 3 | Close-of-day report | A second authorized device sees the same sale; report reconciles to records |
| 4 | Website and Brand Studio | Desktop and mobile preview; explicit publish and recovery controls |
| 5 | Industry and ERP workflows | Retail, food, manufacturing and back-office additions each have independent evidence and status |

**Pilot scope is steps 1–3.** Browser demonstrations and planned services are not labeled as implemented. See [verified behavior and known gaps](FEATURE_STATUS.md) for what the current source actually supports.

## Repository structure

### Repository map

[Read path ownership and migration gates](REPOSITORY_BLUEPRINT.md)

```text
Current source                      Target paths as real components ship
src/                                apps/web-pwa/
website/                            Separate marketing app
tests/                              tests/{unit,integration,e2e,load}/
docs/                               docs/{product-requirements,architecture,security,
                                          api-contracts,investor}/

Planned components, not yet implemented
apps/admin/                         Staff, settings and import review
services/business-core/             Quote, ledger, stock and reporting
services/ai-orchestrator/           Read and draft boundaries
services/document-intelligence/     Document extraction and provenance
services/integration-gateway/       External adapters
frappe-apps/business_os/            Optional ERP integration
packages/{ui,shared-types,api-client}/
infrastructure/{docker,ci-cd,monitoring}/
```

### Project references

[Analytics examples](examples/sql-analytics/) · [Investor overview](INVESTOR.md) · [Product walkthrough](PRODUCT-WALKTHROUGH.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)


## Local development and setup

The current repository runs a frontend demo with sample records. No backend or background worker is required to run it. [Developer guide](DEVELOPER_GUIDE.md) explains the two separate frontends.

### Backend setup

**Planned.** No backend package, database migrations or start command are shipped in the current checkout. The target is a Business Core API backed by PostgreSQL. The first backend contribution should document local environment setup, prepare an isolated database, apply migrations and verify seeded test data. [Architecture](SYSTEM_ARCHITECTURE.md) · [API contracts](API_CONTRACTS.md).

### Frontend setup

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite and go to `/dashboard`. Start with the synthetic demo data. The [developer guide](DEVELOPER_GUIDE.md) covers the separate website, route map and test commands.

For the editable marketing website, run the following from the repository root:

```bash
cd website
npm install
npm run dev
```

The editable website and the static review ZIP are separate builds.


### Background worker setup

**Planned.** No worker process needs to be started for local review. Introduce one once imports or connector jobs need durable retries. The first worker contribution should document queue configuration and run commands alongside jobs, synthetic fixtures and duplicate-delivery tests. The browser demo does not run jobs or send external messages.

## Data and safety principles

Use synthetic records in public, collect the minimum data needed in a pilot, keep customer and supplier material restricted, and redact records from logs and examples. Record provenance when bringing curated data into the product. Treat imported files as untrusted input; report validation errors instead of silently filling gaps.

Exclude credentials, real payment data, private architecture details and unpublished founder material from Git. [Security model](SECURITY_MODEL.md) · [Threat model](THREAT_MODEL.md) · [Private reporting guidance](SECURITY.md).

### Control and safety

- **Separate preview from execution.** Imports, publishing and other consequential actions require an explicit confirmation of the exact version being applied.
- **Respect store access.** Planned authorization is server-side. Demo role selectors and browser storage do not enforce production permissions.
- **Recover safely.** Deduplicate retries, reconcile recorded effects, expose errors clearly and test restore or rollback. Preserve audit history when correcting records.
- **Keep assistance bounded.** Suggested actions are drafts. They do not publish, transmit supplier requests or process real payments in the demo.

## Author

**Kavish Nagpal**  
Founder · Business Solutions Architect  
Defined the product opportunity, mapped the workflows and designed how storefront, billing, inventory and reporting fit together.
