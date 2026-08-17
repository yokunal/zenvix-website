"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PricingSection } from "@/components/PricingSection";
import { 
  HelpCircle, 
  ArrowUpRight, 
  Star, 
  ChevronDown 
} from "lucide-react";

export function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What exactly do you build?",
      a: "Autonomous AI voice agents, WhatsApp/SMS omnichannel automation, intelligent lead pre-screening systems, and high-converting website intake funnels — scoped to your exact business bottleneck.",
    },
    {
      q: "Will I need to replace my existing software or CRM?",
      a: "No. We engineer custom bidirectional connectors into your existing CRM (Salesforce, HubSpot, Zoho), calendar systems (Google, Outlook), and EMR/ERP software without requiring rip-and-replace.",
    },
    {
      q: "How long does turnkey implementation take?",
      a: "5–7 days for Essential, 7–10 days for Professional, and 10–14 days for Enterprise bespoke cluster deployments.",
    },
    {
      q: "What if the AI encounters an unmapped question from a client?",
      a: "Every system is trained strictly on your verified business documents and FAQs, equipped with deterministic guardrails, and backed by automated human escalation triggers for instant warm staff handoff.",
    },
    {
      q: "How do you charge for your services?",
      a: "Fixed-price proposal based on required channels, telephony volume, and custom integrations. No hidden markups, no long-term lock-in.",
    },
  ];

  return (
    <main className="min-h-screen bg-transparent text-[#F8FAFC] pt-32 sm:pt-40 selection:bg-[#00F0FF] selection:text-[#06080F]">
      <Nav />

      {/* Pricing Header & Packages Section */}
      <PricingSection />

      {/* Proof at Point of Doubt Double-Bezel Banner */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="double-bezel shadow-2xl">
          <div className="double-bezel-inner p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#00F0FF] font-mono font-bold">
                <Star className="w-4 h-4 fill-[#00F0FF]" />
                <span>30-DAY TUNING & POST-DEPLOYMENT GUARANTEE</span>
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                Risk-free onboarding with guaranteed conversion SLAs
              </h3>
              <p className="text-xs text-[#94A3B8] max-w-xl">
                Every system deployment includes full simulated stress testing, staff onboarding, and 30 days of continuous prompt tuning to guarantee 100% accuracy.
              </p>
            </div>

            <Link
              href="/contact#audit"
              className="btn-primary text-xs py-3.5 px-6 font-bold whitespace-nowrap shrink-0 group"
            >
              <span>Book Free Audit</span>
              <div className="w-5 h-5 rounded-full bg-[#06080F]/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                <ArrowUpRight className="w-3 h-3 text-[#06080F]" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-3">
          <div className="eyebrow-tag mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>TRANSPARENCY & FAQ</span>
          </div>
          <h2 className="heading-section text-[#F8FAFC]">Frequently Asked Questions</h2>
          <p className="text-lead text-[#94A3B8]">
            Everything you need to know about our deployment terms, data privacy, and SLAs.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="double-bezel">
                <div className="double-bezel-inner overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#F8FAFC] flex items-center gap-3">
                      <span className="text-xs font-mono text-[#00F0FF]">0{idx + 1}</span>
                      <span>{faq.q}</span>
                    </span>
                    <div className={`w-7 h-7 rounded-full bg-[#101524] border border-white/[0.08] flex items-center justify-center text-[#94A3B8] transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-[#00F0FF]" : ""
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-white/[0.04]">
                      {faq.a}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
