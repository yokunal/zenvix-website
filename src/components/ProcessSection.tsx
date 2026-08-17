"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall, FileText, Cpu, Rocket, ChevronRight } from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Discovery & Intake Audit",
      desc: "30-minute call to map where inquiries and revenue are leaking.",
      icon: PhoneCall,
    },
    {
      num: "02",
      title: "Fixed Scope & Deliverables",
      desc: "You receive guaranteed milestone deliverables and clear pricing in writing.",
      icon: FileText,
    },
    {
      num: "03",
      title: "Custom Build & Testing",
      desc: "We engineer the knowledge base, telephony routing, and CRM webhooks.",
      icon: Cpu,
    },
    {
      num: "04",
      title: "Turnkey Go-Live",
      desc: "Full system deploys live in 2 weeks with continuous post-launch prompt tuning.",
      icon: Rocket,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-4 relative bg-transparent scroll-mt-16">
      <div className="max-w-[1024px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Our Process</span>
          </div>
          <h2 className="heading-section text-[#F5F5F7]">
            From first call to live system. <span className="text-[#86868B]">In 2 weeks.</span>
          </h2>
          <p className="text-lead text-[#86868B]">
            Fixed scope. Fixed pricing. Turnkey implementation with zero technical burden on your team.
          </p>
        </div>

        {/* 4-Step Museum Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="apple-card p-6 sm:p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-semibold text-[#86868B]">
                      {step.num}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#F5F5F7]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-[#F5F5F7]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#86868B] leading-relaxed">
                      {step.desc}
                    </p>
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
