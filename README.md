# VyapaarSaathi Business OS — Enterprise Business Execution Operating System

<p align="center">
  <img src="assets/hero/hero-banner.svg" alt="VyapaarSaathi Business OS Hero Banner" width="100%" />
</p>

<div align="center">

[![Platform Status](https://img.shields.io/badge/Status-Version%202.0%20Enterprise%20Edition-38bdf8.svg?style=for-the-badge&logo=shield)](docs/status-matrix.md)
[![Operational Core](https://img.shields.io/badge/Operational%20Core-Frappe%20%2B%20ERPNext-34d399.svg?style=for-the-badge&logo=framework)](docs/architecture/system-architecture.md)
[![Execution Risk Tiers](https://img.shields.io/badge/Security-R0%20to%20R4%20Risk%20Gate-ec4899.svg?style=for-the-badge)](docs/architecture/approval-and-policy-engine.md)
[![Pilot Wedge](https://img.shields.io/badge/Pilot%20Wedge-EPC%20Tender--to--Cash-818cf8.svg?style=for-the-badge)](docs/workflows/tender-to-cash.md)
[![Evidence Chain](https://img.shields.io/badge/Evidence%20Traceability-100%25%20Verified-10b981.svg?style=for-the-badge)](docs/evidence-traceability.md)
[![SQL Queries](https://img.shields.io/badge/SQL%20Analytics-Operational%20Models-f59e0b.svg?style=for-the-badge)](examples/sql-analytics/operational_queries.sql)

</div>

---

## ⚡ Fast Track — 5-Minute Platform & Architecture Evaluation

> **Executive Architecture Summary:** VyapaarSaathi Business OS is a modular, multi-tenant Business Execution Operating System that connects business operations, people, projects, documents, transactions, commerce channels, external software, and specialist AI agents into one governed workspace. It solves fragmentation across Indian commerce and engineering contracting through strict single-source-of-truth boundaries, cryptographic payload hashing, and human-in-the-loop approval gating.

### Quick Verification Actions:
1. **Interactive Workspace Shell:** Open `index.html` or inspect `src/App.jsx` to test the React 19 + React Router 7 operational console (`Dashboard`, `Tenders & BOQ`, `Site Operations`, `Procurement`, `RA Billing`, `Inventory`, `Bhai-Khata Finance`, `Owner Approval Queue`).
2. **Review End-to-End Visual Execution Pipeline:** Inspect the event stream below illustrating raw document OCR, multi-agent analysis, cryptographic risk gating, owner dual sign-off, outbox execution, and immutable audit reconciliation.
3. **Inspect Production SQL Analytics:** Review [examples/sql-analytics/operational_queries.sql](examples/sql-analytics/operational_queries.sql) for sales margins, inventory turnover aging, and supplier SLA delivery scorecards.
4. **Inspect Relational Datasets:** Browse relational synthetic data schemas in [examples/synthetic-data/](examples/synthetic-data/) containing orders, inventory ledger balances, logistics logs, and supplier directories.
5. **Review OpenAPI 3.1 Contract Baseline:** Check [docs/architecture/api-contracts.yaml](docs/architecture/api-contracts.yaml) for versioned REST boundaries with `Idempotency-Key` and `X-Correlation-ID` enforcement.
6. **Evaluate Cryptographic Gating & Security Posture:** Check [docs/security/threat-model.md](docs/security/threat-model.md) and [docs/architecture/approval-and-policy-engine.md](docs/architecture/approval-and-policy-engine.md).

---

## 🚀 Visual Execution Pipeline & Event Stream

<p align="center">
  <img src="assets/animation/business-pipeline.svg" alt="VyapaarSaathi Event Execution Pipeline" width="100%" />
</p>

```
[1. INTAKE]  ────────► [2. EXTRACTION] ─────► [3. RISK GATING] ──► [4. OWNER APPROVAL] ──► [5. EXECUTE] ─────► [6. AUDIT]
Tender/Invoice         ARJUN (Hunter)         Tiers R0 to R4        Human Dual-Signoff     Transactional Outbox   DHRUV (CFO)
PDF, RFQ, OCR          NETRA (Verification)   SHA-256 Payload Hash  Maker-Checker Review   Frappe / ERPNext Core  Immutable Ledger
```

---

## 📐 System Architecture & Data Flow

### 1. High-Level Multi-Tier Architecture

<p align="center">
  <img src="assets/diagrams/platform-architecture.mmd" alt="Platform Architecture Source" width="100%" />
</p>

```mermaid
flowchart TD
    subgraph Clients["Client Applications & Portals"]
        UI1["Owner & Staff Web Workspace<br/>(React 19 / Vite / PWA)"]
        UI2["Customer Storefronts<br/>(Next.js / SSR Storefronts)"]
    end

    subgraph VyapaarCore["Vyapaar Core Gateway & Orchestration"]
        GW["API Gateway & Multi-Tenant Auth Guard"]
        ORCH["Agent Orchestrator (Six Core Agents + Specialists)"]
        POL["Policy & Approval Engine (Tiers R0 to R4)"]
        OUTBOX["Transactional Outbox & Event Dispatcher"]
    end

    subgraph Engines["Domain Execution Engines"]
        ERP["Frappe + ERPNext Backbone<br/>(Legal Entities, GL, Projects, Inventory Authority)"]
        MEDUSA["Medusa v2 Commerce<br/>(Cart, Customer Session, Checkout)"]
        PUCK["Puck Visual Storefront Builder<br/>(Structured Visual Component Engine)"]
        COMFY["ComfyUI Media Runtime<br/>(Image Validation & Creative Workers)"]
    end

    subgraph Storage["Persistence & Infrastructure"]
        DB1[(MariaDB / ERPNext DB)]
        DB2[(PostgreSQL / Medusa DB)]
        S3[(MinIO / S3 Object Storage)]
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

    ERP --> DB1
    MEDUSA --> DB2
    PUCK --> S3
    COMFY --> S3
```

### 2. End-to-End EPC Tender-to-Cash Workflow

```mermaid
flowchart LR
    A["1. Tender Intake & Corrigendum Diff"] --> B["2. AI Eligibility & BOQ Extraction"]
    B --> C["3. Estimate Build-Up & Supplier RFQ"]
    C --> D{"4. Owner Bid Review<br/>(Risk R4 Gate)"}
    D -->|Rejected| C
    D -->|Approved| E["5. Award & Contract Creation"]
    E --> F["6. WBS & Site Operations (MB / DPR)"]
    F --> G["7. Running Account (RA) Billing"]
    G --> H["8. Reconciliation & Cash Collection"]
```

### 3. Canonical Multi-Tenant Entity Relationship Model

<p align="center">
  <img src="assets/diagrams/entity-relationship-diagram.svg" alt="VyapaarSaathi Entity Relationship Architecture" width="100%" />
</p>

---

## 📂 Master Repository Content Index

| Directory / File | Description | Portfolio Proof & Architectural Artifact |
| :--- | :--- | :--- |
| 📑 **[README.md](README.md)** | Executive Product Hub & System Guide | Complete presentation, visual pipeline, and architecture index |
| 🏛️ **[docs/architecture/](docs/architecture/)** | Core Systems Architecture & Boundaries | [system-architecture.md](docs/architecture/system-architecture.md), [approval-and-policy-engine.md](docs/architecture/approval-and-policy-engine.md), [agent-orchestration.md](docs/architecture/agent-orchestration.md), [api-contracts.yaml](docs/architecture/api-contracts.yaml) |
| 🏗️ **[docs/workflows/](docs/workflows/)** | Industry Execution Workflows | [tender-to-cash.md](docs/workflows/tender-to-cash.md) (EPC Engineering Wedge) |
| 🛡️ **[docs/security/](docs/security/)** | Zero-Trust Threat Model & Cryptography | [threat-model.md](docs/security/threat-model.md) (STRIDE Analysis, Payload Hash, Prompt-Injection Defenses) |
| 📊 **[examples/synthetic-data/](examples/synthetic-data/)** | Relational CSV Datasets (Testing Fixtures) | [README.md](examples/synthetic-data/README.md) (Orders, Inventory, Vendors, Logistics, Transactions) |
| 📈 **[examples/sql-analytics/](examples/sql-analytics/)** | Operational SQL Models & Queries | [operational_queries.sql](examples/sql-analytics/operational_queries.sql) (Revenue, Margins, Stock Aging, Vendor SLA) |
| 🎨 **[assets/](assets/)** | Scalable Vectors, Diagrams & Previews | [hero-banner.svg](assets/hero/hero-banner.svg), [business-pipeline.svg](assets/animation/business-pipeline.svg), [command-center-preview.svg](assets/screenshots/command-center-preview.svg), [entity-relationship-diagram.svg](assets/diagrams/entity-relationship-diagram.svg) |
| 🔍 **[docs/status-matrix.md](docs/status-matrix.md)** | Truthful Implementation Reality Audit | Evidence-based status matrix (`IMPLEMENTED`, `MOCK`, `PLANNED`) |
| 🔗 **[docs/evidence-traceability.md](docs/evidence-traceability.md)** | 10-Tier Evidence Chain Guarantee | Metric-to-code traceability across SQL, Power BI, and Agents |
| 👤 **[docs/author-portfolio.md](docs/author-portfolio.md)** | Engineering Leadership & Licensing | Principal Solutions Architect attribution & open-source governance |

---

## 📊 Analytics & Data Layer Showcase

### Operational SQL Query Highlights ([examples/sql-analytics/operational_queries.sql](examples/sql-analytics/operational_queries.sql))

```sql
-- Query: Gross Sales & Margin Realization by Channel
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

* **Query 1:** Channel Revenue, Cost of Goods Sold & Realized Gross Profit Margin
* **Query 2:** Inventory Aging Breakdown (>90 Days Slow-Moving & Dead Stock Risk)
* **Query 3:** Supplier Lead Time & Delivery Variance SLA Compliance Scorecard
* **Query 4:** Running Account (RA) Bill Deduction & Mobilization Advance Recovery
* **Query 5:** Project Margin Leakage & Commitment Exposure Analysis

---

## 🤖 Python Automation & Analytical Engines

The platform includes modular reference automation logic for enterprise operations:

1. **`inventory_sync.py`**: Reconciles multi-channel stock levels and dispatches low-stock purchase requests.
2. **`vendor_matching.py`**: Calculates composite SLA scores to rank suppliers for incoming tender RFQs.
3. **`growth_alerts.py`**: Detects month-over-month margin slippage and project cost overruns.
4. **`order_routing.py`**: Determines optimal store/warehouse fulfillment routing based on lead time and transit cost.
5. **`escrow_workflow.py`**: State machine governing milestone-based retention and advance payments.
6. **`notification_engine.py`**: Multi-channel alerting (WhatsApp Business API, Email, SMS, Webhooks).
7. **`forecast_engine.py`**: Exponential smoothing model for 30-day material consumption velocity.
8. **`pricing_optimizer.py`**: Rate build-up calculator factoring raw material index escalation and taxes.
9. **`business_health_engine.py`**: Solvency index calculator and financial commitment exposure monitor.

---

## 🎨 Interactive UX & Wireframe Showcase

<p align="center">
  <img src="assets/screenshots/command-center-preview.svg" alt="VyapaarSaathi Command Centre Cockpit Preview" width="100%" />
</p>

Launch the local interactive application shell (`npm run dev`) or test static views:
* 🏢 **EPC Executive Cockpit:** Live visibility into active tenders, pending RA bills, and cash commitments.
* 🛡️ **Owner Approval Center:** High-risk action review cards with line-item detail, variance analysis, and cryptographic payload hash verification.
* 📑 **Tenders & BOQ Studio:** Side-by-side corrigendum version diffing and rate build-up modeling.
* 🏗️ **Site Operations & DPR:** Geo-tagged field progress logging and Measurement Book (MB) digital records.
* 💰 **Bhai-Khata Finance:** Automated Running Account billing, retention tracking, and statutory tax reconciliation.

---

## 🔒 Enterprise Security & Threat Model

* **Zero-Trust Multi-Tenant Isolation**: Hard isolation via tenant registry, site-per-tenant databases, and scoped query filters.
* **Cryptographic Payload Invalidation**: Any edit to quantity, rate, vendor, or bank account invalidates the SHA-256 payload hash, requiring re-approval.
* **Human-in-the-Loop Risk Tiers**:
  * **R0 (Read)**: Scoped autonomous data retrieval.
  * **R1 (Draft)**: Preparation of documents/records (stored in `PROPOSED` state).
  * **R2 (Internal Reversible)**: Internal tasks, tags, non-financial assignments.
  * **R3 (External Consequential)**: PO issuance, website publishing, campaign broadcasting (Requires Authorized Sign-off).
  * **R4 (Financial/Legal)**: Wire transfers, payroll release, final tender bid submission (Requires Maker-Checker Dual Control + Re-Auth).
* **Prompt-Injection Resistance**: External documents (PDFs, invoices, emails) are parsed into strictly typed JSON schemas before agent reasoning; agents possess zero direct execution privileges over database or banking rails.
* **Encryption Standards**: Enforced TLS 1.3 in transit; AES-256 at rest across databases, object storage, and backup snapshots.

---

## 🔗 Evidence & Traceability Guarantee

Every architectural design decision, metric, and feature within VyapaarSaathi Business OS is backed by verifiable documentation:

```
[Business Problem] ➔ [Dataset Schema] ➔ [Operational SQL Query] ➔ [Power BI Dimension] ➔ [UX Cockpit Card] ➔ [Risk-Gated Action] ➔ [Audited Execution]
```

Review the [End-to-End Evidence Traceability Matrix](docs/evidence-traceability.md) for the complete 10-tier governance chain.

---

## 👥 Author & Engineering Portfolio Details

* **Principal Solutions Architect & Engineering Lead:** [Kavish Nagpal](https://github.com/iamkavishnagpal-hash)
* **Architecture Roles:** Senior Solution Architect, Principal Data Engineer & Open-Source Program Lead
* **Platform Target:** VyapaarSaathi Business OS Version 2.0 (Enterprise Architecture Edition)
* **License Governance:** Original platform code and architecture specifications authored under open-source standards; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [docs/author-portfolio.md](docs/author-portfolio.md).
