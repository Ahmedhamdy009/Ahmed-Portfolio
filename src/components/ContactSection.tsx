"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { BRAND, CONTACT_LIMITS, type Lang } from "@/data/portfolio-data";
import SpotlightCard from "@/components/SpotlightCard";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "التواصل المباشر",
    title: "لنبدأ الحديث عن مشروعك القادم",
    desc: "راسلني مباشرة عبر البريد أو واتساب، أو أرسل رسالة منظمة عبر النموذج المدمج.",
    emailLabel: "البريد الإلكتروني",
    waLabel: "واتساب",
    copy: "نسخ",
    copied: "تم النسخ",
    socials: "المنصات",
    formTitle: "رسالة مباشرة",
    labels: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "الهاتف أو واتساب (اختياري)",
      message: "تفاصيل المشروع",
    },
    placeholders: {
      name: "اسمك الكامل",
      email: "name@example.com",
      phone: "+20 1XX XXX XXXX",
      message: "صف فكرة موقعك أو متجرك وأهم ما تحتاجه…",
    },
    submit: "إرسال الرسالة",
    submitting: "جارٍ الإرسال…",
    privacy: "بياناتك تُستخدم فقط للرد عليك.",
    errors: {
      name: "اكتب اسمك (حرفان على الأقل).",
      email: "اكتب بريداً إلكترونياً صحيحاً.",
      phone: "رقم الهاتف أطول من المسموح.",
      message: "اكتب 10 أحرف على الأقل.",
      captcha: "أكمل خطوة التحقق الأمني أولاً.",
      sendFailed: "تعذر الإرسال حالياً. استخدم البريد أو واتساب.",
      network: "تعذر الاتصال بالخادم. استخدم البريد أو واتساب.",
    },
    success: {
      title: "تم استلام رسالتك",
      body: "شكراً لتواصلك — سأرد عليك عبر البريد الإلكتروني الذي تركته.",
      again: "إرسال رسالة جديدة",
    },
    fallback: {
      title: "رسالتك جاهزة للإرسال",
      body: "الإرسال التلقائي غير مفعّل في هذه النسخة — اضغط أحد الزرين بالأسفل لإرسالها معبّأة عبر بريدك أو واتساب.",
      email: "إرسال بالبريد",
      whatsapp: "إرسال عبر واتساب",
      back: "العودة للنموذج",
    },
  },
  en: {
    eyebrow: "Direct contact",
    title: "Let’s talk about your next build",
    desc: "Reach out directly by email or WhatsApp, or send a message through the integrated studio form.",
    emailLabel: "Email",
    waLabel: "WhatsApp",
    copy: "Copy",
    copied: "Copied",
    socials: "Social",
    formTitle: "Send a note",
    labels: {
      name: "Name",
      email: "Email",
      phone: "Phone / WhatsApp (optional)",
      message: "Project details",
    },
    placeholders: {
      name: "Your full name",
      email: "name@example.com",
      phone: "+20 1XX XXX XXXX",
      message: "Describe your site or store and what matters most…",
    },
    submit: "Send message",
    submitting: "Sending…",
    privacy: "Your details are only used to reply.",
    errors: {
      name: "Enter at least 2 characters.",
      email: "Enter a valid email address.",
      phone: "Phone number is too long.",
      message: "Write at least 10 characters.",
      captcha: "Complete the security check first.",
      sendFailed: "Could not send right now. Use email or WhatsApp.",
      network: "Could not reach the server. Use email or WhatsApp.",
    },
    success: {
      title: "Message received",
      body: "Thanks for reaching out — I’ll reply to the email you provided.",
      again: "Send another message",
    },
    fallback: {
      title: "Your message is ready",
      body: "Automatic delivery is not enabled yet — use a button below to finish sending with everything pre-filled.",
      email: "Send by email",
      whatsapp: "Send via WhatsApp",
      back: "Back to form",
    },
  },
} as const;

type Copy = (typeof COPY)[Lang];

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  company: string;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  captcha?: string;
  form?: string;
}

type Status = "idle" | "submitting" | "sent" | "fallback";

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      language?: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId: string) => void;
}

const EMPTY_FORM: FormState = { name: "", email: "", phone: "", message: "", company: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_KEYS = ["name", "email", "phone", "message"] as const;

function getTurnstile() {
  if (typeof window === "undefined") return undefined;
  return (window as Window & { turnstile?: TurnstileApi }).turnstile;
}

function validate(values: FormState, copy: Copy): Errors {
  const next: Errors = {};
  if (values.name.trim().length < CONTACT_LIMITS.nameMin || values.name.trim().length > CONTACT_LIMITS.nameMax) {
    next.name = copy.errors.name;
  }
  if (values.email.trim().length > CONTACT_LIMITS.emailMax || !EMAIL_RE.test(values.email.trim())) {
    next.email = copy.errors.email;
  }
  if (values.phone.trim().length > CONTACT_LIMITS.phoneMax) {
    next.phone = copy.errors.phone;
  }
  if (values.message.trim().length < CONTACT_LIMITS.messageMin || values.message.trim().length > CONTACT_LIMITS.messageMax) {
    next.message = copy.errors.message;
  }
  return next;
}

function buildFallbackLinks(values: FormState, lang: Lang) {
  const body =
    lang === "ar"
      ? `الاسم: ${values.name.trim()}\nالبريد: ${values.email.trim()}\nالهاتف: ${values.phone.trim() || "—"}\n\n${values.message.trim()}`
      : `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nPhone: ${values.phone.trim() || "—"}\n\n${values.message.trim()}`;
  const subject = lang === "ar" ? `طلب مشروع من ${values.name.trim()}` : `Project inquiry from ${values.name.trim()}`;
  const intro = lang === "ar" ? "مرحباً أحمد، هذه تفاصيل مشروعي:" : "Hi Ahmed, here are my project details:";
  return {
    mailto: `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsapp: `${BRAND.whatsapp.url}?text=${encodeURIComponent(`${intro}\n\n${body}`)}`,
  };
}

/**
 * Dark glassmorphic studio contact bento (unified dark aesthetic — zero stark white box).
 */
export default function ContactSection() {
  const lang = useLang();
  const copy = COPY[lang];
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [token, setToken] = useState("");
  const [copiedChannel, setCopiedChannel] = useState<"email" | "whatsapp" | null>(null);

  const turnstileContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
  }, []);

  async function copyDirect(channel: "email" | "whatsapp", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedChannel(channel);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopiedChannel(null), 2200);
    } catch {
      // Clipboard unavailable
    }
  }

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    const renderWidget = () => {
      if (cancelled || widgetId.current) return;
      const api = getTurnstile();
      const container = turnstileContainer.current;
      if (!api || !container) return;
      widgetId.current = api.render(container, {
        sitekey: siteKey,
        language: lang === "ar" ? "ar" : "en",
        callback: (value) => setToken(value),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    let script = document.querySelector<HTMLScriptElement>('script[data-ah-turnstile="true"]');
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.ahTurnstile = "true";
      document.head.appendChild(script);
    }
    script.addEventListener("load", renderWidget);
    if (getTurnstile()) renderWidget();
    return () => {
      cancelled = true;
      script.removeEventListener("load", renderWidget);
      const api = getTurnstile();
      if (widgetId.current && api) {
        api.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [siteKey, lang]);

  const resetTurnstile = useCallback(() => {
    const api = getTurnstile();
    if (widgetId.current && api) api.reset(widgetId.current);
    setToken("");
  }, []);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((curr) => ({ ...curr, [key]: value }));
    if (key !== "company" && errors[key as keyof Errors]) {
      setErrors((curr) => ({ ...curr, [key]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(form, copy);
    if (siteKey && !token) nextErrors.captcha = copy.errors.captcha;
    setErrors(nextErrors);

    const firstInvalid = FIELD_KEYS.find((k) => nextErrors[k]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    if (nextErrors.captcha) return;

    setStatus("submitting");
    const payload: FormState = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      company: form.company,
    };

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, token, lang }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; delivered?: boolean; code?: string } | null;
      if (res.ok && data?.ok) {
        setSubmitted(payload);
        if (data.delivered) {
          setStatus("sent");
          setForm(EMPTY_FORM);
          setErrors({});
          resetTurnstile();
        } else {
          setStatus("fallback");
        }
        return;
      }
      const code = data?.code;
      const serverErrors: Errors = {};
      if (code === "name") serverErrors.name = copy.errors.name;
      else if (code === "email") serverErrors.email = copy.errors.email;
      else if (code === "phone") serverErrors.phone = copy.errors.phone;
      else if (code === "message") serverErrors.message = copy.errors.message;
      else if (code === "captcha") serverErrors.captcha = copy.errors.captcha;
      else serverErrors.form = copy.errors.sendFailed;
      setErrors(serverErrors);
      setStatus("idle");
    } catch {
      setErrors({ form: copy.errors.network });
      setStatus("idle");
    }
  }

  const fallback = submitted ? buildFallbackLinks(submitted, lang) : null;
  const inputClass = (hasError: boolean) =>
    cn(
      "w-full rounded-xl border bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/45 transition-colors focus:bg-black/60 focus:outline-none",
      hasError ? "border-danger-on-dark" : "border-white/12 focus:border-cobalt-sky"
    );

  return (
    <section
      id="contact"
      className="on-dark bg-studio-dark relative scroll-mt-24 py-20 text-white sm:py-24"
    >
      <div className="shell relative z-10">
        <header className="mb-12 max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt-sky/10 px-3 py-1 font-mono text-[11px] font-bold text-cobalt-sky">
            <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">{copy.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-white/70">{copy.desc}</p>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Bento Channel Tiles */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <SpotlightCard className="bento-ring rounded-3xl border border-white/10 bg-carbon/90 p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white/60">{copy.emailLabel}</span>
                <button
                  type="button"
                  onClick={() => copyDirect("email", BRAND.email)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1 text-[11px] font-semibold text-white/80 hover:border-cobalt-sky hover:text-white"
                >
                  {copiedChannel === "email" ? <Check className="size-3 text-emerald" /> : <Copy className="size-3" />}
                  {copiedChannel === "email" ? copy.copied : copy.copy}
                </button>
              </div>
              <a
                href={`mailto:${BRAND.email}`}
                dir="ltr"
                className="mt-3 block break-all font-mono text-lg font-bold text-white transition-colors hover:text-cobalt-sky"
              >
                {BRAND.email}
              </a>
            </SpotlightCard>

            <SpotlightCard className="bento-ring rounded-3xl border border-emerald/25 bg-carbon/90 p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-300">{copy.waLabel}</span>
                <button
                  type="button"
                  onClick={() => copyDirect("whatsapp", BRAND.whatsapp.display)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1 text-[11px] font-semibold text-white/80 hover:border-emerald hover:text-white"
                >
                  {copiedChannel === "whatsapp" ? <Check className="size-3 text-emerald" /> : <Copy className="size-3" />}
                  {copiedChannel === "whatsapp" ? copy.copied : copy.copy}
                </button>
              </div>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-3 inline-flex items-center gap-2 font-mono text-lg font-bold text-white transition-colors hover:text-emerald-300"
              >
                <WhatsAppIcon className="size-5 text-emerald" />
                {BRAND.whatsapp.display}
              </a>
            </SpotlightCard>

            <SpotlightCard className="bento-ring flex-1 rounded-3xl border border-white/10 bg-carbon/90 p-6">
              <p className="mb-4 text-xs font-bold text-white/60">{copy.socials}</p>
              <div className="flex flex-wrap gap-2">
                {BRAND.socials.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-white/85 transition-colors hover:border-cobalt-sky hover:bg-cobalt/20 hover:text-white"
                  >
                    {s.label}
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </SpotlightCard>
            <p className="sr-only" role="status" aria-live="polite">
              {copiedChannel ? copy.copied : ""}
            </p>
          </div>

          {/* Right Dark Glass Form Studio Card */}
          <SpotlightCard className="bento-ring rounded-3xl border border-white/12 bg-carbon/90 p-6 sm:p-8 lg:col-span-7">
            <h3 className="mb-6 text-xl font-black text-white">{copy.formTitle}</h3>

            {status === "sent" && submitted ? (
              <div role="status" aria-live="polite" className="space-y-4 rounded-2xl border border-emerald/30 bg-emerald/10 p-6 text-center">
                <CheckCircle2 className="mx-auto size-11 text-emerald" aria-hidden="true" />
                <h4 className="text-xl font-black text-white">{copy.success.title}</h4>
                <p className="text-sm text-white/80">{copy.success.body}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setSubmitted(null);
                    setErrors({});
                  }}
                  className="cursor-pointer rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-obsidian"
                >
                  {copy.success.again}
                </button>
              </div>
            ) : status === "fallback" && submitted && fallback ? (
              <div role="status" aria-live="polite" className="space-y-4 rounded-2xl border border-white/12 bg-black/40 p-6 text-center">
                <Mail className="mx-auto size-10 text-cobalt-sky" aria-hidden="true" />
                <h4 className="text-xl font-black text-white">{copy.fallback.title}</h4>
                <p className="mx-auto max-w-md text-sm text-white/75">{copy.fallback.body}</p>
                <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                  <a href={fallback.mailto} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-obsidian">
                    <Mail className="size-4 text-cobalt" aria-hidden="true" />
                    {copy.fallback.email}
                  </a>
                  <a href={fallback.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-dark px-5 py-3 text-sm font-bold text-white hover:bg-emerald">
                    <WhatsAppIcon className="size-4" />
                    {copy.fallback.whatsapp}
                  </a>
                </div>
                <button type="button" onClick={() => setStatus("idle")} className="cursor-pointer text-xs font-bold text-white/65 underline hover:text-white">
                  {copy.fallback.back}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errors.form && (
                  <div role="alert" className="flex items-center gap-2 rounded-xl border border-danger-on-dark/40 bg-danger/20 p-3 text-sm text-danger-on-dark">
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>{errors.form}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-white/80">
                      {copy.labels.name} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder={copy.placeholders.name}
                      className={inputClass(Boolean(errors.name))}
                    />
                    {errors.name && <p className="mt-1 text-xs text-danger-on-dark">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold text-white/80">
                      {copy.labels.email} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder={copy.placeholders.email}
                      className={cn(inputClass(Boolean(errors.email)), lang === "ar" && "text-right")}
                    />
                    {errors.email && <p className="mt-1 text-xs text-danger-on-dark">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-bold text-white/80">
                    {copy.labels.phone}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder={copy.placeholders.phone}
                    className={cn(inputClass(Boolean(errors.phone)), lang === "ar" && "text-right")}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-danger-on-dark">{errors.phone}</p>}
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between">
                    <label htmlFor="contact-message" className="text-xs font-bold text-white/80">
                      {copy.labels.message} *
                    </label>
                    <span dir="ltr" className="font-mono text-[10px] text-white/55">
                      {form.message.length}/{CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder={copy.placeholders.message}
                    className={cn(inputClass(Boolean(errors.message)), "resize-none")}
                  />
                  {errors.message && <p className="mt-1 text-xs text-danger-on-dark">{errors.message}</p>}
                </div>

                <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input id="contact-company" type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => updateField("company", e.target.value)} />
                </div>

                {siteKey && (
                  <div>
                    <div ref={turnstileContainer} id="contact-captcha" className="min-h-[65px]" />
                    {errors.captcha && <p role="alert" className="mt-1 text-xs text-danger-on-dark">{errors.captcha}</p>}
                  </div>
                )}

                <div className="flex flex-col items-center justify-between gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cobalt px-7 text-sm font-extrabold text-white shadow-lg shadow-cobalt/35 transition-all hover:bg-cobalt-deep disabled:opacity-60 sm:w-auto"
                  >
                    {status === "submitting" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4 rtl:-scale-x-100" />}
                    {status === "submitting" ? copy.submitting : copy.submit}
                  </button>
                  <p className="text-xs text-white/55">{copy.privacy}</p>
                </div>
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
