import React, { useState } from "react";
import { useRetail } from "../context/RetailContext";
import { ORDER_STATES, PAYMENT_STATES, formatINR } from "../services/dataAdapter";
import { TrustComplianceBanner } from "../components/TrustComplianceBanner";

export const OrderCenterView = () => {
  const { orders, stores, updateOrderStatus, updatePaymentStatus } = useRetail();

  const [activeChannelFilter, setActiveChannelFilter] = useState("All");
  const [activeOrderFilter, setActiveOrderFilter] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(orders[1]?.id || orders[0]?.id || null);

  const channelsList = ["All", "Walk-in POS", "Web Storefront", "WhatsApp Order"];
  const statusList = ["All", ...ORDER_STATES];

  const filteredOrders = orders.filter((o) => {
    const channelMatch = activeChannelFilter === "All" || o.channel === activeChannelFilter;
    const statusMatch = activeOrderFilter === "All" || o.orderStatus === activeOrderFilter;
    return channelMatch && statusMatch;
  });

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || filteredOrders[0] || null;
  const selectedStore = selectedOrder ? stores.find((s) => s.id === selectedOrder.storeId) : null;

  const paymentBadgeClass = (status) => {
    if (status === "Paid") return "badge-success";
    if (status === "Overdue") return "badge-error";
    if (status === "Authorized") return "badge-primary";
    return "badge-warning";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <TrustComplianceBanner />

      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <h1 className="h1-title">Order-to-Fulfillment</h1>
          <span className="status-badge badge-warning">Demo Data</span>
        </div>
        <p className="body-text" style={{ fontSize: "13px", marginTop: "4px" }}>
          Separate order fulfillment state and payment state machines with channel source, location, and inventory reservation tracking.
        </p>
      </div>

      {/* CHANNEL & ORDER STATUS FILTERS */}
      <div className="card-panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {channelsList.map((ch) => (
            <button
              type="button"
              key={ch}
              onClick={() => setActiveChannelFilter(ch)}
              className={`btn btn-sm ${activeChannelFilter === ch ? "btn-primary" : "btn-secondary"}`}
            >
              {ch}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {statusList.map((st) => (
            <button
              type="button"
              key={st}
              onClick={() => setActiveOrderFilter(st)}
              className={`btn btn-sm ${activeOrderFilter === st ? "btn-primary" : "btn-secondary"}`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-12">
        {/* ORDERS TABLE */}
        <div className="col-7 table-container">
          <table className="business-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Channel &amp; Location</th>
                <th>Total</th>
                <th>Fulfillment</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", color: "var(--text-muted)", padding: "24px" }}>
                    No demo orders match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => {
                  const loc = stores.find((s) => s.id === o.storeId);
                  const isSelected = selectedOrder?.id === o.id;
                  return (
                    <tr
                      key={o.id}
                      onClick={() => setSelectedOrderId(o.id)}
                      style={{
                        cursor: "pointer",
                        backgroundColor: isSelected ? "var(--bg-elevated)" : "transparent"
                      }}
                    >
                      <td>
                        <div style={{ fontWeight: "700", fontFamily: "var(--font-mono)" }}>{o.orderNumber}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{o.customerName}</div>
                      </td>
                      <td>
                        <div style={{ fontSize: "12px", fontWeight: "600" }}>{o.channel}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{loc?.name || o.storeId}</div>
                      </td>
                      <td style={{ fontWeight: "700" }}>{formatINR(o.totalAmount)}</td>
                      <td>
                        <span className="status-badge badge-primary">{o.orderStatus}</span>
                      </td>
                      <td>
                        <span className={`status-badge ${paymentBadgeClass(o.paymentStatus)}`}>{o.paymentStatus}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ORDER DETAIL & STATE MACHINE PANEL */}
        <div className="col-5 card-panel" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {!selectedOrder ? (
            <div style={{ color: "var(--text-muted)", fontSize: "13px" }}>Select an order to inspect details.</div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
                    Selected Demo Order
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: "800", fontFamily: "var(--font-mono)" }}>
                    {selectedOrder.orderNumber}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                    {selectedOrder.customerName} • {selectedOrder.channel}
                  </div>
                </div>
                <span className="status-badge badge-muted">{selectedStore?.code || selectedOrder.storeId}</span>
              </div>

              <div style={{ padding: "10px 12px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border-color)", fontSize: "12px" }}>
                <div><strong>Location:</strong> {selectedStore?.name || selectedOrder.storeId}</div>
                <div style={{ marginTop: "4px" }}><strong>Inventory Reservation:</strong> {selectedOrder.reservationStatus || "Reserved"}</div>
                <div style={{ marginTop: "4px" }}><strong>Payment Method:</strong> {selectedOrder.paymentMethod}</div>
              </div>

              <div>
                <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "6px" }}>
                  Line Items
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {(selectedOrder.items || []).map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "12px",
                        padding: "8px 10px",
                        borderRadius: "var(--radius-xs)",
                        backgroundColor: "var(--bg-elevated)"
                      }}
                    >
                      <span>{item.qty}x {item.title}</span>
                      <strong>{formatINR(item.qty * item.unitPrice)}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", borderTop: "1px solid var(--border-color)", paddingTop: "12px" }}>
                <div>
                  <label htmlFor="order-status-select" style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                    Fulfillment Status
                  </label>
                  <select
                    id="order-status-select"
                    className="input-field"
                    value={selectedOrder.orderStatus}
                    onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                  >
                    {ORDER_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="payment-status-select" style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                    Payment Status
                  </label>
                  <select
                    id="payment-status-select"
                    className="input-field"
                    value={selectedOrder.paymentStatus}
                    onChange={(e) => updatePaymentStatus(selectedOrder.id, e.target.value)}
                  >
                    {PAYMENT_STATES.map((pst) => (
                      <option key={pst} value={pst}>{pst}</option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
