"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";
import { ProblemSection } from "@/components/ProblemSection";
import { BentoSolutions } from "@/components/BentoSolutions";
import { IndustryConfigurator } from "@/components/IndustryConfigurator";
import { LiveDemoSimulator } from "@/components/LiveDemoSimulator";
import { SocialProofSection } from "@/components/SocialProofSection";
import { LiveDashboardSim } from "@/components/LiveDashboardSim";
import { BusinessImpactROI } from "@/components/BusinessImpactROI";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#090A08] text-[#F5F5F0] selection:bg-[#DFFF00] selection:text-[#090A08]">
      {/* 01. Header Navigation */}
      <Navbar />

      {/* 02. Hero Section */}
      <Hero />

      {/* 03. Trust & Compliance Badges */}
      <TrustSection />

      {/* 04. Problem & Before vs After Comparison */}
      <ProblemSection />

      {/* 05. AI Business Solutions */}
      <BentoSolutions />

      {/* 06. Interactive Sandbox ("How It Works") */}
      <LiveDemoSimulator />

      {/* 07. Industry Solutions */}
      <IndustryConfigurator />

      {/* 08. Social Proof & Case Studies */}
      <SocialProofSection />

      {/* 09. Operational Performance & Telemetry Proof */}
      <LiveDashboardSim />

      {/* 10. Business Impact ROI Calculator */}
      <BusinessImpactROI />

      {/* 11. Final CTA */}
      <CTASection />

      {/* 12. Footer */}
      <Footer />
    </main>
  );
}
