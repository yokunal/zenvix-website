"use client";

import React from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SocialProofSection } from "@/components/SocialProofSection";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { PricingSection } from "@/components/PricingSection";
import { TrustStrip } from "@/components/TrustStrip";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F2F2F5] selection:bg-[#C6FF3D] selection:text-[#0A0A0F]">
      {/* 1. Sticky Navigation (Glass header, high contrast, 44px+ touch targets) */}
      <Nav />

      {/* 2. Hero Section (Complete self-contained pitch above the fold with proof & CTA) */}
      <Hero />

      {/* 3. Social Proof & Measured Impact (Proof placed at point of doubt) */}
      <SocialProofSection />

      {/* 4. Problem Section — Where Businesses Lose Revenue & The Fix */}
      <ProblemSection />

      {/* 5. Solutions Section — Packaged Turnkey Solution Modules */}
      <SolutionsSection />

      {/* 6. Process & Timeline — The 5-Step Customer Journey (7–14 Day Deploy) */}
      <ProcessSection />

      {/* 7. Pricing & Packages — Transparent Scope with Point-of-Doubt Guarantees */}
      <PricingSection />

      {/* 8. Trust & Security Strip — Privacy-First Data Architecture */}
      <TrustStrip />

      {/* 9. High-Contrast Closing CTA */}
      <ClosingCTA />

      {/* 10. Footer */}
      <Footer />
    </main>
  );
}
