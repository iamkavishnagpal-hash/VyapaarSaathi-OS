import React from "react";
import { useRetail } from "../context/RetailContext";
import { ShieldCheck, Database, RotateCcw, Layers } from "lucide-react";

export const TrustComplianceBanner = () => {
  const { demoWorkspaceName, resetDemoData, role } = useRetail();

  return (
    <div
      className="card-panel"
      role="region"
      aria-label="Demo workspace status"
      style={{
        backgroundColor: "var(--bg-surface)",
        border: "1px solid var(--border-color)",
        borderLeft: "4px solid var(--warning)",
        padding: "12px 18px"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ padding: "6px", borderRadius: "var(--radius-sm)", backgroundColor: "rgba(245, 158, 11, 0.14)", color: "var(--warning)" }}>
            <Database size={16} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-main)" }}>
                {demoWorkspaceName}
              </span>
              <span className="status-badge badge-warning" style={{ fontSize: "10px" }}>
                Demo Data • Browser LocalStorage
              </span>
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "2px" }}>
              Active Role: <strong>{role}</strong> • Backend ERPNext, Medusa v2 &amp; live payment rails are not connected in this preview.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className="status-badge badge-primary" style={{ gap: "4px", fontSize: "10px" }}>
            <ShieldCheck size={12} /> R3/R4 Approval Gate Enforced
          </span>
          <span className="status-badge badge-muted" style={{ gap: "4px", fontSize: "10px" }}>
            <Layers size={12} /> Retail Pack Active
          </span>
          <button
            type="button"
            onClick={resetDemoData}
            className="btn btn-secondary btn-sm"
            style={{ gap: "6px" }}
            title="Reset synthetic demo records to initial Northstar Streetwear state"
          >
            <RotateCcw size={13} /> Reset Demo Data
          </button>
        </div>
      </div>
    </div>
  );
};
