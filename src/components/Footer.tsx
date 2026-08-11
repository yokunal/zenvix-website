"use client";

import React from "react";
import Link from "next/link";
import { Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#2A2A28] pt-16 pb-12 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand & Operational Status */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#181818] border border-[#2A2A28]">
                <Bot className="w-5 h-5 text-[#DFFF00]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg text-white">ZENVIX</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00] font-mono">
                    AUTOMATION
                  </span>
                </div>
                <span className="text-[10px] text-[#A3A3A0] font-mono tracking-wider">
                  ENTERPRISE AGENTIC PLATFORM
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#A3A3A0] max-w-sm leading-relaxed">
              Engineering autonomous AI agents, omnichannel lead qualification systems, and real-time CRM automation pipelines for modern B2B enterprises.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#DFFF00] animate-ping" />
              <span>All Systems Operational ● 99.99% SLA Uptime</span>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              AI Solutions
            </h4>
            <ul className="space-y-2 text-xs text-[#A3A3A0]">
              <li><Link href="/solutions" className="hover:text-[#DFFF00] transition-colors">Omnichannel AI Agents</Link></li>
              <li><Link href="/solutions" className="hover:text-[#DFFF00] transition-colors">Lead Qualification & CRM Sync</Link></li>
              <li><Link href="/solutions" className="hover:text-[#DFFF00] transition-colors">Smart Calendar Dispatch</Link></li>
              <li><Link href="/solutions" className="hover:text-[#DFFF00] transition-colors">Document OCR Extraction</Link></li>
              <li><Link href="/solutions" className="hover:text-[#DFFF00] transition-colors">AI Telephony Voice Agents</Link></li>
            </ul>
          </div>

          {/* Col 3: Target Industries */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              Target Industries
            </h4>
            <ul className="space-y-2 text-xs text-[#A3A3A0]">
              <li><Link href="/industries" className="hover:text-[#DFFF00] transition-colors">Healthcare & Clinics</Link></li>
              <li><Link href="/industries" className="hover:text-[#DFFF00] transition-colors">Legal & Law Firms</Link></li>
              <li><Link href="/industries" className="hover:text-[#DFFF00] transition-colors">Real Estate & Property</Link></li>
              <li><Link href="/industries" className="hover:text-[#DFFF00] transition-colors">Education & Academies</Link></li>
              <li><Link href="/industries" className="hover:text-[#DFFF00] transition-colors">E-Commerce & Brands</Link></li>
            </ul>
          </div>

          {/* Col 4: Platform & Architecture */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              Company & Specs
            </h4>
            <ul className="space-y-2 text-xs text-[#A3A3A0]">
              <li><Link href="/demo" className="hover:text-[#DFFF00] transition-colors">Interactive Live Sandbox</Link></li>
              <li><Link href="/about" className="hover:text-[#DFFF00] transition-colors">Enterprise Architecture</Link></li>
              <li><Link href="/about" className="hover:text-[#DFFF00] transition-colors">SOC 2 & HIPAA Security</Link></li>
              <li><Link href="/contact" className="hover:text-[#DFFF00] transition-colors">Schedule AI Architecture Call</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-[#2A2A28] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A3A3A0]">
          <p>© {new Date().getFullYear()} ZENVIX AUTOMATION. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>HIPAA Compliant</span>
            <span>SOC 2 Ready</span>
            <span>AES-256 Encrypted</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
