import React, { useMemo, useRef, useState } from "react";
import { CheckCircle2, Minus, Plus, Search, ShieldCheck, Trash2 } from "lucide-react";
import {
  NORTHSTAR_CHANNELS,
  NORTHSTAR_ORDERS,
  NORTHSTAR_PRODUCTS,
  NORTHSTAR_PURCHASE_DRAFT
} from "../data/siteContent.js";

const MODULE_TABS = [
  { id: "overview", label: "Overview", short: "⌂" },
  { id: "pos", label: "POS & Billing", short: "₹" },
  { id: "products", label: "Product Catalog", short: "▦", sideLabel: "Products" },
  { id: "inventory", label: "Inventory", short: "□" },
  { id: "orders", label: "Orders", short: "≡" },
  { id: "purchases", label: "Purchases", short: "↗" },
  { id: "finance", label: "Analytics", short: "⌁" },
  { id: "channels", label: "Channels", short: "⇄" }
];

const formatRupee = (n) => `₹${Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function ScreenTop({ crumb, title, badge = "DEMO DATA" }) {
  return (
    <div className="screen-top">
      <div>
        <small>{crumb}</small>
        <h3>{title}</h3>
      </div>
      <span className="screen-badge">{badge}</span>
    </div>
  );
}

function MetricCard({ label, value, sub }) {
  return (
    <div className="metric">
      <small>{label}</small>
      <b className="tabular-nums">{value}</b>
      {sub ? <em>{sub}</em> : null}
    </div>
  );
}

export const ProductModuleExplorer = () => {
  const [activeModule, setActiveModule] = useState("overview");
  const [cart, setCart] = useState({});
  const [posQuery, setPosQuery] = useState("");
  const [demoCheckoutTotal, setDemoCheckoutTotal] = useState(null);
  const [r3Decision, setR3Decision] = useState("pending");
  const tabRefs = useRef([]);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([sku, qty]) => {
        const product = NORTHSTAR_PRODUCTS.find((p) => p.sku === sku);
        return product ? { ...product, qty } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const itemCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.qty, 0), [cartItems]);
  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0), [cartItems]);
  const estimatedTax = subtotal * 0.18;
  const grandTotal = subtotal * 1.18;

  const filteredPosProducts = useMemo(() => {
    const q = posQuery.trim().toLowerCase();
    if (!q) return NORTHSTAR_PRODUCTS.slice(0, 4);
    return NORTHSTAR_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [posQuery]);

  const updateCart = (sku, delta) => {
    setDemoCheckoutTotal(null);
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[sku] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[sku];
        return copy;
      }
      return { ...prev, [sku]: nextQty };
    });
  };

  const resetCart = () => {
    setCart({});
    setDemoCheckoutTotal(null);
  };

  const handleTabKeyDown = (event, idx) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIdx =
      event.key === "ArrowRight"
        ? (idx + 1) % MODULE_TABS.length
        : (idx - 1 + MODULE_TABS.length) % MODULE_TABS.length;
    setActiveModule(MODULE_TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section className="section product-section" id="product" aria-labelledby="product-explorer-heading">
      <div className="section-head">
        <div>
          <div className="eyebrow">THE PRODUCT — NOT JUST A PROMISE</div>
          <h2 className="section-title" id="product-explorer-heading">
            Dekho software mein <em>kya-kya hota hai.</em>
          </h2>
        </div>
        <p className="section-intro">
          Neeche product ke real demo records par based screens explore karo. Tab change karo, POS mein item add karo, stock aur order details dekho.
        </p>
      </div>

      <div className="product-tabs" id="productTabs" role="tablist" aria-label="Product modules">
        {MODULE_TABS.map((tab, idx) => {
          const isSelected = activeModule === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`module-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls="productScreen"
              tabIndex={isSelected ? 0 : -1}
              className={isSelected ? "active" : ""}
              onClick={() => setActiveModule(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="product-window">
        <aside className="product-side" aria-label="Workspace navigation">
          <div className="side-brand">
            <i>V</i>
            <b>VyapaarSaathi</b>
          </div>
          <small>BUSINESS</small>
          {MODULE_TABS.map((tab) => {
            const isSelected = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-short={tab.short}
                aria-pressed={isSelected}
                aria-label={tab.label}
                className={isSelected ? "active" : ""}
                onClick={() => setActiveModule(tab.id)}
              >
                {tab.short} &nbsp;{tab.sideLabel || tab.label}
              </button>
            );
          })}
        </aside>

        <div
          className="product-main"
          id="productScreen"
          role="tabpanel"
          aria-labelledby={`module-tab-${activeModule}`}
        >
          {activeModule === "overview" && (
            <>
              <ScreenTop crumb="WORKSPACE / OWNER VIEW" title="Good morning, Northstar" />
              <div className="metric-row">
                <MetricCard label="GROSS SALES VALUE" value="₹21,994" sub="Current demo period" />
                <MetricCard label="AVERAGE ORDER VALUE" value="₹7,331" sub="3 transactions" />
                <MetricCard label="AVAILABLE STOCK" value="104 units" sub="Across demo locations" />
                <MetricCard label="LOW-STOCK ITEMS" value="2 items" sub="Review suggestions" />
              </div>
              <div className="widget-row">
                <div className="widget">
                  <div className="widget-title">
                    Recent orders{" "}
                    <button
                      type="button"
                      onClick={() => setActiveModule("orders")}
                      style={{
                        border: 0,
                        background: "transparent",
                        padding: 0,
                        font: "8px var(--mono, monospace)",
                        color: "#315f3d",
                        cursor: "pointer"
                      }}
                    >
                      VIEW ALL →
                    </button>
                  </div>
                  {NORTHSTAR_ORDERS.map((o) => (
                    <div className="order-line" key={o.id}>
                      <b>{o.id}</b>
                      <span className="tabular-nums">{o.total}</span>
                      <small>
                        {o.customer} · {o.channel}
                      </small>
                      <em>
                        {o.fulfil} / {o.payment}
                      </em>
                    </div>
                  ))}
                </div>
                <div className="widget">
                  <div className="widget-title">
                    Needs attention <small>2 ITEMS</small>
                  </div>
                  <div className="attention">
                    <b>Hoodie below threshold</b>
                    <small>6 available · Threshold 12</small>
                  </div>
                  <div className="attention">
                    <b>Sneakers below threshold</b>
                    <small>4 available · Threshold 8</small>
                  </div>
                  <div className="screen-foot">Demo workspace · Browser-local data</div>
                </div>
              </div>
            </>
          )}

          {activeModule === "pos" && (
            <>
              <ScreenTop crumb="SALES / POINT OF SALE" title="New Sale" badge="DEMO MODE" />
              <div className="pos-layout">
                <div className="pos-products">
                  <label
                    className="search-box"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "#fffdf8"
                    }}
                  >
                    <Search size={13} aria-hidden="true" style={{ color: "#6d7169", flexShrink: 0 }} />
                    <input
                      type="search"
                      value={posQuery}
                      onChange={(e) => setPosQuery(e.target.value)}
                      placeholder="Search product or scan barcode (e.g. NS-HD-001)"
                      aria-label="Search product or scan barcode"
                      style={{
                        border: 0,
                        outline: "none",
                        background: "transparent",
                        width: "100%",
                        font: "inherit",
                        color: "var(--ink, #171b17)"
                      }}
                    />
                  </label>

                  {filteredPosProducts.length === 0 ? (
                    <div className="cart-empty" style={{ minHeight: "140px" }}>
                      No matching Northstar demo product for “{posQuery}”.
                    </div>
                  ) : (
                    filteredPosProducts.map((p) => (
                      <div className="pos-item" key={p.sku}>
                        <div className="pos-thumb">{p.category === "Apparel" ? "AP" : "FW"}</div>
                        <span>
                          <b>{p.name}</b>
                          <small>
                            {p.sku} · {p.available} avail
                          </small>
                        </span>
                        <strong className="tabular-nums">{formatRupee(p.price)}</strong>
                        <button
                          type="button"
                          aria-label={`Add ${p.name} to bill`}
                          onClick={() => updateCart(p.sku, 1)}
                        >
                          ADD +
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="cart">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <b>Current Bill</b>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <small style={{ color: "#6d7169" }}>{itemCount} items</small>
                      {itemCount > 0 && (
                        <button
                          type="button"
                          onClick={resetCart}
                          aria-label="Clear bill"
                          style={{
                            border: "1px solid #e0ddd3",
                            background: "#faf7ef",
                            borderRadius: "3px",
                            padding: "4px 7px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "9px",
                            color: "#6f4a32"
                          }}
                        >
                          <Trash2 size={10} aria-hidden="true" /> Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {cartItems.length === 0 ? (
                    <div className="cart-empty">Add an item to begin billing</div>
                  ) : (
                    <div style={{ flex: 1 }}>
                      {cartItems.map((item) => (
                        <div className="cart-row" key={item.sku}>
                          <span style={{ flex: 1, minWidth: 0 }}>
                            {item.name} × {item.qty}
                          </span>
                          <div style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => updateCart(item.sku, -1)}
                              style={{
                                minWidth: "28px",
                                minHeight: "28px",
                                border: "1px solid #d6e2d4",
                                background: "#f7faf4",
                                borderRadius: "3px",
                                display: "grid",
                                placeItems: "center",
                                color: "#315f3d"
                              }}
                            >
                              <Minus size={11} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => updateCart(item.sku, 1)}
                              style={{
                                minWidth: "28px",
                                minHeight: "28px",
                                border: "1px solid #d6e2d4",
                                background: "#f7faf4",
                                borderRadius: "3px",
                                display: "grid",
                                placeItems: "center",
                                color: "#315f3d"
                              }}
                            >
                              <Plus size={11} aria-hidden="true" />
                            </button>
                          </div>
                          <b className="tabular-nums">{formatRupee(item.price * item.qty)}</b>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="cart-total">
                    <span>Subtotal</span>
                    <b className="tabular-nums">{formatRupee(subtotal)}</b>
                  </div>
                  <div className="cart-total">
                    <span>Estimated tax (18%)</span>
                    <b className="tabular-nums">{formatRupee(estimatedTax)}</b>
                  </div>
                  <div className="cart-total grand">
                    <span>Grand total</span>
                    <b className="tabular-nums">{formatRupee(grandTotal)}</b>
                  </div>

                  <button
                    type="button"
                    className="cart-action"
                    disabled={itemCount === 0}
                    onClick={() => setDemoCheckoutTotal(grandTotal)}
                  >
                    CONTINUE TO PAYMENT · DEMO
                  </button>

                  {demoCheckoutTotal !== null && (
                    <div
                      role="status"
                      aria-live="polite"
                      style={{
                        marginTop: "10px",
                        padding: "10px",
                        background: "#edf4eb",
                        border: "1px solid #c7d8c3",
                        borderRadius: "4px",
                        fontSize: "10px",
                        color: "#254c35",
                        lineHeight: 1.5
                      }}
                    >
                      <strong style={{ display: "block", marginBottom: "3px" }}>
                        Demo bill prepared ({formatRupee(demoCheckoutTotal)})
                      </strong>
                      Payment gateway &amp; live GST filing are not connected in demo mode.{" "}
                      <button
                        type="button"
                        onClick={resetCart}
                        style={{
                          border: 0,
                          background: "transparent",
                          padding: 0,
                          color: "#8f4a2b",
                          fontWeight: 700,
                          textDecoration: "underline"
                        }}
                      >
                        Reset demo bill
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="screen-foot">
                Counter interface preview. Payment settlement is not connected in this demo.
              </div>
            </>
          )}

          {activeModule === "products" && (
            <>
              <ScreenTop crumb="CATALOG / PRODUCT IDENTITY" title="Product Catalog" />
              <div className="screen-foot" style={{ border: 0, margin: "0 0 12px", padding: 0 }}>
                5 demo product records · SKU · Code 128 barcode · category · cost · selling price · identity health
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>PRODUCT</th>
                      <th>SKU</th>
                      <th>CATEGORY</th>
                      <th>SELLING PRICE</th>
                      <th>ON-HAND</th>
                      <th>IDENTITY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NORTHSTAR_PRODUCTS.map((p) => (
                      <tr key={p.sku}>
                        <td>
                          <b>{p.name}</b>
                        </td>
                        <td>{p.sku}</td>
                        <td>{p.category}</td>
                        <td className="money tabular-nums">{formatRupee(p.price)}</td>
                        <td>{p.on} units</td>
                        <td>
                          <span className={`status ${p.health === "86%" ? "warn" : "good"}`}>
                            {p.health} health
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeModule === "inventory" && (
            <>
              <ScreenTop crumb="OPERATIONS / STOCK CONTROL" title="Inventory by Location" />
              <div className="metric-row">
                <MetricCard label="ON-HAND" value="116 units" sub="Total" />
                <MetricCard label="RESERVED" value="12 units" sub="Allocated" />
                <MetricCard label="AVAILABLE" value="104 units" sub="Ready to sell" />
                <MetricCard label="IN-TRANSIT" value="32 units" sub="Moving stock" />
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>PRODUCT / SKU</th>
                      <th>ON-HAND</th>
                      <th>RESERVED</th>
                      <th>AVAILABLE</th>
                      <th>THRESHOLD</th>
                      <th>POSITION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NORTHSTAR_PRODUCTS.map((p) => (
                      <tr key={p.sku}>
                        <td>
                          <b>{p.name}</b>
                          <small style={{ display: "block", color: "#6d7169", marginTop: "3px" }}>{p.sku}</small>
                        </td>
                        <td className="tabular-nums">{p.on}</td>
                        <td className="tabular-nums">{p.res}</td>
                        <td className="money tabular-nums">{p.available}</td>
                        <td className="tabular-nums">{p.threshold}</td>
                        <td>
                          <span className={`status ${p.available < p.threshold ? "warn" : "good"}`}>
                            {p.available < p.threshold ? "LOW STOCK" : "HEALTHY"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="screen-foot">
                Also tracks 1 damaged unit and stock movement history in the demo.
              </div>
            </>
          )}

          {activeModule === "orders" && (
            <>
              <ScreenTop crumb="COMMERCE / ORDER MANAGEMENT" title="Order to Fulfilment" badge="3 DEMO ORDERS" />
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ORDER</th>
                      <th>CUSTOMER</th>
                      <th>CHANNEL / LOCATION</th>
                      <th>TOTAL</th>
                      <th>FULFILMENT</th>
                      <th>PAYMENT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NORTHSTAR_ORDERS.map((o) => (
                      <tr key={o.id}>
                        <td>
                          <b>{o.id}</b>
                        </td>
                        <td>{o.customer}</td>
                        <td>{o.channel}</td>
                        <td className="money tabular-nums">{o.total}</td>
                        <td>
                          <span className="status neutral">{o.fulfil}</span>
                        </td>
                        <td>
                          <span className={`status ${o.payment === "Overdue" ? "warn" : "good"}`}>
                            {o.payment}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="screen-foot">Fulfilment state and payment state are kept separate.</div>
            </>
          )}

          {activeModule === "purchases" && (
            <>
              <ScreenTop crumb="PROCUREMENT / APPROVAL QUEUE" title="Purchase Suggestions" badge="R3 APPROVAL GATE" />
              <div className="attention" style={{ padding: "17px" }}>
                <b>Low stock detected · {NORTHSTAR_PURCHASE_DRAFT.productName}</b>
                <small>
                  {NORTHSTAR_PURCHASE_DRAFT.sku} · {NORTHSTAR_PURCHASE_DRAFT.available} available / threshold{" "}
                  {NORTHSTAR_PURCHASE_DRAFT.threshold} · source: deterministic stock threshold
                </small>
              </div>
              <div className="metric-row">
                <MetricCard
                  label="SUGGESTED QUANTITY"
                  value={`${NORTHSTAR_PURCHASE_DRAFT.suggestedQty} units`}
                  sub="Draft replenishment"
                />
                <MetricCard
                  label="DRAFT TOTAL"
                  value={NORTHSTAR_PURCHASE_DRAFT.draftTotal}
                  sub="Including demo GST"
                />
                <MetricCard
                  label="SUPPLIER"
                  value={NORTHSTAR_PURCHASE_DRAFT.supplier}
                  sub="Demo supplier"
                />
                <MetricCard
                  label="APPROVAL"
                  value={
                    r3Decision === "approved"
                      ? "Approved (Demo)"
                      : r3Decision === "held"
                        ? "Held for review"
                        : NORTHSTAR_PURCHASE_DRAFT.approvalGate
                  }
                  sub="Human decision"
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 14px",
                  marginBottom: "12px",
                  background: "#faf9f4",
                  border: "1px solid #e6e7df",
                  borderRadius: "4px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", color: "#25392c" }}>
                  <ShieldCheck size={16} aria-hidden="true" style={{ color: "#244c35" }} />
                  <span>
                    <strong>R3 Gate Simulation:</strong>{" "}
                    {r3Decision === "approved"
                      ? "Draft signed off locally in demo state."
                      : r3Decision === "held"
                        ? "Draft kept on hold by operator."
                        : "Review quantities before local sign-off."}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => setR3Decision("approved")}
                    aria-pressed={r3Decision === "approved"}
                    style={{
                      border: "1px solid #244c35",
                      background: r3Decision === "approved" ? "#244c35" : "#fffdf8",
                      color: r3Decision === "approved" ? "#fff" : "#244c35",
                      padding: "7px 11px",
                      borderRadius: "3px",
                      fontSize: "10px",
                      fontWeight: 700
                    }}
                  >
                    Approve Draft (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setR3Decision("held")}
                    aria-pressed={r3Decision === "held"}
                    style={{
                      border: "1px solid #d6cbb9",
                      background: r3Decision === "held" ? "#fff0e6" : "#fffdf8",
                      color: "#6f4a32",
                      padding: "7px 11px",
                      borderRadius: "3px",
                      fontSize: "10px",
                      fontWeight: 700
                    }}
                  >
                    Hold for Review
                  </button>
                </div>
              </div>

              <div className="reality-result">
                <span className="tick" aria-hidden="true">
                  <CheckCircle2 size={18} />
                </span>
                <span>
                  <strong>Draft prepared with source evidence.</strong>
                  <small>No supplier purchase order is transmitted in demo mode.</small>
                </span>
              </div>
            </>
          )}

          {activeModule === "finance" && (
            <>
              <ScreenTop crumb="ANALYSIS / BUSINESS PERFORMANCE" title="Commercial Analytics" />
              <div className="metric-row">
                <MetricCard label="GROSS SALES VALUE" value="₹21,994" sub="Demo period" />
                <MetricCard label="AVERAGE ORDER VALUE" value="₹7,331" sub="Across 3 transactions" />
                <MetricCard label="INVENTORY TURNOVER" value="4.2x / mo" sub="Demo calculation" />
                <MetricCard label="AVERAGE MARGIN" value="52.8%" sub="Demo calculation" />
              </div>
              <div className="widget">
                <div className="widget-title">Category inventory value distribution</div>
                <div style={{ display: "flex", height: "16px", overflow: "hidden", borderRadius: "3px", margin: "13px 0" }}>
                  <span style={{ width: "58.5%", background: "#315e3d" }} />
                  <span style={{ width: "41.5%", background: "#c97d55" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px" }}>
                  <span>Apparel · 58.5%</span>
                  <span>Footwear · 41.5%</span>
                </div>
              </div>
              <div className="screen-foot">
                All values are derived from seeded Northstar demo records, not customer performance claims.
              </div>
            </>
          )}

          {activeModule === "channels" && (
            <>
              <ScreenTop crumb="COMMERCE / CHANNEL OPERATIONS" title="Sales Channels" badge="CONNECTOR STATUS" />
              <div className="widget">
                {NORTHSTAR_CHANNELS.map((ch) => (
                  <div className="order-line" key={ch.name} style={{ gridTemplateColumns: "1fr auto" }}>
                    <b>{ch.name}</b>
                    <span className={`status ${ch.tone}`}>{ch.statusLabel}</span>
                    <small>{ch.detail}</small>
                  </div>
                ))}
              </div>
              <div className="screen-foot">
                This screen intentionally distinguishes demo states from real external connectors.
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductModuleExplorer;
