# 5-Minute Investor Demo Script

**Workspace:** `Northstar Streetwear — Demo Workspace` (synthetic data in `localStorage`)  
**Start:** `npm run dev` → `http://localhost:3000/dashboard`

---

## Minute 1 — Owner Command Centre (`/dashboard`)
- Point out the **Demo Mode** banner (`Northstar Streetwear — Demo Workspace`) and **Reset Demo Data** button.
- Walk through the 4 drill-down cards computed from demo records: Demo Sales (`₹21,994.00`), Orders Needing Action (`2`), Low-Stock Items (`NS-HD-001`, `NS-SN-201`), and `R3` Approvals (`2 Drafts`).
- Scroll briefly to **Explore Business Types** to show how Retail is active while Food, Distribution, Manufacturing, Services, and Engineering/EPC are cleanly labelled `Planned` / `Concept`.

## Minute 2 — Order-to-Fulfillment (`/orders`)
- Select order `NS-2026-1042` (`Web Storefront`, `NS-DEL`).
- Show that **Fulfillment Status** (`Packing`) and **Payment Status** (`Authorized`) are independent state machines, alongside the inventory reservation (`Reserved (2 units)`).
- Contrast with `NS-2026-1043` (`WhatsApp Order`), where `paymentStatus` is `Overdue` while `orderStatus` is `Confirmed`.

## Minute 3 — Inventory by Location (`/inventory`)
- Filter across `ALL`, `NS-DEL` (Delhi Flagship), `NS-BLR` (Bengaluru Outlet), and `NS-WH1` (Bhiwandi Hub).
- Highlight On-Hand vs. Reserved vs. Available (`8 - 2 = 6` for `NS-HD-001`), In-Transit, Damaged, and the movement history panel.

## Minute 4 — Purchase Suggestion & R3 Approval Gate (`/purchases`)
- Show `PO-NS-2026-01` (`Draft — Approval Required`, `R3 Gate`) created because `NS-HD-001` fell below threshold.
- Switch Active Role in the sidebar from `Store Owner` to `Salesman` to show role restriction (`Role "Salesman" Cannot Approve R3`), then switch back to `Store Owner` and approve the draft (`Approved (Queued — Demo)`, `NOT_SENT_DEMO_ONLY`).

## Minute 5 — Saathi Co-pilot (`/ai`)
- Click *"Which items are low on stock?"* or *"Are any payments overdue?"*.
- Point out that responses are labelled `Demo-Scripted`, cite exact demo records (`Inventory:NS-HD-001`, `Order:NS-2026-1043`), and propose a human-gated next action.
