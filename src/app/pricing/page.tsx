"use client";

import React from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PricingSection } from "@/components/PricingSection";
import { 
  ShieldCheck, 
  HelpCircle, 
  Tag, 
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Star
} from "lucide-react";

export function PricingPage() {
  const faqs = [
    {
      q: "How does pricing and scoping work?",
      a: "We charge a transparent fixed setup investment based on your required channels, integrations, and customization scope. During our initial scoping call, we review your requirements and provide an exact fixed-price proposal with no hidden markups.",
    },
    {
      q: "How fast can we go live?",
      a: "Essential packages are live within 5–7 business days. Professional systems take 7–10 days, and custom Enterprise systems take 10–14 days. We handle everything from document ingestion to CRM webhooks and rigorous quality testing.",
    },
    {
      q: "Do we get locked into long-term contracts?",
      a: "Zero lock-in. You own the workflows, prompts, and integrations we build for you. If you choose our ongoing maintenance and optimization plans, they are month-to-month and can be paused or cancelled at any time.",
    },
    {
      q: "Is our business and customer data safe?",
      a: "Yes. We enforce zero model retraining agreements with all foundational AI providers. Your customer conversations and proprietary documents are encrypted in transit (256-bit TLS) and at rest with strict permission gating.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F2F2F5] pt-32 sm:pt-36 selection:bg-[#C6FF3D] selection:text-[#0A0A0F]">
      <Nav />

      {/* Pricing Header & Packages Section */}
      <PricingSection />

      {/* Proof at Point of Doubt Banner */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-[#12121A] border border-white/[0.08] p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#C6FF3D] font-mono font-bold">
              <Star className="w-4 h-4 fill-[#C6FF3D]" />
              <span>30-DAY TUNING & POST-DEPLOYMENT GUARANTEE</span>
            </div>
            <h3 className="text-lg font-bold text-[#F2F2F5]">
              Risk-free onboarding with guaranteed conversion SLAs
            </h3>
            <p className="text-xs text-[#8E8AA0] max-w-xl">
              Every system deployment includes full simulated stress testing, staff onboarding, and 30 days of prompt optimization to ensure 100% accuracy.
            </p>
          </div>

          <Link
            href="/contact#audit"
            className="btn-primary text-xs py-3.5 px-6 font-bold whitespace-nowrap shrink-0"
          >
            <span>Book a Free Audit</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0A0A0F]" />
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-3">
          <div className="eyebrow-tag mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#C6FF3D]" />
            <span>TRANSPARENCY</span>
          </div>
          <h2 className="heading-section text-[#F2F2F5]">Frequently Asked Questions</h2>
          <p className="text-lead text-[#8E8AA0]">
            Everything you need to know about our deployment terms, data privacy, and SLAs.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-[#12121A] p-5 sm:p-6 rounded-2xl border border-white/[0.08] space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-[#F2F2F5] flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#C6FF3D] shrink-0" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#8E8AA0] leading-relaxed pl-6.5">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Conversion Section */}
      <ClosingCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}

export default PricingPage;
