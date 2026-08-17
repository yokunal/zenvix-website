"use client";

import React from "react";
import Link from "next/link";
import { 
  Building2, 
  Stethoscope, 
  Scale, 
  Check 
} from "lucide-react";

export function SocialProofSection() {
  const steps = [
    { num: "01", name: "Inbound Intake", desc: "Voice AI, WhatsApp & Web 24/7", benefit: "Zero dropped calls" },
    { num: "02", name: "Instant Reply", desc: "Sub-15s AI reply engages the prospect", benefit: "Fastest response" },
    { num: "03", name: "Pre-Screening", desc: "Multi-variable qualification filters intent", benefit: "Zero non-qualified calls" },
    { num: "04", name: "Auto Booking", desc: "Direct calendar slot lock", benefit: "Instant confirmation" },
    { num: "05", name: "Revenue Won", desc: "Bidirectional CRM sync & reminders", benefit: "Compounding ROI" },
  ];

  const caseStudies = [
    {
      title: "Specialist Eye Surgery Clinic",
      category: "Healthcare",
      metric: "+48%",
      metricLabel: "Consultation Bookings",
      desc: "Recovered dozens of surgical consultations every month that previously went to voicemail during peak clinic hours.",
      icon: Stethoscope,
    },
    {
      title: "Commercial Litigation Law Firm",
      category: "Legal Practice",
      metric: "60%",
      metricLabel: "Time Saved for Senior Partners",
      desc: "Pre-qualification engine scores claim size and urgency before locking attorney calendars.",
      icon: Scale,
    },
    {
      title: "Luxury Real Estate & Villa Advisory",
      category: "Real Estate",
      metric: "3x",
      metricLabel: "Faster Tour Booking Velocity",
      desc: "Engages high-net-worth buyers within seconds on WhatsApp, delivering brochures and booking tours.",
      icon: Building2,
    },
  ];

  return (
    <section className="py-24 sm:py-32 px-4 bg-transparent border-y border-white/[0.08]">
      <div className="max-w-[1024px] mx-auto space-y-20">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Measured Impact</span>
          </div>
          <h2 className="heading-section text-[#FAF7F2]">
            What happens when inbound <span className="text-[#A89F91]">never sleeps.</span>
          </h2>
          <p className="text-lead text-[#A89F91]">
            Eliminating response latency and automating qualification creates immediate, measurable compounding growth.
          </p>
        </div>

        {/* 5-Step Pipeline Grid */}
        <div className="apple-card p-6 sm:p-8 space-y-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#A89F91]">
            Autonomous Revenue Pipeline
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {steps.map((st, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#1C1916] border border-white/[0.04] space-y-1.5">
                <div className="text-xs font-mono font-bold text-[#E5C590]">{st.num}</div>
                <div className="text-sm font-semibold text-[#FAF7F2]">{st.name}</div>
                <div className="text-xs text-[#A89F91]">{st.desc}</div>
                <div className="pt-2 text-[11px] text-[#E5C590] font-medium flex items-center gap-1">
                  <Check className="w-3 h-3 text-[#E5C590]" />
                  <span>{st.benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Case Study Museum Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((cs, idx) => {
            const Icon = cs.icon;
            return (
              <div key={idx} className="apple-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-full bg-[#E5C590]/15 flex items-center justify-center text-[#E5C590]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] text-[#A89F91] uppercase tracking-wider font-medium">
                      {cs.category}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-[#FAF7F2]">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-[#A89F91] leading-relaxed">
                      {cs.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06]">
                  <div className="text-3xl font-semibold text-[#FAF7F2] tracking-tight">
                    {cs.metric}
                  </div>
                  <div className="text-xs text-[#A89F91]">
                    {cs.metricLabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export { SocialProofSection as ProofSection };
