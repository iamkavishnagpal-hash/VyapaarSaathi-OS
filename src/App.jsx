import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import { RetailProvider, useRetail } from "./context/RetailContext";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";

import { DashboardView } from "./views/DashboardView";
import { ProductsView } from "./views/ProductsView";
import { InventoryView } from "./views/InventoryView";
import { SalesView } from "./views/SalesView";
import { PurchasesView } from "./views/PurchasesView";
import { TransfersView } from "./views/TransfersView";
import { ReturnsView } from "./views/ReturnsView";
import { AnalyticsView } from "./views/AnalyticsView";
import { AICenterView } from "./views/AICenterView";
import { SuperpowersView } from "./views/SuperpowersView";
import { FinanceView } from "./views/FinanceView";
import { HelpCenterView } from "./views/HelpCenterView";
import { OnboardingView } from "./views/OnboardingView";
import { GoOnlineView } from "./views/GoOnlineView";
import { WhatsAppCommerceView } from "./views/WhatsAppCommerceView";
import { FulfillmentView } from "./views/FulfillmentView";
import { AutomationsView } from "./views/AutomationsView";
import { ProductListingsView } from "./views/ProductListingsView";
import { ChannelCenterView } from "./views/ChannelCenterView";
import { OrderCenterView } from "./views/OrderCenterView";
import { Customer360View } from "./views/Customer360View";
import { ManagementViews } from "./views/ManagementViews";
import { SettingsViews } from "./views/SettingsViews";
import { PublicWebsiteView } from "./views/PublicWebsiteView";
import { ProductPassportHeroRoute } from "./components/ProductPassportView";

import { CommandPaletteModal } from "./components/CommandPaletteModal";
import { ProductCaptureModal } from "./components/ProductCaptureModal";
import { ProductIdentityModal } from "./components/ProductIdentityModal";
import { UnifiedScannerModal } from "./components/UnifiedScannerModal";
import { VoiceOSModal } from "./components/VoiceOSModal";

const AnimatedPageWrapper = ({ children }) => {
  const { reducedMotion } = useRetail();
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

const MainLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 768
  );
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth <= 768) {
        setIsSidebarCollapsed(true);
      }
      if (window.innerWidth > 640) {
        setIsMobileNavOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileNavOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileNavOpen]);

  return (
    <LayoutGroup>
      <div className="app-layout">
        {/* MOBILE DRAWER BACKDROP */}
        <div
          className={`sidebar-backdrop ${isMobileNavOpen ? "sidebar-mobile-open" : ""}`}
          onClick={() => setIsMobileNavOpen(false)}
          aria-hidden="true"
        />

        {/* PERSISTENT SIDEBAR / MOBILE DRAWER */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          isMobileOpen={isMobileNavOpen}
          onCloseMobile={() => setIsMobileNavOpen(false)}
        />

        <div className="main-wrapper" aria-hidden={isMobileNavOpen ? "true" : undefined}>
          {/* TOP BAR */}
          <Navbar
            isMobileNavOpen={isMobileNavOpen}
            onOpenMobileNav={() => setIsMobileNavOpen(true)}
          />

          {/* MAIN VIEW CONTENT WITH ANIMATED SLIDE-UP-FADE ROUTE TRANSITIONS */}
          <main className="view-content">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<AnimatedPageWrapper><DashboardView /></AnimatedPageWrapper>} />
                <Route path="/superpowers" element={<AnimatedPageWrapper><SuperpowersView /></AnimatedPageWrapper>} />
                <Route path="/go-online" element={<AnimatedPageWrapper><GoOnlineView /></AnimatedPageWrapper>} />
                <Route path="/listings" element={<AnimatedPageWrapper><ProductListingsView /></AnimatedPageWrapper>} />
                <Route path="/channels" element={<AnimatedPageWrapper><ChannelCenterView /></AnimatedPageWrapper>} />
                <Route path="/whatsapp-commerce" element={<AnimatedPageWrapper><WhatsAppCommerceView /></AnimatedPageWrapper>} />
                <Route path="/fulfillment" element={<AnimatedPageWrapper><FulfillmentView /></AnimatedPageWrapper>} />
                <Route path="/automations" element={<AnimatedPageWrapper><AutomationsView /></AnimatedPageWrapper>} />
                <Route path="/products" element={<AnimatedPageWrapper><ProductsView /></AnimatedPageWrapper>} />
                <Route path="/products/:productId" element={<AnimatedPageWrapper><ProductPassportHeroRoute /></AnimatedPageWrapper>} />
                <Route path="/inventory" element={<AnimatedPageWrapper><InventoryView /></AnimatedPageWrapper>} />
                <Route path="/sales" element={<AnimatedPageWrapper><SalesView /></AnimatedPageWrapper>} />
                <Route path="/purchases" element={<AnimatedPageWrapper><PurchasesView /></AnimatedPageWrapper>} />
                <Route path="/transfers" element={<AnimatedPageWrapper><TransfersView /></AnimatedPageWrapper>} />
                <Route path="/returns" element={<AnimatedPageWrapper><ReturnsView /></AnimatedPageWrapper>} />
                <Route path="/orders" element={<AnimatedPageWrapper><OrderCenterView /></AnimatedPageWrapper>} />
                <Route path="/customers" element={<AnimatedPageWrapper><Customer360View /></AnimatedPageWrapper>} />
                <Route path="/finance" element={<AnimatedPageWrapper><FinanceView /></AnimatedPageWrapper>} />
                <Route path="/analytics" element={<AnimatedPageWrapper><AnalyticsView /></AnimatedPageWrapper>} />
                <Route path="/ai" element={<AnimatedPageWrapper><AICenterView /></AnimatedPageWrapper>} />
                <Route path="/help" element={<AnimatedPageWrapper><HelpCenterView /></AnimatedPageWrapper>} />
                <Route path="/onboarding" element={<AnimatedPageWrapper><OnboardingView /></AnimatedPageWrapper>} />
                <Route path="/suppliers" element={<AnimatedPageWrapper><ManagementViews view="suppliers" /></AnimatedPageWrapper>} />
                <Route path="/roles" element={<AnimatedPageWrapper><ManagementViews view="roles" /></AnimatedPageWrapper>} />
                <Route path="/stores" element={<AnimatedPageWrapper><ManagementViews view="stores" /></AnimatedPageWrapper>} />
                <Route path="/integrations" element={<AnimatedPageWrapper><SettingsViews view="integrations" /></AnimatedPageWrapper>} />
                <Route path="/billing" element={<AnimatedPageWrapper><SettingsViews view="billing" /></AnimatedPageWrapper>} />
                <Route path="/preferences" element={<AnimatedPageWrapper><SettingsViews view="preferences" /></AnimatedPageWrapper>} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>

        {/* GLOBAL OVERLAY MODALS */}
        <CommandPaletteModal />
        <ProductCaptureModal />
        <ProductIdentityModal />
        <UnifiedScannerModal />
        <VoiceOSModal />
      </div>
    </LayoutGroup>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <RetailProvider>
        <Routes>
          <Route path="/" element={<PublicWebsiteView />} />
          <Route path="/website" element={<PublicWebsiteView />} />
          <Route path="/*" element={<MainLayout />} />
        </Routes>
      </RetailProvider>
    </BrowserRouter>
  );
}
