import React from "react";
import { useRetail } from "../context/RetailContext";
import { TrustComplianceBanner } from "../components/TrustComplianceBanner";

export const SettingsViews = ({ view = "preferences" }) => {
  const {
    themePreference,
    setThemePreference,
    accessibilityMode,
    setAccessibilityMode,
    reducedMotion,
    setReducedMotion,
    addToast
  } = useRetail();

  if (view === "integrations") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <TrustComplianceBanner />
        <div>
          <h1 className="h1-title">Integrations &amp; Service Boundaries</h1>
          <p className="body-text" style={{ fontSize: "13px" }}>
            Honest connector status: external ERP, commerce, and hardware bridges are specified in architecture docs and not connected in Demo Mode.
          </p>
        </div>

        <div className="grid-12">
          {[
            { name: "Frappe + ERPNext Core", desc: "Canonical GL, GST, procurement, and master stock valuation", status: "Planned (Stage 1)" },
            { name: "Medusa v2 Commerce", desc: "Storefront cart, checkout session, and outbox sync", status: "Planned (Stage 4)" },
            { name: "Puck Storefront Builder", desc: "Structured React storefront pages", status: "Planned (Stage 5)" },
            { name: "ComfyUI Media Service", desc: "Async product image cleanup and creative jobs", status: "Planned (Stage 6)" },
            { name: "POS Thermal Printer / Barcode", desc: "80mm receipt bridge via local driver", status: "Not Connected" },
            { name: "WhatsApp Business / Payment Rails", desc: "Official API connectors with signed webhooks", status: "Connector Required" }
          ].map((item, idx) => (
            <div key={idx} className="col-6 card-panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <div>
                <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-main)" }}>{item.name}</div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{item.desc}</div>
              </div>
              <span className="status-badge badge-muted">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === "billing") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <TrustComplianceBanner />
        <div>
          <h1 className="h1-title">Workspace Plan (Demo)</h1>
          <p className="body-text" style={{ fontSize: "13px" }}>No live billing or payment subscription is active in Demo Mode.</p>
        </div>

        <div className="card-panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span className="status-badge badge-warning">Demo Workspace</span>
            <div style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-main)", marginTop: "6px" }}>
              Northstar Streetwear — Retail Pack Preview
            </div>
          </div>
          <button type="button" onClick={() => addToast("Billing is disabled in Demo Mode.", "info")} className="btn btn-secondary">
            Demo Info
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <TrustComplianceBanner />
      <div>
        <h1 className="h1-title">Preferences &amp; Accessibility</h1>
        <p className="body-text" style={{ fontSize: "13px" }}>Stored separately from demo business records.</p>
      </div>

      <div className="card-panel" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "600px" }}>
        <div>
          <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "6px" }}>Visual Theme</div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {[
              { id: "dark", label: "Dark" },
              { id: "light", label: "Light" },
              { id: "system", label: "System" }
            ].map((thm) => (
              <button
                type="button"
                key={thm.id}
                onClick={() => setThemePreference(thm.id)}
                className={`btn btn-sm ${themePreference === thm.id ? "btn-primary" : "btn-secondary"}`}
              >
                {thm.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "12px" }}>
          <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "6px" }}>Accessibility Density</div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {[
              { id: "standard", label: "Standard" },
              { id: "comfort", label: "Comfort" },
              { id: "high-contrast", label: "High Contrast" }
            ].map((acc) => (
              <button
                type="button"
                key={acc.id}
                onClick={() => setAccessibilityMode(acc.id)}
                className={`btn btn-sm ${accessibilityMode === acc.id ? "btn-primary" : "btn-secondary"}`}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "700" }}>Reduced Motion</div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Disables route transition animations</div>
          </div>
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`btn btn-sm ${reducedMotion ? "btn-primary" : "btn-secondary"}`}
          >
            {reducedMotion ? "Enabled" : "Disabled"}
          </button>
        </div>
      </div>
    </div>
  );
};
