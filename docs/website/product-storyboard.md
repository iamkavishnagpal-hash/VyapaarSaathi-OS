# Product Storyboard & Genuine Screenshot Inventory

Every screenshot below was captured in **Chromium via Playwright** from the actual Phase 4 React 19 + Vite 6 application (`qa/browser-responsive-validation`) using synthetic `Northstar Streetwear — Demo Workspace` fixtures.

> **Mandatory Disclosure:** All product frames on the public website must carry the **`Interactive Demo Preview`** badge and clarify that `Northstar Streetwear` is a synthetic demo workspace, not a live customer deployment.

---

## 1. Captured Screenshot Inventory (`docs/website/screenshots/`)

| Frame ID | File | App Route | Verified Status | What It Demonstrates | Interactive Hotspots |
|---|---|---|---|---|---|
| **F1** | [01-dashboard.png](screenshots/01-dashboard.png) | `/dashboard` | `DEMO` | Owner Command Centre, INR KPIs, Business Pack selector | Today's Sales (`₹`), Action Center, Pack Switcher |
| **F2** | [02-inventory.png](screenshots/02-inventory.png) | `/inventory` | `DEMO` | Multi-location stock (`ALL`, `NS-DEL`, `NS-BLR`, `NS-WH1`) | On-Hand vs Reserved vs Available math |
| **F3** | [03-orders.png](screenshots/03-orders.png) | `/orders` | `DEMO` | Order-to-Fulfillment & independent Order/Payment states | Channel source, Reservation lock, State buttons |
| **F4** | [04-purchases-r3.png](screenshots/04-purchases-r3.png) | `/purchases` | `DEMO` | Purchase Suggestions & `R3` Human Approval Gate | GST-inclusive INR total, SHA-256 payload hash, Role guard |
| **F5** | [05-finance.png](screenshots/05-finance.png) | `/finance` | `PARTIAL` | Cash flow KPIs, Expense ledger, simulated Receipt OCR | Revenue vs Operating Expenses, P&L in `₹` |
| **F6** | [06-ai-center.png](screenshots/06-ai-center.png) | `/ai` | `DEMO` | Saathi Co-pilot & 6 core agents (`ARJUN`..`DHRUV`) | `Demo-Scripted` badge, Source citations, Proposed R3 action |
| **F7** | [07-preferences.png](screenshots/07-preferences.png) | `/preferences` | `IMPLEMENTED` | Theme, Accessibility, Reduced Motion & Demo Reset | `Reset Demo Data`, `prefers-reduced-motion` parity |

---

## 2. Feature Storytelling Mapping (10 Modules)
1. **Business Dashboard** (`DEMO`, F1) — Unified daily pulse without switching tabs.
2. **Sales & Billing** (`PARTIAL`, `/sales`) — Fast POS cart, barcode lookup, INR GST math.
3. **Inventory** (`DEMO`, F2) — Location-aware available stock (`On-Hand - Reserved`).
4. **Procurement** (`DEMO`, F4) — Reorder drafts gated by `R3` role & payload hash.
5. **Orders & Fulfillment** (`DEMO`, F3) — Decoupled fulfillment and payment lifecycles.
6. **Finance** (`PARTIAL`, F5) — Revenue, expense ledger, and P&L visibility (ERPNext GL `PLANNED`).
7. **Analytics** (`PARTIAL`, `/analytics`) — Category stock value & AOV metrics.
8. **Workforce** (`PARTIAL`, `/roles`, `/stores`, `/suppliers`) — Role-scoped visibility & store registers.
9. **AI Assistant** (`DEMO`, F6) — 6 specialist agents citing workspace records (`Demo-Scripted`).
10. **Integrations** (`PLANNED`, `/integrations`) — Honest boundary view for Frappe, Medusa v2, Puck, WhatsApp.
