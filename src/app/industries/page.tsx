"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IndustryConfigurator } from "@/components/IndustryConfigurator";
import { CTASection } from "@/components/CTASection";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-[#090A08] text-[#F5F5F0] pt-36">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 text-center space-y-3 mb-8">
        <span className="text-xs font-mono text-[#DFFF00] font-bold uppercase tracking-widest bg-[#DFFF00]/10 px-3.5 py-1.5 rounded-full border border-[#DFFF00]/30">
          INDUSTRY AUTOMATION PIPELINES
        </span>
        <h1 className="heading-section text-[#F5F5F0]">
          Custom-Trained AI Systems for <span className="text-[#DFFF00]">Your Industry</span>
        </h1>
        <p className="text-lead text-[#969A8C] max-w-2xl mx-auto">
          Explore industry workflows, patient screening, attorney qualification, and property tour scheduling.
        </p>
      </div>

      <IndustryConfigurator />
      <CTASection />
      <Footer />
    </main>
  );
}
