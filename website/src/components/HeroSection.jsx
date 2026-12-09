import React from "react";
import { NORTHSTAR_ORDERS } from "../data/siteContent.js";

const SIDEBAR_ITEMS = [
  { icon: "⌂", label: "Overview", active: true },
  { icon: "▦", label: "Products", active: false },
  { icon: "▣", label: "Inventory", active: false },
  { icon: "≡", label: "Orders", active: false },
  { icon: "↗", label: "Purchases", active: false },
  { icon: "✳", label: "Saathi AI", active: false }
];

export const HeroSection = () => {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <img
        className="hero-photo"
        src="/assets/india-retail-hero.webp"
        alt="Indian shop owner and assistant managing products at a retail counter"
      />

      <div className="hero-copy">
        <div className="india-chip">
          <span aria-hidden="true">🇮🇳</span>
          Built around Indian business realities
        </div>

        <h1 id="hero-heading">
          Run, Grow &amp; Scale
          <br />
          your business with
          <br />
          <em>VyapaarSaathi.</em>
        </h1>

        <p className="hero-lede">
          Billing se inventory tak. Orders se purchases tak. Apne business ka daily kaam, ek connected system mein dekho aur control karo.
        </p>

        <div className="hero-actions">
          <a className="btn" href="#product">
            Explore the product <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a className="btn outline" href="#tour">
            <span aria-hidden="true">▶</span> See how it works
          </a>
        </div>

        <div className="hero-trust">
          <span>
            <i aria-hidden="true">✓</i> POS &amp; billing
          </span>
          <span>
            <i aria-hidden="true">✓</i> Stock &amp; purchases
          </span>
          <span>
            <i aria-hidden="true">✓</i> Online + offline workflows
          </span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="saathi-bubble">
          <b>SAATHI AI</b>
          Stock kam ho raha hai. Purchase draft ready hai. Aap approve karein.
        </div>

        <div className="hero-character">
          <img
            src="/assets/saathi-3d-guide.gif"
            alt="Animated 3D Saathi business guide"
          />
        </div>

        <div className="hero-floating">
          <i aria-hidden="true">✓</i>
          <span>
            <b>One business view</b>
            <br />
            Sales · Stock · Orders · Team
          </span>
        </div>

        <div className="hero-mobile-card" aria-label="VyapaarSaathi mobile workspace preview">
          <small>MOBILE APP · DEMO</small>
          <b>Northstar Counter</b>
          <div className="hero-mobile-pill">
            <span>Today</span>
            <strong>₹21,994</strong>
          </div>
          <div className="hero-mobile-pill">
            <span>R3 Draft</span>
            <strong>2 SKUs</strong>
          </div>
        </div>

        <div
          className="hero-dashboard"
          role="region"
          aria-label="Northstar Workspace owner dashboard preview"
        >
          <div className="dash-top">
            <span className="dash-brand">
              <i aria-hidden="true">V</i> VyapaarSaathi{" "}
              <small style={{ fontWeight: 400, color: "#687066" }}>
                Northstar Workspace
              </small>
            </span>
            <span className="dash-demo">DEMO DATA · OWNER VIEW</span>
          </div>

          <div className="dash-main">
            <aside className="dash-sidebar" aria-label="Workspace navigation">
              <b>WORKSPACE</b>
              {SIDEBAR_ITEMS.map((item) => (
                <span key={item.label} className={item.active ? "active" : undefined}>
                  <span aria-hidden="true">{item.icon}</span> &nbsp;{item.label}
                </span>
              ))}
            </aside>

            <div className="dash-content">
              <div className="dash-title">
                <strong>Good morning, Northstar</strong>
                <small>RETAIL PACK / DEMO</small>
              </div>

              <div className="dash-metrics">
                <div className="dash-metric">
                  <small>GROSS SALES</small>
                  <b className="tabular-nums">₹21,994</b>
                  <em>3 demo orders</em>
                </div>
                <div className="dash-metric">
                  <small>AVG ORDER</small>
                  <b className="tabular-nums">₹7,331</b>
                  <em>per transaction</em>
                </div>
                <div className="dash-metric">
                  <small>AVAILABLE STOCK</small>
                  <b className="tabular-nums">104</b>
                  <em>units</em>
                </div>
                <div className="dash-metric">
                  <small>LOW STOCK</small>
                  <b className="tabular-nums">2</b>
                  <em>items to review</em>
                </div>
              </div>

              <div className="dash-lower">
                <div className="dash-widget">
                  <strong>Recent orders</strong>
                  {NORTHSTAR_ORDERS.map((order) => (
                    <div key={order.id} className="dash-order">
                      <span>
                        {order.id} · {order.customer.split(" ")[0]}
                      </span>
                      <b className="tabular-nums">{order.total}</b>
                    </div>
                  ))}
                </div>

                <div className="dash-widget">
                  <strong>Needs attention</strong>
                  <div className="dash-alert">2 products below reorder threshold</div>
                  <div className="dash-alert">1 payment overdue</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
