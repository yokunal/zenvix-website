"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-4 relative bg-[#090A08] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[320px] bg-[#DFFF00]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="b2b-card bg-[#11130F] p-8 sm:p-14 text-center space-y-7 border-[#22251E]">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161914] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>START YOUR BUSINESS AUTOMATION JOURNEY</span>
          </div>

          <h2 className="heading-section text-[#F5F5F0] max-w-3xl mx-auto">
            Turn Your Manual Work Into{" "}
            <span className="text-[#DFFF00] block mt-1.5">Automated Workflows.</span>
          </h2>

          <p className="text-lead text-[#969A8C] max-w-2xl mx-auto">
            Tell us what is slowing your team down. We'll identify the repetitive processes that AI can automate to save hours and recover lost business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              href="/contact"
              className="btn-primary text-sm py-4 px-8"
            >
              <span>Book a Free Automation Audit</span>
              <ArrowRight className="w-4 h-4 text-[#090A08]" />
            </Link>

            <Link
              href="/demo"
              className="btn-secondary text-sm py-4 px-8"
            >
              <span>See How It Works</span>
            </Link>
          </div>

          <div className="pt-5 flex flex-wrap items-center justify-center gap-6 text-xs text-[#969A8C] font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#DFFF00]" /> HIPAA & SOC 2 Ready
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#DFFF00]" /> Sub-15s Response Speed
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFFF00]" /> 100% Turnkey Setup
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
