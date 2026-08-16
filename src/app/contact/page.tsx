"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { 
  CheckCircle2, 
  Building2, 
  Mail, 
  User, 
  Phone,
  ArrowRight,
  MessageSquare
} from "lucide-react";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [confirmationId, setConfirmationId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "Healthcare",
    monthlyLeads: "100-500",
    challenge: "Slow Response Speed & Lost Leads",
  });

  const generateWhatsAppUrl = (data = formData) => {
    const rawMessage = `New AI Blueprint Request:
Name: ${data.name.trim()}
Email: ${data.email.trim()}
Phone: ${data.phone.trim()}
Company: ${data.company.trim() || "N/A"}
Industry: ${data.industry}
Monthly Leads: ${data.monthlyLeads}
Biggest Challenge: ${data.challenge}`;

    return `https://wa.me/918509352128?text=${encodeURIComponent(rawMessage)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const genId = `#ZENVIX-AI-${Math.floor(Math.random() * 89999) + 10000}`;
    setConfirmationId(genId);
    setSubmitted(true);

    const waUrl = generateWhatsAppUrl();

    // Trigger WhatsApp deep link in a new tab
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }

    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F2F2F5] pt-32 sm:pt-36">
      <Nav />

      <section id="audit" className="px-4 py-16 sm:py-20 relative bg-[#0A0A0F] scroll-mt-28">
        <span id="blueprint-form" className="scroll-mt-28 block" />
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div className="text-center space-y-3.5">
            <div className="eyebrow-tag mx-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF3D]" />
              <span>FREE OPERATIONAL AUDIT</span>
            </div>
            <h1 className="heading-section text-[#F2F2F5]">
              Request Your Free <span className="text-[#C6FF3D]">AI Architecture Audit</span>
            </h1>
            <p className="text-lead text-[#8E8AA0] max-w-2xl mx-auto">
              Complete the quick intake below. We will review your current call & lead workflow and provide a clear deployment plan with zero obligation.
            </p>
          </div>

          <div className="bg-[#12121A] p-6 sm:p-10 border border-white/[0.08] shadow-2xl rounded-2xl">
            
            {submitted ? (
              <div className="text-center py-12 space-y-5 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#C6FF3D]/10 text-[#C6FF3D] border border-[#C6FF3D]/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-[#F2F2F5]">Audit Request Dispatched!</h2>
                <p className="text-sm text-[#8E8AA0] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-[#F2F2F5] font-bold">{formData.name}</span>. Your request has been queued for WhatsApp handoff. If WhatsApp did not open automatically, click below:
                </p>

                <div className="p-4 rounded-xl bg-[#161622] border border-white/[0.08] font-mono text-xs text-[#C6FF3D] font-bold inline-block">
                  AUDIT ID: {confirmationId}
                </div>

                <div className="pt-2">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 text-xs py-3 px-6 text-[#0A0A0F]"
                  >
                    <MessageSquare className="w-4 h-4 text-[#0A0A0F]" />
                    <span>Open in WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0A0A0F]" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#625E75] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Sarah Jenkins"
                        className="w-full bg-[#181824] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-xs text-[#F2F2F5] placeholder-[#625E75] focus:outline-none focus:border-[#C6FF3D] font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#625E75] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@company.com"
                        className="w-full bg-[#181824] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-xs text-[#F2F2F5] placeholder-[#625E75] focus:outline-none focus:border-[#C6FF3D] font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#625E75] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-[#181824] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-xs text-[#F2F2F5] placeholder-[#625E75] focus:outline-none focus:border-[#C6FF3D] font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                      Company / Organization
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[#625E75] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Operations"
                        className="w-full bg-[#181824] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-xs text-[#F2F2F5] placeholder-[#625E75] focus:outline-none focus:border-[#C6FF3D] font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3: Industry & Volume */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                      Industry Sector
                    </label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full bg-[#181824] border border-white/[0.08] rounded-xl px-4 py-3 text-xs text-[#F2F2F5] focus:outline-none focus:border-[#C6FF3D] font-mono"
                    >
                      <option value="Healthcare">Healthcare & Clinics</option>
                      <option value="Legal">Legal & Law Firms</option>
                      <option value="Real Estate">Real Estate & Property</option>
                      <option value="Education">Education & Academies</option>
                      <option value="E-Commerce">E-Commerce & Retail</option>
                      <option value="Professional Services">Professional Services</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                      Estimated Monthly Inbound Inquiries
                    </label>
                    <select
                      value={formData.monthlyLeads}
                      onChange={(e) => setFormData({ ...formData, monthlyLeads: e.target.value })}
                      className="w-full bg-[#181824] border border-white/[0.08] rounded-xl px-4 py-3 text-xs text-[#F2F2F5] focus:outline-none focus:border-[#C6FF3D] font-mono"
                    >
                      <option value="Under 100">Under 100 inquiries/mo</option>
                      <option value="100-500">100 - 500 inquiries/mo</option>
                      <option value="500-2000">500 - 2,000 inquiries/mo</option>
                      <option value="2000+">2,000+ enterprise volume</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Biggest Operational Bottleneck */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#8E8AA0] uppercase font-bold block">
                    Primary Operational Problem *
                  </label>
                  <select
                    value={formData.challenge}
                    onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                    className="w-full bg-[#181824] border border-white/[0.08] rounded-xl px-4 py-3 text-xs text-[#F2F2F5] focus:outline-none focus:border-[#C6FF3D] font-mono"
                  >
                    <option value="Missed Calls">Missed calls during busy hours or after-hours</option>
                    <option value="Slow Follow-Up">Slow response times losing warm leads to competitors</option>
                    <option value="Manual Intake">Staff time wasted on manual scheduling and CRM data entry</option>
                    <option value="All of the above">All of the above (Full 24/7 Pipeline)</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full btn-primary text-center justify-center text-sm py-4 cursor-pointer font-bold"
                >
                  <span>Book Free Solution Audit</span>
                  <ArrowRight className="w-4 h-4 text-[#0A0A0F]" />
                </button>

              </form>
            )}

          </div>

          {/* Quick Direct Contacts */}
          <div className="bg-[#12121A] p-6 sm:p-8 rounded-2xl border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-sm font-bold text-[#F2F2F5]">Direct Solutions Desk</h3>
              <p className="text-xs text-[#8E8AA0]">Speak directly with a systems architect.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181824] border border-white/[0.08]">
                <Phone className="w-3.5 h-3.5 text-[#C6FF3D]" />
                <a href="tel:8509352128" className="font-semibold text-[#F2F2F5] hover:text-[#C6FF3D] transition-colors">
                  8509352128
                </a>
                <span className="text-[#625E75]">/</span>
                <a href="tel:8906467958" className="font-semibold text-[#F2F2F5] hover:text-[#C6FF3D] transition-colors">
                  8906467958
                </a>
              </div>

              <a
                href="mailto:zenvixautomation@gmail.com"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181824] border border-white/[0.08] text-[#F2F2F5] hover:border-[#C6FF3D] transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C6FF3D]" />
                <span>zenvixautomation@gmail.com</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

export default ContactPage;
