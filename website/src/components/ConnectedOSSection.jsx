import React, { useState } from "react";
import { CONNECTED_OS_NODES } from "../data/siteContent.js";

const NODE_NOTES = {
  saathi: "Saathi AI connects live inventory, order, and receivables signals with human-approved drafts.",
  sales: "POS counter bills, web storefront, and WhatsApp intake update one unified order ledger.",
  inventory: "Stock counts, barcode verification, and branch transfers stay accurate in real time.",
  commerce: "Online and offline selling share a single catalog, pricing, and reservation pool.",
  purchases: "Low-stock thresholds trigger supplier purchase drafts gated by R3 approval.",
  finance: "Cash, GST-ready totals, expenses, and overdue dues stay linked to daily operations.",
  team: "Role-based permissions and R0–R4 approval trails keep every decision accountable."
};

export const ConnectedOSSection = () => {
  const [activeNodeId, setActiveNodeId] = useState("saathi");
  const activeNode =
    CONNECTED_OS_NODES.find((node) => node.id === activeNodeId) || CONNECTED_OS_NODES[0];

  return (
    <section className="section system-section" aria-labelledby="connected-os-heading">
      <div className="system-grid">
        <div className="system-copy">
          <div className="eyebrow">ONE CONNECTED OPERATING SYSTEM</div>
          <h2 id="connected-os-heading" className="section-title">
            Business ke parts alag nahi chalne chahiye. <em>Sab connected.</em>
          </h2>
          <p className="section-intro">
            Aap sale karte ho, stock update hota hai. Order aata hai, fulfilment dikhta hai. Stock kam hota hai, purchase suggestion banti hai. Ek hi business context aage badhta hai.
          </p>
          <ul>
            <li>Ek product record — catalog, barcode aur stock ke saath.</li>
            <li>Ek order view — channel, delivery aur payment status ke saath.</li>
            <li>Ek owner view — sales, purchase, cash aur pending decisions.</li>
          </ul>
        </div>

        <div style={{ minWidth: 0 }}>
          <div className="system-graphic" role="region" aria-label="Connected Business OS architecture">
            <div className="system-hub">
              <div>
                V/S<small>BUSINESS OS</small>
              </div>
            </div>

            {CONNECTED_OS_NODES.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`system-node ${node.positionClass}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveNodeId(node.id)}
                  onFocus={() => setActiveNodeId(node.id)}
                  style={{
                    color: "var(--ink)",
                    borderColor: isActive ? "var(--terra)" : undefined,
                    boxShadow: isActive
                      ? "0 12px 24px rgba(200, 117, 78, 0.22)"
                      : undefined
                  }}
                >
                  <i aria-hidden="true">{node.icon}</i>
                  <b>{node.title}</b>
                  <small>{node.subtitle}</small>
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            style={{
              marginTop: "12px",
              padding: "10px 14px",
              background: "var(--paper)",
              border: "1px solid var(--sand)",
              borderRadius: "5px",
              fontSize: "12px",
              color: "#465046",
              lineHeight: 1.5
            }}
          >
            <strong style={{ color: "var(--forest)" }}>{activeNode.title}:</strong>{" "}
            {NODE_NOTES[activeNode.id]}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectedOSSection;
