"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="py-24 sm:py-36 px-4 bg-transparent text-center">
      <div className="max-w-[800px] mx-auto space-y-6">
        
        <div className="eyebrow-tag mx-auto">
          <span>Get Started</span>
        </div>

        <h2 className="heading-hero text-[#FBF8EE]">
          Your revenue leak has a fix. <span className="block text-[#A7C4A0]">Let&apos;s seal it.</span>
        </h2>

        <p className="text-lead max-w-xl mx-auto text-[#A3B0A4]">
          Book a free 30-minute discovery call. We will analyze your customer intake flow and deliver a custom automation roadmap.
        </p>

        <div className="pt-4 flex items-center justify-center gap-4">
          <Link
            href="/contact#audit"
            className="btn-primary text-sm px-8 py-3 font-semibold"
          >
            Book Free Audit
          </Link>
        </div>

        <div className="pt-4 text-xs text-[#A3B0A4] flex items-center justify-center gap-6">
          <span>Zero Model Retraining</span>
          <span>•</span>
          <span>No Long-Term Lock-in</span>
          <span>•</span>
          <span>2-Week Turnkey Deploy</span>
        </div>

      </div>
    </section>
  );
}

export { ClosingCTA as CTASection };
