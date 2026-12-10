import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRetail } from "../context/RetailContext";
import { 
  Search, 
  Plus, 
  Bell, 
  Sun, 
  Moon, 
  Camera, 
  ScanLine, 
  ShoppingBag, 
  Globe, 
  Mic, 
  Zap, 
  Store,
  Menu
} from "lucide-react";

export const Navbar = ({ isMobileNavOpen = false, onOpenMobileNav }) => {
  const {
    stores,
    currentStoreId,
    setCurrentStoreId,
    themePreference,
    setThemePreference,
    setIsCommandPaletteOpen,
    setIsCaptureModalOpen,
    openScanner,
    setIsVoiceModalOpen,
    t
  } = useRetail();

  const navigate = useNavigate();

  return (
    <header className="app-navbar">
      {/* MOBILE DRAWER TOGGLE */}
      <button
        type="button"
        onClick={onOpenMobileNav}
        className="btn btn-secondary btn-sm mobile-menu-btn"
        style={{ padding: "6px 8px" }}
        aria-label="Open navigation menu"
        aria-expanded={isMobileNavOpen}
      >
        <Menu size={18} />
      </button>

      {/* SEARCH COMMAND PALETTE TRIGGER */}
      <button
        type="button"
        onClick={() => setIsCommandPaletteOpen(true)}
        className="navbar-search-trigger"
        aria-label="Open search and command palette"
      >
        <Search size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
        <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {t("searchPlaceholder")}
        </span>
        <span className="navbar-kbd-hint" style={{ fontSize: "10px", fontWeight: "700", padding: "2px 6px", borderRadius: "var(--radius-xs)", backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border-color)", flexShrink: 0 }}>
          ⌘K
        </span>
      </button>

      {/* RIGHT SIDE ACTIONS */}
      <div className="navbar-actions">
        
        {/* VOICE OS MICROPHONE BUTTON */}
        <button
          type="button"
          onClick={() => setIsVoiceModalOpen(true)}
          className="btn btn-secondary btn-sm navbar-secondary-desktop"
          style={{ gap: "6px", color: "var(--primary)" }}
          title="Voice Business OS Microphone"
        >
          <Mic size={16} />
          <span className="navbar-label-desktop">Voice OS</span>
        </button>

        {/* GO ONLINE WIZARD SHORTCUT */}
        <button
          type="button"
          onClick={() => navigate("/go-online")}
          className="btn btn-secondary btn-sm navbar-secondary-desktop"
          style={{ gap: "6px" }}
          title="Offline-to-Online Migration Launcher"
        >
          <Globe size={16} color="var(--primary)" />
          <span className="navbar-label-desktop">Go Online</span>
        </button>

        {/* STORE LOCATION SELECTOR */}
        <div className="navbar-store-desktop" style={{ display: "flex", alignItems: "center", gap: "6px", backgroundColor: "var(--bg-elevated)", padding: "4px 10px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-color)" }}>
          <Store size={14} color="var(--text-muted)" />
          <select
            aria-label="Active Store"
            value={currentStoreId}
            onChange={(e) => setCurrentStoreId(e.target.value)}
            style={{ background: "transparent", border: "none", outline: "none", color: "var(--text-main)", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
          >
            {stores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.type})
              </option>
            ))}
          </select>
        </div>

        {/* FAST CREATE ACTION */}
        <button
          type="button"
          onClick={() => setIsCaptureModalOpen(true)}
          className="btn btn-ai btn-sm"
          style={{ gap: "6px", padding: "6px 10px" }}
          aria-label="Product Analysis"
          title="Product Analysis"
        >
          <Camera size={14} />
          <span className="navbar-label-desktop">Analysis</span>
        </button>

        {/* THEME TOGGLE */}
        <button
          type="button"
          onClick={() => setThemePreference(themePreference === "dark" ? "light" : "dark")}
          className="btn btn-ghost"
          style={{ padding: "6px" }}
          aria-label="Toggle Dark or Light Theme"
          title="Toggle Dark / Light Theme"
        >
          {themePreference === "dark" ? <Sun size={18} color="var(--warning)" /> : <Moon size={18} />}
        </button>

      </div>
    </header>
  );
};
