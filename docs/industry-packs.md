# Industry Packs & Universal Business OS Strategy

VyapaarSaathi Business OS is designed as **one shared operational platform with configurable vertical packs**, not separate disconnected apps.

## Four-Layer Platform Separation

1. **Shared Platform Capabilities (Common Core)**:
   - Tenant & legal entity registry, RBAC/ABAC roles, `R0–R4` approval queue, audit trail, document vault, notification engine, and general ledger spine.
2. **Industry-Specific Workflows (Vertical Packs)**:
   - Domain-tailored screens, state machines, and KPIs loaded only when that pack is enabled for a tenant.
3. **Optional Integrations (Connector Layer)**:
   - WhatsApp Business API, Shopify, Amazon/Flipkart, payment gateways, Tally/accounting bridges, and thermal/barcode hardware.
4. **AI Intelligence Layer (Governed Orchestrator)**:
   - Six core agents (`ARJUN`, `MAYA`, `NETRA`, `CHANAKYA`, `PHANTOM`, `DHRUV`) + vertical specialists operating under strict `R0–R4` gates.

---

## Industry Pack Status Matrix

| Industry Pack | Primary Workflow | Current Status | Notes |
|---|---|---|---|
| **Retail & Omnichannel** | Product-to-Order (Catalog, POS, multi-location stock, order-to-fulfillment, R3 replenishment) | `DEMO` | Active interactive client prototype (`Northstar Streetwear — Demo Workspace`) in `src/`. |
| **Engineering / EPC** | Tender-to-Cash (Tender intake, corrigenda, BOQ estimation, DPR/MB, RA billing) | `PLANNED` | First planned backend pilot wedge; documented in [workflows/tender-to-cash.md](workflows/tender-to-cash.md). |
| **Trading & Distribution** | Purchase-to-Sales (Wholesale price lists, credit limits, beat-plan dispatch, GRN matching) | `PLANNED` | Architecture and data model scoped; no dedicated UI pack yet. |
| **Food & QSR** | Recipe-to-Order (Recipe BOM, batch expiry, kitchen routing, aggregator reconciliation) | `PLANNED` | Planned pack on shared inventory and order primitives. |
| **Manufacturing** | Plan-to-Produce (Multi-level BOM, MRP, work orders, job cards, scrap tracking) | `PLANNED` | Planned on ERPNext manufacturing backbone. |
| **Services & Agencies** | Scope-to-Retainer (Retainers, milestone timesheets, expense recovery, recurring billing) | `PLANNED` | Concept/planned pack; not yet implemented. |

> **Truthfulness note:** Only **Retail & Omnichannel** has an interactive `DEMO` UI in this repository today (`src/views/DashboardView.jsx` selector). All other packs are `PLANNED`.
