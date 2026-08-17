"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { 
  Bot, 
  Send, 
  Terminal as TerminalIcon, 
  User, 
  Zap, 
  RotateCcw, 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2 
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "agent";
  text: string;
  timestamp: string;
}

interface EventLog {
  id: string;
  stage: string;
  status: "pending" | "success" | "active";
  detail: string;
  timestamp: string;
}

export function LiveDemoSimulator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "agent",
      text: "Hello! I am your ZENVIX Autonomous AI Agent. How can I assist your business intake today?",
      timestamp: "10:00:01 AM",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [eventLogs, setEventLogs] = useState<EventLog[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  const presetScenarios = [
    {
      label: "Healthcare Surgery Triage",
      prompt: "Hi, I need an urgent pre-assessment consultation for LASIK eye surgery this Friday.",
      reply: "I can certainly help you schedule a LASIK pre-assessment! We have openings on Friday at 2:00 PM and 4:30 PM with Dr. Sharma. Which time works best for you?",
      events: [
        { stage: "INCOMING WEBSOCKET", detail: "Payload received via WhatsApp Cloud API (Patient ID: #9402)" },
        { stage: "NLP INTENT PARSER", detail: "Intent: Eye Surgery Pre-Assessment | Urgency: High | Confidence: 99.8%" },
        { stage: "EMR / CALENDAR QUERY", detail: "Querying Doctor Schedule API → 2 Slots Available (Fri 14:00, 16:30)" },
        { stage: "AI DECISION ENGINE", detail: "Formulating response with available appointment options" },
      ],
    },
    {
      label: "Legal Consultation Intake",
      prompt: "We are looking to retain legal counsel for a ₹2 Crore commercial contract breach.",
      reply: "Thank you for reaching out. A senior partner specializing in commercial litigation can review your case. I have qualified your inquiry and reserved a strategy call for tomorrow at 10:00 AM.",
      events: [
        { stage: "INBOUND LEAD INTAKE", detail: "Lead value: ₹2,00,00,000 | Domain: Commercial Law" },
        { stage: "QUALIFICATION RULES", detail: "Score: 98/100 → Auto-Routed to Senior Partner Tier" },
        { stage: "SALESFORCE CRM SYNC", detail: "Created Lead Object #LD-8831 | Status: High Priority Qualified" },
        { stage: "CALENDAR & SMS DISPATCH", detail: "Calendar invite sent & SMS confirmation triggered to prospect" },
      ],
    },
    {
      label: "Real Estate Property Tour",
      prompt: "I'd like to tour the luxury penthouse property on Ocean Drive this Saturday.",
      reply: "Great choice! The Ocean Drive Penthouse is available for private viewing Saturday at 11:00 AM or Sunday at 3:00 PM. Shall I confirm Saturday at 11:00 AM for you?",
      events: [
        { stage: "PROPERTY MATCHING", detail: "Listing: #PENT-009 | Buyer Budget: Ultra Luxury" },
        { stage: "AGENT QUALIFICATION", detail: "Pre-verified buyer mortgage pre-approval status" },
        { stage: "CRM AUTO-ENTRY", detail: "Added prospect to Luxury Pipeline & notified Listing Director" },
      ],
    },
  ];

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isProcessing]);

  const msgCounterRef = React.useRef(10);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputVal;
    if (!query.trim() || isProcessing) return;

    msgCounterRef.current += 1;
    const userMsgId = `msg-user-${msgCounterRef.current}`;
    const userMsg: Message = {
      id: userMsgId,
      sender: "user",
      text: query,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputVal("");
    setIsProcessing(true);

    const matched = presetScenarios.find(
      (s) => s.prompt.toLowerCase() === query.toLowerCase()
    ) || {
      label: "Custom Inquiry",
      prompt: query,
      reply: `Understood! I have processed your inquiry ("${query}"), evaluated your business requirements, and dispatched the automated payload to your CRM and team calendar.`,
      events: [
        { stage: "NLP PARSE", detail: `Parsing query: "${query.slice(0, 30)}..."` },
        { stage: "INTENT ENGINE", detail: "Intent parsed as High-Value Business Inquiry" },
        { stage: "CRM & DB SYNC", detail: "Upserted record into PostgreSQL database with zero human lag" },
        { stage: "ACTION TRIGGERED", detail: "Executed automated calendar lock & confirmation dispatch" },
      ],
    };

    setEventLogs([]);
    matched.events.forEach((ev, i) => {
      setTimeout(() => {
        setEventLogs((prev) => [
          ...prev,
          {
            id: `event-${i}-${msgCounterRef.current}`,
            stage: ev.stage,
            status: "success",
            detail: ev.detail,
            timestamp: "Just now",
          },
        ]);
      }, (i + 1) * 450);
    });

    setTimeout(() => {
      msgCounterRef.current += 1;
      const agentMsg: Message = {
        id: `msg-agent-${msgCounterRef.current}`,
        sender: "agent",
        text: matched.reply,
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, agentMsg]);
      setIsProcessing(false);

      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.8 },
        });
      } catch {
        // ignore
      }
    }, matched.events.length * 450 + 300);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        sender: "agent",
        text: "Hello! I am your ZENVIX Autonomous AI Agent. How can I assist your business intake today?",
        timestamp: "10:00:01 AM",
      },
    ]);
    setEventLogs([]);
    setIsProcessing(false);
  };

  return (
    <section id="demo" className="py-24 sm:py-28 px-4 relative bg-transparent border-y border-white/[0.08] scroll-mt-24">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="eyebrow-tag mx-auto">
            <TerminalIcon className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>INTERACTIVE INTAKE DEMONSTRATION</span>
          </div>
          <h2 className="heading-section text-[#F8FAFC]">
            See How Your Inquiries Are Handled <span className="gradient-text-cyan">In Real Time</span>
          </h2>
          <p className="text-lead text-[#94A3B8]">
            Select a common customer scenario below or type a custom question to observe instant lead qualification and automated calendar reservation.
          </p>
        </div>

        {/* INTERACTIVE LIVE TEST SANDBOX */}
        <div className="double-bezel shadow-2xl">
          <div className="double-bezel-inner p-6 sm:p-8 space-y-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#00F0FF] uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>SELECT PRESET SCENARIO OR TYPE CUSTOM MESSAGE</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                  Try a Live Customer Enquiry Below
                </h3>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {presetScenarios.map((sc, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(sc.prompt)}
                    disabled={isProcessing}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#101524] border border-white/[0.08] text-[#F8FAFC] hover:border-[#00F0FF]/50 hover:bg-[#161D31] transition-all disabled:opacity-50 cursor-pointer shadow-sm"
                  >
                    {sc.label}
                  </button>
                ))}
                <button
                  onClick={handleReset}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-full bg-[#0B0E19] border border-white/[0.08] text-[#94A3B8] hover:text-white transition-all flex items-center gap-1 cursor-pointer"
                  title="Reset simulation"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Chat & Event Log Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left: Chat Window */}
              <div className="lg:col-span-7 bg-[#090C16] rounded-2xl border border-white/[0.08] overflow-hidden flex flex-col h-[380px] shadow-inner">
                
                {/* Chat Titlebar */}
                <div className="p-3.5 bg-[#0D111A] border-b border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                    <span className="font-bold text-[#F8FAFC] font-mono">Omnichannel Inbox (Voice / WhatsApp / Web)</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-2.5 py-0.5 rounded-full border border-[#00F0FF]/30 font-bold">
                    AI Agent Online
                  </span>
                </div>

                {/* Message List */}
                <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-3 font-sans">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                          m.sender === "user"
                            ? "bg-white text-[#06080F] font-bold"
                            : "bg-gradient-to-br from-[#00F0FF] to-[#38BDF8] text-[#06080F] font-bold shadow-[0_0_10px_rgba(0,240,255,0.35)]"
                        }`}
                      >
                        {m.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                      </div>

                      <div
                        className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                          m.sender === "user"
                            ? "bg-[#161D31] text-white border border-white/[0.08]"
                            : "bg-[#0F1422] text-[#F8FAFC] border border-white/[0.06]"
                        }`}
                      >
                        <p>{m.text}</p>
                        <span
                          className={`text-[9.5px] font-mono mt-1.5 block ${
                            m.sender === "user" ? "text-slate-400 text-right" : "text-[#64748B]"
                          }`}
                        >
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}

                  {isProcessing && (
                    <div className="flex items-center gap-2 text-xs text-[#00F0FF] font-mono p-2">
                      <Bot className="w-3.5 h-3.5 animate-spin text-[#00F0FF]" />
                      <span>Zenvix AI is analyzing inquiry & verifying calendar availability...</span>
                    </div>
                  )}
                </div>

                {/* Input Box */}
                <div className="p-3 bg-[#0D111A] border-t border-white/[0.06] flex items-center gap-2">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type a test customer message (e.g. 'I need an appointment tomorrow')..."
                    className="flex-1 text-xs px-3.5 py-2.5 bg-[#161D31] border border-white/[0.08] rounded-xl text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#00F0FF] font-sans"
                  />
                  <button
                    onClick={() => handleSend()}
                    disabled={isProcessing || !inputVal.trim()}
                    className="btn-primary text-xs !py-2.5 !px-4 !min-h-[38px] shrink-0 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </div>

              </div>

              {/* Right: Live Automated Event Execution Log */}
              <div className="lg:col-span-5 bg-[#0B0E19] text-white rounded-2xl p-4.5 border border-white/[0.08] h-[380px] flex flex-col justify-between overflow-hidden shadow-inner">
                <div className="space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-[#00F0FF]" />
                      <span className="text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider">
                        Live Telemetry & API Trace
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 font-bold">
                      Sub-15s Latency
                    </span>
                  </div>

                  <div className="space-y-2 overflow-y-auto max-h-[260px] pr-1">
                    {eventLogs.length === 0 ? (
                      <div className="text-xs font-mono text-[#64748B] py-14 text-center">
                        <p>Waiting for inquiry trigger...</p>
                        <p className="text-[10.5px] text-[#475569] mt-1">Select a scenario above to observe live API and CRM execution traces.</p>
                      </div>
                    ) : (
                      eventLogs.map((ev) => (
                        <div
                          key={ev.id}
                          className="p-2.5 rounded-xl bg-[#131926] border border-white/[0.06] text-[11px] font-mono space-y-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[#00F0FF] font-bold text-[10px]">{ev.stage}</span>
                            <span className="text-emerald-400 text-[9.5px]">● SUCCESS</span>
                          </div>
                          <p className="text-[#94A3B8] text-[10.5px] leading-tight">{ev.detail}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Status: Autonomous Agent Active
                  </span>
                  <span className="text-[#00F0FF] font-bold">0 Staff Needed</span>
                </div>

              </div>

            </div>

            {/* Bottom Deployment CTA Strip */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <span>Ready to deploy this exact customer intake flow for your business?</span>
              </div>

              <Link
                href="/contact#audit"
                className="btn-primary text-xs !py-2.5 !px-5 font-bold whitespace-nowrap group"
              >
                <span>Deploy This Solution</span>
                <div className="w-5 h-5 rounded-full bg-[#06080F]/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                  <ArrowUpRight className="w-3 h-3 text-[#06080F]" />
                </div>
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
