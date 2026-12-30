"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
} from "lucide-react";
import { BRAND, CONTACT_LIMITS, type Lang } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "التواصل",
    title: "لنتحدث عن مشروعك",
    desc: "راسلني مباشرة عبر البريد أو واتساب، أو أرسل تفاصيل موجزة عبر النموذج.",
    emailLabel: "البريد الإلكتروني",
    waLabel: "واتساب",
    copy: "نسخ",
    copied: "تم النسخ",
    socials: "المنصات",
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
      message: "ما الذي تريد بناءه",
    },
    submit: "إرسال الرسالة",
    submitting: "جارٍ الإرسال…",
    privacy: "تُستخدم بياناتك للرد على رسالتك فقط",
    errors: {
      name: "اكتب اسمك (حرفان على الأقل)",
      email: "اكتب بريداً إلكترونياً صحيحاً",
      phone: "رقم الهاتف أطول من المسموح",
      message: "اكتب 10 أحرف على الأقل",
      captcha: "أكمل التحقق الأمني أولاً",
      sendFailed: "تعذر الإرسال حالياً — استخدم البريد أو واتساب",
      network: "تعذر الاتصال بالخادم — استخدم البريد أو واتساب",
    },
    success: {
      title: "تم استلام رسالتك",
      body: "شكراً لتواصلك — سأرد عليك عبر البريد الإلكتروني الذي تركته.",
      again: "إرسال رسالة جديدة",
    },
    fallback: {
      title: "رسالتك جاهزة للإرسال",
      body: "الإرسال التلقائي غير مفعّل في هذه النسخة — اضغط أحد الخيارين لإرسالها معبّأة عبر بريدك أو واتساب.",
      email: "إرسال بالبريد",
      whatsapp: "إرسال عبر واتساب",
      back: "العودة للنموذج",
    },
  },
  en: {
    eyebrow: "Contact",
    title: "Let’s talk about your project",
    desc: "Reach out directly by email or WhatsApp, or send a short note through the form.",
    emailLabel: "Email",
    waLabel: "WhatsApp",
    copy: "Copy",
    copied: "Copied",
    socials: "Social",
    labels: {
      name: "Name",
      email: "Email",
      phone: "Phone or WhatsApp (optional)",
      message: "Project details",
    },
    placeholders: {
      name: "Your full name",
      email: "name@example.com",
      phone: "+20 1XX XXX XXXX",
      message: "What you are looking to build",
    },
    submit: "Send message",
    submitting: "Sending…",
    privacy: "Used only to reply to your message",
    errors: {
      name: "Enter at least 2 characters",
      email: "Enter a valid email address",
      phone: "Phone number is too long",
      message: "Write at least 10 characters",
      captcha: "Complete the security check first",
      sendFailed: "Could not send right now — use email or WhatsApp",
      network: "Could not reach the server — use email or WhatsApp",
    },
    success: {
      title: "Message received",
      body: "Thanks for reaching out — I’ll reply to the email you provided.",
      again: "Send another message",
    },
    fallback: {
      title: "Your message is ready",
      body: "Automatic delivery is not enabled yet — choose email or WhatsApp below with everything pre-filled.",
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

export default function ContactSection() {
  const lang = useLang();
  const copy = COPY[lang];
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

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
      "w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted transition-colors focus:outline-none",
      hasError ? "border-danger-on-dark" : "border-white/[0.09] focus:border-cobalt-sky"
    );

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/[0.07] bg-obsidian py-24 lg:py-32"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
            <h2
              className={cn(
                "mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-secondary">{copy.desc}</p>

            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="flex items-center justify-between gap-3 py-5">
                <div className="min-w-0">
                  <p className="text-xs text-muted">{copy.emailLabel}</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    dir="ltr"
                    className="mt-1 block break-all font-mono text-sm font-medium text-ink transition-colors hover:text-cobalt-sky"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyDirect("email", BRAND.email)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-secondary hover:text-ink"
                >
                  {copiedChannel === "email" ? <Check className="size-3.5 text-emerald" strokeWidth={1.75} /> : <Copy className="size-3.5" strokeWidth={1.5} />}
                  {copiedChannel === "email" ? copy.copied : copy.copy}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-5">
                <div className="min-w-0">
                  <p className="text-xs text-muted">{copy.waLabel}</p>
                  <a
                    href={BRAND.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-medium text-ink transition-colors hover:text-emerald"
                  >
                    <WhatsAppIcon className="size-4 text-emerald" />
                    {BRAND.whatsapp.display}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyDirect("whatsapp", BRAND.whatsapp.display)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-secondary hover:text-ink"
                >
                  {copiedChannel === "whatsapp" ? <Check className="size-3.5 text-emerald" strokeWidth={1.75} /> : <Copy className="size-3.5" strokeWidth={1.5} />}
                  {copiedChannel === "whatsapp" ? copy.copied : copy.copy}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
              {BRAND.socials.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  {s.label}
                  <ExternalLink className="size-3" strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {copiedChannel ? copy.copied : ""}
            </p>
          </div>

          {/* Double-Bezel Form */}
          <div className="lg:col-span-7">
            <div className="bezel-outer">
              <div className="bezel-inner p-6 sm:p-8">
                {status === "sent" && submitted ? (
                  <div role="status" aria-live="polite" className="space-y-4 py-10 text-center">
                    <CheckCircle2 className="mx-auto size-10 text-emerald" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="text-xl font-semibold text-ink">{copy.success.title}</h3>
                    <p className="text-sm text-secondary">{copy.success.body}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setSubmitted(null);
                        setErrors({});
                      }}
                      className="cursor-pointer rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-obsidian"
                    >
                      {copy.success.again}
                    </button>
                  </div>
                ) : status === "fallback" && submitted && fallback ? (
                  <div role="status" aria-live="polite" className="space-y-4 py-8 text-center">
                    <Mail className="mx-auto size-10 text-cobalt-sky" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="text-xl font-semibold text-ink">{copy.fallback.title}</h3>
                    <p className="mx-auto max-w-md text-sm text-secondary">{copy.fallback.body}</p>
                    <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                      <a href={fallback.mailto} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-obsidian">
                        <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        {copy.fallback.email}
                      </a>
                      <a href={fallback.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.12] px-6 text-sm font-medium text-ink hover:bg-white/[0.05]">
                        <WhatsAppIcon className="size-4 text-emerald" />
                        {copy.fallback.whatsapp}
                      </a>
                    </div>
                    <button type="button" onClick={() => setStatus("idle")} className="cursor-pointer text-xs text-muted underline hover:text-ink">
                      {copy.fallback.back}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {errors.form && (
                      <div role="alert" className="flex items-center gap-2 rounded-xl border border-danger-on-dark/30 bg-danger/10 p-3 text-xs text-danger-on-dark">
                        <AlertCircle className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{errors.form}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-secondary">
                          {copy.labels.name}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          placeholder={copy.placeholders.name}
                          className={inputClass(Boolean(errors.name))}
                        />
                        {errors.name && <p className="mt-1.5 text-xs text-danger-on-dark">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-secondary">
                          {copy.labels.email}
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
                        {errors.email && <p className="mt-1.5 text-xs text-danger-on-dark">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="mb-2 block text-xs font-medium text-secondary">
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
                      {errors.phone && <p className="mt-1.5 text-xs text-danger-on-dark">{errors.phone}</p>}
                    </div>

                    <div>
                      <div className="mb-2 flex justify-between">
                        <label htmlFor="contact-message" className="text-xs font-medium text-secondary">
                          {copy.labels.message}
                        </label>
                        <span dir="ltr" className="tnum font-mono text-[11px] text-muted">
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
                      {errors.message && <p className="mt-1.5 text-xs text-danger-on-dark">{errors.message}</p>}
                    </div>

                    <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
                      <label htmlFor="contact-company">Company</label>
                      <input id="contact-company" type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => updateField("company", e.target.value)} />
                    </div>

                    {siteKey && (
                      <div>
                        <div ref={turnstileContainer} id="contact-captcha" className="min-h-[65px]" />
                        {errors.captcha && <p role="alert" className="mt-1.5 text-xs text-danger-on-dark">{errors.captcha}</p>}
                      </div>
                    )}

                    <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="group inline-flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-full bg-ink pe-1.5 ps-6 text-sm font-medium text-obsidian transition-transform duration-300 studio-ease active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                      >
                        <span>{status === "submitting" ? copy.submitting : copy.submit}</span>
                        <span className="flex size-9 items-center justify-center rounded-full bg-obsidian/10">
                          {status === "submitting" ? (
                            <Loader2 className="size-4 animate-spin" strokeWidth={1.75} />
                          ) : (
                            <ForwardArrow className="size-4" strokeWidth={1.75} />
                          )}
                        </span>
                      </button>
                      <p className="text-xs text-muted">{copy.privacy}</p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
