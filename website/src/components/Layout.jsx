import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { APP_URL, NAV_LINKS, FOOTER_COLUMNS } from "../data/siteContent.js";

const BrandMark = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect width="32" height="32" rx="6" fill="#244C3B" />
    <path
      d="M9.5 10.5L16 22.5L22.5 10.5"
      fill="none"
      stroke="#F4EFE5"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="8.5" r="1.6" fill="#C76D45" />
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
          backgroundColor: "rgba(244, 239, 229, 0.94)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid var(--border-light)"
        }}
      >
        <div
          className="container"
          style={{
            height: "74px",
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
              color: "var(--brand-ink)"
            }}
          >
            <BrandMark />
            <span style={{ display: "inline-flex", alignItems: "baseline", gap: "8px" }}>
              <span className="font-display" style={{ fontSize: "19px", fontWeight: 800, letterSpacing: "-0.025em" }}>
                VyapaarSaathi
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "var(--brand-forest)"
                }}
              >
                Business OS
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  fontSize: "14px",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "var(--brand-ink)" : "var(--text-dark-muted)",
                  textDecoration: "none",
                  borderBottom: isActive ? "2px solid var(--brand-terracotta)" : "2px solid transparent",
                  padding: "6px 0",
                  transition: "color 150ms ease, border-color 150ms ease"
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link to="/book-a-demo" className="btn btn-light-secondary" style={{ minHeight: "42px", padding: "0 14px", fontSize: "13px" }}>
              Book Walkthrough
            </Link>
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-terracotta"
              style={{ minHeight: "42px", padding: "0 16px", fontSize: "13px" }}
            >
              Live Demo <ArrowUpRight size={15} />
            </a>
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
              borderRadius: "6px",
              border: "1px solid var(--border-light)",
              background: "var(--brand-paper)",
              color: "var(--brand-ink)",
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
              borderTop: "1px solid var(--border-light)",
              backgroundColor: "var(--brand-ivory)",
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
                    fontWeight: 600,
                    color: "var(--brand-ink)",
                    textDecoration: "none",
                    borderBottom: "1px solid var(--border-light)"
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "16px" }}>
                <Link to="/book-a-demo" className="btn btn-light-secondary">
                  Book a Product Walkthrough
                </Link>
                <a href={APP_URL} target="_blank" rel="noreferrer" className="btn btn-terracotta">
                  Explore Live Demo <ArrowUpRight size={16} />
                </a>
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
        @media (max-width: 768px) {
          .footer-col { grid-column: span 6 !important; }
        }
        @media (max-width: 520px) {
          .footer-col { grid-column: span 12 !important; }
        }
      `}</style>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="surface-dark" style={{ borderTop: "1px solid var(--border-dark)", padding: "64px 0 40px" }}>
        <div className="container">
          <div className="grid-12" style={{ marginBottom: "48px" }}>
            <div className="span-6">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <BrandMark />
                <span className="font-display" style={{ fontSize: "19px", fontWeight: 700, color: "var(--text-light-main)" }}>
                  VyapaarSaathi
                </span>
              </div>
              <p className="muted-dark" style={{ fontSize: "14px", maxWidth: "360px", margin: "0 0 12px 0", lineHeight: 1.65 }}>
                One connected operating system for business — uniting inventory, POS billing, orders, procurement, finance, and human-controlled AI.
              </p>
              <p style={{ fontSize: "12px", margin: 0, color: "var(--brand-copper)", fontWeight: 600 }}>
                Stage 0 Public Preview · Synthetic Northstar Streetwear demo workspace.
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="footer-col" style={{ gridColumn: "span 2" }}>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--brand-copper)",
                    marginBottom: "14px"
                  }}
                >
                  {col.title}
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                  {col.links.map((lnk) => (
                    <li key={lnk.path}>
                      <Link
                        to={lnk.path}
                        style={{
                          fontSize: "14px",
                          color: "var(--text-light-muted)",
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
              borderTop: "1px solid var(--border-dark)",
              paddingTop: "24px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "12px",
              fontSize: "13px",
              color: "var(--text-light-muted)"
            }}
          >
            <span>VyapaarSaathi Business OS</span>
            <span>Interactive Demo Preview — Synthetic Data (Northstar Streetwear)</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
