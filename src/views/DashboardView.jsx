import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRetail } from "../context/RetailContext";
import { ActionCenter } from "../components/ActionCenter";
import { TrustComplianceBanner } from "../components/TrustComplianceBanner";
import { INDUSTRY_PACKS, computeAvailableStock, formatINR } from "../services/dataAdapter";
import {
  TrendingUp,
  AlertTriangle,
  ShoppingBag,
  Clock,
  ShieldCheck,
  ArrowRight,
  Layers,
  Bot,
  Plus
} from "lucide-react";

export const DashboardView = () => {
  const {
    products,
    orders,
    purchases,
    stores,
    activeIndustryPack,
    setActiveIndustryPack
  } = useRetail();
  const navigate = useNavigate();
  const [selectedPackNote, setSelectedPackNote] = useState(null);

  // Deterministic metrics computed directly from demo records
  const totalSales = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const attentionOrders = orders.filter(
    (o) => o.orderStatus === "Packing" || o.orderStatus === "Confirmed" || o.orderStatus === "Pending"
  );
  const lowStockItems = products.filter(
    (p) => computeAvailableStock(p.stockQty, p.reservedQty) <= p.lowStockThreshold
  );
  const overdueOrUnpaidOrders = orders.filter(
    (o) => o.paymentStatus === "Overdue" || o.paymentStatus === "Unpaid" || o.paymentStatus === "Authorized"
  );
  const pendingR3Drafts = purchases.filter((po) => po.status === "Draft — Approval Required");

  const expectedReceivables = overdueOrUnpaidOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <TrustComplianceBanner />

      {/* JOB 1 HEADER: OWNER COMMAND CENTRE */}
      <div
        className="card-panel"
        style={{
          borderLeft: "4px solid var(--primary)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <h1 className="h1-title">Owner Command Centre</h1>
              <span className="status-badge badge-warning">Demo Mode</span>
            </div>
            <p className="body-text" style={{ fontSize: "13px", marginTop: "4px" }}>
              Aapka poora business — sales, stock, orders, purchases, customers aur team — ek jagah. Every card below drills into demo records.
            </p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button type="button" onClick={() => navigate("/sales")} className="btn btn-primary btn-sm" style={{ gap: "6px" }}>
              <Plus size={14} /> New Sale (POS)
            </button>
            <button type="button" onClick={() => navigate("/orders")} className="btn btn-secondary btn-sm" style={{ gap: "6px" }}>
              <ShoppingBag size={14} /> Orders ({orders.length})
            </button>
            <button type="button" onClick={() => navigate("/ai")} className="btn btn-secondary btn-sm" style={{ gap: "6px" }}>
              <Bot size={14} /> Ask Saathi
            </button>
          </div>
        </div>
      </div>

      {/* 5 DRILL-DOWN METRIC CARDS */}
      <div className="grid-12">
        <button
          type="button"
          onClick={() => navigate("/orders")}
          className="col-3 card-panel card-hoverable"
          style={{ textAlign: "left", cursor: "pointer", borderLeft: "4px solid var(--success)" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Demo Sales (Today)
            </span>
            <TrendingUp size={16} color="var(--success)" />
          </div>
          <div className="kpi-text" style={{ fontSize: "24px", marginTop: "6px" }}>
            {formatINR(totalSales)}
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
            Across {orders.length} orders <ArrowRight size={12} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate("/orders")}
          className="col-3 card-panel card-hoverable"
          style={{ textAlign: "left", cursor: "pointer", borderLeft: "4px solid var(--info)" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Orders Needing Action
            </span>
            <ShoppingBag size={16} color="var(--info)" />
          </div>
          <div className="kpi-text" style={{ fontSize: "24px", marginTop: "6px", color: "var(--info)" }}>
            {attentionOrders.length} Orders
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
            {attentionOrders[0]?.orderNumber || "All clear"} <ArrowRight size={12} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate("/inventory")}
          className="col-3 card-panel card-hoverable"
          style={{ textAlign: "left", cursor: "pointer", borderLeft: "4px solid var(--warning)" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Low-Stock Items
            </span>
            <AlertTriangle size={16} color="var(--warning)" />
          </div>
          <div className="kpi-text" style={{ fontSize: "24px", marginTop: "6px", color: "var(--warning)" }}>
            {lowStockItems.length} SKUs
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
            {lowStockItems.map((i) => i.sku).join(", ") || "Healthy stock"} <ArrowRight size={12} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate("/purchases")}
          className="col-3 card-panel card-hoverable"
          style={{ textAlign: "left", cursor: "pointer", borderLeft: "4px solid var(--ai-accent)" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              R3 Approvals &amp; Dues
            </span>
            <ShieldCheck size={16} color="var(--ai-accent)" />
          </div>
          <div className="kpi-text" style={{ fontSize: "24px", marginTop: "6px", color: "var(--ai-accent)" }}>
            {pendingR3Drafts.length} Drafts
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
            Receivables pending: {formatINR(expectedReceivables)} <ArrowRight size={12} />
          </div>
        </button>
      </div>

      {/* OPERATIONAL QUEUES + RECEIVABLES */}
      <div className="grid-12">
        <div className="col-7">
          <ActionCenter />
        </div>

        <div className="col-5 card-panel" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-main)" }}>
                Expected &amp; Overdue Payments (Demo)
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                Tracked separately from fulfillment status
              </div>
            </div>
            <Clock size={16} color="var(--warning)" />
          </div>

          {overdueOrUnpaidOrders.length === 0 ? (
            <div style={{ fontSize: "12px", color: "var(--text-muted)", padding: "12px 0" }}>
              No pending or overdue payments in the current demo state.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {overdueOrUnpaidOrders.map((ord) => {
                const loc = stores.find((s) => s.id === ord.storeId);
                return (
                  <div
                    key={ord.id}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "var(--bg-elevated)",
                      border: "1px solid var(--border-color)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px"
                    }}
                  >
                    <div style={{ flex: "1 1 180px", minWidth: 0, overflowWrap: "anywhere" }}>
                      <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-main)" }}>
                        {ord.orderNumber} • {ord.customerName}
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                        {ord.channel} • {loc?.code || ord.storeId} • Order: {ord.orderStatus}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-main)" }}>
                        {formatINR(ord.totalAmount)}
                      </div>
                      <span className={`status-badge ${ord.paymentStatus === "Overdue" ? "badge-error" : "badge-warning"}`}>
                        {ord.paymentStatus}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <button type="button" onClick={() => navigate("/orders")} className="btn btn-secondary btn-sm" style={{ alignSelf: "flex-start" }}>
            Open Order-to-Fulfillment <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* ADAPTIVE BUSINESS OS: EXPLORE BUSINESS TYPES */}
      <div className="card-panel" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Layers size={18} color="var(--primary)" />
            <div>
              <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-main)" }}>
                Explore Business Types (Adaptive Pack Architecture)
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                Shared core (identity, approvals, ledger, documents). Retail/Omnichannel is the active demo pack; other verticals are Planned or Concept.
              </div>
            </div>
          </div>
        </div>

        <div className="grid-12">
          {INDUSTRY_PACKS.map((pack) => {
            const isActive = pack.id === activeIndustryPack && pack.status === "ACTIVE_DEMO";
            return (
              <div
                key={pack.id}
                onClick={() => {
                  if (pack.status === "ACTIVE_DEMO") {
                    setActiveIndustryPack(pack.id);
                    setSelectedPackNote(null);
                  } else {
                    setSelectedPackNote(`${pack.name} is currently ${pack.statusLabel} — not yet implemented as a live workspace module.`);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (pack.status === "ACTIVE_DEMO") {
                      setActiveIndustryPack(pack.id);
                      setSelectedPackNote(null);
                    } else {
                      setSelectedPackNote(`${pack.name} is currently ${pack.statusLabel} — not yet implemented as a live workspace module.`);
                    }
                  }
                }}
                className="col-4"
                style={{
                  padding: "12px 14px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--bg-elevated)",
                  border: isActive ? "1px solid var(--primary)" : "1px solid var(--border-color)",
                  cursor: "pointer"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-main)" }}>{pack.name}</span>
                  <span className={`status-badge ${pack.status === "ACTIVE_DEMO" ? "badge-success" : "badge-muted"}`}>
                    {pack.statusLabel}
                  </span>
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>
                  {pack.summary}
                </div>
              </div>
            );
          })}
        </div>

        {selectedPackNote && (
          <div style={{ fontSize: "12px", color: "var(--warning)", padding: "8px 12px", borderRadius: "var(--radius-xs)", backgroundColor: "rgba(245, 158, 11, 0.1)" }}>
            {selectedPackNote}
          </div>
        )}
      </div>
    </div>
  );
};
