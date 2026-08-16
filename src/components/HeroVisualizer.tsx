"use client";

import React, { useState, useEffect } from "react";
import { 
  MessageSquare, 
  Globe, 
  PhoneCall, 
  Bot, 
  Calendar, 
  CheckCircle2, 
  Database, 
  TrendingUp, 
  DollarSign
} from "lucide-react";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function HeroVisualizer() {
  const [activeScenario, setActiveScenario] = useState(0);

  const scenarios = [
    {
      id: "whatsapp",
      name: "WhatsApp",
      channel: "WhatsApp Inquiry",
      channelIcon: MessageSquare,
      channelColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
      inquiry: "“Hi, I need an urgent consultation for LASIK eye surgery this Friday.”",
      industry: "Healthcare Clinic",
      qualification: "Qualified • High-Priority Patient • Insurance Verified",
      action: "Booked Friday 2:30 PM with Dr. Sharma • EMR & SMS Dispatched",
      outcome: "+₹1,50,000 Revenue Secured",
    },
    {
      id: "website",
      name: "Website",
      channel: "Website Live Chat",
      channelIcon: Globe,
      channelColor: "text-blue-600 bg-blue-50 border-blue-200",
      inquiry: "“We are looking to retain commercial litigation counsel for a ₹2 Crore breach.”",
      industry: "Corporate Law Firm",
      qualification: "Score 98/100 • Senior Partner Tier • ₹2 Crore Claim",
      action: "Strategy Call Reserved • Salesforce CRM Lead Created Instantly",
      outcome: "+₹12,50,000 Retainer Pipeline",
    },
    {
      id: "phone",
      name: "Phone Voice",
      channel: "Phone Voice Call",
      channelIcon: PhoneCall,
      channelColor: "text-purple-600 bg-purple-50 border-purple-200",
      inquiry: "“I'd like to schedule a private tour of the Ocean Drive Villa this weekend.”",
      industry: "Luxury Real Estate",
      qualification: "Pre-Approved Buyer • ₹18 Crore Budget Verified",
      action: "Open House Locked Sat 11:00 AM • Property PDF Sent via SMS",
      outcome: "+₹36,00,000 Commission Tracked",
    },
    {
      id: "instagram",
      name: "Instagram",
      channel: "Instagram DM",
      channelIcon: InstagramIcon,
      channelColor: "text-pink-600 bg-pink-50 border-pink-200",
      inquiry: "“Hey! Saw your smile makeover reel. How soon can I get a consultation?”",
      industry: "Cosmetic Dental Clinic",
      qualification: "Qualified • High-Intent Prospect • Aesthetic Dental Tier",
      action: "Pricing Guide Dispatched • Saturday 4:00 PM Slot Confirmed",
      outcome: "+₹85,000 Treatment Booked",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScenario((prev) => (prev + 1) % scenarios.length);
    }, 4200);

    return () => clearInterval(timer);
  }, [scenarios.length]);

  const current = scenarios[activeScenario];
  const ChannelIcon = current.channelIcon;

  return (
    <div className="w-full relative select-none">
      {/* Outer Card Enclosure */}
      <div className="b2b-card p-5 sm:p-7 bg-white border-[#E5E8E2] shadow-xl rounded-2xl relative overflow-hidden">
        
        {/* Visualizer Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#EEF0EB]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A8D900] animate-pulse" />
            <span className="text-[11px] font-mono text-[#171A17] font-bold tracking-wider uppercase">
              LIVE AUTOMATION PIPELINE
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80 font-semibold">
            ● 24/7 Active Engine
          </span>
        </div>

        {/* ============================================================ */}
        {/* STAGE 1: INBOUND CHANNELS (Customer Enquiry) */}
        {/* ============================================================ */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#5F665F] font-semibold flex items-center gap-1.5">
              <span>01</span>
              <span>•</span>
              <span>CUSTOMER ENQUIRY CHANNELS</span>
            </span>
            <span className="text-[10px] font-mono text-[#858B85]">Zero Queue Time</span>
          </div>

          {/* 4 Interactive Channel Buttons */}
          <div className="grid grid-cols-4 gap-2">
            {scenarios.map((sc, idx) => {
              const Icon = sc.channelIcon;
              const isActive = activeScenario === idx;
              return (
                <button
                  key={sc.id}
                  onClick={() => setActiveScenario(idx)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#F7F8F5] border-[#171A17] ring-1 ring-[#171A17] shadow-xs text-[#171A17]"
                      : "bg-white border-[#EEF0EB] text-[#5F665F] hover:border-[#D0D5CC] hover:bg-[#F7F8F5]/60"
                  }`}
                  aria-label={`Select ${sc.name} simulation`}
                >
                  <Icon className={`w-4 h-4 ${
                    idx === 0 ? "text-emerald-600" :
                    idx === 1 ? "text-blue-600" :
                    idx === 2 ? "text-purple-600" :
                    "text-pink-600"
                  }`} />
                  <span className={`text-[10px] font-mono ${isActive ? "font-bold text-[#171A17]" : "font-medium text-[#5F665F]"}`}>
                    {sc.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Simulated Inquiry Speech Bubble */}
          <div className="p-3 bg-[#F7F8F5] border border-[#E5E8E2] rounded-xl flex items-start gap-2.5 shadow-2xs mt-2">
            <div className={`p-1.5 rounded-lg border shrink-0 ${current.channelColor}`}>
              <ChannelIcon className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[10px] font-mono font-bold text-[#171A17]">{current.channel}</span>
                <span className="text-[9px] font-mono text-[#858B85] bg-white px-2 py-0.5 rounded border border-[#EEF0EB]">
                  {current.industry}
                </span>
              </div>
              <p className="text-xs text-[#171A17] font-medium leading-snug">{current.inquiry}</p>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* CONNECTOR 1: Flow to AI Core */}
        {/* ============================================================ */}
        <div className="flex items-center justify-center my-2 relative">
          <div className="h-5 w-[1.5px] bg-[#D0D5CC] relative">
            <div className="absolute top-0 left-[-3px] w-2 h-2 rounded-full bg-[#C8FF00] border border-[#A8D900] animate-bounce" />
          </div>
        </div>

        {/* ============================================================ */}
        {/* STAGE 2: ZENVIX AI AGENT CORE */}
        {/* ============================================================ */}
        <div className="bg-[#171A17] text-white p-4 rounded-xl shadow-md border border-[#2A302A] relative overflow-hidden">
          {/* Subtle Ambient Glow inside core */}
          <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-[#C8FF00]/15 rounded-full blur-xl pointer-events-none" />

          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-[#C8FF00] text-[#111111] flex items-center justify-center font-bold shadow-xs">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
                  <span>ZENVIX AI AGENT</span>
                  <span className="text-[9px] font-mono font-normal px-1.5 py-0.2 bg-[#2A302A] text-[#C8FF00] rounded">
                    AUTONOMOUS
                  </span>
                </h4>
              </div>
            </div>
            <span className="text-[10px] font-mono text-[#A8D900] font-semibold">
              &lt;15s Response
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="bg-[#242A24] p-2 rounded-lg border border-[#343D34]">
              <span className="text-[#858B85] text-[9px] block uppercase font-semibold">QUALIFICATION</span>
              <span className="text-emerald-400 font-bold text-[10px] truncate block">{current.qualification}</span>
            </div>
            <div className="bg-[#242A24] p-2 rounded-lg border border-[#343D34]">
              <span className="text-[#858B85] text-[9px] block uppercase font-semibold">ACTION DISPATCH</span>
              <span className="text-white font-medium text-[10px] truncate block">{current.action}</span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* CONNECTOR 2: Flow to Business Outcomes */}
        {/* ============================================================ */}
        <div className="flex items-center justify-center my-2 relative">
          <div className="h-5 w-[1.5px] bg-[#D0D5CC] relative">
            <div className="absolute top-0 left-[-3px] w-2 h-2 rounded-full bg-[#C8FF00] border border-[#A8D900] animate-bounce delay-150" />
          </div>
        </div>

        {/* ============================================================ */}
        {/* STAGE 3: BUSINESS OUTCOMES (More Leads & Revenue) */}
        {/* ============================================================ */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#5F665F] font-semibold flex items-center gap-1.5">
              <span>03</span>
              <span>•</span>
              <span>MEASURABLE BUSINESS OUTCOME</span>
            </span>
            <span className="text-[10px] font-mono text-emerald-700 font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {current.outcome}
            </span>
          </div>

          {/* 4 Outcome Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-left">
            <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-[10px] font-bold font-mono truncate">Lead Qualified</span>
            </div>
            <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-[10px] font-bold font-mono truncate">Booking Locked</span>
            </div>
            <div className="p-2 rounded-lg bg-[#F7F8F5] border border-[#E5E8E2] text-[#171A17] flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#5F665F] shrink-0" />
              <span className="text-[10px] font-bold font-mono truncate">CRM Updated</span>
            </div>
            <div className="p-2 rounded-lg bg-[#C8FF00]/30 border border-[#A8D900] text-[#111111] flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-[#171A17] shrink-0" />
              <span className="text-[10px] font-bold font-mono truncate">Revenue Won</span>
            </div>
          </div>
        </div>

        {/* Footer Scenario Indicator Switcher */}
        <div className="mt-4 pt-3 border-t border-[#EEF0EB] flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#858B85]">
            Simulation {activeScenario + 1} of {scenarios.length}
          </span>
          <div className="flex items-center gap-1.5">
            {scenarios.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveScenario(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeScenario === i ? "w-6 bg-[#171A17]" : "w-2 bg-[#D0D5CC] hover:bg-[#858B85]"
                }`}
                aria-label={`Switch to simulation scenario ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
