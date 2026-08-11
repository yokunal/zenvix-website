"use client";

import React from "react";
import { XCircle, CheckCircle2, Clock, Users, ShieldAlert, Zap } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="py-20 px-4 relative bg-[#11130F] border-y border-[#22251E]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161914] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Zap className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>THE BUSINESS PROBLEM WE SOLVE</span>
          </div>
          <h2 className="heading-section text-[#F5F5F0]">
            Stop Losing Business to <span className="text-[#DFFF00]">Response Delays</span>
          </h2>
          <p className="text-lead text-[#969A8C]">
            Your team shouldn't spend hours typing repetitive WhatsApp replies, copying lead details into CRMs, or answering basic phone inquiries.
          </p>
        </div>

        {/* Before vs After Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Before: Manual Business Overhead */}
          <div className="b2b-card p-6 sm:p-8 bg-[#161914] border-red-500/20 space-y-5">
            <div className="flex items-center gap-3 border-b border-[#22251E] pb-4">
              <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-red-400 font-bold block">
                  TRADITIONAL MANUAL WORKFLOW
                </span>
                <h3 className="text-xl font-bold text-[#F5F5F0]">Slow, Manual & Expensive</h3>
              </div>
            </div>

            <ul className="space-y-3.5 text-sm text-[#969A8C]">
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold mt-0.5">✕</span>
                <span>Inquiries sit for hours during busy clinic or office shifts, causing prospects to call competitors.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold mt-0.5">✕</span>
                <span>Staff spend 35+ hours every month manually scheduling appointments and answering FAQs.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold mt-0.5">✕</span>
                <span>Unqualified inquiries waste expensive attorney, doctor, or sales executive consultation time.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold mt-0.5">✕</span>
                <span>Copying prospect data between WhatsApp, spreadsheets, and CRMs creates human error.</span>
              </li>
            </ul>
          </div>

          {/* After: Zenvix AI Autonomous Operations */}
          <div className="b2b-card p-6 sm:p-8 bg-[#161914] border-[#DFFF00]/30 space-y-5">
            <div className="flex items-center gap-3 border-b border-[#22251E] pb-4">
              <div className="p-2.5 rounded-xl bg-[#DFFF00]/10 text-[#DFFF00] border border-[#DFFF00]/30">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#DFFF00] font-bold block">
                  ZENVIX AUTOMATED BUSINESS ENGINE
                </span>
                <h3 className="text-xl font-bold text-[#F5F5F0]">Instant, Precise & Autonomous</h3>
              </div>
            </div>

            <ul className="space-y-3.5 text-sm text-[#F5F5F0]">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                <span><strong className="text-[#DFFF00]">Sub-15s Responses:</strong> Every WhatsApp, Web, SMS, or Call inquiry is answered instantly 24/7/365.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                <span><strong className="text-[#DFFF00]">Instant Pre-Screening:</strong> AI Agent qualifies budget, medical needs, or legal claim before booking.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                <span><strong className="text-[#DFFF00]">Smart Calendar Lock:</strong> Directly syncs with EMRs, Google Calendar, or Outlook with zero double-bookings.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                <span><strong className="text-[#DFFF00]">Automatic CRM Sync:</strong> Records auto-populate in Salesforce or HubSpot without staff data entry.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
