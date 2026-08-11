"use client";

import React from "react";
import { ShieldCheck, TrendingUp, Clock, CheckCircle2, Award } from "lucide-react";

export function SocialProofSection() {
  const caseStudies = [
    {
      client: "Specialist Eye & Ophthalmology Surgery Clinic",
      industry: "Healthcare",
      before: "Staff missed 40+ patient inquiry calls during peak surgical hours every week.",
      after: "Deployed 24/7 AI WhatsApp & Phone Triage. 100% of patient calls answered in <15s.",
      result: "+48% increase in scheduled consultations and 35 hrs/wk saved for clinic staff.",
      stat: "+48%",
      label: "Consultation Increase"
    },
    {
      client: "Commercial Litigation & Property Law Firm",
      industry: "Legal Services",
      before: "Attorneys wasted 50+ hours a month answering non-qualified lead inquiries.",
      after: "Integrated AI Qualification Intake. Automatically pre-screens claim magnitude and jurisdiction.",
      result: "60% boost in high-ticket partner retainer conversions with zero intake overhead.",
      stat: "60%",
      label: "Retainer Conversion"
    },
    {
      client: "Luxury Real Estate & Villa Group",
      industry: "Real Estate",
      before: "Weekend buyer tour requests sat unanswered until Monday morning.",
      after: "24/7 AI Property Agent verifies buyer pre-approval and books property tours immediately.",
      result: "3x faster tour scheduling velocity and 0 missed weekend buyers.",
      stat: "3x",
      label: "Tour Velocity"
    }
  ];

  return (
    <section className="py-24 px-4 relative bg-[#11130F] border-t border-[#22251E]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161914] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Award className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>MEASURED BUSINESS RESULTS</span>
          </div>
          <h2 className="heading-section text-[#F5F5F0]">
            Real Business Impact <span className="text-[#DFFF00]">In Action</span>
          </h2>
          <p className="text-lead text-[#969A8C]">
            See how modern clinics, law firms, and enterprise businesses eliminate response friction and drive measurable growth.
          </p>
        </div>

        {/* Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((cs, idx) => (
            <div key={idx} className="b2b-card bg-[#161914] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold text-[#DFFF00] bg-[#DFFF00]/10 border border-[#DFFF00]/30 px-3 py-1 rounded-full uppercase">
                    {cs.industry}
                  </span>
                  <span className="text-2xl font-bold font-mono text-[#DFFF00]">{cs.stat}</span>
                </div>
                <h3 className="text-base font-bold text-[#F5F5F0] leading-snug">{cs.client}</h3>
              </div>

              {/* Before vs After Summary */}
              <div className="space-y-3 pt-3 border-t border-[#22251E] text-xs">
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-[#969A8C]">
                  <span className="text-red-400 font-bold block text-[10px] uppercase font-mono mb-0.5">BEFORE:</span>
                  {cs.before}
                </div>
                <div className="p-3 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#F5F5F0]">
                  <span className="text-[#DFFF00] font-bold block text-[10px] uppercase font-mono mb-0.5">WITH ZENVIX AI:</span>
                  {cs.after}
                </div>
              </div>

              {/* Measured Impact */}
              <div className="flex items-center gap-2 text-xs font-semibold text-[#DFFF00]">
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0" />
                <span>{cs.result}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
