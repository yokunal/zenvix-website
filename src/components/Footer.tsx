"use client";

import React from "react";
import Link from "next/link";
import { Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B120E] border-t border-white/[0.08] pt-16 pb-12 px-4 text-[#A3B0A4] text-xs">
      <div className="max-w-[1024px] mx-auto space-y-10">
        
        {/* Footnote disclaimers */}
        <div className="border-b border-white/[0.08] pb-6 space-y-2 text-[11px] leading-relaxed text-[#6E7E70]">
          <p>
            * Turnkey deployment timeline is dependent on scope confirmation and API credential provisioning.
          </p>
          <p>
            Zenvix systems operate with isolated private customer data enclaves and zero public model retraining.
          </p>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#FBF8EE]">Autonomous Systems</h4>
            <ul className="space-y-2 text-[12px]">
              <li><Link href="/#solutions" className="hover:text-[#FBF8EE] transition-colors">AI Employee</Link></li>
              <li><Link href="/#solutions" className="hover:text-[#FBF8EE] transition-colors">Voice AI Receptionist</Link></li>
              <li><Link href="/#solutions" className="hover:text-[#FBF8EE] transition-colors">WhatsApp Desk</Link></li>
              <li><Link href="/#solutions" className="hover:text-[#FBF8EE] transition-colors">CRM Connector</Link></li>
              <li><Link href="/solutions" className="hover:text-[#FBF8EE] transition-colors">Solutions Catalogue</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#FBF8EE]">Explore</h4>
            <ul className="space-y-2 text-[12px]">
              <li><Link href="/solutions" className="hover:text-[#FBF8EE] transition-colors">Enterprise Capabilities</Link></li>
              <li><Link href="/pricing" className="hover:text-[#FBF8EE] transition-colors">Pricing & Packages</Link></li>
              <li><Link href="/industries" className="hover:text-[#FBF8EE] transition-colors">Industry Workflows</Link></li>
              <li><Link href="/contact#audit" className="hover:text-[#FBF8EE] transition-colors">Free Architecture Audit</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#FBF8EE]">Company</h4>
            <ul className="space-y-2 text-[12px]">
              <li><Link href="/about" className="hover:text-[#FBF8EE] transition-colors">About Zenvix</Link></li>
              <li><Link href="/contact" className="hover:text-[#FBF8EE] transition-colors">Contact Direct Desk</Link></li>
              <li><a href="tel:8509352128" className="hover:text-[#FBF8EE] transition-colors">8509352128</a></li>
              <li><a href="tel:8906467958" className="hover:text-[#FBF8EE] transition-colors">8906467958</a></li>
              <li><a href="mailto:zenvixautomation@gmail.com" className="hover:text-[#FBF8EE] transition-colors">zenvixautomation@gmail.com</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[#FBF8EE]">Privacy & Terms</h4>
            <ul className="space-y-2 text-[12px]">
              <li><Link href="#" className="hover:text-[#FBF8EE] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#FBF8EE] transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[#FBF8EE] transition-colors">Security Enclaves</Link></li>
              <li><Link href="#" className="hover:text-[#FBF8EE] transition-colors">SLA Guarantees</Link></li>
            </ul>
          </div>

        </div>

        {/* Legal Row */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6E7E70]">
          <div className="flex items-center gap-2">
            <span>Copyright © 2026 Zenvix Inc. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-[#FBF8EE] transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="#" className="hover:text-[#FBF8EE] transition-colors">Terms of Use</Link>
            <span>|</span>
            <Link href="#" className="hover:text-[#FBF8EE] transition-colors">Sales Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
