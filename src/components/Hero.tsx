"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Play, 
  PhoneCall, 
  MessageSquare, 
  CalendarCheck2, 
  CheckCircle2,
  ShieldCheck,
  Star
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] pt-32 sm:pt-36 pb-20 px-4 flex flex-col justify-center bg-[#0A0A0F] overflow-hidden">
      {/* Subtle radial ambient lighting (dark theme) */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-[#C6FF3D]/[0.04] blur-[150px] pointer-events-none rounded-full" 
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        
        {/* Left Column: Business Copy (Standalone Pitch Above The Fold) */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          
          {/* Eyebrow Pill */}
          <div className="eyebrow-tag">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D] animate-pulse" />
            <span>24/7 AUTONOMOUS INTAKE ENGINE</span>
          </div>

          {/* Headline (Clear Loudest Element - Visual Hierarchy) */}
          <h1 className="heading-hero text-[#F2F2F5]">
            You didn&apos;t start a business to answer the same question{" "}
            <span className="text-[#C6FF3D]">100 times a day.</span>
          </h1>

          {/* Subheadline (Context) */}
          <p className="text-lead max-w-xl text-[#8E8AA0]">
            Zenvix deploys 24/7 AI voice receptionists and automated WhatsApp intake so you capture every lead, book appointments instantly, and never lose revenue to missed calls.
          </p>

          {/* High-Contrast CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/contact#audit"
              className="btn-primary text-sm py-3.5 px-6 font-bold shadow-lg shadow-[#C6FF3D]/15"
            >
              <span>Book a Free 15-Min Audit</span>
              <ArrowRight className="w-4 h-4 text-[#0A0A0F]" />
            </Link>

            <Link
              href="#solutions"
              className="btn-secondary text-sm py-3.5 px-6 font-semibold"
            >
              <Play className="w-3.5 h-3.5 text-[#F2F2F5] fill-[#F2F2F5]" />
              <span>See How It Works</span>
            </Link>
          </div>

          {/* Proof at Point of Doubt (In Hero) */}
          <div className="flex items-center gap-3 pt-1 text-xs text-[#8E8AA0]">
            <div className="flex items-center text-[#C6FF3D]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C6FF3D] text-[#C6FF3D]" />
              ))}
            </div>
            <span className="text-white font-semibold">4.9/5 Rating</span>
            <span className="text-[#625E75]">•</span>
            <span>Trusted by 50+ clinics, law firms & service businesses</span>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#8E8AA0] pt-0.5">
            <span>Privacy-First Architecture</span>
            <span className="text-[#625E75]">•</span>
            <span>No Long-Term Lock-In</span>
            <span className="text-[#625E75]">•</span>
            <span>7–14 Day Turnkey Deploy</span>
          </div>

          {/* Trust Metrics Bar */}
          <div className="pt-5 border-t border-white/[0.08] w-full grid grid-cols-3 gap-3 sm:gap-4 text-left">
            <div className="bg-[#12121A] p-3 sm:p-3.5 rounded-xl border border-white/[0.06]">
              <div className="text-lg sm:text-xl font-extrabold text-[#F2F2F5] font-mono">
                &lt; 15s
              </div>
              <div className="text-[11px] text-[#8E8AA0] mt-0.5 font-medium leading-tight">
                Response Time
              </div>
            </div>

            <div className="bg-[#12121A] p-3 sm:p-3.5 rounded-xl border border-white/[0.06]">
              <div className="text-lg sm:text-xl font-extrabold text-[#C6FF3D] font-mono">
                24/7/365
              </div>
              <div className="text-[11px] text-[#8E8AA0] mt-0.5 font-medium leading-tight">
                Zero Missed Calls
              </div>
            </div>

            <div className="bg-[#12121A] p-3 sm:p-3.5 rounded-xl border border-white/[0.06]">
              <div className="text-lg sm:text-xl font-extrabold text-[#F2F2F5] font-mono">
                100%
              </div>
              <div className="text-[11px] text-[#8E8AA0] mt-0.5 font-medium leading-tight">
                CRM Data Sync
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: 24/7 Live Intake Engine Visual Proof */}
        <div className="lg:col-span-5 w-full">
          <div className="bg-[#12121A] border border-white/[0.1] rounded-2xl p-5 sm:p-6 shadow-2xl relative">
            
            {/* Live Operational Status Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6FF3D] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C6FF3D]" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F2F2F5]">
                  LIVE INTAKE ENGINE
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-[#8E8AA0] border border-white/[0.08]">
                24/7 ACTIVE
              </span>
            </div>

            {/* Simulated Live Interactions Flow */}
            <div className="space-y-3">
              
              {/* Event 1: Inbound Voice Call Answered */}
              <div className="p-3.5 rounded-xl bg-[#181824] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F2F2F5]">
                    <div className="p-1 rounded bg-[#C6FF3D]/10 text-[#C6FF3D]">
                      <PhoneCall className="w-3.5 h-3.5" />
                    </div>
                    <span>Phone Inbound · 03:14 AM</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#C6FF3D] bg-[#C6FF3D]/10 px-2 py-0.5 rounded">
                    Answered (240ms)
                  </span>
                </div>
                <p className="text-xs text-[#8E8AA0] pl-6 italic">
                  &ldquo;Caller asked about pricing, pre-qualified for Enterprise, transferred summary to sales calendar.&rdquo;
                </p>
              </div>

              {/* Event 2: WhatsApp Lead Auto-Booked */}
              <div className="p-3.5 rounded-xl bg-[#181824] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F2F2F5]">
                    <div className="p-1 rounded bg-emerald-500/10 text-emerald-400">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </div>
                    <span>WhatsApp Inquiry · 03:15 AM</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    Booked Slot
                  </span>
                </div>
                <p className="text-xs text-[#8E8AA0] pl-6">
                  Direct slot confirmed: Tuesday at 10:00 AM. Calendar invite and WhatsApp reminder sent.
                </p>
              </div>

              {/* Event 3: Instant CRM Sync */}
              <div className="p-3.5 rounded-xl bg-[#181824] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F2F2F5]">
                    <div className="p-1 rounded bg-blue-500/10 text-blue-400">
                      <CalendarCheck2 className="w-3.5 h-3.5" />
                    </div>
                    <span>CRM Auto-Sync · 03:15 AM</span>
                  </div>
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                    Synced
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#8E8AA0] pl-6 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C6FF3D]" />
                  <span>Contact score: 94/100 · High Intent</span>
                </div>
              </div>

            </div>

            {/* Bottom Security Assurance Tag */}
            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#625E75]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8E8AA0]" />
                Privacy-First & Encrypted Intake
              </span>
              <span className="text-[#C6FF3D]">100% Automated</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
