"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BentoSolutions } from "@/components/BentoSolutions";
import { CTASection } from "@/components/CTASection";

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-[#090A08] text-[#F5F5F0] pt-36">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 text-center space-y-3 mb-8">
        <span className="text-xs font-mono text-[#DFFF00] font-bold uppercase tracking-widest bg-[#DFFF00]/10 px-3.5 py-1.5 rounded-full border border-[#DFFF00]/30">
          ENTERPRISE BUSINESS SOLUTIONS
        </span>
        <h1 className="heading-section text-[#F5F5F0]">
          Intelligent AI Systems That <span className="text-[#DFFF00]">Eliminate Manual Work</span>
        </h1>
        <p className="text-lead text-[#969A8C] max-w-2xl mx-auto">
          From AI receptionists to autonomous calendar booking and CRM auto-sync.
        </p>
      </div>

      <BentoSolutions />
      <CTASection />
      <Footer />
    </main>
  );
}
