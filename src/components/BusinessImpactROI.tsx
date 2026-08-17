"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function BusinessImpactROI() {
  const [monthlyLeads, setMonthlyLeads] = useState(300);
  const [staffCount, setStaffCount] = useState(4);
  const [dealValue, setDealValue] = useState(60000);
  const [hoursPerDay, setHoursPerDay] = useState(3);

  const formatINR = (n: number) => n.toLocaleString("en-IN");
  const formatCount = (n: number) => n.toLocaleString("en-IN");

  const hoursSavedPerMonth = Math.round(staffCount * hoursPerDay * 22 * 0.7);
  const leadRecoveryRate = 0.15;
  const recoveredDeals = Math.round(monthlyLeads * leadRecoveryRate);
  const additionalMonthlyRevenue = recoveredDeals * dealValue;
  const estimatedAnnualValue = additionalMonthlyRevenue * 12;

  return (
    <section id="roi-calculator" className="py-24 sm:py-32 px-4 relative bg-transparent border-y border-white/[0.08] scroll-mt-16">
      <div className="max-w-[1024px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Impact Calculator</span>
          </div>
          <h2 className="heading-section text-[#FAF7F2]">
            Estimate your business <span className="text-[#A89F91]">returns.</span>
          </h2>
          <p className="text-lead text-[#A89F91]">
            Calculate the staff hours recovered and additional revenue captured from sub-15s response times.
          </p>
        </div>

        {/* Apple Pro Calculator Card */}
        <div className="apple-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Sliders */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#FAF7F2]">Monthly Inbound Inquiries</span>
                  <span className="text-[#E5C590] font-semibold">{formatCount(monthlyLeads)} leads</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#26221E] rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#FAF7F2]">Staff Handling Intake & Calls</span>
                  <span className="text-[#E5C590] font-semibold">{staffCount} people</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="1"
                  value={staffCount}
                  onChange={(e) => setStaffCount(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#26221E] rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#FAF7F2]">Average Deal / Client Value</span>
                  <span className="text-[#E5C590] font-semibold">₹{formatINR(dealValue)}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#26221E] rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#FAF7F2]">Daily Admin Hours / Staff</span>
                  <span className="text-[#E5C590] font-semibold">{hoursPerDay} hrs/day</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="0.5"
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#26221E] rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
                />
              </div>

            </div>

            {/* Results Display */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#1C1916] border border-[#E5C590]/20 space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-[#A89F91] uppercase tracking-wider block">
                    Staff Time Recovered
                  </span>
                  <span className="text-2xl font-semibold text-[#FAF7F2]">
                    {hoursSavedPerMonth} hours / month
                  </span>
                </div>

                <div>
                  <span className="text-xs text-[#A89F91] uppercase tracking-wider block">
                    Recovered Deals
                  </span>
                  <span className="text-2xl font-semibold text-[#FAF7F2]">
                    +{formatCount(recoveredDeals)} deals / month
                  </span>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <span className="text-xs text-[#A89F91] uppercase tracking-wider block">
                    Estimated Annual Value
                  </span>
                  <span className="text-3xl sm:text-4xl font-semibold text-[#E5C590] tracking-tight">
                    ₹{formatINR(estimatedAnnualValue)}
                  </span>
                </div>
              </div>

              <Link
                href="/contact#audit"
                className="w-full btn-primary text-center justify-center text-sm py-3"
              >
                Book Free Audit
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
