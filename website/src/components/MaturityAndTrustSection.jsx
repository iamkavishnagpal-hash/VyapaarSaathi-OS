import React from "react";
import { Link } from "react-router-dom";
import { MATURITY_CARDS, ADOPTION_STEPS, TRUST_CARDS } from "../data/siteContent.js";

export const MaturityAndTrustSection = () => {
  return (
    <>
      <section className="section maturity" aria-labelledby="maturity-heading">
        <div style={{ maxWidth: "1260px", margin: "0 auto" }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT&apos;S READY TODAY</div>
              <h2 id="maturity-heading" className="section-title">
                Clear product status. <em>No hidden claims.</em>
              </h2>
            </div>
            <p className="section-intro">
              We show what you can explore today and what needs more engineering or
              integrations before it becomes production-ready.
            </p>
          </div>

          <div className="maturity-grid">
            {MATURITY_CARDS.map((card) => (
              <div key={card.title} className={`maturity-card ${card.tone}`}>
                <small>{card.badge}</small>
                <b>{card.title}</b>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="adoption" aria-labelledby="adoption-heading">
        <div style={{ maxWidth: "1260px", margin: "0 auto" }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">GETTING STARTED</div>
              <h2 id="adoption-heading" className="section-title">
                Start simple. <em>Grow at your pace.</em>
              </h2>
            </div>
            <p className="section-intro">
              The platform should not force a business to change everything in one day.
              Start with the work you need to manage first.
            </p>
          </div>

          <div className="adoption-grid">
            {ADOPTION_STEPS.map((item) => (
              <div className="adoption-step" key={item.step}>
                <span className="no">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="trust"
        style={{ background: "#f0e8db" }}
        aria-labelledby="trust-heading"
      >
        <div style={{ maxWidth: "1260px", margin: "0 auto" }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">CONTROL, SECURITY &amp; EXTENSIBILITY</div>
              <h2 id="trust-heading" className="section-title">
                Automation ka fayda. <em>Decision aapke haath.</em>
              </h2>
            </div>
            <p className="section-intro">
              A business system must make work easier without hiding who did what,
              which data was used and who approved the action.
            </p>
          </div>

          <div className="trust-grid">
            {TRUST_CARDS.map((card) => (
              <div
                key={card.title}
                className={`trust-card${card.variant === "light" ? " light" : ""}`}
              >
                <div
                  className="eyebrow"
                  style={card.variant === "dark" ? { color: "#e4aa84" } : undefined}
                >
                  {card.eyebrow}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="trust-points">
                  {card.points.map((pt) => (
                    <span key={pt.label}>
                      <i aria-hidden="true">{pt.icon}</i> {pt.label}
                    </span>
                  ))}
                </div>
                {card.variant === "light" && (
                  <div style={{ marginTop: "18px" }}>
                    <Link
                      to="/developers"
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#244c35",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px"
                      }}
                    >
                      Inspect developer boundary architecture →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="company-section" aria-labelledby="india-first-heading">
        <div className="company-grid" style={{ maxWidth: "1260px", margin: "0 auto" }}>
          <div>
            <div className="eyebrow" style={{ color: "#e5b08d" }}>
              INDIA FIRST. GLOBAL BY DESIGN.
            </div>
            <h2 id="india-first-heading" className="section-title">
              Made for Indian business. <em>Ready to grow market by market.</em>
            </h2>
            <p className="section-intro">
              Start with Indian business needs — rupee-based records, GST-aware
              workflows, local selling channels and multiple business locations. Add
              country-specific tax, language, payments and marketplaces as each new
              market is validated.
            </p>
            <div className="market-steps">
              <span>🇮🇳 INDIA / FIRST</span>
              <span>REGIONAL MARKETS</span>
              <span>GLOBAL EXPANSION</span>
            </div>
          </div>

          <div className="company-panel">
            <b>One platform. Multiple experiences.</b>
            <p>
              Business Workspace for owners and teams. Commerce Storefront for
              customers. Partner and Vendor Portal for suppliers and external partners
              — connected to a shared business data foundation as these experiences are
              built.
            </p>
            <div className="market-steps">
              <span>BUSINESS WORKSPACE</span>
              <span>STOREFRONT</span>
              <span>PARTNER PORTAL</span>
            </div>
            <p style={{ marginBottom: 0 }}>
              The public demo today focuses on Retail &amp; Omnichannel. Other
              experiences and industry editions remain roadmap items.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
