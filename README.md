# VyapaarSaathi Business OS

<p align="center">
  <img src="assets/hero/hero-banner.svg" alt="VyapaarSaathi Business OS" width="100%" />
</p>

<div align="center">

[![Status](https://img.shields.io/badge/Status-UI%20Prototype%20%26%20Architecture%20Spec-38bdf8.svg?style=for-the-badge)](docs/status-matrix.md)
[![Frontend](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite%206-34d399.svg?style=for-the-badge)](package.json)
[![Risk Gate](https://img.shields.io/badge/Policy%20Model-R0%20to%20R4%20Gated-ec4899.svg?style=for-the-badge)](docs/architecture/approval-and-policy-engine.md)
[![SQL](https://img.shields.io/badge/Analytics-Reference%20SQL%20Models-f59e0b.svg?style=for-the-badge)](examples/sql-analytics/operational_queries.sql)

</div>

> *Working codename: VyapaarSaathi Business OS (trademark/domain clearance pending).*

VyapaarSaathi Business OS is a multi-tenant operations and execution platform designed for Indian commerce, distribution, and engineering/EPC contractors. The goal is straightforward: keep documents, tenders, BOQs, site logs, inventory, and accounting in one system, let specialist agents prepare the heavy lifting, and gate every consequential or financial action behind explicit human sign-off.

**Current repo reality:** The web app at the root (`src/`) is a working **React 19 + Vite 6 front-end prototype** backed by `localStorage` (`src/context/RetailContext.jsx`), mock fixtures (`src/data/initialData.js`), and a keyword-based router (`src/ai/SaathiAgentRouter.js`). Backend services (Frappe/ERPNext, Medusa v2, Puck, ComfyUI, and the policy gate) are specified in `docs/` and `openapi` contracts, not yet wired to a live database. See [docs/status-matrix.md](docs/status-matrix.md) for the exact breakdown.

---

## Quick Verification & Local Setup

```bash
npm install
npm run dev       # Starts local Vite dev server
npm run lint      # Runs oxlint
npm run build     # Production bundle check (matches Vercel build)
```

Things you can inspect right away:
1. **Interactive Front-End Shell:** Run `npm run dev` or inspect `src/App.jsx` for the 24+ workspace views (Command Centre, Products, Inventory, Sales, Purchases, Returns, Fulfillment, Finance, AI Centre, Integrations).
2. **OpenAPI 3.1 Contract:** Review [docs/architecture/api-contracts.yaml](docs/architecture/api-contracts.yaml) for the planned tender intake and approval endpoints with `Idempotency-Key` and `X-Correlation-ID` headers.
3. **Reference SQL Models:** Check [examples/sql-analytics/operational_queries.sql](examples/sql-analytics/operational_queries.sql) for channel margin, inventory aging, and supplier SLA queries written against synthetic CSV schemas.
4. **Threat Model & Risk Tiers:** Read [docs/security/threat-model.md](docs/security/threat-model.md) and [docs/architecture/approval-and-policy-engine.md](docs/architecture/approval-and-policy-engine.md).

---

## Execution Pipeline

Every automated proposal follows a strict six-stage path from raw document intake to ledger audit. Consequential (`R3`) and financial/legal (`R4`) actions cannot bypass the human approval gate.

<p align="center">
  <img src="assets/animation/business-pipeline.svg" alt="VyapaarSaathi Execution Pipeline Animation" width="100%" />
</p>

---

## System Architecture & Data Flow

### 1. Service Boundaries & Ownership

Every business fact has one declared system of record to prevent dual-ledger drift:
- **Frappe + ERPNext (Operational Core):** Canonical owner of legal entities, general ledger, GST/statutory compliance, procurement, projects, and master stock valuation.
- **Medusa v2 (Commerce Service):** Owns storefront sessions, carts, and checkout flows. Holds soft reservations during checkout and commits orders to ERPNext over a transactional outbox.
- **Puck & GrapesJS (Storefront Builders):** Puck owns structured React storefront pages; GrapesJS is restricted to standalone HTML/email templates. They never edit the same page record.
- **Vyapaar Orchestrator:** Coordinates the six core agents (`ARJUN`, `MAYA`, `NETRA`, `CHANAKYA`, `PHANTOM`, `DHRUV`) plus on-demand specialists, enforces `R0–R4` policy rules, and validates SHA-256 payload hashes.

```mermaid
flowchart TD
    subgraph Clients["Client Layer"]
        UI1["Owner & Staff Workspace (React 19 / Vite)"]
        UI2["Customer Storefronts (SSR)"]
    end

    subgraph Core["Gateway & Orchestration"]
        GW["API Gateway & Tenant Auth Guard"]
        ORCH["Agent Orchestrator (6 Core + Specialists)"]
        POL["Policy & Approval Gate (R0–R4)"]
        OUTBOX["Transactional Outbox"]
    end

    subgraph Engines["Domain Engines"]
        ERP["Frappe + ERPNext (GL, Projects, Stock)"]
        MEDUSA["Medusa v2 (Cart & Checkout)"]
        PUCK["Puck (React Storefront Builder)"]
        COMFY["ComfyUI (Media Workers)"]
    end

    UI1 -->|HTTPS / WSS| GW
    UI2 -->|HTTPS| GW
    GW --> ORCH
    ORCH --> POL
    POL --> OUTBOX
    OUTBOX --> ERP
    OUTBOX --> MEDUSA
    OUTBOX --> PUCK
    OUTBOX --> COMFY
```

### 2. EPC Pilot Wedge: Tender-to-Cash

```mermaid
flowchart LR
    A["1. Tender Intake & Corrigendum Diff"] --> B["2. Eligibility & BOQ Extraction"]
    B --> C["3. Rate Build-Up & Supplier RFQ"]
    C --> D{"4. Owner Bid Review (R4 Gate)"}
    D -->|Revise| C
    D -->|Approved| E["5. Award & Contract Register"]
    E --> F["6. WBS & Site Ops (DPR / MB)"]
    F --> G["7. RA Billing & Deductions"]
    G --> H["8. Collection & Retention"]
```

### 3. Multi-Tenant Entity Relationship Model

<p align="center">
  <img src="assets/diagrams/entity-relationship-diagram.svg" alt="VyapaarSaathi Multi-Tenant ERD" width="100%" />
</p>

---

## Repository Index

| Path | Contents | Status |
|---|---|---|
| `src/` | React 19 + Vite 6 client application shell (`localStorage` state) | `PARTIAL / MOCK` |
| [docs/00-start-here.md](docs/00-start-here.md) | Reading guide by role (architects, AI engineers, PMs, security) | `COMPLETE` |
| [docs/product-brief.md](docs/product-brief.md) | Platform scope, 19 domain modules, and systems of record | `COMPLETE` |
| [docs/feature-catalogue.md](docs/feature-catalogue.md) | Per-module problem, user actions, permissions, and gating | `COMPLETE` |
| [docs/architecture/system-architecture.md](docs/architecture/system-architecture.md) | Target topology, outbox pattern, and isolation rules | `COMPLETE` |
| [docs/architecture/approval-and-policy-engine.md](docs/architecture/approval-and-policy-engine.md) | `R0–R4` risk tiers, SHA-256 payload hashing, action envelope | `COMPLETE` |
| [docs/architecture/agent-orchestration.md](docs/architecture/agent-orchestration.md) | Core Six agents, specialist pool, and untrusted input rules | `COMPLETE` |
| [docs/architecture/api-contracts.yaml](docs/architecture/api-contracts.yaml) | OpenAPI 3.1 contract baseline (`PLANNED` endpoints) | `COMPLETE` |
| [docs/workflows/tender-to-cash.md](docs/workflows/tender-to-cash.md) | EPC Tender-to-Cash lifecycle from intake to RA billing | `COMPLETE` |
| [docs/security/threat-model.md](docs/security/threat-model.md) | STRIDE matrix, prompt-injection defense, encryption standards | `COMPLETE` |
| [docs/status-matrix.md](docs/status-matrix.md) | Honest accounting of implemented vs mock vs planned modules | `COMPLETE` |
| [docs/evidence-traceability.md](docs/evidence-traceability.md) | Metric-to-SQL-to-agent traceability matrix | `COMPLETE` |
| [docs/legacy-migration.md](docs/legacy-migration.md) | File-by-file migration manifest from `VyapaarSetu-MVP` | `COMPLETE` |
| [examples/sql-analytics/operational_queries.sql](examples/sql-analytics/operational_queries.sql) | Reference SQL models (channel margin, stock aging, vendor SLA) | `SYNTHETIC SAMPLE` |
| [examples/synthetic-data/README.md](examples/synthetic-data/README.md) | Synthetic CSV fixture guide (no real customer/PII data) | `SYNTHETIC SAMPLE` |

---

## Analytics & Data Layer

Reference analytical queries in [examples/sql-analytics/operational_queries.sql](examples/sql-analytics/operational_queries.sql) are structured for PostgreSQL / DuckDB against the synthetic schema:

```sql
-- Daily Sales & Gross Margin by Channel (Synthetic Schema)
SELECT 
    DATE(o.created_at) AS sale_date,
    o.channel_id,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(o.total_amount) AS gross_revenue,
    SUM(o.total_amount - (i.cost_price * o.quantity)) AS gross_margin,
    ROUND((SUM(o.total_amount - (i.cost_price * o.quantity)) / NULLIF(SUM(o.total_amount), 0)) * 100, 2) AS margin_percentage
FROM synthetic_orders o
JOIN synthetic_inventory i ON o.sku = i.sku
WHERE o.status NOT IN ('CANCELLED', 'REFUNDED')
GROUP BY DATE(o.created_at), o.channel_id
ORDER BY sale_date DESC;
```

Included query patterns:
1. **Channel Revenue & Gross Margin** — daily order volume, revenue, COGS, and realized margin %.
2. **Inventory Aging & Stock Turnover** — flags `SLOW_MOVING` (>90 days) and `DEAD_STOCK` (>180 days) by warehouse.
3. **Supplier Lead Time & Delivery Variance** — computes average delay days and on-time delivery rate per vendor.

---

## Reference Automation Modules

Planned backend worker logic (migrated and refactored from legacy prototype scripts as reference patterns; requires unit tests and connector wiring before production use):
- `inventory_sync.py` — multi-channel stock reconciliation and low-stock PR drafting
- `vendor_matching.py` — composite SLA scoring for incoming tender RFQs
- `order_routing.py` — warehouse/store allocation by distance and shipping cost
- `forecast_engine.py` — 30-day SKU/material velocity smoothing
- `pricing_optimizer.py` — rate build-up and markdown calculation
- `business_health_engine.py` — working capital and commitment exposure checks

---

## UI & Cockpit Preview

<p align="center">
  <img src="assets/screenshots/command-center-preview.svg" alt="VyapaarSaathi EPC Executive Cockpit Mockup" width="100%" />
</p>

*Conceptual cockpit layout showing tender tracking, RA bills due, and an `R3` Owner Approval card with SHA-256 payload hash verification. The live React prototype in `src/` currently focuses on the retail/omnichannel shell.*

---

## Security & Approval Controls

- **Tenant Isolation:** Site-per-tenant database isolation (MariaDB for Frappe, PostgreSQL for Medusa) with `tenant_id` scoping on all queries, object buckets, and outbox events.
- **Cryptographic Payload Binding:** Every proposed action computes a canonical `SHA-256` hash (`payload_hash`). Any edit to amount, quantity, recipient, or bank details invalidates prior approval and forces re-review.
- **Tiered Execution Policy (`R0–R4`):**
  - `R0` (Read): Autonomous within user RBAC/ABAC scope.
  - `R1` (Draft): Generates `PROPOSED` records; never transmits externally.
  - `R2` (Internal Reversible): Internal task routing/tagging where tenant policy allows.
  - `R3` (External / Consequential): PO issuance, storefront publish, campaigns — requires explicit human approval.
  - `R4` (Financial / Legal / Irreversible): Payment release, payroll, final tender bid submission — requires maker-checker dual control + re-authentication. AI has zero release rights.
- **Untrusted Input Defense:** External PDFs, emails, and attachments are parsed into strict JSON schemas before agent reasoning; agents have no direct SQL or payment execution tools.
- **Transport & Storage:** TLS 1.3 with HSTS in transit; AES-256 at rest; secrets stored in vault, never in Git.

---

## Evidence & Traceability

Every metric in the analytics layer maps back to its source table, SQL query, responsible agent, and risk gate in [docs/evidence-traceability.md](docs/evidence-traceability.md):

```text
Business Event -> Schema / Synthetic Fixture -> SQL Query -> Power BI Spec -> Cockpit Card -> R0–R4 Gate -> Audit Log
```

---

## Author & Attribution

- **Author & Principal Architect:** [Kavish Nagpal](https://github.com/iamkavishnagpal-hash)
- **Attribution & Notices:** See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [docs/author-portfolio.md](docs/author-portfolio.md) for license boundaries across React, Vite, Frappe/ERPNext, Medusa v2, Puck, and MIT-licensed assets migrated from `VyapaarSetu-MVP`.