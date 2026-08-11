"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Bot, 
  Menu, 
  X, 
  ArrowRight, 
  Layers, 
  Building2, 
  Terminal, 
  Calculator,
  ShieldCheck
} from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Solutions", href: "/solutions", icon: Layers },
    { name: "Industries", href: "/industries", icon: Building2 },
    { name: "How It Works", href: "/demo", icon: Terminal },
    { name: "ROI Calculator", href: "/#roi-calculator", icon: Calculator },
    { name: "About", href: "/about", icon: ShieldCheck },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:pt-5 transition-all duration-300 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto pointer-events-auto transition-all duration-300 rounded-full ${
          scrolled
            ? "glass-header py-3 px-6 shadow-2xl border-[#22251E]"
            : "glass-header py-3.5 px-6 border-[#22251E]"
        }`}
      >
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-[#161914] border border-[#22251E] group-hover:border-[#DFFF00] transition-colors">
              <Bot className="w-5 h-5 text-[#DFFF00] transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#DFFF00]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-[#F5F5F0] group-hover:text-[#DFFF00] transition-colors">
                  ZENVIX
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00] font-mono font-semibold">
                  AUTOMATION
                </span>
              </div>
              <span className="text-[9px] text-[#969A8C] tracking-widest font-mono uppercase">
                AI BUSINESS SYSTEMS
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#11130F] border border-[#22251E] rounded-full px-3 py-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#DFFF00]/15 text-[#DFFF00] border border-[#DFFF00]/30"
                      : "text-[#969A8C] hover:text-[#F5F5F0] hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#DFFF00]" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Business Primary Action */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-primary text-xs !py-2.5 !px-5"
            >
              <span>Book a Free Automation Audit</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#090A08]" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#161914] border border-[#22251E] text-[#F5F5F0]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden pointer-events-auto mt-3 max-w-6xl mx-auto glass-header rounded-3xl p-6 border-[#22251E] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#11130F] border border-[#22251E] text-[#F5F5F0] hover:text-[#DFFF00] hover:border-[#DFFF00]/30 transition-all"
                >
                  <Icon className="w-5 h-5 text-[#DFFF00]" />
                  <span className="font-medium text-sm">{link.name}</span>
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 btn-primary text-center justify-center text-sm py-3"
            >
              <span>Book a Free Automation Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
