import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  APP_URL,
  LIVE_DEMO_URL,
  HEADER_NAV,
  FOOTER_COLUMNS
} from "../data/siteContent.js";

const SmartLink = ({ href, className, onClick, children, ...props }) => {
  if (!href) return null;
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} onClick={onClick} {...props}>
      {children}
    </Link>
  );
};

export const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [pinnedDropdown, setPinnedDropdown] = useState(null);
  const [mobileExpandedId, setMobileExpandedId] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);
  const demoHref = LIVE_DEMO_URL || APP_URL;

  const cancelHoverClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleHoverClose = () => {
    cancelHoverClose();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setMobileExpandedId(null);

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const prefersReduced =
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          targetEl.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block: "start"
          });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelHoverClose();
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    cancelHoverClose();
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setMobileMenuOpen(false);
    setMobileExpandedId(null);
  };

  const footerLinks = FOOTER_COLUMNS.flatMap((col) => col.links).filter(
    (item, idx, arr) => arr.findIndex((x) => x.path === item.path) === idx
  );

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="topline">
        <span>
          INDIA-FIRST BUSINESS SOFTWARE <strong>•</strong> ENGLISH + HINDI READY
        </span>
        <span>
          RETAIL DEMO AVAILABLE <strong>•</strong> GLOBAL EXPANSION BY MARKET
        </span>
      </div>

      <header className="header">
        <Link
          className="brand"
          to="/#top"
          aria-label="VyapaarSaathi Business Operating System Home"
          onClick={closeAllMenus}
        >
          <span className="brand-mark" aria-hidden="true">
            V
          </span>
          <span className="brand-name">
            <b>VyapaarSaathi</b>
            <small>BUSINESS OPERATING SYSTEM</small>
          </span>
        </Link>

        <button
          type="button"
          className="hamb"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-nav"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav
          ref={navRef}
          id="primary-nav"
          aria-label="Primary"
          className={`nav${mobileMenuOpen ? " open" : ""}`}
        >
          {HEADER_NAV.map((group) => {
            const isDesktopOpen = pinnedDropdown === group.id || openDropdown === group.id;
            const isMobileOpen = mobileExpandedId === group.id;
            const isExpanded = mobileMenuOpen ? isMobileOpen : isDesktopOpen;

            return (
              <div
                key={group.id}
                className="nav-item"
                style={mobileMenuOpen ? { width: "100%" } : undefined}
                onMouseEnter={() => {
                  if (!mobileMenuOpen) {
                    cancelHoverClose();
                    setOpenDropdown(group.id);
                  }
                }}
                onMouseLeave={() => {
                  if (!mobileMenuOpen) {
                    scheduleHoverClose();
                  }
                }}
              >
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={isExpanded}
                  aria-haspopup="true"
                  aria-controls={`nav-dropdown-${group.id}`}
                  onClick={() => {
                    if (mobileMenuOpen) {
                      setMobileExpandedId((prev) => (prev === group.id ? null : group.id));
                    } else if (pinnedDropdown === group.id) {
                      setPinnedDropdown(null);
                      setOpenDropdown(null);
                    } else {
                      cancelHoverClose();
                      setPinnedDropdown(group.id);
                      setOpenDropdown(group.id);
                    }
                  }}
                >
                  {group.label}
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    style={{
                      transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 160ms ease"
                    }}
                  />
                </button>

                {isExpanded && (
                  <div
                    id={`nav-dropdown-${group.id}`}
                    className="nav-dropdown"
                    role="region"
                    aria-label={`${group.label} links`}
                  >
                    {group.items.map((subItem) => (
                      <SmartLink
                        key={`${group.id}-${subItem.href}-${subItem.label}`}
                        href={subItem.href}
                        onClick={closeAllMenus}
                      >
                        <span>{subItem.label}</span>
                        <small>{subItem.description}</small>
                      </SmartLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {mobileMenuOpen && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                width: "100%",
                paddingTop: "12px",
                marginTop: "6px",
                borderTop: "1px solid var(--line)"
              }}
            >
              <Link
                to="/#product"
                className="btn btn-light-secondary"
                onClick={closeAllMenus}
                style={{ width: "100%" }}
              >
                Explore product
              </Link>
              <a
                href={demoHref}
                target="_blank"
                rel="noreferrer"
                className="btn dark"
                onClick={closeAllMenus}
                style={{ width: "100%" }}
              >
                Open live demo <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </nav>

        <div className="header-actions">
          <Link className="login" to="/#product" onClick={closeAllMenus}>
            Explore product
          </Link>
          <a
            className="btn dark"
            href={demoHref}
            target="_blank"
            rel="noreferrer"
          >
            Open live demo <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <style>{`
        @media (max-width: 980px) {
          .header {
            height: 68px;
            padding: 0 20px;
          }
          .brand {
            min-width: auto;
          }
          .nav {
            display: none;
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            padding: 18px 20px 22px;
            background: #fbf8f1;
            border-bottom: 1px solid var(--line);
            flex-direction: column;
            align-items: flex-start;
            gap: 6px;
            box-shadow: 0 18px 36px rgba(23, 27, 23, 0.12);
          }
          .nav.open {
            display: flex;
          }
          .nav-dropdown {
            position: static;
            box-shadow: none;
            border: 0;
            background: var(--paper);
            width: 100%;
            margin-top: 4px;
          }
          .hamb {
            display: inline-flex;
            margin-left: auto;
          }
          .header-actions .login {
            display: none;
          }
        }
      `}</style>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="footer">
        <Link className="brand" to="/#top" onClick={closeAllMenus}>
          <span className="brand-mark" aria-hidden="true">
            V
          </span>
          <span className="brand-name">
            <b style={{ color: "#fffdf8" }}>VyapaarSaathi</b>
            <small style={{ color: "#98a394" }}>BUSINESS OPERATING SYSTEM</small>
          </span>
        </Link>

        <nav className="footer-links" aria-label="Footer">
          {footerLinks.slice(0, 9).map((lnk) => (
            <SmartLink key={lnk.path} href={lnk.path} onClick={closeAllMenus}>
              {lnk.label}
            </SmartLink>
          ))}
        </nav>

        <span className="foot-note">
          INDIA FIRST · GLOBAL BY DESIGN · © 2026
        </span>
      </footer>
    </div>
  );
};

export default Layout;
