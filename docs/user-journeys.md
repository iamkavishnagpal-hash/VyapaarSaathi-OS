# User Journeys

This document traces the primary human workflows across VyapaarSaathi Business OS, distinguishing what can be clicked in the current `DEMO` UI from what is `PLANNED` for backend stages.

---

## 1. Store Owner — Morning Command & Approval (`DEMO`)
1. Opens **Owner Command Centre** (`/dashboard`, `src/views/DashboardView.jsx`).
2. Checks today's demo sales (`₹21,994.00` across 3 orders), orders needing attention (`NS-2026-1042`, `NS-2026-1043`), low-stock SKUs (`NS-HD-001`, `NS-SN-201`), overdue receivables (`NS-2026-1043`), and pending `R3` purchase drafts.
3. Clicks **R3 Approvals & Dues** → navigates to `/purchases` (`src/views/PurchasesView.jsx`).
4. Inspects the draft's low-stock reason, supplier, GST-inclusive total, and payload hash, then clicks **Approve Draft** (`approvePurchaseOrder` in `src/context/RetailContext.jsx`).
5. Status updates to `Approved (Queued — Demo)` with `externalTransmission: "NOT_SENT_DEMO_ONLY"`.

## 2. Store / Warehouse Staff — Order-to-Fulfillment & Stock (`DEMO`)
1. Opens **Order-to-Fulfillment** (`/orders`, `src/views/OrderCenterView.jsx`).
2. Selects `NS-2026-1042` (`Web Storefront`, `NS-DEL`), reviews reserved inventory (`Reserved (2 units)`), and advances `orderStatus` from `Packing` to `Shipped` without altering `paymentStatus` (`Authorized`).
3. Opens **Inventory by Location** (`/inventory`, `src/views/InventoryView.jsx`), filters by `NS-DEL`, `NS-BLR`, or `NS-WH1`, checks On-Hand vs. Reserved vs. Available, and inspects movement history.

## 3. Salesman / Cashier — Role Restriction & POS (`DEMO`)
1. Switches **Active Role** in `Sidebar.jsx` to `Salesman`.
2. Can ring up POS sales (`/sales`) and view orders (`/orders`), but `/dashboard` and `/purchases` approval actions are restricted (`Role "Salesman" Cannot Approve R3`).

## 4. Saathi Co-pilot Investigation (`DEMO`)
1. Opens **Saathi Co-pilot** (`/ai`, `src/views/AICenterView.jsx`).
2. Asks *"Which items are low on stock?"* or *"Are any payments overdue?"*.
3. `routeQueryToAgent` (`src/ai/SaathiAgentRouter.js`) routes to `CHANAKYA` or `DHRUV`, cites exact demo record IDs (`Inventory:NS-HD-001`, `Order:NS-2026-1043`), proposes a next action, and labels the reply `Demo-Scripted`.

## 5. EPC Tendering & Site Billing (`PLANNED`)
1. Tender intake & corrigendum diffing → BOQ extraction → multi-scenario rate build-up → `R4` owner bid review → project WBS, DPR, Measurement Book (MB), and RA bill generation.
2. Fully specified in [workflows/tender-to-cash.md](workflows/tender-to-cash.md); backend and UI are `PLANNED` for Stage 2.
