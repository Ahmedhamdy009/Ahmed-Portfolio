"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  CircleAlert,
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

  const turnstileContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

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
      "h-12 w-full rounded-md border bg-canvas px-3.5 text-sm text-ink transition-colors placeholder:text-muted/70 focus:border-cobalt focus:bg-surface",
      hasError ? "border-danger" : "border-hairline-strong"
    );

  return (
    <section id="contact" className="section-pad relative scroll-mt-20 overflow-hidden border-b border-hairline">
      <div aria-hidden="true" className="paper-dots pointer-events-none absolute inset-0 opacity-40" />

      <div className="shell relative">
        <header className="border-t border-hairline-strong pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-cobalt" dir="ltr">
                {copy.index}
              </span>
              <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
              <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
            </div>
            <span className="font-mono text-[11px] text-muted" dir="ltr">
              {copy.meta}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2
              className={cn(
                "text-3xl font-bold leading-[1.2] text-ink md:text-[2.6rem] md:leading-[1.15]",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-sm leading-7 text-muted md:text-base md:leading-8">{copy.desc}</p>
          </div>
        </header>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Direct channels */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-ink">{copy.directTitle}</h3>
              <span className="font-mono text-[11px] text-muted" dir="ltr">
                DIRECT
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-start gap-4 rounded-lg border border-hairline bg-surface p-5 transition-colors hover:border-cobalt"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-cobalt-tint text-cobalt">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-muted">{copy.emailLabel}</span>
                  <span
                    className="mt-1 block break-all font-mono text-sm font-semibold text-ink transition-colors group-hover:text-cobalt"
                    dir="ltr"
                  >
                    {BRAND.email}
                  </span>
                  <span className="mt-1 block text-xs text-muted">{copy.emailHint}</span>
                </span>
              </a>

              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-lg border border-hairline bg-surface p-5 transition-colors hover:border-cobalt"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-cobalt-tint text-cobalt">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-muted">{copy.whatsappLabel}</span>
                  <span
                    className="mt-1 block font-mono text-sm font-semibold text-ink transition-colors group-hover:text-cobalt"
                    dir="ltr"
                  >
                    {BRAND.whatsapp.display}
                  </span>
                  <span className="mt-1 block text-xs text-muted">{copy.whatsappHint}</span>
                </span>
              </a>
            </div>

            <div className="mt-8">
              <p className="text-xs font-medium text-muted">{copy.socialsLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {BRAND.socials.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form / result card */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-hairline bg-surface p-5 sm:p-8">
              {status === "sent" && submitted ? (
                <div role="status" aria-live="polite">
                  <span className="flex size-12 items-center justify-center rounded-full bg-cobalt-tint text-cobalt">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-ink">{copy.success.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-8 text-muted">{copy.success.body}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setSubmitted(null);
                      setErrors({});
                    }}
                    className="mt-6 inline-flex h-11 items-center rounded-md border border-hairline-strong bg-canvas px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {copy.success.again}
                  </button>
                </div>
              ) : status === "fallback" && submitted && fallback ? (
                <div role="status" aria-live="polite">
                  <span className="flex size-12 items-center justify-center rounded-full bg-cobalt-tint text-cobalt">
                    <Mail className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-ink">{copy.fallback.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-8 text-muted">{copy.fallback.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <a
                      href={fallback.mailto}
                      className="inline-flex h-11 items-center gap-2 rounded-md bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      {copy.fallback.email}
                    </a>
                    <a
                      href={fallback.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-md border border-hairline-strong bg-canvas px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <WhatsAppIcon className="size-4" />
                      {copy.fallback.whatsapp}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 inline-flex text-sm font-medium text-cobalt underline underline-offset-4 transition-colors hover:text-cobalt-hover"
                  >
                    {copy.fallback.back}
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-ink md:text-2xl">{copy.formTitle}</h3>
                    <span className="font-mono text-[11px] text-muted" dir="ltr">
                      {copy.formMeta}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-muted">{copy.formDesc}</p>

                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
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
                          <p id="contact-name-error" className="mt-1.5 text-xs font-medium leading-5 text-danger">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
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
                          <p id="contact-email-error" className="mt-1.5 text-xs font-medium leading-5 text-danger">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-ink">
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
                        <p id="contact-phone-error" className="mt-1.5 text-xs font-medium leading-5 text-danger">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
                          {copy.labels.message}
                        </label>
                        <span className="font-mono text-[11px] text-muted" dir="ltr" aria-hidden="true">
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
                          "w-full resize-y rounded-md border bg-canvas px-3.5 py-3 text-sm leading-7 text-ink transition-colors placeholder:text-muted/70 focus:border-cobalt focus:bg-surface",
                          errors.message ? "border-danger" : "border-hairline-strong"
                        )}
                      />
                      {errors.message && (
                        <p id="contact-message-error" className="mt-1.5 text-xs font-medium leading-5 text-danger">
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
                            className="mt-1.5 text-xs font-medium leading-5 text-danger"
                          >
                            {errors.captcha}
                          </p>
                        )}
                      </div>
                    )}

                    {errors.form && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-md border border-danger/30 bg-danger/[0.06] px-3.5 py-3 text-sm leading-6 text-danger"
                      >
                        <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <span>{errors.form}</span>
                      </div>
                    )}

                    <div className="flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-cobalt px-6 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {status === "submitting" ? (
                          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                        )}
                        {status === "submitting" ? copy.submitting : copy.submit}
                      </button>
                      <p className="text-xs leading-6 text-muted sm:max-w-[16rem] sm:text-end">{copy.privacy}</p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
