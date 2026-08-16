"use client";

import React from "react";
import { 
  KeyRound, 
  ShieldCheck, 
  DatabaseBackup,
  CheckCircle2
} from "lucide-react";

export function TrustStrip() {
  const cards = [
    {
      title: "Encrypted in Transit & At Rest",
      desc: "Data is encrypted end-to-end using industry-standard protocols.",
      icon: KeyRound,
    },
    {
      title: "Access-Controlled & Audit-Logged",
      desc: "Every access to customer data is logged and permission-gated.",
      icon: ShieldCheck,
    },
    {
      title: "No Data Used for Model Training",
      desc: "Customer data is never used to train or fine-tune AI models.",
      icon: DatabaseBackup,
    },
  ];

  return (
    <section className="py-16 sm:py-20 px-4 bg-[#0D0D14] border-y border-white/[0.08]">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Section Heading & Subtext */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C6FF3D]">
            DATA PRIVACY & SECURITY
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F2F2F5]">
            Built with Data Privacy in Mind.
          </h2>
          <p className="text-xs sm:text-sm text-[#8E8AA0]">
            We take data handling seriously — here&apos;s how we protect yours.
          </p>
        </div>

        {/* 3 Privacy Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div 
                key={idx}
                className="bg-[#12121A] border border-white/[0.08] hover:border-[#C6FF3D]/40 rounded-xl p-6 transition-all duration-200 flex flex-col justify-between space-y-4 group hover:bg-[#161622]"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-[#181824] border border-white/[0.08] flex items-center justify-center text-[#C6FF3D] group-hover:bg-[#C6FF3D]/10 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#8E8AA0] group-hover:text-[#C6FF3D] transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#F2F2F5]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#8E8AA0] leading-relaxed">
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

// Backwards compatibility alias
export { TrustStrip as TrustSection };
