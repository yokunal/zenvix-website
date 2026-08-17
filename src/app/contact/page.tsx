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
    <main className="min-h-screen bg-[#080706] text-[#FAF7F2] pt-24 pb-16">
      <Nav />

      <section id="audit" className="max-w-[720px] mx-auto px-4 py-12 space-y-10">
        
        <div className="text-center space-y-3">
          <div className="eyebrow-tag mx-auto">
            <span>Free 30-Minute Consultation</span>
          </div>
          <h1 className="heading-section text-[#FAF7F2]">
            Request an AI Architecture Audit
          </h1>
          <p className="text-lead text-[#A89F91]">
            Complete the intake below. We will analyze your inquiry flow and provide an automation roadmap.
          </p>
        </div>

        {/* Apple Pro Form Card in Desert Gold */}
        <div className="apple-card p-6 sm:p-10">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#E5C590]/20 text-[#E5C590] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-[#FAF7F2]">Audit Request Dispatched</h2>
              <p className="text-xs text-[#A89F91] max-w-md mx-auto">
                Thank you, {formData.name}. If WhatsApp did not open automatically, click the button below.
              </p>
              <div className="pt-2">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs px-6 py-2.5"
                >
                  Open in WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div style={{ display: "none" }} aria-hidden="true">
                <input
                  type="text"
                  name="botTrap"
                  tabIndex={-1}
                  value={botTrap}
                  onChange={(e) => setBotTrap(e.target.value)}
                />
              </div>

              {errorMessage && (
                <div className="p-3 rounded-lg bg-red-500/10 text-xs text-red-400">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#A89F91] font-medium block">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Sarah Jenkins"
                    className="w-full bg-[#1C1916] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#736C62] focus:outline-none focus:border-[#E5C590]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[#A89F91] font-medium block">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full bg-[#1C1916] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#736C62] focus:outline-none focus:border-[#E5C590]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#A89F91] font-medium block">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#1C1916] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#736C62] focus:outline-none focus:border-[#E5C590]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[#A89F91] font-medium block">Company / Practice</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Apex Specialty Clinic"
                    className="w-full bg-[#1C1916] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#736C62] focus:outline-none focus:border-[#E5C590]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#A89F91] font-medium block">Industry</label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full bg-[#1C1916] border border-white/[0.08] rounded-xl px-3 py-2.5 text-xs text-[#FAF7F2] focus:outline-none focus:border-[#E5C590]"
                  >
                    <option value="Healthcare">Healthcare & Clinics</option>
                    <option value="Legal">Legal & Law Firms</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Coaches & Consultants">Coaches & Consultants</option>
                    <option value="D2C & E-Commerce">D2C & E-Commerce</option>
                    <option value="SaaS Startups">SaaS Startups</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[#A89F91] font-medium block">Monthly Leads</label>
                  <select
                    value={formData.monthlyLeads}
                    onChange={(e) => setFormData({ ...formData, monthlyLeads: e.target.value })}
                    className="w-full bg-[#1C1916] border border-white/[0.08] rounded-xl px-3 py-2.5 text-xs text-[#FAF7F2] focus:outline-none focus:border-[#E5C590]"
                  >
                    <option value="Under 100">Under 100 / mo</option>
                    <option value="100-500">100 - 500 / mo</option>
                    <option value="500-2000">500 - 2,000 / mo</option>
                    <option value="2000+">2,000+ / mo</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary text-sm py-3"
              >
                {isSubmitting ? "Dispatching..." : "Book Free Solution Audit"}
              </button>

              <div className="text-[11px] text-[#A89F91] text-center">
                256-bit Encrypted Server-Side Transmission · Zero Spam
              </div>

            </form>
          )}
        </div>

        {/* Direct Contacts */}
        <div className="apple-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-[#A89F91]">
            Direct Desk: <a href="tel:8509352128" className="text-[#FAF7F2] hover:underline">8509352128</a> / <a href="tel:8906467958" className="text-[#FAF7F2] hover:underline">8906467958</a>
          </div>
          <a href="mailto:zenvixautomation@gmail.com" className="text-[#E5C590] hover:underline">
            zenvixautomation@gmail.com
          </a>
        </div>

      </section>

      <Footer />
    </main>
  );
}

export default ContactPage;
