import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, FOOTER_COLUMNS } from "../data/siteContent.js";

const BrandMark = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect width="32" height="32" rx="6" fill="#171C1B" />
    <rect x="4.5" y="4.5" width="23" height="23" rx="4" fill="none" stroke="#B58A55" strokeWidth="1.5" />
    <path d="M10.5 11L16 22L21.5 11" fill="none" stroke="#F5F1E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(245, 241, 232, 0.94)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid var(--brand-porcelain-border)"
        }}
      >
        <div
          className="container"
          style={{
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px"
          }}
        >
          <Link
            to="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              color: "var(--brand-obsidian)"
            }}
          >
            <BrandMark />
            <span style={{ display: "inline-flex", alignItems: "baseline", gap: "8px" }}>
              <span className="font-display" style={{ fontSize: "19px", fontWeight: 700, letterSpacing: "-0.025em" }}>
                VyapaarSaathi
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--brand-olive-ink)"
                }}
              >
                Business OS
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  fontSize: "14px",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--brand-obsidian)" : "var(--brand-olive-ink)",
                  textDecoration: "none",
                  borderBottom: isActive ? "2px solid var(--brand-brass-ink)" : "2px solid transparent",
                  padding: "6px 0"
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link to="/book-a-demo" className="btn btn-light-secondary" style={{ minHeight: "40px", padding: "0 14px", fontSize: "14px" }}>
              Book a Walkthrough
            </Link>
            <Link to="/early-access" className="btn btn-light-primary" style={{ minHeight: "40px", padding: "0 16px", fontSize: "14px" }}>
              Get Early Access
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            style={{
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              borderRadius: "8px",
              border: "1px solid var(--brand-porcelain-border)",
              background: "transparent",
              color: "var(--brand-obsidian)",
              cursor: "pointer"
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            className="mobile-drawer"
            style={{
              borderTop: "1px solid var(--brand-porcelain-border)",
              backgroundColor: "var(--brand-porcelain)",
              padding: "16px 20px 24px"
            }}
          >
            <nav aria-label="Mobile" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                    fontSize: "16px",
                    fontWeight: 500,
                    color: "var(--brand-obsidian)",
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(23, 28, 27, 0.08)"
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "16px" }}>
                <Link to="/book-a-demo" className="btn btn-light-secondary">
                  Book a Product Walkthrough
                </Link>
                <Link to="/early-access" className="btn btn-light-primary">
                  Get Early Access
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="surface-obsidian" style={{ borderTop: "1px solid var(--brand-obsidian-border)", padding: "64px 0 40px" }}>
        <div className="container">
          <div className="grid-12" style={{ marginBottom: "48px" }}>
            <div className="span-4">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <BrandMark />
                <span className="font-display" style={{ fontSize: "18px", fontWeight: 700, color: "var(--brand-porcelain)" }}>
                  VyapaarSaathi
                </span>
              </div>
              <p className="muted-dark" style={{ fontSize: "14px", maxWidth: "300px", margin: "0 0 12px 0" }}>
                Universal Business Management Operating System — one connected workspace with human-gated operational controls.
              </p>
              <p className="muted-dark" style={{ fontSize: "12px", margin: 0 }}>
                Working codename: VyapaarSaathi Business OS. Proposed domains: www.vyapaarsaathi.com &amp; app.vyapaarsaathi.com.
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="span-2" style={{ gridColumn: "span 2" }}>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--brand-brass)",
                    marginBottom: "14px"
                  }}
                >
                  {col.heading}
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                  {col.links.map((lnk) => (
                    <li key={lnk.path}>
                      <Link
                        to={lnk.path}
                        style={{
                          fontSize: "14px",
                          color: "var(--brand-olive-light)",
                          textDecoration: "none"
                        }}
                      >
                        {lnk.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid var(--brand-obsidian-border)",
              paddingTop: "24px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "12px",
              fontSize: "13px",
              color: "var(--brand-olive-light)"
            }}
          >
            <span>VyapaarSaathi Business OS — Stage 0 Public Website Foundation (Milestone C)</span>
            <span>All product previews use synthetic Northstar Streetwear demo fixtures.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
