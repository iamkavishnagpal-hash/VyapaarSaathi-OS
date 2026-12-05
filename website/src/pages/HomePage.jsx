import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Layers, GitBranch } from "lucide-react";
import { SeoHead } from "../components/SeoHead.jsx";
import { ProductShowcase } from "../components/ProductShowcase.jsx";
import { PLATFORM_FEATURES, INDUSTRY_PACKS } from "../data/siteContent.js";

const STATUS_CLASS = {
  IMPLEMENTED: "status-implemented",
  DEMO: "status-demo",
  PARTIAL: "status-partial",
  PLANNED: "status-planned"
};

export const HomePage = () => {
  return (
    <>
      <SeoHead
        title="VyapaarSaathi — Business OS for Connected Operations"
        description="Your business deserves more than disconnected tools. One connected workspace for operations, inventory, procurement, and human-gated AI."
      />

      {/* S1: PREMIUM HERO (Obsidian) */}
      <section className="surface-obsidian section" style={{ borderBottom: "1px solid var(--brand-obsidian-border)" }}>
        <div className="container">
          <div className="grid-12" style={{ alignItems: "center" }}>
            <div className="span-7" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <span className="overline" style={{ color: "var(--brand-brass)", margin: 0 }}>
                VyapaarSaathi Business OS • Stage 0 Public Preview
              </span>
              <h1 className="hero-title">
                Your business deserves{" "}
                <span className="font-editorial" style={{ fontStyle: "italic", fontWeight: 400, color: "#E2BD8B" }}>
                  more than
                </span>{" "}
                disconnected tools.
              </h1>
              <p className="lead-copy muted-dark" style={{ maxWidth: "580px" }}>
                One connected workspace for the way your business actually operates. Unify daily operations, inventory,
                orders, procurement, and AI-assisted drafts behind explicit human approval.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link to="/platform" className="btn btn-dark-primary">
                  Explore the Platform <ArrowRight size={16} />
                </Link>
                <Link to="/book-a-demo" className="btn btn-dark-secondary">
                  Book a Product Walkthrough
                </Link>
              </div>
              <p className="muted-dark" style={{ fontSize: "12px", margin: 0 }}>
                Interactive React 19 + Vite 6 prototype in Stage 0. Backend services (Frappe/ERPNext, Medusa v2, Puck) are planned targets.
              </p>
            </div>

            <div className="span-5">
              <div
                style={{
                  border: "1px solid var(--brand-obsidian-border)",
                  borderRadius: "12px",
                  backgroundColor: "var(--brand-obsidian-soft)",
                  overflow: "hidden"
                }}
              >
                <div
                  style={{
                    padding: "10px 14px",
                    borderBottom: "1px solid var(--brand-obsidian-border)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "11px"
                  }}
                >
                  <span style={{ color: "var(--brand-olive-light)" }}>app.vyapaarsaathi.com (proposed)</span>
                  <span style={{ color: "#E2BD8B", fontWeight: 600 }}>Interactive Demo Preview — Synthetic Data</span>
                </div>
                <img
                  src="/screenshots/01-dashboard.png"
                  alt="VyapaarSaathi Owner Command Centre preview with synthetic Northstar Streetwear data"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S2: REAL PRODUCT INTERFACE SHOWCASE (Obsidian Soft) */}
      <section className="surface-obsidian-soft section" style={{ borderBottom: "1px solid var(--brand-obsidian-border)" }}>
        <div className="container">
          <div style={{ maxWidth: "720px", marginBottom: "36px" }}>
            <span className="overline" style={{ color: "var(--brand-brass)" }}>Real Product Evidence</span>
            <h2 className="h1-title" style={{ marginBottom: "12px" }}>Inspect the actual working prototype.</h2>
            <p className="lead-copy muted-dark">
              Every screen below is captured directly from our React 19 workspace using synthetic Northstar Streetwear demo fixtures.
            </p>
          </div>
          <ProductShowcase />
        </div>
      </section>

      {/* S3: EMOTIONAL BUSINESS PROBLEM (Warm Porcelain) */}
      <section className="surface-porcelain section">
        <div className="container">
          <div style={{ maxWidth: "680px", marginBottom: "40px" }}>
            <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>The Operational Reality</span>
            <h2 className="h1-title" style={{ marginBottom: "12px" }}>
              Running a growing business often means bridging five disconnected tools by hand.
            </h2>
            <p className="lead-copy muted-light">
              When billing, stock, supplier chats, and approvals live in separate places, owners spend their day reconciling rather than deciding.
            </p>
          </div>

          <div className="grid-12">
            {[
              { title: "Constant Tool Switching", desc: "Accounting in one ledger, customer orders in chat threads, and stock counts in spreadsheets." },
              { title: "Unclear Stock Availability", desc: "Physical shelf counts rarely reflect reserved orders or stock in transit between branches." },
              { title: "Repetitive Manual Coordination", desc: "Teams re-enter invoices, purchase drafts, and dispatch updates across disconnected systems." },
              { title: "Delayed Financial Decisions", desc: "Without unified operational context, cash-flow and reorder risks surface too late." }
            ].map((item, idx) => (
              <div key={item.title} className="span-3 editorial-card">
                <div className="tabular-nums" style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-brass-ink)", marginBottom: "10px" }}>
                  0{idx + 1}
                </div>
                <h3 className="h3-title" style={{ marginBottom: "8px" }}>{item.title}</h3>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S4: PRODUCT TRANSFORMATION (Obsidian) */}
      <section className="surface-obsidian section">
        <div className="container">
          <div style={{ maxWidth: "680px", marginBottom: "40px" }}>
            <span className="overline" style={{ color: "var(--brand-brass)" }}>The Transformation</span>
            <h2 className="h1-title" style={{ marginBottom: "12px" }}>From fragmented workflows to controlled execution.</h2>
          </div>

          <div className="grid-12">
            {[
              { step: "01", title: "Fragmented Workflows", desc: "Orders, stock, and supplier quotes scattered across chat and spreadsheets." },
              { step: "02", title: "Connected Data", desc: "One shared operational foundation with a single source of truth per record." },
              { step: "03", title: "Clear Visibility", desc: "Location-wise availability, decoupled order/payment states, and INR cash context." },
              { step: "04", title: "Controlled Action", desc: "Human-gated R0–R4 approvals before consequential orders or POs execute." }
            ].map((stage) => (
              <div key={stage.step} className="span-3 editorial-card">
                <div className="tabular-nums" style={{ fontSize: "13px", fontWeight: 700, color: "var(--brand-brass)", marginBottom: "10px" }}>
                  Stage {stage.step}
                </div>
                <h3 className="h3-title" style={{ marginBottom: "8px" }}>{stage.title}</h3>
                <p className="muted-dark" style={{ margin: 0, fontSize: "14px" }}>{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S5: FEATURE STORYTELLING (Warm Porcelain) */}
      <section className="surface-porcelain section">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
            <div style={{ maxWidth: "680px" }}>
              <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Product Platform</span>
              <h2 className="h1-title" style={{ marginBottom: "12px" }}>Ten core capabilities, honestly labeled by stage.</h2>
              <p className="lead-copy muted-light">
                Every module explains what it does, why it matters, how it works, and its verified implementation status.
              </p>
            </div>
            <Link to="/features" className="btn btn-light-secondary">
              View All Features <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-12">
            {PLATFORM_FEATURES.map((feat) => (
              <div key={feat.name} className="span-6 editorial-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                  <h3 className="h3-title">{feat.name}</h3>
                  <span className={`status-pill ${STATUS_CLASS[feat.status]}`}>{feat.status}</span>
                </div>
                <p style={{ margin: 0, fontSize: "14px" }}><strong>What it does:</strong> {feat.what}</p>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}><strong>Why it matters:</strong> {feat.why}</p>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}><strong>How it works:</strong> {feat.how}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S6: SAATHI AI WORKFLOW (Obsidian) */}
      <section className="surface-obsidian section">
        <div className="container">
          <div className="grid-12" style={{ alignItems: "center" }}>
            <div className="span-5" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <span className="overline" style={{ color: "var(--brand-brass)", margin: 0 }}>
                Saathi Co-pilot • Scripted Demo Mode
              </span>
              <h2 className="h1-title">Quiet AI underneath. Clear human control on top.</h2>
              <p className="muted-dark" style={{ margin: 0 }}>
                Saathi routes questions across six specialist roles (ARJUN, MAYA, NETRA, CHANAKYA, PHANTOM, DHRUV), cites workspace records,
                and prepares drafts. It never executes consequential actions without your approval.
              </p>
              <span className="status-pill status-demo" style={{ alignSelf: "flex-start" }}>
                DEMO: Scripted Router (Live LLM Planned)
              </span>
            </div>

            <div className="span-7">
              <div className="grid-12">
                {[
                  { num: "01", label: "Request", detail: "Owner types or speaks an operational question (e.g., low stock or pending POs)." },
                  { num: "02", label: "Interpret & Cite", detail: "Router selects specialist agent and cites exact SKU or order records." },
                  { num: "03", label: "Prepare Draft", detail: "Creates a structured purchase or action draft with GST-inclusive totals." },
                  { num: "04", label: "Human R3 Sign-Off", detail: "Authorized Owner/Manager reviews payload hash and explicitly approves." }
                ].map((step) => (
                  <div key={step.num} className="span-6 editorial-card">
                    <div className="tabular-nums" style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-brass)", marginBottom: "6px" }}>
                      Step {step.num}
                    </div>
                    <h3 className="h3-title" style={{ marginBottom: "6px" }}>{step.label}</h3>
                    <p className="muted-dark" style={{ margin: 0, fontSize: "14px" }}>{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S7: INDUSTRY SOLUTIONS (Warm Porcelain) */}
      <section className="surface-porcelain section">
        <div className="container">
          <div style={{ maxWidth: "700px", marginBottom: "40px" }}>
            <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Industry Solutions</span>
            <h2 className="h1-title" style={{ marginBottom: "12px" }}>One shared foundation. Six modular vertical packs.</h2>
            <p className="lead-copy muted-light">
              Retail &amp; Omnichannel is our active Stage 0 interactive demo. Engineering/EPC and four additional packs are planned vertical expansions.
            </p>
          </div>

          <div className="grid-12">
            {INDUSTRY_PACKS.map((pack) => (
              <div key={pack.slug} className="span-4 editorial-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--brand-brass-ink)" }}>{pack.workflow}</span>
                    <span className={`status-pill ${STATUS_CLASS[pack.status]}`}>{pack.status}</span>
                  </div>
                  <h3 className="h3-title" style={{ marginBottom: "8px" }}>{pack.name}</h3>
                  <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}>{pack.summary}</p>
                </div>
                <Link to={pack.path} style={{ fontSize: "14px", fontWeight: 600, color: "var(--brand-obsidian)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  Explore {pack.name} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S8: HOW IT WORKS (Warm Porcelain Soft) */}
      <section className="surface-porcelain-soft section">
        <div className="container">
          <div style={{ maxWidth: "660px", marginBottom: "36px" }}>
            <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Adoption Path</span>
            <h2 className="h1-title">How a business adopts VyapaarSaathi.</h2>
          </div>

          <div className="grid-12">
            {[
              { step: "1. Discover", desc: "Explore the interactive demo previews and architecture boundaries." },
              { step: "2. Register", desc: "Request Stage 0 early access or a guided product walkthrough." },
              { step: "3. Configure Business", desc: "Define stores, warehouses, tax rules, and legal entity context (Stage 1+)." },
              { step: "4. Select Modules", desc: "Enable only the industry pack and workflows your team needs." },
              { step: "5. Invite Team", desc: "Assign Owner, Manager, Salesman, Warehouse, and Accountant roles." },
              { step: "6. Operate", desc: "Run daily orders, stock, and R0–R4 gated approvals in one workspace." }
            ].map((item) => (
              <div key={item.step} className="span-4 editorial-card">
                <h3 className="h3-title" style={{ marginBottom: "6px" }}>{item.step}</h3>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S9: TRUST & GOVERNANCE (Obsidian) */}
      <section className="surface-obsidian section">
        <div className="container">
          <div style={{ maxWidth: "700px", marginBottom: "36px" }}>
            <span className="overline" style={{ color: "var(--brand-brass)" }}>Trust &amp; Control</span>
            <h2 className="h1-title" style={{ marginBottom: "12px" }}>Designed around human oversight, not unchecked automation.</h2>
            <p className="lead-copy muted-dark">
              R0–R4 policy gating and SHA-256 payload hashing are demonstrated client-side in Demo Mode today; server-side RBAC, immutable audit logs, and tenant isolation are planned for Stage 1.
            </p>
          </div>

          <div className="grid-12">
            {[
              { icon: ShieldCheck, title: "R0–R4 Risk Policy", status: "DEMO", desc: "Separates read/draft actions (R0–R1) from external/financial actions (R3–R4) requiring explicit sign-off." },
              { icon: GitBranch, title: "Canonical Payload Hash", status: "DEMO", desc: "Approvals bind to a deterministic payload hash so tampered quantities or amounts cannot pass." },
              { icon: Layers, title: "Multi-Tenant Isolation", status: "PLANNED", desc: "Target Stage 1 architecture enforces site-per-tenant scoping and server-side RBAC/ABAC." }
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="span-4 editorial-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <Icon size={20} color="#E2BD8B" />
                    <span className={`status-pill ${STATUS_CLASS[card.status]}`}>{card.status}</span>
                  </div>
                  <h3 className="h3-title" style={{ marginBottom: "8px" }}>{card.title}</h3>
                  <p className="muted-dark" style={{ margin: 0, fontSize: "14px" }}>{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* S10: DEVELOPER ECOSYSTEM (Obsidian Soft) */}
      <section className="surface-obsidian-soft section">
        <div className="container">
          <div className="grid-12" style={{ alignItems: "center" }}>
            <div className="span-6">
              <span className="overline" style={{ color: "var(--brand-brass)" }}>Developer Ecosystem • Planned Architecture</span>
              <h2 className="h1-title" style={{ marginBottom: "12px" }}>Built on clear systems of record.</h2>
              <p className="muted-dark" style={{ marginBottom: "20px" }}>
                Rather than inventing dual ledgers, our target backend separates responsibilities across Frappe/ERPNext (GL, GST, master stock),
                Medusa v2 (cart &amp; checkout), Puck (React storefronts), and a transactional outbox.
              </p>
              <Link to="/developers" className="btn btn-dark-secondary">
                Explore Architecture Specs <ArrowRight size={16} />
              </Link>
            </div>
            <div className="span-6 editorial-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontWeight: 700, fontSize: "15px" }}>Service Ownership Boundaries</span>
                <span className="status-pill status-planned">PLANNED</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--brand-olive-light)" }}>
                <li><strong>Frappe + ERPNext:</strong> General Ledger, GST compliance, procurement, projects, stock valuation.</li>
                <li><strong>Medusa v2:</strong> Storefront cart, checkout sessions, promotions, outbox events.</li>
                <li><strong>Puck &amp; GrapesJS:</strong> Puck owns React storefront pages; GrapesJS owns standalone HTML emails.</li>
                <li><strong>Vyapaar Orchestrator:</strong> Agent routing, R0–R4 policy gates, idempotency keys.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* S11: INVESTOR / COMPANY STORY (Warm Porcelain) */}
      <section className="surface-porcelain section">
        <div className="container">
          <div className="grid-12" style={{ alignItems: "center" }}>
            <div className="span-7">
              <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Company &amp; Roadmap</span>
              <h2 className="h1-title" style={{ marginBottom: "12px" }}>
                Built with disciplined stage gates, not inflated claims.
              </h2>
              <p className="lead-copy muted-light" style={{ marginBottom: "20px" }}>
                Stage 0 delivers a verified React 19 interactive Retail demo workspace and canonical architecture specs.
                Stage 1–2 targets multi-tenant Frappe/ERPNext controls and the Engineering/EPC Tender-to-Cash pilot wedge.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link to="/investors" className="btn btn-light-primary">
                  Investor Overview
                </Link>
                <Link to="/company" className="btn btn-light-secondary">
                  About the Company
                </Link>
              </div>
            </div>
            <div className="span-5 editorial-card">
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--brand-brass-ink)", marginBottom: "8px" }}>
                VERIFIED STAGE 0 EVIDENCE
              </div>
              <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}>
                Working codename: VyapaarSaathi Business OS. No fabricated TAM/SAM/SOM figures or unverified customer logos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S12: FINAL CONVERSION CTA (Obsidian) */}
      <section className="surface-obsidian section" style={{ borderTop: "1px solid var(--brand-obsidian-border)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "760px" }}>
          <span className="overline" style={{ color: "var(--brand-brass)" }}>Get Started</span>
          <h2 className="hero-title" style={{ fontSize: "var(--text-h1)", marginBottom: "16px" }}>
            Bring your business into one connected system.
          </h2>
          <p className="lead-copy muted-dark" style={{ marginBottom: "28px" }}>
            Request a guided walkthrough of the Stage 0 prototype or join early access for upcoming industry packs.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
            <Link to="/early-access" className="btn btn-dark-primary">
              Get Early Access <ArrowRight size={16} />
            </Link>
            <Link to="/book-a-demo" className="btn btn-dark-secondary">
              Book a Product Walkthrough
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
