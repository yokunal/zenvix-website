"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Stethoscope, 
  Building2, 
  Scale, 
  Car, 
  GraduationCap, 
  ShoppingBag, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  Building 
} from "lucide-react";

export function IndustryConfigurator() {
  const [activeTab, setActiveTab] = useState("healthcare");

  const industries = [
    {
      id: "healthcare",
      name: "Healthcare & Clinics",
      icon: Stethoscope,
      problem: "Staff miss dozens of patient booking calls during peak surgical hours and busy clinic shifts.",
      solutionName: "24/7 Patient Triage & EMR Appointment Booking",
      solutionDesc: "Encrypted WhatsApp and voice agents pre-screen patient inquiries, check doctor schedules, and lock appointments directly into your clinic calendar.",
      deliverables: [
        "Patient symptom pre-screening & department routing",
        "Direct 2-way doctor calendar & EMR slot locking",
        "Automated SMS/WhatsApp appointment reminders & intake forms",
      ],
      proofPoint: "+48% consultation booking rate & 35 hrs/wk saved for clinic staff",
      sampleInquiry: "“Hi, I need an urgent consultation for LASIK surgery this Friday.”",
      automatedAction: "Verified insurance • Booked Friday 2:30 PM • Intake SMS dispatched",
    },
    {
      id: "realestate",
      name: "Real Estate & Property",
      icon: Building2,
      problem: "High-value weekend buyer tour requests sit unanswered until Monday morning, losing deals.",
      solutionName: "Instant Buyer Pre-Screening & 24/7 Tour Booking",
      solutionDesc: "Engages buyers instantly, verifies mortgage pre-approval criteria, answers property questions, and books viewing appointments on autopilot.",
      deliverables: [
        "Instant property brochure & pricing delivery",
        "Buyer budget & mortgage pre-approval verification",
        "Automated open-house & private tour calendar locking",
      ],
      proofPoint: "3x faster tour scheduling velocity & zero missed weekend buyers",
      sampleInquiry: "“Can I tour the 4-bedroom villa on Sunset Blvd this Saturday morning?”",
      automatedAction: "Pre-approved buyer • Saturday 11:00 AM tour confirmed • Brochure sent",
    },
    {
      id: "legal",
      name: "Legal & Law Firms",
      icon: Scale,
      problem: "Attorneys waste 50+ hours a month answering basic inquiries from non-qualified leads.",
      solutionName: "High-Ticket Case Pre-Screening & Retainer Intake",
      solutionDesc: "Pre-qualifies claim magnitude, practice jurisdiction, and client budget before reserving strategy consultations for senior partners.",
      deliverables: [
        "Case size & practice area qualification intake",
        "Direct partner calendar reservation with intake summary",
        "Instant CRM lead creation & conflict check logging",
      ],
      proofPoint: "60% increase in high-ticket partner retainers with zero intake overhead",
      sampleInquiry: "“We need a commercial litigator for a ₹2 Crore contract dispute.”",
      automatedAction: "Qualified: Senior Partner tier • Strategy call reserved • Brief synced",
    },
    {
      id: "automotive",
      name: "Automotive & Dealerships",
      icon: Car,
      problem: "Showroom inquiries wait hours for vehicle availability, trade-in valuations, and test-drive slots.",
      solutionName: "24/7 Inventory Inquiries & Test-Drive Desk",
      solutionDesc: "Answers vehicle specs, captures trade-in valuation details, and schedules test-drive visits with zero salesperson delay.",
      deliverables: [
        "Real-time vehicle stock & feature queries",
        "Trade-in valuation data collection",
        "Automated test-drive calendar locking & sales rep alert",
      ],
      proofPoint: "+38% increase in confirmed showroom test-drive visits",
      sampleInquiry: "“Do you have the 2026 Hybrid SUV in stock for a test drive this afternoon?”",
      automatedAction: "Stock verified • 3:30 PM test-drive reserved • Sales rep notified",
    },
    {
      id: "education",
      name: "Education & Academies",
      icon: GraduationCap,
      problem: "Prospective students drop off when admission requirements and fee queries go unanswered after hours.",
      solutionName: "Student Admissions Desk & Counselor Booking",
      solutionDesc: "Answers curriculum and fee questions 24/7, qualifies student prerequisites, and books 1-on-1 advisor sessions into your CRM.",
      deliverables: [
        "24/7 course curriculum & fee information",
        "Prerequisite verification & student application scoring",
        "Automated academic counselor session booking",
      ],
      proofPoint: "+55% application completion rate & 60 hrs/mo saved for admissions team",
      sampleInquiry: "“What are the admission requirements for the Data Science Master program?”",
      automatedAction: "Prerequisites verified • Added to admissions CRM • Advisor session booked",
    },
    {
      id: "ecommerce",
      name: "E-Commerce & Brands",
      icon: ShoppingBag,
      problem: "Support teams are overwhelmed with repetitive order tracking and return inquiries.",
      solutionName: "WhatsApp Support & VIP Customer Retention",
      solutionDesc: "Resolves order tracking (WISMO) instantly, automates return labels, and re-engages repeat buyers with personalized WhatsApp promotions.",
      deliverables: [
        "Instant 24/7 order tracking & shipping updates",
        "Automated return request & label generation",
        "Personalized VIP re-engagement campaigns",
      ],
      proofPoint: "80% reduction in support ticket volume & +22% repeat buyer upsell",
      sampleInquiry: "“Where is my order #10892? Can I exchange the size?”",
      automatedAction: "Order in transit • Return label auto-generated • +15% discount sent",
    },
  ];

  const current = industries.find((i) => i.id === activeTab) || industries[0];
  const CurrentIcon = current.icon;

  return (
    <section id="industries" className="py-24 sm:py-28 px-4 relative bg-transparent border-y border-white/[0.08] scroll-mt-24">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <Building className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>INDUSTRIES WE COVER</span>
          </div>
          <h2 className="heading-section text-[#F8FAFC]">
            Built for Service Businesses with <span className="gradient-text-cyan">High Lead Value</span>
          </h2>
          <p className="text-lead text-[#94A3B8]">
            We understand the specific intake challenges in your sector and deploy packaged solutions tailored to your exact operational workflow.
          </p>
        </div>

        {/* Industry Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isSelected = ind.id === activeTab;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#06080F] shadow-[0_0_20px_rgba(0,240,255,0.25)] border border-[#00F0FF]"
                    : "bg-[#0B0E19] text-[#94A3B8] border border-white/[0.08] hover:text-white hover:border-white/[0.2]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-[#06080F]" : "text-[#94A3B8]"}`} />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Deep-Dive Double-Bezel Card */}
        <div className="double-bezel shadow-2xl">
          <div className="double-bezel-inner p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Problem, Solution & Deliverables */}
              <div className="lg:col-span-7 space-y-6 text-left">
                
                {/* Header */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] bg-[#161D31] px-3.5 py-1 rounded-full border border-white/[0.08]">
                    <CurrentIcon className="w-3.5 h-3.5 text-[#00F0FF]" />
                    <span>{current.name} Solution Package</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {current.solutionName}
                  </h3>
                </div>

                {/* Problem Diagnosis Box */}
                <div className="p-3.5 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-xs text-[#94A3B8]">
                  <span className="font-bold text-red-400 block text-[10px] font-mono uppercase mb-0.5">
                    THE SPECIFIC INDUSTRY PROBLEM:
                  </span>
                  {current.problem}
                </div>

                {/* Packaged Solution Description */}
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {current.solutionDesc}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                  <span className="text-[10px] font-mono uppercase text-[#64748B] font-bold block">
                    WHAT IS INCLUDED IN THIS PACKAGE:
                  </span>
                  {current.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#F8FAFC] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Real Outcome Stat */}
                <div className="p-3.5 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/25 text-xs font-semibold text-[#00F0FF] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00F0FF] shrink-0" />
                  <span>Verified Result: {current.proofPoint}</span>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Link
                    href={`/contact?industry=${encodeURIComponent(current.name)}#audit`}
                    className="btn-primary inline-flex items-center gap-2 text-xs font-bold group"
                  >
                    <span>Request {current.name} Blueprint</span>
                    <div className="w-5 h-5 rounded-full bg-[#06080F]/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                      <ArrowUpRight className="w-3 h-3 text-[#06080F]" />
                    </div>
                  </Link>
                </div>

              </div>

              {/* Right Column: Live Interactive Example Visualizer */}
              <div className="lg:col-span-5 bg-[#090C16] p-5 sm:p-6 rounded-2xl border border-white/[0.08] space-y-4 shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span className="text-xs font-mono font-bold text-[#F8FAFC] uppercase">
                    Live Intake Demonstration
                  </span>
                  <span className="text-[10px] font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-2.5 py-0.5 rounded-full border border-[#00F0FF]/30 font-bold">
                    24/7 Active
                  </span>
                </div>

                {/* Sample Customer Message */}
                <div className="space-y-1.5 text-left">
                  <span className="text-[10px] font-mono text-[#64748B] uppercase">
                    Inbound Customer Message:
                  </span>
                  <div className="p-3.5 rounded-xl bg-[#101524] border border-white/[0.08] text-xs text-[#F8FAFC] italic">
                    {current.sampleInquiry}
                  </div>
                </div>

                {/* Automated Response Action */}
                <div className="space-y-1.5 text-left pt-2">
                  <span className="text-[10px] font-mono text-[#64748B] uppercase">
                    Automated Outcome Executed (&lt;15s):
                  </span>
                  <div className="p-3.5 rounded-xl bg-[#0D1F14] border border-emerald-500/30 text-xs text-emerald-300 font-medium">
                    {current.automatedAction}
                  </div>
                </div>

                {/* Bottom Guarantee */}
                <div className="pt-3 border-t border-white/[0.08] text-[10px] font-mono text-[#64748B] flex items-center justify-between">
                  <span>0 Staff Labor Required</span>
                  <span className="text-[#00F0FF] font-bold">100% Automated</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
