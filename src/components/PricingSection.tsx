"use client";

import React from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  ShieldCheck,
  Tag,
  Sparkles
} from "lucide-react";

export function PricingSection() {
  const packages = [
    {
      id: "essential",
      name: "Essential",
      badge: "ENTRY LEVEL",
      forWho: "Single-location clinics, boutique practices, and businesses fixing their primary customer intake channel.",
      highlight: false,
      timeline: "Live in 5–7 Days",
      included: [
        "1 Autonomous Channel (AI Voice Receptionist OR WhatsApp)",
        "Knowledge base trained on your business docs & FAQs",
        "Sub-15s response latency 24/7/365",
        "Basic lead qualification intake logic",
        "Direct Google/Outlook Calendar slot locking",
        "Email & SMS notification dispatch to team",
        "30 days post-launch tuning & prompt support",
      ],
      ctaText: "Request Essential Scope",
      ctaHref: "/contact?tier=Essential#audit",
    },
    {
      id: "professional",
      name: "Professional",
      badge: "MOST POPULAR • RECOMMENDED",
      forWho: "Scaling healthcare clinics, real estate firms, legal practices, and B2B teams needing full-funnel lead conversion.",
      highlight: true,
      timeline: "Live in 7–10 Days",
      included: [
        "Omnichannel: AI Voice Agent + WhatsApp Cloud API",
        "Multi-variable lead pre-screening & scoring rules",
        "Autonomous calendar & medical EMR appointment booking",
        "Multi-day automated follow-up sequences",
        "Full bidirectional CRM auto-sync (Salesforce, HubSpot, Zoho)",
        "Instant VIP lead WhatsApp & Slack alerts for sales team",
        "Executive conversion telemetry & speed dashboard",
        "60 days priority support & prompt optimization",
      ],
      ctaText: "Request Professional Scope",
      ctaHref: "/contact?tier=Professional#audit",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      badge: "BESPOKE ARCHITECTURE",
      forWho: "Multi-location clinic chains, high-call-volume enterprises, and operations requiring Voice AI & custom ERP/EMR sync.",
      highlight: false,
      timeline: "Live in 10–14 Days",
      included: [
        "Everything in the Professional Package",
        "Human-grade Voice AI Phone Receptionist (<300ms latency)",
        "Custom multi-branch webhooks & ERP/EMR deep linking",
        "Role-based access control (RBAC) & multi-seat routing",
        "Privacy-first data architecture & encrypted endpoints",
        "Zero model retraining & isolated private data enclave",
        "Dedicated automation solutions architect",
        "Quarterly pipeline audits & 99.99% uptime SLA",
      ],
      ctaText: "Request Enterprise Scope",
      ctaHref: "/contact?tier=Enterprise#audit",
    },
  ];

  return (
    <section id="packages" className="py-24 sm:py-32 px-4 relative bg-[#0D0D14] border-y border-white/[0.08] scroll-mt-24">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag">
            <Tag className="w-3.5 h-3.5 text-[#C6FF3D]" />
            <span>PACKAGES & PRICING</span>
          </div>
          <h2 className="heading-section text-[#F2F2F5]">
            Structured Packages for <span className="text-[#C6FF3D]">Every Stage of Growth.</span>
          </h2>
          <p className="text-lead text-[#8E8AA0]">
            Transparent custom quotes tailored to your business volume, zero hidden recurring markups, and guaranteed delivery timelines.
          </p>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-6 sm:p-8 rounded-2xl flex flex-col justify-between h-full space-y-6 relative transition-all duration-300 ${
                pkg.highlight
                  ? "bg-[#161622] border-2 border-[#C6FF3D] shadow-2xl shadow-[#C6FF3D]/10 lg:-translate-y-2"
                  : "bg-[#12121A] border border-white/[0.08] hover:border-white/[0.2] hover:bg-[#151520]"
              }`}
            >
              {/* Highlight Badge */}
              {pkg.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#C6FF3D] text-[#0A0A0F] text-[10px] font-mono font-bold px-3.5 py-1 rounded-full shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>{pkg.badge}</span>
                </div>
              )}

              <div className="space-y-5">
                {/* Header */}
                <div className="space-y-2 border-b border-white/[0.08] pb-5">
                  {!pkg.highlight && (
                    <span className="text-[10px] font-mono font-bold text-[#8E8AA0] uppercase tracking-wider block">
                      {pkg.badge}
                    </span>
                  )}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F2F2F5]">{pkg.name}</h3>
                  <div className="p-3 rounded-xl bg-[#181824] border border-white/[0.06] text-xs text-[#8E8AA0] leading-relaxed">
                    <span className="font-bold text-[#F2F2F5]">Who It&apos;s For: </span>
                    {pkg.forWho}
                  </div>
                </div>

                {/* Timeline & Scoping Line */}
                <div className="space-y-1 pt-1">
                  <div className="text-xs font-mono text-[#8E8AA0]">
                    Custom quote based on volume
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#C6FF3D] font-mono font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{pkg.timeline}</span>
                  </div>
                </div>

                {/* Deliverables List */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-[10px] font-mono uppercase text-[#8E8AA0] font-bold block">
                    WHAT&apos;S INCLUDED:
                  </span>
                  {pkg.included.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#F2F2F5]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#C6FF3D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA with Point-of-Doubt Proof */}
              <div className="pt-6 border-t border-white/[0.08] space-y-3">
                <Link
                  href={pkg.ctaHref}
                  className={`w-full text-xs py-3.5 px-5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    pkg.highlight
                      ? "btn-primary shadow-lg shadow-[#C6FF3D]/20"
                      : "btn-secondary border-white/[0.12] hover:border-[#C6FF3D]"
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center justify-center gap-1 text-[11px] text-[#8E8AA0] font-mono text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C6FF3D]" />
                  <span>30-Day Tuning & Handover Included</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Banner at the Bottom */}
        <div className="bg-[#12121A] p-6 sm:p-8 rounded-2xl border border-white/[0.08] shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-[#181824] border border-white/[0.08] text-[#C6FF3D] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#F2F2F5]">
                Need a single standalone module or custom multi-location quote?
              </h4>
              <p className="text-xs text-[#8E8AA0] mt-0.5">
                You can deploy individual modules à la carte or request custom multi-branch architecture.
              </p>
            </div>
          </div>

          <Link
            href="/contact#audit"
            className="btn-secondary text-xs py-3.5 px-6 font-bold whitespace-nowrap shrink-0"
          >
            <span>Book Scoping Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
