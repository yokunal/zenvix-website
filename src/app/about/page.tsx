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
  Target, 
  Phone, 
  Mail, 
  ArrowUpRight,
  TrendingUp,
  Clock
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
      desc: "Engineered with 256-bit AES encryption, strict role-based permissions, and isolated tenant storage for professional operations.",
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
      title: "Business First, Tech Second",
      desc: "We don't build technology for the sake of novelty. If an automation won't save you hours or make you money, we will not recommend it.",
      icon: Target,
    },
    {
      title: "Clear, Measurable ROI",
      desc: "Every system we deploy is measured by the hours it recovers for your team and the attributed revenue it captures from lost leads.",
      icon: TrendingUp,
    },
    {
      title: "Rapid Turnkey Deployment",
      desc: "We don't drag out projects for months. We identify your highest-leaking operational bottleneck and launch the solution in 7 to 14 days.",
      icon: Clock,
    },
    {
      title: "Zero Technical Headaches",
      desc: "You run your business. We engineer, integrate, and maintain the infrastructure. You get a working autonomous system, not another tool to manage.",
      icon: ShieldCheck,
    },
  ];

  return (
    <main className="min-h-screen bg-transparent text-[#F8FAFC] pt-32 sm:pt-40 selection:bg-[#00F0FF] selection:text-[#06080F]">
      <Nav />

      {/* Header Section */}
      <section className="px-4 py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
            <span>ABOUT ZENVIX</span>
          </div>

          <h1 className="heading-section text-[#F8FAFC]">
            Engineering Practical Automation for <span className="gradient-text-cyan">High-Stakes Businesses</span>
          </h1>

          <p className="text-lead text-[#94A3B8] max-w-2xl mx-auto">
            Your business is leaking revenue from missed inquiries and manual friction. We seal it with autonomous voice agents and web systems engineered around outcomes.
          </p>
        </div>
      </section>

      {/* Founding Story & Mission with Double-Bezel */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="double-bezel shadow-2xl">
          <div className="double-bezel-inner p-8 sm:p-12 space-y-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-wider font-bold">
                  OUR MISSION & PHILOSOPHY
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] leading-tight">
                  Built to eliminate revenue leaks across your entire customer intake pipeline.
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  Across healthcare clinics, law firms, real estate agencies, and high-ticket service companies, organizations invest heavily into advertising and marketing—only to drop valuable deals because staff are busy in surgery, on court calls, or out of office after hours.
                </p>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  Zenvix engineers <span className="font-bold text-[#F8FAFC]">systems that outperform</span>: sub-15s response across Voice AI and WhatsApp, intelligent pre-qualification, and direct calendar locking synced with your CRM.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-wider font-bold">
                  WHY WORK WITH US
                </span>

                <div className="space-y-3.5">
                  {pillars.map((pil, idx) => {
                    const Icon = pil.icon;
                    return (
                      <div key={idx} className="p-4 rounded-xl bg-[#090C16] border border-white/[0.06] space-y-1.5 shadow-inner">
                        <div className="flex items-center gap-2.5 font-bold text-xs text-[#F8FAFC]">
                          <div className="p-1 rounded-lg bg-[#161D31] text-[#00F0FF] border border-white/[0.08]">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span>{pil.title}</span>
                        </div>
                        <p className="text-xs text-[#94A3B8] leading-relaxed pl-7">
                          {pil.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Direct Leadership Contact Strip */}
            <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00F0FF] to-[#38BDF8] text-[#06080F] flex items-center justify-center font-extrabold text-lg shrink-0 shadow-md">
                  ZX
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#F8FAFC]">Zenvix Solutions Desk</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#94A3B8] mt-0.5 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-[#00F0FF]" />
                      <a href="tel:8509352128" className="hover:text-[#F8FAFC]">8509352128</a>
                      <span>/</span>
                      <a href="tel:8906467958" className="hover:text-[#F8FAFC]">8906467958</a>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-[#00F0FF]" />
                      <a href="mailto:zenvixautomation@gmail.com" className="hover:text-[#F8FAFC]">zenvixautomation@gmail.com</a>
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/contact#audit"
                className="btn-primary text-xs !py-3 !px-5 font-bold whitespace-nowrap shrink-0 group"
              >
                <span>Book Free Audit</span>
                <div className="w-5 h-5 rounded-full bg-[#06080F]/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                  <ArrowUpRight className="w-3 h-3 text-[#06080F]" />
                </div>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Technical Infrastructure & Reliability Specs */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono text-[#00F0FF] uppercase font-bold">SYSTEM ARCHITECTURE</span>
            <h2 className="text-2xl font-bold text-[#F8FAFC]">Enterprise-Grade Security & Deterministic Execution</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specs.map((spec, i) => {
              const Icon = spec.icon;
              return (
                <div key={i} className="double-bezel">
                  <div className="double-bezel-inner p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-[#161D31] border border-white/[0.08] text-[#00F0FF]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#F8FAFC]">{spec.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed pl-12">{spec.desc}</p>
                  </div>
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
