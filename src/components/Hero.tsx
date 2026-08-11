"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Play, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { HeroVisualizer } from "./HeroVisualizer";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] pt-36 pb-20 px-4 overflow-hidden flex flex-col justify-center bg-[#090A08]">
      {/* Subtle Background Lighting Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#DFFF00]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column - Business Value Messaging */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-7 text-left">
          
          {/* Business Positioning Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#11130F] border border-[#22251E] text-[#DFFF00] text-xs font-mono font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>INTELLIGENT BUSINESS AUTOMATION</span>
          </div>

          {/* Business Headline */}
          <h1 className="heading-hero text-[#F5F5F0]">
            AI Automation That Works{" "}
            <span className="text-[#DFFF00] block mt-1.5">While Your Team Sleeps.</span>
          </h1>

          {/* Plain Business English Copy */}
          <p className="text-lead max-w-xl">
            We automate repetitive business operations—customer support, lead follow-up, WhatsApp inquiries, appointment bookings, phone calls, and internal CRM sync—so your team can focus on growth.
          </p>

          {/* Clear Call-To-Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact"
              className="btn-primary text-sm py-4 px-7"
            >
              <span>Book a Free Automation Audit</span>
              <ArrowRight className="w-4 h-4 text-[#090A08]" />
            </Link>

            <Link
              href="/demo"
              className="btn-secondary text-sm py-4 px-7"
            >
              <Play className="w-4 h-4 text-[#DFFF00] fill-[#DFFF00]" />
              <span>See How It Works</span>
            </Link>
          </div>

          {/* High Trust Value Proof Points */}
          <div className="pt-6 border-t border-[#22251E] w-full grid grid-cols-3 gap-4 text-left">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-[#F5F5F0] font-mono">
                Sub-15<span className="text-[#DFFF00]">s</span>
              </div>
              <div className="text-[11px] text-[#969A8C] font-mono mt-0.5">
                Inquiry Response
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-[#F5F5F0] font-mono">
                35+<span className="text-[#DFFF00]">hrs</span>
              </div>
              <div className="text-[11px] text-[#969A8C] font-mono mt-0.5">
                Saved / Staff / Month
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-[#F5F5F0] font-mono">
                0<span className="text-[#DFFF00]"> No-Shows</span>
              </div>
              <div className="text-[11px] text-[#969A8C] font-mono mt-0.5">
                Smart Calendar Sync
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Visual Proof Demonstration */}
        <div className="lg:col-span-6">
          <HeroVisualizer />
        </div>

      </div>
    </section>
  );
}
