"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveDemoSimulator } from "@/components/LiveDemoSimulator";
import { LiveDashboardSim } from "@/components/LiveDashboardSim";
import { CTASection } from "@/components/CTASection";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#F7F8F5] text-[#171A17] pt-32 sm:pt-36">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 text-center space-y-3.5 mb-6">
        <span className="text-xs font-mono text-[#171A17] font-semibold uppercase tracking-wider bg-white px-3.5 py-1.5 rounded-full border border-[#E5E8E2] shadow-xs">
          INTERACTIVE AI AUTOMATION SANDBOX
        </span>
        <h1 className="heading-section text-[#171A17]">
          Experience How Zenvix Works <span className="relative inline-block px-1"><span className="editorial-italic font-normal">In Real Time</span><span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#C8FF00]/60 -z-10 rounded-xs" /></span>
        </h1>
        <p className="text-lead text-[#5F665F] max-w-2xl mx-auto">
          Test interactive patient triage, legal qualification, and real-time CRM updates below.
        </p>
      </div>

      <LiveDemoSimulator />
      <LiveDashboardSim />
      <CTASection />
      <Footer />
    </main>
  );
}
