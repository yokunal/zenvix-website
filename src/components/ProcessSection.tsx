"use client";

import React from "react";
import Link from "next/link";
import { 
  MessageSquare, 
  Zap, 
  Target, 
  CalendarCheck, 
  CheckCircle2, 
  ArrowRight, 
  Layers,
  Clock,
  UserCheck
} from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "A Customer Reaches Out",
      channel: "Phone • WhatsApp • Web • SMS",
      desc: "A prospect calls your number, visits your site, or messages your WhatsApp with buying intent.",
      outcome: "Zero missed inquiries, 24/7/365",
      icon: MessageSquare,
    },
    {
      num: "02",
      title: "Instant Reply in <15s",
      channel: "Zero Waiting Queues",
      desc: "The AI greets them naturally with precise answers to their pricing, service, and scheduling questions.",
      outcome: "Engaged before calling competitors",
      icon: Zap,
    },
    {
      num: "03",
      title: "Pre-Screening & Qualification",
      channel: "Rule-Based Intake Logic",
      desc: "Automated questions qualify the customer's budget, service requirements, and timeline.",
      outcome: "Only qualified leads reach your team",
      icon: Target,
    },
    {
      num: "04",
      title: "Direct Appointment Booking",
      channel: "Calendar Slot Lock",
      desc: "The customer picks an available slot and immediately receives SMS/WhatsApp confirmations.",
      outcome: "Confirmed meeting with 0 back-and-forth",
      icon: CalendarCheck,
    },
    {
      num: "05",
      title: "CRM Synced & Team Alerted",
      channel: "Instant Notification",
      desc: "Your team gets a real-time summary with the customer's background and meeting details.",
      outcome: "You enter the call with a warm buyer",
      icon: UserCheck,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-4 relative bg-[#0A0A0F] scroll-mt-24">
      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-20">
        
        {/* Section Header (Visual Hierarchy: Loudest to subtle) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag">
            <Layers className="w-3.5 h-3.5 text-[#C6FF3D]" />
            <span>HOW IT WORKS</span>
          </div>
          <h2 className="heading-section text-[#F2F2F5]">
            From First Message to <span className="text-[#C6FF3D]">Confirmed Consultation.</span>
          </h2>
          <p className="text-lead text-[#8E8AA0]">
            Here is the seamless journey your prospects experience when they reach out to your business after Zenvix is deployed.
          </p>
        </div>

        {/* 5-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === 4;
            return (
              <div 
                key={idx}
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full space-y-4 relative group ${
                  isLast 
                    ? "bg-[#181824] border-[#C6FF3D]/50 shadow-lg shadow-[#C6FF3D]/5"
                    : "bg-[#12121A] border-white/[0.08] hover:border-white/[0.2] hover:bg-[#161622]"
                }`}
              >
                {/* Step Number + Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold font-mono text-[#625E75] group-hover:text-[#F2F2F5] transition-colors">
                    {step.num}
                  </span>
                  <div className={`p-2.5 rounded-xl border ${
                    isLast 
                      ? "bg-[#C6FF3D] text-[#0A0A0F] border-[#C6FF3D]" 
                      : "bg-[#181824] text-[#C6FF3D] border-white/[0.08]"
                  } shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-[#F2F2F5] leading-snug">
                    {step.title}
                  </h3>
                  <div className="text-[10px] font-mono text-[#8E8AA0] font-semibold">
                    {step.channel}
                  </div>
                  <p className="text-xs text-[#8E8AA0] leading-relaxed pt-1">
                    {step.desc}
                  </p>
                </div>

                {/* Outcome Pill */}
                <div className="pt-3 border-t border-white/[0.06] flex items-start gap-1.5 text-[11px] text-[#C6FF3D] font-medium leading-tight">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{step.outcome}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deployment Timeline Strip */}
        <div className="bg-[#12121A] p-6 sm:p-8 rounded-2xl border border-white/[0.1] shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-[#181824] border border-white/[0.08] text-[#C6FF3D] shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-[#C6FF3D] tracking-wide">
                  TURNKEY DEPLOYMENT
                </span>
                <span className="text-[10px] bg-[#C6FF3D]/10 text-[#C6FF3D] border border-[#C6FF3D]/20 font-bold px-2 py-0.5 rounded-full">
                  Zero Disruption
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-[#F2F2F5] mt-0.5">
                Full Custom System Live in 7–14 Days
              </h4>
              <p className="text-xs text-[#8E8AA0] max-w-xl">
                We handle the prompt engineering, document training, calendar connections, CRM setup, and team testing end-to-end.
              </p>
            </div>
          </div>

          <Link
            href="/contact#audit"
            className="btn-primary text-xs py-3.5 px-6 whitespace-nowrap font-bold shrink-0"
          >
            <span>Get Your Deployment Timeline</span>
            <ArrowRight className="w-4 h-4 text-[#0A0A0F]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
