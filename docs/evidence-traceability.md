# End-to-End Evidence Traceability & Analytical Model Matrix

This document provides complete traceability between analytical models, SQL queries, synthetic datasets, and operational business metrics within **VyapaarSaathi Business OS**.

---

## 📈 Evidence Traceability Matrix

```
[Operational Event / Transaction]
        │
        ├── Ingested into Database Schema (database-schema.sql)
        │
        ├── Analyzed via Operational SQL Queries (operational_queries.sql)
        │
        ├── Evaluated by Analytical Automation Engines (Python Logic)
        │
        └── Visualized in Power BI / Executive Cockpit (KPIs & Dashboards)
```

| Domain Metric | Formula / Logic | Target Table (Synthetic Data) | Reference SQL Query | Responsible Agent | Gating Tier |
|---|---|---|---|---|---|
| **Gross Order Value (GMV)** | $\sum (\text{order\_amount})$ | `examples/synthetic-data/orders.csv` | `Query #01: Channel Revenue` | DHRUV (CFO) | R0 (Read) |
| **Gross Margin %** | $\frac{\text{Revenue} - \text{COGS}}{\text{Revenue}} \times 100$ | `orders.csv` + `inventory.csv` | `Query #01: Margin Analysis` | CHANAKYA | R0 (Read) |
| **Inventory Turnover Days** | $\text{Current Date} - \text{Last Inbound Date}$ | `examples/synthetic-data/inventory.csv` | `Query #02: Inventory Aging` | ARJUN | R0 (Read) |
| **Vendor On-Time SLA** | $\frac{\text{On-Time Deliveries}}{\text{Total Purchase Orders}} \times 100$ | `vendors.csv` + `logistics.csv` | `Query #03: Supplier SLA` | NETRA (QC) | R0 (Read) |
| **RA Bill Work Completion %** | $\frac{\text{Certified MB Qty}}{\text{Total Contract BOQ Qty}} \times 100$ | `boq_lines.csv` + `mb_records.csv` | `Query #07: MB Work Progress` | NETRA (QC) | R2 (Internal) |
| **Purchase Order Commitment** | Unit Rate $\times$ Approved Qty | `procurement_po.csv` | `Query #12: PO Commitments` | CHANAKYA | R3 (Approval) |
| **Payment Release Clearance** | Net Invoice Amount - Retention - TDS | `invoices.csv` + `payments.csv` | `Query #15: 3-Way Match Check` | DHRUV (CFO) | R4 (Dual Sign) |

---

## 🔬 Power BI & Analytics Specification

The analytical model supports 4 primary dimensional views:
1. **Sales & Cash Flow Matrix**: Daily channel sales, returns/RTO breakdown, payment gateway reconciliation, and net realized revenue.
2. **Project Cost-to-Complete (EPC)**: Budgeted vs actual material consumption, equipment hire utilization, and subcontractor variance.
3. **Supply Chain & Vendor Scorecard**: Lead time variances, price escalation tracking against commodity indices, and quality rejection ratios.
4. **Working Capital & Retention Ledger**: Aging of running account bills, overdue retention releases from PSU/government clients, and EMD/Bank Guarantee maturity schedules.
