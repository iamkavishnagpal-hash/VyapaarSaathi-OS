# VyapaarSaathi Business OS

> **One platform. Your entire business.**

<p align="center">
  <img src="assets/hero/hero-banner.svg" alt="VyapaarSaathi Business OS" width="100%" />
</p>

> *Working codename: VyapaarSaathi Business OS (trademark and domain clearance pending).*

VyapaarSaathi Business OS is a Business Execution Operating System for Indian businesses. It brings operations, inventory, orders, purchases, finance, documents, and human-gated Saathi assistance into one workspace where financial and vendor actions always require explicit human approval.

**Public live website:** [https://vyapaarsaath-os-pwa.vercel.app/](https://vyapaarsaath-os-pwa.vercel.app/) (`website/`)

**Current workspace state:**
- **Marketing Website (`website/`):** React 19 + Vite 6 site deployed at `https://vyapaarsaath-os-pwa.vercel.app/` featuring interactive Northstar retail demos, 10-stage business workflow, 7 industry packs, and R0–R4 governance previews.
- **Retail OS App Prototype (`src/`):** React 19 + Vite 6 client prototype running **Northstar Streetwear — Demo Workspace** in browser `localStorage` (`vs_demo_v2_*`). Backend services (Frappe/ERPNext, Medusa v2, Puck, GrapesJS, ComfyUI) and live third-party integrations are `PLANNED` targets, not connected backends.

---

## Who It Serves & Industry Packs

One shared platform core (identity, documents, ledger, `R0–R4` approvals, audit trail) with vertical packs loaded per business type:

| Industry Pack | Primary Workflow | Status | Details |
|---|---|---|---|
| **Retail & Omnichannel** | Product-to-Order (POS, web, WhatsApp, multi-location stock, R3 restock) | `DEMO` | [docs/industry-packs.md](docs/industry-packs.md) |
| **Engineering / EPC** | Tender-to-Cash (Tenders, corrigenda, BOQ, DPR/MB, RA billing) | `PLANNED` | [docs/workflows/tender-to-cash.md](docs/workflows/tender-to-cash.md) |
| **Trading & Distribution** | Purchase-to-Sales (Wholesale pricing, credit limits, GRN matching) | `PLANNED` | [docs/industry-packs.md](docs/industry-packs.md) |
| **Food & QSR** | Recipe-to-Order (Recipe BOM, batch expiry, aggregator reconciliation) | `PLANNED` | [docs/industry-packs.md](docs/industry-packs.md) |
| **Manufacturing** | Plan-to-Produce (Multi-level BOM, MRP, work orders, QC) | `PLANNED` | [docs/industry-packs.md](docs/industry-packs.md) |
| **Services & Agencies** | Scope-to-Retainer (Milestone timesheets, retainers, billing) | `PLANNED` | [docs/industry-packs.md](docs/industry-packs.md) |

---

## Working Demo Walkthrough (5 Core Jobs)

Walk through the interactive **Northstar Streetwear — Demo Workspace** in ~5 minutes (see [docs/investor/demo-script.md](docs/investor/demo-script.md)):

1. **Owner Command Centre (`/dashboard`)**: Real drill-down metrics computed from demo records (today's sales, orders needing action, low-stock SKUs, overdue receivables, `R3` drafts) + Business Pack explorer.
2. **Order-to-Fulfillment (`/orders`)**: Channel source, location, inventory reservation, and independent **Order Status** vs. **Payment Status** state machines.
3. **Inventory by Location (`/inventory`)**: Filter across `ALL`, `NS-DEL`, `NS-BLR`, and `NS-WH1` for On-Hand, Reserved, Available, In-Transit, Damaged, and movement history.
4. **Purchase Suggestion → R3 Approval (`/purchases`)**: Low-stock replenishment drafts with reason, GST-inclusive INR total, and payload hash — blocked until an authorized role (`Store Owner` / `Admin` / `Manager`) approves (`NOT_SENT_DEMO_ONLY`).
5. **Saathi Co-pilot (`/ai`)**: Preserves the six core agents (`ARJUN`, `MAYA`, `NETRA`, `CHANAKYA`, `PHANTOM`, `DHRUV`), cites demo source records, and labels replies `Demo-Scripted`.

<p align="center">
  <img src="assets/screenshots/command-center-preview.svg" alt="VyapaarSaathi Command Centre Conceptual Mockup" width="100%" />
</p>

*Conceptual cockpit mockup. The live React prototype runs via `npm run dev`.*

---

## Execution Pipeline & Architecture

<p align="center">
  <img src="assets/animation/business-pipeline.svg" alt="VyapaarSaathi Execution Pipeline" width="100%" />
</p>

### Service Ownership Boundaries (`PLANNED` Backend Target)
- **Frappe + ERPNext**: Canonical system of record for legal entities, general ledger, GST/statutory compliance, procurement, projects, and master stock valuation.
- **Medusa v2**: Storefront sessions, carts, and checkout; commits orders to ERPNext over a transactional outbox.
- **Puck & GrapesJS**: Puck owns structured React storefront pages; GrapesJS is restricted to standalone HTML/email templates.
- **ComfyUI**: Async media-processing service boundary.
- **Vyapaar Orchestrator**: Coordinates the six core agents and enforces `R0–R4` policy gates with canonical payload hash binding.

```mermaid
flowchart TD
    UI["Owner & Staff Workspace (React 19 / Vite 6)"] --> GW["API Gateway & Tenant Auth Guard"]
    GW --> ORCH["Agent Orchestrator (ARJUN, MAYA, NETRA, CHANAKYA, PHANTOM, DHRUV)"]
    ORCH --> POL["Policy & Approval Gate (R0–R4 + Payload Hash)"]
    POL --> OUTBOX["Transactional Outbox"]
    OUTBOX --> ERP["Frappe + ERPNext (GL, Projects, Stock Authority)"]
    OUTBOX --> MEDUSA["Medusa v2 (Cart & Checkout)"]
    OUTBOX --> PUCK["Puck (Storefront Builder)"]
    OUTBOX --> COMFY["ComfyUI (Media Workers)"]
```

<p align="center">
  <img src="assets/diagrams/entity-relationship-diagram.svg" alt="VyapaarSaathi Multi-Tenant ERD" width="100%" />
</p>

---

## Honest Implementation Status

| Capability | Status | Evidence |
|---|---|---|
| React 19 + Vite 6 App Shell & State Adapter | `IMPLEMENTED` | [src/App.jsx](src/App.jsx), [src/services/dataAdapter.js](src/services/dataAdapter.js), [tests/demoWorkflow.test.mjs](tests/demoWorkflow.test.mjs) |
| 5 Core Retail Demo Workflows (`Northstar Streetwear`) | `DEMO` | [src/views/DashboardView.jsx](src/views/DashboardView.jsx), [src/views/OrderCenterView.jsx](src/views/OrderCenterView.jsx), [src/views/InventoryView.jsx](src/views/InventoryView.jsx), [src/views/PurchasesView.jsx](src/views/PurchasesView.jsx), [src/views/AICenterView.jsx](src/views/AICenterView.jsx) |
| Secondary Views (POS Sales, Management, Channels) | `PARTIAL` | [docs/engineering/known-issues.md](docs/engineering/known-issues.md) |
| Frappe/ERPNext, Medusa v2, Puck, ComfyUI, Live Connectors | `PLANNED` | [docs/status-matrix.md](docs/status-matrix.md) |

---

## Local Setup & Verification

```bash
npm install
npm run dev       # Starts Retail OS app at http://localhost:3000
npm run lint      # Runs oxlint (0 errors)
npm test          # Runs Node workflow & state-machine tests
npm run build     # Builds production bundle into dist/

# Marketing website (website/ -> https://vyapaarsaath-os-pwa.vercel.app/)
cd website
npm install
npm run dev       # Starts website at http://localhost:3001
npm run lint      # Runs oxlint
npm test          # Runs website foundation tests
npm run build     # Builds website into website/dist/
```

---

## Documentation Index

| Area | Documents |
|---|---|
| **Start & Product** | [00-start-here.md](docs/00-start-here.md), [product-brief.md](docs/product-brief.md), [feature-catalogue.md](docs/feature-catalogue.md), [industry-packs.md](docs/industry-packs.md), [user-journeys.md](docs/user-journeys.md), [roadmap.md](docs/roadmap.md) |
| **Architecture** | [system-architecture.md](docs/architecture/system-architecture.md), [data-ownership.md](docs/architecture/data-ownership.md), [agent-orchestration.md](docs/architecture/agent-orchestration.md), [approval-and-policy-engine.md](docs/architecture/approval-and-policy-engine.md), [api-contracts.yaml](docs/architecture/api-contracts.yaml) |
| **Engineering** | [development-setup.md](docs/engineering/development-setup.md), [status-matrix.md](docs/status-matrix.md), [known-issues.md](docs/engineering/known-issues.md), [contributing-and-releases.md](docs/engineering/contributing-and-releases.md) |
| **Investor** | [one-pager.md](docs/investor/one-pager.md), [demo-script.md](docs/investor/demo-script.md), [faq.md](docs/investor/faq.md) |
| **Security & Legal** | [threat-model.md](docs/security/threat-model.md), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), [legacy-migration.md](docs/legacy-migration.md) |

---

## Security & Attribution

- **Risk & Threat Model**: `R0–R4` tiered execution, canonical payload hash binding, untrusted document sanitization, and site-per-tenant isolation are documented in [docs/security/threat-model.md](docs/security/threat-model.md).
- **Author & Principal Architect**: [Kavish Nagpal](https://github.com/iamkavishnagpal-hash) ([docs/author-portfolio.md](docs/author-portfolio.md)).
- **Third-Party Notices**: See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).