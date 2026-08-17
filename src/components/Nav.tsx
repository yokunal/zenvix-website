"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bot, ArrowRight, Menu, X } from "lucide-react";

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 apple-nav transition-all duration-200">
      <div className="max-w-[1024px] mx-auto px-4 h-12 flex items-center justify-between">
        
        {/* Apple-style Brand / Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2 text-[#FAF7F2] hover:opacity-80 transition-opacity focus:outline-none"
          aria-label="Zenvix Home"
        >
          <div className="w-5 h-5 rounded-md bg-[#E5C590]/20 flex items-center justify-center">
            <Bot className="w-3.5 h-3.5 text-[#E5C590]" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-[#FAF7F2]">
            Zenvix
          </span>
        </Link>

        {/* Apple Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-[12px] font-normal tracking-[-0.01em] text-[#A89F91]">
          <Link href="/#solutions" className="hover:text-[#FAF7F2] transition-colors">
            AI Employee
          </Link>
          <Link href="/#solutions" className="hover:text-[#FAF7F2] transition-colors">
            Voice AI
          </Link>
          <Link href="/solutions" className="hover:text-[#FAF7F2] transition-colors">
            Solutions
          </Link>
          <Link href="/#roi-calculator" className="hover:text-[#FAF7F2] transition-colors">
            ROI Calculator
          </Link>
          <Link href="/pricing" className="hover:text-[#FAF7F2] transition-colors">
            Pricing
          </Link>
          <Link href="/about" className="hover:text-[#FAF7F2] transition-colors">
            About
          </Link>
        </nav>

        {/* Right Action Button */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="/contact#audit"
            className="btn-primary text-[12px] font-semibold tracking-[-0.01em] !min-h-[32px] !px-4 !py-1"
          >
            Book Free Audit
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1 text-[#A89F91] hover:text-[#FAF7F2] transition-colors focus:outline-none cursor-pointer"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-12 z-40 bg-[#080706]/95 backdrop-blur-2xl flex flex-col justify-between p-6 animate-in fade-in duration-200">
          <nav className="flex flex-col gap-4 text-lg font-medium text-[#A89F91] pt-4">
            <Link
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              AI Employee
            </Link>
            <Link
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              Voice AI Receptionist
            </Link>
            <Link
              href="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              Solutions Catalogue
            </Link>
            <Link
              href="/#roi-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              ROI Calculator
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              Pricing & Packages
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#FAF7F2] transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-6 border-t border-white/[0.08] space-y-3">
            <Link
              href="/contact#audit"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-primary text-center justify-center text-sm py-3 font-semibold flex items-center gap-2"
            >
              <span>Book a Free Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export { Nav as Navbar };
