import React, { useEffect, useRef, useState } from "react";
import { Film, Maximize2, Play, X } from "lucide-react";

const STORYBOARD_FALLBACK = [
  { step: "01", title: "Product Identity", note: "NS-HD-001 · Barcode & GST class ready" },
  { step: "02", title: "Stock Position", note: "8 on-hand · 2 reserved · 6 available" },
  { step: "03", title: "Order Moves", note: "NS-2026-1042 moves to Packing" },
  { step: "04", title: "R3 Draft Gate", note: "30-unit draft awaits human sign-off" }
];

export const ProductFilm = () => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const inlineVideoRef = useRef(null);
  const closeButtonRef = useRef(null);
  const expandButtonRef = useRef(null);

  useEffect(() => {
    if (!isModalOpen) return undefined;

    if (inlineVideoRef.current && !inlineVideoRef.current.paused) {
      inlineVideoRef.current.pause();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      expandButtonRef.current?.focus();
    };
  }, [isModalOpen]);

  const renderFallbackStage = (compact = false) => (
    <div
      style={{
        position: "relative",
        aspectRatio: "16 / 9",
        background: "#17251b",
        color: "#fff9ef",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: compact ? "16px" : "24px",
        overflow: "hidden"
      }}
    >
      <img
        src="/assets/india-retail-hero.webp"
        alt="Indian retail store counter preview"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.24
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          alignItems: "center",
          flexWrap: "wrap"
        }}
      >
        <span className="mono" style={{ color: "#edb389" }}>
          <Film size={13} aria-hidden="true" style={{ verticalAlign: "middle", marginRight: "6px" }} />
          STORYBOARD PREVIEW FALLBACK
        </span>
        <a
          href="#tour"
          onClick={() => setIsModalOpen(false)}
          style={{
            fontSize: "11px",
            fontWeight: 700,
            color: "#fff9ef",
            textDecoration: "underline"
          }}
        >
          Open interactive 4-scene tour →
        </a>
      </div>
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(120px, 100%), 1fr))",
          gap: "10px"
        }}
      >
        {STORYBOARD_FALLBACK.map((item) => (
          <div
            key={item.step}
            style={{
              background: "rgba(23, 37, 27, 0.88)",
              border: "1px solid rgba(244, 239, 229, 0.22)",
              borderRadius: "4px",
              padding: "10px"
            }}
          >
            <div className="mono" style={{ color: "#e4a477", marginBottom: "4px" }}>
              SCENE {item.step}
            </div>
            <div style={{ fontWeight: 700, fontSize: "12px", marginBottom: "3px" }}>{item.title}</div>
            <div style={{ fontSize: "10px", color: "#d7ded3", lineHeight: 1.4 }}>{item.note}</div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="video-story" id="product-film" aria-labelledby="product-film-heading">
      <div className="video-grid">
        <div className="video-copy">
          <div className="eyebrow">THE PRODUCT, IN MOTION</div>
          <h2 id="product-film-heading">
            Screen dekho. <em>Workflow samjho.</em>
          </h2>
          <p>
            12-second product-film concept: a product gets an identity, stock position becomes clear, an order moves forward and a purchase draft waits for human approval.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
            <a className="btn dark" href="#product">
              Explore every module →
            </a>
            <button
              ref={expandButtonRef}
              type="button"
              className="btn outline"
              onClick={() => setIsModalOpen(true)}
              aria-haspopup="dialog"
              style={{
                borderColor: "rgba(23, 27, 23, 0.28)",
                color: "var(--ink, #171b17)"
              }}
            >
              <Maximize2 size={15} aria-hidden="true" />
              Expand film
            </button>
          </div>
          <div className="video-meta">12 SEC · 4 SCENES · NORTHSTAR DEMO RECORDS</div>
        </div>

        <div>
          <div className="film-frame">
            {videoFailed ? (
              renderFallbackStage(true)
            ) : (
              <video
                ref={inlineVideoRef}
                controls
                playsInline
                preload="metadata"
                poster="/assets/india-retail-hero.webp"
                aria-label="VyapaarSaathi 12-second product film concept"
                onError={() => setVideoFailed(true)}
              >
                <source
                  src="/assets/vyapaarsaathi-product-film.mp4"
                  type="video/mp4"
                  onError={() => setVideoFailed(true)}
                />
                Your browser does not support HTML5 video playback.
              </video>
            )}
            <div className="film-caption" style={{ flexWrap: "wrap" }}>
              <span>VYAPAARSAATHI / PRODUCT FILM CONCEPT</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <span>DEMO DATA · NOT A LIVE SYSTEM RECORDING</span>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open product film in expanded modal"
                  style={{
                    border: "1px solid rgba(228, 164, 119, 0.45)",
                    background: "rgba(228, 164, 119, 0.12)",
                    color: "#e4a477",
                    padding: "4px 8px",
                    borderRadius: "3px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "9px"
                  }}
                >
                  <Play size={10} aria-hidden="true" /> Lightbox
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="film-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="film-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="film-modal">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "12px 16px",
                borderBottom: "1px solid rgba(244, 239, 229, 0.14)",
                color: "#fff7eb"
              }}
            >
              <div>
                <div className="mono" style={{ color: "#e4a477" }}>
                  VYAPAARSAATHI / PRODUCT FILM
                </div>
                <div id="film-modal-title" style={{ fontWeight: 700, fontSize: "14px", marginTop: "2px" }}>
                  12-Second Connected Retail Concept (Northstar Demo Records)
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close product film modal"
                style={{
                  minWidth: "44px",
                  minHeight: "44px",
                  borderRadius: "4px",
                  border: "1px solid rgba(244, 239, 229, 0.25)",
                  background: "rgba(255, 255, 255, 0.08)",
                  color: "#fff7eb",
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {videoFailed ? (
              renderFallbackStage(false)
            ) : (
              <video
                controls
                autoPlay
                playsInline
                poster="/assets/india-retail-hero.webp"
                aria-label="Expanded VyapaarSaathi product film"
                onError={() => setVideoFailed(true)}
                style={{
                  width: "100%",
                  display: "block",
                  aspectRatio: "16 / 9",
                  background: "#111d14"
                }}
              >
                <source
                  src="/assets/vyapaarsaathi-product-film.mp4"
                  type="video/mp4"
                  onError={() => setVideoFailed(true)}
                />
              </video>
            )}

            <div className="film-caption">
              <span>POSTER: INDIA-RETAIL-HERO.WEBP</span>
              <span>CONCEPT WALKTHROUGH · PRESS ESC TO CLOSE</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductFilm;
