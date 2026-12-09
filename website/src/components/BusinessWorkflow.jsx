import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, FileSpreadsheet, Mail, MessageCircle } from "lucide-react";
import { WORKFLOW_STAGES_10 } from "../data/siteContent.js";

const CHAOS_ITEMS = [
  {
    icon: Mail,
    title: "Email & PDF",
    detail: "Purchase bills, orders and documents"
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & Calls",
    detail: "Customer orders, follow-ups and updates"
  },
  {
    icon: FileSpreadsheet,
    title: "Excel & Paper Register",
    detail: "Stock, udhaar and daily calculations"
  }
];

export const BusinessWorkflow = () => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = WORKFLOW_STAGES_10[activeStageIdx];

  return (
    <section className="section reality-section" id="how" aria-labelledby="daily-reality-heading">
      <div className="reality-layout">
        <div className="reality-image">
          <img
            src="/assets/shop-context.webp"
            alt="Indian shop owners managing daily business work together"
            loading="lazy"
          />
          <div className="reality-stamp">
            <b>Business ka daily kaam</b>
            <small>Sales · Stock · Supplier · Customer</small>
          </div>
        </div>

        <div>
          <div className="eyebrow">THE PROBLEM WE SOLVE</div>
          <h2 className="section-title" id="daily-reality-heading">
            Kaam 5 jagah hota hai. <em>Control ek jagah chahiye.</em>
          </h2>
          <p className="section-intro">
            Kabhi WhatsApp par order, kabhi diary mein udhaar, kabhi Excel mein stock, kabhi supplier ka bill. Team ko baar-baar same cheez dhoondhni padti hai.
          </p>

          <div className="chaos-stack">
            {CHAOS_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div className="chaos-item" key={item.title}>
                  <span className="chaos-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.detail}</small>
                  </span>
                  <span className="x" aria-hidden="true">
                    ×
                  </span>
                </div>
              );
            })}
          </div>

          <div className="reality-result">
            <span className="tick" aria-hidden="true">
              <Check size={20} strokeWidth={2.6} />
            </span>
            <span>
              <strong>VyapaarSaathi brings enabled business records and workflows together.</strong>
              <small>Demo shows the current retail workflows; external systems need real connectors.</small>
            </span>
          </div>
        </div>
      </div>

      {/* 10-Stage Connected Journey */}
      <div className="workflow-journey" aria-label="10-stage connected business workflow">
        <div className="section-head" style={{ marginBottom: "18px" }}>
          <div>
            <div className="eyebrow">END-TO-END CONNECTED JOURNEY</div>
            <h3
              style={{
                font: "800 clamp(24px, 3vw, 36px)/1.12 var(--display, 'Manrope', sans-serif)",
                letterSpacing: "-0.04em",
                margin: "14px 0 0",
                color: "var(--ink, #171b17)"
              }}
            >
              10 connected stages — <em>from shelf arrival to owner insight.</em>
            </h3>
          </div>
          <p className="section-intro">
            Click any stage to inspect how physical goods, catalog identity, inventory, billing, fulfilment, and human-approved replenishment stay on one continuous ledger.
          </p>
        </div>

        <div className="workflow-stages" role="tablist" aria-label="10 workflow stages">
          {WORKFLOW_STAGES_10.map((stage, idx) => {
            const isSelected = idx === activeStageIdx;
            return (
              <button
                key={stage.step}
                id={`workflow-tab-${stage.step}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="connected-stage-panel"
                className={`workflow-stage-btn${isSelected ? " active" : ""}`}
                onClick={() => setActiveStageIdx(idx)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                  <small>{stage.step}</small>
                  <span
                    className={`status ${stage.status === "IMPLEMENTED" ? "good" : "warn"}`}
                    style={{ fontSize: "7px", padding: "2px 5px" }}
                  >
                    {stage.status}
                  </span>
                </div>
                <b>{stage.title}</b>
              </button>
            );
          })}
        </div>

        <div
          id="connected-stage-panel"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${activeStage.step}`}
          aria-live="polite"
          style={{
            marginTop: "14px",
            background: "#fffdf8",
            border: "1px solid #d9cbb7",
            borderRadius: "6px",
            padding: "22px 24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))",
            gap: "20px",
            alignItems: "center"
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
              <span className="mono" style={{ color: "#a55d3c" }}>
                STAGE {activeStage.step} OF 10
              </span>
              <span className={`status ${activeStage.status === "IMPLEMENTED" ? "good" : "warn"}`}>
                {activeStage.status}
              </span>
            </div>
            <h4
              style={{
                margin: 0,
                font: "800 21px/1.2 var(--display, 'Manrope', sans-serif)",
                letterSpacing: "-0.03em",
                color: "#171b17"
              }}
            >
              {activeStage.title}
            </h4>
            <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#545b52" }}>
              {activeStage.detail}
            </p>
          </div>

          <div
            style={{
              background: "#f4efe5",
              border: "1px solid #d9cbb7",
              borderRadius: "5px",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
          >
            <span className="mono" style={{ color: "#7a7264" }}>
              DEMO RECORD / HANDOFF
            </span>
            <strong style={{ fontSize: "14px", color: "#244c35" }}>{activeStage.output}</strong>
            <div style={{ display: "flex", gap: "8px", marginTop: "6px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setActiveStageIdx((prev) => Math.max(0, prev - 1))}
                disabled={activeStageIdx === 0}
                style={{
                  border: "1px solid #cfc2af",
                  background: "#fffdf8",
                  color: "#244c35",
                  padding: "7px 12px",
                  borderRadius: "3px",
                  fontSize: "10px",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  opacity: activeStageIdx === 0 ? 0.45 : 1
                }}
              >
                <ArrowLeft size={12} aria-hidden="true" /> Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveStageIdx((prev) => (prev + 1) % WORKFLOW_STAGES_10.length)}
                style={{
                  border: "1px solid #244c35",
                  background: "#244c35",
                  color: "#fff9ef",
                  padding: "7px 12px",
                  borderRadius: "3px",
                  fontSize: "10px",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px"
                }}
              >
                {activeStageIdx === WORKFLOW_STAGES_10.length - 1 ? "Back to 01" : "Next stage"}
                <ArrowRight size={12} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessWorkflow;
