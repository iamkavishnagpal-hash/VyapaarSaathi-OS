import React, { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { SCREENSHOT_PREVIEWS } from "../data/siteContent.js";

const STATUS_CLASS = {
  IMPLEMENTED: "status-implemented",
  DEMO: "status-demo",
  PARTIAL: "status-partial",
  PLANNED: "status-planned"
};

export const ProductShowcase = () => {
  const [activeId, setActiveId] = useState(SCREENSHOT_PREVIEWS[0].id);
  const [frameMode, setFrameMode] = useState("desktop");

  const active = SCREENSHOT_PREVIEWS.find((s) => s.id === activeId) || SCREENSHOT_PREVIEWS[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px"
        }}
      >
        <div role="tablist" aria-label="Product screens" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {SCREENSHOT_PREVIEWS.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                style={{
                  minHeight: "40px",
                  padding: "0 14px",
                  borderRadius: "6px",
                  border: isSelected ? "1px solid var(--brand-terracotta)" : "1px solid var(--border-dark)",
                  backgroundColor: isSelected ? "var(--brand-terracotta)" : "var(--brand-ink-elevated)",
                  color: isSelected ? "#FBF8F2" : "var(--brand-sand)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "inline-flex", gap: "6px", border: "1px solid var(--border-dark)", borderRadius: "6px", padding: "4px" }}>
          <button
            type="button"
            onClick={() => setFrameMode("desktop")}
            aria-pressed={frameMode === "desktop"}
            style={{
              minHeight: "34px",
              padding: "0 12px",
              borderRadius: "4px",
              border: "none",
              background: frameMode === "desktop" ? "var(--brand-forest)" : "transparent",
              color: frameMode === "desktop" ? "#F4EFE5" : "var(--brand-sand)",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            <Monitor size={14} /> Desktop
          </button>
          <button
            type="button"
            onClick={() => setFrameMode("mobile")}
            aria-pressed={frameMode === "mobile"}
            style={{
              minHeight: "34px",
              padding: "0 12px",
              borderRadius: "4px",
              border: "none",
              background: frameMode === "mobile" ? "var(--brand-forest)" : "transparent",
              color: frameMode === "mobile" ? "#F4EFE5" : "var(--brand-sand)",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            <Smartphone size={14} /> Compact
          </button>
        </div>
      </div>

      <div
        className="editorial-panel"
        style={{
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <h3 className="font-display" style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "var(--brand-ivory)" }}>
              {active.title}
            </h3>
            <span className={`status-pill ${STATUS_CLASS[active.status] || "status-demo"}`}>
              {active.status}
            </span>
          </div>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--brand-copper)" }}>
            {active.workspaceNote}
          </span>
        </div>

        <div
          style={{
            margin: frameMode === "mobile" ? "0 auto" : "0",
            width: "100%",
            maxWidth: frameMode === "mobile" ? "440px" : "100%",
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid var(--border-dark)",
            backgroundColor: "var(--brand-ink)"
          }}
        >
          <img
            src={active.bundledSrc || active.src}
            alt={`${active.title} — ${active.workspaceNote}`}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.6, color: "var(--brand-sand)" }}>
          {active.caption}
        </p>
      </div>
    </div>
  );
};
