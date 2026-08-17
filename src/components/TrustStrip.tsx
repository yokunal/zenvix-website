"use client";

import React from "react";
import { Lock, Shield, Database } from "lucide-react";

export function TrustStrip() {
  const cards = [
    {
      title: "Encrypted Architecture",
      desc: "All conversation payloads and customer data are encrypted in transit and at rest with 256-bit AES protocols.",
      icon: Lock,
    },
    {
      title: "Role-Gated & Audit-Logged",
      desc: "Every interaction with your internal CRM is logged, permission-gated, and tracked with trace IDs.",
      icon: Shield,
    },
    {
      title: "Zero Model Retraining",
      desc: "Your proprietary customer communications and business data are never used to train public LLMs.",
      icon: Database,
    },
  ];

  return (
    <section className="py-20 sm:py-24 px-4 bg-transparent border-y border-white/[0.08]">
      <div className="max-w-[1024px] mx-auto space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Privacy & Security</span>
          </div>
          <h2 className="heading-section text-[#FAF7F2]">
            Built with privacy <span className="text-[#A89F91]">at the core.</span>
          </h2>
          <p className="text-lead text-[#A89F91]">
            Strict tenant isolation and zero-data-retention agreements protect your proprietary operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="apple-card p-6 sm:p-7 space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-[#E5C590]/15 flex items-center justify-center text-[#E5C590]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#FAF7F2]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#A89F91] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export { TrustStrip as TrustSection };
