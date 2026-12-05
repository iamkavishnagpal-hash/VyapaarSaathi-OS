// Governed Agent Team & Deterministic Demo Router
// Preserves the Six Core Agents (ARJUN, MAYA, NETRA, CHANAKYA, PHANTOM, DHRUV) + Retail Specialists.
// In Demo Mode, responses are derived deterministically from local demo fixtures — no live LLM or backend SQL is executed.

import { computeAvailableStock, formatINR } from "../services/dataAdapter.js";

export const CORE_AGENTS = [
  { id: "arjun", name: "ARJUN", role: "Hunter / Discovery", desc: "Monitors stock gaps, supplier leads, and demand signals", color: "#38BDF8", maxRisk: "R1" },
  { id: "maya", name: "MAYA", role: "Gatekeeper / Intake", desc: "Classifies incoming requests, detects missing fields, routes tasks", color: "#818CF8", maxRisk: "R2" },
  { id: "netra", name: "NETRA", role: "QC & Verification", desc: "Verifies stock counts, barcodes, and record consistency", color: "#10B981", maxRisk: "R0" },
  { id: "chanakya", name: "CHANAKYA", role: "Strategist", desc: "Models reorder quantities, margins, and commercial options", color: "#F59E0B", maxRisk: "R1" },
  { id: "phantom", name: "PHANTOM", role: "Mediator / Comms", desc: "Drafts supplier/customer messages with redaction controls", color: "#EC4899", maxRisk: "R1" },
  { id: "dhruv", name: "DHRUV", role: "CFO / Bhai-Khata", desc: "Tracks receivables, overdue payments, and cash exposure", color: "#34D399", maxRisk: "R0" }
];

export const AGENT_TEAM = [
  ...CORE_AGENTS,
  { id: "commerce", name: "Commerce & Inventory Specialist", role: "Omnichannel Stock", desc: "Tracks reservations across POS, Web, and WhatsApp", color: "#14B8A6", maxRisk: "R2" },
  { id: "fulfillment", name: "Fulfillment Specialist", role: "Packing & Dispatch", desc: "Guides barcode verification and packing steps", color: "#F43F5E", maxRisk: "R2" }
];

export const routeQueryToAgent = (query, context = {}) => {
  const q = String(query || "").trim().toLowerCase();
  const products = context.products || [];
  const orders = context.orders || [];
  const purchases = context.purchases || [];

  const lowStockItems = products.filter((p) => computeAvailableStock(p.stockQty, p.reservedQty) <= p.lowStockThreshold);
  const pendingDrafts = purchases.filter((po) => po.status === "Draft — Approval Required");
  const overdueOrders = orders.filter((o) => o.paymentStatus === "Overdue");
  const packingOrders = orders.filter((o) => o.orderStatus === "Packing" || o.orderStatus === "Confirmed");

  if (q.includes("low") || q.includes("stock") || q.includes("inventory") || q.includes("reorder") || q.includes("hoodie") || q.includes("sneaker")) {
    const agent = CORE_AGENTS.find((a) => a.id === "chanakya");
    const summaryLines = lowStockItems.map(
      (p) => `- ${p.sku} (${p.title}): ${computeAvailableStock(p.stockQty, p.reservedQty)} available (threshold ${p.lowStockThreshold})`
    );
    return {
      mode: "DEMO_SCRIPTED",
      agent,
      response:
        lowStockItems.length > 0
          ? `${lowStockItems.length} demo SKUs are below threshold:\n${summaryLines.join("\n")}\n\n${pendingDrafts.length} R3 purchase draft(s) are waiting in Purchases for human sign-off.`
          : "All demo SKUs are currently above their low-stock thresholds.",
      sources: lowStockItems.map((p) => `Inventory:${p.sku}`).concat(pendingDrafts.map((po) => `PurchaseDraft:${po.poNumber}`)),
      proposedAction: pendingDrafts.length > 0 ? `Review & Approve ${pendingDrafts[0].poNumber} (R3 Gate)` : "Open Inventory Matrix",
      ctas: [
        { label: "Review Purchase Drafts", path: "/purchases", type: "navigate" },
        { label: "Inspect Inventory by Location", path: "/inventory", type: "navigate" }
      ]
    };
  }

  if (q.includes("order") || q.includes("pack") || q.includes("fulfill") || q.includes("ship")) {
    const agent = AGENT_TEAM.find((a) => a.id === "fulfillment");
    const lines = packingOrders.map(
      (o) => `- ${o.orderNumber} (${o.channel}): Order=${o.orderStatus}, Payment=${o.paymentStatus}, ${o.reservationStatus || "Reserved"}`
    );
    return {
      mode: "DEMO_SCRIPTED",
      agent,
      response:
        packingOrders.length > 0
          ? `${packingOrders.length} demo orders require fulfillment attention:\n${lines.join("\n")}`
          : "No pending packing tasks in the demo workspace.",
      sources: packingOrders.map((o) => `Order:${o.orderNumber}`),
      proposedAction: packingOrders.length > 0 ? `Complete packing verification for ${packingOrders[0].orderNumber}` : "View Order Center",
      ctas: [
        { label: "Open Order Center", path: "/orders", type: "navigate" },
        { label: "Open Fulfillment Queue", path: "/fulfillment", type: "navigate" }
      ]
    };
  }

  if (q.includes("payment") || q.includes("overdue") || q.includes("cash") || q.includes("finance") || q.includes("revenue")) {
    const agent = CORE_AGENTS.find((a) => a.id === "dhruv");
    const totalSales = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
    const overdueAmt = overdueOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
    return {
      mode: "DEMO_SCRIPTED",
      agent,
      response: `Demo workspace sales total ${formatINR(totalSales)} across ${orders.length} orders. ${overdueOrders.length} order(s) have overdue payment (${formatINR(overdueAmt)}).`,
      sources: orders.map((o) => `Order:${o.orderNumber}`),
      proposedAction: overdueOrders.length > 0 ? `Follow up on ${overdueOrders[0].orderNumber} payment` : "Open Finance Ledger",
      ctas: [
        { label: "Check Overdue Orders", path: "/orders", type: "navigate" },
        { label: "Open Finance View", path: "/finance", type: "navigate" }
      ]
    };
  }

  if (q.includes("approve") || q.includes("po") || q.includes("purchase") || q.includes("supplier")) {
    const agent = CORE_AGENTS.find((a) => a.id === "netra");
    return {
      mode: "DEMO_SCRIPTED",
      agent,
      response:
        pendingDrafts.length > 0
          ? `${pendingDrafts.length} R3 purchase draft(s) require owner/manager approval before any supplier PO is issued: ${pendingDrafts.map((d) => `${d.poNumber} (${formatINR(d.totalAmount)})`).join(", ")}.`
          : "No pending R3 purchase drafts in the approval queue.",
      sources: pendingDrafts.map((d) => `PurchaseDraft:${d.poNumber}`),
      proposedAction: "Human review required in Purchases (R3 Gate)",
      ctas: [{ label: "Open Purchase Approvals", path: "/purchases", type: "navigate" }]
    };
  }

  // Default MAYA Gatekeeper routing
  const maya = CORE_AGENTS.find((a) => a.id === "maya");
  return {
    mode: "DEMO_SCRIPTED",
    agent: maya,
    response: `Demo-Scripted Summary for "${query}": ${orders.length} demo orders, ${lowStockItems.length} low-stock SKUs, and ${pendingDrafts.length} R3 purchase draft(s) awaiting approval. Ask about stock, orders, payments, or purchase approvals.`,
    sources: ["DemoWorkspace:Northstar-Streetwear"],
    proposedAction: "Inspect Owner Command Centre",
    ctas: [
      { label: "Command Centre", path: "/dashboard", type: "navigate" },
      { label: "Purchase Approvals", path: "/purchases", type: "navigate" }
    ]
  };
};
