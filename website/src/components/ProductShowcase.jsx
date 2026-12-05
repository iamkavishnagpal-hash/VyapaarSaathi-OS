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
                  borderRadius: "8px",
                  border: isSelected ? "1px solid var(--brand-brass)" : "1px solid var(--brand-obsidian-border)",
                  backgroundColor: isSelected ? "rgba(181, 138, 85, 0.14)" : "transparent",
                  color: isSelected ? "var(--brand-porcelain)" : "var(--brand-olive-light)",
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

        <div style={{ display: "inline-flex", gap: "6px", border: "1px solid var(--brand-obsidian-border)", borderRadius: "8px", padding: "4px" }}>
          <button
            type="button"
            onClick={() => setFrameMode("desktop")}
            aria-pressed={frameMode === "desktop"}
            style={{
              minHeight: "34px",
              padding: "0 12px",
              borderRadius: "6px",
              border: "none",
              background: frameMode === "desktop" ? "var(--brand-porcelain)" : "transparent",
              color: frameMode === "desktop" ? "var(--brand-obsidian)" : "var(--brand-olive-light)",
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
              borderRadius: "6px",
              border: "none",
              background: frameMode === "mobile" ? "var(--brand-porcelain)" : "transparent",
              color: frameMode === "mobile" ? "var(--brand-obsidian)" : "var(--brand-olive-light)",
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
        style={{
          border: "1px solid var(--brand-obsidian-border)",
          borderRadius: "12px",
          backgroundColor: "#111514",
          overflow: "hidden",
          maxWidth: frameMode === "mobile" ? "520px" : "100%",
          margin: frameMode === "mobile" ? "0 auto" : "0",
          transition: "max-width var(--dur-ui) var(--ease-editorial)"
        }}
      >
        <div
          style={{
            minHeight: "42px",
            padding: "8px 16px",
            borderBottom: "1px solid var(--brand-obsidian-border)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            backgroundColor: "#141918"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "12px", color: "var(--brand-olive-light)" }}>
            <span>Route: {active.route}</span>
            <span className={`status-pill ${STATUS_CLASS[active.status]}`}>{active.status}</span>
          </div>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: "#E2BD8B"
            }}
          >
            Interactive Demo Preview — Synthetic Data
          </span>
        </div>

        <img
          src={active.src}
          alt={active.alt}
          loading="lazy"
          style={{
            width: "100%",
            height: "auto",
            display: "block"
          }}
        />

        <div
          style={{
            padding: "16px 20px",
            borderTop: "1px solid var(--brand-obsidian-border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px"
          }}
        >
          <p style={{ margin: 0, fontSize: "14px", color: "var(--brand-porcelain)" }}>{active.caption}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {active.hotspots.map((h) => (
              <span
                key={h}
                style={{
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  border: "1px solid var(--brand-obsidian-border)",
                  color: "var(--brand-olive-light)"
                }}
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="muted-dark" style={{ fontSize: "12px", margin: 0 }}>
        Disclosure: Northstar Streetwear is a synthetic demo workspace used to illustrate the Stage 0 React prototype, not a live customer deployment.
      </p>
    </div>
  );
};
