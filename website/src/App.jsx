import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import {
  BookDemoPage,
  EarlyAccessPage,
  ContactPage,
  PricingPage,
  FoundationInfoPage
} from "./pages/ConversionPages.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/platform"
            element={
              <FoundationInfoPage
                title="Platform Architecture"
                overline="4-Layer Shared Core"
                status="DEMO"
                description="One shared operational core supporting modular industry packs, optional connectors, and R0–R4 governed AI assistance."
              />
            }
          />
          <Route
            path="/features"
            element={
              <FoundationInfoPage
                title="Product Capabilities"
                overline="Module Status"
                status="DEMO"
                sectionType="features"
                description="Every VyapaarSaathi module carries an explicit implementation status: IMPLEMENTED, DEMO, PARTIAL, or PLANNED."
              />
            }
          />
          <Route
            path="/solutions"
            element={
              <FoundationInfoPage
                title="Industry Solutions"
                overline="Modular Packs"
                status="DEMO"
                description="Retail & Omnichannel is active in Stage 0 Demo Mode; Engineering/EPC and four additional industry packs are planned."
              />
            }
          />
          <Route path="/solutions/retail" element={<FoundationInfoPage slug="retail" overline="Industry Pack" />} />
          <Route path="/solutions/food" element={<FoundationInfoPage slug="food" overline="Industry Pack" />} />
          <Route path="/solutions/distribution" element={<FoundationInfoPage slug="distribution" overline="Industry Pack" />} />
          <Route path="/solutions/manufacturing" element={<FoundationInfoPage slug="manufacturing" overline="Industry Pack" />} />
          <Route path="/solutions/services" element={<FoundationInfoPage slug="services" overline="Industry Pack" />} />
          <Route path="/solutions/engineering" element={<FoundationInfoPage slug="engineering" overline="Industry Pack" />} />
          <Route
            path="/how-it-works"
            element={
              <FoundationInfoPage
                title="How It Works"
                overline="Adoption Flow"
                status="DEMO"
                description="Discover, request early access, configure business entities, enable industry modules, invite roles, and operate."
              />
            }
          />
          <Route path="/pricing" element={<PricingPage />} />
          <Route
            path="/developers"
            element={
              <FoundationInfoPage
                title="Developer Ecosystem"
                overline="Target Architecture"
                status="PLANNED"
                description="Defined boundaries across Frappe/ERPNext, Medusa v2, Puck, GrapesJS, and the transactional outbox."
              />
            }
          />
          <Route
            path="/company"
            element={
              <FoundationInfoPage
                title="Company & Vision"
                overline="About VyapaarSaathi"
                status="DEMO"
                description="Building a unified, human-governed Business Execution OS under working codename VyapaarSaathi Business OS."
              />
            }
          />
          <Route
            path="/investors"
            element={
              <FoundationInfoPage
                title="Investor Overview"
                overline="Stage 0 Progress"
                status="DEMO"
                description="Problem, wedge strategy (Retail demo to EPC backend pilot), and Stage 0–7 execution gates without fabricated metrics."
              />
            }
          />
          <Route
            path="/resources"
            element={
              <FoundationInfoPage
                title="Documentation & Guides"
                overline="Repository Resources"
                status="IMPLEMENTED"
                description="Product brief, architecture boundaries, status matrix, and design system documentation."
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book-a-demo" element={<BookDemoPage />} />
          <Route path="/early-access" element={<EarlyAccessPage />} />
          <Route
            path="/privacy"
            element={
              <FoundationInfoPage
                title="Privacy Policy"
                overline="Legal & Data Handling"
                status="IMPLEMENTED"
                description="This Stage 0 public website performs client-side form validation only and does not store submitted PII in browser storage or external CRMs."
              />
            }
          />
          <Route
            path="/terms"
            element={
              <FoundationInfoPage
                title="Terms of Use"
                overline="Legal Disclosure"
                status="IMPLEMENTED"
                description="VyapaarSaathi Business OS is a working codename. All product screenshots depict synthetic Northstar Streetwear demo fixtures."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
