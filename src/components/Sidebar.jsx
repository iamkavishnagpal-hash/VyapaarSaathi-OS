import React from "react";
import { NavLink } from "react-router-dom";
import { useRetail } from "../context/RetailContext";
import { languagesList } from "../data/translations";
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  Truck,
  RotateCcw,
  BarChart3,
  Bot,
  Zap,
  DollarSign,
  HelpCircle,
  Globe,
  MessageSquare,
  Users,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Upload,
  ClipboardList,
  Building2,
  ShieldCheck,
  Store,
  CreditCard,
  X
} from "lucide-react";

export const Sidebar = ({ isCollapsed, setIsCollapsed, isMobileOpen = false, onCloseMobile }) => {
  const { lang, setLang, role, setRole } = useRetail();
  const effectiveCollapsed = isMobileOpen ? false : isCollapsed;

  const pillarNavGroups = [
    {
      pillarTitle: "01 COMMAND CENTRE",
      items: [
        { path: "/dashboard", label: "Owner Command Centre", icon: LayoutDashboard, roles: ["Store Owner", "Admin", "Manager"] },
        { path: "/superpowers", label: "Daily Priorities", icon: Zap, roles: ["Store Owner", "Admin", "Manager"] }
      ]
    },
    {
      pillarTitle: "02 OPERATE (CORE FLOWS)",
      items: [
        { path: "/orders", label: "Order-to-Fulfillment", icon: ClipboardList, roles: ["Store Owner", "Admin", "Manager", "Salesman", "Warehouse Worker"] },
        { path: "/inventory", label: "Inventory by Location", icon: Layers, roles: ["Store Owner", "Admin", "Manager", "Warehouse Worker"] },
        { path: "/purchases", label: "Purchases & R3 Drafts", icon: ShoppingBag, roles: ["Store Owner", "Admin", "Manager", "Warehouse Worker"] },
        { path: "/sales", label: "POS Billing", icon: Zap, roles: ["Store Owner", "Admin", "Manager", "Salesman"] },
        { path: "/products", label: "Product Catalog", icon: Package, roles: ["Store Owner", "Admin", "Manager", "Salesman", "Warehouse Worker"] },
        { path: "/fulfillment", label: "Packing Verification", icon: Truck, roles: ["Store Owner", "Admin", "Manager", "Warehouse Worker"] },
        { path: "/transfers", label: "Stock Transfers", icon: Truck, roles: ["Store Owner", "Admin", "Manager", "Warehouse Worker"] },
        { path: "/returns", label: "Customer Returns", icon: RotateCcw, roles: ["Store Owner", "Admin", "Manager", "Salesman"] }
      ]
    },
    {
      pillarTitle: "03 CHANNELS & CRM (DEMO)",
      items: [
        { path: "/channels", label: "Channel Sync Status", icon: Layers, roles: ["Store Owner", "Admin", "Manager"] },
        { path: "/listings", label: "Master Listings", icon: Upload, roles: ["Store Owner", "Admin", "Manager"] },
        { path: "/whatsapp-commerce", label: "WhatsApp Commerce", icon: MessageSquare, roles: ["Store Owner", "Admin", "Manager", "Salesman"] },
        { path: "/customers", label: "Customer 360", icon: Users, roles: ["Store Owner", "Admin", "Manager", "Salesman"] },
        { path: "/go-online", label: "Storefront Launcher", icon: Globe, roles: ["Store Owner", "Admin", "Manager"] }
      ]
    },
    {
      pillarTitle: "04 FINANCE & ANALYTICS",
      items: [
        { path: "/finance", label: "Finance & Cash Flow", icon: DollarSign, roles: ["Store Owner", "Admin", "Accountant"] },
        { path: "/analytics", label: "Analytics & Forecasts", icon: BarChart3, roles: ["Store Owner", "Admin", "Manager", "Accountant"] }
      ]
    },
    {
      pillarTitle: "05 SAATHI & SETTINGS",
      items: [
        { path: "/ai", label: "Saathi Co-pilot", icon: Bot, roles: ["Store Owner", "Admin", "Manager", "Salesman", "Warehouse Worker", "Accountant"] },
        { path: "/automations", label: "SOP Automations", icon: Sliders, roles: ["Store Owner", "Admin", "Manager"] },
        { path: "/suppliers", label: "Suppliers", icon: Building2, roles: ["Store Owner", "Admin", "Manager"] },
        { path: "/stores", label: "Stores & Registers", icon: Store, roles: ["Store Owner", "Admin", "Manager"] },
        { path: "/roles", label: "Users & Roles (RBAC)", icon: ShieldCheck, roles: ["Store Owner", "Admin"] },
        { path: "/integrations", label: "Integrations", icon: Sliders, roles: ["Store Owner", "Admin"] },
        { path: "/billing", label: "Workspace Plan", icon: CreditCard, roles: ["Store Owner", "Admin"] },
        { path: "/help", label: "Help & Walkthrough", icon: HelpCircle, roles: ["Store Owner", "Admin", "Manager", "Salesman", "Warehouse Worker", "Accountant"] }
      ]
    }
  ];

  return (
    <aside
      aria-label="Primary navigation"
      className={`sidebar-shell ${isMobileOpen ? "sidebar-mobile-open" : ""}`}
      style={{
        width: effectiveCollapsed ? "72px" : "250px"
      }}
    >
      <div>
        <div
          style={{
            padding: effectiveCollapsed ? "16px 8px" : "16px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: effectiveCollapsed ? "center" : "space-between",
            borderBottom: "1px solid var(--border-color)"
          }}
        >
          {!effectiveCollapsed && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "var(--radius-xs)", backgroundColor: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", fontWeight: "800", fontSize: "12px" }}>
                V
              </div>
              <span style={{ fontSize: "15px", fontWeight: "800", color: "var(--text-main)", letterSpacing: "-0.01em" }}>
                VyapaarSaathi
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="btn btn-ghost sidebar-collapse-desktop"
            style={{ padding: "4px" }}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="btn btn-ghost sidebar-close-btn"
              style={{ padding: "4px" }}
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {!effectiveCollapsed && (
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-color)", display: "flex", flexDirection: "column", gap: "6px" }}>
            <div>
              <label htmlFor="role-select" style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>
                Active Role
              </label>
              <select
                id="role-select"
                className="input-field"
                style={{ padding: "4px 6px", fontSize: "11px", marginTop: "2px" }}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Store Owner">Store Owner</option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Salesman">Salesman</option>
                <option value="Warehouse Worker">Warehouse Worker</option>
                <option value="Accountant">Accountant</option>
              </select>
            </div>

            <div>
              <label htmlFor="lang-select" style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>
                Language
              </label>
              <select
                id="lang-select"
                className="input-field"
                style={{ padding: "4px 6px", fontSize: "11px", marginTop: "2px" }}
                value={lang}
                onChange={(e) => {
                  const selectedLang = e.target.value;
                  setLang(selectedLang);
                  const langObj = languagesList.find((l) => l.code === selectedLang);
                  if (langObj) {
                    document.documentElement.setAttribute("dir", langObj.dir || "ltr");
                  }
                }}
              >
                {languagesList.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.native} ({l.label})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <nav style={{ padding: "10px 8px", display: "flex", flexDirection: "column", gap: "12px", maxHeight: "calc(100vh - 190px)", overflowY: "auto" }}>
          {pillarNavGroups.map((group, gIdx) => {
            const visibleItems = group.items.filter((item) => item.roles.includes(role));
            if (visibleItems.length === 0) return null;

            return (
              <div key={gIdx} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                {!effectiveCollapsed && (
                  <div style={{ fontSize: "9px", fontWeight: "800", color: "var(--text-muted)", letterSpacing: "0.05em", padding: "4px 8px" }}>
                    {group.pillarTitle}
                  </div>
                )}
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => {
                        if (isMobileOpen && onCloseMobile) onCloseMobile();
                      }}
                      className={({ isActive }) => `btn btn-ghost ${isActive ? "active-nav-link" : ""}`}
                      style={({ isActive }) => ({
                        justifyContent: effectiveCollapsed ? "center" : "flex-start",
                        gap: "10px",
                        padding: "8px 10px",
                        fontSize: "12px",
                        fontWeight: isActive ? "700" : "500",
                        backgroundColor: isActive ? "var(--primary-subtle)" : "transparent",
                        color: isActive ? "var(--primary)" : "var(--text-secondary)",
                        borderRadius: "var(--radius-sm)"
                      })}
                      title={item.label}
                    >
                      <Icon size={16} />
                      {!effectiveCollapsed && <span>{item.label}</span>}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </div>

      {!effectiveCollapsed && (
        <div style={{ padding: "10px 14px", borderTop: "1px solid var(--border-color)", fontSize: "11px", color: "var(--text-muted)", display: "flex", justifyContent: "space-between", gap: "8px" }}>
          <NavLink to="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            Website
          </NavLink>
          <NavLink to="/preferences" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            Preferences
          </NavLink>
          <NavLink to="/onboarding" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            Setup
          </NavLink>
        </div>
      )}
    </aside>
  );
};
