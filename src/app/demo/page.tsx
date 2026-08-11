"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveDemoSimulator } from "@/components/LiveDemoSimulator";
import { LiveDashboardSim } from "@/components/LiveDashboardSim";
import { CTASection } from "@/components/CTASection";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#090A08] text-[#F5F5F0] pt-36">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 text-center space-y-3 mb-8">
        <span className="text-xs font-mono text-[#DFFF00] font-bold uppercase tracking-widest bg-[#DFFF00]/10 px-3.5 py-1.5 rounded-full border border-[#DFFF00]/30">
          INTERACTIVE AI AUTOMATION SANDBOX
        </span>
        <h1 className="heading-section text-[#F5F5F0]">
          Experience How Zenvix Works <span className="text-[#DFFF00]">In Real Time</span>
        </h1>
        <p className="text-lead text-[#969A8C] max-w-2xl mx-auto">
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
