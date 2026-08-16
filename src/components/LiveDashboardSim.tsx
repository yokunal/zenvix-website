"use client";

import React, { useState, useEffect } from "react";
import { 
  Activity, 
  Bot, 
  Users, 
  Calendar, 
  Zap, 
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Globe
} from "lucide-react";

export function LiveDashboardSim() {
  const [stats, setStats] = useState({
    conversations: 1248,
    leads: 214,
    appointments: 56,
    conversionRate: 24.8,
    avgResponseTime: 12.4,
    revenueTracked: 6850000,
  });

  const [activeRange, setActiveRange] = useState("Last 24 Hours");

  const formatNumber = (n: number) => n.toLocaleString("en-IN");
  const formatINR = (n: number) => n.toLocaleString("en-IN");

  const [liveFeed, setLiveFeed] = useState([
    { id: 1, time: "Just now", channel: "WhatsApp", type: "APPOINTMENT BOOKED", desc: "Patient #9021 booked Fri 2:30 PM (LASIK Pre-Assessment)", status: "Success" },
    { id: 2, time: "1 min ago", channel: "Web Chat", type: "LEAD QUALIFIED", desc: "Commercial deal (₹2 Cr breach) auto-routed to Senior Partner", status: "Qualified" },
    { id: 3, time: "3 mins ago", channel: "Salesforce", type: "CRM SYNCED", desc: "Salesforce Lead Record #LD-4491 created via Webhook", status: "Synced" },
    { id: 4, time: "5 mins ago", channel: "Phone Voice", type: "CALL TRIAGED", desc: "Inbound phone call answered & SMS pre-visit link sent", status: "Resolved" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        conversations: prev.conversations + 1,
        leads: prev.leads + (Math.random() > 0.6 ? 1 : 0),
        appointments: prev.appointments + (Math.random() > 0.8 ? 1 : 0),
        conversionRate: Number((prev.conversionRate + (Math.random() * 0.1 - 0.05)).toFixed(1)),
        avgResponseTime: Number((prev.avgResponseTime + (Math.random() * 0.2 - 0.1)).toFixed(1)),
        revenueTracked: prev.revenueTracked + (Math.random() > 0.8 ? 50000 : 0),
      }));

      const newEvents = [
        { channel: "WhatsApp", type: "LEAD QUALIFIED", desc: "Inbound WhatsApp inquiry pre-screened & qualified", status: "Qualified" },
        { channel: "Calendar", type: "APPOINTMENT BOOKED", desc: "Calendar availability verified & confirmation SMS sent", status: "Success" },
        { channel: "EMR Sync", type: "CRM SYNCED", desc: "EMR patient intake record updated in real time", status: "Synced" },
        { channel: "Phone Voice", type: "CALL TRIAGED", desc: "AI voice receptionist call completed with zero wait time", status: "Resolved" },
      ];
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];

      setLiveFeed((prev) => [
        {
          id: Date.now(),
          time: "Just now",
          channel: randomEvent.channel,
          type: randomEvent.type,
          desc: randomEvent.desc,
          status: randomEvent.status,
        },
        ...prev.slice(0, 4),
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 sm:py-28 px-4 relative bg-white border-y border-[#E5E8E2]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8F5] border border-[#E5E8E2] text-[#171A17] text-xs font-mono font-semibold tracking-wide shadow-xs">
            <Activity className="w-3.5 h-3.5 text-[#171A17] animate-pulse" />
            <span>EXECUTIVE PRODUCT SHOWCASE</span>
          </div>
          <h2 className="heading-section text-[#171A17]">
            See What Your Automation <span className="relative inline-block px-1"><span className="editorial-italic font-normal">Is Doing</span><span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#C8FF00]/60 -z-10 rounded-xs" /></span>
          </h2>
          <p className="text-lead text-[#5F665F]">
            Full visibility into every automated conversation, qualified prospect, appointment booked, and revenue dollar captured.
          </p>
        </div>

        {/* ============================================================ */}
        {/* REAL SAAS PRODUCT DASHBOARD FRAME */}
        {/* ============================================================ */}
        <div className="b2b-card bg-[#F7F8F5] p-5 sm:p-8 space-y-7 border-[#E5E8E2] rounded-3xl shadow-lg relative overflow-hidden">
          
          {/* SaaS Window Chrome / Titlebar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EEF0EB]">
            <div className="flex items-center gap-3">
              {/* Window Dots */}
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400/80 border border-red-500/40" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80 border border-amber-500/40" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80 border border-emerald-500/40" />
              </div>
              <div className="h-4 w-[1px] bg-[#D0D5CC] mx-1" />
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#858B85]" />
                <span className="text-xs font-mono font-bold text-[#171A17]">
                  zenvix.cloud / telemetry-console
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono font-semibold">
                  ● 100% OPERATIONAL
                </span>
              </div>
            </div>

            {/* Time Filter Pills */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#EEF0EB] text-xs font-mono shadow-2xs">
              {["Last 24 Hours", "Last 7 Days", "Last 30 Days"].map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    activeRange === range
                      ? "bg-[#171A17] text-white font-bold shadow-2xs"
                      : "text-[#5F665F] hover:text-[#171A17]"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* ============================================================ */}
          {/* 6 CORE TELEMETRY METRIC TILES */}
          {/* ============================================================ */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            
            {/* 1. Conversations */}
            <div className="p-4 rounded-xl bg-white border border-[#EEF0EB] space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#5F665F]">Conversations</span>
                <Bot className="w-3.5 h-3.5 text-[#171A17]" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#171A17] font-mono tracking-tight">
                {formatNumber(stats.conversations)}
              </div>
              <div className="text-[9px] text-emerald-700 font-mono flex items-center gap-0.5 font-semibold">
                <ArrowUpRight className="w-2.5 h-2.5" /> +18% volume
              </div>
            </div>

            {/* 2. Leads */}
            <div className="p-4 rounded-xl bg-white border border-[#EEF0EB] space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#5F665F]">Leads Qualified</span>
                <Users className="w-3.5 h-3.5 text-[#171A17]" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#171A17] font-mono tracking-tight">
                {formatNumber(stats.leads)}
              </div>
              <div className="text-[9px] text-emerald-700 font-mono flex items-center gap-0.5 font-semibold">
                <ArrowUpRight className="w-2.5 h-2.5" /> 99.2% accuracy
              </div>
            </div>

            {/* 3. Appointments */}
            <div className="p-4 rounded-xl bg-white border border-[#EEF0EB] space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#5F665F]">Appointments</span>
                <Calendar className="w-3.5 h-3.5 text-[#171A17]" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#171A17] font-mono tracking-tight">
                {formatNumber(stats.appointments)}
              </div>
              <div className="text-[9px] text-emerald-700 font-mono flex items-center gap-0.5 font-semibold">
                <CheckCircle2 className="w-2.5 h-2.5" /> 0 double-books
              </div>
            </div>

            {/* 4. Conversion Rate */}
            <div className="p-4 rounded-xl bg-white border border-[#EEF0EB] space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#5F665F]">Conversion Rate</span>
                <TrendingUp className="w-3.5 h-3.5 text-[#171A17]" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#171A17] font-mono tracking-tight">
                {stats.conversionRate}%
              </div>
              <div className="text-[9px] text-emerald-700 font-mono flex items-center gap-0.5 font-semibold">
                <ArrowUpRight className="w-2.5 h-2.5" /> +9.4% vs baseline
              </div>
            </div>

            {/* 5. Response Performance */}
            <div className="p-4 rounded-xl bg-white border border-[#EEF0EB] space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#5F665F]">Avg Response</span>
                <Clock className="w-3.5 h-3.5 text-[#171A17]" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#171A17] font-mono tracking-tight">
                {stats.avgResponseTime}s
              </div>
              <div className="text-[9px] text-emerald-700 font-mono flex items-center gap-0.5 font-semibold">
                <Zap className="w-2.5 h-2.5" /> Sub-15s SLA
              </div>
            </div>

            {/* 6. Revenue Tracked */}
            <div className="p-4 rounded-xl bg-[#171A17] text-white border border-[#2A302A] space-y-1.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#858B85]">Revenue Won</span>
                <span className="w-2 h-2 rounded-full bg-[#C8FF00] animate-pulse" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-[#C8FF00] font-mono tracking-tight">
                ₹{formatINR(stats.revenueTracked)}
              </div>
              <div className="text-[9px] text-[#A8D900] font-mono flex items-center gap-0.5 font-semibold">
                Attributed Deals
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* LIVE ACTIVITY FEED & CHANNEL HEALTH */}
          {/* ============================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Live Activity Stream (8 Cols) */}
            <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-[#EEF0EB] space-y-3.5 shadow-2xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#EEF0EB]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <h4 className="text-xs font-mono text-[#171A17] uppercase tracking-wider font-bold">
                    Live System Activity Stream
                  </h4>
                </div>
                <span className="text-[10px] text-[#858B85] font-mono font-medium">
                  Auto-Updating Log
                </span>
              </div>

              <div className="space-y-2">
                {liveFeed.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-[#F7F8F5] border border-[#EEF0EB] hover:bg-white hover:border-[#D0D5CC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono transition-all shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white border border-[#E5E8E2] text-[#5F665F] shrink-0">
                        {item.channel}
                      </span>
                      <span className="text-[#171A17] font-bold text-[10px] shrink-0">
                        {item.type}
                      </span>
                      <span className="text-[#5F665F] truncate">{item.desc}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[10px] shrink-0">
                      <span className="text-[#858B85]">{item.time}</span>
                      <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Health & Fleet Status (4 Cols) */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-[#EEF0EB] space-y-4 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#EEF0EB] mb-3">
                  <h4 className="text-xs font-mono text-[#171A17] uppercase tracking-wider font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Agent Fleet Health</span>
                  </h4>
                  <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                    99.98% Uptime
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#5F665F]">WhatsApp Automation API</span>
                      <span className="text-emerald-700 font-bold">100% Operational</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F7F8F5] rounded-full overflow-hidden">
                      <div className="w-full h-full bg-emerald-500 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#5F665F]">Voice AI Telephony Gateway</span>
                      <span className="text-emerald-700 font-bold">&lt;280ms Latency</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F7F8F5] rounded-full overflow-hidden">
                      <div className="w-[96%] h-full bg-[#C8FF00] rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#5F665F]">Salesforce / CRM Webhooks</span>
                      <span className="text-emerald-700 font-bold">0 Failed Payloads</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F7F8F5] rounded-full overflow-hidden">
                      <div className="w-full h-full bg-emerald-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#F7F8F5] border border-[#EEF0EB] text-[10px] font-mono text-[#5F665F] flex items-center justify-between">
                <span>Privacy-First Architecture</span>
                <span className="text-emerald-700 font-bold">Encrypted End-to-End</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
