"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Calculator, 
  TrendingUp, 
  Clock, 
  Users,
  ArrowRight
} from "lucide-react";

export function BusinessImpactROI() {
  const [monthlyLeads, setMonthlyLeads] = useState(300);
  const [staffCount, setStaffCount] = useState(4);
  const [dealValue, setDealValue] = useState(800);
  const [hoursPerDay, setHoursPerDay] = useState(3);

  // Business Calculations
  const hoursSavedPerMonth = Math.round(staffCount * hoursPerDay * 22 * 0.7); // 70% automated
  const leadRecoveryRate = 0.15; // 15% boost from sub-15s response time
  const recoveredDeals = Math.round(monthlyLeads * leadRecoveryRate);
  const additionalMonthlyRevenue = recoveredDeals * dealValue;
  const estimatedAnnualValue = additionalMonthlyRevenue * 12;

  return (
    <section id="roi-calculator" className="py-24 px-4 relative bg-[#090A08]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#11130F] border border-[#22251E] text-[#DFFF00] text-xs font-mono tracking-wide">
            <Calculator className="w-3.5 h-3.5 text-[#DFFF00]" />
            <span>BUSINESS ROI IMPACT CALCULATOR</span>
          </div>
          <h2 className="heading-section text-[#F5F5F0]">
            Calculate Your Business <span className="text-[#DFFF00]">Automation Value</span>
          </h2>
          <p className="text-lead text-[#969A8C]">
            Adjust your operational inputs to estimate how many staff hours you can recover and additional deals saved from zero-delay response time.
          </p>
        </div>

        {/* Interactive Calculator Box */}
        <div className="b2b-card bg-[#11130F] p-6 sm:p-10 border-[#22251E]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Business Inputs */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Slider 1: Monthly Leads */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F5F5F0] font-bold">Monthly Inbound Inquiries / Leads</span>
                  <span className="text-[#DFFF00] font-extrabold text-base">{monthlyLeads.toLocaleString()} inquiries</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="w-full h-2 bg-[#161914] rounded-lg appearance-none cursor-pointer accent-[#DFFF00]"
                />
              </div>

              {/* Slider 2: Number of Staff Handling Leads */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F5F5F0] font-bold">Staff Members Handling Inquiries</span>
                  <span className="text-[#DFFF00] font-extrabold text-base">{staffCount} employees</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="1"
                  value={staffCount}
                  onChange={(e) => setStaffCount(Number(e.target.value))}
                  className="w-full h-2 bg-[#161914] rounded-lg appearance-none cursor-pointer accent-[#DFFF00]"
                />
              </div>

              {/* Slider 3: Average Customer / Deal Value */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F5F5F0] font-bold">Average Customer / Retainer Value ($)</span>
                  <span className="text-[#DFFF00] font-extrabold text-base">${dealValue.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full h-2 bg-[#161914] rounded-lg appearance-none cursor-pointer accent-[#DFFF00]"
                />
              </div>

              {/* Slider 4: Hours Spent on Repetitive Tasks */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F5F5F0] font-bold">Hours Spent Daily / Staff on Repetitive Intake</span>
                  <span className="text-[#DFFF00] font-extrabold text-base">{hoursPerDay} hours/day</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="0.5"
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                  className="w-full h-2 bg-[#161914] rounded-lg appearance-none cursor-pointer accent-[#DFFF00]"
                />
              </div>

            </div>

            {/* Right Column: Calculated Results */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#161914] border border-[#DFFF00]/30 space-y-6">
              
              <div className="flex items-center justify-between border-b border-[#22251E] pb-4">
                <span className="text-xs font-mono text-[#DFFF00] font-bold">PROJECTED BUSINESS IMPACT</span>
                <span className="text-[10px] font-mono text-[#DFFF00] bg-[#DFFF00]/10 px-2.5 py-1 rounded-full border border-[#DFFF00]/30 font-semibold">
                  ESTIMATED MODEL
                </span>
              </div>

              <div className="space-y-4 font-mono">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#090A08] border border-[#22251E]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#DFFF00]" />
                    <span className="text-xs text-[#F5F5F0]">Monthly Hours Recovered</span>
                  </div>
                  <span className="text-sm font-bold text-[#F5F5F0]">{hoursSavedPerMonth} hrs/mo</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#090A08] border border-[#22251E]">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#DFFF00]" />
                    <span className="text-xs text-[#F5F5F0]">Potential Deals Saved</span>
                  </div>
                  <span className="text-sm font-bold text-[#DFFF00]">+{recoveredDeals} deals/mo</span>
                </div>

                <div className="p-4 rounded-xl bg-[#090A08] border border-[#DFFF00]/30 text-center space-y-1">
                  <span className="text-[10px] text-[#DFFF00] uppercase tracking-wider block font-semibold">
                    Potential Annual Revenue Growth Opportunity
                  </span>
                  <span className="text-3xl font-bold text-[#DFFF00] block font-mono">
                    ${estimatedAnnualValue.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#969A8C] block">
                    (~${additionalMonthlyRevenue.toLocaleString()} / month)
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-[#969A8C] leading-relaxed">
                * Note: Estimates are based on standard operational parameters and zero response-delay conversions. Actual outcomes depend on your specific business processes.
              </p>

              <Link
                href="/contact"
                className="w-full btn-primary text-center justify-center text-xs py-3.5"
              >
                <span>Get My Free Automation Report</span>
                <ArrowRight className="w-4 h-4 text-[#090A08]" />
              </Link>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
