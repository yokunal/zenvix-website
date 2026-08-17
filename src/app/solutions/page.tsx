"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClosingCTA } from "@/components/ClosingCTA";
import { 
  Zap, 
  PhoneCall, 
  MessageSquare, 
  Target, 
  RotateCcw, 
  CalendarCheck, 
  Workflow, 
  Database, 
  BarChart3, 
  CheckCircle2, 
  ArrowUpRight, 
  Layers 
} from "lucide-react";

export function SolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Packaged Solutions" },
    { id: "inbound", label: "Inbound & Lead Capture" },
    { id: "qualification", label: "Qualification & Booking" },
    { id: "operations", label: "Operations & CRM Sync" },
  ];

  const solutions = [
    {
      id: "instant-lead-response",
      name: "Instant Website Lead Response",
      deliveryMechanism: "24/7 AI Web Receptionist",
      category: "inbound",
      categoryLabel: "Inbound Capture",
      problem: "Website visitors leave without booking when their questions aren't answered immediately.",
      icon: Zap,
      deliverables: [
        "Sub-15s response to every website enquiry 24/7",
        "Answers questions accurately from your business docs & FAQs",
        "Captures verified contact details & sends instant team alerts",
        "Human escalation & warm handoff rules",
      ],
      idealFor: "Clinics, real estate agencies, legal firms, & service businesses",
    },
    {
      id: "voice-ai-agent",
      name: "24/7 Phone Answering & Triage",
      deliveryMechanism: "Human-Grade Voice Receptionist",
      category: "inbound",
      categoryLabel: "Voice Desk",
      problem: "Valuable phone calls hit voicemail when staff are busy, in surgery, or out of office.",
      icon: PhoneCall,
      deliverables: [
        "Answers phone calls with human-grade speech (<300ms latency)",
        "Answers service queries, pricing, and operational hours",
        "Inbound triage & automated emergency escalation to staff",
        "Call transcription & summary logged directly into CRM",
      ],
      idealFor: "High-call-volume medical clinics, law firms, & dealerships",
    },
    {
      id: "whatsapp-automation",
      name: "WhatsApp Booking & Intake Desk",
      deliveryMechanism: "Official Meta Cloud API",
      category: "inbound",
      categoryLabel: "Meta API",
      problem: "Inquiries sitting in WhatsApp messages without structured booking or timely replies.",
      icon: MessageSquare,
      deliverables: [
        "Official Meta Green Tick verification assistance",
        "Interactive button menus & instant brochure dispatch",
        "24/7 automated replies on your verified business number",
        "2-way sync with your central team inbox",
      ],
      idealFor: "Real estate brokers, coaching institutes, & retail brands",
    },
    {
      id: "lead-qualification",
      name: "Automated Lead Pre-Screening",
      deliveryMechanism: "Intelligent Lead Scoring",
      category: "qualification",
      categoryLabel: "Qualification",
      problem: "Senior staff waste 20+ hours a month on consultations with unqualified leads.",
      icon: Target,
      deliverables: [
        "Pre-screens budget, location, urgency, and requirement",
        "Instant lead scoring (Hot, Warm, Non-Qualified)",
        "VIP lead priority WhatsApp / Slack team alerts",
        "Auto-tagging in Salesforce, HubSpot, or Zoho",
      ],
      idealFor: "Consultancies, litigation firms, & high-ticket B2B agencies",
    },
    {
      id: "followup-sequences",
      name: "Automated Re-Engagement Sequences",
      deliveryMechanism: "Multi-Channel Nurturing",
      category: "qualification",
      categoryLabel: "Follow-Up",
      problem: "Warm prospects go cold when busy teams forget to follow up consistently.",
      icon: RotateCcw,
      deliverables: [
        "Behavior-triggered multi-day WhatsApp & SMS follow-ups",
        "Personalized dynamic token insertion",
        "Automatic stop-on-reply logic",
        "Re-activation campaigns for old database leads",
      ],
      idealFor: "Any business with a 3+ day buying cycle",
    },
    {
      id: "calendar-booking",
      name: "Direct Appointment Booking",
      deliveryMechanism: "Calendar & EMR Slot Locking",
      category: "qualification",
      categoryLabel: "Booking Engine",
      problem: "Losing deals in endless back-and-forth scheduling emails and dealing with no-shows.",
      icon: CalendarCheck,
      deliverables: [
        "Google, Outlook, & Calendly 2-way sync",
        "Medical EMR / practice management integration",
        "Automated SMS/WhatsApp appointment reminders",
        "Reschedule & cancellation self-service flow",
      ],
      idealFor: "Doctors, attorneys, financial advisors, & consultants",
    },
    {
      id: "crm-sync",
      name: "Zero-Data-Entry CRM Sync",
      deliveryMechanism: "Salesforce, HubSpot & DB Sync",
      category: "operations",
      categoryLabel: "System Integration",
      problem: "Staff spend hours typing customer details into spreadsheets instead of serving clients.",
      icon: Database,
      deliverables: [
        "Zero-delay bidirectional data sync",
        "Automatic contact, deal, and activity creation",
        "Custom field mapping & data validation",
        "Webhook error catchers & failover retry queues",
      ],
      idealFor: "Companies using enterprise CRM infrastructure",
    },
    {
      id: "workflow-automation",
      name: "Custom Workflow & Webhook Pipelines",
      deliveryMechanism: "Custom Backend Engineering",
      category: "operations",
      categoryLabel: "Custom Engineering",
      problem: "Disjointed internal processes between payment gateways, invoicing, and team handoffs.",
      icon: Workflow,
      deliverables: [
        "Multi-step conditional logic branches",
        "Automated invoice and contract generation",
        "Payment link dispatch on qualification",
        "End-to-end audit logging & trace telemetry",
      ],
      idealFor: "Businesses with complex custom backend processes",
    },
    {
      id: "analytics-telemetry",
      name: "Real-Time Telemetry & ROI Dashboard",
      deliveryMechanism: "Executive Analytics Engine",
      category: "operations",
      categoryLabel: "Analytics Engine",
      problem: "Lack of visibility into inquiry response speed, conversion rates, and lost revenue.",
      icon: BarChart3,
      deliverables: [
        "Live conversation volume & response speed monitors",
        "Channel breakdown (WhatsApp vs Web vs Phone)",
        "Revenue attribution & conversion tracking",
        "Exportable CSV/PDF executive compliance reports",
      ],
      idealFor: "Founders, CMOs, & operations directors",
    },
  ];

  const filteredSolutions = selectedCategory === "all" 
    ? solutions 
    : solutions.filter((s) => s.category === selectedCategory);

  return (
    <main className="min-h-screen bg-transparent text-[#F8FAFC] pt-32 sm:pt-40 selection:bg-[#00F0FF] selection:text-[#06080F]">
      <Nav />

      {/* Page Hero */}
      <section className="px-4 py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <Layers className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>PACKAGED SOLUTIONS CATALOGUE</span>
          </div>

          <h1 className="heading-section text-[#F8FAFC]">
            Packaged Fixes for Your <span className="gradient-text-cyan">Customer Intake Bottlenecks</span>
          </h1>

          <p className="text-lead text-[#94A3B8] max-w-2xl mx-auto">
            Deploy an à la carte solution for your biggest operational leak, or integrate modular packages into a full-funnel autonomous system.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs font-bold px-4.5 py-2.5 rounded-full border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#06080F] border-[#00F0FF] shadow-md shadow-[#00F0FF]/20"
                    : "bg-[#0B0E19] text-[#94A3B8] border-white/[0.08] hover:text-white hover:border-white/[0.2]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Double-Bezel Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div key={sol.id} className="double-bezel">
                <div className="double-bezel-inner p-6 sm:p-7 flex flex-col justify-between h-full space-y-6">
                  
                  {/* Card Top: Icon & Category */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-[#161D31] border border-white/[0.08] text-[#00F0FF]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#94A3B8] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-full uppercase">
                        {sol.categoryLabel}
                      </span>
                    </div>

                    {/* Title & Mechanism */}
                    <div className="space-y-1">
                      <h2 className="text-base sm:text-lg font-bold text-[#F8FAFC] leading-snug">
                        {sol.name}
                      </h2>
                      <span className="text-[11px] font-mono text-[#00F0FF] font-medium block">
                        Powered by {sol.deliveryMechanism}
                      </span>
                    </div>

                    {/* Problem It Solves Box */}
                    <div className="p-3 rounded-xl bg-[#090C16] border border-white/[0.06] text-xs text-[#94A3B8]">
                      <span className="font-bold text-[#F8FAFC] block text-[10px] font-mono uppercase mb-0.5">
                        PROBLEM IT SOLVES:
                      </span>
                      {sol.problem}
                    </div>

                    {/* Deliverables List */}
                    <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                      <span className="text-[10px] font-mono uppercase text-[#64748B] font-bold block">
                        WHAT&apos;S INCLUDED:
                      </span>
                      {sol.deliverables.map((del, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#F8FAFC]/90 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>

                    {/* Ideal For */}
                    <div className="p-2.5 rounded-xl bg-[#0B0E19] border border-white/[0.06] text-[11px] text-[#94A3B8]">
                      <span className="font-bold text-[#F8FAFC]">Ideal For: </span>
                      {sol.idealFor}
                    </div>
                  </div>

                  {/* Card Bottom: Scope & CTA */}
                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-[#64748B] uppercase block">
                        Deployment
                      </span>
                      <span className="text-xs font-bold font-mono text-[#00F0FF]">
                        7–14 Days Turnkey
                      </span>
                    </div>

                    <Link
                      href={`/contact?solution=${encodeURIComponent(sol.name)}#audit`}
                      className="btn-primary text-xs !py-2 !px-3.5 font-bold whitespace-nowrap group"
                    >
                      <span>Request Scope</span>
                      <div className="w-4 h-4 rounded-full bg-[#06080F]/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                        <ArrowUpRight className="w-2.5 h-2.5 text-[#06080F]" />
                      </div>
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Conversion Section */}
      <ClosingCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}

export default SolutionsPage;
