"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, PhoneOff, FileSpreadsheet, ChevronRight, Check } from "lucide-react";

export function ProblemSection() {
  const [selectedLeak, setSelectedLeak] = useState(0);

  const leaks = [
    {
      title: "Slow Response Speed",
      stat: "78%",
      statLabel: "of buyers choose whoever responds first",
      costHeadline: "Leads go cold within 15 minutes.",
      problem: "Inquiries arrive after-hours or during busy shifts. 78% of customers buy from whoever responds first — if your team is delayed, prospects book with a competitor.",
      solution: "Sub-15s AI voice and WhatsApp engagement answers questions from your business docs, qualifies interest, and locks calendar slots instantly.",
      icon: Clock,
    },
    {
      title: "Peak Missed Calls",
      stat: "62%",
      statLabel: "of calls go to voicemail during busy hours",
      costHeadline: "Voicemail is where revenue goes to die.",
      problem: "Staff are in surgery, consultations, or busy with in-person clients. Front desk cannot handle multiple calls simultaneously.",
      solution: "Human-grade Voice AI Receptionist answers 100% of calls simultaneously in under 300ms, qualifying and booking without delay.",
      icon: PhoneOff,
    },
    {
      title: "Manual Intake Admin",
      stat: "40 hrs",
      statLabel: "spent per week on repetitive data entry",
      costHeadline: "High-paid staff doing data entry.",
      problem: "Copy-pasting details from WhatsApp into CRM, typing reminder texts, and handling scheduling emails drains hours from billable client work.",
      solution: "Autonomous bidirectional sync updates CRM records in real time, sends SMS appointment reminders, and handles multi-branch webhooks.",
      icon: FileSpreadsheet,
    },
  ];

  const current = leaks[selectedLeak];

  return (
    <section className="py-24 sm:py-32 px-4 bg-transparent">
      <div className="max-w-[1024px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Operational Leaks</span>
          </div>
          <h2 className="heading-section text-[#FBF8EE]">
            Where businesses <span className="text-[#A3B0A4]">lose revenue.</span>
          </h2>
          <p className="text-lead text-[#A3B0A4]">
            Manual friction and response delays silently drain deals. Here is how Zenvix seals them.
          </p>
        </div>

        {/* Segmented Selector */}
        <div className="flex justify-center">
          <div className="inline-flex bg-[#111B15] p-1 rounded-full border border-white/[0.08]">
            {leaks.map((leak, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedLeak(idx)}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedLeak === idx
                    ? "bg-[#203126] text-[#A7C4A0] shadow-sm font-semibold"
                    : "text-[#A3B0A4] hover:text-[#FBF8EE]"
                }`}
              >
                {leak.title}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Comparison Tile */}
        <div className="apple-card p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/[0.08] pb-6">
            <div>
              <span className="text-xs text-[#A3B0A4] uppercase tracking-wider font-semibold">
                Bottleneck
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#FBF8EE] mt-1">
                {current.costHeadline}
              </h3>
            </div>

            <div className="sm:text-right shrink-0">
              <div className="text-3xl sm:text-4xl font-semibold text-[#A7C4A0]">
                {current.stat}
              </div>
              <div className="text-xs text-[#A3B0A4]">
                {current.statLabel}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#17241C] border border-white/[0.04] space-y-2">
              <span className="text-xs font-semibold text-[#A3B0A4] uppercase tracking-wider">
                The Manual Bottleneck
              </span>
              <p className="text-xs sm:text-sm text-[#A3B0A4] leading-relaxed">
                {current.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#17241C] border border-[#84A98C]/25 space-y-2">
              <span className="text-xs font-semibold text-[#A7C4A0] uppercase tracking-wider">
                The Zenvix System
              </span>
              <p className="text-xs sm:text-sm text-[#FBF8EE] leading-relaxed">
                {current.solution}
              </p>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <div className="text-xs text-[#A3B0A4] flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#A7C4A0]" />
              <span>Full turnkey deployment in 7–14 days</span>
            </div>

            <Link href="/contact#audit" className="apple-link text-xs">
              <span>Seal this leak</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export { ProblemSection as LeakSection };
