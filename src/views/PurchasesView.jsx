import React from "react";
import { useRetail } from "../context/RetailContext";
import { TrustComplianceBanner } from "../components/TrustComplianceBanner";
import { canRoleApproveTier, computeAvailableStock, formatINR } from "../services/dataAdapter";
import { ShieldCheck, AlertTriangle, Plus, Lock } from "lucide-react";

export const PurchasesView = () => {
  const { products, purchases, role, createPurchaseDraft, approvePurchaseOrder } = useRetail();

  const lowStockProducts = products.filter(
    (p) => computeAvailableStock(p.stockQty, p.reservedQty) <= p.lowStockThreshold
  );
  const pendingDrafts = purchases.filter((po) => po.status === "Draft — Approval Required");
  const canApproveR3 = canRoleApproveTier(role, "R3");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <TrustComplianceBanner />

      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <h1 className="h1-title">Purchase Suggestions &amp; R3 Approval Gate</h1>
          <span className="status-badge badge-warning">Demo Data</span>
        </div>
        <p className="body-text" style={{ fontSize: "13px", marginTop: "4px" }}>
          Every replenishment order starts as a draft with source evidence and remains blocked until an authorized human approves (R3 policy). No supplier PO is transmitted externally in Demo Mode.
        </p>
      </div>

      {/* LOW-STOCK SUGGESTION CARDS */}
      <div className="card-panel" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: "14px", fontWeight: "700" }}>
            Replenishment Suggestions from Low-Stock Rules ({lowStockProducts.length})
          </div>
          <span className="status-badge badge-muted">Deterministic Threshold Check</span>
        </div>

        <div className="grid-12">
          {lowStockProducts.map((prod) => {
            const avail = computeAvailableStock(prod.stockQty, prod.reservedQty);
            const alreadyDrafted = pendingDrafts.some((d) => d.sku === prod.sku);
            return (
              <div
                key={prod.id}
                className="col-6"
                style={{
                  padding: "14px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--border-color)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px"
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <AlertTriangle size={14} color="var(--warning)" />
                    <strong style={{ fontSize: "13px" }}>{prod.title}</strong>
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px" }}>
                    Available: <strong>{avail}</strong> (Threshold: {prod.lowStockThreshold}) • Suggested Qty: <strong>{prod.reorderQty}</strong>
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                    Supplier: {prod.supplierName || "Northstar Partner Mill (Demo)"}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={alreadyDrafted}
                  onClick={() =>
                    createPurchaseDraft({
                      supplier: prod.supplierName || "Northstar Partner Mill (Demo)",
                      sku: prod.sku,
                      productTitle: prod.title,
                      qty: prod.reorderQty,
                      unitCost: prod.costPrice,
                      gstRate: prod.gstRate,
                      reason: `Available stock (${avail}) <= threshold (${prod.lowStockThreshold})`
                    })
                  }
                  className={`btn btn-sm ${alreadyDrafted ? "btn-secondary" : "btn-primary"}`}
                  style={{ gap: "6px", whiteSpace: "nowrap" }}
                >
                  <Plus size={14} />
                  {alreadyDrafted ? "Draft Queued" : "Prepare R3 Draft"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* PURCHASE DRAFTS & APPROVAL TABLE */}
      <div className="table-container">
        <table className="business-table">
          <thead>
            <tr>
              <th>PO &amp; Risk</th>
              <th>Item &amp; Reason Stock Is Low</th>
              <th>Supplier</th>
              <th>Qty &amp; Draft Total</th>
              <th>Status</th>
              <th>Human Approval</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((po) => {
              const isDraft = po.status === "Draft — Approval Required";
              return (
                <tr key={po.id}>
                  <td>
                    <div style={{ fontFamily: "var(--font-mono)", fontWeight: "700" }}>{po.poNumber}</div>
                    <span className="status-badge badge-primary" style={{ marginTop: "4px" }}>
                      {po.riskTier || "R3"} Gate
                    </span>
                  </td>
                  <td style={{ maxWidth: "280px" }}>
                    <div style={{ fontWeight: "700" }}>{po.productTitle} ({po.sku})</div>
                    <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "2px" }}>{po.reason}</div>
                    {po.payloadHash && (
                      <div style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginTop: "2px" }}>
                        Hash: {po.payloadHash}
                      </div>
                    )}
                  </td>
                  <td style={{ fontSize: "12px" }}>{po.supplier}</td>
                  <td>
                    <div style={{ fontWeight: "700" }}>{formatINR(po.totalAmount)}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                      {po.qty} units (incl. {po.gstRate}% GST)
                    </div>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        po.status === "Received"
                          ? "badge-success"
                          : isDraft
                          ? "badge-warning"
                          : "badge-primary"
                      }`}
                    >
                      {po.status}
                    </span>
                  </td>
                  <td>
                    {isDraft ? (
                      canApproveR3 ? (
                        <button
                          type="button"
                          onClick={() => approvePurchaseOrder(po.id)}
                          className="btn btn-primary btn-sm"
                          style={{ gap: "6px" }}
                        >
                          <ShieldCheck size={14} /> Approve Draft
                        </button>
                      ) : (
                        <span className="status-badge badge-error" style={{ gap: "4px" }}>
                          <Lock size={12} /> Role "{role}" Cannot Approve R3
                        </span>
                      )
                    ) : (
                      <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>
                        {po.approvedByRole ? `Approved by ${po.approvedByRole}` : "Completed"}
                        {po.externalTransmission === "NOT_SENT_DEMO_ONLY" && (
                          <div style={{ color: "var(--text-muted)" }}>Demo only — not sent to supplier</div>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
