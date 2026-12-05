import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRetail } from "../context/RetailContext";
import { TrustComplianceBanner } from "../components/TrustComplianceBanner";
import { CORE_AGENTS, routeQueryToAgent } from "../ai/SaathiAgentRouter";
import { Send, ArrowRight } from "lucide-react";

export const AICenterView = () => {
  const { products, orders, purchases, stores } = useRetail();
  const navigate = useNavigate();

  const [inputPrompt, setInputPrompt] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "msg-init",
      sender: "ai",
      agentName: "MAYA — Gatekeeper (Demo-Scripted)",
      text: "Saathi Co-pilot ready in Demo Mode. Queries are answered deterministically from Northstar Streetwear demo records — no live LLM or external ERP is connected.",
      sources: ["DemoWorkspace:Northstar-Streetwear"],
      proposedAction: "Ask about low stock, pending orders, overdue payments, or R3 purchase approvals.",
      ctas: [],
      timestamp: "Ready"
    }
  ]);

  const quickPrompts = [
    "Which items are low on stock?",
    "Show orders needing fulfillment",
    "Are any payments overdue?",
    "Which purchase drafts need approval?"
  ];

  const handleSend = (textToSend) => {
    const prompt = (textToSend || inputPrompt).trim();
    if (!prompt) return;

    const userMsg = {
      id: `usr-${messages.length + 1}`,
      sender: "user",
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    const routed = routeQueryToAgent(prompt, { products, orders, purchases, stores });

    const aiMsg = {
      id: `ai-${messages.length + 2}`,
      sender: "ai",
      agentName: `${routed.agent.name} — ${routed.agent.role} (Demo-Scripted)`,
      text: routed.response,
      sources: routed.sources || [],
      proposedAction: routed.proposedAction,
      ctas: routed.ctas || [],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInputPrompt("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <TrustComplianceBanner />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <h1 className="h1-title">Saathi Co-pilot</h1>
            <span className="status-badge badge-warning">Demo-Scripted Router</span>
          </div>
          <p className="body-text" style={{ fontSize: "13px", marginTop: "4px" }}>
            Governed agent team (ARJUN, MAYA, NETRA, CHANAKYA, PHANTOM, DHRUV). Cites demo sources and proposes human-gated next steps.
          </p>
        </div>
      </div>

      {/* SIX CORE AGENTS STRIP */}
      <div className="grid-12">
        {CORE_AGENTS.map((agent) => (
          <div key={agent.id} className="col-2 card-panel" style={{ padding: "10px 12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", fontWeight: "800", color: agent.color }}>{agent.name}</span>
              <span className="status-badge badge-muted" style={{ fontSize: "9px" }}>{agent.maxRisk}</span>
            </div>
            <div style={{ fontSize: "11px", fontWeight: "600", marginTop: "2px" }}>{agent.role}</div>
          </div>
        ))}
      </div>

      {/* CHAT CONTAINER */}
      <div className="card-panel" style={{ display: "flex", flexDirection: "column", gap: "14px", minHeight: "380px" }}>
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px", maxHeight: "420px" }}>
          {messages.map((m) => {
            const isUser = m.sender === "user";
            return (
              <div
                key={m.id}
                style={{
                  alignSelf: isUser ? "flex-end" : "flex-start",
                  maxWidth: "80%",
                  padding: "12px 16px",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: isUser ? "var(--primary)" : "var(--bg-elevated)",
                  color: isUser ? "#FFF" : "var(--text-main)",
                  border: isUser ? "none" : "1px solid var(--border-color)"
                }}
              >
                {!isUser && (
                  <div style={{ fontSize: "10px", fontWeight: "700", color: "var(--primary)", textTransform: "uppercase", marginBottom: "4px" }}>
                    {m.agentName}
                  </div>
                )}
                <div style={{ fontSize: "13px", lineHeight: "1.5", whiteSpace: "pre-line" }}>{m.text}</div>

                {!isUser && m.sources?.length > 0 && (
                  <div style={{ marginTop: "8px", fontSize: "11px", color: "var(--text-muted)" }}>
                    <strong>Sources:</strong> {m.sources.join(" • ")}
                  </div>
                )}

                {!isUser && m.proposedAction && (
                  <div style={{ marginTop: "4px", fontSize: "11px", color: "var(--warning)" }}>
                    <strong>Proposed Next Action:</strong> {m.proposedAction}
                  </div>
                )}

                {!isUser && m.ctas?.length > 0 && (
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
                    {m.ctas.map((cta, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => navigate(cta.path)}
                        className="btn btn-secondary btn-sm"
                        style={{ gap: "4px" }}
                      >
                        {cta.label} <ArrowRight size={12} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              type="button"
              onClick={() => handleSend(qp)}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: "11px" }}
            >
              {qp}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask Saathi about demo stock, orders, overdue payments, or R3 approvals..."
            aria-label="Ask Saathi Co-pilot"
            className="input-field"
            style={{ flex: 1 }}
          />
          <button type="button" onClick={() => handleSend()} className="btn btn-primary" style={{ gap: "6px" }}>
            <Send size={14} /> Send
          </button>
        </div>
      </div>
    </div>
  );
};
