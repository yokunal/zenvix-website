"use client";

import React from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClosingCTA } from "@/components/ClosingCTA";
import { TrustStrip } from "@/components/TrustStrip";
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Server, 
  Zap, 
  Target, 
  Phone, 
  Mail, 
  ArrowRight
} from "lucide-react";

export default function AboutPage() {
  const specs = [
    { 
      title: "Zero Model Retraining & Isolation", 
      desc: "Your proprietary business telemetry and customer conversations are strictly isolated. We enforce zero data retention agreements with foundational LLM providers.",
      icon: Cpu
    },
    { 
      title: "Sub-15s Response Execution", 
      desc: "High-performance edge routing ensures instant 24/7 engagement across WhatsApp, web, and voice with zero human wait time or queue delay.",
      icon: Server
    },
    { 
      title: "Privacy-First Data Architecture", 
      desc: "Engineered with end-to-end encryption, strict role-based permissions, and isolated tenant storage for professional operations.",
      icon: ShieldCheck
    },
    { 
      title: "Deterministic CRM & Calendar Sync", 
      desc: "Every qualified conversation logs structured payloads directly into Salesforce, HubSpot, or internal databases with automated retry queues.",
      icon: Database
    },
  ];

  const pillars = [
    {
      title: "Zero Fluff, 100% Deterministic",
      desc: "We don't build generic chatbots that hallucinate. We build tightly constrained, deterministic agentic systems with strict guardrails and measurable business outcomes.",
      icon: Target,
    },
    {
      title: "Speed to Lead is Everything",
      desc: "Research shows leads responded to within 5 minutes are 21x more likely to enter the sales cycle. We reduce your response time to under 15 seconds around the clock.",
      icon: Zap,
    },
    {
      title: "Enterprise Security by Default",
      desc: "Bank-grade 256-bit encryption in transit and at rest, role-based access control, and complete data sovereignty.",
      icon: ShieldCheck,
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F2F2F5] pt-32 sm:pt-36">
      <Nav />

      {/* Header Section */}
      <section className="px-4 py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
            <span>ABOUT ZENVIX</span>
          </div>

          <h1 className="heading-section text-[#F2F2F5]">
            Engineering Practical Automation for <span className="text-[#C6FF3D]">High-Stakes Businesses</span>
          </h1>

          <p className="text-lead text-[#8E8AA0] max-w-2xl mx-auto">
            We build packaged intake solutions that eliminate response delays, pre-screen high-value clients, and book confirmed revenue on autopilot.
          </p>
        </div>
      </section>

      {/* Founding Story & Mission */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-[#12121A] p-8 sm:p-12 rounded-2xl border border-white/[0.08] shadow-2xl space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono text-[#8E8AA0] uppercase tracking-wider font-bold">
                OUR STORY & MISSION
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F2F5] leading-tight">
                Built to solve the #1 reason businesses lose revenue: Response Delay.
              </h2>
              <p className="text-xs sm:text-sm text-[#8E8AA0] leading-relaxed">
                Across healthcare, real estate, legal, and professional services, companies invest heavily into marketing and traffic—only to lose up to 60% of potential high-intent clients because staff are occupied, out of office, or unable to triage after hours.
              </p>
              <p className="text-xs sm:text-sm text-[#8E8AA0] leading-relaxed">
                Zenvix was founded with a single engineering goal: <span className="font-semibold text-[#F2F2F5]">automate the entire customer intake lifecycle</span>—from instant sub-15s response across WhatsApp, phone, and web, to intelligent pre-screening and automated calendar booking directly into your CRM.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono text-[#8E8AA0] uppercase tracking-wider font-bold">
                OUR CORE PHILOSOPHY
              </span>

              <div className="space-y-3.5">
                {pillars.map((pil, idx) => {
                  const Icon = pil.icon;
                  return (
                    <div key={idx} className="p-4 rounded-xl bg-[#161622] border border-white/[0.06] space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-xs text-[#F2F2F5]">
                        <Icon className="w-4 h-4 text-[#C6FF3D] shrink-0" />
                        <span>{pil.title}</span>
                      </div>
                      <p className="text-xs text-[#8E8AA0] leading-relaxed pl-6">
                        {pil.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Founder & Direct Leadership Contact Strip */}
          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C6FF3D] text-[#0A0A0F] flex items-center justify-center font-extrabold text-lg shrink-0">
                ZX
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#F2F2F5]">Zenvix Solutions Desk</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E8AA0] mt-0.5 font-mono">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#C6FF3D]" />
                    <a href="tel:8509352128" className="hover:text-[#F2F2F5]">8509352128</a>
                    <span>/</span>
                    <a href="tel:8906467958" className="hover:text-[#F2F2F5]">8906467958</a>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-[#C6FF3D]" />
                    <a href="mailto:zenvixautomation@gmail.com" className="hover:text-[#F2F2F5]">zenvixautomation@gmail.com</a>
                  </span>
                </div>
              </div>
            </div>

            <Link
              href="/contact#audit"
              className="btn-primary text-xs !py-3 !px-5 font-bold whitespace-nowrap shrink-0"
            >
              <span>Book a Free Audit</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0A0A0F]" />
            </Link>
          </div>

        </div>
      </section>

      {/* Technical Infrastructure & Reliability Specs */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono text-[#8E8AA0] uppercase font-bold">SYSTEM ARCHITECTURE</span>
            <h2 className="text-2xl font-bold text-[#F2F2F5]">Bank-Grade Security & Deterministic Execution</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specs.map((spec, i) => {
              const Icon = spec.icon;
              return (
                <div key={i} className="bg-[#12121A] p-6 sm:p-7 rounded-2xl border border-white/[0.08] space-y-3 shadow-md hover:border-[#C6FF3D]/30 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#181824] border border-white/[0.08] text-[#C6FF3D]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#F2F2F5]">{spec.title}</h3>
                  </div>
                  <p className="text-xs text-[#8E8AA0] leading-relaxed pl-12">{spec.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TrustStrip />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
