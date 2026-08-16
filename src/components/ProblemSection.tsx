"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  PhoneOff, 
  Clock, 
  UserX, 
  PackageCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle
} from "lucide-react";

export function ProblemSection() {
  const [activeTab, setActiveTab] = useState(0);

  const problems = [
    {
      id: "missed-calls",
      label: "Missed Calls",
      tagline: "Every unanswered call is a customer calling your competitor next.",
      icon: PhoneOff,
      costTitle: "The Operational Cost",
      cost: "When high-intent prospects call during busy hours or late at night, reaching voicemail means lost revenue. Over 85% of callers who hit an answering machine hang up and immediately call the next business on Google.",
      fixTitle: "The Zenvix Fix",
      fix: "24/7 AI voice answering with sub-second response, intelligent call triage, and instant SMS follow-up.",
      metric: "85% Dropoff on Voicemail",
      fixTag: "24/7 Voice Receptionist",
    },
    {
      id: "slow-followup",
      label: "Slow Follow-Up",
      tagline: "Leads go cold within minutes if nobody responds fast.",
      icon: Clock,
      costTitle: "The Operational Cost",
      cost: "Inbound web and ad leads that wait hours for a callback or email go cold rapidly. Studies show conversion rates drop by over 391% when response times exceed five minutes.",
      fixTitle: "The Zenvix Fix",
      fix: "Sub-15 second automated WhatsApp and SMS engagement that qualifies interest and locks calendar slots instantly.",
      metric: "391% Conversion Drop",
      fixTag: "Instant WhatsApp & SMS",
    },
    {
      id: "manual-intake",
      label: "Manual Intake",
      tagline: "Staff time lost to repetitive scheduling/data entry instead of selling.",
      icon: UserX,
      costTitle: "The Operational Cost",
      cost: "Senior team members spend 15+ hours every week juggling calendar links, typing contact notes into spreadsheets, and chasing no-shows instead of closing deals and serving customers.",
      fixTitle: "The Zenvix Fix",
      fix: "Automated lead pre-screening, direct calendar slot locking, and zero-touch CRM pipeline sync.",
      metric: "15+ Hours/Wk Staff Drain",
      fixTag: "Zero-Touch CRM Sync",
    },
    {
      id: "packaged-solutions",
      label: "Packaged Solutions",
      tagline: "Custom scripts break silently — turnkey packages deliver reliable ROI.",
      icon: PackageCheck,
      costTitle: "The Operational Cost",
      cost: "Trying to stitch together unmaintained scripts or generic no-code tools creates fragile workflows, data leaks, and unexpected downtime with zero operational accountability.",
      fixTitle: "The Zenvix Fix",
      fix: "Production-ready, battle-tested automation packages deployed in days with 24/7 monitoring and uptime SLAs.",
      metric: "Zero Operational Fragility",
      fixTag: "Tested System Architecture",
    },
  ];

  return (
    <section className="py-24 sm:py-32 px-4 bg-[#0A0A0F] relative">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
            <span>WHERE BUSINESSES LOSE REVENUE</span>
          </div>
          <h2 className="heading-section text-[#F2F2F5]">
            Where Businesses Lose Revenue — <span className="text-[#C6FF3D]">And the Fix.</span>
          </h2>
          <p className="text-lead text-[#8E8AA0]">
            Manual friction in your intake funnel silently drains revenue. Here is the exact cost breakdown and how Zenvix automates the bottleneck.
          </p>
        </div>

        {/* Interactive Sidebar / Tab Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column: Problem Tabs / Selector */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {problems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={item.id}
                  role="tab"
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? "bg-[#161622] border-[#C6FF3D] shadow-lg shadow-[#C6FF3D]/5"
                      : "bg-[#12121A] border-white/[0.08] hover:border-white/[0.18] hover:bg-[#151520]"
                  }`}
                  aria-selected={isActive}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2.5 rounded-lg border transition-colors ${
                      isActive 
                        ? "bg-[#C6FF3D] text-[#0A0A0F] border-[#C6FF3D]" 
                        : "bg-[#181824] text-[#8E8AA0] border-white/[0.08] group-hover:text-[#F2F2F5]"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className={`text-sm font-bold block ${
                        isActive ? "text-[#F2F2F5]" : "text-[#8E8AA0] group-hover:text-[#F2F2F5]"
                      }`}>
                        {item.label}
                      </span>
                      <span className="text-[11px] font-mono text-[#625E75] block mt-0.5">
                        {item.fixTag}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${
                    isActive ? "text-[#C6FF3D] translate-x-1" : "text-[#625E75] group-hover:text-[#8E8AA0]"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Cost vs Fix Display */}
          <div className="lg:col-span-8 bg-[#12121A] border border-white/[0.1] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl relative">
            
            {/* Active Problem Header */}
            <div className="border-b border-white/[0.08] pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono text-[#C6FF3D] uppercase font-bold tracking-wider">
                  BOTTLENECK 0{activeTab + 1} OF 04
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F2F2F5] mt-0.5">
                  {problems[activeTab].label}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 self-start sm:self-center">
                <AlertCircle className="w-3.5 h-3.5" />
                {problems[activeTab].metric}
              </span>
            </div>

            {/* Content: The Cost */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-400 font-bold">
                <span>Where You Lose Revenue:</span>
              </div>
              <p className="text-sm sm:text-base text-[#8E8AA0] leading-relaxed">
                {problems[activeTab].cost}
              </p>
            </div>

            {/* Content: The Fix */}
            <div className="p-5 rounded-xl bg-[#161622] border border-[#C6FF3D]/25 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C6FF3D] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#C6FF3D]" />
                <span>The Packaged Fix:</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-[#F2F2F5] leading-relaxed">
                {problems[activeTab].fix}
              </p>
            </div>

            {/* Transition Link to Next Section */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.06]">
              <span className="text-xs text-[#625E75]">
                Ready to eliminate this bottleneck?
              </span>
              <Link
                href="#solutions"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#C6FF3D] hover:text-[#D4FF4F] transition-colors"
              >
                <span>View Solution Architecture</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
