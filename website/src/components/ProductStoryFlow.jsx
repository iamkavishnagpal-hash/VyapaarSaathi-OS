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
      {/* 9-Step Connected Operational Spine */}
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
                padding: "14px 12px",
                borderRadius: "8px",
                border: isSelected ? "1px solid var(--brand-terracotta)" : "1px solid var(--border-forest)",
                backgroundColor: isSelected ? "var(--brand-ink)" : "var(--brand-forest-deep)",
                color: "var(--brand-ivory)",
                cursor: "pointer",
                transition: "border-color 150ms ease, background-color 150ms ease",
                display: "flex",
                flexDirection: "column",
                gap: "6px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "4px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: isSelected ? "var(--brand-terracotta)" : "var(--brand-copper)"
                  }}
                >
                  {item.step}
                </span>
                {idx < PRODUCT_STORY_STEPS.length - 1 && (
                  <ArrowRight
                    size={12}
                    style={{ color: isSelected ? "var(--brand-terracotta)" : "var(--brand-sand)" }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div style={{ fontSize: "13px", fontWeight: 700, lineHeight: 1.25 }}>{item.short}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Editorial Detail */}
      <motion.div
        key={active.step}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="editorial-panel"
        style={{
          padding: "28px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px",
          alignItems: "center"
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-copper)", letterSpacing: "0.1em" }}>
              STAGE {active.step} OF 09
            </span>
            <span className={`status-pill ${STATUS_CLASS[active.status] || "status-demo"}`}>{active.status}</span>
          </div>
          <h3 className="font-display" style={{ margin: 0, fontSize: "24px", fontWeight: 700, color: "var(--brand-ivory)" }}>
            {active.title}
          </h3>
          <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: 1.65, color: "var(--brand-sand)" }}>
            {active.detail}
          </p>
        </div>

        <div
          style={{
            padding: "20px",
            borderRadius: "10px",
            backgroundColor: "var(--brand-ink)",
            border: "1px solid var(--border-dark)",
            display: "flex",
            flexDirection: "column",
            gap: "8px"
          }}
        >
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.09em",
              color: "var(--brand-copper)"
            }}
          >
            Structured Output Passed Forward
          </span>
          <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--brand-ivory)" }}>{active.output}</span>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex - 1 + PRODUCT_STORY_STEPS.length) % PRODUCT_STORY_STEPS.length)}
              className="btn btn-dark-secondary"
              style={{ minHeight: "38px", padding: "0 14px", fontSize: "12px" }}
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex + 1) % PRODUCT_STORY_STEPS.length)}
              className="btn btn-terracotta"
              style={{ minHeight: "38px", padding: "0 16px", fontSize: "12px" }}
            >
              Next Stage →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
