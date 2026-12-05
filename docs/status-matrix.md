# Feature & Component Status Matrix

This matrix records the verified implementation status of every module in `VyapaarSaathi-OS`.

## Status Definitions
- **`IMPLEMENTED`**: Real working implementation verified by code and automated tests.
- **`DEMO`**: Interactive front-end experience backed by synthetic fixtures (`Northstar Streetwear — Demo Workspace`) and browser `localStorage`; not connected to a production database.
- **`PARTIAL`**: Some working code or UI exists, but end-to-end integration or responsive/edge-case handling is incomplete.
- **`PLANNED`**: Specified in architecture/product docs, not yet implemented in code.
- **`BLOCKED`**: Cannot proceed or verify due to a missing external dependency or unresolved defect.

---

| Capability / Module | Status | Evidence / Source Files | What Is Missing |
|---|---|---|---|
| **React 19 + Vite 6 App Shell & Routing** | `IMPLEMENTED` | `src/App.jsx`, `package.json`, `vite.config.js` | Code-splitting for 629 kB bundle |
| **Deterministic State & Math Adapter** | `IMPLEMENTED` | `src/services/dataAdapter.js`, `tests/demoWorkflow.test.mjs` | Server-side API parity |
| **Demo Isolation & Reset** | `IMPLEMENTED` | `src/context/RetailContext.jsx`, `src/components/TrustComplianceBanner.jsx` | Multi-tenant server session |
| **Owner Command Centre (`/dashboard`)** | `DEMO` | `src/views/DashboardView.jsx`, `src/components/ActionCenter.jsx` | Live Frappe GL/order feed |
| **Order-to-Fulfillment (`/orders`)** | `DEMO` | `src/views/OrderCenterView.jsx`, `src/services/dataAdapter.js` | Live Medusa/POS webhook sync |
| **Inventory by Location (`/inventory`)** | `DEMO` | `src/views/InventoryView.jsx`, `src/data/initialData.js` | DB-level atomic stock locks |
| **Purchase Drafts & R3 Gate (`/purchases`)** | `DEMO` | `src/views/PurchasesView.jsx`, `src/services/dataAdapter.js` | Server-side SHA-256 & supplier dispatch |
| **Saathi Co-pilot (`/ai`)** | `DEMO` | `src/views/AICenterView.jsx`, `src/ai/SaathiAgentRouter.js` | Live LLM + typed backend tools |
| **POS Billing, Sales, Returns, Transfers** | `PARTIAL` | `src/views/SalesView.jsx`, `ReturnsView.jsx`, `TransfersView.jsx` | Currency alignment (`$` -> `₹`) & receipt hardware |
| **Management Views (`/suppliers`, `/roles`, `/stores`)** | `PARTIAL` | `src/views/ManagementViews.jsx` | P0 bug: reads `activeView` instead of `{ view }` prop |
| **Channels, Listings, WhatsApp, Fulfillment** | `PARTIAL` | `src/views/ChannelCenterView.jsx`, `GoOnlineView.jsx`, `FulfillmentView.jsx` | Legacy brand/live-claim cleanup & real connectors |
| **Frappe + ERPNext Operational Core** | `PLANNED` | `docs/architecture/system-architecture.md` | Backend provisioning & API wiring |
| **Medusa v2 Commerce & Outbox** | `PLANNED` | `docs/architecture/data-ownership.md` | Service deployment & outbox worker |
| **Puck & GrapesJS Storefront Builders** | `PLANNED` | `docs/architecture/architectural-baseline.md` | Editor integration |
| **ComfyUI AI Media Studio** | `PLANNED` | `docs/architecture/system-architecture.md` | GPU worker queue & model registry |
| **EPC Tender-to-Cash Pack** | `PLANNED` | `docs/workflows/tender-to-cash.md` | Stage 2 backend & UI pack |
| **Browser E2E & Mobile Viewport QA** | `PLANNED` | `docs/engineering/known-issues.md` | Automated Playwright suite & `.col-2` CSS fix |
