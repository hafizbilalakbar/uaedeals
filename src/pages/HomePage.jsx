import React, { useEffect } from "react";
import Hero from "../components/Hero";
import FindFasterSection from "../components/FindFasterSection";
import ExploreEmiratesSection from "../components/ExploreEmiratesSection";
import MarketplaceValueSection from "../components/MarketplaceValueSection";
import WhatCanYouFind from "../components/WhatCanYouFind";
import CommunitiesSection from "../components/CommunitiesSection";
import HowItWorks from "../components/HowItWorks";
import FAQ from "../components/FAQ";
import FinalCTA from "../components/FinalCTA";
import { usePageMeta } from "../lib/seo";
import { AnalyticsService } from "../lib/services";
import { data } from "../lib/data";

export default function HomePage() {
  const site = data.getSite();
  usePageMeta({ title: site.seoTitle, description: site.seoDescription });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "home" });
  }, []);

  return (
    <>
      <Hero />
      <FindFasterSection />
      <ExploreEmiratesSection />
      <MarketplaceValueSection />
      <WhatCanYouFind />
      <CommunitiesSection />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
    </>
  );
}
