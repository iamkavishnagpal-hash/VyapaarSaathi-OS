import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import {
  APP_URL,
  CAPABILITIES_BENTO,
  CHARACTER_CAST,
  GOVERNANCE_TIERS,
  INDUSTRY_PACKS,
  SAATHI_AGENTS
} from "../data/siteContent.js";
import { ProductShowcase } from "../components/ProductShowcase.jsx";
import { ProductStoryFlow } from "../components/ProductStoryFlow.jsx";
import { InteractivePhoneDemo } from "../components/InteractivePhoneDemo.jsx";
import { heroFounder } from "../assets/charactersBundle.js";

const STATUS_CLASS = {
  IMPLEMENTED: "status-implemented",
  DEMO: "status-demo",
  PARTIAL: "status-partial",
  PLANNED: "status-planned"
};

export const HomePage = () => {
  const [selectedCharacterId, setSelectedCharacterId] = useState(CHARACTER_CAST[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeCharacter = CHARACTER_CAST.find((c) => c.id === selectedCharacterId) || CHARACTER_CAST[0];

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.42 }
      };

  return (
    <>
      {/* 1. CHARACTER-LED EDITORIAL HERO (Warm Ivory #F4EFE5) */}
      <section
        className="surface-ivory"
        style={{
          padding: "56px 0 80px",
          borderBottom: "1px solid var(--border-light)"
        }}
      >
        <div className="container">
          <div className="grid-12" style={{ alignItems: "center", gap: "40px" }}>
            <div className="span-6" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", alignSelf: "flex-start", flexWrap: "wrap" }}>
                <span className="status-pill status-implemented">VyapaarSaathi Business OS</span>
                <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.06em", color: "var(--brand-terracotta)", textTransform: "uppercase" }}>
                  Interactive Preview Ready
                </span>
              </div>

              <h1 className="hero-title" style={{ color: "var(--brand-ink)" }}>
                Your Entire Business.{" "}
                <span className="font-editorial" style={{ color: "var(--brand-forest)" }}>
                  Finally in Sync.
                </span>
              </h1>

              <p className="lead-copy muted-light" style={{ maxWidth: "540px" }}>
                One connected operating system uniting product identity, multi-location inventory, POS billing, orders, procurement, finance, and human-gated AI — crafted for ambitious Indian and global businesses.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "6px" }}>
                <a href={APP_URL} target="_blank" rel="noreferrer" className="btn btn-terracotta">
                  Explore Live Demo <ArrowUpRight size={17} />
                </a>
                <Link to="/book-a-demo" className="btn btn-light-secondary">
                  Book a Walkthrough <ArrowRight size={16} />
                </Link>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))",
                  gap: "16px",
                  paddingTop: "18px",
                  borderTop: "1px solid var(--border-light)"
                }}
              >
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 800, color: "var(--brand-ink)" }}>10+ Core Modules</div>
                  <div style={{ fontSize: "12px", color: "var(--text-dark-muted)" }}>POS, Stock, Orders, Finance</div>
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 800, color: "var(--brand-ink)" }}>R0–R4 Approval Gates</div>
                  <div style={{ fontSize: "12px", color: "var(--text-dark-muted)" }}>Human-signed AI actions</div>
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 800, color: "var(--brand-ink)" }}>7 Industry Packs</div>
                  <div style={{ fontSize: "12px", color: "var(--text-dark-muted)" }}>Retail to EPC roadmap</div>
                </div>
              </div>
            </div>

            {/* Right: 3D Indian D2C Founder + Deep Forest Live Telemetry Ledger */}
            <div className="span-6">
              <div
                style={{
                  backgroundColor: "var(--brand-sand)",
                  border: "1px solid var(--border-sand)",
                  borderRadius: "16px",
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px"
                }}
              >
                <div
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid var(--border-light)",
                    backgroundColor: "var(--brand-ivory)"
                  }}
                >
                  <img
                    src={heroFounder}
                    alt="3D stylized portrait of an Indian business founder operating VyapaarSaathi Business OS on mobile"
                    style={{ width: "100%", height: "auto", display: "block", maxHeight: "410px", objectFit: "cover" }}
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
                    gap: "10px"
                  }}
                >
                  <div
                    style={{
                      padding: "14px",
                      borderRadius: "10px",
                      backgroundColor: "var(--brand-forest)",
                      color: "var(--brand-ivory)"
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "var(--brand-copper)", fontWeight: 700, letterSpacing: "0.08em" }}>
                      COMMAND CENTRE (DEMO)
                    </div>
                    <div className="tabular-nums" style={{ fontSize: "18px", fontWeight: 800, marginTop: "4px" }}>
                      ₹21,994.00
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--brand-sand)", marginTop: "2px" }}>
                      Today&apos;s Flagship Sales
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "14px",
                      borderRadius: "10px",
                      backgroundColor: "var(--brand-paper)",
                      border: "1px solid var(--border-light)"
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "var(--brand-terracotta)", fontWeight: 700, letterSpacing: "0.08em" }}>
                      R3 APPROVAL GATE
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: 800, color: "var(--brand-ink)", marginTop: "4px" }}>
                      2 PO Drafts Awaiting Sign-Off
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--text-dark-muted)", marginTop: "2px" }}>
                      Zero silent supplier spend
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHONE + DESKTOP HARDWARE DUO & CONNECTED SPINE (Paper White #FBF8F2) */}
      <section className="surface-paper section" style={{ borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <motion.div {...fadeProps}>
            <div className="grid-12" style={{ alignItems: "end", marginBottom: "36px", gap: "20px" }}>
              <div className="span-7">
                <span className="overline" style={{ color: "var(--brand-terracotta)" }}>
                  One Connected Operating System
                </span>
                <h2 className="h1-title" style={{ color: "var(--brand-ink)" }}>
                  Stop stitching five disconnected tools together.
                </h2>
              </div>
              <div className="span-5">
                <p className="muted-light" style={{ margin: 0, fontSize: "16px", lineHeight: 1.65 }}>
                  Step through the mobile intake and watch the desktop workspace update in lockstep — from hang-tag capture to inventory deduction and INR receivables.
                </p>
              </div>
            </div>

            <InteractivePhoneDemo />

            <div className="grid-2" style={{ gap: "20px", marginTop: "36px" }}>
              <div
                style={{
                  padding: "26px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-light)",
                  backgroundColor: "var(--brand-ivory)"
                }}
              >
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--brand-terracotta)", marginBottom: "8px" }}>
                  Fragmented Tools
                </div>
                <h3 className="h3-title" style={{ marginBottom: "10px" }}>
                  Disconnected billing, godown &amp; chats
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "var(--text-dark-muted)", display: "flex", flexDirection: "column", gap: "8px", lineHeight: 1.55 }}>
                  <li>Stock counts drift between counter POS, warehouse, and online orders.</li>
                  <li>Supplier purchase orders happen in chats without approval trails.</li>
                  <li>Owners wait until month-end to see real receivables and margin.</li>
                </ul>
              </div>

              <div
                style={{
                  padding: "26px",
                  borderRadius: "12px",
                  border: "1px solid var(--brand-forest)",
                  backgroundColor: "var(--brand-forest)",
                  color: "var(--brand-ivory)"
                }}
              >
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--brand-copper)", marginBottom: "8px" }}>
                  VyapaarSaathi Foundation
                </div>
                <h3 className="h3-title" style={{ marginBottom: "10px", color: "var(--brand-ivory)" }}>
                  One shared operational state
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "var(--brand-sand)", display: "flex", flexDirection: "column", gap: "8px", lineHeight: 1.55 }}>
                  <li>Every POS bill and order updates multi-location inventory immediately.</li>
                  <li>High-impact POs and adjustments pause cleanly at the R3 approval gate.</li>
                  <li>Saathi AI surfaces daily priorities without silent autonomous changes.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. EXPRESSIVE 3D CHARACTER STORIES — 8 PERSONAS (Deep Forest #244C3B) */}
      <section className="surface-forest section">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "36px" }}>
            <div style={{ maxWidth: "680px" }}>
              <span className="overline" style={{ color: "var(--brand-copper)" }}>
                Built for Modern Indian Founders &amp; Operators
              </span>
              <h2 className="h1-title" style={{ color: "var(--brand-ivory)" }}>
                Meet the leaders running on one shared spine.
              </h2>
              <p className="muted-dark" style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.6 }}>
                Select an operator persona to inspect how VyapaarSaathi adapts across D2C retail, fashion, QSR, distribution, manufacturing, services, EPC, and finance.
              </p>
            </div>
            <span className="status-pill status-partial">Illustrative Role Personas</span>
          </div>

          <div className="grid-12" style={{ gap: "24px", alignItems: "stretch" }}>
            <div className="span-7" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(158px, 1fr))", gap: "12px" }}>
              {CHARACTER_CAST.map((char) => {
                const isSelected = char.id === activeCharacter.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => setSelectedCharacterId(char.id)}
                    aria-pressed={isSelected}
                    style={{
                      textAlign: "left",
                      padding: "10px",
                      borderRadius: "10px",
                      border: isSelected ? "1px solid var(--brand-terracotta)" : "1px solid var(--border-forest)",
                      backgroundColor: isSelected ? "var(--brand-ink)" : "var(--brand-forest-deep)",
                      color: "var(--brand-ivory)",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      transition: "border-color 150ms ease, background-color 150ms ease"
                    }}
                  >
                    <div style={{ borderRadius: "6px", overflow: "hidden", aspectRatio: "4 / 3", backgroundColor: "var(--brand-ivory)" }}>
                      <img src={char.image} alt={char.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 700 }}>{char.name}</div>
                      <div style={{ fontSize: "11px", color: "var(--brand-copper)", fontWeight: 600 }}>{char.role}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="span-5">
              <div
                className="editorial-panel"
                style={{
                  height: "100%",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                    <span className="status-pill status-implemented">{activeCharacter.industry}</span>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-copper)" }}>{activeCharacter.badge}</span>
                  </div>
                  <div style={{ borderRadius: "10px", overflow: "hidden", marginBottom: "16px", border: "1px solid var(--border-forest)" }}>
                    <img
                      src={activeCharacter.image}
                      alt={activeCharacter.alt}
                      style={{ width: "100%", maxHeight: "260px", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <h3 className="font-display" style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 700, color: "var(--brand-ivory)" }}>
                    {activeCharacter.headline}
                  </h3>
                  <p className="muted-dark" style={{ margin: 0, fontSize: "15px", lineHeight: 1.6 }}>
                    {activeCharacter.workflow}
                  </p>
                </div>

                <Link to="/industries" className="btn btn-terracotta" style={{ alignSelf: "flex-start" }}>
                  Explore {activeCharacter.industry} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 9-STAGE CONNECTED WORKFLOW SPINE (Warm Ivory #F4EFE5 -> Forest Panel) */}
      <section className="surface-ivory section" style={{ borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "32px" }}>
            <span className="overline" style={{ color: "var(--brand-terracotta)" }}>
              End-to-End Product Story
            </span>
            <h2 className="h1-title" style={{ color: "var(--brand-ink)" }}>
              From physical product on the shelf to live business intelligence.
            </h2>
            <p className="muted-light" style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.6 }}>
              Follow how a single physical item moves through camera intake, AI identity, SKU/barcode assignment, inventory, orders, fulfilment, and owner intelligence.
            </p>
          </div>
          <div
            style={{
              backgroundColor: "var(--brand-forest)",
              borderRadius: "16px",
              padding: "28px",
              border: "1px solid var(--border-light)"
            }}
          >
            <ProductStoryFlow />
          </div>
        </div>
      </section>

      {/* 5. REAL APPLICATION SCREENS + ARCHITECTURAL LEDGER INDEX (Ink #171714) */}
      <section className="surface-dark section">
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "32px" }}>
            <span className="overline" style={{ color: "var(--brand-copper)" }}>
              Inside the Real Application
            </span>
            <h2 className="h1-title" style={{ color: "var(--brand-ivory)" }}>
              Genuine screens from VyapaarSaathi Business OS.
            </h2>
            <p className="muted-dark" style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.6 }}>
              Unretouched Playwright captures of the live React workspace running synthetic Northstar Streetwear fixtures.
            </p>
          </div>
          <ProductShowcase />

          {/* Architectural Ledger of 10 Capabilities */}
          <div style={{ marginTop: "64px", paddingTop: "48px", borderTop: "1px solid var(--border-dark)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "28px" }}>
              <div>
                <span className="overline" style={{ color: "var(--brand-copper)" }}>
                  Capability Ledger
                </span>
                <h3 className="h2-title" style={{ color: "var(--brand-ivory)" }}>
                  10 connected modules — honestly labeled by build state.
                </h3>
              </div>
              <Link to="/platform" className="btn btn-dark-secondary">
                Inspect Platform Architecture <ArrowRight size={16} />
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1px",
                backgroundColor: "var(--border-dark)",
                border: "1px solid var(--border-dark)",
                borderRadius: "12px",
                overflow: "hidden"
              }}
            >
              {CAPABILITIES_BENTO.map((cap, i) => (
                <div
                  key={cap.id}
                  style={{
                    backgroundColor: "var(--brand-ink)",
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "12px"
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--brand-copper)" }}>
                        {String(i + 1).padStart(2, "0")} · {cap.metric}
                      </span>
                      <span className={`status-pill ${STATUS_CLASS[cap.status] || "status-demo"}`}>{cap.status}</span>
                    </div>
                    <h4 className="font-display" style={{ margin: "0 0 8px", fontSize: "17px", fontWeight: 700, color: "var(--brand-ivory)" }}>
                      {cap.title}
                    </h4>
                    <p className="muted-dark" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>
                      {cap.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAATHI AI & HUMAN-CONTROLLED GOVERNANCE R0–R4 (Warm Ivory #F4EFE5) */}
      <section className="surface-ivory section" style={{ borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "36px" }}>
            <div style={{ maxWidth: "700px" }}>
              <span className="overline" style={{ color: "var(--brand-terracotta)" }}>
                Saathi AI &amp; R0–R4 Governance
              </span>
              <h2 className="h1-title" style={{ color: "var(--brand-ink)" }}>
                Six domain specialists. Always human-controlled.
              </h2>
              <p className="muted-light" style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.6 }}>
                Instead of one opaque chatbot, Saathi organizes operational intelligence across six specialized roles — bounded by deterministic R0–R4 approval gates.
              </p>
            </div>
            <Link to="/ai-governance" className="btn btn-light-secondary">
              Inspect AI Governance <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3" style={{ gap: "16px", marginBottom: "40px" }}>
            {SAATHI_AGENTS.map((agent) => (
              <div key={agent.code} className="editorial-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: 800, fontSize: "15px", color: "var(--brand-forest)" }}>
                    <Sparkles size={15} style={{ color: "var(--brand-terracotta)" }} /> {agent.code}
                  </span>
                  <span className={`status-pill ${STATUS_CLASS[agent.status] || "status-demo"}`}>{agent.status}</span>
                </div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--brand-ink)" }}>{agent.domain}</div>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>{agent.focus}</p>
                <div style={{ paddingTop: "10px", borderTop: "1px solid var(--border-light)", fontSize: "12px", color: "var(--text-dark-muted)" }}>
                  <strong style={{ color: "var(--brand-terracotta)" }}>Guardrail:</strong> {agent.guardrail}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
            {GOVERNANCE_TIERS.map((g) => (
              <div
                key={g.tier}
                style={{
                  backgroundColor: "var(--brand-paper)",
                  border: "1px solid var(--border-light)",
                  borderRadius: "12px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--brand-forest)" }}>{g.tier}</span>
                  <ShieldCheck size={17} style={{ color: "var(--brand-terracotta)" }} />
                </div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--brand-ink)" }}>{g.label}</div>
                <p className="muted-light" style={{ margin: 0, fontSize: "13px", lineHeight: 1.5 }}>{g.rule}</p>
                <div style={{ fontSize: "12px", color: "var(--brand-ink)", paddingTop: "8px", borderTop: "1px solid var(--border-light)" }}>
                  <strong>Example:</strong> {g.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRY PACKS & INVESTOR ROADMAP (Paper White #FBF8F2) */}
      <section className="surface-paper section" style={{ borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "32px" }}>
            <div style={{ maxWidth: "680px" }}>
              <span className="overline" style={{ color: "var(--brand-forest)" }}>
                Modular Industry Architecture
              </span>
              <h2 className="h1-title" style={{ color: "var(--brand-ink)" }}>
                One foundation, seven tailored industry packs.
              </h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link to="/architecture-roadmap" className="btn btn-light-secondary">
                <Compass size={16} /> Roadmap &amp; Status
              </Link>
              <Link to="/industries" className="btn btn-light-primary">
                View All 7 Packs <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            {INDUSTRY_PACKS.map((pack) => (
              <div
                key={pack.id}
                style={{
                  padding: "22px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-light)",
                  backgroundColor: "var(--brand-ivory)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <Layers size={18} style={{ color: "var(--brand-forest)" }} />
                  <span className={`status-pill ${STATUS_CLASS[pack.status] || "status-planned"}`}>{pack.status}</span>
                </div>
                <h3 className="font-display" style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>{pack.name}</h3>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>{pack.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CONVERSION EXPERIENCE (Deep Forest #244C3B) */}
      <section className="surface-forest section">
        <div className="container">
          <div
            className="editorial-panel"
            style={{
              padding: "44px 36px",
              borderRadius: "16px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "24px"
            }}
          >
            <div style={{ maxWidth: "620px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-copper)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                Pilot &amp; Early Access — Custom Scope
              </div>
              <h2 className="h1-title" style={{ margin: "10px 0 12px", color: "var(--brand-ivory)" }}>
                Ready to see your business operations in sync?
              </h2>
              <p className="muted-dark" style={{ margin: 0, fontSize: "16px", lineHeight: 1.65 }}>
                Explore the interactive Northstar Streetwear demo workspace right now, or book a founder-led walkthrough for your team or investment review.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a href={APP_URL} target="_blank" rel="noreferrer" className="btn btn-terracotta">
                Launch Live Demo <ArrowUpRight size={17} />
              </a>
              <Link to="/early-access" className="btn btn-dark-secondary">
                Request Early Access <CheckCircle2 size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
