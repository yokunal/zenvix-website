"use client";

import React from "react";
import Link from "next/link";
import { 
  PhoneCall, 
  MessageSquare, 
  Target, 
  Database, 
  ChevronRight 
} from "lucide-react";

export function SolutionsSection() {
  const modules = [
    {
      title: "Voice AI Receptionist",
      badge: "< 280ms Latency",
      desc: "Answers inbound phone calls with natural human voice. Pre-screens patients or clients, answers pricing questions, and books directly into your calendar.",
      icon: PhoneCall,
      href: "/contact?solution=Voice+AI#audit",
    },
    {
      title: "WhatsApp Intake Desk",
      badge: "Meta Cloud API",
      desc: "24/7 automated messaging on your verified business phone number. Engages leads in seconds, shares brochures, and confirms appointments.",
      icon: MessageSquare,
      href: "/contact?solution=WhatsApp+Booking#audit",
    },
    {
      title: "Lead Pre-Screening",
      badge: "Intent Scoring",
      desc: "Pre-qualifies claim values, budgets, and urgency so your senior team only spends time on ready-to-retain clients.",
      icon: Target,
      href: "/contact?solution=Lead+Pre-Screening#audit",
    },
    {
      title: "Zero-Data-Entry CRM Sync",
      badge: "Bidirectional",
      desc: "Syncs leads, call summaries, and appointments into Salesforce, HubSpot, and Zoho automatically with zero human effort.",
      icon: Database,
      href: "/contact?solution=CRM+Sync#audit",
    },
  ];

  return (
    <section id="solutions" className="py-24 sm:py-32 px-4 bg-transparent border-y border-white/[0.08] scroll-mt-16">
      <div className="max-w-[1024px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Modular Systems</span>
          </div>
          <h2 className="heading-section text-[#FAF7F2]">
            Engineered for <span className="text-[#A89F91]">every touchpoint.</span>
          </h2>
          <p className="text-lead text-[#A89F91]">
            Deploy an individual system or connect them into a comprehensive autonomous intake pipeline.
          </p>
        </div>

        {/* 2x2 Apple Museum Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div key={idx} className="apple-card p-8 sm:p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#E5C590]/15 flex items-center justify-center text-[#E5C590]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-[#E5C590] bg-[#E5C590]/10 px-2.5 py-1 rounded-full">
                      {mod.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-[#FAF7F2]">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-[#A89F91] leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <Link href={mod.href} className="apple-link text-sm">
                    <span>Request system scope</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export { SolutionsSection as BentoSolutions };
