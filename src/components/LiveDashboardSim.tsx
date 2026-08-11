"use client";

import React, { useState, useEffect } from "react";
import { 
  Activity, 
  Bot, 
  Users, 
  Calendar, 
  Zap, 
  ArrowUpRight
} from "lucide-react";

export function LiveDashboardSim() {
  const [stats, setStats] = useState({
    conversations: 1248,
    qualifiedLeads: 214,
    appointments: 56,
    automationRuns: 2890,
  });

  const [liveFeed, setLiveFeed] = useState([
    { id: 1, time: "Just now", type: "APPOINTMENT BOOKED", desc: "Patient #9021 booked Fri 2:30 PM (LASIK Pre-Assessment)", status: "Success" },
    { id: 2, time: "1 min ago", type: "LEAD QUALIFIED", desc: "Legal Client ($250k breach deal) auto-routed to Senior Partner", status: "Qualified" },
    { id: 3, time: "3 mins ago", type: "CRM SYNCED", desc: "Salesforce Lead Record #LD-4491 created via Webhook", status: "Synced" },
    { id: 4, time: "5 mins ago", type: "CALL TRIAGED", desc: "Inbound phone call answered & SMS pre-visit link sent", status: "Resolved" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        conversations: prev.conversations + 1,
        qualifiedLeads: prev.qualifiedLeads + (Math.random() > 0.6 ? 1 : 0),
        appointments: prev.appointments + (Math.random() > 0.8 ? 1 : 0),
        automationRuns: prev.automationRuns + Math.floor(Math.random() * 3) + 1,
      }));

      const newEvents = [
        "Inbound WhatsApp inquiry pre-screened & qualified",
        "Calendar availability verified & confirmation SMS sent",
        "EMR patient intake record updated in real time",
        "AI voice receptionist call completed with zero wait time",
      ];
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];

      setLiveFeed((prev) => [
        {
          id: Date.now(),
          time: "Just now",
          type: "TASK AUTOMATED",
          desc: randomEvent,
          status: "Success",
        },
        ...prev.slice(0, 4),
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-4 relative bg-[#090A08]">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#11130F] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Activity className="w-3.5 h-3.5 text-[#DFFF00] animate-pulse" />
            <span>OPERATIONAL PERFORMANCE & PROOF</span>
          </div>
          <h2 className="heading-section text-[#F5F5F0]">
            See What Your Automation <span className="text-[#DFFF00]">Is Doing</span>
          </h2>
          <p className="text-lead text-[#969A8C]">
            Track automated conversations, qualified inquiries, and appointment bookings in real time across all customer touchpoints.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="b2b-card bg-[#11130F] p-6 sm:p-8 space-y-8 border-[#22251E]">
          
          {/* Top Bar: Fleet Status */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#22251E]">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#969A8C] block mb-1 font-semibold">
                SYSTEM STATUS
              </span>
              <h3 className="text-lg font-bold text-[#F5F5F0] flex items-center gap-2">
                <span>Zenvix Automation Engine</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00] font-mono font-semibold">
                  ● 100% OPERATIONAL
                </span>
              </h3>
            </div>

            {/* Active System Status Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {[
                { name: "Patient Intake Agent", status: "Active" },
                { name: "Legal Qualification Agent", status: "Active" },
                { name: "Calendar Dispatch Agent", status: "Active" },
                { name: "AI Voice Receptionist", status: "Active" },
              ].map((ag, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#161914] border border-[#22251E] text-[#F5F5F0]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#DFFF00] animate-ping" />
                  <span>{ag.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics Counters Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="p-5 rounded-xl bg-[#161914] border border-[#22251E] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#969A8C]">Conversations Handled</span>
                <Bot className="w-4 h-4 text-[#DFFF00]" />
              </div>
              <div className="text-3xl font-bold text-[#F5F5F0] font-mono tracking-tight">
                {stats.conversations.toLocaleString()}
              </div>
              <div className="text-[10px] text-[#DFFF00] font-mono flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +18% vs last week
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#161914] border border-[#22251E] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#969A8C]">Leads Qualified</span>
                <Users className="w-4 h-4 text-[#DFFF00]" />
              </div>
              <div className="text-3xl font-bold text-[#F5F5F0] font-mono tracking-tight">
                {stats.qualifiedLeads.toLocaleString()}
              </div>
              <div className="text-[10px] text-[#DFFF00] font-mono flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> 99.2% Intent Accuracy
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#161914] border border-[#22251E] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#969A8C]">Appointments Booked</span>
                <Calendar className="w-4 h-4 text-[#DFFF00]" />
              </div>
              <div className="text-3xl font-bold text-[#F5F5F0] font-mono tracking-tight">
                {stats.appointments.toLocaleString()}
              </div>
              <div className="text-[10px] text-[#DFFF00] font-mono flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> Zero Scheduling Errors
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#161914] border border-[#22251E] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#969A8C]">Tasks Automated</span>
                <Zap className="w-4 h-4 text-[#DFFF00]" />
              </div>
              <div className="text-3xl font-bold text-[#F5F5F0] font-mono tracking-tight">
                {stats.automationRuns.toLocaleString()}
              </div>
              <div className="text-[10px] text-[#DFFF00] font-mono flex items-center gap-1">
                <Activity className="w-3 h-3" /> Real-time Execution
              </div>
            </div>

          </div>

          {/* Live Activity Feed */}
          <div className="space-y-4 pt-4 border-t border-[#22251E]">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono text-[#DFFF00] uppercase tracking-wider font-bold">
                REAL-TIME ACTIVITY FEED
              </h4>
              <span className="text-[10px] text-[#969A8C] font-mono">
                LIVE LOG REFRESH
              </span>
            </div>

            <div className="space-y-2">
              {liveFeed.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-[#161914] border border-[#22251E] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#DFFF00] shrink-0" />
                    <span className="text-[#DFFF00] font-bold text-[11px] bg-[#DFFF00]/10 px-2 py-0.5 rounded border border-[#DFFF00]/30">
                      {item.type}
                    </span>
                    <span className="text-[#F5F5F0]">{item.desc}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-[#969A8C] shrink-0">
                    <span>{item.time}</span>
                    <span className="text-[#DFFF00] bg-[#DFFF00]/10 px-2 py-0.5 rounded border border-[#DFFF00]/30 font-semibold">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
