import React, { useState } from "react";
import { Link } from "react-router-dom";
import { INDUSTRY_PACKS } from "../data/siteContent.js";

const INDUSTRY_THEME = {
  "retail-d2c": {
    accentBg: "#244c35",
    accentInk: "#fbf8f1",
    accentHighlight: "#e8a477",
    badgeNote: "Active Demo · Northstar Workspace",
    route: "/solutions/retail",
    liveSnapshot: {
      label: "NORTHSTAR RETAIL DEMO",
      metrics: [
        { k: "GROSS SALES", v: "₹21,994" },
        { k: "AVAILABLE", v: "104 units" },
        { k: "LOW STOCK", v: "2 SKUs" }
      ]
    }
  },
  "fashion-lifestyle": {
    accentBg: "#3b2c23",
    accentInk: "#fbf8f1",
    accentHighlight: "#e3a274",
    badgeNote: "Catalog & Variant Matrix",
    route: "/solutions/retail",
    liveSnapshot: {
      label: "APPAREL VARIANT VIEW",
      metrics: [
        { k: "HOODIE SKU", v: "NS-HD-001" },
        { k: "IDENTITY HEALTH", v: "96%" },
        { k: "REORDER GATE", v: "R3 Draft" }
      ]
    }
  },
  "food-qsr": {
    accentBg: "#6a3a24",
    accentInk: "#fff8ef",
    accentHighlight: "#f3c7a2",
    badgeNote: "Roadmap Edition",
    route: "/solutions/food",
    liveSnapshot: {
      label: "PLANNED QSR FLOW",
      metrics: [
        { k: "COUNTER TARGET", v: "< 12 sec bill" },
        { k: "PREP SYNC", v: "KOT Queue" },
        { k: "SHELF LIFE", v: "Batch alerts" }
      ]
    }
  },
  "trading-distribution": {
    accentBg: "#2e4637",
    accentInk: "#f8f4ea",
    accentHighlight: "#d8b489",
    badgeNote: "Transfers Active · B2B Credit Roadmap",
    route: "/solutions/distribution",
    liveSnapshot: {
      label: "GODOWN TRANSFER STATUS",
      metrics: [
        { k: "IN-TRANSIT", v: "32 units" },
        { k: "OVERDUE FLAG", v: "Separate ledger" },
        { k: "PARCEL AUDIT", v: "Barcode check" }
      ]
    }
  },
  manufacturing: {
    accentBg: "#232924",
    accentInk: "#f4efe5",
    accentHighlight: "#c8754e",
    badgeNote: "Roadmap Edition",
    route: "/solutions/manufacturing",
    liveSnapshot: {
      label: "PLANNED SHOP-FLOOR SPINE",
      metrics: [
        { k: "BOM TRACKING", v: "Raw → FG" },
        { k: "YIELD CHECK", v: "Wastage log" },
        { k: "VENDOR PO", v: "R3 approval" }
      ]
    }
  },
  "services-agencies": {
    accentBg: "#493e30",
    accentInk: "#fbf8f1",
    accentHighlight: "#e5b08d",
    badgeNote: "Roadmap Edition",
    route: "/solutions/services",
    liveSnapshot: {
      label: "PLANNED DELIVERY WORKSPACE",
      metrics: [
        { k: "BILLING MODEL", v: "Milestones" },
        { k: "CAPACITY", v: "Role utilization" },
        { k: "CASH PULSE", v: "Receivables" }
      ]
    }
  },
  "engineering-epc": {
    accentBg: "#173725",
    accentInk: "#fff7eb",
    accentHighlight: "#e3a274",
    badgeNote: "EPC Pilot Roadmap",
    route: "/solutions/engineering",
    liveSnapshot: {
      label: "EPC WORKFLOW TARGET",
      metrics: [
        { k: "WORKFLOW", v: "Tender-to-Cash" },
        { k: "SITE GATE", v: "R3 Vendor PO" },
        { k: "STATUS", v: "Planned Pilot" }
      ]
    }
  }
};

const STATUS_BADGE_STYLE = {
  IMPLEMENTED: { bg: "#eaf2e8", color: "#2d5e37", border: "#c7dcc1" },
  DEMO: { bg: "#fff0e6", color: "#9c4f28", border: "#f0cbb3" },
  PARTIAL: { bg: "#f6efe1", color: "#805a28", border: "#e2cfad" },
  PLANNED: { bg: "#f2ede4", color: "#5e5a52", border: "#ddd3c3" }
};

export const IndustryExplorer = () => {
  const [selectedId, setSelectedId] = useState(INDUSTRY_PACKS[0].id);
  const activePack = INDUSTRY_PACKS.find((item) => item.id === selectedId) || INDUSTRY_PACKS[0];
  const theme = INDUSTRY_THEME[activePack.id] || INDUSTRY_THEME["retail-d2c"];
  const badgeStyle = STATUS_BADGE_STYLE[activePack.status] || STATUS_BADGE_STYLE.PLANNED;
  const workflowSteps = activePack.expectedWorkflow
    .split("->")
    .map((s) => s.trim())
    .map((s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s));

  return (
    <section
      className="section industry-section"
      id="industries"
      aria-labelledby="industries-heading"
    >
      <style>{`
        .industry-section {
          scroll-margin-top: 92px;
        }
        .vs-ind-wrap {
          max-width: 1260px;
          margin: 0 auto;
        }
        .vs-ind-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }
        @media (min-width: 1081px) {
          .vs-ind-tab:first-child {
            grid-column: span 2;
          }
        }
        .vs-ind-tab {
          text-align: left;
          border: 1px solid #e1d6c6;
          background: #fffdf8;
          padding: 16px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          min-height: 148px;
          transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
        }
        .vs-ind-tab:hover {
          transform: translateY(-3px);
          border-color: #c8754e;
          box-shadow: 0 10px 20px rgba(46, 40, 27, 0.08);
        }
        .vs-ind-tab[aria-pressed="true"] {
          border-color: #173725;
          background: #173725;
          color: #fbf8f1;
          box-shadow: 0 14px 28px rgba(23, 55, 37, 0.18);
        }
        .vs-ind-tab-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          width: 100%;
        }
        .vs-ind-num {
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 9px;
          letter-spacing: 0.08em;
          color: #8f806b;
        }
        .vs-ind-tab[aria-pressed="true"] .vs-ind-num {
          color: #d8cbb8;
        }
        .vs-ind-status {
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 8px;
          letter-spacing: 0.06em;
          padding: 3px 6px;
          border-radius: 3px;
          border: 1px solid transparent;
          font-weight: 600;
        }
        .vs-ind-icon {
          font-size: 22px;
          color: #c8754e;
          line-height: 1;
        }
        .vs-ind-tab[aria-pressed="true"] .vs-ind-icon {
          color: #e8a477;
        }
        .vs-ind-title {
          font-family: var(--display, 'Manrope', sans-serif);
          font-size: 15px;
          font-weight: 800;
          margin: 0;
          line-height: 1.25;
          color: #171b17;
        }
        .vs-ind-tab[aria-pressed="true"] .vs-ind-title {
          color: #fbf8f1;
        }
        .vs-ind-who {
          font-size: 11px;
          color: #6b7067;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .vs-ind-tab[aria-pressed="true"] .vs-ind-who {
          color: #d4dcd0;
        }
        .vs-ind-stage {
          border: 1px solid #d9cbb7;
          border-radius: 8px;
          background: #fffdf8;
          overflow: hidden;
          display: grid;
          grid-template-columns: 0.92fr 1.08fr;
          box-shadow: 0 18px 40px rgba(36, 33, 24, 0.07);
        }
        .vs-ind-hero-pane {
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
        }
        .vs-ind-who-box {
          margin-top: 16px;
          padding: 12px 14px;
          border-radius: 5px;
          background: rgba(255, 253, 248, 0.1);
          border: 1px solid rgba(255, 253, 248, 0.22);
          font-size: 12px;
          line-height: 1.5;
        }
        .vs-ind-snap {
          border-radius: 6px;
          background: rgba(17, 25, 19, 0.28);
          border: 1px solid rgba(255, 253, 248, 0.18);
          padding: 14px;
        }
        .vs-ind-snap-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          margin-top: 10px;
        }
        .vs-ind-snap-cell {
          background: rgba(255, 253, 248, 0.08);
          padding: 8px 9px;
          border-radius: 4px;
        }
        .vs-ind-snap-cell small {
          display: block;
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 8px;
          opacity: 0.82;
        }
        .vs-ind-snap-cell b {
          display: block;
          font-size: 13px;
          margin-top: 4px;
        }
        .vs-ind-detail-pane {
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          background: #fffdf8;
        }
        .vs-ind-section-label {
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #8a755d;
          margin-bottom: 6px;
          display: block;
        }
        .vs-ind-modules {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }
        .vs-ind-module-tag {
          font-size: 11px;
          font-weight: 700;
          padding: 6px 10px;
          border-radius: 4px;
          background: #f4efe5;
          border: 1px solid #dfd3c0;
          color: #244c35;
        }
        .vs-ind-workflow {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .vs-ind-step {
          background: #faf7ef;
          border: 1px solid #e6dccb;
          border-radius: 5px;
          padding: 11px 12px;
          font-size: 12px;
          line-height: 1.45;
          color: #2c342c;
        }
        .vs-ind-step b {
          display: block;
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 9px;
          color: #c8754e;
          margin-bottom: 4px;
        }
        .vs-ind-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid #ebe2d2;
        }
        @media (max-width: 1080px) {
          .vs-ind-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .vs-ind-stage {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 760px) {
          .vs-ind-grid {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }
          .vs-ind-tab {
            padding: 12px;
            min-height: 132px;
          }
          .vs-ind-hero-pane,
          .vs-ind-detail-pane {
            padding: 20px;
          }
          .vs-ind-workflow {
            grid-template-columns: 1fr;
          }
          .vs-ind-snap-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 420px) {
          .vs-ind-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="vs-ind-wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">INDUSTRIES &amp; BUSINESS TYPES</div>
            <h2 id="industries-heading" className="section-title">
              Aapka business jaisa hai, <em>solution waisa.</em>
            </h2>
          </div>
          <p className="section-intro">
            Ek shared platform, 7 distinct business workflows. Retail &amp; Fashion
            packs live demo mein active hain; baaki editions honest status ke saath
            roadmap par hain.
          </p>
        </div>

        <div
          className="vs-ind-grid"
          role="group"
          aria-label="Select an industry to inspect workflow"
        >
          {INDUSTRY_PACKS.map((ind) => {
            const isSelected = ind.id === activePack.id;
            const st = STATUS_BADGE_STYLE[ind.status] || STATUS_BADGE_STYLE.PLANNED;
            return (
              <button
                key={ind.id}
                type="button"
                className="vs-ind-tab"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(ind.id)}
              >
                <div className="vs-ind-tab-top">
                  <span className="vs-ind-num">{ind.number} / INDUSTRY</span>
                  <span
                    className="vs-ind-status"
                    style={{
                      backgroundColor: st.bg,
                      color: st.color,
                      borderColor: st.border
                    }}
                  >
                    {ind.status}
                  </span>
                </div>
                <div className="vs-ind-icon" aria-hidden="true">
                  {ind.icon}
                </div>
                <div>
                  <h3 className="vs-ind-title">{ind.name}</h3>
                  <div className="vs-ind-who">{ind.summary}</div>
                </div>
              </button>
            );
          })}
        </div>

        <article
          className="vs-ind-stage"
          aria-live="polite"
          aria-label={`${activePack.name} industry details`}
        >
          <div
            className="vs-ind-hero-pane"
            style={{
              backgroundColor: theme.accentBg,
              color: theme.accentInk
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  flexWrap: "wrap"
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono, 'DM Mono', monospace)",
                    fontSize: "10px",
                    letterSpacing: "0.09em",
                    color: theme.accentHighlight
                  }}
                >
                  {activePack.number} / {theme.badgeNote.toUpperCase()}
                </span>
                <span
                  className="vs-ind-status"
                  style={{
                    backgroundColor: badgeStyle.bg,
                    color: badgeStyle.color,
                    borderColor: badgeStyle.border
                  }}
                >
                  {activePack.status}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "var(--display, 'Manrope', sans-serif)",
                  fontSize: "clamp(24px, 2.5vw, 32px)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  margin: "14px 0 8px"
                }}
              >
                {activePack.name}
              </h3>

              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  lineHeight: 1.65,
                  opacity: 0.92
                }}
              >
                <strong>Problem solved:</strong> {activePack.problemSolved}
              </p>

              <div className="vs-ind-who-box">
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--mono, 'DM Mono', monospace)",
                    fontSize: "9px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: theme.accentHighlight,
                    marginBottom: "4px"
                  }}
                >
                  WHO USES THIS EDITION
                </span>
                {activePack.whoUses}
              </div>
            </div>

            <div className="vs-ind-snap">
              <span
                style={{
                  fontFamily: "var(--mono, 'DM Mono', monospace)",
                  fontSize: "9px",
                  letterSpacing: "0.08em",
                  color: theme.accentHighlight
                }}
              >
                {theme.liveSnapshot.label}
              </span>
              <div className="vs-ind-snap-grid">
                {theme.liveSnapshot.metrics.map((m) => (
                  <div className="vs-ind-snap-cell" key={m.k}>
                    <small>{m.k}</small>
                    <b>{m.v}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="vs-ind-detail-pane">
            <div>
              <span className="vs-ind-section-label">RELEVANT MODULES</span>
              <div className="vs-ind-modules">
                {activePack.modules.map((mod) => (
                  <span className="vs-ind-module-tag" key={mod}>
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="vs-ind-section-label">
                EXPECTED CONNECTED WORKFLOW
              </span>
              <ol className="vs-ind-workflow">
                {workflowSteps.map((step, idx) => (
                  <li className="vs-ind-step" key={step}>
                    <b>STEP 0{idx + 1}</b>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="vs-ind-footer">
              <span style={{ fontSize: "11px", color: "#6b7067" }}>
                {activePack.demoNote}
              </span>
              <Link to={theme.route} className="btn dark">
                Explore {activePack.name} <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
