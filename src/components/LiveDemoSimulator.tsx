"use client";

import React, { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { 
  Bot, 
  Send, 
  Terminal as TerminalIcon, 
  CheckCircle2, 
  User, 
  Database, 
  Zap,
  RotateCcw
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
  const chatBottomRef = useRef<HTMLDivElement>(null);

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
      prompt: "We are looking to retain legal counsel for a $250k commercial contract breach.",
      reply: "Thank you for reaching out. A senior partner specializing in commercial litigation can review your case. I have qualified your inquiry and reserved a strategy call for tomorrow at 10:00 AM.",
      events: [
        { stage: "INBOUND LEAD INTAKE", detail: "Lead value: $250,000 | Domain: Commercial Law" },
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
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isProcessing]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputVal;
    if (!query.trim() || isProcessing) return;

    const timeStr = new Date().toLocaleTimeString();
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: timeStr,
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
            id: i.toString(),
            stage: ev.stage,
            status: "success",
            detail: ev.detail,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      }, (i + 1) * 500);
    });

    setTimeout(() => {
      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "agent",
        text: matched.reply,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, agentMsg]);
      setIsProcessing(false);

      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.8 },
        });
      } catch (e) {}
    }, matched.events.length * 500 + 300);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        sender: "agent",
        text: "Hello! I am your ZENVIX AI Agent. How can I assist your business operations today?",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
    setEventLogs([]);
    setIsProcessing(false);
  };

  return (
    <section className="py-24 px-4 relative bg-[#080808]">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFFF00]/10 border border-[#DFFF00]/30 text-[#DFFF00] text-xs font-mono tracking-widest uppercase">
            <TerminalIcon className="w-4 h-4 text-[#DFFF00]" />
            <span>INTERACTIVE REAL-TIME AI DEMO</span>
          </div>
          <h2 className="heading-section text-white">
            Test the AI Agent Engine <span className="text-[#DFFF00]">In Real Time</span>
          </h2>
          <p className="text-lead text-[#A3A3A0]">
            Select a scenario below or type a message. Watch the agent parse intent, execute business rules, and trigger automated CRM actions live.
          </p>
        </div>

        {/* Preset Prompt Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {presetScenarios.map((sc, i) => (
            <button
              key={i}
              onClick={() => handleSend(sc.prompt)}
              disabled={isProcessing}
              className="px-4 py-2.5 rounded-full text-xs font-mono bg-[#181818] border border-[#2A2A28] text-white hover:border-[#DFFF00]/60 hover:bg-[#181818] transition-all active:scale-95 disabled:opacity-50"
            >
              ⚡ Scenario: <span className="text-[#DFFF00] font-semibold">{sc.label}</span>
            </button>
          ))}
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-full text-xs font-mono bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Chat
          </button>
        </div>

        {/* Demo Split View - Left: Terminal Chat | Right: Event Execution Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Interactive Terminal Chat */}
          <div className="lg:col-span-7 enterprise-card p-6 bg-[#111111] border-[#2A2A28] h-[540px] flex flex-col">
            
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#2A2A28]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#DFFF00] animate-ping" />
                <span className="text-xs font-mono text-white font-bold tracking-wide">ZENVIX AGENT CHAT TERMINAL</span>
              </div>
              <span className="text-[10px] font-mono text-[#DFFF00] bg-[#DFFF00]/10 px-2.5 py-1 rounded-full border border-[#DFFF00]/30 font-semibold">
                STATUS: ONLINE
              </span>
            </div>

            {/* Chat Message Stream */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 font-mono text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                      msg.sender === "user"
                        ? "bg-white text-[#080808] font-bold"
                        : "bg-[#DFFF00] text-[#080808] font-bold"
                    }`}
                  >
                    {msg.sender === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  <div
                    className={`max-w-[82%] rounded-2xl p-4 border ${
                      msg.sender === "user"
                        ? "bg-[#181818] border-[#2A2A28] text-white rounded-tr-none"
                        : "bg-[#181818] border-[#DFFF00]/30 text-white rounded-tl-none"
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    <span className="block text-[9px] text-[#A3A3A0] mt-2 text-right">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isProcessing && (
                <div className="flex items-center gap-3 text-[#DFFF00] font-mono text-xs">
                  <div className="w-7 h-7 rounded-xl bg-[#DFFF00]/20 border border-[#DFFF00]/40 flex items-center justify-center">
                    <Bot className="w-4 h-4 animate-spin text-[#DFFF00]" />
                  </div>
                  <div className="flex items-center gap-1 bg-[#181818] px-4 py-2 rounded-2xl border border-[#2A2A28]">
                    <span>AI Agent evaluating business rules & triggering webhooks</span>
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce delay-100">.</span>
                    <span className="animate-bounce delay-200">.</span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="mt-4 pt-3 border-t border-[#2A2A28] flex items-center gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type a custom inquiry to trigger the automation..."
                disabled={isProcessing}
                className="flex-1 bg-[#181818] border border-[#2A2A28] rounded-full px-5 py-3 text-xs text-white placeholder-[#A3A3A0] focus:outline-none focus:border-[#DFFF00] font-mono"
              />
              <button
                type="submit"
                disabled={isProcessing || !inputVal.trim()}
                className="btn-primary !p-3 !rounded-full text-black hover:opacity-90 disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

          {/* Right Column: Live Simulated Automation Events & Webhooks */}
          <div className="lg:col-span-5 enterprise-card p-6 bg-[#111111] border-[#2A2A28] h-[540px] flex flex-col">
            
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#2A2A28]">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#DFFF00]" />
                <span className="text-xs font-mono text-white font-bold">AUTOMATION EVENT EXECUTION LOG</span>
              </div>
              <span className="text-[10px] font-mono text-[#DFFF00]">SYNCED</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 font-mono text-xs pr-1">
              {eventLogs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#A3A3A0] space-y-3">
                  <Database className="w-10 h-10 text-[#2A2A28] animate-pulse" />
                  <p className="text-xs">
                    Awaiting user interaction... Send a message or pick a scenario to watch live CRM sync, calendar reservation, & webhook events.
                  </p>
                </div>
              ) : (
                eventLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3.5 rounded-xl bg-[#181818] border border-[#DFFF00]/30 space-y-1.5 animate-in fade-in slide-in-from-right-2 duration-300"
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-[#DFFF00] font-bold tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#DFFF00]" />
                        {log.stage}
                      </span>
                      <span className="text-[#A3A3A0]">{log.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-white leading-snug">{log.detail}</p>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#2A2A28] flex items-center justify-between text-[10px] font-mono text-[#A3A3A0]">
              <span>AUTONOMOUS ENGINE: ACTIVE</span>
              <span className="text-[#DFFF00] font-semibold">0 HUMAN INTERVENTIONS</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
