import test from "node:test";
import assert from "node:assert/strict";
import {
  DEMO_STORAGE_PREFIX,
  approvePurchaseDraft,
  canRoleApproveTier,
  clearAllDemoRecords,
  computeAvailableStock,
  computeDemoPayloadHash,
  computeOrderTotals,
  computePurchaseDraftTotals,
  createStableId,
  loadDemoRecord,
  saveDemoRecord,
  transitionOrderState,
  transitionPaymentState
} from "../src/services/dataAdapter.js";
import { initialOrders, initialProducts, initialPurchases } from "../src/data/initialData.js";
import { CORE_AGENTS, routeQueryToAgent } from "../src/ai/SaathiAgentRouter.js";

const createMemoryStorage = () => {
  const map = new Map();
  return {
    get length() {
      return map.size;
    },
    key(idx) {
      return Array.from(map.keys())[idx] ?? null;
    },
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    }
  };
};

test("demo data isolation and reset preserves preferences", () => {
  const storage = createMemoryStorage();
  storage.setItem("ros_lang", JSON.stringify("hi"));
  saveDemoRecord(storage, "products", initialProducts);
  assert.ok(storage.getItem(`${DEMO_STORAGE_PREFIX}products`));

  const loaded = loadDemoRecord(storage, "products", []);
  assert.equal(loaded.length, initialProducts.length);
  assert.ok(loaded.every((p) => p.isDemoData === true));

  clearAllDemoRecords(storage);
  assert.equal(storage.getItem(`${DEMO_STORAGE_PREFIX}products`), null);
  assert.equal(JSON.parse(storage.getItem("ros_lang")), "hi");
});

test("order status and payment status are separate state machines", () => {
  const sample = initialOrders[1];
  const packed = transitionOrderState(sample, "Shipped");
  assert.equal(packed.orderStatus, "Shipped");
  assert.equal(packed.paymentStatus, sample.paymentStatus);

  const paid = transitionPaymentState(packed, "Paid");
  assert.equal(paid.paymentStatus, "Paid");
  assert.equal(paid.orderStatus, "Shipped");

  assert.throws(() => transitionOrderState(sample, "InvalidState"));
  assert.throws(() => transitionPaymentState(sample, "InvalidPayment"));
});

test("reserved vs available stock and deterministic INR calculations", () => {
  assert.equal(computeAvailableStock(8, 2), 6);
  assert.equal(computeAvailableStock(3, 10), 0);

  const orderTotals = computeOrderTotals([{ qty: 2, unitPrice: 1000, gstRate: 12 }], 0);
  assert.equal(orderTotals.subtotal, 2000);
  assert.equal(orderTotals.gstTotal, 240);
  assert.equal(orderTotals.grandTotal, 2240);

  const poTotals = computePurchaseDraftTotals(30, 1250, 12);
  assert.equal(poTotals.baseAmount, 37500);
  assert.equal(poTotals.gstAmount, 4500);
  assert.equal(poTotals.totalAmount, 42000);
});

test("R3 purchase draft requires authorized role and valid payload hash", () => {
  const draft = initialPurchases.find((p) => p.status === "Draft — Approval Required");
  assert.ok(draft);

  assert.equal(canRoleApproveTier("Salesman", "R3"), false);
  assert.equal(canRoleApproveTier("Store Owner", "R3"), true);

  const denied = approvePurchaseDraft(draft, "Salesman", "idem-test-1");
  assert.equal(denied.ok, false);

  const tampered = { ...draft, qty: draft.qty + 10 };
  const hashFail = approvePurchaseDraft(tampered, "Store Owner", "idem-test-2");
  assert.equal(hashFail.ok, false);

  const approved = approvePurchaseDraft(draft, "Store Owner", "idem-test-3");
  assert.equal(approved.ok, true);
  assert.equal(approved.record.status, "Approved (Queued — Demo)");
  assert.equal(approved.record.externalTransmission, "NOT_SENT_DEMO_ONLY");
  assert.ok(computeDemoPayloadHash({ a: 1 }).startsWith("demo-sha256-"));
  assert.notEqual(createStableId("ord"), createStableId("ord"));
});

test("Saathi router preserves 6 core agents and labels demo-scripted responses", () => {
  assert.deepEqual(
    CORE_AGENTS.map((a) => a.name),
    ["ARJUN", "MAYA", "NETRA", "CHANAKYA", "PHANTOM", "DHRUV"]
  );

  const res = routeQueryToAgent("Which items are low on stock?", {
    products: initialProducts,
    orders: initialOrders,
    purchases: initialPurchases
  });
  assert.equal(res.mode, "DEMO_SCRIPTED");
  assert.ok(res.sources.length > 0);
  assert.ok(res.proposedAction);
});
