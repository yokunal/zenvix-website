"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Check } from "lucide-react";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationId, setConfirmationId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [botTrap, setBotTrap] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "Healthcare",
    monthlyLeads: "100-500",
    challenge: "Slow Response Speed & Lost Leads",
  });

  const generateWhatsAppUrl = (data = formData, id = confirmationId) => {
    const rawMessage = `New AI Architecture Audit Request:
Audit ID: ${id || "#ZENVIX-AI"}
Name: ${data.name.trim()}
Email: ${data.email.trim()}
Phone: ${data.phone.trim()}
Company: ${data.company.trim() || "N/A"}
Industry: ${data.industry}
Monthly Leads: ${data.monthlyLeads}
Primary Challenge: ${data.challenge}`;

    return `https://wa.me/918509352128?text=${encodeURIComponent(rawMessage)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const localAuditId = `#ZENVIX-AI-${Math.floor(Math.random() * 89999) + 10000}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, auditId: localAuditId, botTrap }),
      });

      const data = await res.json();
      const finalId = data.auditId || localAuditId;

      setConfirmationId(finalId);
      setSubmitted(true);

      const waUrl = generateWhatsAppUrl(formData, finalId);
      if (typeof window !== "undefined") {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }

      try {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
    } catch {
      setConfirmationId(localAuditId);
      setSubmitted(true);
      if (typeof window !== "undefined") {
        window.open(generateWhatsAppUrl(formData, localAuditId), "_blank", "noopener,noreferrer");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0B120E] text-[#FBF8EE] pt-24 pb-16">
      <Nav />

      <section id="audit" className="max-w-[720px] mx-auto px-4 py-12 space-y-10">
        
        <div className="text-center space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Free 30-Minute Consultation</span>
          </div>
          <h1 className="heading-section text-[#FBF8EE]">
            Request an AI Architecture Audit
          </h1>
          <p className="text-lead text-[#A3B0A4]">
            Complete the intake below. We will analyze your inquiry flow and provide an automation roadmap.
          </p>
        </div>

        {/* Apple Pro Form Card in Cream & Olive */}
        <div className="apple-card p-6 sm:p-10">
          {submitted ? (
            <div className="text-center py-8 space-y-6 animate-in fade-in duration-300">
              <div className="w-12 h-12 rounded-full bg-[#84A98C]/20 border border-[#84A98C]/40 text-[#A7C4A0] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-[#FBF8EE]">
                  Audit Request Received
                </h3>
                <p className="text-xs text-[#A3B0A4] max-w-md mx-auto">
                  Your reference ID is <span className="font-mono text-[#A7C4A0] font-semibold">{confirmationId}</span>. A senior solutions engineer will review your intake within 2 business hours.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs w-full sm:w-auto"
                >
                  Open WhatsApp Thread Now
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary text-xs w-full sm:w-auto"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Honeypot Bot Trap */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="website_trap"
                  tabIndex={-1}
                  value={botTrap}
                  onChange={(e) => setBotTrap(e.target.value)}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A3B0A4] block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rajesh Verma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] placeholder:text-[#6E7E70] focus:border-[#84A98C] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A3B0A4] block">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rajesh@clinic.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] placeholder:text-[#6E7E70] focus:border-[#84A98C] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A3B0A4] block">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] placeholder:text-[#6E7E70] focus:border-[#84A98C] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A3B0A4] block">
                    Company / Clinic Name
                  </label>
                  <input
                    type="text"
                    placeholder="Verma Eye Care"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] placeholder:text-[#6E7E70] focus:border-[#84A98C] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A3B0A4] block">
                    Industry Domain
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] focus:border-[#84A98C] focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="Healthcare">Healthcare & Clinics</option>
                    <option value="Real Estate">Commercial & Real Estate</option>
                    <option value="Legal">Litigation & Law Firms</option>
                    <option value="Coaches & Consultants">Coaches & Consultants</option>
                    <option value="D2C & E-Commerce">D2C & Retail Brands</option>
                    <option value="SaaS Startups">B2B SaaS & Tech</option>
                    <option value="Other">Other High-Touch Business</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A3B0A4] block">
                    Monthly Inquiry Volume
                  </label>
                  <select
                    value={formData.monthlyLeads}
                    onChange={(e) => setFormData({ ...formData, monthlyLeads: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] focus:border-[#84A98C] focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="< 100">&lt; 100 inquiries / mo</option>
                    <option value="100-500">100 – 500 inquiries / mo</option>
                    <option value="500-2000">500 – 2,000 inquiries / mo</option>
                    <option value="2000+">2,000+ inquiries / mo</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#A3B0A4] block">
                  Primary Bottleneck
                </label>
                <select
                  value={formData.challenge}
                  onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#17241C] border border-white/[0.08] text-sm text-[#FBF8EE] focus:border-[#84A98C] focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="Slow Response Speed & Lost Leads">Slow response speed (losing leads to fast competitors)</option>
                  <option value="Missed Calls During Peak Shifts">Missed calls during surgery, consultations, or after-hours</option>
                  <option value="Manual WhatsApp Typing & Intake">Manual WhatsApp messaging & repetitive FAQ typing</option>
                  <option value="Unqualified Leads Wasting Calendar Time">Unqualified leads wasting senior consultation calendar time</option>
                  <option value="Other Custom Workflow">Other custom workflow challenge</option>
                </select>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                  {errorMessage}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary text-sm py-3.5 font-semibold justify-center"
                >
                  {isSubmitting ? "Generating Custom Scope..." : "Request Free Architecture Audit"}
                </button>
              </div>

              <div className="text-center text-[11px] text-[#6E7E70]">
                Strict confidentiality. Your data is never shared or used to train public language models.
              </div>
            </form>
          )}
        </div>

      </section>

      <Footer />
    </main>
  );
}

export default ContactPage;
