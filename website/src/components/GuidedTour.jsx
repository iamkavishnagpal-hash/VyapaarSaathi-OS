import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { TOUR_CHAPTERS } from "../data/siteContent.js";

export const GuidedTour = () => {
  const [tourStep, setTourStep] = useState(0);
  const [playState, setPlayState] = useState("idle");

  useEffect(() => {
    if (playState !== "playing") return undefined;

    const timer = window.setInterval(() => {
      setTourStep((prev) => {
        if (prev >= TOUR_CHAPTERS.length - 1) {
          setPlayState("complete");
          return prev;
        }
        return prev + 1;
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [playState]);

  const activeScene = TOUR_CHAPTERS[tourStep];
  const progressPercent = (tourStep + 1) * 25;

  const handleSelectChapter = (idx) => {
    setPlayState("idle");
    setTourStep(idx);
  };

  const handleTogglePlay = () => {
    if (playState === "playing") {
      setPlayState("paused");
      return;
    }
    if (tourStep === TOUR_CHAPTERS.length - 1 || playState === "complete") {
      setTourStep(0);
    }
    setPlayState("playing");
  };

  const handleReplay = () => {
    setTourStep(0);
    setPlayState("playing");
  };

  const handlePrev = () => {
    setPlayState("idle");
    setTourStep((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setPlayState("idle");
    setTourStep((prev) => (prev >= TOUR_CHAPTERS.length - 1 ? 0 : prev + 1));
  };

  const statusText =
    playState === "playing"
      ? "PLAYING / DEMO TOUR"
      : playState === "paused"
        ? "PAUSED"
        : playState === "complete"
          ? "TOUR COMPLETE"
          : "INTERACTIVE DEMO TOUR";

  return (
    <section className="tour-section" id="tour" aria-labelledby="guided-tour-heading">
      <div className="tour-grid">
        <div>
          <div className="eyebrow" style={{ color: "#e5b08d" }}>
            SEE A BUSINESS DAY IN MOTION
          </div>
          <h2 className="section-title" id="guided-tour-heading">
            One product. <em>One clear workflow.</em>
          </h2>
          <p className="section-intro">
            Product ko samajhne ka easiest way — ek sale se shuru karo aur dekho stock, order aur purchase kaise connect hote hain.
          </p>

          <div className="tour-chapters" id="tourChapters" role="tablist" aria-label="Walkthrough scenes">
            {TOUR_CHAPTERS.map((chapter, idx) => {
              const isSelected = tourStep === idx;
              return (
                <button
                  key={chapter.code}
                  id={`tour-tab-${chapter.code}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="tourScreen"
                  className={isSelected ? "active" : ""}
                  onClick={() => handleSelectChapter(idx)}
                >
                  <span>{chapter.code}</span>
                  <b>{chapter.chapterTitle}</b>
                  <small>{chapter.chapterMeta}</small>
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              className="btn"
              id="playTour"
              onClick={handleTogglePlay}
              aria-pressed={playState === "playing"}
            >
              {playState === "playing" ? (
                <>
                  <Pause size={15} aria-hidden="true" /> Pause walkthrough
                </>
              ) : playState === "complete" ? (
                <>
                  <RotateCcw size={15} aria-hidden="true" /> Replay product walkthrough
                </>
              ) : playState === "paused" ? (
                <>
                  <Play size={15} aria-hidden="true" /> Resume product walkthrough
                </>
              ) : (
                <>
                  <Play size={15} aria-hidden="true" /> Play product walkthrough
                </>
              )}
            </button>

            {tourStep > 0 && playState !== "complete" && (
              <button
                type="button"
                className="btn outline"
                onClick={handleReplay}
                aria-label="Replay walkthrough from scene 1"
                style={{ padding: "14px 16px" }}
              >
                <RotateCcw size={14} aria-hidden="true" /> Replay
              </button>
            )}

            <span id="tourStatus" style={{ color: "#c2ccbf", font: "9px var(--mono, monospace)" }}>
              {statusText}
            </span>
          </div>
        </div>

        <div className="tour-stage">
          <div className="tour-player-head">
            <span>VYAPAARSAATHI / PRODUCT TOUR</span>
            <span>DEMO WORKSPACE · 4 SCENES</span>
          </div>

          <div
            className="tour-screen"
            id="tourScreen"
            role="tabpanel"
            aria-labelledby={`tour-tab-${activeScene.code}`}
            aria-live="polite"
          >
            <small style={{ font: "8px var(--mono, monospace)", color: "#a66b4a" }}>
              {activeScene.k} / NORTHSTAR DEMO
            </small>
            <h3>{activeScene.title}</h3>
            <p>{activeScene.body}</p>

            <div className="tour-stats">
              {activeScene.stats.map((stat) => (
                <span key={stat.label}>
                  {stat.label}
                  <b className="tabular-nums">{stat.value}</b>
                </span>
              ))}
            </div>

            <div className="tour-step-visual">
              <i aria-hidden="true">{activeScene.icon}</i>
              <div>
                <b style={{ fontSize: "11px" }}>Business context carried forward</b>
                <div style={{ fontSize: "9px", color: "#6d746a", marginTop: "3px" }}>
                  One workflow · traceable source · human control
                </div>
              </div>
            </div>
          </div>

          <div
            className="tour-progress"
            role="progressbar"
            aria-label="Walkthrough progress"
            aria-valuenow={tourStep + 1}
            aria-valuemin={1}
            aria-valuemax={TOUR_CHAPTERS.length}
          >
            <span id="tourProgress" style={{ width: `${progressPercent}%` }} />
          </div>

          <div className="tour-controls">
            <button type="button" id="prevTour" onClick={handlePrev} disabled={tourStep === 0}>
              ← Previous
            </button>
            <small id="tourCount">
              SCENE {String(tourStep + 1).padStart(2, "0")} / 04
            </small>
            <button type="button" className="play" id="nextTour" onClick={handleNext}>
              {tourStep === TOUR_CHAPTERS.length - 1 ? "Restart scene 01 →" : "Next scene →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuidedTour;
