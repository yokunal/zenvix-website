"use client";

import React from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { IndustryConfigurator } from "@/components/IndustryConfigurator";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Building } from "lucide-react";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-transparent text-[#F8FAFC] pt-32 sm:pt-40 selection:bg-[#00F0FF] selection:text-[#06080F]">
      <Nav />

      <div className="max-w-6xl mx-auto px-4 text-center space-y-4 mb-4">
        <div className="eyebrow-tag mx-auto">
          <Building className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>INDUSTRY AUTOMATION PIPELINES</span>
        </div>
        <h1 className="heading-section text-[#F8FAFC]">
          Custom-Trained AI Systems for <span className="gradient-text-cyan">Your Industry</span>
        </h1>
        <p className="text-lead text-[#94A3B8] max-w-2xl mx-auto">
          Explore specialized industry workflows: patient triage, attorney lead qualification, property tour booking, and automated CRM synchronizations.
        </p>
      </div>

      <IndustryConfigurator />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
