import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRetail } from "../context/RetailContext";
import { INDUSTRY_PACKS } from "../services/dataAdapter";
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Users,
  Cpu,
  CheckCircle2,
  GitBranch,
  Sun,
  Moon,
  Menu,
  X,
  Compass,
  ClipboardCheck,
  Terminal
} from "lucide-react";

const PERSONAS = [
  {
    id: "owner",
    label: "Business Owner",
    tag: "Persona A",
    question: "What needs my attention today?",
    summary:
      "Needs clear visibility into sales, cash flow, stock risk, customer dues and daily priorities without digging through five separate tools.",
    highlights: [
      "Daily priority queue across orders, stock and receivables",
      "Real-time inventory and payment status separated cleanly",
      "Human-approved purchase drafts before capital leaves the business"
    ],
    previewTitle: "Owner Command Centre (Demo Preview)",
    previewMetrics: [
      { label: "Demo Sales", value: "₹21,994.00", tone: "var(--success)" },
      { label: "Orders Needing Action", value: "2 Orders", tone: "var(--info)" },
      { label: "R3 Drafts Pending", value: "2 Drafts", tone: "var(--warning)" }
    ]
  },
  {
    id: "ops",
    label: "Operations Manager",
    tag: "Persona B",
    question: "What is pending, who owns it and what happens next?",
    summary:
      "Needs reliable multi-step workflows, role-based responsibilities, explicit approvals and consistent stock truth across locations.",
    highlights: [
      "Order-to-fulfillment state machine independent of payment status",
      "Reserved vs. available stock tracked per store and warehouse",
      "R0–R4 policy boundaries so staff cannot trigger unapproved POs"
    ],
    previewTitle: "Operational Queue & R3 Gate",
    previewMetrics: [
      { label: "Active Locations", value: "3 Sites", tone: "var(--primary)" },
      { label: "Pending Packing", value: "Order NS-2026-1042", tone: "var(--info)" },
      { label: "Approval Policy", value: "Owner / Manager", tone: "var(--ai-accent)" }
    ]
  },
  {
    id: "tech",
    label: "Technical Decision-Maker",
    tag: "Persona C",
    question: "Can this platform scale without becoming fragile integrations?",
    summary:
      "Needs clear service boundaries, predictable data ownership, security isolation and an extensible architecture that avoids brittle point-to-point scripts.",
    highlights: [
      "Planned Frappe/ERPNext operational system of record + Medusa v2 commerce",
      "Transactional outbox pattern with deterministic SHA-256 approval payloads",
      "Configurable industry packs over a shared identity, ledger and policy core"
    ],
    previewTitle: "Platform Service Boundaries",
    previewMetrics: [
      { label: "Core Ledger", value: "ERPNext (Planned)", tone: "var(--primary)" },
      { label: "Policy Engine", value: "R0–R4 + Hash Gate", tone: "var(--success)" },
      { label: "Tenancy Model", value: "Site-per-Tenant", tone: "var(--ai-accent)" }
    ]
  }
];

const HYPOTHESES = [
  {
    id: "H1",
    title: "Fragmented operations",
    problem: "Business information is distributed across billing software, spreadsheets, messages and disconnected tools.",
    consequence: "Uncertainty and daily mental overhead.",
    response: "Shared business data foundation"
  },
  {
    id: "H2",
    title: "Limited operational visibility",
    problem: "Important issues such as overdue payments, stock risk and pending tasks may not become visible early enough.",
    consequence: "Constant follow-up and fear of missing something important.",
    response: "Operational dashboards and alerts"
  },
  {
    id: "H3",
    title: "Repeated manual coordination",
    problem: "Teams manually transfer information between people and systems.",
    consequence: "Wasted time, duplication and unclear accountability.",
    response: "Connected workflows and automation"
  },
  {
    id: "H4",
    title: "Technology friction",
    problem: "A large feature set can make software harder to adopt across teams with different digital familiarity.",
    consequence: "Frustration and dependence on one technically confident person.",
    response: "Modular, role-aware interface"
  },
  {
    id: "H5",
    title: "Automation trust",
    problem: "Teams want assistance but hesitate to give software authority over financial, external or irreversible actions.",
    consequence: "Fear of losing control.",
    response: "Human approval and activity history"
  }
];

const RESEARCH_OBJECTIVES = [
  "Where business owners currently store operational information.",
  "Which processes cause repeated manual work.",
  "Where data mismatch or communication gaps occur.",
  "How owners identify urgent business issues.",
  "Which tasks are safe to automate and which require approval.",
  "What prevents merchants from adopting new software.",
  "What developers need from an extensible business platform.",
  "What evidence investors need to evaluate product viability."
];

const DISCOVERY_SAMPLE = [
  { group: "Retail & Omnichannel", target: "4–5 business owners" },
  { group: "Trade, Distribution & Wholesale", target: "2–3 operators" },
  { group: "Service Businesses", target: "2 owners or operations managers" },
  { group: "Technical & Integration", target: "2 technical decision-makers" }
];

const CORE_AGENTS = [
  { name: "ARJUN", focus: "Catalog & Identity", tier: "R0–R1" },
  { name: "MAYA", focus: "Customer & Orders", tier: "R1–R2" },
  { name: "NETRA", focus: "Inventory & Stock Risk", tier: "R1–R2" },
  { name: "CHANAKYA", focus: "Procurement & R3 Drafts", tier: "R3 Gated" },
  { name: "PHANTOM", focus: "Channel Sync & Health", tier: "R1–R2" },
  { name: "DHRUV", focus: "Finance & Ledger Signals", tier: "R2–R3" }
];

export const PublicWebsiteView = () => {
  const navigate = useNavigate();
  const { themePreference, setThemePreference } = useRetail();
  const [selectedPersonaId, setSelectedPersonaId] = useState("owner");
  const [selectedHypothesisId, setSelectedHypothesisId] = useState("H1");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activePersona = PERSONAS.find((p) => p.id === selectedPersonaId) || PERSONAS[0];
  const activeHypothesis = HYPOTHESES.find((h) => h.id === selectedHypothesisId) || HYPOTHESES[0];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="public-site-shell">
      {/* PUBLIC SAAS TOP NAVIGATION */}
      <header className="public-nav">
        <div className="public-container public-nav-inner">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontWeight: "800",
                fontSize: "15px"
              }}
            >
              V
            </div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: "800", color: "var(--text-main)", lineHeight: 1.1 }}>
                VyapaarSaathi
              </div>
              <div style={{ fontSize: "10px", fontWeight: "600", color: "var(--text-muted)", letterSpacing: "0.04em" }}>
                MODULAR BUSINESS OS
              </div>
            </div>
          </div>

          <nav className="public-nav-links" aria-label="Public website navigation">
            <button type="button" onClick={() => scrollToSection("product")} className="btn btn-ghost btn-sm">
              Product
            </button>
            <button type="button" onClick={() => scrollToSection("workflows")} className="btn btn-ghost btn-sm">
              Workflows
            </button>
            <button type="button" onClick={() => scrollToSection("case-study")} className="btn btn-ghost btn-sm">
              UX Case Study
            </button>
            <button type="button" onClick={() => scrollToSection("architecture")} className="btn btn-ghost btn-sm">
              Architecture
            </button>
          </nav>

          <div className="public-nav-actions">
            <button
              type="button"
              onClick={() => setThemePreference(themePreference === "dark" ? "light" : "dark")}
              className="btn btn-ghost btn-sm"
              aria-label="Toggle Dark or Light Theme"
              title="Toggle Theme"
            >
              {themePreference === "dark" ? <Sun size={16} color="var(--warning)" /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="btn btn-primary btn-sm public-desktop-cta"
              style={{ gap: "6px" }}
            >
              <span>Launch Demo Workspace</span>
              <ArrowRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="btn btn-secondary btn-sm public-mobile-toggle"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="public-mobile-drawer">
            <button type="button" onClick={() => scrollToSection("product")} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start" }}>
              Product
            </button>
            <button type="button" onClick={() => scrollToSection("workflows")} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start" }}>
              Workflows
            </button>
            <button type="button" onClick={() => scrollToSection("case-study")} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start" }}>
              UX Case Study
            </button>
            <button type="button" onClick={() => scrollToSection("architecture")} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start" }}>
              Architecture
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="btn btn-primary btn-sm"
              style={{ gap: "6px", marginTop: "4px" }}
            >
              <span>Launch Demo Workspace</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="product" className="public-hero">
          <div className="public-container public-hero-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span className="status-badge badge-primary">Modular Business Operating System</span>
                <span className="status-badge badge-muted">English-First • Demo Available</span>
              </div>

              <h1 className="public-hero-title">
                One connected workspace for the people, information and workflows that move a business forward.
              </h1>

              <p className="body-text" style={{ fontSize: "16px", maxWidth: "620px" }}>
                Bring your business workflows together. Know what needs attention, turn information into the next action, and keep your team in control—without forcing every business into the same software mold.
              </p>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", paddingTop: "4px" }}>
                <button
                  type="button"
                  onClick={() => navigate("/dashboard")}
                  className="btn btn-primary"
                  style={{ gap: "8px" }}
                >
                  <span>Launch Demo Workspace</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("case-study")}
                  className="btn btn-secondary"
                >
                  Explore UX Case Study
                </button>
              </div>

              <div style={{ fontSize: "12px", color: "var(--text-muted)", borderLeft: "3px solid var(--border-color)", paddingLeft: "12px" }}>
                Product positioning hypothesis: VyapaarSaathi is a software operating system for operations, not a consumer storefront or billing-only utility.
              </div>
            </div>

            {/* SIGNATURE ELEMENT: INTERACTIVE PERSONA & WORKSPACE PREVIEW */}
            <div className="card-panel-elevated" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.05em" }}>
                  Interactive Role Perspective
                </span>
                <span className="status-badge badge-ai">{activePersona.tag}</span>
              </div>

              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {PERSONAS.map((persona) => (
                  <button
                    key={persona.id}
                    type="button"
                    onClick={() => setSelectedPersonaId(persona.id)}
                    className={`btn btn-sm ${selectedPersonaId === persona.id ? "btn-primary" : "btn-secondary"}`}
                  >
                    {persona.label}
                  </button>
                ))}
              </div>

              <div className="card-panel" style={{ backgroundColor: "var(--bg-app)", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--primary)" }}>
                  Primary question: &ldquo;{activePersona.question}&rdquo;
                </div>
                <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {activePersona.summary}
                </div>

                <div className="public-mini-metrics">
                  {activePersona.previewMetrics.map((m) => (
                    <div
                      key={m.label}
                      style={{
                        padding: "10px",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: "var(--bg-surface)",
                        border: "1px solid var(--border-color)"
                      }}
                    >
                      <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>
                        {m.label}
                      </div>
                      <div style={{ fontSize: "14px", fontWeight: "800", color: m.tone, marginTop: "4px" }}>
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul style={{ margin: "4px 0 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", color: "var(--text-secondary)" }}>
                  {activePersona.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* VISION, MISSION & CLARITY BOUNDARY */}
        <section className="public-section">
          <div className="public-container">
            <div className="grid-12">
              <div className="col-6 card-panel" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--primary)" }}>
                  <Compass size={18} />
                  <span style={{ fontSize: "12px", fontWeight: "800", textTransform: "uppercase" }}>Vision</span>
                </div>
                <h2 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "var(--text-main)" }}>
                  Adapt software to the business—not the other way around.
                </h2>
                <p className="body-text" style={{ fontSize: "14px" }}>
                  Make business operations easier to understand, coordinate and execute—without forcing every business into the same software workflow.
                </p>
              </div>

              <div className="col-6 card-panel" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--success)" }}>
                  <ClipboardCheck size={18} />
                  <span style={{ fontSize: "12px", fontWeight: "800", textTransform: "uppercase" }}>Mission</span>
                </div>
                <h2 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "var(--text-main)" }}>
                  Reduce fragmented work and restore operational clarity.
                </h2>
                <p className="body-text" style={{ fontSize: "14px" }}>
                  Help business owners and their teams reduce fragmented work, improve operational visibility and make better-informed decisions through an accessible, connected business platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PRODUCT STORYTELLING: HYPOTHESES -> PLATFORM RESPONSE */}
        <section id="workflows" className="public-section">
          <div className="public-container" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <span className="status-badge badge-primary">Product Storytelling</span>
              <h2 className="public-section-title" style={{ marginTop: "8px" }}>
                From fragmented daily work to governed execution
              </h2>
              <p className="body-text" style={{ fontSize: "14px", maxWidth: "700px" }}>
                Inspect each preliminary problem hypothesis and how VyapaarSaathi responds through a shared foundation rather than disconnected point tools.
              </p>
            </div>

            <div className="grid-12">
              <div className="col-5" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {HYPOTHESES.map((item) => {
                  const isActive = item.id === selectedHypothesisId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedHypothesisId(item.id)}
                      className="card-panel"
                      style={{
                        textAlign: "left",
                        padding: "14px 16px",
                        cursor: "pointer",
                        borderColor: isActive ? "var(--primary)" : "var(--border-color)",
                        backgroundColor: isActive ? "var(--primary-subtle)" : "var(--bg-surface)"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-main)" }}>
                          {item.id} — {item.title}
                        </span>
                        <ArrowRight size={14} color={isActive ? "var(--primary)" : "var(--text-muted)"} />
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                        Response: {item.response}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="col-7 card-panel-elevated" style={{ padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                    <span className="status-badge badge-warning">Hypothesis {activeHypothesis.id}</span>
                    <span className="status-badge badge-success">{activeHypothesis.response}</span>
                  </div>

                  <h3 style={{ fontSize: "20px", fontWeight: "800", margin: 0, color: "var(--text-main)" }}>
                    {activeHypothesis.title}
                  </h3>

                  <div className="card-panel" style={{ backgroundColor: "var(--bg-surface)", padding: "14px" }}>
                    <div style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>
                      Observed Friction Hypothesis
                    </div>
                    <p className="body-text" style={{ fontSize: "14px", marginTop: "4px" }}>
                      {activeHypothesis.problem}
                    </p>
                    <div style={{ fontSize: "12px", color: "var(--warning)", marginTop: "8px" }}>
                      Emotional consequence: {activeHypothesis.consequence}
                    </div>
                  </div>

                  <div className="card-panel" style={{ backgroundColor: "var(--bg-surface)", padding: "14px", borderLeft: "4px solid var(--primary)" }}>
                    <div style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", color: "var(--primary)" }}>
                      Platform Response Principle
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-main)", marginTop: "4px" }}>
                      {activeHypothesis.response}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", borderTop: "1px solid var(--border-color)", paddingTop: "14px" }}>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    See this workflow running in the Northstar Streetwear Demo Workspace.
                  </span>
                  <button type="button" onClick={() => navigate("/dashboard")} className="btn btn-primary btn-sm" style={{ gap: "6px" }}>
                    <span>Open Live Demo</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONFIGURABLE INDUSTRY PACKS */}
        <section className="public-section">
          <div className="public-container" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Layers size={20} color="var(--primary)" />
              <div>
                <h2 className="public-section-title">Configure the platform around your business</h2>
                <p className="body-text" style={{ fontSize: "13px" }}>
                  One shared platform core—identity, approvals, ledger and documents—paired with configurable industry packs.
                </p>
              </div>
            </div>

            <div className="grid-12">
              {INDUSTRY_PACKS.map((pack) => (
                <div key={pack.id} className="col-4 card-panel" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "800", color: "var(--text-main)" }}>{pack.name}</span>
                    <span className={`status-badge ${pack.status === "ACTIVE_DEMO" ? "badge-success" : "badge-muted"}`}>
                      {pack.statusLabel}
                    </span>
                  </div>
                  <p className="body-text" style={{ fontSize: "12px" }}>{pack.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* UX RESEARCH & CASE STUDY */}
        <section id="case-study" className="public-section">
          <div className="public-container" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <span className="status-badge badge-ai">UX Research &amp; Case Study</span>
              <h2 className="public-section-title" style={{ marginTop: "8px" }}>
                Discovery Plan, Hypotheses &amp; Validation Scope
              </h2>
              <p className="body-text" style={{ fontSize: "14px", maxWidth: "740px" }}>
                These research objectives and participant targets define our structured discovery plan using interviews, process walkthroughs and usability tests—not completed research claims.
              </p>
            </div>

            <div className="grid-12">
              <div className="col-7 card-panel" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "14px", fontWeight: "800", color: "var(--text-main)" }}>
                  8 Core Research Objectives
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
                  {RESEARCH_OBJECTIVES.map((obj, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "10px 12px",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--border-color)",
                        fontSize: "12px",
                        color: "var(--text-secondary)"
                      }}
                    >
                      <strong style={{ color: "var(--primary)", fontFamily: "var(--font-mono)" }}>0{idx + 1}.</strong> {obj}
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-5 card-panel" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "800", color: "var(--text-main)" }}>
                    Proposed Discovery Sample
                  </span>
                  <span className="status-badge badge-warning">Recruitment Targets</span>
                </div>
                <p className="body-text" style={{ fontSize: "12px" }}>
                  Target interview and walkthrough participants prior to finalizing vertical packs:
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {DISCOVERY_SAMPLE.map((s) => (
                    <div
                      key={s.group}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 12px",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--border-color)",
                        fontSize: "12px"
                      }}
                    >
                      <span style={{ fontWeight: "700", color: "var(--text-main)" }}>{s.group}</span>
                      <span style={{ color: "var(--primary)", fontWeight: "700" }}>{s.target}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GOVERNED AI & TECHNICAL CREDIBILITY */}
        <section id="architecture" className="public-section">
          <div className="public-container" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <span className="status-badge badge-success">Governed Architecture</span>
              <h2 className="public-section-title" style={{ marginTop: "8px" }}>
                Your team stays in control of every critical action
              </h2>
              <p className="body-text" style={{ fontSize: "14px", maxWidth: "740px" }}>
                Six specialized assistant roles surface context-aware recommendations, while R0–R4 authority gates and SHA-256 payload hashes keep financial and external actions under explicit human approval.
              </p>
            </div>

            <div className="grid-12">
              {CORE_AGENTS.map((agent) => (
                <div key={agent.name} className="col-2 card-panel" style={{ padding: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "4px" }}>
                    <span style={{ fontSize: "12px", fontWeight: "800", color: "var(--primary)", fontFamily: "var(--font-mono)" }}>
                      {agent.name}
                    </span>
                    <span className="status-badge badge-muted" style={{ fontSize: "9px" }}>
                      {agent.tier}
                    </span>
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "6px" }}>
                    {agent.focus}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid-12">
              <div className="col-4 card-panel" style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <ShieldCheck size={20} color="var(--success)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-main)" }}>R0–R4 Risk Policy</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                    Read-only suggestions run freely; R3 purchase drafts require authorized Store Owner/Manager approval and payload hash validation.
                  </div>
                </div>
              </div>

              <div className="col-4 card-panel" style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <GitBranch size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-main)" }}>Clear System Boundaries</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                    Designed around Frappe/ERPNext as the planned system of record, Medusa v2 commerce, and transactional outbox synchronization.
                  </div>
                </div>
              </div>

              <div className="col-4 card-panel" style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <Terminal size={20} color="var(--ai-accent)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-main)" }}>Honest Demo Mode</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                    The interactive workspace runs locally in browser storage with synthetic Northstar Streetwear data—no simulated action claims live production side effects.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="public-section" style={{ paddingBottom: "64px" }}>
          <div className="public-container">
            <div
              className="card-panel-elevated"
              style={{
                padding: "28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "16px",
                borderLeft: "4px solid var(--primary)"
              }}
            >
              <div>
                <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0, color: "var(--text-main)" }}>
                  Inspect the working Retail / Omnichannel Demo Workspace
                </h2>
                <p className="body-text" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Walk through order-to-fulfillment, reserved stock, R3 purchase approvals, and role-aware controls in the interactive application.
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button type="button" onClick={() => navigate("/dashboard")} className="btn btn-primary" style={{ gap: "8px" }}>
                  <span>Launch Demo Workspace</span>
                  <ArrowRight size={16} />
                </button>
                <button type="button" onClick={() => navigate("/ai")} className="btn btn-secondary">
                  Open Saathi Co-pilot
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid var(--border-color)", padding: "24px 0", backgroundColor: "var(--bg-surface)" }}>
        <div className="public-container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", fontSize: "12px", color: "var(--text-muted)" }}>
          <span>VyapaarSaathi — Modular Business Operating System</span>
          <span>Built with React 19 + Vite • Demo Workspace uses synthetic local fixtures</span>
        </div>
      </footer>
    </div>
  );
};
