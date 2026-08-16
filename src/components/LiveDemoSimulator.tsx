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
  ArrowRight,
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
      text: "Hello! I am your ZENVIX AI Agent. How can I assist your business operations today?",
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
        { stage: "INCOMING WEBSOCKET", detail: "Payload received via WhatsApp API (Patient ID: #9402)" },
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
        { stage: "CRM & DB SYNC", detail: "Upserted record into PostgreSQL database" },
        { stage: "ACTION TRIGGERED", detail: "Executed automated response & dispatch routine" },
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
      }, (i + 1) * 500);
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
    }, matched.events.length * 500 + 300);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        sender: "agent",
        text: "Hello! I am your ZENVIX AI Agent. How can I assist your business operations today?",
        timestamp: "10:00:01 AM",
      },
    ]);
    setEventLogs([]);
    setIsProcessing(false);
  };

  return (
    <section id="demo" className="py-24 sm:py-28 px-4 relative bg-white border-y border-[#E5E8E2] scroll-mt-24">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header: Interactive Live Demo */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8F5] border border-[#E5E8E2] text-[#171A17] text-xs font-mono font-semibold tracking-wide shadow-xs">
            <TerminalIcon className="w-3.5 h-3.5 text-[#171A17]" />
            <span>INTERACTIVE INTAKE DEMONSTRATION</span>
          </div>
          <h2 className="heading-section text-[#171A17]">
            See How Your Inquiries Are Handled <span className="relative inline-block px-1"><span className="editorial-italic font-normal">In Real Time</span><span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#C8FF00]/60 -z-10 rounded-xs" /></span>
          </h2>
          <p className="text-lead text-[#5F665F]">
            Select a common customer scenario below or type a custom question to see instant lead qualification and immediate calendar reservation.
          </p>
        </div>

        {/* INTERACTIVE LIVE TEST SANDBOX */}
        <div className="b2b-card bg-[#F7F8F5] p-6 sm:p-8 rounded-2xl border-[#E5E8E2] shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#EEF0EB]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#171A17] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#171A17]" />
                <span>SELECT PRESET SCENARIO OR TYPE CUSTOM MESSAGE</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#171A17]">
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
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-[#E5E8E2] text-[#171A17] hover:border-[#171A17] hover:shadow-xs transition-all disabled:opacity-50 cursor-pointer shadow-2xs"
                >
                  {sc.label}
                </button>
              ))}
              <button
                onClick={handleReset}
                className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-white border border-[#EEF0EB] text-[#5F665F] hover:text-[#171A17] transition-all flex items-center gap-1 shadow-2xs cursor-pointer"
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
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E8E2] overflow-hidden flex flex-col h-[360px] shadow-xs">
              
              {/* Chat Titlebar */}
              <div className="p-3 bg-[#F7F8F5] border-b border-[#EEF0EB] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-[#171A17] font-mono">Omnichannel Inbox (WhatsApp / Web)</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">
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
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                        m.sender === "user"
                          ? "bg-[#171A17] text-white"
                          : "bg-[#C8FF00] text-[#111111] font-bold border border-[#A8D900]"
                      }`}
                    >
                      {m.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    <div
                      className={`max-w-[80%] p-3 rounded-xl text-xs leading-relaxed shadow-2xs ${
                        m.sender === "user"
                          ? "bg-[#171A17] text-white rounded-tr-xs"
                          : "bg-[#F7F8F5] text-[#171A17] border border-[#E5E8E2] rounded-tl-xs"
                      }`}
                    >
                      <p>{m.text}</p>
                      <span
                        className={`text-[9px] font-mono mt-1 block ${
                          m.sender === "user" ? "text-gray-400 text-right" : "text-[#858B85]"
                        }`}
                      >
                        {m.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {isProcessing && (
                  <div className="flex items-center gap-2 text-xs text-[#5F665F] font-mono p-2">
                    <Bot className="w-3.5 h-3.5 animate-spin text-[#171A17]" />
                    <span>Zenvix AI is analyzing inquiry & verifying calendar availability...</span>
                  </div>
                )}
              </div>

              {/* Input Box */}
              <div className="p-2.5 bg-[#F7F8F5] border-t border-[#EEF0EB] flex items-center gap-2">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type a test customer message (e.g. 'I need an appointment tomorrow')..."
                  className="flex-1 text-xs px-3 py-2 bg-white border border-[#E5E8E2] rounded-lg text-[#171A17] focus:outline-none focus:border-[#171A17]"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isProcessing || !inputVal.trim()}
                  className="btn-primary text-xs !py-2 !px-3.5 !rounded-lg shrink-0 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>

            </div>

            {/* Right: Live Automated Event Execution Log */}
            <div className="lg:col-span-5 bg-[#171A17] text-white rounded-xl p-4 border border-[#2A302A] h-[360px] flex flex-col justify-between overflow-hidden shadow-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-[#2A302A]">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-[#C8FF00]" />
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      Live Telemetry & API Trace
                    </span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#2A302A] text-[#C8FF00]">
                    Sub-15s Latency
                  </span>
                </div>

                <div className="space-y-2 overflow-y-auto max-h-[250px] pr-1">
                  {eventLogs.length === 0 ? (
                    <div className="text-xs font-mono text-[#858B85] py-12 text-center">
                      <p>Waiting for inquiry trigger...</p>
                      <p className="text-[10px] text-[#5F665F] mt-1">Select a scenario above to observe live API and CRM execution traces.</p>
                    </div>
                  ) : (
                    eventLogs.map((ev) => (
                      <div
                        key={ev.id}
                        className="p-2 rounded-lg bg-[#242A24] border border-[#343D34] text-[11px] font-mono space-y-0.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[#C8FF00] font-bold text-[10px]">{ev.stage}</span>
                          <span className="text-emerald-400 text-[9px]">● SUCCESS</span>
                        </div>
                        <p className="text-[#D0D5CC] text-[10px] leading-tight">{ev.detail}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-[#2A302A] flex items-center justify-between text-[10px] font-mono text-[#858B85]">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Status: Autonomous Agent Active
                </span>
                <span className="text-[#C8FF00]">0 Staff Needed</span>
              </div>

            </div>

          </div>

          {/* Bottom Deployment CTA Strip */}
          <div className="pt-4 border-t border-[#EEF0EB] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#5F665F]">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Ready to deploy this exact customer intake flow for your business?</span>
            </div>

            <Link
              href="/contact#blueprint-form"
              className="btn-primary text-xs !py-2.5 !px-5 !rounded-xl font-bold whitespace-nowrap shadow-xs"
            >
              <span>Deploy This Solution</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#111111]" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
