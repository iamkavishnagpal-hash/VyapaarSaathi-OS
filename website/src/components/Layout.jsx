import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { APP_URL, NAV_LINKS, FOOTER_COLUMNS } from "../data/siteContent.js";

const BrandMark = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" style={{ flexShrink: 0 }}>
    <defs>
      <linearGradient id="vsBrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#67E8F9" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="8" fill="#0F172A" stroke="rgba(96, 165, 250, 0.35)" strokeWidth="1" />
    <path d="M9.5 10.5L16 22.5L22.5 10.5" fill="none" stroke="url(#vsBrandGrad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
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
          backgroundColor: "rgba(11, 18, 32, 0.88)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--border-dark)"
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
              color: "var(--text-light-main)"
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
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--brand-cyan)"
                }}
              >
                Business OS
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "22px" }}>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  fontSize: "14px",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--text-light-main)" : "var(--text-light-muted)",
                  textDecoration: "none",
                  borderBottom: isActive ? "2px solid var(--brand-sky)" : "2px solid transparent",
                  padding: "6px 0",
                  transition: "color 150ms ease"
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link to="/book-a-demo" className="btn btn-dark-secondary" style={{ minHeight: "40px", padding: "0 14px", fontSize: "13px" }}>
              Book Walkthrough
            </Link>
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-blue-primary"
              style={{ minHeight: "40px", padding: "0 16px", fontSize: "13px" }}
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
              borderRadius: "8px",
              border: "1px solid var(--border-dark)",
              background: "rgba(15, 23, 42, 0.7)",
              color: "var(--text-light-main)",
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
              borderTop: "1px solid var(--border-dark)",
              backgroundColor: "var(--brand-navy)",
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
                    color: "var(--text-light-main)",
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(148, 163, 184, 0.14)"
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "16px" }}>
                <Link to="/book-a-demo" className="btn btn-dark-secondary">
                  Book a Product Walkthrough
                </Link>
                <a href={APP_URL} target="_blank" rel="noreferrer" className="btn btn-blue-primary">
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
      `}</style>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="surface-dark" style={{ borderTop: "1px solid var(--border-dark)", padding: "64px 0 40px" }}>
        <div className="container">
          <div className="grid-12" style={{ marginBottom: "48px" }}>
            <div className="span-4">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <BrandMark />
                <span className="font-display" style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-light-main)" }}>
                  VyapaarSaathi
                </span>
              </div>
              <p className="muted-dark" style={{ fontSize: "14px", maxWidth: "320px", margin: "0 0 12px 0", lineHeight: 1.6 }}>
                Universal Business Management Operating System — one connected workspace for operations, inventory, orders, finance, and human-gated AI.
              </p>
              <p className="muted-dark" style={{ fontSize: "12px", margin: 0 }}>
                Stage 0 Public Preview · Synthetic Northstar Streetwear demo workspace.
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="span-2" style={{ gridColumn: "span 2" }}>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--brand-cyan)",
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
