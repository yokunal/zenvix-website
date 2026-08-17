"use client";

import React from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SocialProofSection } from "@/components/SocialProofSection";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { BusinessImpactROI } from "@/components/BusinessImpactROI";
import { ProcessSection } from "@/components/ProcessSection";
import { PricingSection } from "@/components/PricingSection";
import { TrustStrip } from "@/components/TrustStrip";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent text-[#FAF7F2] selection:bg-[#E5C590]/30 selection:text-[#FFFFFF]">
      {/* 1. Floating Detached Glass Apple Nav */}
      <Nav />

      {/* 2. Keynote Hero with Live Audio Console & Badges */}
      <Hero />

      {/* 3. Social Proof & Measured Impact (5-Stage Pipeline + Verified Case Studies) */}
      <SocialProofSection />

      {/* 4. Problem Section — Where Businesses Lose Revenue & The Zenvix Fix */}
      <ProblemSection />

      {/* 5. Solutions Catalogue — Turnkey Systems in Apple Museum Grid */}
      <SolutionsSection />

      {/* 6. Interactive ROI & Business Impact Calculator */}
      <BusinessImpactROI />

      {/* 7. Process & 2-Week Deployment Timeline */}
      <ProcessSection />

      {/* 8. Pricing & Packages — Structured Scope */}
      <PricingSection />

      {/* 9. Data Privacy & Security Trust Strip */}
      <TrustStrip />

      {/* 10. High-End Closing CTA */}
      <ClosingCTA />

      {/* 11. Apple Global Footer */}
      <Footer />
    </main>
  );
}
