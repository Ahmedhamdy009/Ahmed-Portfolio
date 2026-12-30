"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, CheckCircle2, Copy, Mail, RotateCcw, Sparkles } from "lucide-react";
import {
  BRIEF_DEFAULTS,
  BRIEF_LANGUAGES,
  BRIEF_SCOPES,
  BRIEF_TYPES,
  BRAND,
  PROJECTS,
  type BriefOption,
} from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const NOTES_MAX = 300;

const COPY = {
  ar: {
    badge: "أداة تجهيز موجز المشروع",
    titleHighlight: "ابدأ مشروعك",
    titleEnd: "— جهّز ملخص النطاق خلال دقيقة",
    desc: "حدّد نوع المشروع ونطاق العمل ولغة الموقع لنجهّز لك ملخصاً منظماً يُرسل مباشرة عبر واتساب أو البريد. الموجز يجمع النطاق فقط بدون أسعار آلية أو التزامات.",
    step1: "1. ما نوع المشروع الذي تحتاجه؟",
    step2: "2. ما نطاق العمل المطلوب؟ (اختر كل ما ينطبق)",
    step3: "3. لغة الموقع",
    notesLabel: "ملاحظات إضافية (اختياري)",
    notesPlaceholder: "مثال: لدينا تصميم Figma جاهز، أو الموقع يحتاج إعادة هيكلة…",
    previewLabel: "ملخص الموجز الجاهز",
    previewTitle: "ابدأ المحادثة فوراً",
    previewLabels: {
      type: "نوع المشروع",
      scopes: "نطاق العمل",
      language: "لغة الموقع",
      notes: "ملاحظات",
    },
    emptyScopes: "لم يُحدَّد نطاق بعد",
    actions: {
      whatsapp: "أرسل الملخص عبر واتساب",
      email: "أرسل عبر البريد الإلكتروني",
      copy: "نسخ",
      copied: "تم النسخ",
      error: "فشل النسخ",
      reset: "إعادة ضبط",
    },
    referencePrefix: "مرجع مشابه:",
    hint: "لا يُرسَل أي شيء تلقائياً — أنت من يضغط زر الإرسال بعد مراجعة الملخص.",
    summaryTitle: "موجز مشروع جديد — أحمد حمدي",
    mailSubject: "موجز مشروع جديد",
    joinScopes: "، ",
  },
  en: {
    badge: "Interactive project brief builder",
    titleHighlight: "Start your project",
    titleEnd: "— build a clear scope in under a minute",
    desc: "Select the project type, scope of work, and site language to prepare a clean summary ready for WhatsApp or email. Scope only — no automated pricing or commitment.",
    step1: "1. What kind of project do you need?",
    step2: "2. What scope applies? (pick all that fit)",
    step3: "3. Site language",
    notesLabel: "Additional notes (optional)",
    notesPlaceholder: "e.g. we have a Figma file ready, or the site needs a full rebuild…",
    previewLabel: "Ready-to-send summary",
    previewTitle: "Start the conversation",
    previewLabels: {
      type: "Project type",
      scopes: "Scope",
      language: "Language",
      notes: "Notes",
    },
    emptyScopes: "No scope selected yet",
    actions: {
      whatsapp: "Send summary via WhatsApp",
      email: "Send by email",
      copy: "Copy",
      copied: "Copied",
      error: "Copy failed",
      reset: "Reset",
    },
    referencePrefix: "Similar reference:",
    hint: "Nothing is sent automatically — you press send after reviewing the summary.",
    summaryTitle: "New project brief — Ahmed Hamdy",
    mailSubject: "New project brief",
    joinScopes: ", ",
  },
} as const;

function labelFor(options: BriefOption[], id: string, lang: "ar" | "en") {
  return options.find((opt) => opt.id === id)?.label[lang] ?? "";
}

const VALID_TYPES = new Set(BRIEF_TYPES.map((o) => o.id));
const VALID_SCOPES = new Set(BRIEF_SCOPES.map((o) => o.id));

interface BriefPresetDetail {
  type?: string;
  scopes?: string[];
  ref?: string;
}

/**
 * Dark obsidian brief builder + crisp white elevated live summary card
 * (modeled directly on Kayan QuoteBuilder structure; zero fake pricing).
 */
export default function ProjectBriefBuilder() {
  const lang = useLang();
  const copy = COPY[lang];

  const [type, setType] = useState(BRIEF_DEFAULTS.type);
  const [scopes, setScopes] = useState<string[]>(BRIEF_DEFAULTS.scopes);
  const [language, setLanguage] = useState(BRIEF_DEFAULTS.language);
  const [notes, setNotes] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    const applyPreset = (detail: BriefPresetDetail) => {
      if (detail.type && VALID_TYPES.has(detail.type)) setType(detail.type);
      if (Array.isArray(detail.scopes)) {
        const filtered = detail.scopes.filter((id) => VALID_SCOPES.has(id));
        if (filtered.length > 0) setScopes(filtered);
      }
      if (detail.ref) {
        const matched = PROJECTS.find((p) => p.slug === detail.ref);
        if (matched) setNotes(`${copy.referencePrefix} ${matched.name}`.slice(0, NOTES_MAX));
      }
    };

    const params = new URLSearchParams(window.location.search);
    const paramType = params.get("type") ?? undefined;
    const paramScopes = params.get("scopes")?.split(",").filter(Boolean);
    const paramRef = params.get("ref") ?? undefined;
    if (paramType || paramScopes?.length || paramRef) {
      applyPreset({ type: paramType, scopes: paramScopes, ref: paramRef });
    }

    const onSelect = (event: Event) => {
      applyPreset((event as CustomEvent<BriefPresetDetail>).detail ?? {});
    };
    window.addEventListener("ah:brief-select", onSelect);
    return () => {
      window.removeEventListener("ah:brief-select", onSelect);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, [copy.referencePrefix]);

  const typeLabel = labelFor(BRIEF_TYPES, type, lang);
  const languageLabel = labelFor(BRIEF_LANGUAGES, language, lang);
  const scopeLabels = useMemo(
    () => BRIEF_SCOPES.filter((s) => scopes.includes(s.id)).map((s) => s.label[lang]),
    [scopes, lang]
  );

  const summary = useMemo(() => {
    const lines = [
      copy.summaryTitle,
      `• ${copy.previewLabels.type}: ${typeLabel}`,
      `• ${copy.previewLabels.scopes}: ${
        scopeLabels.length ? scopeLabels.join(copy.joinScopes) : copy.emptyScopes
      }`,
      `• ${copy.previewLabels.language}: ${languageLabel}`,
    ];
    const trimmed = notes.trim();
    if (trimmed) lines.push(`• ${copy.previewLabels.notes}: ${trimmed}`);
    return lines.join("\n");
  }, [copy, typeLabel, languageLabel, scopeLabels, notes]);

  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(summary)}`;
  const mailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(summary)}`;

  const isDirty =
    type !== BRIEF_DEFAULTS.type ||
    language !== BRIEF_DEFAULTS.language ||
    notes.length > 0 ||
    scopes.length !== BRIEF_DEFAULTS.scopes.length ||
    BRIEF_DEFAULTS.scopes.some((id) => !scopes.includes(id));

  function toggleScope(id: string) {
    setScopes((curr) => (curr.includes(id) ? curr.filter((item) => item !== id) : [...curr, id]));
  }

  function handleReset() {
    setType(BRIEF_DEFAULTS.type);
    setScopes(BRIEF_DEFAULTS.scopes);
    setLanguage(BRIEF_DEFAULTS.language);
    setNotes("");
    setCopyState("idle");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
  }

  return (
    <section
      id="brief"
      className="on-dark bg-fine-noise relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-obsidian py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 start-[-10rem] size-[500px] rounded-full bg-cobalt/16 blur-[130px]"
      />

      <div className="shell relative z-10">
        <div className="mb-12 max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt/15 px-3.5 py-1 text-xs font-bold text-cobalt-soft">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {copy.badge}
          </span>
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            <span className="text-cobalt-sky">{copy.titleHighlight}</span> {copy.titleEnd}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">{copy.desc}</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Dark Builder Controls */}
          <form
            aria-label={copy.badge}
            onSubmit={(e) => e.preventDefault()}
            className="space-y-7 rounded-3xl border border-white/10 bg-carbon p-6 sm:p-8 lg:col-span-7"
          >
            {/* Step 1 */}
            <fieldset>
              <legend className="mb-3 block text-sm font-bold text-white">{copy.step1}</legend>
              <div className="flex flex-wrap gap-2">
                {BRIEF_TYPES.map((option) => {
                  const active = type === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setType(option.id)}
                      className={cn(
                        "cursor-pointer rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all sm:text-sm",
                        active
                          ? "border-cobalt bg-cobalt text-white shadow-lg shadow-cobalt/25"
                          : "border-white/12 bg-white/[0.03] text-white/80 hover:border-white/25 hover:text-white"
                      )}
                    >
                      {option.label[lang]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2 */}
            <fieldset>
              <legend className="mb-3 block text-sm font-bold text-white">{copy.step2}</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BRIEF_SCOPES.map((option) => {
                  const checked = scopes.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleScope(option.id)}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-start text-sm font-medium transition-all",
                        checked
                          ? "border-cobalt-sky bg-cobalt/15 text-white"
                          : "border-white/10 bg-white/[0.02] text-white/75 hover:border-white/25 hover:text-white"
                      )}
                    >
                      <span>{option.label[lang]}</span>
                      {checked && (
                        <CheckCircle2 className="size-4 shrink-0 text-cobalt-sky" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3 + Notes */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <fieldset>
                <legend className="mb-3 block text-sm font-bold text-white">{copy.step3}</legend>
                <div className="flex flex-wrap gap-2">
                  {BRIEF_LANGUAGES.map((option) => {
                    const active = language === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setLanguage(option.id)}
                        className={cn(
                          "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition-all",
                          active
                            ? "border-white bg-white text-obsidian"
                            : "border-white/12 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white"
                        )}
                      >
                        {option.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label htmlFor="brief-notes" className="text-xs font-bold text-white/80">
                    {copy.notesLabel}
                  </label>
                  <span dir="ltr" className="font-mono text-[10px] text-white/55">
                    {notes.length} / {NOTES_MAX}
                  </span>
                </div>
                <textarea
                  id="brief-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value.slice(0, NOTES_MAX))}
                  maxLength={NOTES_MAX}
                  rows={3}
                  placeholder={copy.notesPlaceholder}
                  className="w-full resize-none rounded-xl border border-white/12 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-cobalt-sky focus:outline-none"
                />
              </div>
            </div>
          </form>

          {/* Crisp White Floating Live Summary Card */}
          <div className="relative overflow-hidden rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-8 lg:sticky lg:top-32 lg:col-span-5">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-cobalt" aria-hidden="true" />
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-cobalt">{copy.previewLabel}</p>
                <h3 className="mt-0.5 text-xl font-black text-ink">{copy.previewTitle}</h3>
              </div>
              <div className="flex items-center gap-1.5">
                {isDirty && (
                  <button
                    type="button"
                    onClick={handleReset}
                    title={copy.actions.reset}
                    aria-label={copy.actions.reset}
                    className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-canvas p-2 text-muted transition-colors hover:bg-paper hover:text-ink"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-canvas px-3 py-2 text-xs font-bold text-ink transition-colors hover:bg-paper"
                >
                  {copyState === "copied" ? (
                    <>
                      <Check className="size-3.5 text-emerald-ink" aria-hidden="true" />
                      {copy.actions.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" aria-hidden="true" />
                      {copyState === "error" ? copy.actions.error : copy.actions.copy}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              aria-live="polite"
              className="mb-5 space-y-2.5 rounded-2xl border border-hairline-strong bg-canvas p-4 text-sm leading-relaxed"
            >
              <p className="flex items-center justify-between gap-3">
                <span className="text-muted">{copy.previewLabels.type}</span>
                <span className="font-bold text-ink">{typeLabel}</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-muted">{copy.previewLabels.language}</span>
                <span className="font-bold text-ink">{languageLabel}</span>
              </p>
              <div className="border-t border-hairline pt-2.5">
                <span className="mb-1.5 block text-xs font-semibold text-muted">
                  {copy.previewLabels.scopes}
                </span>
                {scopeLabels.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {scopeLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-ink shadow-xs ring-1 ring-hairline"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-muted">{copy.emptyScopes}</span>
                )}
              </div>
              {notes.trim() && (
                <div className="border-t border-hairline pt-2.5 text-xs text-ink">
                  <span className="mb-0.5 block font-semibold text-muted">
                    {copy.previewLabels.notes}
                  </span>
                  <p className="whitespace-pre-wrap break-words">{notes.trim()}</p>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-dark px-5 py-3.5 text-sm font-extrabold text-white shadow-lg transition-colors hover:bg-emerald"
              >
                <WhatsAppIcon className="size-5" />
                {copy.actions.whatsapp}
              </a>
              <a
                href={mailHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-cobalt"
              >
                <Mail className="size-4" aria-hidden="true" />
                {copy.actions.email}
              </a>
            </div>
            <p className="mt-4 text-center text-xs leading-relaxed text-muted">{copy.hint}</p>
            <p className="sr-only" role="status" aria-live="polite">
              {copyState === "copied" ? copy.actions.copied : copyState === "error" ? copy.actions.error : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
