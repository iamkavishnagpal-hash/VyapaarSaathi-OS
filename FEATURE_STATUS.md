# Feature status and audit evidence

Evidence base: [GitHub main snapshot `4e1c8d7`](https://github.com/iamkavishnagpal-hash/VyapaarSaathi-OS/tree/4e1c8d725213ceb0f05c64e1382b77f8a84ae897). This table rates the named scope, not the whole product. Passing simulation tests do not make a demo production-ready.

| Status | Meaning |
| --- | --- |
| **Implemented & tested** | Working behavior at the stated scope, with a repeatable passing check. |
| **Implemented, not verified** | Code exists; no adequate passing evidence for the stated behavior, or a known regression blocks verification. |
| **Demonstration** | Synthetic UI, scripted behavior or browser-local simulation; not verified production functionality. |
| **Planned** | Not built at the stated scope. |

| Feature | Status | Evidence and boundary |
| --- | --- | --- |
| Stock availability calculation | Implemented & tested | [Adapter tests](tests/demoWorkflow.test.mjs) verify available vs. reserved quantity for fixtures. This is a unit-level check, not durable inventory. |
| Order and payment state rules | Implemented & tested | [Adapter tests](tests/demoWorkflow.test.mjs) validate their independent transitions in code. No payments are processed. |
| Browser sample-state reset | Implemented & tested | [Adapter tests](tests/demoWorkflow.test.mjs) verify isolation/reset behavior against simulated storage. |
| POS quote, saved sale and receipt agree | Implemented, not verified | [POS screen](src/views/SalesView.jsx) estimates a flat 18%; [checkout](src/context/RetailContext.jsx) saves per-item GST via the [adapter](src/services/dataAdapter.js). Known mismatch reproduced on a synthetic ₹2,999 item: quote ₹3,538.82, saved receipt ₹3,358.88. Pilot blocker. |
| Selected-location inventory after adjustment | Implemented, not verified | [Inventory view](src/views/InventoryView.jsx) reads location stock; the [context](src/context/RetailContext.jsx) adjusts aggregate stock. Needs a location-scoped reconciliation test and fix. |
| Sales totals and stock screens | Demonstration | Browser-local business persistence in [context](src/context/RetailContext.jsx); not shared across devices. |
| Inventory turnover and average margin cards | Demonstration | [Analytics](src/views/AnalyticsView.jsx) contains literal turnover and margin values; not derived measurements. |
| Stock-transfer suggestions | Demonstration | [Rules](src/ai/RuleEngine.js) include a fixed sample quantity and do not prove that a transfer is valid. |
| Assistant showroom | Demonstration | [Router](src/ai/SaathiAgentRouter.js) matches keywords and returns scripted results. No live agent actions evidenced. |
| Website Builder, food and manufacturing examples | Demonstration | Sample flows only. No store publishing or real production activity. |
| Production sign-in, tenant isolation and server persistence | Planned | Browser roles and local storage do not implement server controls or shared records. |
| ERP, payment and channel integrations, brand/marketing, payroll and tenders | Planned | Product direction only; no live implementation claimed here. |

## Prioritized audit gaps

1. **Before any real pilot:** unify quote and saved-sale math; resolve stock-by-location divergence; make business records durable and permission-scoped.
2. **Before presenting analytics as evidence:** derive turnover and margin from tested records or label the cards as illustrative. Keep assistant routing labeled as scripted until a controlled backend exists.
3. **Repository quality:** the new README links to checked canonical documents. Historical links still point to missing architecture notes, tender workflow notes and screenshot files; these are tracked in [Test strategy](TEST_STRATEGY.md), not represented as resolved.

[Current vs. target architecture](SYSTEM_ARCHITECTURE.md) · [Pilot gates](MVP_SCOPE.md)
