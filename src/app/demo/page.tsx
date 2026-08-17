"use client";

import React from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LiveDemoSimulator } from "@/components/LiveDemoSimulator";
import { LiveDashboardSim } from "@/components/LiveDashboardSim";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Terminal as TerminalIcon } from "lucide-react";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-transparent text-[#F8FAFC] pt-32 sm:pt-40 selection:bg-[#00F0FF] selection:text-[#06080F]">
      <Nav />

      <div className="max-w-6xl mx-auto px-4 text-center space-y-4 mb-4">
        <div className="eyebrow-tag mx-auto">
          <TerminalIcon className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>INTERACTIVE AI AUTOMATION SANDBOX</span>
        </div>
        <h1 className="heading-section text-[#F8FAFC]">
          Experience How Zenvix Works <span className="gradient-text-cyan">In Real Time</span>
        </h1>
        <p className="text-lead text-[#94A3B8] max-w-2xl mx-auto">
          Test interactive patient triage, legal qualification, WhatsApp auto-bookings, and real-time CRM updates in the simulated environment below.
        </p>
      </div>

      <LiveDemoSimulator />
      <LiveDashboardSim />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
