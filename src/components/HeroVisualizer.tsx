"use client";

import React, { useState, useEffect } from "react";
import { 
  MessageSquare, 
  Bot, 
  Calendar, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Database
} from "lucide-react";

export function HeroVisualizer() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "inquiry",
      title: "1. Inquiry Received",
      subtitle: "WhatsApp / Web / Phone",
      icon: MessageSquare,
      detail: "Customer: 'Hi, I need an urgent consultation for LASIK eye surgery this Friday.'",
      outcome: "Instant notification captured across channels 24/7",
    },
    {
      id: "screening",
      title: "2. AI Qualification",
      subtitle: "Instant Pre-Screening",
      icon: Bot,
      detail: "AI Agent: Verified insurance eligibility, symptom urgency, and patient criteria.",
      outcome: "Qualified as High-Priority Patient",
    },
    {
      id: "booking",
      title: "3. Appointment Locked",
      subtitle: "Calendar & EMR Dispatch",
      icon: Calendar,
      detail: "Booked Friday 2:30 PM with Dr. Sharma. SMS confirmation sent automatically.",
      outcome: "Zero double-bookings or human delay",
    },
    {
      id: "crm",
      title: "4. CRM & Database Sync",
      subtitle: "Real-time Records",
      icon: Database,
      detail: "Patient file created in EMR & Salesforce updated instantly with zero manual entry.",
      outcome: "100% Automated Business Record",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3400);

    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <div className="w-full relative">
      {/* Outer Card Enclosure */}
      <div className="b2b-card p-6 sm:p-8 bg-[#11130F] border-[#22251E] shadow-2xl relative overflow-hidden">
        
        {/* Visualizer Header */}
        <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#22251E]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DFFF00] animate-ping" />
            <span className="text-xs font-mono text-[#DFFF00] font-semibold tracking-wider uppercase">
              LIVE AUTOMATION WORKFLOW
            </span>
          </div>
          <span className="text-xs font-mono text-[#969A8C] bg-[#161914] px-3 py-1 rounded-full border border-[#22251E]">
            ● Active Business Demo
          </span>
        </div>

        {/* 4 Step Progress Pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;

            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-3 rounded-xl border transition-all duration-300 relative ${
                  isActive
                    ? "bg-[#161914] border-[#DFFF00] shadow-md"
                    : "bg-[#11130F] border-[#22251E] text-[#969A8C] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center ${
                      isActive
                        ? "bg-[#DFFF00] text-[#090A08] font-bold"
                        : "bg-[#22251E] text-[#969A8C]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-mono text-[#DFFF00]">0{idx + 1}</span>
                </div>
                <h4 className="text-xs font-semibold text-[#F5F5F0] truncate">{step.title}</h4>
              </button>
            );
          })}
        </div>

        {/* Active Step Highlight Card */}
        <div className="rounded-xl bg-[#161914] border border-[#22251E] p-5 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-lg bg-[#DFFF00] text-[#090A08] font-bold">
                {React.createElement(steps[activeStep].icon, { className: "w-5 h-5" })}
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#DFFF00] uppercase tracking-wider block font-semibold">
                  Step 0{activeStep + 1} in Action
                </span>
                <h3 className="text-sm font-bold text-[#F5F5F0]">{steps[activeStep].title}</h3>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00]">
              AUTOMATED
            </span>
          </div>

          <p className="text-xs text-[#F5F5F0] bg-[#090A08] p-3.5 rounded-lg border border-[#22251E] font-mono mb-3 leading-relaxed">
            {steps[activeStep].detail}
          </p>

          <div className="flex items-center justify-between text-xs text-[#969A8C] pt-2 border-t border-[#22251E]">
            <span className="flex items-center gap-1.5 text-[#DFFF00] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#DFFF00]" />
              {steps[activeStep].outcome}
            </span>
            <span className="text-[10px] font-mono text-[#969A8C]">Zero Manual Intervention</span>
          </div>
        </div>

      </div>
    </div>
  );
}
