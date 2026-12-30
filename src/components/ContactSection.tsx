"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  CircleAlert,
  Copy,
  ExternalLink,
  LoaderCircle,
  Mail,
  Send,
} from "lucide-react";
import { BRAND, CONTACT_LIMITS, type Lang } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Copy                                                                      */
/* -------------------------------------------------------------------------- */

const COPY = {
  ar: {
    index: "06",
    eyebrow: "التواصل",
    meta: "DIRECT / FORM",
    title: "لنتحدث عن مشروعك",
    desc: "أرسل تفاصيل موجزة عبر النموذج، أو تواصل مباشرة عبر البريد أو واتساب. كل الطرق تؤدي إلى نفس الصندوق.",
    directTitle: "تواصل مباشر",
    emailLabel: "البريد الإلكتروني",
    emailHint: "للتفاصيل والملفات",
    whatsappLabel: "واتساب",
    whatsappHint: "للمحادثة السريعة",
    socialsLabel: "على المنصات",
    copyEmail: "نسخ البريد",
    copyWhatsapp: "نسخ الرقم",
    copied: "تم النسخ",
    formTitle: "أو أرسل رسالة",
    formMeta: "FORM / 01",
    formDesc: "املأ الحقول التالية وأرسل رسالتك — أو استخدم البريد وواتساب بجانبك.",
    labels: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "الهاتف / واتساب (اختياري)",
      message: "تفاصيل المشروع",
    },
    placeholders: {
      name: "اسمك الكامل",
      email: "name@example.com",
      phone: "+20 1XX XXX XXXX",
      message: "ما الذي تريد بناءه؟ وما أهم متطلباتك؟",
    },
    submit: "إرسال الرسالة",
    submitting: "جارٍ الإرسال…",
    privacy: "بياناتك تُستخدم للرد على رسالتك فقط.",
    errors: {
      name: "اكتب اسمك (حرفان على الأقل).",
      email: "اكتب بريدًا إلكترونيًا صحيحًا.",
      phone: "رقم الهاتف أطول من المسموح.",
      message: "اكتب 10 أحرف على الأقل في تفاصيل المشروع.",
      captcha: "أكمل خطوة التحقق الأمني أولًا.",
      sendFailed: "تعذّر إرسال الرسالة الآن. جرّب البريد أو واتساب بالأسفل.",
      network: "تعذّر الاتصال بالخادم. جرّب البريد أو واتساب بالأسفل.",
    },
    success: {
      title: "تم إرسال رسالتك",
      body: "شكرًا لتواصلك — وصلت رسالتك وسأرد عليك عبر البريد الذي تركته.",
      again: "إرسال رسالة أخرى",
    },
    fallback: {
      title: "رسالتك جاهزة للإرسال",
      body: "الإرسال التلقائي من النموذج غير مفعّل في هذه النسخة، لذلك لم تُرسَل الرسالة بعد. اضغط أحد الخيارين بالأسفل لإكمال الإرسال عبر بريدك أو واتساب — التفاصيل معبّأة مسبقًا.",
      email: "إرسال عبر البريد",
      whatsapp: "إرسال عبر واتساب",
      back: "العودة إلى النموذج",
    },
  },
  en: {
    index: "06",
    eyebrow: "Contact",
    meta: "DIRECT / FORM",
    title: "Let's talk about your project",
    desc: "Send a short message through the form, or reach out directly by email or WhatsApp. Every route lands in the same inbox.",
    directTitle: "Direct contact",
    emailLabel: "Email",
    emailHint: "For details and files",
    whatsappLabel: "WhatsApp",
    whatsappHint: "For a quick chat",
    socialsLabel: "On social",
    copyEmail: "Copy email",
    copyWhatsapp: "Copy number",
    copied: "Copied",
    formTitle: "Or send a message",
    formMeta: "FORM / 01",
    formDesc: "Fill in the fields below and send your message — or use email or WhatsApp alongside.",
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
      sendFailed: "The message could not be sent right now. Try email or WhatsApp below.",
      network: "Could not reach the server. Try email or WhatsApp below.",
    },
    success: {
      title: "Message sent",
      body: "Thanks for reaching out — your message has arrived and I'll reply to the email you left.",
      again: "Send another message",
    },
    fallback: {
      title: "Your message is ready to send",
      body: "Automatic sending from the form is not enabled in this build yet, so nothing has been sent. Use one of the buttons below to finish via your email app or WhatsApp — all the details are pre-filled.",
      email: "Send by email",
      whatsapp: "Send via WhatsApp",
      back: "Back to the form",
    },
  },
} as const;

type Copy = (typeof COPY)[Lang];

/* -------------------------------------------------------------------------- */
/*  Types & helpers                                                           */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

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
      // Clipboard API can be unavailable in non-HTTPS contexts.
    }
  }

  /* Load & render Cloudflare Turnstile explicitly, only when a site key exists. */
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
      "h-12 w-full rounded-none border-0 border-b bg-transparent px-0 text-base text-white transition-colors placeholder:text-white/50 focus:border-white",
      hasError ? "border-danger-on-dark" : "border-white/25"
    );

  return (
    <section
      id="contact"
      className="on-dark section-pad relative scroll-mt-20 overflow-hidden bg-obsidian text-white"
    >
      <div aria-hidden="true" className="obsidian-grid pointer-events-none absolute inset-0 opacity-60" />
      <span
        aria-hidden="true"
        dir="ltr"
        className="stroke-white pointer-events-none absolute -bottom-[0.16em] -end-[0.04em] hidden select-none font-sans text-[26vw] font-bold leading-none lg:block"
      >
        AH.
      </span>

      <div className="shell relative">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-white/85">
              <span className="size-2.5 shrink-0 bg-white" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60"
              dir="ltr"
            >
              {copy.meta}
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              className={cn(
                "text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:col-span-7 lg:text-[3.75rem]",
                lang === "en" && "tracking-[-0.035em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-base leading-8 text-white/60 lg:col-span-5 lg:justify-self-end">
              {copy.desc}
            </p>
          </div>
        </header>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Direct channels */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-white">{copy.directTitle}</h3>
              <span
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55"
                dir="ltr"
              >
                DIRECT
              </span>
            </div>

            <div className="mt-5 border-t border-white/15">
              <div className="flex items-start gap-4 border-b border-white/15 py-6">
                <span className="pt-1 font-mono text-xs text-white/55" dir="ltr">
                  01
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-white/50">{copy.emailLabel}</span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-1.5 block break-all font-mono text-lg font-semibold text-white transition-colors hover:text-cobalt-tint sm:text-xl"
                    dir="ltr"
                  >
                    {BRAND.email}
                  </a>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                    <span>{copy.emailHint}</span>
                    <button
                      type="button"
                      onClick={() => copyDirect("email", BRAND.email)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/75 transition-colors hover:border-white hover:text-white"
                    >
                      {copiedChannel === "email" ? (
                        <Check className="size-3 text-cobalt-tint" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3" aria-hidden="true" />
                      )}
                      {copiedChannel === "email" ? copy.copied : copy.copyEmail}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-white/15 py-6">
                <span className="pt-1 font-mono text-xs text-white/55" dir="ltr">
                  02
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-white/50">{copy.whatsappLabel}</span>
                  <a
                    href={BRAND.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 block font-mono text-lg font-semibold text-white transition-colors hover:text-cobalt-tint sm:text-xl"
                    dir="ltr"
                  >
                    {BRAND.whatsapp.display}
                  </a>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                    <span>{copy.whatsappHint}</span>
                    <button
                      type="button"
                      onClick={() => copyDirect("whatsapp", BRAND.whatsapp.display)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/75 transition-colors hover:border-white hover:text-white"
                    >
                      {copiedChannel === "whatsapp" ? (
                        <Check className="size-3 text-cobalt-tint" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3" aria-hidden="true" />
                      )}
                      {copiedChannel === "whatsapp" ? copy.copied : copy.copyWhatsapp}
                    </button>
                  </div>
                </div>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {copiedChannel ? copy.copied : ""}
              </p>
            </div>

            <div className="mt-8">
              <p className="text-xs font-medium text-white/50">{copy.socialsLabel}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {BRAND.socials.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-sm font-medium text-white/75 transition-colors hover:border-white hover:text-white"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form / result */}
          <div className="min-w-0 lg:col-span-7">
            {status === "sent" && submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-white/15 bg-white/[0.04] p-6 sm:p-8"
              >
                <span className="flex size-12 items-center justify-center bg-white/10 text-cobalt-tint">
                  <CheckCircle2 className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-white md:text-3xl">{copy.success.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-8 text-white/65">{copy.success.body}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setSubmitted(null);
                    setErrors({});
                  }}
                  className="mt-6 inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
                >
                  {copy.success.again}
                </button>
              </div>
            ) : status === "fallback" && submitted && fallback ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-white/15 bg-white/[0.04] p-6 sm:p-8"
              >
                <span className="flex size-12 items-center justify-center bg-white/10 text-cobalt-tint">
                  <Mail className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-white md:text-3xl">{copy.fallback.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-8 text-white/65">{copy.fallback.body}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={fallback.mailto}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    {copy.fallback.email}
                  </a>
                  <a
                    href={fallback.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
                  >
                    <WhatsAppIcon className="size-4" />
                    {copy.fallback.whatsapp}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 inline-flex text-sm font-medium text-cobalt-tint underline underline-offset-4 transition-colors hover:text-white"
                >
                  {copy.fallback.back}
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold text-white md:text-[1.75rem]">{copy.formTitle}</h3>
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55"
                    dir="ltr"
                  >
                    {copy.formMeta}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-7 text-white/60">{copy.formDesc}</p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-white/75">
                        {copy.labels.name}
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
                        onChange={(event) => updateField("name", event.target.value)}
                        placeholder={copy.placeholders.name}
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={inputClass(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs font-medium leading-5 text-danger-on-dark"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-white/75">
                        {copy.labels.email}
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
                        onChange={(event) => updateField("email", event.target.value)}
                        placeholder={copy.placeholders.email}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={inputClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs font-medium leading-5 text-danger-on-dark"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-white/75">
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
                      onChange={(event) => updateField("phone", event.target.value)}
                      placeholder={copy.placeholders.phone}
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      className={inputClass(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 text-xs font-medium leading-5 text-danger-on-dark"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-white/75">
                        {copy.labels.message}
                      </label>
                      <span className="font-mono text-[11px] text-white/55" dir="ltr" aria-hidden="true">
                        {form.message.length} / {CONTACT_LIMITS.messageMax}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      minLength={CONTACT_LIMITS.messageMin}
                      maxLength={CONTACT_LIMITS.messageMax}
                      value={form.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      placeholder={copy.placeholders.message}
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={cn(
                        "w-full resize-y rounded-none border-0 border-b bg-transparent px-0 py-3 text-base leading-8 text-white transition-colors placeholder:text-white/50 focus:border-white",
                        errors.message ? "border-danger-on-dark" : "border-white/25"
                      )}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium leading-5 text-danger-on-dark"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Honeypot — hidden from people, tempting to bots. */}
                  <div aria-hidden="true" className="absolute -start-[9999px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={(event) => updateField("company", event.target.value)}
                    />
                  </div>

                  {siteKey && (
                    <div>
                      <div ref={turnstileContainer} id="contact-captcha" className="min-h-[65px]" />
                      {errors.captcha && (
                        <p
                          id="contact-captcha-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium leading-5 text-danger-on-dark"
                        >
                          {errors.captcha}
                        </p>
                      )}
                    </div>
                  )}

                  {errors.form && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-danger-on-dark/40 bg-danger/15 px-3.5 py-3 text-sm leading-6 text-danger-on-dark"
                    >
                      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span>{errors.form}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      )}
                      {status === "submitting" ? copy.submitting : copy.submit}
                    </button>
                    <p className="text-xs leading-6 text-white/60 sm:max-w-[16rem] sm:text-end">
                      {copy.privacy}
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
