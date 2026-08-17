"use client";

import React from "react";
import Link from "next/link";
import { 
  Building2, 
  Stethoscope, 
  Scale, 
  Briefcase, 
  ShoppingBag, 
  Cpu,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2
} from "lucide-react";

export function Hero() {
  const systemsBuiltFor = [
    { name: "Healthcare & Clinics", icon: Stethoscope },
    { name: "Commercial & Real Estate", icon: Building2 },
    { name: "Litigation & Law Firms", icon: Scale },
    { name: "Coaches & Consultants", icon: Briefcase },
    { name: "D2C & Retail Brands", icon: ShoppingBag },
    { name: "B2B SaaS & Tech", icon: Cpu },
  ];

  return (
    <section className="relative min-h-[85vh] pt-36 sm:pt-44 pb-20 px-4 flex flex-col justify-center bg-transparent overflow-hidden">
      
      <div className="max-w-[1024px] mx-auto w-full flex flex-col items-center text-center relative z-10 space-y-10">
        
        {/* Apple Keynote Eyebrow in Cream & Olive */}
        <div className="eyebrow-tag">
          <span>Autonomous Intake Architecture</span>
        </div>

        {/* Apple Pro Display Headline */}
        <div className="space-y-5 max-w-4xl">
          <h1 className="heading-hero text-[#FBF8EE]">
            Your business is leaking revenue.{" "}
            <span className="block text-[#A7C4A0]">
              We seal it.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lead max-w-2xl mx-auto text-[#A3B0A4]">
            Autonomous AI voice agents, WhatsApp intake pipelines, and custom web solutions — engineered around your outcomes.
          </p>
        </div>

        {/* Apple Primary CTA in Cream */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/contact#audit"
            className="btn-primary font-semibold text-base px-8 py-3.5 shadow-[0_4px_25px_rgba(251,248,238,0.25)] flex items-center gap-2"
          >
            <span>Book Free Solution Audit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Core System Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl pt-6">
          <div className="p-4 rounded-2xl bg-[#111B15]/80 border border-white/[0.06] flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#84A98C]/15 flex items-center justify-center text-[#A7C4A0] shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#FBF8EE]">&lt; 300ms Voice AI</div>
              <div className="text-[11px] text-[#A3B0A4]">Zero dropped patient or client calls</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111B15]/80 border border-white/[0.06] flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#84A98C]/15 flex items-center justify-center text-[#A7C4A0] shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#FBF8EE]">Sub-15s WhatsApp API</div>
              <div className="text-[11px] text-[#A3B0A4]">Instant 24/7 calendar qualification</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#111B15]/80 border border-white/[0.06] flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#84A98C]/15 flex items-center justify-center text-[#A7C4A0] shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#FBF8EE]">Zero Model Retraining</div>
              <div className="text-[11px] text-[#A3B0A4]">Private enclaves & 2-week turnkey</div>
            </div>
          </div>
        </div>

        {/* Minimalist Industry Badges */}
        <div className="pt-8 w-full">
          <div className="text-xs text-[#A3B0A4] mb-4">
            Engineered for high-stakes business operations
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {systemsBuiltFor.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111B15] border border-white/[0.06] text-xs text-[#A3B0A4] hover:text-[#FBF8EE] hover:border-[#84A98C]/30 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#A7C4A0]" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
