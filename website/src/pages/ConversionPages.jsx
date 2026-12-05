import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/SeoHead.jsx";
import { LeadForm } from "../components/LeadForm.jsx";
import { INDUSTRY_PACKS, PLATFORM_FEATURES } from "../data/siteContent.js";

export const BookDemoPage = () => (
  <section className="surface-porcelain section">
    <SeoHead
      title="Book a Product Walkthrough — VyapaarSaathi Business OS"
      description="Prepare a structured walkthrough request for the VyapaarSaathi Business OS Stage 0 prototype."
    />
    <div className="container">
      <div className="grid-12">
        <div className="span-5">
          <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Walkthrough</span>
          <h1 className="h1-title" style={{ marginBottom: "14px" }}>Book a Product Walkthrough</h1>
          <p className="lead-copy muted-light" style={{ marginBottom: "20px" }}>
            See how the Stage 0 React prototype handles inventory reservations, independent order/payment lifecycles, and R3 purchase approvals.
          </p>
        </div>
        <div className="span-7">
          <LeadForm mode="demo" />
        </div>
      </div>
    </div>
  </section>
);

export const EarlyAccessPage = () => (
  <section className="surface-porcelain section">
    <SeoHead
      title="Get Early Access — VyapaarSaathi Business OS"
      description="Prepare an early access request for upcoming VyapaarSaathi Business OS industry packs and Stage 1 pilot."
    />
    <div className="container">
      <div className="grid-12">
        <div className="span-5">
          <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Pilot &amp; Early Access</span>
          <h1 className="h1-title" style={{ marginBottom: "14px" }}>Request Early Access</h1>
          <p className="lead-copy muted-light" style={{ marginBottom: "20px" }}>
            Share your business category and intended workflow. Stage 0 collects no automated server submissions; you can review and copy your request summary cleanly.
          </p>
        </div>
        <div className="span-7">
          <LeadForm mode="early-access" />
        </div>
      </div>
    </div>
  </section>
);

export const ContactPage = () => (
  <section className="surface-porcelain section">
    <SeoHead
      title="Contact — VyapaarSaathi Business OS"
      description="Prepare a contact enquiry for VyapaarSaathi Business OS."
    />
    <div className="container">
      <div className="grid-12">
        <div className="span-5">
          <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Contact</span>
          <h1 className="h1-title" style={{ marginBottom: "14px" }}>Get in Touch</h1>
          <p className="lead-copy muted-light">
            Questions about our product architecture, Stage 1 Engineering/EPC pilot, or partnership enquiries.
          </p>
        </div>
        <div className="span-7">
          <LeadForm mode="contact" />
        </div>
      </div>
    </div>
  </section>
);

export const PricingPage = () => (
  <section className="surface-porcelain section">
    <SeoHead
      title="Pricing & Rollout — VyapaarSaathi Business OS"
      description="Stage 0 Pilot & Early Access custom-scope rollout model for VyapaarSaathi Business OS."
    />
    <div className="container" style={{ maxWidth: "860px" }}>
      <span className="overline" style={{ color: "var(--brand-brass-ink)" }}>Pricing &amp; Rollout</span>
      <h1 className="h1-title" style={{ marginBottom: "16px" }}>Pilot &amp; Early Access — Custom Scope</h1>
      <p className="lead-copy muted-light" style={{ marginBottom: "32px" }}>
        VyapaarSaathi Business OS is currently in Stage 0. Commercial subscription tiers are not published yet and will be scoped transparently with early-access pilot partners.
      </p>
      <div className="editorial-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <span className="status-pill status-planned" style={{ alignSelf: "flex-start" }}>Stage 0 Pilot Model</span>
        <h2 className="h2-title">What Pilot Scoping Covers</h2>
        <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <li>Selected industry pack scope (Retail &amp; Omnichannel or Engineering/EPC Tender-to-Cash).</li>
          <li>Role structure, approval thresholds (R0–R4), and branch/warehouse count.</li>
          <li>Planned Frappe/ERPNext and Medusa v2 deployment topology.</li>
        </ul>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
          <Link to="/early-access" className="btn btn-light-primary">Request Early Access <ArrowRight size={16} /></Link>
          <Link to="/book-a-demo" className="btn btn-light-secondary">Book a Walkthrough</Link>
        </div>
      </div>
    </div>
  </section>
);

export const FoundationInfoPage = ({ title, overline, description, status = "PLANNED", sectionType = "general", slug }) => {
  const pack = slug ? INDUSTRY_PACKS.find((p) => p.slug === slug) : null;
  const pageTitle = pack ? `${pack.name} — VyapaarSaathi Business OS` : `${title} — VyapaarSaathi Business OS`;

  return (
    <section className="surface-porcelain section">
      <SeoHead title={pageTitle} description={description} />
      <div className="container" style={{ maxWidth: "960px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "12px" }}>
          <span className="overline" style={{ color: "var(--brand-brass-ink)", margin: 0 }}>{overline}</span>
          <span className={`status-pill status-${(pack?.status || status).toLowerCase()}`}>{pack?.status || status}</span>
        </div>

        <h1 className="h1-title" style={{ marginBottom: "16px" }}>{pack ? pack.name : title}</h1>
        <p className="lead-copy muted-light" style={{ marginBottom: "32px" }}>{pack ? pack.summary : description}</p>

        {sectionType === "features" && (
          <div className="grid-12" style={{ marginBottom: "32px" }}>
            {PLATFORM_FEATURES.map((f) => (
              <div key={f.name} className="span-6 editorial-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h2 className="h3-title">{f.name}</h2>
                  <span className={`status-pill status-${f.status.toLowerCase()}`}>{f.status}</span>
                </div>
                <p className="muted-light" style={{ margin: 0, fontSize: "14px" }}>{f.what}</p>
              </div>
            ))}
          </div>
        )}

        <div className="editorial-card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h2 className="h3-title">Milestone C Foundation Route</h2>
          <p className="muted-light" style={{ margin: 0, fontSize: "15px" }}>
            Full dedicated inner-page storytelling for this route is scheduled for Milestone D. Meanwhile, you can inspect the 12-section homepage showcase or request a walkthrough.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link to="/" className="btn btn-light-secondary">Back to Homepage</Link>
            <Link to="/book-a-demo" className="btn btn-light-primary">Book a Walkthrough <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
};
