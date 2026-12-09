import React, { useState } from "react";
import { SAATHI_AGENTS, GOVERNANCE_TIERS } from "../data/siteContent.js";

const AGENT_TIERS = {
  ARJUN: "R2",
  Mahira: "R3",
  NETRA: "R3",
  CHANAKYA: "R0",
  PHANTOM: "R1",
  DHRUV: "R4"
};

const MAYA_COPILOT_DEFAULT = {
  id: "maya",
  headerTitle: "Saathi Co-pilot / MAYA",
  mode: "DEMO-SCRIPTED",
  tier: "R3",
  prompt: "“Kaunse products ka stock kam hai?”",
  reply:
    "Northstar demo workspace mein 2 products reorder threshold se neeche hain. Purchase draft ready ho sakta hai — approval aap denge.",
  sources: [
    { label: "HOODIE / NS-HD-001", value: "6 available · Threshold 12" },
    { label: "SNEAKERS / NS-SN-201", value: "4 available · Threshold 8" }
  ],
  approval: "R3 approval required. Demo mode mein supplier ko PO send nahi hota."
};

export const SaathiAISection = () => {
  const [selectedViewId, setSelectedViewId] = useState("maya");
  const [selectedTier, setSelectedTier] = useState("R3");

  const activeAgent =
    selectedViewId === "maya"
      ? null
      : SAATHI_AGENTS.find((a) => a.code === selectedViewId) || null;

  const activePreview = activeAgent
    ? {
        headerTitle: `Saathi Co-pilot / ${activeAgent.name} — ${activeAgent.domain}`,
        mode: activeAgent.status === "IMPLEMENTED" ? "IMPLEMENTED GATE" : "DEMO-SCRIPTED",
        tier: AGENT_TIERS[activeAgent.code] || "R3",
        prompt: `“${activeAgent.samplePrompt}”`,
        reply: activeAgent.sampleResponse,
        sources: activeAgent.evidence,
        approval: activeAgent.gate
      }
    : MAYA_COPILOT_DEFAULT;

  const activeTierObj =
    GOVERNANCE_TIERS.find((t) => t.tier === selectedTier) || GOVERNANCE_TIERS[3];

  const handleSelectAgent = (agent) => {
    setSelectedViewId(agent.code);
    setSelectedTier(AGENT_TIERS[agent.code] || "R3");
  };

  return (
    <section className="saathi-section" id="saathi" aria-labelledby="saathi-heading">
      <style>{`
        .saathi-section {
          scroll-margin-top: 92px;
        }
        .vs-saathi-card {
          max-width: 1260px;
          margin: 0 auto;
        }
        .vs-saathi-visual {
          border-radius: 14px;
          border: 1px solid #dfd2be;
          background: radial-gradient(circle at 50% 48%, #f5ede0 0%, #e7d8c0 100%);
          padding: 58px 20px 0;
          min-height: 360px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: hidden;
        }
        .vs-saathi-visual .saathi-caption {
          left: 16px;
          top: 16px;
          border-radius: 3px;
        }
        .vs-saathi-visual img {
          width: min(320px, 92%);
          display: block;
          filter: drop-shadow(0 10px 18px rgba(72, 56, 33, 0.16));
          -webkit-mask-image: linear-gradient(to bottom, #000 76%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 76%, transparent 100%);
        }
        .vs-saathi-copilot-tabs {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 12px;
        }
        .vs-saathi-reset {
          border: 1px solid rgba(36, 76, 53, 0.28);
          background: #eef4ec;
          color: #244c35;
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 9px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 10px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
        }
        .vs-saathi-reset[aria-pressed="true"] {
          background: #244c35;
          color: #fbf8f1;
          border-color: #244c35;
        }
        .vs-saathi-agents-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          margin-top: 16px;
        }
        .vs-agent-pill {
          text-align: left;
          background: #eee7dc;
          border: 1px solid #d9cbb7;
          border-radius: 5px;
          padding: 9px 11px;
          cursor: pointer;
          transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .vs-agent-pill:hover {
          border-color: #c8754e;
          background: #f8f2e7;
          transform: translateY(-1px);
        }
        .vs-agent-pill[aria-pressed="true"] {
          background: #173725;
          border-color: #173725;
          color: #fbf8f1;
        }
        .vs-agent-pill-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }
        .vs-agent-code {
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.07em;
          color: #9f613f;
        }
        .vs-agent-pill[aria-pressed="true"] .vs-agent-code {
          color: #e8a477;
        }
        .vs-agent-tier {
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 9px;
          padding: 2px 5px;
          border-radius: 3px;
          background: rgba(23, 27, 23, 0.08);
          color: #4b554b;
        }
        .vs-agent-pill[aria-pressed="true"] .vs-agent-tier {
          background: rgba(251, 248, 241, 0.14);
          color: #f1ddc4;
        }
        .vs-agent-role {
          font-size: 11px;
          font-weight: 700;
          color: #26362b;
          line-height: 1.3;
        }
        .vs-agent-pill[aria-pressed="true"] .vs-agent-role {
          color: #fbf8f1;
        }
        .vs-r-model {
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px solid #e4dac9;
        }
        .vs-r-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .vs-r-head span {
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 9px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7d6b56;
        }
        .vs-r-track {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 6px;
        }
        .vs-r-step {
          border: 1px solid #ddd1bf;
          background: #faf6ed;
          border-radius: 4px;
          padding: 8px 7px;
          text-align: left;
          cursor: pointer;
          transition: border-color 0.16s ease, background-color 0.16s ease;
        }
        .vs-r-step:hover {
          border-color: #c8754e;
        }
        .vs-r-step[aria-pressed="true"] {
          background: #fff3e9;
          border-color: #c8754e;
        }
        .vs-r-step.is-gate {
          border-style: dashed;
          border-color: #c8754e;
        }
        .vs-r-step.is-gate[aria-pressed="true"] {
          border-style: solid;
          background: #c8754e;
          color: #fff9f2;
        }
        .vs-r-step b {
          display: block;
          font-family: var(--mono, 'DM Mono', monospace);
          font-size: 10px;
          color: #244c35;
        }
        .vs-r-step.is-gate[aria-pressed="true"] b,
        .vs-r-step.is-gate[aria-pressed="true"] small {
          color: #fff9f2;
        }
        .vs-r-step small {
          display: block;
          font-size: 10px;
          font-weight: 700;
          color: #545b52;
          margin-top: 2px;
        }
        .vs-r-detail {
          margin-top: 10px;
          padding: 10px 12px;
          background: #f5f2e9;
          border: 1px solid #e1d6c5;
          border-radius: 4px;
          font-size: 11px;
          line-height: 1.5;
          color: #3f473f;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 6px 14px;
        }
        .vs-r-detail strong {
          color: #244c35;
        }
        @media (max-width: 1080px) {
          .vs-saathi-agents-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 760px) {
          .vs-saathi-agents-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .vs-r-track {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .vs-r-step:last-child {
            grid-column: span 2;
          }
        }
        @media (max-width: 420px) {
          .vs-saathi-agents-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="saathi-card vs-saathi-card">
        <div className="saathi-visual vs-saathi-visual">
          <div className="saathi-caption">MEET SAATHI / YOUR BUSINESS GUIDE</div>
          <img
            src="/assets/saathi-3d-guide.gif"
            alt="Animated 3D Saathi business guide"
            loading="lazy"
          />
        </div>

        <div>
          <div className="eyebrow">SAATHI AI — ASSIST, EXPLAIN, PREPARE</div>
          <h2 id="saathi-heading" className="section-title">
            Aap poochho. <em>Saathi samjhaaye.</em>
          </h2>
          <p className="section-intro">
            Saathi ka kaam sirf jawab dena nahi. Business ka signal samjhana,
            evidence dikhana aur next action prepare karna hai. Important decision
            aapke control mein rehta hai.
          </p>

          <div className="saathi-message" aria-live="polite">
            <div className="vs-saathi-copilot-tabs">
              <div className="saathi-message-head" style={{ marginBottom: 0, flex: 1 }}>
                <b>{activePreview.headerTitle}</b>
                <small>{activePreview.mode}</small>
              </div>
              <button
                type="button"
                className="vs-saathi-reset"
                aria-pressed={selectedViewId === "maya"}
                onClick={() => {
                  setSelectedViewId("maya");
                  setSelectedTier("R3");
                }}
              >
                MAYA Co-pilot View
              </button>
            </div>

            <div className="chat-bubble">
              <strong>{activePreview.prompt}</strong>
              <br />
              {activePreview.reply}
            </div>

            <div className="source-lines">
              {activePreview.sources.map((src) => (
                <div className="source-line" key={src.label}>
                  <small>{src.label}</small>
                  <b>{src.value}</b>
                </div>
              ))}
            </div>

            <div className="approval-line">
              <span aria-hidden="true">▣</span>
              <span>{activePreview.approval}</span>
            </div>

            <div className="vs-saathi-agents-grid" role="group" aria-label="6 Saathi AI Specialist Agents">
              {SAATHI_AGENTS.map((agent) => {
                const isSelected = selectedViewId === agent.code;
                const tier = AGENT_TIERS[agent.code] || "R3";
                return (
                  <button
                    key={agent.code}
                    type="button"
                    className="vs-agent-pill"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectAgent(agent)}
                  >
                    <div className="vs-agent-pill-top">
                      <span className="vs-agent-code">{agent.name}</span>
                      <span className="vs-agent-tier">{tier}</span>
                    </div>
                    <span className="vs-agent-role">{agent.domain}</span>
                  </button>
                );
              })}
            </div>

            <div className="vs-r-model">
              <div className="vs-r-head">
                <span>HUMAN APPROVAL MODEL: R0 → R1 → R2 → R3 → R4</span>
                <span>SELECT TIER TO INSPECT GATE</span>
              </div>
              <div className="vs-r-track" role="group" aria-label="R0 to R4 approval model">
                {GOVERNANCE_TIERS.map((item) => {
                  const isActive = selectedTier === item.tier;
                  return (
                    <button
                      key={item.tier}
                      type="button"
                      className={`vs-r-step${item.tier === "R3" ? " is-gate" : ""}`}
                      aria-pressed={isActive}
                      onClick={() => setSelectedTier(item.tier)}
                    >
                      <b>{item.tier}</b>
                      <small>{item.label}</small>
                    </button>
                  );
                })}
              </div>
              <div className="vs-r-detail">
                <span>
                  <strong>
                    {activeTierObj.tier} ({activeTierObj.label}):
                  </strong>{" "}
                  {activeTierObj.rule}
                </span>
                <span>
                  <strong>Example:</strong> {activeTierObj.example}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
