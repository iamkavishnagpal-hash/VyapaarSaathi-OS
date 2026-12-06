import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCT_STORY_STEPS } from "../data/siteContent.js";

const STATUS_CLASS = {
  IMPLEMENTED: "status-implemented",
  DEMO: "status-demo",
  PARTIAL: "status-partial",
  PLANNED: "status-planned"
};

export const ProductStoryFlow = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const active = PRODUCT_STORY_STEPS[selectedIndex];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* 9-Step Horizontal / Wrapping Flow Pipeline */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(118px, 1fr))",
          gap: "10px"
        }}
      >
        {PRODUCT_STORY_STEPS.map((item, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-pressed={isSelected}
              style={{
                textAlign: "left",
                padding: "12px",
                borderRadius: "12px",
                border: isSelected ? "1px solid var(--brand-sky)" : "1px solid var(--border-dark)",
                background: isSelected
                  ? "linear-gradient(180deg, rgba(37, 99, 235, 0.24) 0%, rgba(15, 23, 42, 0.9) 100%)"
                  : "rgba(15, 23, 42, 0.65)",
                color: "var(--text-light-main)",
                cursor: "pointer",
                transition: "border-color 150ms ease, background 150ms ease",
                display: "flex",
                flexDirection: "column",
                gap: "6px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "4px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: isSelected ? "var(--brand-cyan)" : "var(--text-light-muted)" }}>
                  {item.step}
                </span>
                {idx < PRODUCT_STORY_STEPS.length - 1 && (
                  <ArrowRight size={12} style={{ color: isSelected ? "var(--brand-cyan)" : "var(--text-light-muted)" }} aria-hidden="true" />
                )}
              </div>
              <div style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.25 }}>{item.short}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <motion.div
        key={active.step}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="glass-panel"
        style={{
          padding: "24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
          alignItems: "center"
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-cyan)", letterSpacing: "0.08em" }}>
              STAGE {active.step} OF 09
            </span>
            <span className={`status-pill ${STATUS_CLASS[active.status] || "status-demo"}`}>{active.status}</span>
          </div>
          <h3 className="font-display" style={{ margin: 0, fontSize: "24px", fontWeight: 700, color: "var(--text-light-main)" }}>
            {active.title}
          </h3>
          <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: 1.6, color: "var(--text-light-muted)" }}>
            {active.detail}
          </p>
        </div>

        <div
          style={{
            padding: "18px",
            borderRadius: "14px",
            backgroundColor: "rgba(11, 18, 32, 0.72)",
            border: "1px solid var(--border-dark)",
            display: "flex",
            flexDirection: "column",
            gap: "6px"
          }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--brand-sky)" }}>
            Structured Output Passed Forward
          </span>
          <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-light-main)" }}>{active.output}</span>
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex - 1 + PRODUCT_STORY_STEPS.length) % PRODUCT_STORY_STEPS.length)}
              className="btn btn-dark-secondary"
              style={{ minHeight: "36px", padding: "0 12px", fontSize: "12px" }}
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex + 1) % PRODUCT_STORY_STEPS.length)}
              className="btn btn-blue-primary"
              style={{ minHeight: "36px", padding: "0 14px", fontSize: "12px" }}
            >
              Next Stage →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
