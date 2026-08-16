"use client";

import React from "react";
import Link from "next/link";
import { Bot, Phone, Mail } from "lucide-react";

// Pixel-perfect SVG brand icons matching Lucide 24x24 stroke style
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A0A0F] border-t border-white/[0.08] pt-16 pb-12 px-4 text-[#8E8AA0]">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Brand & Tagline + Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#12121A] border border-white/[0.12] group-hover:border-[#C6FF3D] transition-colors">
                <Bot className="w-4 h-4 text-[#F2F2F5] group-hover:text-[#C6FF3D] transition-colors" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-[#F2F2F5]">
                  ZENVIX
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
              </div>
            </Link>

            <p className="text-xs text-[#8E8AA0] max-w-sm leading-relaxed">
              Autonomous AI systems for businesses that never sleep. We deploy 24/7 voice agents, WhatsApp intake, and automated lead capture.
            </p>

            {/* Direct Contact Info */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2.5 text-xs">
                <Phone className="w-3.5 h-3.5 text-[#C6FF3D] shrink-0" />
                <span className="font-mono">
                  <a href="tel:8509352128" className="hover:text-[#F2F2F5] transition-colors">
                    8509352128
                  </a>
                  <span className="mx-2 text-[#625E75]">/</span>
                  <a href="tel:8906467958" className="hover:text-[#F2F2F5] transition-colors">
                    8906467958
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-xs">
                <Mail className="w-3.5 h-3.5 text-[#C6FF3D] shrink-0" />
                <a 
                  href="mailto:zenvixautomation@gmail.com" 
                  className="hover:text-[#F2F2F5] transition-colors font-mono"
                >
                  zenvixautomation@gmail.com
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#12121A] border border-white/[0.08] text-[#8E8AA0] flex items-center justify-center hover:text-[#C6FF3D] hover:border-[#C6FF3D]/40 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#12121A] border border-white/[0.08] text-[#8E8AA0] flex items-center justify-center hover:text-[#C6FF3D] hover:border-[#C6FF3D]/40 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#12121A] border border-white/[0.08] text-[#8E8AA0] flex items-center justify-center hover:text-[#C6FF3D] hover:border-[#C6FF3D]/40 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Solutions Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-[#F2F2F5] font-bold tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="#solutions" className="hover:text-[#F2F2F5] transition-colors">24/7 Phone Answering</Link></li>
              <li><Link href="#solutions" className="hover:text-[#F2F2F5] transition-colors">WhatsApp Sales Inbox</Link></li>
              <li><Link href="#solutions" className="hover:text-[#F2F2F5] transition-colors">Automated Lead Pre-Screening</Link></li>
              <li><Link href="#solutions" className="hover:text-[#F2F2F5] transition-colors">Zero-Touch CRM Sync</Link></li>
            </ul>
          </div>

          {/* Column 3: Navigation Links Repeated */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-[#F2F2F5] font-bold tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/#solutions" className="hover:text-[#F2F2F5] transition-colors">Solutions</Link></li>
              <li><Link href="/about" className="hover:text-[#F2F2F5] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#F2F2F5] transition-colors">Contact</Link></li>
              <li><Link href="/contact#audit" className="hover:text-[#C6FF3D] transition-colors font-medium">Book Solution Audit</Link></li>
            </ul>
          </div>

          {/* Column 4: Data Privacy */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-[#F2F2F5] font-bold tracking-wider">
              Data Privacy
            </h4>
            <ul className="space-y-2 text-xs text-[#625E75]">
              <li>End-to-End Encryption</li>
              <li>Access-Controlled Logs</li>
              <li>Zero Model Retraining</li>
              <li>Tenant Data Isolation</li>
            </ul>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#625E75]">
          <p>© 2026 Zenvix. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Built for Modern B2B Operations</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
