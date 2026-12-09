import React from "react";
import { Link } from "react-router-dom";
import { LIVE_DEMO_URL } from "../data/siteContent.js";

export const CTASection = () => {
  return (
    <section className="final-cta" id="demo" aria-labelledby="final-cta-heading">
      <div style={{ maxWidth: "620px" }}>
        <div className="mono">VYAPAARSAATHI / PRODUCT WALKTHROUGH</div>
        <h2 id="final-cta-heading">
          Apna business, ek baar
          <br />
          is nazariye se dekho.
        </h2>
        <p>
          Current retail demo explore karo. Dekho product catalog, POS, stock,
          orders aur purchase approval kaise work karte hain.
        </p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
        <a
          className="btn dark"
          href={LIVE_DEMO_URL}
          target="_blank"
          rel="noreferrer"
        >
          Open the product demo <span aria-hidden="true">↗</span>
        </a>
        <Link
          to="/book-a-demo"
          className="btn outline"
          style={{
            borderColor: "rgba(36, 28, 22, 0.35)",
            color: "#171714",
            backgroundColor: "rgba(255, 248, 238, 0.42)"
          }}
        >
          Book walkthrough <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
};
