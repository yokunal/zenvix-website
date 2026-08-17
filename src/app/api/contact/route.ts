import { NextResponse } from "next/server";

// Simple in-memory rate limiting to prevent spam floods (10 requests per minute per IP)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const limit = 10; // max 10 requests per minute

  const record = rateLimitMap.get(ip);
  if (!record || now - record.lastReset > windowMs) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return false;
  }

  if (record.count >= limit) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(req: Request) {
  try {
    // 1. IP Rate Limiting (Protects from DDoS & bot floods)
    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      name,
      email,
      phone,
      company = "N/A",
      industry = "Healthcare",
      monthlyLeads = "100-500",
      challenge = "Slow Response Speed",
      auditId,
      botTrap, // Invisible honeypot field for bot deterrence
    } = body;

    // 2. Honeypot check: If the hidden bot field is filled, silently discard without notifying the bot
    if (botTrap && botTrap.trim().length > 0) {
      return NextResponse.json({ success: true, auditId: auditId || "TRAPPED" });
    }

    // 3. Strict Server-Side Validation & Sanitization
    if (!name || typeof name !== "string" || name.trim().length < 2 || name.length > 100) {
      return NextResponse.json({ error: "Invalid name provided." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim()) || email.length > 150) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    if (!phone || typeof phone !== "string" || phone.trim().length < 6 || phone.length > 40) {
      return NextResponse.json({ error: "Invalid phone number." }, { status: 400 });
    }

    // Clean, sanitized payload
    const safePayload = {
      timestamp: new Date().toISOString(),
      auditId: typeof auditId === "string" && auditId.startsWith("#ZENVIX-") ? auditId : `#ZENVIX-AI-${Math.floor(Math.random() * 89999) + 10000}`,
      name: name.trim().slice(0, 100),
      email: email.trim().toLowerCase().slice(0, 150),
      phone: phone.trim().slice(0, 40),
      company: typeof company === "string" ? company.trim().slice(0, 120) : "N/A",
      industry: typeof industry === "string" ? industry.trim().slice(0, 80) : "Healthcare",
      monthlyLeads: typeof monthlyLeads === "string" ? monthlyLeads.trim().slice(0, 50) : "100-500",
      challenge: typeof challenge === "string" ? challenge.trim().slice(0, 200) : "N/A",
    };

    // 4. Server-to-Server Google Sheet Dispatch
    // (Google webhook URL is kept 100% private on server, NEVER exposed in client JS bundle)
    const googleSheetWebhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;

    if (googleSheetWebhook && googleSheetWebhook.startsWith("https://script.google.com/")) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout

        const response = await fetch(googleSheetWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(safePayload),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          console.warn("[Zenvix Lead Engine] Google Sheet Webhook returned non-200 status:", response.status);
        }
      } catch (err) {
        console.error("[Zenvix Lead Engine] Google Sheet sync error:", err);
      }
    } else {
      console.info("[Zenvix Lead Engine] Lead captured locally (Set GOOGLE_SHEET_WEBHOOK_URL in .env.local to sync to Google Sheets):", safePayload.auditId);
    }

    return NextResponse.json({
      success: true,
      auditId: safePayload.auditId,
    });
  } catch (error) {
    console.error("[Zenvix API Error]:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
