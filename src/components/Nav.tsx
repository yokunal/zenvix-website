"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  ArrowRight, 
  Bot
} from "lucide-react";

export function Nav() {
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Solutions", href: "/#solutions" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:pt-4 transition-all duration-300 pointer-events-none">
        <div
          className={`max-w-6xl mx-auto pointer-events-auto transition-all duration-300 rounded-xl px-5 sm:px-6 py-3.5 flex items-center justify-between ${
            scrolled
              ? "glass-header border-white/[0.12] bg-[#0A0A0F]/90 shadow-2xl"
              : "glass-header border-white/[0.08] bg-[#0A0A0F]/75"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group focus-visible:outline-none">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#12121A] border border-white/[0.12] group-hover:border-[#C6FF3D] transition-colors">
              <Bot className="w-4 h-4 text-[#F2F2F5] group-hover:text-[#C6FF3D] transition-colors" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-[#F2F2F5] group-hover:text-white transition-colors">
                ZENVIX
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D] shadow-[0_0_8px_#C6FF3D]" />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[#F2F2F5] ${
                    isActive ? "text-[#C6FF3D]" : "text-[#8E8AA0]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact#audit"
              className="btn-primary text-xs !py-2.5 !px-4"
            >
              <span>Book a Free Audit</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0A0A0F]" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg bg-[#12121A] border border-white/[0.1] text-[#F2F2F5] hover:text-[#C6FF3D] hover:border-white/[0.2] transition-colors focus-visible:ring-2 focus-visible:ring-[#C6FF3D]"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay Menu */}
      {mobileMenuOpen && (
        <div 
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0A0A0F] text-[#F2F2F5] flex flex-col justify-between p-6 md:hidden animate-in fade-in duration-200"
        >
          {/* Mobile Header with Close Button */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#12121A] border border-[#C6FF3D]/40">
                <Bot className="w-4 h-4 text-[#C6FF3D]" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-[#F2F2F5]">
                ZENVIX
              </span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-[#12121A] border border-white/[0.1] text-[#8E8AA0] hover:text-[#F2F2F5] transition-colors focus-visible:ring-2 focus-visible:ring-[#C6FF3D]"
              aria-label="Close Navigation Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Large Stacked Nav Links */}
          <div className="flex flex-col justify-center gap-6 my-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-extrabold tracking-tight text-[#8E8AA0] hover:text-[#C6FF3D] transition-colors py-2 flex items-center justify-between border-b border-white/[0.04]"
              >
                <span>{link.name}</span>
                <ArrowRight className="w-5 h-5 text-[#625E75]" />
              </Link>
            ))}
          </div>

          {/* Mobile Bottom CTA */}
          <div className="pt-6 border-t border-white/[0.08] space-y-3">
            <Link
              href="/contact#audit"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full py-4 text-sm font-bold text-center justify-center"
            >
              <span>Book a Free Audit</span>
              <ArrowRight className="w-4 h-4 text-[#0A0A0F]" />
            </Link>
            <p className="text-center text-xs text-[#625E75]">
              Zero pressure ● 15-minute operational review
            </p>
          </div>
        </div>
      )}
    </>
  );
}

// Backwards compatibility alias
export { Nav as Navbar };
