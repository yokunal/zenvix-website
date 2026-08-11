"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { 
  CheckCircle2, 
  Building2, 
  Mail, 
  User, 
  Phone,
  ArrowRight
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "Healthcare",
    monthlyLeads: "100-500",
    primaryGoal: "Lead Qualification & Booking",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err) {}
  };

  return (
    <main className="min-h-screen bg-[#080808] text-white pt-36">
      <Navbar />

      <section className="px-4 py-16 relative bg-[#080808]">
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div className="text-center space-y-4">
            <span className="text-xs font-mono text-[#DFFF00] font-bold uppercase tracking-widest bg-[#DFFF00]/10 px-3.5 py-1.5 rounded-full border border-[#DFFF00]/30">
              BUILD YOUR CUSTOM AI PLATFORM
            </span>
            <h1 className="heading-section text-white">
              Request Your AI Automation <span className="text-[#DFFF00]">Blueprint</span>
            </h1>
            <p className="text-lead text-[#A3A3A0]">
              Complete the intake questionnaire below. Our senior AI architecture team will analyze your workflow and deliver a turnkey deployment plan within 24 hours.
            </p>
          </div>

          <div className="enterprise-card bg-[#111111] p-6 sm:p-10 border-[#2A2A28]">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#DFFF00]/20 text-[#DFFF00] border border-[#DFFF00]/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-white">Automation Request Received!</h2>
                <p className="text-sm text-[#A3A3A0] max-w-md mx-auto">
                  Thank you, <span className="text-[#DFFF00] font-semibold">{formData.name}</span>. Our senior AI architect has received your spec for <span className="text-[#DFFF00] font-semibold">{formData.company || "your business"}</span> and is generating your custom pipeline architecture.
                </p>
                <div className="p-4 rounded-xl bg-[#181818] border border-[#DFFF00]/30 font-mono text-xs text-[#DFFF00] inline-block">
                  CONFIRMATION ID: #ZENVIX-AI-{(Math.floor(Math.random() * 89999) + 10000)}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white font-bold block">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#A3A3A0] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Sarah Jenkins"
                        className="w-full bg-[#181818] border border-[#2A2A28] rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-[#A3A3A0] focus:outline-none focus:border-[#DFFF00] font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white font-bold block">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#A3A3A0] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@netraclinic.com"
                        className="w-full bg-[#181818] border border-[#2A2A28] rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-[#A3A3A0] focus:outline-none focus:border-[#DFFF00] font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white font-bold block">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#A3A3A0] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 019-2831"
                        className="w-full bg-[#181818] border border-[#2A2A28] rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-[#A3A3A0] focus:outline-none focus:border-[#DFFF00] font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white font-bold block">
                      Company / Clinic Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[#A3A3A0] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Netra Healthcare Solutions"
                        className="w-full bg-[#181818] border border-[#2A2A28] rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-[#A3A3A0] focus:outline-none focus:border-[#DFFF00] font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3: Industry & Volume Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white font-bold block">
                      Target Industry Sector
                    </label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full bg-[#181818] border border-[#2A2A28] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#DFFF00] font-mono"
                    >
                      <option value="Healthcare">Healthcare & Clinics</option>
                      <option value="Legal">Legal & Law Firms</option>
                      <option value="Real Estate">Real Estate & Property</option>
                      <option value="Education">Education & Academies</option>
                      <option value="E-Commerce">E-Commerce & Brands</option>
                      <option value="Professional Services">Professional Services</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-white font-bold block">
                      Estimated Monthly Inbound Leads
                    </label>
                    <select
                      value={formData.monthlyLeads}
                      onChange={(e) => setFormData({ ...formData, monthlyLeads: e.target.value })}
                      className="w-full bg-[#181818] border border-[#2A2A28] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#DFFF00] font-mono"
                    >
                      <option value="Under 100">Under 100 inquiries/mo</option>
                      <option value="100-500">100 - 500 inquiries/mo</option>
                      <option value="500-2000">500 - 2,000 inquiries/mo</option>
                      <option value="2000+">2,000+ enterprise volume</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full btn-primary text-center justify-center text-sm py-4"
                >
                  <span>Request AI Architecture Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </form>
            )}

          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
