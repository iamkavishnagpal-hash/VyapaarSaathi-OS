// Data-access boundary for VyapaarSaathi Business OS.
// Separates Demo Mode (localStorage-backed) from future Frappe/Medusa/Orchestrator API adapters.
// All monetary, tax, and inventory availability calculations are deterministic.

export const DEMO_WORKSPACE_NAME = "Northstar Streetwear — Demo Workspace";
export const DEMO_STORAGE_PREFIX = "vs_demo_v2_";
export const PREF_STORAGE_PREFIX = "ros_";

export const ORDER_STATES = ["Pending", "Confirmed", "Packing", "Shipped", "Delivered", "Cancelled"];
export const PAYMENT_STATES = ["Unpaid", "Authorized", "Paid", "Overdue", "Refunded"];

export const RISK_TIERS = {
  R0: { code: "R0", label: "Read / Summarize", requiresApproval: false },
  R1: { code: "R1", label: "Draft Preparation", requiresApproval: false },
  R2: { code: "R2", label: "Internal Reversible", requiresApproval: false },
  R3: { code: "R3", label: "External / Consequential", requiresApproval: true },
  R4: { code: "R4", label: "Financial / Legal (Maker-Checker)", requiresApproval: true, requiresDualControl: true }
};

export const INDUSTRY_PACKS = [
  {
    id: "retail",
    name: "Retail & Omnichannel",
    status: "ACTIVE_DEMO",
    statusLabel: "Active Demo",
    summary: "Catalog, POS, multi-location stock, order-to-fulfillment, and purchase replenishment."
  },
  {
    id: "food",
    name: "Food & QSR",
    status: "PLANNED",
    statusLabel: "Planned",
    summary: "Recipe BOM, batch expiry, kitchen kot routing, and aggregator reconciliation."
  },
  {
    id: "distribution",
    name: "Trading & Distribution",
    status: "PLANNED",
    statusLabel: "Planned",
    summary: "Wholesale price lists, credit limits, beat-plan dispatch, and GRN matching."
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    status: "PLANNED",
    statusLabel: "Planned",
    summary: "Multi-level BOM, MRP, work orders, job cards, and scrap tracking."
  },
  {
    id: "services",
    name: "Services & Agencies",
    status: "CONCEPT",
    statusLabel: "Concept",
    summary: "Retainers, milestone timesheets, expense recovery, and recurring invoicing."
  },
  {
    id: "epc",
    name: "Engineering / EPC",
    status: "PLANNED",
    statusLabel: "Planned",
    summary: "Tender-to-Cash: BOQ extraction, rate build-up, DPR/MB, and RA billing."
  }
];

let idSequence = 1000;

/**
 * Generates stable, collision-resistant IDs without relying solely on Date.now().
 */
export const createStableId = (prefix = "rec") => {
  idSequence += 1;
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  const rand = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .padStart(4, "0");
  return `${prefix}-${idSequence}-${rand}`;
};

/**
 * Deterministic canonical payload hash (FNV-1a 64-bit hex representation for client-side demo binding;
 * production server uses SHA-256 over canonical JSON).
 */
export const computeDemoPayloadHash = (payload) => {
  const canonical = JSON.stringify(payload, Object.keys(payload || {}).sort());
  let h1 = 0x811c9dc5;
  let h2 = 0x811c9dc5;
  for (let i = 0; i < canonical.length; i += 1) {
    const c = canonical.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x01000193);
  }
  const partA = (h1 >>> 0).toString(16).padStart(8, "0");
  const partB = (h2 >>> 0).toString(16).padStart(8, "0");
  return `demo-sha256-${partA}${partB}`;
};

/**
 * Deterministic available stock calculation.
 */
export const computeAvailableStock = (onHandQty, reservedQty) => {
  const onHand = Math.max(0, Number(onHandQty) || 0);
  const reserved = Math.max(0, Number(reservedQty) || 0);
  return Math.max(0, onHand - reserved);
};

/**
 * Deterministic order subtotal, GST, and grand total calculation in INR.
 */
export const computeOrderTotals = (items = [], discountAmount = 0) => {
  const safeDiscount = Math.max(0, Number(discountAmount) || 0);
  let subtotal = 0;
  let gstTotal = 0;

  for (const item of items) {
    const qty = Math.max(0, Number(item.qty) || 0);
    const price = Math.max(0, Number(item.unitPrice) || 0);
    const gstRate = Math.max(0, Number(item.gstRate ?? 12));
    const lineBase = qty * price;
    subtotal += lineBase;
    gstTotal += (lineBase * gstRate) / 100;
  }

  const netSubtotal = Math.max(0, subtotal - safeDiscount);
  const grandTotal = Math.round((netSubtotal + gstTotal) * 100) / 100;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(safeDiscount * 100) / 100,
    gstTotal: Math.round(gstTotal * 100) / 100,
    grandTotal
  };
};

/**
 * Deterministic purchase draft amount calculation.
 */
export const computePurchaseDraftTotals = (qty, unitCost, gstRate = 12) => {
  const safeQty = Math.max(0, Number(qty) || 0);
  const safeCost = Math.max(0, Number(unitCost) || 0);
  const baseAmount = safeQty * safeCost;
  const gstAmount = (baseAmount * Math.max(0, Number(gstRate) || 0)) / 100;
  return {
    baseAmount: Math.round(baseAmount * 100) / 100,
    gstAmount: Math.round(gstAmount * 100) / 100,
    totalAmount: Math.round((baseAmount + gstAmount) * 100) / 100
  };
};

/**
 * Role-based action guard for R3/R4 approvals and operational mutations.
 */
const APPROVAL_ROLES = new Set(["Store Owner", "Admin", "Manager"]);
const FINANCE_APPROVAL_ROLES = new Set(["Store Owner", "Admin", "Accountant"]);

export const canRoleApproveTier = (role, riskTier = "R3") => {
  if (riskTier === "R4") {
    return FINANCE_APPROVAL_ROLES.has(role);
  }
  if (riskTier === "R3") {
    return APPROVAL_ROLES.has(role);
  }
  return true;
};

/**
 * State transition helper for separate Order and Payment state machines.
 */
export const transitionOrderState = (order, nextOrderStatus) => {
  if (!ORDER_STATES.includes(nextOrderStatus)) {
    throw new Error(`Invalid order status: ${nextOrderStatus}`);
  }
  return { ...order, orderStatus: nextOrderStatus };
};

export const transitionPaymentState = (order, nextPaymentStatus) => {
  if (!PAYMENT_STATES.includes(nextPaymentStatus)) {
    throw new Error(`Invalid payment status: ${nextPaymentStatus}`);
  }
  return { ...order, paymentStatus: nextPaymentStatus };
};

/**
 * Approves an R3 Purchase Draft without simulating external supplier transmission.
 */
export const approvePurchaseDraft = (draft, approverRole, idempotencyKey) => {
  if (!canRoleApproveTier(approverRole, draft.riskTier || "R3")) {
    return {
      ok: false,
      error: `Role "${approverRole}" is not authorized to approve ${draft.riskTier || "R3"} actions.`
    };
  }
  if (draft.status !== "Draft — Approval Required") {
    return {
      ok: false,
      error: `Purchase order ${draft.poNumber} is already in "${draft.status}" state.`
    };
  }

  const currentHash = computeDemoPayloadHash({
    supplier: draft.supplier,
    sku: draft.sku,
    qty: draft.qty,
    totalAmount: draft.totalAmount
  });

  if (draft.payloadHash && draft.payloadHash !== currentHash) {
    return {
      ok: false,
      error: "Payload hash mismatch detected. Draft must be re-reviewed before approval."
    };
  }

  return {
    ok: true,
    record: {
      ...draft,
      status: "Approved (Queued — Demo)",
      approvedByRole: approverRole,
      approvedAt: new Date().toISOString(),
      idempotencyKey: idempotencyKey || createStableId("idem"),
      externalTransmission: "NOT_SENT_DEMO_ONLY"
    }
  };
};

/**
 * Demo storage repository (isolated from preferences and future backend APIs).
 */
export const loadDemoRecord = (storage, key, fallback) => {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(`${DEMO_STORAGE_PREFIX}${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const saveDemoRecord = (storage, key, value) => {
  if (!storage) return;
  try {
    storage.setItem(`${DEMO_STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
};

export const clearAllDemoRecords = (storage) => {
  if (!storage) return;
  const keysToDelete = [];
  for (let i = 0; i < storage.length; i += 1) {
    const k = storage.key(i);
    if (k && k.startsWith(DEMO_STORAGE_PREFIX)) {
      keysToDelete.push(k);
    }
  }
  keysToDelete.forEach((k) => storage.removeItem(k));
};

export const formatINR = (amount) => {
  const num = Number(amount) || 0;
  return `₹${num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
