import React from "react";
import { SeoHead } from "../components/SeoHead.jsx";
import { HeroSection } from "../components/HeroSection.jsx";
import { BusinessStrip } from "../components/BusinessStrip.jsx";
import { ConnectedOSSection } from "../components/ConnectedOSSection.jsx";
import { ProductModuleExplorer } from "../components/ProductModuleExplorer.jsx";
import { ProductFilm } from "../components/ProductFilm.jsx";
import { GuidedTour } from "../components/GuidedTour.jsx";
import { BusinessWorkflow } from "../components/BusinessWorkflow.jsx";
import { SaathiAISection } from "../components/SaathiAISection.jsx";
import { IndustryExplorer } from "../components/IndustryExplorer.jsx";
import { MaturityAndTrustSection } from "../components/MaturityAndTrustSection.jsx";
import { CTASection } from "../components/CTASection.jsx";

export const HomePage = () => {
  return (
    <>
      <SeoHead
        title="VyapaarSaathi — Run, Grow & Scale Your Business"
        description="VyapaarSaathi — billing, inventory, orders, purchasing and business operations in one connected workspace."
      />
      <HeroSection />
      <BusinessStrip />
      <ConnectedOSSection />
      <ProductModuleExplorer />
      <ProductFilm />
      <GuidedTour />
      <BusinessWorkflow />
      <SaathiAISection />
      <IndustryExplorer />
      <MaturityAndTrustSection />
      <CTASection />
    </>
  );
};

export default HomePage;
