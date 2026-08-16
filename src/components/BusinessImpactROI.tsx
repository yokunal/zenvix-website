"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Calculator, 
  TrendingUp, 
  Clock, 
  ArrowRight
} from "lucide-react";

export function BusinessImpactROI() {
  const [monthlyLeads, setMonthlyLeads] = useState(300);
  const [staffCount, setStaffCount] = useState(4);
  const [dealValue, setDealValue] = useState(60000); // Default ₹60,000
  const [hoursPerDay, setHoursPerDay] = useState(3);

  // Indian Numbering System Formatter (Lakhs / Crores via 'en-IN')
  const formatINR = (n: number) => n.toLocaleString("en-IN");
  const formatCount = (n: number) => n.toLocaleString("en-IN");

  // Business Calculations
  const hoursSavedPerMonth = Math.round(staffCount * hoursPerDay * 22 * 0.7); // 70% automated
  const leadRecoveryRate = 0.15; // 15% boost from sub-15s response time
  const recoveredDeals = Math.round(monthlyLeads * leadRecoveryRate);
  const additionalMonthlyRevenue = recoveredDeals * dealValue;
  const estimatedAnnualValue = additionalMonthlyRevenue * 12;

  return (
    <section id="roi-calculator" className="py-24 sm:py-28 px-4 relative bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E8E2] text-[#171A17] text-xs font-mono font-semibold tracking-wide shadow-xs">
            <Calculator className="w-3.5 h-3.5 text-[#171A17]" />
            <span>BUSINESS ROI IMPACT CALCULATOR</span>
          </div>
          <h2 className="heading-section text-[#171A17]">
            Calculate Your Business <span className="relative inline-block px-1"><span className="editorial-italic font-normal">Automation Value</span><span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#C8FF00]/60 -z-10 rounded-xs" /></span>
          </h2>
          <p className="text-lead text-[#5F665F]">
            Adjust your operational inputs to estimate how many staff hours you can recover and additional deals saved from zero-delay response time.
          </p>
        </div>

        {/* Interactive Calculator Box */}
        <div className="b2b-card bg-white p-6 sm:p-10 border-[#E5E8E2] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Business Inputs */}
            <div className="lg:col-span-7 space-y-7 font-sans">
              
              {/* Slider 1: Monthly Leads */}
              <div className="space-y-2.5 bg-[#F7F8F5] p-4 rounded-xl border border-[#EEF0EB]">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="text-[#171A17] font-semibold">Monthly Inbound Inquiries / Leads</span>
                  <span className="text-[#171A17] font-bold text-sm sm:text-base">{formatCount(monthlyLeads)} leads</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E8E2] rounded-lg appearance-none cursor-pointer accent-[#171A17]"
                />
              </div>

              {/* Slider 2: Number of Staff Handling Leads */}
              <div className="space-y-2.5 bg-[#F7F8F5] p-4 rounded-xl border border-[#EEF0EB]">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="text-[#171A17] font-semibold">Staff Members Handling Inquiries</span>
                  <span className="text-[#171A17] font-bold text-sm sm:text-base">{staffCount} employees</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="1"
                  value={staffCount}
                  onChange={(e) => setStaffCount(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E8E2] rounded-lg appearance-none cursor-pointer accent-[#171A17]"
                />
              </div>

              {/* Slider 3: Average Customer / Deal Value in INR (₹) */}
              <div className="space-y-2.5 bg-[#F7F8F5] p-4 rounded-xl border border-[#EEF0EB]">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="text-[#171A17] font-semibold">Average Customer / Retainer Value (₹)</span>
                  <span className="text-[#171A17] font-bold text-sm sm:text-base">₹{formatINR(dealValue)}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E8E2] rounded-lg appearance-none cursor-pointer accent-[#171A17]"
                />
              </div>

              {/* Slider 4: Hours Spent on Repetitive Tasks */}
              <div className="space-y-2.5 bg-[#F7F8F5] p-4 rounded-xl border border-[#EEF0EB]">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="text-[#171A17] font-semibold">Hours Spent Daily / Staff on Repetitive Intake</span>
                  <span className="text-[#171A17] font-bold text-sm sm:text-base">{hoursPerDay} hours/day</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="0.5"
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                  className="w-full h-2 bg-[#E5E8E2] rounded-lg appearance-none cursor-pointer accent-[#171A17]"
                />
              </div>

            </div>

            {/* Right Column: Calculated Results */}
            <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#F7F8F5] border border-[#E5E8E2] space-y-6 shadow-2xs">
              
              <div className="flex items-center justify-between border-b border-[#EEF0EB] pb-4">
                <span className="text-xs font-mono text-[#171A17] font-bold">PROJECTED BUSINESS IMPACT</span>
                <span className="text-[10px] font-mono text-[#171A17] bg-white px-2.5 py-0.5 rounded-full border border-[#E5E8E2] font-semibold shadow-2xs">
                  ESTIMATED MODEL
                </span>
              </div>

              <div className="space-y-3.5 font-sans">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#EEF0EB] shadow-2xs">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#171A17]" />
                    <span className="text-xs text-[#5F665F]">Monthly Hours Recovered</span>
                  </div>
                  <span className="text-sm font-bold text-[#171A17] stat-serif">{hoursSavedPerMonth} hrs/mo</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#EEF0EB] shadow-2xs">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#171A17]" />
                    <span className="text-xs text-[#5F665F]">Potential Deals Saved</span>
                  </div>
                  <span className="text-sm font-bold text-[#171A17] stat-serif">+{formatCount(recoveredDeals)} deals/mo</span>
                </div>

                <div className="p-4 rounded-xl bg-white border-2 border-[#C8FF00] text-center space-y-1 shadow-xs">
                  <span className="text-[11px] text-[#5F665F] uppercase tracking-wider block font-semibold font-sans">
                    Potential Annual Revenue Growth Opportunity
                  </span>
                  <span className="text-3xl sm:text-4xl font-bold text-[#171A17] block stat-serif tracking-tight">
                    ₹{formatINR(estimatedAnnualValue)}
                  </span>
                  <span className="text-xs text-[#858B85] block font-sans">
                    (~₹{formatINR(additionalMonthlyRevenue)} / month)
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-[#858B85] leading-relaxed">
                * Note: Estimates are based on standard operational parameters and zero response-delay conversions. Actual outcomes depend on your specific business processes.
              </p>

              <Link
                href="/contact#blueprint-form"
                className="w-full btn-primary text-center justify-center text-xs py-3.5 !rounded-xl"
              >
                <span>Get Free Automation Report</span>
                <ArrowRight className="w-4 h-4 text-[#111111]" />
              </Link>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
