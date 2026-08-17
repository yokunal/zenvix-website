"use client";

import React from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

export function PricingSection() {
  const packages = [
    {
      id: "essential",
      name: "Essential",
      desc: "For single-location clinics and boutique practices fixing their primary inquiry channel.",
      timeline: "5–7 Days Turnkey",
      included: [
        "1 Autonomous Channel (Voice AI or WhatsApp)",
        "Knowledge base trained on business docs & FAQs",
        "Sub-15s response latency 24/7/365",
        "Direct Google/Outlook Calendar slot locking",
        "30 days post-launch tuning & prompt support",
      ],
      ctaHref: "/contact?tier=Essential#audit",
    },
    {
      id: "professional",
      name: "Professional",
      desc: "For scaling healthcare clinics, real estate firms, legal practices, and B2B teams.",
      timeline: "7–10 Days Turnkey",
      highlight: true,
      included: [
        "Omnichannel: AI Voice Agent + WhatsApp Cloud API",
        "Multi-variable lead pre-screening & scoring",
        "Autonomous calendar & EMR appointment booking",
        "Bidirectional CRM sync (Salesforce, HubSpot, Zoho)",
        "Instant VIP lead WhatsApp & Slack team alerts",
        "60 days priority support & prompt tuning",
      ],
      ctaHref: "/contact?tier=Professional#audit",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      desc: "For multi-location clinic chains and bespoke custom ERP/EMR infrastructure.",
      timeline: "10–14 Days Turnkey",
      included: [
        "Everything in Professional",
        "Human-grade Voice AI Receptionist (<300ms latency)",
        "Custom multi-branch webhooks & ERP linking",
        "Privacy-first data architecture & private data enclave",
        "Dedicated solutions architect & 99.99% uptime SLA",
      ],
      ctaHref: "/contact?tier=Enterprise#audit",
    },
  ];

  return (
    <section id="packages" className="py-24 sm:py-32 px-4 relative bg-transparent border-y border-white/[0.08] scroll-mt-16">
      <div className="max-w-[1024px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Packages & Scoping</span>
          </div>
          <h2 className="heading-section text-[#FAF7F2]">
            Structured systems. <span className="text-[#A89F91]">Clear scope.</span>
          </h2>
          <p className="text-lead text-[#A89F91]">
            Fixed-price proposals based on required channels and integrations. No hidden fees, no long-term lock-in.
          </p>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`apple-card p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
                pkg.highlight ? "border-[#E5C590] bg-[#1C1916] shadow-[0_0_30px_rgba(229,197,144,0.15)]" : ""
              }`}
            >
              <div className="space-y-4">
                <div className="space-y-1 border-b border-white/[0.08] pb-4">
                  <h3 className="text-xl font-semibold text-[#FAF7F2]">{pkg.name}</h3>
                  <p className="text-xs text-[#A89F91] leading-relaxed">{pkg.desc}</p>
                </div>

                <div className="text-xs font-mono text-[#E5C590] font-semibold">{pkg.timeline}</div>

                <div className="space-y-2 pt-2">
                  {pkg.included.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#FAF7F2]">
                      <Check className="w-3.5 h-3.5 text-[#E5C590] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <Link
                  href={pkg.ctaHref}
                  className={`w-full text-xs py-2.5 rounded-full font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    pkg.highlight
                      ? "btn-primary"
                      : "btn-secondary"
                  }`}
                >
                  <span>Request Scope</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export { PricingSection as Pricing };
