"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Stethoscope, 
  Scale, 
  Building2, 
  GraduationCap, 
  ShoppingBag, 
  ArrowRight,
  Clock,
  TrendingUp,
  Sparkles,
  CheckCircle2
} from "lucide-react";

export function IndustryConfigurator() {
  const [selectedIndustry, setSelectedIndustry] = useState("healthcare");

  const industries = [
    {
      id: "healthcare",
      name: "Healthcare & Dental Clinics",
      icon: Stethoscope,
      tagline: "Patient Pre-Screening, Appointment Booking & EMR Reminders",
      problem: "Clinic receptionists swamped with phone calls, missed appointment slots, and manual intake forms.",
      solution: "HIPAA-compliant AI Voice & WhatsApp Agents pre-screen symptoms, verify insurance eligibility, and book appointments directly into EMRs.",
      workflow: [
        "Patient messages via WhatsApp or calls clinic phone line 24/7",
        "AI Agent evaluates symptom urgency & checks doctor schedule",
        "Locks appointment slot in EMR and sends pre-visit intake link",
        "Dispatches automated SMS reminders to prevent no-shows"
      ],
      metrics: { hoursSaved: "35 hrs/wk", leadBoost: "+45% booking rate", responseTime: "Under 15s" },
      exampleMessage: "'Hi, I need an urgent consultation for LASIK eye surgery or a dental checkup this Friday.'",
      aiResult: "✅ Appointment Secured: Friday 2:30 PM | EMR Patient Record Updated | Intake Link Sent."
    },
    {
      id: "legal",
      name: "Legal & Law Firms",
      icon: Scale,
      tagline: "High-Value Case Qualification & Attorney Consultation Booking",
      problem: "Attorneys wasting billable hours answering un-qualified inquiries or low-budget consultations.",
      solution: "AI Qualification Agent evaluates claim size, legal domain, and jurisdiction before reserving partner consultations.",
      workflow: [
        "Prospect fills intake form or chats on law firm site",
        "AI asks qualifying questions (claim magnitude, jurisdiction)",
        "Scores lead urgency (>80 score = Senior Partner Tier)",
        "Reserves retainer consultation & collects case brief details"
      ],
      metrics: { hoursSaved: "50 hrs/mo", leadBoost: "+60% retainer conversion", responseTime: "Instant" },
      exampleMessage: "'We need a corporate lawyer for a $250k breach of contract dispute.'",
      aiResult: "✅ Qualified: Senior Partner Tier ($250k Breach) | Strategy Call Booked | Case Brief Created."
    },
    {
      id: "realestate",
      name: "Real Estate & Property",
      icon: Building2,
      tagline: "Buyer Pre-Approval Screening & Property Tour Dispatch",
      problem: "Agents missing weekend buyer inquiries; slow follow-ups lose lucrative property sales.",
      solution: "24/7 AI Agent answers buyer inquiries, verifies mortgage pre-approval status, and books property tours.",
      workflow: [
        "Buyer inquires about luxury home listing via WhatsApp",
        "AI Agent confirms buyer mortgage pre-approval status",
        "AI checks agent open-house schedule & locks tour time",
        "Sends property brochure PDF & listing directions"
      ],
      metrics: { hoursSaved: "40 hrs/wk", leadBoost: "3x tour velocity", responseTime: "8 seconds" },
      exampleMessage: "'Can I tour the 4-bedroom villa on Sunset Blvd this Saturday morning?'",
      aiResult: "✅ Pre-Approved Buyer | Saturday 11:00 AM Tour Confirmed | Brochure PDF Dispatched."
    },
    {
      id: "education",
      name: "Education & Academies",
      icon: GraduationCap,
      tagline: "Student Admissions Qualification & Campus Tour Booking",
      problem: "Admissions teams swamped during enrollment cycles with repetitive fee structure & course queries.",
      solution: "Conversational Admissions Agent answers curriculum questions, qualifies applicants, and arranges campus visits.",
      workflow: [
        "Student asks about tuition, prerequisites, or financial aid",
        "AI Agent delivers personalized program breakdown",
        "AI schedules one-on-one counselor session or tour",
        "Syncs applicant details directly into CRM dashboard"
      ],
      metrics: { hoursSaved: "60 hrs/mo", leadBoost: "+55% application rate", responseTime: "Under 10s" },
      exampleMessage: "'What are the admission requirements for the Data Science Master program?'",
      aiResult: "✅ Prerequisites Verified | Prospect Added to Admissions CRM | Advisor Session Booked."
    },
    {
      id: "ecommerce",
      name: "E-Commerce & Brands",
      icon: ShoppingBag,
      tagline: "Post-Purchase Order Support & VIP Buyer Retention",
      problem: "High support ticket volume for order status (WISMO), returns, and exchange requests.",
      solution: "AI Support Agent resolves order tracking, initiates returns, and offers personalized up-sells via WhatsApp.",
      workflow: [
        "Customer requests order update or return authorization",
        "AI verifies Shopify/WooCommerce order status in real time",
        "AI issues return label or provides live tracking link",
        "Suggests complementary products based on purchase history"
      ],
      metrics: { hoursSaved: "80% ticket reduction", leadBoost: "+22% upsell revenue", responseTime: "Instant" },
      exampleMessage: "'Where is my order #10892? Can I exchange the size?'",
      aiResult: "✅ Order Tracked: In Transit (Delivering Tomorrow) | Return Label Auto-Generated."
    },
  ];

  const current = industries.find((i) => i.id === selectedIndustry) || industries[0];

  return (
    <section className="py-24 px-4 relative bg-[#11130F] border-t border-[#22251E]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161914] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>TAILORED INDUSTRY AUTOMATION</span>
          </div>
          <h2 className="heading-section text-[#F5F5F0]">
            AI Automation Custom-Trained for <span className="text-[#DFFF00]">Your Industry</span>
          </h2>
          <p className="text-lead text-[#969A8C]">
            Select your business vertical below to see what gets automated and inspect real operational results.
          </p>
        </div>

        {/* Industry Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isSelected = selectedIndustry === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 ${
                  isSelected
                    ? "bg-[#DFFF00] text-[#090A08] font-bold shadow-md scale-105"
                    : "bg-[#161914] text-[#969A8C] border border-[#22251E] hover:text-[#F5F5F0] hover:bg-[#1c201a]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-[#090A08]" : "text-[#DFFF00]"}`} />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Industry Detailed Configurator Card */}
        <div className="b2b-card bg-[#161914] p-6 sm:p-10 border-[#22251E]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Problem, Solution & Workflow */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <span className="text-xs font-mono text-[#DFFF00] uppercase tracking-wider font-semibold">
                  {current.name} Automation Workflow
                </span>
                <h3 className="heading-card text-[#F5F5F0] mt-1">
                  {current.tagline}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                  <span className="text-[10px] font-mono uppercase text-red-400 font-bold block mb-1">
                    Traditional Bottleneck
                  </span>
                  <p className="text-xs text-[#F5F5F0] leading-relaxed">
                    {current.problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/30">
                  <span className="text-[10px] font-mono uppercase text-[#DFFF00] font-bold block mb-1">
                    ZENVIX AI Solution
                  </span>
                  <p className="text-xs text-[#F5F5F0] leading-relaxed">
                    {current.solution}
                  </p>
                </div>
              </div>

              {/* Workflow Steps */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono text-[#969A8C] uppercase tracking-widest">
                  Automated Step-By-Step Process
                </h4>
                <div className="space-y-2">
                  {current.workflow.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#090A08] border border-[#22251E] text-xs text-[#F5F5F0]"
                    >
                      <div className="w-6 h-6 rounded-lg bg-[#DFFF00] text-[#090A08] flex items-center justify-center font-mono font-bold text-[11px] shrink-0">
                        {idx + 1}
                      </div>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Live Simulated Inquiry & Measured Results */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Simulated Inquiry Card */}
              <div className="p-5 rounded-2xl bg-[#090A08] border border-[#DFFF00]/30 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#DFFF00]">
                  <span>EXAMPLE INCOMING INQUIRY</span>
                  <span>ANSWERED IN &lt;15s</span>
                </div>

                <div className="p-3 rounded-xl bg-[#161914] border border-[#22251E] text-xs text-[#DFFF00] font-mono italic">
                  {current.exampleMessage}
                </div>

                <div className="p-3 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-xs text-[#DFFF00] font-mono">
                  {current.aiResult}
                </div>
              </div>

              {/* Measured Metrics Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#090A08] border border-[#22251E] text-center">
                  <Clock className="w-4 h-4 text-[#DFFF00] mx-auto mb-1" />
                  <span className="block text-sm font-bold text-[#F5F5F0] font-mono">{current.metrics.hoursSaved}</span>
                  <span className="text-[9px] text-[#969A8C] uppercase font-mono">Time Saved</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090A08] border border-[#22251E] text-center">
                  <TrendingUp className="w-4 h-4 text-[#DFFF00] mx-auto mb-1" />
                  <span className="block text-sm font-bold text-[#F5F5F0] font-mono">{current.metrics.leadBoost}</span>
                  <span className="text-[9px] text-[#969A8C] uppercase font-mono">Booking Boost</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#090A08] border border-[#22251E] text-center">
                  <CheckCircle2 className="w-4 h-4 text-[#DFFF00] mx-auto mb-1" />
                  <span className="block text-sm font-bold text-[#F5F5F0] font-mono">{current.metrics.responseTime}</span>
                  <span className="text-[9px] text-[#969A8C] uppercase font-mono">Response Speed</span>
                </div>
              </div>

              {/* Industry Action CTA */}
              <Link
                href="/contact"
                className="w-full btn-primary text-center justify-center text-xs py-3.5"
              >
                <span>Automate {current.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
