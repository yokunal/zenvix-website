"use client";

import React from "react";
import Link from "next/link";
import { 
  Stethoscope, 
  Building2, 
  Scale, 
  Briefcase, 
  ShoppingBag, 
  Cpu, 
  ChevronRight,
  Check
} from "lucide-react";

export function IndustryShowcase() {
  const industries = [
    {
      title: "Healthcare & Clinics",
      subtitle: "Specialist clinics, dental centers & surgical practices",
      desc: "Human-grade Voice AI answers patient calls in under 300ms. Pre-screens treatment urgency, answers pricing FAQs, and books directly into your practice management software.",
      metric: "+48% More Bookings",
      metricDetail: "Recovers after-hours & peak clinic call spillover",
      icon: Stethoscope,
      href: "/contact?industry=Healthcare#audit",
    },
    {
      title: "Commercial & Real Estate",
      subtitle: "Luxury developments, brokerage & villa advisories",
      desc: "Automates 24/7 buyer inquiries across WhatsApp and Voice. Verifies budget criteria, delivers digital brochures, and schedules private property viewings automatically.",
      metric: "3x Faster Velocity",
      metricDetail: "Engages high-intent buyers in sub-15 seconds",
      icon: Building2,
      href: "/contact?industry=Real+Estate#audit",
    },
    {
      title: "Litigation & Law Firms",
      subtitle: "Commercial litigation, corporate law & boutique practices",
      desc: "Multi-variable pre-screening engine scores claim size, case urgency, and jurisdiction before reserving valuable partner calendar consultation slots.",
      metric: "60% Admin Time Saved",
      metricDetail: "Senior partners only meet qualified retainers",
      icon: Scale,
      href: "/contact?industry=Legal#audit",
    },
    {
      title: "Coaches & Consultants",
      subtitle: "Executive coaches, advisory firms & masterminds",
      desc: "Eliminates endless back-and-forth emails. Vets application qualifications, delivers onboarding collateral, and collects discovery intake data automatically.",
      metric: "100% Calendar Lock",
      metricDetail: "Zero manual scheduling or lost discovery leads",
      icon: Briefcase,
      href: "/contact?industry=Coaches+%26+Consultants#audit",
    },
    {
      title: "D2C & Retail Brands",
      subtitle: "High-growth e-commerce & premium lifestyle brands",
      desc: "Meta Cloud WhatsApp desk handles order tracking, sizing guidance, and instant product queries around the clock to prevent cart abandonment.",
      metric: "Sub-15s Response",
      metricDetail: "78% of customers buy from the fastest reply",
      icon: ShoppingBag,
      href: "/contact?industry=D2C+%26+E-Commerce#audit",
    },
    {
      title: "B2B SaaS & Tech",
      subtitle: "High-velocity sales teams & technical startups",
      desc: "Instant inbound triage that scores deal size, answers technical specs from company documentation, and syncs meeting records to CRM webhooks in real time.",
      metric: "Zero Data Entry",
      metricDetail: "Bidirectional sync to Salesforce, HubSpot & Zoho",
      icon: Cpu,
      href: "/contact?industry=SaaS+Startups#audit",
    },
  ];

  return (
    <section id="industries" className="py-24 sm:py-36 px-4 bg-transparent border-t border-white/[0.08] relative scroll-mt-16">
      <div className="max-w-[1024px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <span>Specialized Architecture</span>
          </div>
          <h2 className="heading-section text-[#FAF7F2]">
            Engineered for <span className="text-[#E5C590]">high-stakes business operations.</span>
          </h2>
          <p className="text-lead text-[#A89F91]">
            Purpose-built autonomous pipelines designed specifically for industries where every delayed reply or missed call equals thousands in lost deal value.
          </p>
        </div>

        {/* 6 Large Prominent Industry Cards (2-column on desktop, 1-column on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div 
                key={idx} 
                className="apple-card p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-[#141210] border border-white/[0.08] hover:border-[#E5C590]/40 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="space-y-5">
                  
                  {/* Top Icon & Metric Pill */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#E5C590]/15 border border-[#E5C590]/25 flex items-center justify-center text-[#E5C590] shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#E5C590] bg-[#E5C590]/10 border border-[#E5C590]/20 px-3 py-1.5 rounded-full">
                      {ind.metric}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1.5">
                    <h3 className="text-2xl font-semibold text-[#FAF7F2] tracking-tight">
                      {ind.title}
                    </h3>
                    <div className="text-xs font-medium text-[#E5C590]">
                      {ind.subtitle}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#A89F91] leading-relaxed">
                    {ind.desc}
                  </p>
                </div>

                {/* Card Bottom: Metric Subtitle & CTA Link */}
                <div className="pt-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
                  <div className="text-xs text-[#FAF7F2] flex items-center gap-1.5 font-medium">
                    <Check className="w-4 h-4 text-[#E5C590] shrink-0" />
                    <span>{ind.metricDetail}</span>
                  </div>

                  <Link 
                    href={ind.href} 
                    className="apple-link text-xs font-semibold shrink-0"
                  >
                    <span>Deploy system</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#1C1916] border border-[#E5C590]/20 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-base font-semibold text-[#FAF7F2]">
              Do not see your exact business model listed?
            </h4>
            <p className="text-xs text-[#A89F91]">
              We design custom intake pipelines and autonomous voice workflows for any high-touch revenue operation.
            </p>
          </div>

          <Link
            href="/contact#audit"
            className="btn-primary text-xs px-6 py-3 font-semibold shrink-0"
          >
            Request Custom Scope
          </Link>
        </div>

      </div>
    </section>
  );
}
