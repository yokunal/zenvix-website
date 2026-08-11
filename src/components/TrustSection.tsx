"use client";

import React from "react";
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2
} from "lucide-react";

export function TrustSection() {
  const integrations = [
    { name: "WhatsApp Business API", category: "Omnichannel Messaging" },
    { name: "Salesforce CRM", category: "Lead & Contact Sync" },
    { name: "HubSpot CRM", category: "Sales Pipeline Automation" },
    { name: "Google Workspace & Outlook", category: "Calendar & Mail Dispatch" },
    { name: "Twilio Telephony", category: "Inbound/Outbound Voice & SMS" },
    { name: "Zapier & Make", category: "Workflow Orchestration" },
    { name: "Stripe Enterprise", category: "Automated Payment Triggers" },
    { name: "PostgreSQL & REST APIs", category: "Direct Database Sync" },
  ];

  const securityBadges = [
    { title: "HIPAA Compliant", desc: "Patient data privacy & healthcare EMR security standards" },
    { title: "SOC 2 Type II Ready", desc: "Audit-certified enterprise infrastructure & role RBAC" },
    { title: "GDPR Sovereignty", desc: "Zero model data retention & strict regional residency" },
    { title: "256-Bit TLS/AES", desc: "End-to-end payload encryption in transit & at rest" },
  ];

  return (
    <section className="py-24 px-4 relative bg-[#111111] border-y border-[#2A2A28]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00] text-xs font-mono tracking-widest uppercase">
            <ShieldCheck className="w-4 h-4 text-[#DFFF00]" />
            <span>ENTERPRISE SECURITY & PLATFORM INTEGRATIONS</span>
          </div>
          <h2 className="heading-section text-white">
            Built for High-Stakes Operations & Strict Compliance
          </h2>
          <p className="text-lead text-[#A3A3A0]">
            Engineered with bank-grade encryption, zero model retraining, and pre-built native adapters for your enterprise technology stack.
          </p>
        </div>

        {/* Security Compliance Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {securityBadges.map((badge, idx) => (
            <div key={idx} className="enterprise-card p-6 flex flex-col items-start gap-4 h-full bg-[#181818]">
              <div className="p-3.5 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white mb-1.5">{badge.title}</h3>
                <p className="text-xs text-[#A3A3A0] font-normal leading-relaxed">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Ecosystem Integrations Grid */}
        <div className="pt-8 border-t border-[#2A2A28]">
          <div className="text-center mb-6">
            <span className="text-xs font-mono text-[#A3A3A0] uppercase tracking-widest font-semibold">
              PRE-BUILT NATIVE API & WEBHOOK ADAPTERS
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {integrations.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#181818] border border-[#2A2A28] hover:border-[#DFFF00]/40 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white">{item.name}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DFFF00]" />
                </div>
                <span className="text-[10px] font-mono text-[#A3A3A0]">{item.category}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
