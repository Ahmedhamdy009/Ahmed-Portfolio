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
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "تواصل معي الآن",
    titleLead: "هل لديك فكرة مشروع؟",
    titleHighlight: "لنحوّلها إلى واقع",
    desc: "أرسل تفاصيل مختصرة عبر النموذج، أو تواصل مباشرةً عبر البريد الإلكتروني أو واتساب لمناقشة النطاق والخطوات التالية.",
    emailBtn: "راسلني بالبريد",
    waBtn: "واتساب مباشر",
    directEmailTitle: "البريد الإلكتروني المباشر",
    directWaTitle: "واتساب المباشر",
    socialsLabel: "على المنصات",
    copyEmail: "نسخ البريد",
    copyWa: "نسخ الرقم",
    copied: "تم النسخ",
    formTitle: "أرسل لي رسالة",
    formDesc: "املأ الحقول التالية لتجهيز رسالتك وإرسالها بضغطة واحدة.",
    labels: {
      name: "الاسم بالكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف أو واتساب (اختياري)",
      message: "تفاصيل المشروع",
    },
    placeholders: {
      name: "اكتب اسمك الكريم",
      email: "name@example.com",
      phone: "+20 1XX XXX XXXX",
      message: "ما الذي تريد بناءه؟ وما أهم متطلباتك؟",
    },
    submit: "إرسال الرسالة",
    submitting: "جارٍ الإرسال…",
    privacy: "بياناتك تُستخدم فقط للرد على رسالتك.",
    errors: {
      name: "اكتب اسمك (حرفان على الأقل).",
      email: "اكتب بريداً إلكترونياً صحيحاً.",
      phone: "رقم الهاتف أطول من المسموح.",
      message: "اكتب 10 أحرف على الأقل في تفاصيل المشروع.",
      captcha: "أكمل خطوة التحقق الأمني أولاً.",
      sendFailed: "تعذر إرسال الرسالة الآن. جرّب البريد أو واتساب.",
      network: "تعذر الاتصال بالخادم. جرّب البريد أو واتساب.",
    },
    success: {
      title: "تم إرسال رسالتك بنجاح",
      body: "شكراً لتواصلك — وصلت رسالتك وسأرد عليك عبر البريد الإلكتروني الذي تركته.",
      again: "إرسال رسالة جديدة",
    },
    fallback: {
      title: "رسالتك جاهزة للإرسال الآن",
      body: "الإرسال التلقائي غير مفعّل في هذه النسخة، لذا اضغط أحد الزرين لإكمال الإرسال عبر بريدك أو واتساب بالتفاصيل المعبّأة مسبقاً.",
      email: "إرسال عبر البريد",
      whatsapp: "إرسال عبر واتساب",
      back: "العودة للنموذج",
    },
  },
  en: {
    eyebrow: "Get in touch",
    titleLead: "Have a project in mind?",
    titleHighlight: "Let’s build it right",
    desc: "Send a short note through the form, or reach out directly via email or WhatsApp to discuss scope and next steps.",
    emailBtn: "Email directly",
    waBtn: "Direct WhatsApp",
    directEmailTitle: "Direct email",
    directWaTitle: "Direct WhatsApp",
    socialsLabel: "On social",
    copyEmail: "Copy email",
    copyWa: "Copy number",
    copied: "Copied",
    formTitle: "Send a message",
    formDesc: "Fill in the fields below to send your message in one step.",
    labels: {
      name: "Full name",
      email: "Email address",
      phone: "Phone / WhatsApp (optional)",
      message: "Project details",
    },
    placeholders: {
      name: "Your full name",
      email: "name@example.com",
      phone: "+20 1XX XXX XXXX",
      message: "What are you looking to build, and what matters most?",
    },
    submit: "Send message",
    submitting: "Sending…",
    privacy: "Your details are only used to reply to your message.",
    errors: {
      name: "Enter your name (at least 2 characters).",
      email: "Enter a valid email address.",
      phone: "The phone number is too long.",
      message: "Write at least 10 characters about the project.",
      captcha: "Complete the security check first.",
      sendFailed: "Could not send right now. Try email or WhatsApp.",
      network: "Could not reach the server. Try email or WhatsApp.",
    },
    success: {
      title: "Message sent",
      body: "Thanks for reaching out — your message arrived and I’ll reply to the email you left.",
      again: "Send another message",
    },
    fallback: {
      title: "Your message is ready to send",
      body: "Automatic sending is not enabled in this build yet, so choose a button below to finish via email or WhatsApp with everything pre-filled.",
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
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax) {
    next.name = copy.errors.name;
  }
  if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_RE.test(email)) {
    next.email = copy.errors.email;
  }
  if (phone.length > CONTACT_LIMITS.phoneMax) {
    next.phone = copy.errors.phone;
  }
  if (message.length < CONTACT_LIMITS.messageMin || message.length > CONTACT_LIMITS.messageMax) {
    next.message = copy.errors.message;
  }
  return next;
}

function buildFallbackLinks(values: FormState, lang: Lang) {
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();
  const body =
    lang === "ar"
      ? `الاسم: ${name}\nالبريد: ${email}\nالهاتف: ${phone || "—"}\n\n${message}`
      : `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\n\n${message}`;
  const subject = lang === "ar" ? `طلب مشروع من ${name}` : `Project inquiry from ${name}`;
  const intro =
    lang === "ar" ? "مرحباً أحمد، هذه تفاصيل مشروعي:" : "Hi Ahmed, here are my project details:";
  return {
    mailto: `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsapp: `${BRAND.whatsapp.url}?text=${encodeURIComponent(`${intro}\n\n${body}`)}`,
  };
}

/**
 * Executive dark contact band + crisp white elevated validated form card
 * (modeled directly on Kayan ContactSection structure).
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

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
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
    setForm((current) => ({ ...current, [key]: value }));
    if (key !== "company" && errors[key as keyof Errors]) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(form, copy);
    if (siteKey && !token) nextErrors.captcha = copy.errors.captcha;
    setErrors(nextErrors);

    const firstInvalid = FIELD_KEYS.find((key) => nextErrors[key]);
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
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, token, lang }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        delivered?: boolean;
        code?: string;
      } | null;

      if (response.ok && data?.ok) {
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
      if (code === "name" || code === "email" || code === "phone" || code === "message") {
        document.getElementById(`contact-${code}`)?.focus();
      }
    } catch {
      setErrors({ form: copy.errors.network });
      setStatus("idle");
    }
  }

  const fallback = submitted ? buildFallbackLinks(submitted, lang) : null;
  const inputClass = (hasError: boolean) =>
    cn(
      "w-full rounded-xl border bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/75 transition-colors focus:bg-white focus:outline-none",
      hasError ? "border-danger" : "border-hairline-strong focus:border-cobalt"
    );

  return (
    <section
      id="contact"
      className="on-dark bg-arch-dark relative scroll-mt-24 overflow-hidden py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-0 size-[420px] rounded-full bg-cobalt/15 blur-[130px]"
      />

      <div className="shell relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Dark Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold text-cobalt-soft">
                <span className="h-[2px] w-6 bg-cobalt-sky" aria-hidden="true" />
                {copy.eyebrow}
              </span>
              <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                {copy.titleLead}{" "}
                <span className="text-cobalt-sky">{copy.titleHighlight}</span>
              </h2>
              <p className="mt-4 leading-relaxed text-white/75">{copy.desc}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-obsidian transition-colors hover:bg-cobalt-tint"
              >
                <Mail className="size-4 text-cobalt" aria-hidden="true" />
                {copy.emailBtn}
              </a>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-dark px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald"
              >
                <WhatsAppIcon className="size-4" />
                {copy.waBtn}
              </a>
            </div>

            {/* Channel Cards */}
            <div className="space-y-3.5">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white/65">{copy.directEmailTitle}</span>
                  <button
                    type="button"
                    onClick={() => copyDirect("email", BRAND.email)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    {copiedChannel === "email" ? (
                      <Check className="size-3 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="size-3" aria-hidden="true" />
                    )}
                    {copiedChannel === "email" ? copy.copied : copy.copyEmail}
                  </button>
                </div>
                <a
                  href={`mailto:${BRAND.email}`}
                  dir="ltr"
                  className="mt-2 block break-all font-mono text-base font-bold text-white transition-colors hover:text-cobalt-soft sm:text-lg"
                >
                  {BRAND.email}
                </a>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white/65">{copy.directWaTitle}</span>
                  <button
                    type="button"
                    onClick={() => copyDirect("whatsapp", BRAND.whatsapp.display)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    {copiedChannel === "whatsapp" ? (
                      <Check className="size-3 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="size-3" aria-hidden="true" />
                    )}
                    {copiedChannel === "whatsapp" ? copy.copied : copy.copyWa}
                  </button>
                </div>
                <a
                  href={BRAND.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="mt-2 block font-mono text-base font-bold text-white transition-colors hover:text-emerald-300 sm:text-lg"
                >
                  {BRAND.whatsapp.display}
                </a>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {copiedChannel ? copy.copied : ""}
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-bold text-white/65">{copy.socialsLabel}</p>
              <ul className="flex flex-wrap gap-2">
                {BRAND.socials.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-white/85 transition-colors hover:border-cobalt-sky hover:bg-cobalt/20 hover:text-white"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Crisp White Elevated Contact Form Card */}
          <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-10 lg:col-span-7">
            <h3 className="text-2xl font-black text-ink">{copy.formTitle}</h3>
            <p className="mb-6 mt-1 text-sm text-muted">{copy.formDesc}</p>

            {status === "sent" && submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-4 rounded-2xl border border-emerald/25 bg-emerald/10 p-6 text-center"
              >
                <CheckCircle2 className="mx-auto size-12 text-emerald-ink" aria-hidden="true" />
                <h4 className="text-xl font-black text-ink">{copy.success.title}</h4>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-ink/80">
                  {copy.success.body}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setSubmitted(null);
                    setErrors({});
                  }}
                  className="cursor-pointer rounded-xl bg-obsidian px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-cobalt"
                >
                  {copy.success.again}
                </button>
              </div>
            ) : status === "fallback" && submitted && fallback ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-4 rounded-2xl border border-hairline-strong bg-canvas p-6 text-center"
              >
                <Mail className="mx-auto size-11 text-cobalt" aria-hidden="true" />
                <h4 className="text-xl font-black text-ink">{copy.fallback.title}</h4>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-muted">
                  {copy.fallback.body}
                </p>
                <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                  <a
                    href={fallback.mailto}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-cobalt-deep"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    {copy.fallback.email}
                  </a>
                  <a
                    href={fallback.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-dark px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald"
                  >
                    <WhatsAppIcon className="size-4" />
                    {copy.fallback.whatsapp}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="cursor-pointer text-xs font-bold text-muted underline hover:text-ink"
                >
                  {copy.fallback.back}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errors.form && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-danger/30 bg-red-50 p-3.5 text-sm font-semibold text-danger"
                  >
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>{errors.form}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-bold text-ink">
                      {copy.labels.name} <span className="text-cobalt">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={CONTACT_LIMITS.nameMin}
                      maxLength={CONTACT_LIMITS.nameMax}
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder={copy.placeholders.name}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={inputClass(Boolean(errors.name))}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1 text-xs font-semibold text-danger">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-bold text-ink">
                      {copy.labels.email} <span className="text-cobalt">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      inputMode="email"
                      autoComplete="email"
                      required
                      maxLength={CONTACT_LIMITS.emailMax}
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder={copy.placeholders.email}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={cn(inputClass(Boolean(errors.email)), lang === "ar" && "text-right")}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1 text-xs font-semibold text-danger">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-bold text-ink">
                    {copy.labels.phone}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={CONTACT_LIMITS.phoneMax}
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder={copy.placeholders.phone}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className={cn(inputClass(Boolean(errors.phone)), lang === "ar" && "text-right")}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" className="mt-1 text-xs font-semibold text-danger">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label htmlFor="contact-message" className="text-sm font-bold text-ink">
                      {copy.labels.message} <span className="text-cobalt">*</span>
                    </label>
                    <span dir="ltr" className="font-mono text-[11px] text-muted" aria-hidden="true">
                      {form.message.length} / {CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={CONTACT_LIMITS.messageMin}
                    maxLength={CONTACT_LIMITS.messageMax}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder={copy.placeholders.message}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={cn(inputClass(Boolean(errors.message)), "resize-none")}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs font-semibold text-danger">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Honeypot */}
                <div aria-hidden="true" className="absolute -start-[9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={(e) => updateField("company", e.target.value)}
                  />
                </div>

                {siteKey && (
                  <div>
                    <div ref={turnstileContainer} id="contact-captcha" className="min-h-[65px]" />
                    {errors.captcha && (
                      <p id="contact-captcha-error" role="alert" className="mt-1 text-xs font-semibold text-danger">
                        {errors.captcha}
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cobalt px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-cobalt/25 transition-all hover:bg-cobalt-deep disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                >
                  {status === "submitting" ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                  )}
                  {status === "submitting" ? copy.submitting : copy.submit}
                </button>
                <p className="text-center text-xs text-muted">{copy.privacy}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
