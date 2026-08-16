"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="py-24 sm:py-32 px-4 bg-[#0A0A0F] relative overflow-hidden">
      {/* Subtle background glow */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#C6FF3D]/[0.04] blur-[120px] pointer-events-none rounded-full" 
      />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        
        {/* Eyebrow */}
        <div className="eyebrow-tag mx-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
          <span>START IN MINUTES</span>
        </div>

        {/* Headline */}
        <h2 className="heading-section text-[#F2F2F5] max-w-2xl mx-auto">
          You bring the problem. <span className="text-[#C6FF3D]">We bring the fix.</span>
        </h2>

        {/* Subheadline */}
        <p className="text-lead max-w-xl mx-auto text-[#8E8AA0]">
          Book a free audit — we&apos;ll walk through exactly what&apos;s costing you customers and how to fix it, live.
        </p>

        {/* Single Primary CTA Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact#audit"
            className="btn-primary text-sm py-4 px-8 font-bold w-full sm:w-auto text-center"
          >
            <span>Book a Free Audit</span>
            <ArrowRight className="w-4 h-4 text-[#0A0A0F]" />
          </Link>
        </div>

        {/* Small text strip below the CTA */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-[#8E8AA0]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C6FF3D]" />
            Privacy-First Architecture
          </span>
          <span className="hidden sm:inline text-[#625E75]">•</span>
          <span>No Long-Term Lock-In</span>
          <span className="hidden sm:inline text-[#625E75]">•</span>
          <span>7–14 Day Rapid Deployment</span>
        </div>

      </div>
    </section>
  );
}

// Backwards compatibility alias
export { ClosingCTA as CTASection };
