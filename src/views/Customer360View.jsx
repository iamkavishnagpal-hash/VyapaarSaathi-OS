import React, { useState } from "react";
import { useRetail } from "../context/RetailContext";
import { Users, MessageSquare, ShoppingBag, Store, Calendar, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { formatINR } from "../services/dataAdapter.js";

export const Customer360View = () => {
  const { customers, orders = [], addToast } = useRetail();

  const [selectedCustId, setSelectedCustId] = useState(customers[0]?.id || "cust-1");

  const activeCust = customers.find((c) => c.id === selectedCustId) || customers[0];
  const customerOrders = orders.filter((o) => o.customerName === activeCust?.name);
  const latestOrder = customerOrders[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="h1-title">Customer 360 CRM & Retention Engine</h1>
          <p className="body-text" style={{ fontSize: "13px" }}>
            Unified customer profiles connecting offline store billing, WhatsApp chat history, and online orders
          </p>
        </div>
      </div>

      <div className="grid-12">
        
        {/* CUSTOMERS LIST */}
        <div className="col-4 card-panel" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontSize: "14px", fontWeight: "800", color: "var(--text-main)" }}>Customer Roster</div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "560px", overflowY: "auto" }}>
            {customers.map((c) => {
              const isSel = c.id === selectedCustId;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCustId(c.id)}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "var(--radius-xs)",
                    backgroundColor: isSel ? "var(--primary-subtle)" : "var(--bg-elevated)",
                    border: isSel ? "1px solid var(--primary)" : "1px solid var(--border-color)",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-main)" }}>{c.name}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{c.phone} • {c.totalOrders} Orders</div>
                  </div>
                  <span className={`status-badge ${c.tier === "VIP" ? "badge-primary" : "badge-muted"}`}>
                    {c.tier}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CUSTOMER 360 DETAILS & RETENTION */}
        <div className="col-8 card-panel" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* PROFILE HEADER */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px" }}>
            <div>
              <div style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-main)" }}>{activeCust?.name}</div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Phone: {activeCust?.phone} • Email: {activeCust?.email}</div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>Lifetime Spend</div>
              <div style={{ fontSize: "18px", fontWeight: "800", color: "var(--primary)" }}>
                {formatINR(Number.isFinite(Number(activeCust?.totalSpend)) ? Number(activeCust.totalSpend) : 0)}
              </div>
            </div>
          </div>

          {/* AI RETENTION ENGINE SUGGESTION */}
          <div className="card-panel" style={{ borderLeft: "5px solid var(--ai-accent)", backgroundColor: "var(--bg-elevated)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Sparkles size={16} color="var(--ai-accent)" />
                  <span style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-main)" }}>AI Customer Retention Insight</span>
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
                  {latestOrder
                    ? `Latest demo order ${latestOrder.orderNumber} (${latestOrder.channel}) included ${latestOrder.items?.[0]?.title || "Northstar Streetwear items"} — ${latestOrder.orderStatus} / ${latestOrder.paymentStatus}.`
                    : "No recorded demo orders yet for this customer in the Northstar Streetwear workspace."}
                </div>
              </div>

              <button
                type="button"
                onClick={() => addToast(`Sent personalized WhatsApp reorder reminder to ${activeCust?.name}`, "success")}
                className="btn btn-ai btn-sm"
                style={{ gap: "4px" }}
              >
                <span>Send WhatsApp Reorder</span>
                <MessageSquare size={12} />
              </button>
            </div>
          </div>

          {/* MULTI-CHANNEL TIMELINE */}
          <div>
            <div style={{ fontSize: "14px", fontWeight: "800", color: "var(--text-main)", marginBottom: "10px" }}>
              Multi-Channel Interaction History
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {customerOrders.length === 0 ? (
                <div
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-xs)",
                    backgroundColor: "var(--bg-elevated)",
                    border: "1px solid var(--border-color)",
                    fontSize: "12px",
                    color: "var(--text-muted)"
                  }}
                >
                  No recorded demo orders for {activeCust?.name || "this customer"} yet.
                </div>
              ) : (
                customerOrders.map((ord) => (
                  <div
                    key={ord.id}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "var(--radius-xs)",
                      backgroundColor: "var(--bg-elevated)",
                      border: "1px solid var(--border-color)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-main)" }}>
                        Order {ord.orderNumber} — {ord.items?.map((i) => `${i.title} x${i.qty}`).join(", ") || `${ord.itemCount || 1} item(s)`} ({formatINR(ord.totalAmount)})
                      </div>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "2px" }}>
                        {ord.date} • {ord.paymentMethod} • {ord.orderStatus} ({ord.paymentStatus})
                      </div>
                    </div>
                    <span className="status-badge badge-primary">{ord.channel}</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
