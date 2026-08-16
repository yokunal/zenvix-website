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
  ArrowRight,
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
      proofPoint: "+45% consultation booking rate & 35 hrs/wk saved for clinic staff",
      sampleInquiry: "“Hi, I need an urgent consultation for LASIK surgery this Friday.”",
      automatedAction: "✅ Verified insurance • Booked Friday 2:30 PM • Intake SMS dispatched",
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
      automatedAction: "✅ Pre-approved buyer • Saturday 11:00 AM tour confirmed • Brochure sent",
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
      automatedAction: "✅ Qualified: Senior Partner tier • Strategy call reserved • Brief synced",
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
      automatedAction: "✅ Stock verified • 3:30 PM test-drive reserved • Sales rep notified",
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
      automatedAction: "✅ Prerequisites verified • Added to admissions CRM • Advisor session booked",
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
      automatedAction: "✅ Order in transit • Return label auto-generated • +15% discount sent",
    },
  ];

  const current = industries.find((i) => i.id === activeTab) || industries[0];
  const CurrentIcon = current.icon;

  return (
    <section id="industries" className="py-24 sm:py-28 px-4 relative bg-[#F7F8F5] scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header: Industries We Cover */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E8E2] text-[#171A17] text-xs font-mono font-semibold tracking-wide shadow-xs">
            <Building className="w-3.5 h-3.5 text-[#171A17]" />
            <span>INDUSTRIES WE COVER</span>
          </div>
          <h2 className="heading-section text-[#171A17]">
            Built for Service Businesses with <span className="relative inline-block px-1"><span className="editorial-italic font-normal">High Lead Value</span><span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#C8FF00]/60 -z-10 rounded-xs" /></span>
          </h2>
          <p className="text-lead text-[#5F665F]">
            We understand the specific intake challenges in your sector and deploy packaged solutions tailored to your operational workflow.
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
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#171A17] text-white shadow-sm border border-[#171A17]"
                    : "bg-white text-[#5F665F] border border-[#E5E8E2] hover:text-[#171A17] hover:border-[#171A17]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-[#C8FF00]" : "text-[#858B85]"}`} />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Deep-Dive Card */}
        <div className="b2b-card bg-white p-6 sm:p-10 rounded-3xl border-[#E5E8E2] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Problem, Solution & Deliverables */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Header */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#171A17] bg-[#F7F8F5] px-3 py-1 rounded-full border border-[#EEF0EB]">
                  <CurrentIcon className="w-3.5 h-3.5 text-[#171A17]" />
                  <span>{current.name} Solution Package</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#171A17]">
                  {current.solutionName}
                </h3>
              </div>

              {/* Problem Diagnosis Box */}
              <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-200/80 text-xs text-[#5F665F]">
                <span className="font-bold text-red-600 block text-[10px] font-mono uppercase mb-0.5">
                  THE SPECIFIC INDUSTRY PROBLEM:
                </span>
                {current.problem}
              </div>

              {/* Packaged Solution Description */}
              <p className="text-xs sm:text-sm text-[#5F665F] leading-relaxed">
                {current.solutionDesc}
              </p>

              {/* Deliverables Checklist */}
              <div className="space-y-2 pt-2 border-t border-[#EEF0EB]">
                <span className="text-[10px] font-mono uppercase text-[#858B85] font-bold block">
                  WHAT IS INCLUDED IN THIS PACKAGE:
                </span>
                {current.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#171A17] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Real Outcome Stat */}
              <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-xs font-semibold text-emerald-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Verified Result: {current.proofPoint}</span>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link
                  href={`/contact?industry=${encodeURIComponent(current.name)}#blueprint-form`}
                  className="btn-primary inline-flex items-center gap-2 text-xs !py-3 !px-5 !rounded-xl font-bold shadow-xs"
                >
                  <span>Request {current.name} Blueprint</span>
                  <ArrowRight className="w-4 h-4 text-[#111111]" />
                </Link>
              </div>

            </div>

            {/* Right Column: Live Interactive Example Visualizer */}
            <div className="lg:col-span-5 bg-[#F7F8F5] p-5 sm:p-6 rounded-2xl border border-[#E5E8E2] space-y-4 shadow-2xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#EEF0EB]">
                <span className="text-xs font-mono font-bold text-[#171A17] uppercase">
                  Live Intake Demonstration
                </span>
                <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                  24/7 Active
                </span>
              </div>

              {/* Sample Customer Message */}
              <div className="space-y-1.5 text-left">
                <span className="text-[10px] font-mono text-[#858B85] uppercase">
                  Inbound Customer Message:
                </span>
                <div className="p-3 rounded-xl bg-white border border-[#E5E8E2] text-xs text-[#171A17] italic shadow-2xs">
                  {current.sampleInquiry}
                </div>
              </div>

              {/* Automated Response Action */}
              <div className="space-y-1.5 text-left pt-2">
                <span className="text-[10px] font-mono text-[#858B85] uppercase">
                  Automated Outcome Executed (&lt;15s):
                </span>
                <div className="p-3 rounded-xl bg-[#C8FF00]/25 border border-[#A8D900] text-xs text-[#111111] font-medium shadow-2xs">
                  {current.automatedAction}
                </div>
              </div>

              {/* Bottom Guarantee */}
              <div className="pt-3 border-t border-[#EEF0EB] text-[10px] font-mono text-[#858B85] flex items-center justify-between">
                <span>0 Staff Labor Required</span>
                <span className="text-emerald-700 font-bold">100% Automated</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
