import React from "react";
import { BUSINESS_STRIP_TYPES } from "../data/siteContent.js";

export const BusinessStrip = () => {
  return (
    <section className="business-strip" aria-label="Supported business categories">
      <strong>Made for the way businesses work</strong>
      <div className="business-types">
        {BUSINESS_STRIP_TYPES.map((item) => (
          <a key={item.label} href="#industries">
            <span>
              <i aria-hidden="true">{item.icon}</i>
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default BusinessStrip;
