import { NextResponse } from "next/server";
import { BRAND, CONTACT_LIMITS } from "@/data/portfolio-data";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  token?: unknown;
  company?: unknown;
  lang?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16_000;
const MAX_TOKEN_LENGTH = 4_096;

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

/** Keep single-line fields free of CR/LF (header-injection safe for subjects). */
function singleLine(value: string) {
  return value.replace(/[\r\n\t]+/g, " ");
}

function fail(code: string, status = 400) {
  return NextResponse.json({ ok: false, code }, { status });
}

async function verifyTurnstile(token: string, secret: string, remoteIp?: string) {
  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return fail("message", 413);
  }

  let payload: ContactPayload;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return fail("message", 413);
    }
    payload = JSON.parse(raw) as ContactPayload;
  } catch {
    return fail("message");
  }
  if (!payload || typeof payload !== "object") return fail("message");

  const name = singleLine(text(payload.name));
  const email = singleLine(text(payload.email));
  const phone = singleLine(text(payload.phone));
  const message = text(payload.message);
  const token = text(payload.token);
  const company = text(payload.company); // honeypot field, hidden from people
  const lang = payload.lang === "en" ? "en" : "ar";

  // A filled honeypot means a bot: report success, deliver nothing.
  if (company) return NextResponse.json({ ok: true, delivered: false });

  if (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax) {
    return fail("name");
  }
  if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_RE.test(email)) {
    return fail("email");
  }
  if (phone.length > CONTACT_LIMITS.phoneMax) {
    return fail("phone");
  }
  if (message.length < CONTACT_LIMITS.messageMin || message.length > CONTACT_LIMITS.messageMax) {
    return fail("message");
  }

  // Optional Cloudflare Turnstile — enforced only when the secret is configured.
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!token || token.length > MAX_TOKEN_LENGTH) return fail("captcha");
    const remoteIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const verified = await verifyTurnstile(token, turnstileSecret, remoteIp);
    if (!verified) return fail("captcha");
  }

  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || BRAND.email;

  // Honest fallback: nothing is configured to deliver mail yet, so tell the
  // client to finish via its own email app or WhatsApp with prefilled details.
  if (!resendKey || !from) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const subject =
    lang === "ar" ? `طلب مشروع جديد من ${name}` : `New project inquiry from ${name}`;
  const lines =
    lang === "ar"
      ? [
          "رسالة جديدة من نموذج التواصل",
          "",
          `الاسم: ${name}`,
          `البريد: ${email}`,
          `الهاتف: ${phone || "—"}`,
          "",
          "تفاصيل المشروع:",
          message,
        ]
      : [
          "New message from the contact form",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "—"}`,
          "",
          "Project details:",
          message,
        ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text: lines.join("\n"),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`[contact] Resend responded with ${response.status}`);
      return fail("send_failed", 502);
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error(
      "[contact] Resend request failed:",
      error instanceof Error ? error.message : "unknown error"
    );
    return fail("send_failed", 502);
  }
}
