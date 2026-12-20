import { NextResponse } from "next/server";
import { validateContactForm } from "@/lib/contactForm";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  if (ipRequests.size > 500) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, fresh);
      }
    }
  }
  const history = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (history.length >= RATE_LIMIT_MAX) {
    return false;
  }
  history.push(now);
  ipRequests.set(ip, history);
  return true;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please wait a few minutes or email directly." },
      { status: 429 }
    );
  }

  const validation = validateContactForm(body);

  // Honeypot trap: silently succeed for bots
  if (validation.values.website) {
    return NextResponse.json({ ok: true, delivered: "filtered" });
  }

  if (!validation.isValid) {
    return NextResponse.json(
      { ok: false, errors: validation.errors, error: "Validation failed." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "rhymezrubayet@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_DELIVERY_UNCONFIGURED",
        error: "Server email delivery is not configured.",
      },
      { status: 503 }
    );
  }

  const v = validation.values;
  const summaryLines = [
    `Intent: ${v.intent === "role" ? "Full-time / Remote Role" : "Project / Consulting Inquiry"}`,
    `From: ${v.from_name} <${v.from_email}>`,
    v.intent === "project" ? `Project Type: ${v.projectType}` : null,
    v.intent === "project" ? `Budget Range: ${v.budgetRange}` : null,
    v.intent === "project" ? `Timeline: ${v.timeline}` : null,
    `Subject: ${v.subject}`,
    "",
    v.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: v.from_email,
        subject: `[Portfolio · ${v.intent === "role" ? "Role" : "Project"}] ${v.subject}`,
        text: summaryLines,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "Upstream email provider rejected the request." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: "resend" });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Network error while sending email." },
      { status: 502 }
    );
  }
}
