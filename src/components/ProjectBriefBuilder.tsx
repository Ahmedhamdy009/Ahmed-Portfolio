"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Mail, RotateCcw } from "lucide-react";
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
    eyebrow: "موجز المشروع",
    title: "جهّز نطاق مشروعك في خطوة واحدة",
    desc: "حدّد النوع والنطاق واللغة وأرسل الملخص مباشرة — بدون أسعار آلية أو التزامات.",
    typeLabel: "نوع المشروع",
    scopeLabel: "نطاق العمل",
    langLabel: "اللغة",
    notesLabel: "ملاحظات اختيارية",
    notesPlaceholder: "مثال: تصميم جاهز في Figma، أو إعادة بناء موقع قائم",
    tabHuman: "ملخص",
    tabJson: "JSON",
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
    emptyScopes: "لم يُحدَّد نطاق",
    joinScopes: "، ",
    hint: "لا يُرسَل شيء تلقائياً — أنت من يضغط زر الإرسال",
  },
  en: {
    eyebrow: "Project brief",
    title: "Outline your scope in one view",
    desc: "Pick the type, modules, and language, then share as a clean brief or structured JSON — scope only, no automated pricing.",
    typeLabel: "Project type",
    scopeLabel: "Scope modules",
    langLabel: "Language",
    notesLabel: "Optional notes",
    notesPlaceholder: "e.g. Figma file ready, or rebuilding an existing site",
    tabHuman: "Summary",
    tabJson: "JSON",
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
    hint: "Nothing sends automatically — you trigger the message",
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
      className="scroll-mt-24 border-t border-white/[0.07] bg-obsidian py-24 lg:py-32"
    >
      <div className="shell">
        <header className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
          <h2
            className={cn(
              "mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]",
              lang === "en" && "tracking-[-0.025em]"
            )}
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">{copy.desc}</p>
        </header>

        <div className="bezel-outer">
          <div className="bezel-inner overflow-hidden">
            {/* Quiet Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#14141b] px-5 py-3 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-white/[0.16]" />
                  <span className="size-2.5 rounded-full bg-white/[0.11]" />
                  <span className="size-2.5 rounded-full bg-white/[0.07]" />
                </div>
                <span dir="ltr" className="font-mono text-xs text-secondary">
                  brief.config.json
                </span>
                <span
                  dir="ltr"
                  className="tnum rounded-md border border-white/[0.08] bg-obsidian px-2 py-0.5 font-mono text-[10px] text-muted"
                >
                  {scopes.length} mod
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isDirty && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:text-ink"
                  >
                    <RotateCcw className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    {copy.reset}
                  </button>
                )}
                <div className="inline-flex rounded-full border border-white/[0.08] bg-obsidian p-0.5">
                  <button
                    type="button"
                    aria-pressed={view === "human"}
                    onClick={() => setView("human")}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                      view === "human" ? "bg-white/[0.12] text-ink" : "text-muted hover:text-secondary"
                    )}
                  >
                    {copy.tabHuman}
                  </button>
                  <button
                    type="button"
                    aria-pressed={view === "json"}
                    onClick={() => setView("json")}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors",
                      view === "json" ? "bg-white/[0.12] text-ink" : "text-muted hover:text-secondary"
                    )}
                  >
                    {copy.tabJson}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Controls */}
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-8 border-b border-white/[0.07] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-e"
              >
                <div>
                  <p className="mb-3 text-xs font-medium text-muted">{copy.typeLabel}</p>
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
                            "cursor-pointer rounded-xl border px-4 py-2.5 text-start text-sm font-medium transition-colors",
                            active
                              ? "border-white/[0.22] bg-white/[0.09] text-ink"
                              : "border-white/[0.06] bg-transparent text-secondary hover:border-white/[0.12] hover:text-ink"
                          )}
                        >
                          {opt.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-medium text-muted">{copy.scopeLabel}</p>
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
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                            checked
                              ? "border-cobalt-sky/45 bg-cobalt/15 text-ink"
                              : "border-white/[0.07] text-secondary hover:border-white/[0.14] hover:text-ink"
                          )}
                        >
                          {checked && <Check className="size-3.5 text-cobalt-sky" strokeWidth={1.75} aria-hidden="true" />}
                          {opt.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-3 text-xs font-medium text-muted">{copy.langLabel}</p>
                    <div className="flex flex-wrap gap-2">
                      {BRIEF_LANGUAGES.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={language === opt.id}
                          onClick={() => setLanguage(opt.id)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                            language === opt.id
                              ? "border-ink bg-ink text-obsidian"
                              : "border-white/[0.08] text-secondary hover:text-ink"
                          )}
                        >
                          {opt.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label htmlFor="brief-notes" className="text-xs font-medium text-muted">
                        {copy.notesLabel}
                      </label>
                      <span dir="ltr" className="tnum font-mono text-[11px] text-muted">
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
                      className="w-full rounded-xl border border-white/[0.09] bg-obsidian px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-cobalt-sky focus:outline-none"
                    />
                  </div>
                </div>
              </form>

              {/* Output */}
              <div className="flex flex-col justify-between bg-[#0c0c0f] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      {view === "json" ? "Output / JSON" : "Output / Summary"}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1 text-xs font-medium text-ink transition-colors hover:bg-white/[0.06]"
                    >
                      {copyState === "copied" ? (
                        <Check className="size-3.5 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      )}
                      {copyState === "copied" ? copy.copied : copyState === "error" ? copy.error : copy.copy}
                    </button>
                  </div>

                  {view === "json" ? (
                    <pre
                      dir="ltr"
                      aria-live="polite"
                      className="overflow-x-auto rounded-xl border border-white/[0.07] bg-obsidian p-4 font-mono text-xs leading-6 text-secondary"
                    >
                      <code>{jsonSpec}</code>
                    </pre>
                  ) : (
                    <dl aria-live="polite" className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.07] bg-obsidian px-5 py-1 text-sm">
                      <div className="flex justify-between gap-3 py-3.5">
                        <dt className="text-muted">{copy.labels.type}</dt>
                        <dd className="font-medium text-ink">{typeLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-3 py-3.5">
                        <dt className="text-muted">{copy.labels.language}</dt>
                        <dd className="font-medium text-ink">{languageLabel}</dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-xs text-muted">{copy.labels.scopes}</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-ink">
                          {scopeLabels.length > 0 ? scopeLabels.join(copy.joinScopes) : copy.emptyScopes}
                        </dd>
                      </div>
                      {notes.trim() && (
                        <div className="py-3.5">
                          <dt className="text-xs text-muted">{copy.labels.notes}</dt>
                          <dd className="mt-1 text-sm text-secondary">{notes.trim()}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                </div>

                <div className="mt-8 space-y-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-obsidian transition-opacity hover:opacity-90"
                  >
                    <WhatsAppIcon className="size-4 text-emerald-dark" />
                    {copy.wa}
                  </a>
                  <a
                    href={mailHref}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/[0.1] text-sm font-medium text-ink transition-colors hover:bg-white/[0.05]"
                  >
                    <Mail className="size-4 text-secondary" strokeWidth={1.5} aria-hidden="true" />
                    {copy.email}
                  </a>
                  <p className="pt-1 text-center text-xs text-muted">{copy.hint}</p>
                </div>
                <p className="sr-only" role="status" aria-live="polite">
                  {copyState === "copied" ? copy.copied : copyState === "error" ? copy.error : ""}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
