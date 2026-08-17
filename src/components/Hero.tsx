"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  PhoneCall, 
  MessageSquare, 
  Database, 
  Building2, 
  Stethoscope, 
  Scale, 
  Briefcase, 
  ShoppingBag, 
  Cpu 
} from "lucide-react";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"voice" | "whatsapp" | "crm">("voice");
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);

  const systemsBuiltFor = [
    { name: "Healthcare & Clinics", icon: Stethoscope },
    { name: "Commercial & Real Estate", icon: Building2 },
    { name: "Litigation & Law Firms", icon: Scale },
    { name: "Coaches & Consultants", icon: Briefcase },
    { name: "D2C & Retail Brands", icon: ShoppingBag },
    { name: "B2B SaaS & Tech", icon: Cpu },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev === "voice" ? "whatsapp" : prev === "whatsapp" ? "crm" : "voice"));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[92vh] pt-32 sm:pt-40 pb-20 px-4 flex flex-col justify-center bg-transparent overflow-hidden">
      
      <div className="max-w-[1024px] mx-auto w-full flex flex-col items-center text-center relative z-10 space-y-8">
        
        {/* Apple Keynote Eyebrow in Desert Gold */}
        <div className="eyebrow-tag">
          <span>Zenvix Autonomous Systems</span>
        </div>

        {/* Apple Pro Display Headline */}
        <div className="space-y-4 max-w-4xl">
          <h1 className="heading-hero text-[#FAF7F2]">
            Systems That Outperform.{" "}
            <span className="block text-[#A89F91]">
              Your business is leaking revenue. We seal it.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lead max-w-2xl mx-auto text-[#A89F91]">
            Autonomous AI voice agents, WhatsApp intake pipelines, and custom web solutions — engineered around your business outcomes.
          </p>
        </div>

        {/* Apple CTAs: Primary Desert Gold Pill + Secondary Chevron Link */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
          <Link
            href="/contact#audit"
            className="btn-primary font-semibold text-sm px-6 py-2.5"
          >
            Book a Free 15-Min Audit
          </Link>

          <button
            onClick={() => {
              setActiveTab("voice");
              setIsPlayingAudio(!isPlayingAudio);
            }}
            className="apple-link text-sm cursor-pointer"
          >
            <span>{isPlayingAudio ? "Pause live voice demo" : "Listen to live voice demo"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Apple Pro Hardware / Interface Stage Tile */}
        <div className="w-full max-w-3xl pt-8">
          <div className="apple-card p-6 sm:p-8 space-y-6 text-left shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
            
            {/* Top Bar with Segmented Control */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5C590] animate-pulse shadow-[0_0_8px_#E5C590]" />
                <span className="text-[12px] font-medium text-[#FAF7F2]">
                  Autonomous Intake Engine
                </span>
              </div>

              {/* Segmented Control */}
              <div className="flex items-center bg-[#080706] p-0.5 rounded-lg border border-white/[0.08]">
                <button
                  onClick={() => setActiveTab("voice")}
                  className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all cursor-pointer ${
                    activeTab === "voice"
                      ? "bg-[#26221E] text-[#E5C590] shadow-sm font-semibold"
                      : "text-[#A89F91] hover:text-[#FAF7F2]"
                  }`}
                >
                  Voice AI
                </button>
                <button
                  onClick={() => setActiveTab("whatsapp")}
                  className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all cursor-pointer ${
                    activeTab === "whatsapp"
                      ? "bg-[#26221E] text-[#E5C590] shadow-sm font-semibold"
                      : "text-[#A89F91] hover:text-[#FAF7F2]"
                  }`}
                >
                  WhatsApp
                </button>
                <button
                  onClick={() => setActiveTab("crm")}
                  className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all cursor-pointer ${
                    activeTab === "crm"
                      ? "bg-[#26221E] text-[#E5C590] shadow-sm font-semibold"
                      : "text-[#A89F91] hover:text-[#FAF7F2]"
                  }`}
                >
                  CRM Sync
                </button>
              </div>
            </div>

            {/* TAB 1: Voice AI Active Simulation */}
            {activeTab === "voice" && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#E5C590]/15 flex items-center justify-center text-[#E5C590]">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#FAF7F2]">Inbound Patient Triage</div>
                      <div className="text-xs text-[#A89F91]">Latency: &lt;240ms · Surgical Eye Clinic</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#E5C590] bg-[#E5C590]/10 px-2.5 py-1 rounded-full font-semibold">
                    Active Call
                  </span>
                </div>

                {/* Audio Wave in Warm Amber Gold */}
                <div className="p-3 rounded-xl bg-[#080706] border border-white/[0.06] flex items-center gap-3">
                  <div className="flex-1 flex items-center gap-1.5 h-5">
                    {[30, 60, 90, 45, 20, 75, 100, 55, 35, 80, 65, 30, 55, 90, 70, 40, 85, 60, 30, 75, 45, 65].map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 bg-[#E5C590] rounded-full transition-all duration-300"
                        style={{ 
                          height: isPlayingAudio ? `${h}%` : "15%",
                          opacity: isPlayingAudio ? 0.9 : 0.25
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#A89F91] shrink-0 font-medium">
                    Neural Audio
                  </span>
                </div>

                {/* Chat Bubbles */}
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-[#1C1916] text-[#FAF7F2] max-w-[85%] rounded-tl-sm">
                    <span className="text-[#A89F91] text-[10px] block mb-0.5">Caller</span>
                    &ldquo;Hi, I need an urgent consultation for LASIK eye surgery this Friday afternoon.&rdquo;
                  </div>
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-[#E5C590] to-[#F59E0B] text-[#080706] font-medium ml-auto max-w-[85%] rounded-tr-sm">
                    <span className="text-[#080706]/80 text-[10px] block mb-0.5 font-bold">Zenvix Voice Receptionist</span>
                    &ldquo;Certainly! We have openings with Dr. Sharma on Friday at 2:00 PM and 4:30 PM. I have verified your insurance details and locked 2:00 PM for you.&rdquo;
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: WhatsApp Cloud Intake */}
            {activeTab === "whatsapp" && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#FAF7F2]">WhatsApp Verified Business Desk</div>
                      <div className="text-xs text-[#A89F91]">Meta Cloud API · 12s Response</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">
                    Confirmed
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-[#1C1916] text-[#FAF7F2] max-w-[85%] rounded-tl-sm">
                    <span className="text-[#A89F91] text-[10px] block mb-0.5">03:15 AM · Inbound Buyer</span>
                    &ldquo;Can I tour the luxury 4-bedroom villa on Sunset Blvd this Saturday morning?&rdquo;
                  </div>
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-[#E5C590] to-[#F59E0B] text-[#080706] font-medium ml-auto max-w-[85%] rounded-tr-sm">
                    <span className="text-[#080706]/80 text-[10px] block mb-0.5 font-bold">03:15 AM · Automated Assistant</span>
                    &ldquo;Saturday 11:00 AM private tour confirmed. I have verified your pre-approval criteria and sent the brochure to your email.&rdquo;
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: CRM Webhooks */}
            {activeTab === "crm" && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#E5C590]/20 flex items-center justify-center text-[#E5C590]">
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#FAF7F2]">Salesforce & HubSpot Connector</div>
                      <div className="text-xs text-[#A89F91]">Zero-Data-Entry Bidirectional Sync</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">
                    200 OK (84ms)
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#080706] border border-white/[0.06] text-xs font-mono space-y-1.5 text-[#A89F91]">
                  <div className="text-[#FAF7F2]">Lead Record: Commercial Litigation Partner Consultation (₹2 Cr Claim)</div>
                  <div>Sync Actions: Calendar Slot Locked • SMS Invite Sent • Senior Partner Alerted</div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Minimalist Industry Badges */}
        <div className="pt-10 w-full">
          <div className="text-xs text-[#A89F91] mb-4">
            Engineered for high-stakes business operations
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {systemsBuiltFor.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141210] border border-white/[0.06] text-xs text-[#A89F91] hover:text-[#FAF7F2] hover:border-[#E5C590]/30 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#E5C590]" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
