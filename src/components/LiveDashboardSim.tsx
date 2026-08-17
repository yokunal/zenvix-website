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
    <section className="py-24 sm:py-28 px-4 relative bg-transparent border-y border-white/[0.08]">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <Activity className="w-3.5 h-3.5 text-[#00F0FF] animate-pulse" />
            <span>EXECUTIVE PRODUCT SHOWCASE</span>
          </div>
          <h2 className="heading-section text-[#F8FAFC]">
            See What Your Automation <span className="gradient-text-cyan">Is Doing</span>
          </h2>
          <p className="text-lead text-[#94A3B8]">
            Full visibility into every automated conversation, qualified prospect, appointment booked, and revenue opportunity captured in real time.
          </p>
        </div>

        {/* REAL SAAS PRODUCT DASHBOARD FRAME */}
        <div className="double-bezel shadow-2xl">
          <div className="double-bezel-inner p-5 sm:p-8 space-y-7">
            
            {/* SaaS Window Chrome / Titlebar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="h-4 w-[1px] bg-white/[0.12] mx-1" />
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span className="text-xs font-mono font-bold text-[#F8FAFC]">
                    zenvix.cloud / telemetry-console
                  </span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] font-mono font-bold">
                    ● 100% OPERATIONAL
                  </span>
                </div>
              </div>

              {/* Time Filter Pills */}
              <div className="flex items-center gap-1 bg-[#06080F] p-1 rounded-full border border-white/[0.08] text-xs font-mono">
                {["Last 24 Hours", "Last 7 Days", "Last 30 Days"].map((range) => (
                  <button
                    key={range}
                    onClick={() => setActiveRange(range)}
                    className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                      activeRange === range
                        ? "bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#06080F] font-bold shadow-sm"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* 6 CORE TELEMETRY METRIC TILES */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
              
              {/* 1. Conversations */}
              <div className="p-4 rounded-xl bg-[#090C16] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#94A3B8]">Conversations</span>
                  <Bot className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC] font-mono tracking-tight">
                  {formatNumber(stats.conversations)}
                </div>
                <div className="text-[9.5px] text-[#00F0FF] font-mono flex items-center gap-0.5 font-bold">
                  <ArrowUpRight className="w-2.5 h-2.5" /> +18% volume
                </div>
              </div>

              {/* 2. Leads */}
              <div className="p-4 rounded-xl bg-[#090C16] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#94A3B8]">Leads Qualified</span>
                  <Users className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC] font-mono tracking-tight">
                  {formatNumber(stats.leads)}
                </div>
                <div className="text-[9.5px] text-[#00F0FF] font-mono flex items-center gap-0.5 font-bold">
                  <ArrowUpRight className="w-2.5 h-2.5" /> 99.2% accuracy
                </div>
              </div>

              {/* 3. Appointments */}
              <div className="p-4 rounded-xl bg-[#090C16] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#94A3B8]">Appointments</span>
                  <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC] font-mono tracking-tight">
                  {formatNumber(stats.appointments)}
                </div>
                <div className="text-[9.5px] text-emerald-400 font-mono flex items-center gap-0.5 font-bold">
                  <CheckCircle2 className="w-2.5 h-2.5" /> 0 double-books
                </div>
              </div>

              {/* 4. Conversion Rate */}
              <div className="p-4 rounded-xl bg-[#090C16] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#94A3B8]">Conversion Rate</span>
                  <TrendingUp className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC] font-mono tracking-tight">
                  {stats.conversionRate}%
                </div>
                <div className="text-[9.5px] text-[#00F0FF] font-mono flex items-center gap-0.5 font-bold">
                  <ArrowUpRight className="w-2.5 h-2.5" /> +9.4% lift
                </div>
              </div>

              {/* 5. Response Performance */}
              <div className="p-4 rounded-xl bg-[#090C16] border border-white/[0.06] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#94A3B8]">Avg Response</span>
                  <Clock className="w-3.5 h-3.5 text-[#00F0FF]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC] font-mono tracking-tight">
                  {stats.avgResponseTime}s
                </div>
                <div className="text-[9.5px] text-emerald-400 font-mono flex items-center gap-0.5 font-bold">
                  <Zap className="w-2.5 h-2.5" /> Sub-15s SLA
                </div>
              </div>

              {/* 6. Revenue Tracked */}
              <div className="p-4 rounded-xl bg-[#10172A] text-white border border-[#00F0FF]/30 space-y-1.5 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#94A3B8]">Revenue Won</span>
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#00F0FF] font-mono tracking-tight">
                  ₹{formatINR(stats.revenueTracked)}
                </div>
                <div className="text-[9.5px] text-[#00F0FF]/90 font-mono flex items-center gap-0.5 font-semibold">
                  Attributed Pipeline
                </div>
              </div>

            </div>

            {/* LIVE ACTIVITY FEED & CHANNEL HEALTH */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Live Activity Stream */}
              <div className="lg:col-span-8 bg-[#090C16] p-5 rounded-2xl border border-white/[0.06] space-y-3.5 shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
                    <h4 className="text-xs font-mono text-[#F8FAFC] uppercase tracking-wider font-bold">
                      Live System Activity Stream
                    </h4>
                  </div>
                  <span className="text-[10px] text-[#64748B] font-mono font-medium">
                    Auto-Updating Real-Time Log
                  </span>
                </div>

                <div className="space-y-2">
                  {liveFeed.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-[#101524] border border-white/[0.05] hover:border-[#00F0FF]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[#94A3B8] shrink-0">
                          {item.channel}
                        </span>
                        <span className="text-[#F8FAFC] font-bold text-[10px] shrink-0">
                          {item.type}
                        </span>
                        <span className="text-[#94A3B8] truncate">{item.desc}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-[10px] shrink-0">
                        <span className="text-[#64748B]">{item.time}</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-bold">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Health & Fleet Status */}
              <div className="lg:col-span-4 bg-[#090C16] p-5 rounded-2xl border border-white/[0.06] space-y-4 shadow-inner flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-3">
                    <h4 className="text-xs font-mono text-[#F8FAFC] uppercase tracking-wider font-bold flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00F0FF]" />
                      <span>Agent Fleet Health</span>
                    </h4>
                    <span className="text-[10px] font-mono text-[#00F0FF] font-bold">
                      99.98% Uptime
                    </span>
                  </div>

                  <div className="space-y-3.5 font-mono text-xs">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-[#94A3B8]">WhatsApp Cloud API</span>
                        <span className="text-emerald-400 font-bold">100% Operational</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#161D31] rounded-full overflow-hidden">
                        <div className="w-full h-full bg-[#00F0FF] rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-[#94A3B8]">Voice AI Telephony</span>
                        <span className="text-emerald-400 font-bold">&lt;280ms Latency</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#161D31] rounded-full overflow-hidden">
                        <div className="w-[96%] h-full bg-[#00F0FF] rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-[#94A3B8]">CRM Webhook Sync</span>
                        <span className="text-emerald-400 font-bold">0 Failed Payloads</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#161D31] rounded-full overflow-hidden">
                        <div className="w-full h-full bg-[#00F0FF] rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#101524] border border-white/[0.06] text-[10px] font-mono text-[#94A3B8] flex items-center justify-between">
                  <span>Privacy-First Architecture</span>
                  <span className="text-[#00F0FF] font-bold">Encrypted End-to-End</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
