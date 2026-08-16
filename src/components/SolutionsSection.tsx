"use client";

import React from "react";
import Link from "next/link";
import { 
  PhoneCall, 
  MessageSquare, 
  Target, 
  ArrowRight, 
  CheckCircle2
} from "lucide-react";

export function SolutionsSection() {
  const solutions = [
    {
      id: "phone-answering-triage",
      title: "24/7 Phone Answering & Triage",
      description: "Every call answered instantly, qualified, and routed — day or night.",
      icon: PhoneCall,
      features: [
        "AI voice agent, always on",
        "Smart call routing & triage",
        "Instant call summaries to your team",
      ],
      tag: "VOICE AGENT",
    },
    {
      id: "whatsapp-booking-inbox",
      title: "WhatsApp Booking & Sales Inbox",
      description: "Leads message you on WhatsApp and get booked automatically, no back-and-forth.",
      icon: MessageSquare,
      features: [
        "Automated booking flow",
        "Sales inbox with lead context",
        "Human handoff when needed",
      ],
      tag: "MESSAGING INBOX",
    },
    {
      id: "lead-prescreening",
      title: "Automated Lead Pre-Screening",
      description: "Every inbound lead gets qualified before it reaches your team's calendar.",
      icon: Target,
      features: [
        "Custom qualification criteria",
        "Auto-scored & tagged leads",
        "Direct CRM sync",
      ],
      tag: "QUALIFICATION",
    },
  ];

  return (
    <section id="solutions" className="py-24 sm:py-32 px-4 bg-[#0D0D14] border-y border-white/[0.08] scroll-mt-20">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
            <span>TESTED SOLUTIONS</span>
          </div>
          <h2 className="heading-section text-[#F2F2F5]">
            Packaged Solutions for <span className="text-[#C6FF3D]">Common Business Problems.</span>
          </h2>
          <p className="text-lead text-[#8E8AA0]">
            Battle-tested automation modules deployed directly into your operations with zero operational downtime.
          </p>
        </div>

        {/* 3 Solutions Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.id}
                className="bg-[#12121A] border border-white/[0.08] hover:border-[#C6FF3D]/40 rounded-2xl p-7 flex flex-col justify-between h-full space-y-6 transition-all duration-300 group hover:bg-[#161622] hover:shadow-xl hover:shadow-[#C6FF3D]/5"
              >
                <div className="space-y-5">
                  
                  {/* Top Bar: Icon + Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#181824] border border-white/[0.08] flex items-center justify-center text-[#C6FF3D] group-hover:bg-[#C6FF3D] group-hover:text-[#0A0A0F] group-hover:border-[#C6FF3D] transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#8E8AA0] tracking-wider uppercase px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.06]">
                      {sol.tag}
                    </span>
                  </div>

                  {/* Title & 1-Sentence Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-[#F2F2F5] tracking-tight group-hover:text-white transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8E8AA0] leading-relaxed">
                      {sol.description}
                    </p>
                  </div>

                  {/* Feature Bullets */}
                  <div className="space-y-2.5 pt-2 border-t border-white/[0.06]">
                    {sol.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#F2F2F5]/90 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#C6FF3D] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Learn More Link */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <Link
                    href={`/contact?solution=${encodeURIComponent(sol.title)}#audit`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#C6FF3D] hover:text-[#D4FF4F] transition-colors group/link"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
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

// Backwards compatibility alias
export { SolutionsSection as BentoSolutions };
