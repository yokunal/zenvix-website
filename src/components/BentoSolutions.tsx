"use client";

import React from "react";
import Link from "next/link";
import { 
  Bot, 
  Cpu, 
  Calendar, 
  FileText, 
  PhoneCall, 
  Workflow, 
  ArrowRight, 
  CheckCircle2, 
  Zap
} from "lucide-react";

export function BentoSolutions() {
  const solutions = [
    {
      id: "receptionist",
      title: "AI Receptionist & Customer Support",
      subtitle: "WhatsApp, Web Chat, SMS & Email",
      desc: "Deploy intelligent agents that handle 90%+ of repetitive customer inquiries 24/7 with zero human queue times or staffing overhead.",
      icon: Bot,
      features: ["WhatsApp Business API", "Contextual Memory", "Multi-Language Auto-Translate", "Human Agent Handoff"],
      badge: "Core Service",
      colSpan: "lg:col-span-8",
    },
    {
      id: "qualification",
      title: "Lead Capture & Qualification",
      subtitle: "Salesforce & HubSpot Auto-Sync",
      desc: "Ask qualifying questions based on budget, urgency, and decision authority. Automatically populate hot prospects directly into your CRM.",
      icon: Cpu,
      features: ["Custom Lead Scoring", "Real-Time CRM Sync", "Instant Executive Alerts"],
      badge: "Revenue Growth",
      colSpan: "lg:col-span-4",
    },
    {
      id: "booking",
      title: "Smart Appointment Booking",
      subtitle: "EMRs, Google Calendar & Outlook",
      desc: "Check practitioner availability, propose optimal slots, lock appointments, and send automated SMS reminders to eliminate no-shows.",
      icon: Calendar,
      features: ["Timezone Auto-Detect", "SMS Reminders", "Self-Service Rescheduling"],
      badge: "High Conversion",
      colSpan: "lg:col-span-4",
    },
    {
      id: "voice",
      title: "AI Phone Voice Agents",
      subtitle: "Inbound & Outbound Phone Triage",
      desc: "Ultra-low latency sub-300ms realistic voice agents that answer calls, pre-screen patients/prospects, and warm-transfer live phone calls.",
      icon: PhoneCall,
      features: ["Sub-300ms Speech Synthesis", "Custom Phone Numbers", "Warm Live Call Transfer"],
      badge: "Telephony Automation",
      colSpan: "lg:col-span-8",
    },
    {
      id: "document",
      title: "Document OCR Extraction",
      subtitle: "PDF, Invoice & Patient Form Intake",
      desc: "Extract structured data from invoices, contracts, and medical intake documents with 99.9% precision.",
      icon: FileText,
      features: ["PDF Data Extraction", "ERP Integration", "Automated Validation"],
      badge: "Operational Efficiency",
      colSpan: "lg:col-span-6",
    },
    {
      id: "workflow",
      title: "Internal Workflow Automation",
      subtitle: "Connect Legacy Enterprise Systems",
      desc: "Trigger multi-step custom webhooks across Zapier, Make, PostgreSQL, AWS, or internal APIs with automated retry policies.",
      icon: Workflow,
      features: ["Custom Webhook Triggers", "Payload Mapping", "Automatic Retry Logic"],
      badge: "Process Automation",
      colSpan: "lg:col-span-6",
    },
  ];

  return (
    <section className="py-24 px-4 relative bg-[#090A08]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#11130F] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Zap className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>BUSINESS AUTOMATION SOLUTIONS</span>
          </div>
          <h2 className="heading-section text-[#F5F5F0]">
            AI Automation Services <span className="text-[#DFFF00]">Built for Your Business</span>
          </h2>
          <p className="text-lead text-[#969A8C]">
            Turn manual customer intake, phone screening, scheduling, and CRM updates into reliable 24/7 automated processes.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div key={sol.id} className={`${sol.colSpan} b2b-card bg-[#11130F] p-6 sm:p-8 flex flex-col justify-between h-full space-y-6 group`}>
                
                {/* Top Bar */}
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-2xl bg-[#161914] border border-[#22251E] text-[#DFFF00] group-hover:border-[#DFFF00]/50 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[#DFFF00] bg-[#DFFF00]/10 border border-[#DFFF00]/30 px-3 py-1 rounded-full">
                    {sol.badge}
                  </span>
                </div>

                {/* Body Content */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#DFFF00] font-semibold uppercase tracking-wider block">
                    {sol.subtitle}
                  </span>
                  <h3 className="heading-card text-[#F5F5F0] group-hover:text-[#DFFF00] transition-colors">
                    {sol.title}
                  </h3>
                  <p className="text-sm text-[#969A8C] leading-relaxed font-normal">
                    {sol.desc}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-2 pt-4 border-t border-[#22251E]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sol.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#F5F5F0]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#DFFF00] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Link */}
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFFF00] hover:underline group-hover:translate-x-1 transition-all pt-2"
                >
                  <span>Explore Solution Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
