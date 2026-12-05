import React, { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { PUBLIC_CONTACT_EMAIL } from "../data/siteContent.js";

const INDUSTRIES = [
  "Retail & Omnichannel",
  "Engineering / EPC",
  "Food & QSR",
  "Trading & Distribution",
  "Manufacturing",
  "Services & Agencies",
  "Other"
];

export const LeadForm = ({ mode = "demo" }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    industry: INDUSTRIES[0],
    businessSize: "11-50",
    contactPreference: "Email",
    notes: ""
  });
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Please enter a valid business email address.";
    }
    if (!formData.company.trim()) next.company = "Please enter your business or organization name.";
    if (mode === "contact" && !formData.notes.trim()) {
      next.notes = "Please include a brief message.";
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Held in component state only; never persisted to localStorage or sent to an unconfigured CRM.
    setSubmittedPayload({ ...formData, mode, generatedAt: new Date().toISOString() });
    setCopied(false);
  };

  const buildSummaryText = (payload) =>
    [
      `VyapaarSaathi Business OS — ${mode === "demo" ? "Product Walkthrough Request" : mode === "early-access" ? "Early Access Request" : "Contact Enquiry"} (Stage 0 Preview)`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company}`,
      `Industry: ${payload.industry}`,
      mode === "demo" ? `Business Size: ${payload.businessSize}` : null,
      mode === "demo" ? `Preferred Contact: ${payload.contactPreference}` : null,
      payload.notes ? `Notes / Use Case: ${payload.notes}` : null
    ]
      .filter(Boolean)
      .join("\n");

  const handleCopy = async () => {
    if (!submittedPayload || !navigator?.clipboard) return;
    await navigator.clipboard.writeText(buildSummaryText(submittedPayload));
    setCopied(true);
  };

  if (submittedPayload) {
    const summaryText = buildSummaryText(submittedPayload);
    return (
      <div className="editorial-card" role="status" aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
          <span className="status-pill status-demo">Stage 0 Preview Confirmation</span>
          <span className="muted-light" style={{ fontSize: "12px" }}>Not stored in browser storage • No live CRM connected</span>
        </div>

        <h2 className="h3-title">Request Summary Prepared</h2>
        <p className="muted-light" style={{ margin: 0, fontSize: "15px" }}>
          This Stage 0 website validates your enquiry locally without sending data to an external CRM or booking a live calendar slot.
          Copy the structured request below to share directly with the team.
        </p>

        <pre
          style={{
            margin: 0,
            padding: "16px",
            borderRadius: "8px",
            backgroundColor: "var(--brand-porcelain-soft)",
            border: "1px solid var(--brand-porcelain-border)",
            fontSize: "13px",
            whiteSpace: "pre-wrap",
            fontFamily: "var(--font-body)"
          }}
        >
          {summaryText}
        </pre>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <button type="button" onClick={handleCopy} className="btn btn-light-primary">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied Request Summary" : "Copy Request Summary"}
          </button>

          {PUBLIC_CONTACT_EMAIL && (
            <a
              href={`mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent("VyapaarSaathi Enquiry")}&body=${encodeURIComponent(summaryText)}`}
              className="btn btn-light-secondary"
            >
              <Mail size={16} /> Open Email Draft
            </a>
          )}

          <button type="button" onClick={() => setSubmittedPayload(null)} className="btn btn-light-secondary">
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="editorial-card" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div style={{ padding: "12px 14px", borderRadius: "8px", backgroundColor: "var(--brand-porcelain-soft)", fontSize: "13px", color: "var(--brand-olive-ink)" }}>
        <strong>Stage 0 Integration Boundary:</strong> Submitting validates your details and prepares a copyable request summary. No account, booking, or CRM transmission is performed here.
      </div>

      <div className="form-group">
        <label htmlFor="lead-name" className="form-label">Full Name *</label>
        <input
          id="lead-name"
          type="text"
          className="form-input"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="lead-email" className="form-label">Business Email *</label>
        <input
          id="lead-email"
          type="email"
          className="form-input"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="lead-company" className="form-label">Company / Business Name *</label>
        <input
          id="lead-company"
          type="text"
          className="form-input"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          aria-invalid={Boolean(errors.company)}
        />
        {errors.company && <span className="form-error">{errors.company}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="lead-industry" className="form-label">Industry Pack</label>
        <select
          id="lead-industry"
          className="form-select"
          value={formData.industry}
          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
        >
          {INDUSTRIES.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {mode === "demo" && (
        <div className="grid-12">
          <div className="span-6 form-group">
            <label htmlFor="lead-size" className="form-label">Team Size</label>
            <select
              id="lead-size"
              className="form-select"
              value={formData.businessSize}
              onChange={(e) => setFormData({ ...formData, businessSize: e.target.value })}
            >
              <option value="1-10">1–10 people</option>
              <option value="11-50">11–50 people</option>
              <option value="51-200">51–200 people</option>
              <option value="200+">200+ people</option>
            </select>
          </div>
          <div className="span-6 form-group">
            <label htmlFor="lead-pref" className="form-label">Contact Preference</label>
            <select
              id="lead-pref"
              className="form-select"
              value={formData.contactPreference}
              onChange={(e) => setFormData({ ...formData, contactPreference: e.target.value })}
            >
              <option value="Email">Email</option>
              <option value="Video Walkthrough">Video Walkthrough</option>
              <option value="Phone / WhatsApp">Phone / WhatsApp</option>
            </select>
          </div>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="lead-notes" className="form-label">
          {mode === "early-access" ? "Intended Use Case" : mode === "contact" ? "Message *" : "Brief Requirements"}
        </label>
        <textarea
          id="lead-notes"
          className="form-textarea"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          aria-invalid={Boolean(errors.notes)}
        />
        {errors.notes && <span className="form-error">{errors.notes}</span>}
      </div>

      <button type="submit" className="btn btn-light-primary">
        {mode === "demo" ? "Prepare Walkthrough Request" : mode === "early-access" ? "Prepare Early Access Request" : "Prepare Contact Message"}
      </button>
    </form>
  );
};
