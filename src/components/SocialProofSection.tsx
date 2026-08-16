"use client";

import React from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  Award, 
  Clock, 
  Calendar, 
  DollarSign, 
  MessageSquare, 
  Bot,
  ArrowRight,
  TrendingUp
} from "lucide-react";

export function SocialProofSection() {
  // 5-Stage Automated Revenue Pipeline
  const funnelSteps = [
    {
      num: "01",
      title: "More Enquiries",
      desc: "Captured across Voice, WhatsApp, Web & SMS 24/7",
      icon: MessageSquare,
    },
    {
      num: "02",
      title: "Faster Response",
      desc: "Sub-15s AI reply stops buyer drop-off",
      icon: Clock,
    },
    {
      num: "03",
      title: "Pre-Qualified Leads",
      desc: "Automated scoring filters high-intent buyers",
      icon: Bot,
    },
    {
      num: "04",
      title: "More Bookings",
      desc: "Direct calendar lock with zero human delay",
      icon: Calendar,
    },
    {
      num: "05",
      title: "Maximized Revenue",
      desc: "Zero dropped opportunities, zero new headcount",
      icon: DollarSign,
    },
  ];

  // 3 Verified Business Case Studies
  const caseStudies = [
    {
      client: "Specialist Eye & Ophthalmology Surgery Clinic",
      industry: "Healthcare",
      before: "Staff missed 40+ patient inquiry calls during peak surgical hours every week.",
      after: "Deployed 24/7 AI Voice & WhatsApp Triage. 100% of patient calls answered in <15s.",
      result: "+48% increase in scheduled consultations and 35 hrs/wk saved for clinic staff.",
      stat: "+48%",
      label: "Consultation Growth",
      quote: "We recovered thousands in consultation bookings that used to go straight to voicemail.",
    },
    {
      client: "Commercial Litigation & Property Law Firm",
      industry: "Legal Services",
      before: "Attorneys wasted 50+ hours a month answering non-qualified lead inquiries.",
      after: "Integrated AI Qualification Intake. Pre-screens claim value and jurisdiction instantly.",
      result: "60% boost in high-ticket partner retainer conversions with zero intake overhead.",
      stat: "+60%",
      label: "Retainer Conversion",
      quote: "Our partners only talk to qualified, ready-to-retain clients now.",
    },
    {
      client: "Luxury Real Estate & Villa Advisory",
      industry: "Real Estate",
      before: "Weekend buyer tour requests sat unanswered until Monday morning.",
      after: "24/7 AI Property Agent verifies buyer pre-approval and books tours immediately.",
      result: "3x faster tour scheduling velocity and 0 missed weekend buyers.",
      stat: "3x",
      label: "Tour Velocity",
      quote: "Weekend leads are converted into booked walkthroughs within 2 minutes.",
    },
  ];

  // Clean Funnel Comparison Metrics
  const comparisons = [
    { metric: "Inquiry Response Time", manual: "2 to 4 Hours", automated: "<15 Seconds", improvement: "99% Faster" },
    { metric: "After-Hours Lead Capture", manual: "0% (Voicemail / Closed)", automated: "100% 24/7/365", improvement: "Full Coverage" },
    { metric: "Consultation Booking Rate", manual: "28% of Inquiries", automated: "68% of Inquiries", improvement: "+40% Boost" },
    { metric: "Staff Time on Intake / Chasing", manual: "15+ hrs/week", automated: "<1 hr/week", improvement: "94% Saved" },
  ];

  return (
    <section className="py-24 sm:py-32 px-4 relative bg-[#0D0D14] border-y border-white/[0.08]">
      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-20">
        
        {/* Section Header (Clear Visual Hierarchy & Contrast) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag">
            <Award className="w-3.5 h-3.5 text-[#C6FF3D]" />
            <span>MEASURED REVENUE IMPACT</span>
          </div>
          <h2 className="heading-section text-[#F2F2F5]">
            Real Business Impact — <span className="text-[#C6FF3D]">Proven In Production.</span>
          </h2>
          <p className="text-lead text-[#8E8AA0]">
            See how eliminating response lag and automating lead qualification delivers immediate, measurable bottom-line growth.
          </p>
        </div>

        {/* 5-STAGE REVENUE FUNNEL VISUAL PIPELINE */}
        <div className="space-y-4">
          <div className="text-center">
            <span className="text-[11px] font-mono text-[#8E8AA0] uppercase tracking-wider font-semibold">
              THE 5-STEP AUTONOMOUS REVENUE PIPELINE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
            {funnelSteps.map((step, idx) => {
              const Icon = step.icon;
              const isLast = idx === 4;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                    isLast
                      ? "bg-[#181824] border-[#C6FF3D] shadow-lg shadow-[#C6FF3D]/10"
                      : "bg-[#12121A] border-white/[0.08] hover:border-white/[0.18]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${
                      isLast ? "bg-[#C6FF3D] text-[#0A0A0F]" : "bg-[#181824] text-[#C6FF3D]"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-mono font-bold ${
                      isLast ? "text-[#C6FF3D]" : "text-[#625E75]"
                    }`}>
                      {step.num}
                    </span>
                  </div>

                  <div>
                    <h3 className={`text-xs font-bold ${isLast ? "text-white" : "text-[#F2F2F5]"}`}>
                      {step.title}
                    </h3>
                    <p className="text-[11px] mt-0.5 leading-snug text-[#8E8AA0]">
                      {step.desc}
                    </p>
                  </div>

                  <div className={`pt-2 border-t text-[10px] font-mono flex items-center justify-between ${
                    isLast ? "border-white/[0.1] text-[#C6FF3D]" : "border-white/[0.06] text-[#8E8AA0]"
                  }`}>
                    <span>● Verified Step</span>
                    {idx < 4 && <span className="hidden lg:inline text-[#625E75]">→</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 VERIFIED CASE STUDY CARDS (Proof at the Point of Doubt) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((cs, idx) => (
            <div 
              key={idx} 
              className="bg-[#12121A] border border-white/[0.08] hover:border-[#C6FF3D]/40 p-6 sm:p-7 flex flex-col justify-between space-y-5 rounded-2xl transition-all duration-300 group hover:bg-[#161622]"
            >
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#C6FF3D] bg-[#C6FF3D]/10 border border-[#C6FF3D]/20 px-2.5 py-1 rounded-full uppercase">
                    {cs.industry}
                  </span>
                  <span className="text-3xl font-extrabold font-mono text-[#F2F2F5] group-hover:text-[#C6FF3D] transition-colors">
                    {cs.stat}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#F2F2F5] leading-snug">
                  {cs.client}
                </h3>
              </div>

              {/* Before vs After Summary */}
              <div className="space-y-2.5 pt-2 border-t border-white/[0.06] text-xs">
                <div className="p-3 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-[#8E8AA0]">
                  <span className="text-red-400 font-bold block text-[10px] uppercase font-mono mb-0.5">BEFORE:</span>
                  {cs.before}
                </div>
                <div className="p-3 rounded-xl bg-[#181824] border border-white/[0.08] text-[#F2F2F5]">
                  <span className="text-[#C6FF3D] font-bold block text-[10px] uppercase font-mono mb-0.5">WITH ZENVIX:</span>
                  {cs.after}
                </div>
              </div>

              {/* Measured Impact & Quote */}
              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C6FF3D] bg-[#C6FF3D]/10 p-2.5 rounded-xl border border-[#C6FF3D]/20">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{cs.result}</span>
                </div>
                <p className="text-[11px] text-[#8E8AA0] italic pl-1">
                  &ldquo;{cs.quote}&rdquo;
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* BENCHMARK COMPARISON TABLE */}
        <div className="bg-[#12121A] border border-white/[0.1] p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#C6FF3D] font-bold block">
                BENCHMARK COMPARISON
              </span>
              <h3 className="text-base font-bold text-[#F2F2F5]">
                Manual Operations vs. Zenvix Autonomous Engine
              </h3>
            </div>
            <span className="text-xs font-mono text-[#C6FF3D] bg-[#C6FF3D]/10 px-3 py-1 rounded-full border border-[#C6FF3D]/20 font-semibold">
              ● Verified Operational Lift
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {comparisons.map((c, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#181824] border border-white/[0.06] space-y-3">
                <span className="text-xs font-bold text-[#F2F2F5] block">{c.metric}</span>
                
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-[#8E8AA0]">
                    <span>Manual:</span>
                    <span>{c.manual}</span>
                  </div>
                  <div className="flex justify-between text-[#F2F2F5] font-bold">
                    <span>Zenvix:</span>
                    <span className="text-[#C6FF3D]">{c.automated}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-[#C6FF3D] font-bold">
                  <span>Impact:</span>
                  <span className="bg-[#C6FF3D]/15 px-2 py-0.5 rounded border border-[#C6FF3D]/30">{c.improvement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* In-Section Direct CTA (High Contrast) */}
        <div className="text-center pt-2">
          <Link
            href="/contact#audit"
            className="btn-primary text-xs py-3.5 px-6 font-bold inline-flex items-center gap-2"
          >
            <span>Calculate ROI for Your Business</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0A0A0F]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
