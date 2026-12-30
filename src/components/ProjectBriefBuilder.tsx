"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Braces,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  RotateCcw,
  Terminal,
} from "lucide-react";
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
    eyebrow: "مُنشئ مواصفات المشروع",
    title: "جهّز موجز مشروعك كملف مواصفات تفاعلي",
    desc: "حدّد النوع والنطاق ولغة الموقع — عاين الملخص بصيغة بشرية واضحة أو بصيغة JSON التقنية ثم أرسله عبر واتساب أو البريد. بدون أسعار آلية أو التزامات.",
    typeLabel: "نوع المشروع",
    scopeLabel: "نطاق العمل",
    langLabel: "اللغة",
    notesLabel: "ملاحظات اختيارية",
    notesPlaceholder: "مثال: تصميم Figma جاهز، أو الموقع الحالي يحتاج إعادة بناء…",
    tabHuman: "ملخص",
    tabJson: "JSON Spec",
    copy: "نسخ",
    copied: "تم النسخ",
    error: "فشل النسخ",
    reset: "إعادة ضبط",
    wa: "إرسال عبر واتساب",
    email: "إرسال بالبريد",
    referencePrefix: "مرجع مشابه:",
    summaryTitle: "موجز مشروع جديد — أحمد حمدي",
    mailSubject: "موجز مشروع جديد",
    labels: { type: "النوع", scopes: "النطاق", language: "اللغة", notes: "ملاحظات" },
    emptyScopes: "لم يُحدَّد نطاق بعد",
    joinScopes: "، ",
    hint: "لا يُرسَل أي شيء تلقائياً — أنت من يقرر الضغط على الإرسال.",
  },
  en: {
    eyebrow: "Interactive scope terminal",
    title: "Configure your project brief as a live spec",
    desc: "Select type, scope, and language — toggle between a readable brief and structured JSON, then share via WhatsApp or email. Scope only, no automated pricing.",
    typeLabel: "Project type",
    scopeLabel: "Scope modules",
    langLabel: "Site language",
    notesLabel: "Optional notes",
    notesPlaceholder: "e.g. Figma file ready, or rebuilding an existing site…",
    tabHuman: "Summary",
    tabJson: "JSON Spec",
    copy: "Copy",
    copied: "Copied",
    error: "Failed",
    reset: "Reset",
    wa: "Send via WhatsApp",
    email: "Send by email",
    referencePrefix: "Similar reference:",
    summaryTitle: "New project brief — Ahmed Hamdy",
    mailSubject: "New project brief",
    labels: { type: "Type", scopes: "Scope", language: "Language", notes: "Notes" },
    emptyScopes: "No scope selected",
    joinScopes: ", ",
    hint: "Nothing sends automatically — you trigger the message.",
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
 * Developer IDE / Linear-style Scope Terminal Builder with live Human/JSON Spec toggle.
 * Completely distinct from Kayan's QuoteBuilder white card.
 */
export default function ProjectBriefBuilder() {
  const lang = useLang();
  const copy = COPY[lang];

  const [type, setType] = useState(BRIEF_DEFAULTS.type);
  const [scopes, setScopes] = useState<string[]>(BRIEF_DEFAULTS.scopes);
  const [language, setLanguage] = useState(BRIEF_DEFAULTS.language);
  const [notes, setNotes] = useState("");
  const [view, setView] = useState<"human" | "json">("human");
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

    const onSelect = (e: Event) => {
      applyPreset((e as CustomEvent<BriefPresetDetail>).detail ?? {});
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

  const humanSummary = useMemo(() => {
    const lines = [
      copy.summaryTitle,
      `• ${copy.labels.type}: ${typeLabel}`,
      `• ${copy.labels.scopes}: ${scopeLabels.length ? scopeLabels.join(copy.joinScopes) : copy.emptyScopes}`,
      `• ${copy.labels.language}: ${languageLabel}`,
    ];
    if (notes.trim()) lines.push(`• ${copy.labels.notes}: ${notes.trim()}`);
    return lines.join("\n");
  }, [copy, typeLabel, scopeLabels, languageLabel, notes]);

  const jsonSpec = useMemo(
    () =>
      JSON.stringify(
        {
          owner: "Ahmed Hamdy (AH.)",
          mode: "scope-only",
          type,
          language,
          modules: scopes,
          ...(notes.trim() ? { notes: notes.trim() } : {}),
        },
        null,
        2
      ),
    [type, language, scopes, notes]
  );

  const activeCopyText = view === "json" ? jsonSpec : humanSummary;
  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(humanSummary)}`;
  const mailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(humanSummary)}`;

  const isDirty =
    type !== BRIEF_DEFAULTS.type ||
    language !== BRIEF_DEFAULTS.language ||
    notes.length > 0 ||
    scopes.length !== BRIEF_DEFAULTS.scopes.length ||
    BRIEF_DEFAULTS.scopes.some((id) => !scopes.includes(id));

  function toggleScope(id: string) {
    setScopes((curr) => (curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]));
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
      await navigator.clipboard.writeText(activeCopyText);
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
      className="on-dark bg-studio-dark relative scroll-mt-24 border-y border-white/10 py-20 text-white sm:py-24"
    >
      <div className="shell relative z-10">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt-sky/10 px-3.5 py-1 font-mono text-[11px] font-bold text-cobalt-sky">
            <Terminal className="size-3.5" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">{copy.desc}</p>
        </header>

        {/* Unified IDE-Style Split Window */}
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-carbon/90 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.92)] backdrop-blur-xl">
          {/* Top Window Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080d17] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-white/20" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-white/20" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
              <span dir="ltr" className="ms-3 font-mono text-xs text-white/65">
                project-brief.config.json
              </span>
            </div>
            <div className="flex items-center gap-2">
              {isDirty && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1 text-[11px] font-semibold text-white/75 hover:border-white hover:text-white"
                >
                  <RotateCcw className="size-3" aria-hidden="true" />
                  {copy.reset}
                </button>
              )}
              <div className="inline-flex rounded-lg border border-white/12 bg-black/50 p-0.5">
                <button
                  type="button"
                  onClick={() => setView("human")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors",
                    view === "human" ? "bg-cobalt text-white" : "text-white/65 hover:text-white"
                  )}
                >
                  <FileText className="size-3" aria-hidden="true" />
                  {copy.tabHuman}
                </button>
                <button
                  type="button"
                  onClick={() => setView("json")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-bold transition-colors",
                    view === "json" ? "bg-cobalt text-white" : "text-white/65 hover:text-white"
                  )}
                >
                  <Braces className="size-3" aria-hidden="true" />
                  {copy.tabJson}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Configurator Controls */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-6 border-b border-white/10 p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-e"
            >
              <div>
                <p className="mb-3 font-mono text-xs font-bold text-cobalt-sky">01 / {copy.typeLabel}</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {BRIEF_TYPES.map((opt) => {
                    const active = type === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setType(opt.id)}
                        className={cn(
                          "cursor-pointer rounded-xl border px-3.5 py-2.5 text-start text-sm font-semibold transition-all",
                          active
                            ? "border-cobalt-sky bg-cobalt/20 text-white"
                            : "border-white/10 bg-white/[0.02] text-white/75 hover:border-white/25 hover:text-white"
                        )}
                      >
                        {opt.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 font-mono text-xs font-bold text-cobalt-sky">02 / {copy.scopeLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {BRIEF_SCOPES.map((opt) => {
                    const checked = scopes.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleScope(opt.id)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm",
                          checked
                            ? "border-emerald/50 bg-emerald/15 text-emerald-200"
                            : "border-white/10 bg-white/[0.02] text-white/75 hover:border-white/25 hover:text-white"
                        )}
                      >
                        {checked && <CheckCircle2 className="size-3.5 text-emerald-400" aria-hidden="true" />}
                        {opt.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-2.5 font-mono text-xs font-bold text-cobalt-sky">03 / {copy.langLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {BRIEF_LANGUAGES.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={language === opt.id}
                        onClick={() => setLanguage(opt.id)}
                        className={cn(
                          "cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                          language === opt.id
                            ? "border-white bg-white text-obsidian"
                            : "border-white/12 bg-white/[0.03] text-white/75 hover:text-white"
                        )}
                      >
                        {opt.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="brief-notes" className="font-mono text-xs font-bold text-cobalt-sky">
                      04 / {copy.notesLabel}
                    </label>
                    <span dir="ltr" className="font-mono text-[10px] text-white/55">
                      {notes.length}/{NOTES_MAX}
                    </span>
                  </div>
                  <input
                    id="brief-notes"
                    type="text"
                    value={notes}
                    maxLength={NOTES_MAX}
                    onChange={(e) => setNotes(e.target.value.slice(0, NOTES_MAX))}
                    placeholder={copy.notesPlaceholder}
                    className="w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-cobalt-sky focus:outline-none"
                  />
                </div>
              </div>
            </form>

            {/* Right Live Spec Output Pane */}
            <div className="flex flex-col justify-between bg-[#060a13] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
                    {view === "json" ? "OUTPUT / JSON" : "OUTPUT / BRIEF"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-white hover:border-cobalt-sky"
                  >
                    {copyState === "copied" ? (
                      <>
                        <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
                        {copy.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        {copyState === "error" ? copy.error : copy.copy}
                      </>
                    )}
                  </button>
                </div>

                {view === "json" ? (
                  <pre
                    dir="ltr"
                    aria-live="polite"
                    className="overflow-x-auto rounded-2xl border border-white/10 bg-obsidian p-4 font-mono text-xs leading-6 text-cobalt-soft"
                  >
                    <code>{jsonSpec}</code>
                  </pre>
                ) : (
                  <div
                    aria-live="polite"
                    className="space-y-3 rounded-2xl border border-white/10 bg-obsidian p-5 text-sm"
                  >
                    <p className="flex justify-between gap-3 border-b border-white/10 pb-2.5">
                      <span className="text-white/60">{copy.labels.type}</span>
                      <span className="font-bold text-white">{typeLabel}</span>
                    </p>
                    <p className="flex justify-between gap-3 border-b border-white/10 pb-2.5">
                      <span className="text-white/60">{copy.labels.language}</span>
                      <span className="font-bold text-white">{languageLabel}</span>
                    </p>
                    <div>
                      <span className="mb-2 block text-xs text-white/60">{copy.labels.scopes}</span>
                      {scopeLabels.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {scopeLabels.map((lbl) => (
                            <span
                              key={lbl}
                              className="rounded-md border border-cobalt-sky/25 bg-cobalt/15 px-2 py-0.5 text-xs font-semibold text-cobalt-soft"
                            >
                              {lbl}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-white/55">{copy.emptyScopes}</span>
                      )}
                    </div>
                    {notes.trim() && (
                      <div className="border-t border-white/10 pt-2.5 text-xs text-white/80">
                        <span className="mb-0.5 block text-white/60">{copy.labels.notes}</span>
                        {notes.trim()}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-dark px-5 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-emerald"
                >
                  <WhatsAppIcon className="size-4" />
                  {copy.wa}
                </a>
                <a
                  href={mailHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-obsidian"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {copy.email}
                </a>
                <p className="pt-1 text-center text-[11px] text-white/55">{copy.hint}</p>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {copyState === "copied" ? copy.copied : copyState === "error" ? copy.error : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
