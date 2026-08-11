"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { TrustSection } from "@/components/TrustSection";
import { ShieldCheck, Cpu, Database, Server } from "lucide-react";

export default function AboutPage() {
  const specs = [
    { 
      title: "Zero Model Retraining & Isolation", 
      desc: "Your proprietary business telemetry is strictly isolated. We enforce zero data retention agreements with LLM model providers.",
      icon: Cpu
    },
    { 
      title: "Sub-300ms Deterministic Execution", 
      desc: "High-performance edge routing ensures real-time conversational responses with zero awkward gaps or latencies.",
      icon: Server
    },
    { 
      title: "HIPAA & SOC 2 Type II Compliance", 
      desc: "Architected for high-compliance healthcare EMRs, financial services, and legal enterprise security protocols.",
      icon: ShieldCheck
    },
    { 
      title: "99.99% Guaranteed SLA Uptime", 
      desc: "Redundant multi-region failover cluster architecture across AWS and GCP infrastructure with real-time health checks.",
      icon: Database
    },
  ];

  return (
    <main className="min-h-screen bg-[#080808] text-white pt-36">
      <Navbar />

      <section className="px-4 py-20 relative bg-[#080808]">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono text-[#DFFF00] font-bold uppercase tracking-widest bg-[#DFFF00]/10 px-3.5 py-1.5 rounded-full border border-[#DFFF00]/30">
              ENTERPRISE SECURITY & INFRASTRUCTURE
            </span>
            <h1 className="heading-section text-white">
              Architected for High-Stakes <span className="text-[#DFFF00]">Reliability</span>
            </h1>
            <p className="text-lead text-[#A3A3A0]">
              Discover how ZENVIX AI handles millions of automated conversation events daily with bank-grade encryption and deterministic workflow execution.
            </p>
          </div>

          {/* Infrastructure Specs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specs.map((spec, i) => {
              const Icon = spec.icon;
              return (
                <div key={i} className="enterprise-card bg-[#111111] p-6 border-[#2A2A28] space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{spec.title}</h3>
                  </div>
                  <p className="text-xs text-[#A3A3A0] leading-relaxed pl-12">{spec.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <TrustSection />
      <CTASection />
      <Footer />
    </main>
  );
}
