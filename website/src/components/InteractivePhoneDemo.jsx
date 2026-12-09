import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  Pause,
  Play,
  ReceiptIndianRupee,
  RotateCcw,
  ScanBarcode,
  Sparkles,
  TrendingUp,
  Warehouse
} from "lucide-react";
import { SCREENSHOT_ASSETS } from "../assets/screenshotsBundle.js";

const PHONE_STEPS = [
  {
    id: "open",
    label: "1. Open App",
    icon: TrendingUp,
    phoneTitle: "Command Centre",
    phoneSubtitle: "Northstar Flagship — Delhi",
    badge: "DEMO",
    kpis: [
      { label: "Today's Sales", value: "₹21,994" },
      { label: "Pending Orders", value: "2 Orders" }
    ],
    actionTitle: "Morning Sync Ready",
    actionDesc: "4 operational items queued in Action Center.",
    desktopScreen: SCREENSHOT_ASSETS.dashboard,
    desktopModule: "Owner Command Centre",
    syncEvent: "Store Owner opens unified workspace across POS, Inventory & Orders."
  },
  {
    id: "capture",
    label: "2. Capture Product",
    icon: Camera,
    phoneTitle: "Catalog Intake",
    phoneSubtitle: "Camera & Hang-Tag Scan",
    badge: "DEMO",
    kpis: [
      { label: "Item Scanned", value: "Trail Runner Knit" },
      { label: "Verification", value: "64% -> Pending" }
    ],
    actionTitle: "Hang-Tag Frame Captured",
    actionDesc: "Physical sneaker sample photographed at intake desk.",
    desktopScreen: SCREENSHOT_ASSETS["ai-center"],
    desktopModule: "Saathi AI — NETRA Intake",
    syncEvent: "Visual frame & tag attributes routed to Catalog Identity queue."
  },
  {
    id: "ai-details",
    label: "3. AI Details",
    icon: Sparkles,
    phoneTitle: "NETRA AI Draft",
    phoneSubtitle: "Structured SKU Proposal",
    badge: "DEMO",
    kpis: [
      { label: "Suggested SKU", value: "NS-TRK-09" },
      { label: "HSN / Tax", value: "6404 · 12% GST" }
    ],
    actionTitle: "Identity Draft Ready (R1)",
    actionDesc: "Operator confirms brand, size run (UK 7–10), and MRP ₹4,499.",
    desktopScreen: SCREENSHOT_ASSETS["ai-center"],
    desktopModule: "Saathi AI Action Center",
    syncEvent: "AI proposes structured metadata; human operator verifies before save."
  },
  {
    id: "check-stock",
    label: "4. Check Stock",
    icon: Warehouse,
    phoneTitle: "Inventory by Location",
    phoneSubtitle: "Flagship + Central Godown",
    badge: "IMPLEMENTED",
    kpis: [
      { label: "Delhi Flagship", value: "14 units" },
      { label: "Central Godown", value: "38 units" }
    ],
    actionTitle: "Multi-Location Stock Verified",
    actionDesc: "Barcode NS-TRK-09 mapped to Bin B-12 with reorder threshold 10.",
    desktopScreen: SCREENSHOT_ASSETS.inventory,
    desktopModule: "Inventory by Location",
    syncEvent: "Live stock counts and reorder thresholds synced across branches."
  },
  {
    id: "create-bill",
    label: "5. Create Bill / Order",
    icon: ReceiptIndianRupee,
    phoneTitle: "POS Billing & Order",
    phoneSubtitle: "Counter Checkout · INR",
    badge: "IMPLEMENTED",
    kpis: [
      { label: "Invoice Total", value: "₹4,499.00" },
      { label: "Stock Reserved", value: "-1 unit (Delhi)" }
    ],
    actionTitle: "Order #NS-2026-1044 Created",
    actionDesc: "GST-ready bill generated; packing verification queued automatically.",
    desktopScreen: SCREENSHOT_ASSETS.orders,
    desktopModule: "Order-to-Fulfillment",
    syncEvent: "Order enters Fulfillment pipeline and deducts Delhi Flagship stock."
  },
  {
    id: "metrics-update",
    label: "6. Metrics Update",
    icon: ScanBarcode,
    phoneTitle: "Live Business Pulse",
    phoneSubtitle: "Command Centre & Finance",
    badge: "DEMO",
    kpis: [
      { label: "Updated Sales", value: "₹26,493" },
      { label: "R3 Drafts", value: "2 Pending" }
    ],
    actionTitle: "Entire Business in Sync",
    actionDesc: "Sales, inventory, receivables, and restock alerts updated together.",
    desktopScreen: SCREENSHOT_ASSETS.finance,
    desktopModule: "Finance & Command Centre",
    syncEvent: "Receivables ledger and daily KPIs reflect the new transaction."
  }
];

export const InteractivePhoneDemo = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % PHONE_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const current = PHONE_STEPS[stepIdx];
  const StepIcon = current.icon;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Controls & Step Pills */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px"
        }}
      >
        <div role="tablist" aria-label="Interactive workflow steps" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {PHONE_STEPS.map((item, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(idx);
                }}
                style={{
                  minHeight: "40px",
                  padding: "0 14px",
                  borderRadius: "6px",
                  border: active ? "1px solid var(--brand-terracotta)" : "1px solid var(--border-light)",
                  backgroundColor: active ? "var(--brand-terracotta)" : "var(--brand-paper)",
                  color: active ? "#FBF8F2" : "var(--brand-ink)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 150ms ease"
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="btn btn-light-secondary"
            style={{ minHeight: "40px", padding: "0 14px", fontSize: "13px" }}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? "Pause Tour" : "Auto-Play Flow"}
          </button>
          <button
            type="button"
            aria-label="Reset demo to step 1"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="btn btn-light-secondary"
            style={{ minHeight: "40px", padding: "0 12px", fontSize: "13px" }}
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Side-by-Side Mobile Phone + Desktop Hardware Duo */}
      <div className="grid-12" style={{ gap: "24px", alignItems: "stretch" }}>
        {/* Left: Interactive Brushed-Ink Smartphone Frame */}
        <div
          className="span-5"
          style={{
            backgroundColor: "var(--brand-forest)",
            borderRadius: "16px",
            padding: "28px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--border-forest)"
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "320px",
              borderRadius: "28px",
              border: "6px solid #171714",
              backgroundColor: "#1D1D19",
              boxShadow: "0 24px 48px rgba(23, 23, 20, 0.35)",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                height: "24px",
                backgroundColor: "#12120F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderBottom: "1px solid rgba(244, 239, 229, 0.08)"
              }}
            >
              <span style={{ width: "52px", height: "4px", borderRadius: "4px", backgroundColor: "#4A463E" }} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "14px" }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <div
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "8px",
                        backgroundColor: "var(--brand-forest)",
                        border: "1px solid var(--brand-copper)",
                        display: "grid",
                        placeItems: "center",
                        color: "#F4EFE5"
                      }}
                    >
                      <StepIcon size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: "#F4EFE5" }}>{current.phoneTitle}</div>
                      <div style={{ fontSize: "11px", color: "#D8CBB8" }}>{current.phoneSubtitle}</div>
                    </div>
                  </div>
                  <span
                    className={`status-pill ${current.badge === "IMPLEMENTED" ? "status-implemented" : "status-demo"}`}
                    style={{ color: "#E8A282", backgroundColor: "rgba(199, 109, 69, 0.16)" }}
                  >
                    {current.badge}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {current.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      style={{
                        padding: "10px",
                        borderRadius: "8px",
                        backgroundColor: "rgba(244, 239, 229, 0.05)",
                        border: "1px solid rgba(244, 239, 229, 0.12)"
                      }}
                    >
                      <div style={{ fontSize: "10px", color: "#D8CBB8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        {kpi.label}
                      </div>
                      <div className="tabular-nums" style={{ fontSize: "14px", fontWeight: 700, color: "#F4EFE5", marginTop: "4px" }}>
                        {kpi.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(36, 76, 59, 0.45)",
                    border: "1px solid rgba(182, 139, 85, 0.45)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "#F4EFE5" }}>
                    <CheckCircle2 size={14} style={{ color: "#C76D45" }} /> {current.actionTitle}
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: "12px", lineHeight: 1.45, color: "#D8CBB8" }}>
                    {current.actionDesc}
                  </p>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "4px" }}>
                  <span style={{ fontSize: "11px", color: "#D8CBB8" }}>Step {stepIdx + 1} of {PHONE_STEPS.length}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx((stepIdx + 1) % PHONE_STEPS.length);
                    }}
                    className="btn-terracotta"
                    style={{
                      border: "none",
                      borderRadius: "6px",
                      padding: "7px 12px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    Next Step →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Synced Desktop Workspace Frame */}
        <div
          className="span-7"
          style={{
            backgroundColor: "var(--brand-paper)",
            border: "1px solid var(--border-light)",
            borderRadius: "16px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "16px"
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
            <div>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--brand-terracotta)" }}>
                Synced Desktop Workspace
              </div>
              <h3 className="font-display" style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: 700, color: "var(--brand-ink)" }}>
                {current.desktopModule}
              </h3>
            </div>
            <span className="status-pill status-demo">Interactive Demo Preview — Synthetic Data</span>
          </div>

          <div
            style={{
              borderRadius: "10px",
              overflow: "hidden",
              border: "2px solid var(--brand-ink)",
              backgroundColor: "var(--brand-ink)"
            }}
          >
            <img
              src={current.desktopScreen}
              alt={`${current.desktopModule} screen inside VyapaarSaathi Business OS`}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.55, color: "var(--text-dark-muted)" }}>
            <strong style={{ color: "var(--brand-ink)" }}>What happens in sync:</strong> {current.syncEvent}
          </p>
        </div>
      </div>
    </div>
  );
};
