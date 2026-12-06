import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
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
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45 }
      };

  return (
    <>
      {/* SECTION A: CINEMATIC HYBRID HERO (#0B1220) */}
      <section
        className="surface-dark"
        style={{
          padding: "72px 0 88px",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 82% 18%, rgba(37, 99, 235, 0.22) 0%, rgba(11, 18, 32, 0) 48%), #0B1220"
        }}
      >
        <div className="container">
          <div className="grid-12" style={{ alignItems: "center", gap: "36px" }}>
            <div className="span-6" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start" }}>
                <span className="status-pill status-demo">VyapaarSaathi Business OS</span>
                <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--brand-cyan)" }}>
                  Interactive Preview Ready
                </span>
              </div>

              <h1
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: "clamp(2.4rem, 4.5vw, 3.75rem)",
                  lineHeight: 1.06,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "var(--text-light-main)"
                }}
              >
                Your Entire Business.{" "}
                <span className="font-serif-accent" style={{ color: "var(--brand-sky)", fontWeight: 400 }}>
                  Finally in Sync.
                </span>
              </h1>

              <p
                style={{
                  margin: 0,
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "var(--text-light-muted)",
                  maxWidth: "560px"
                }}
              >
                One connected Business Operating System uniting inventory, POS billing, orders, purchases, finance, and human-gated AI — built for ambitious Indian and global businesses.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "6px" }}>
                <a href={APP_URL} target="_blank" rel="noreferrer" className="btn btn-blue-primary">
                  Explore Live Demo <ArrowUpRight size={17} />
                </a>
                <Link to="/book-a-demo" className="btn btn-dark-secondary">
                  Book a Walkthrough <ArrowRight size={16} />
                </Link>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: "12px",
                  paddingTop: "12px",
                  borderTop: "1px solid var(--border-dark)"
                }}
              >
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-light-main)" }}>10+ Core Modules</div>
                  <div style={{ fontSize: "12px", color: "var(--text-light-muted)" }}>POS, Stock, Orders, Finance</div>
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-light-main)" }}>R0–R4 Approval Gates</div>
                  <div style={{ fontSize: "12px", color: "var(--text-light-muted)" }}>Human-signed AI actions</div>
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-light-main)" }}>7 Industry Packs</div>
                  <div style={{ fontSize: "12px", color: "var(--text-light-muted)" }}>Retail to EPC roadmap</div>
                </div>
              </div>
            </div>

            {/* Right: 3D Indian D2C Founder + Floating OS Glass Cards */}
            <div className="span-6">
              <div
                className="glass-panel"
                style={{
                  padding: "20px",
                  position: "relative",
                  borderRadius: "24px",
                  background: "linear-gradient(165deg, rgba(15, 23, 42, 0.92) 0%, rgba(11, 18, 32, 0.96) 100%)"
                }}
              >
                <div
                  style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: "1px solid rgba(96, 165, 250, 0.22)",
                    backgroundColor: "#0B1220"
                  }}
                >
                  <img
                    src={heroFounder}
                    alt="3D stylized portrait of an Indian business founder operating VyapaarSaathi Business OS on mobile"
                    style={{ width: "100%", height: "auto", display: "block", maxHeight: "420px", objectFit: "cover" }}
                  />
                </div>

                {/* Live Sync Strip Below Portrait (no overlap on face) */}
                <div
                  style={{
                    marginTop: "14px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: "10px"
                  }}
                >
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(37, 99, 235, 0.14)",
                      border: "1px solid rgba(59, 130, 246, 0.35)"
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "var(--brand-cyan)", fontWeight: 700 }}>COMMAND CENTRE (DEMO)</div>
                    <div style={{ fontSize: "16px", fontWeight: 800, color: "#FFFFFF", marginTop: "2px" }}>₹21,994.00</div>
                  </div>
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid var(--border-dark)"
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "var(--text-light-muted)", fontWeight: 700 }}>R3 APPROVAL GATE</div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#FFFFFF", marginTop: "2px" }}>2 PO Drafts Awaiting Sign-Off</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: ONE CONNECTED PLATFORM (#FFFFFF) */}
      <section className="surface-light" style={{ padding: "84px 0" }}>
        <div className="container">
          <motion.div {...fadeProps}>
            <div style={{ maxWidth: "740px", marginBottom: "40px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-blue)" }}>
                One Connected Platform
              </span>
              <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
                Stop stitching five disconnected tools together.
              </h2>
              <p className="muted-light" style={{ margin: 0, fontSize: "17px", lineHeight: 1.6 }}>
                Growing businesses lose hours reconciling spreadsheets, WhatsApp orders, billing software, and godown stock. VyapaarSaathi unifies them on one shared operational spine.
              </p>
            </div>

            <div className="grid-2" style={{ gap: "20px", marginBottom: "28px" }}>
              <div
                style={{
                  padding: "28px",
                  borderRadius: "18px",
                  border: "1px solid var(--border-light)",
                  backgroundColor: "#F8FAFC"
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", color: "#B91C1C", marginBottom: "10px" }}>
                  Fragmented Operations
                </div>
                <h3 className="font-display" style={{ margin: "0 0 12px", fontSize: "20px", fontWeight: 700 }}>
                  Disconnected billing, stock &amp; chats
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "var(--text-dark-muted)", display: "flex", flexDirection: "column", gap: "8px", lineHeight: 1.5 }}>
                  <li>Stock counts drift between counter POS, warehouse, and online orders.</li>
                  <li>Supplier purchase orders happen in chats without approval trails.</li>
                  <li>Owners wait until month-end to see real receivables and margin.</li>
                </ul>
              </div>

              <div
                style={{
                  padding: "28px",
                  borderRadius: "18px",
                  border: "1px solid rgba(37, 99, 235, 0.28)",
                  background: "linear-gradient(180deg, rgba(37, 99, 235, 0.06) 0%, #FFFFFF 100%)"
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", color: "var(--brand-blue)", marginBottom: "10px" }}>
                  VyapaarSaathi Foundation
                </div>
                <h3 className="font-display" style={{ margin: "0 0 12px", fontSize: "20px", fontWeight: 700 }}>
                  One shared operational state
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "var(--text-dark-main)", display: "flex", flexDirection: "column", gap: "8px", lineHeight: 1.5 }}>
                  <li>Every POS bill and order updates multi-location inventory immediately.</li>
                  <li>High-impact POs and adjustments pause cleanly at the R3 approval gate.</li>
                  <li>Saathi AI surfaces daily priorities without silent autonomous changes.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION C: MEET THE BUSINESS OWNERS — 3D CHARACTER CAST (#0B1220) */}
      <section className="surface-dark" style={{ padding: "88px 0" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "36px" }}>
            <div style={{ maxWidth: "660px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-cyan)" }}>
                Built for Real Operators
              </span>
              <h2 className="font-display" style={{ margin: "10px 0 10px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
                Meet the founders &amp; teams VyapaarSaathi is built for.
              </h2>
              <p className="muted-dark" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
                Select an operator persona below to see how one Business OS adapts across retail, fashion, food, distribution, EPC, and finance.
              </p>
            </div>
            <span className="status-pill status-demo">Illustrative Role Personas</span>
          </div>

          <div className="grid-12" style={{ gap: "24px", alignItems: "stretch" }}>
            {/* Character Grid */}
            <div className="span-7" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "14px" }}>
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
                      padding: "12px",
                      borderRadius: "16px",
                      border: isSelected ? "1px solid var(--brand-sky)" : "1px solid var(--border-dark)",
                      backgroundColor: isSelected ? "rgba(37, 99, 235, 0.16)" : "rgba(15, 23, 42, 0.72)",
                      color: "var(--text-light-main)",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      transition: "border-color 150ms ease, transform 150ms ease"
                    }}
                  >
                    <div style={{ borderRadius: "10px", overflow: "hidden", aspectRatio: "4 / 3", backgroundColor: "#0B1220" }}>
                      <img src={char.image} alt={char.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700 }}>{char.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--brand-cyan)", fontWeight: 600 }}>{char.role}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Character Detail */}
            <div className="span-5">
              <div
                className="glass-panel"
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
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-cyan)" }}>{activeCharacter.badge}</span>
                  </div>
                  <div style={{ borderRadius: "14px", overflow: "hidden", marginBottom: "16px", border: "1px solid var(--border-dark)" }}>
                    <img
                      src={activeCharacter.image}
                      alt={activeCharacter.alt}
                      style={{ width: "100%", maxHeight: "260px", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <h3 className="font-display" style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 700, color: "#FFFFFF" }}>
                    {activeCharacter.headline}
                  </h3>
                  <p className="muted-dark" style={{ margin: 0, fontSize: "15px", lineHeight: 1.6 }}>
                    {activeCharacter.workflow}
                  </p>
                </div>

                <Link to="/industries" className="btn btn-blue-primary" style={{ alignSelf: "flex-start" }}>
                  Explore {activeCharacter.industry} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: 10 BUSINESS OS CAPABILITIES BENTO (#F5F1E8) */}
      <section className="surface-warm" style={{ padding: "88px 0" }}>
        <div className="container">
          <div style={{ maxWidth: "700px", marginBottom: "36px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-blue)" }}>
              Core Capabilities
            </span>
            <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
              10 connected Business OS modules. Zero bloat.
            </h2>
            <p className="muted-light" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
              Every capability is labeled honestly by its current build state in the workspace.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "16px"
            }}
          >
            {CAPABILITIES_BENTO.map((cap) => (
              <div
                key={cap.id}
                className="bento-card"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid var(--border-warm)",
                  borderRadius: "16px",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <span className={`status-pill ${STATUS_CLASS[cap.status] || "status-demo"}`}>{cap.status}</span>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--brand-blue)" }}>{cap.metric}</span>
                  </div>
                  <h3 className="font-display" style={{ margin: "0 0 8px", fontSize: "18px", fontWeight: 700, color: "var(--text-dark-main)" }}>
                    {cap.title}
                  </h3>
                  <p className="muted-light" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>
                    {cap.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: ANIMATED END-TO-END PRODUCT STORY (#0B1220) */}
      <section className="surface-dark" style={{ padding: "88px 0" }}>
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "36px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-cyan)" }}>
              End-to-End Product Story
            </span>
            <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
              From physical product on the shelf to live business intelligence.
            </h2>
            <p className="muted-dark" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
              Follow how a single physical item moves through camera intake, AI identity, SKU/barcode assignment, inventory, orders, fulfilment, and owner intelligence.
            </p>
          </div>
          <ProductStoryFlow />
        </div>
      </section>

      {/* SECTION F: INTERACTIVE PHONE + DESKTOP SYNC DEMO (#FFFFFF) */}
      <section className="surface-light" style={{ padding: "88px 0" }}>
        <div className="container">
          <div style={{ maxWidth: "720px", marginBottom: "36px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-blue)" }}>
              Interactive Walkthrough
            </span>
            <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
              See mobile capture &amp; desktop operations work together.
            </h2>
            <p className="muted-light" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
              Step through the workflow manually or press Auto-Play to watch how each action syncs across modules.
            </p>
          </div>
          <InteractivePhoneDemo />
        </div>
      </section>

      {/* SECTION G: GENUINE PRODUCT SCREENSHOTS (#171C1B OBSIDIAN) */}
      <section className="surface-obsidian" style={{ padding: "88px 0" }}>
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "32px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-cyan)" }}>
              Inside the Real Application
            </span>
            <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
              Genuine screens from VyapaarSaathi Business OS.
            </h2>
            <p className="muted-dark" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
              Unretouched Playwright captures of the live React workspace running synthetic Northstar Streetwear fixtures.
            </p>
          </div>
          <ProductShowcase />
        </div>
      </section>

      {/* SECTION H: SAATHI AI CO-PILOT (#0B1220) */}
      <section className="surface-dark" style={{ padding: "88px 0" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "36px" }}>
            <div style={{ maxWidth: "700px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-cyan)" }}>
                Saathi AI Co-Pilot
              </span>
              <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
                Six domain specialists. Always human-controlled.
              </h2>
              <p className="muted-dark" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
                Instead of one vague chatbot, Saathi organizes operational recommendations across six specialized roles — with deterministic R0–R4 guardrails.
              </p>
            </div>
            <Link to="/ai-governance" className="btn btn-dark-secondary">
              Inspect AI Governance <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3" style={{ gap: "16px" }}>
            {SAATHI_AGENTS.map((agent) => (
              <div key={agent.code} className="glass-panel" style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: 800, fontSize: "15px", color: "var(--brand-cyan)" }}>
                    <Sparkles size={15} /> {agent.code}
                  </span>
                  <span className={`status-pill ${STATUS_CLASS[agent.status] || "status-demo"}`}>{agent.status}</span>
                </div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#FFFFFF" }}>{agent.domain}</div>
                <p className="muted-dark" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>{agent.focus}</p>
                <div style={{ paddingTop: "10px", borderTop: "1px solid var(--border-dark)", fontSize: "12px", color: "#CBD5E1" }}>
                  <strong style={{ color: "var(--brand-sky)" }}>Guardrail:</strong> {agent.guardrail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I: INDUSTRY SOLUTIONS (#FFFFFF) */}
      <section className="surface-light" style={{ padding: "84px 0" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "32px" }}>
            <div style={{ maxWidth: "680px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-blue)" }}>
                Modular Industry Architecture
              </span>
              <h2 className="font-display" style={{ margin: "10px 0 10px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
                One foundation, tailored industry packs.
              </h2>
            </div>
            <Link to="/industries" className="btn btn-light-secondary">
              View All 7 Packs <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            {INDUSTRY_PACKS.map((pack) => (
              <div
                key={pack.id}
                style={{
                  padding: "22px",
                  borderRadius: "16px",
                  border: "1px solid var(--border-light)",
                  backgroundColor: "#F8FAFC",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <Layers size={18} style={{ color: "var(--brand-blue)" }} />
                  <span className={`status-pill ${STATUS_CLASS[pack.status] || "status-planned"}`}>{pack.status}</span>
                </div>
                <h3 className="font-display" style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>{pack.name}</h3>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>{pack.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION J: TRUST & GOVERNANCE R0–R4 (#F5F1E8) */}
      <section className="surface-warm" style={{ padding: "84px 0" }}>
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "32px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-blue)" }}>
              Trust &amp; Governance
            </span>
            <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800 }}>
              Human-controlled consequential actions (R0–R4).
            </h2>
            <p className="muted-light" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
              Every action inside VyapaarSaathi is classified by operational risk so AI assists speed without bypassing human accountability.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
            {GOVERNANCE_TIERS.map((g) => (
              <div
                key={g.tier}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid var(--border-warm)",
                  borderRadius: "16px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--brand-blue)" }}>{g.tier}</span>
                  <ShieldCheck size={17} style={{ color: "var(--brand-blue)" }} />
                </div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-dark-main)" }}>{g.label}</div>
                <p className="muted-light" style={{ margin: 0, fontSize: "13px", lineHeight: 1.5 }}>{g.rule}</p>
                <div style={{ fontSize: "12px", color: "var(--text-dark-main)", paddingTop: "8px", borderTop: "1px solid var(--border-warm)" }}>
                  <strong>Example:</strong> {g.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION K: INVESTOR & FINAL CTA (#0B1220) */}
      <section className="surface-dark" style={{ padding: "88px 0" }}>
        <div className="container">
          <div
            className="glass-panel"
            style={{
              padding: "40px 32px",
              borderRadius: "24px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "24px",
              background: "linear-gradient(135deg, rgba(37, 99, 235, 0.18) 0%, rgba(15, 23, 42, 0.92) 70%)"
            }}
          >
            <div style={{ maxWidth: "620px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: 700, color: "var(--brand-cyan)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                <Cpu size={15} /> Pilot &amp; Early Access — Custom Scope
              </div>
              <h2 className="font-display" style={{ margin: "10px 0 12px", fontSize: "clamp(1.75rem, 3vw, 2.4rem)", fontWeight: 800, color: "#FFFFFF" }}>
                Ready to see your business operations in sync?
              </h2>
              <p className="muted-dark" style={{ margin: 0, fontSize: "16px", lineHeight: 1.6 }}>
                Explore the interactive Northstar Streetwear demo workspace right now, or book a founder-led walkthrough for your team or investment review.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a href={APP_URL} target="_blank" rel="noreferrer" className="btn btn-blue-primary">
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
