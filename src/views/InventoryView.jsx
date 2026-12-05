import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRetail } from "../context/RetailContext";
import { TrustComplianceBanner } from "../components/TrustComplianceBanner";
import { computeAvailableStock } from "../services/dataAdapter";
import { Plus, Minus, AlertTriangle } from "lucide-react";

export const InventoryView = () => {
  const { products, stores, adjustStock } = useRetail();
  const navigate = useNavigate();

  const [selectedLocation, setSelectedLocation] = useState("ALL");
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || null);

  const getLocCounts = (product) => {
    if (selectedLocation === "ALL") {
      const onHand = Number(product.stockQty) || 0;
      const reserved = Number(product.reservedQty) || 0;
      return {
        onHand,
        reserved,
        available: computeAvailableStock(onHand, reserved),
        inTransit: Number(product.inTransitQty) || 0,
        damaged: Number(product.damagedQty) || 0
      };
    }
    const loc = product.locationStock?.[selectedLocation] || { onHand: 0, reserved: 0, inTransit: 0, damaged: 0 };
    return {
      onHand: loc.onHand,
      reserved: loc.reserved,
      available: computeAvailableStock(loc.onHand, loc.reserved),
      inTransit: loc.inTransit,
      damaged: loc.damaged
    };
  };

  const totals = products.reduce(
    (acc, p) => {
      const c = getLocCounts(p);
      acc.onHand += c.onHand;
      acc.reserved += c.reserved;
      acc.available += c.available;
      acc.inTransit += c.inTransit;
      acc.damaged += c.damaged;
      return acc;
    },
    { onHand: 0, reserved: 0, available: 0, inTransit: 0, damaged: 0 }
  );

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0] || null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <TrustComplianceBanner />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <h1 className="h1-title">Inventory by Location</h1>
            <span className="status-badge badge-warning">Demo Data</span>
          </div>
          <p className="body-text" style={{ fontSize: "13px", marginTop: "4px" }}>
            On-hand, reserved, available, in-transit, damaged counts, movement history, and low-stock thresholds.
          </p>
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setSelectedLocation("ALL")}
            className={`btn btn-sm ${selectedLocation === "ALL" ? "btn-primary" : "btn-secondary"}`}
          >
            All Locations
          </button>
          {stores.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => setSelectedLocation(s.id)}
              className={`btn btn-sm ${selectedLocation === s.id ? "btn-primary" : "btn-secondary"}`}
            >
              {s.code}
            </button>
          ))}
        </div>
      </div>

      {/* INVENTORY SUMMARY CARDS */}
      <div className="grid-12">
        {[
          { label: "On-Hand", value: totals.onHand, color: "var(--text-main)" },
          { label: "Reserved", value: totals.reserved, color: "var(--primary)" },
          { label: "Available", value: totals.available, color: "var(--success)" },
          { label: "In-Transit", value: totals.inTransit, color: "var(--info)" },
          { label: "Damaged", value: totals.damaged, color: "var(--error)" }
        ].map((item) => (
          <div key={item.label} className="col-2 card-panel" style={{ padding: "12px 14px" }}>
            <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>{item.label}</div>
            <div style={{ fontSize: "20px", fontWeight: "800", color: item.color, marginTop: "2px" }}>{item.value} units</div>
          </div>
        ))}
      </div>

      <div className="grid-12">
        <div className="col-8 table-container">
          <table className="business-table">
            <thead>
              <tr>
                <th>SKU &amp; Product</th>
                <th>On-Hand</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>In-Transit / Damaged</th>
                <th>Threshold</th>
                <th>Adjust</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const counts = getLocCounts(p);
                const isLow = selectedLocation === "ALL" && counts.available <= p.lowStockThreshold;
                return (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedProductId(p.id)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: selectedProduct?.id === p.id ? "var(--bg-elevated)" : "transparent"
                    }}
                  >
                    <td>
                      <div
                        style={{ fontWeight: "700", color: "var(--text-main)" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/products/${p.id}`);
                        }}
                      >
                        {p.title}
                      </div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)" }}>{p.sku}</div>
                    </td>
                    <td style={{ fontWeight: "700" }}>{counts.onHand}</td>
                    <td style={{ color: "var(--primary)", fontWeight: "700" }}>{counts.reserved}</td>
                    <td style={{ color: "var(--success)", fontWeight: "800" }}>{counts.available}</td>
                    <td style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                      {counts.inTransit} in transit / {counts.damaged} damaged
                    </td>
                    <td>
                      {isLow ? (
                        <span className="status-badge badge-warning" style={{ gap: "4px" }}>
                          <AlertTriangle size={12} /> Below {p.lowStockThreshold}
                        </span>
                      ) : (
                        <span className="status-badge badge-muted">Min {p.lowStockThreshold}</span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            adjustStock(p.id, -1, "Demo manual decrement");
                          }}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: "4px 8px" }}
                          aria-label={`Decrease stock for ${p.sku}`}
                        >
                          <Minus size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            adjustStock(p.id, 1, "Demo manual increment");
                          }}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: "4px 8px" }}
                          aria-label={`Increase stock for ${p.sku}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* STOCK MOVEMENT HISTORY PANEL */}
        <div className="col-4 card-panel" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Stock Movement History
            </div>
            <div style={{ fontSize: "15px", fontWeight: "800", marginTop: "2px" }}>
              {selectedProduct ? `${selectedProduct.sku} — ${selectedProduct.title}` : "Select a SKU"}
            </div>
          </div>

          {selectedProduct && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {(selectedProduct.timeline || []).map((ev, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "10px",
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: "var(--bg-elevated)",
                    border: "1px solid var(--border-color)",
                    fontSize: "12px"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700" }}>
                    <span>{ev.type}</span>
                    <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "11px" }}>{ev.date}</span>
                  </div>
                  <div style={{ color: "var(--text-secondary)", marginTop: "4px" }}>{ev.note}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
