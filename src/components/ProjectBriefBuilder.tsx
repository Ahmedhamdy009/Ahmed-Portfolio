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
import { Reveal, WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, pad2 } from "@/lib/utils";

const NOTES_MAX = 300;

const COPY = {
  ar: {
    index: "05",
    eyebrow: "موجز المشروع",
    meta: "SCOPE ONLY · NO PRICING",
    title: "ابنِ موجز مشروعك في ثلاث خطوات",
    desc: "حدّد نوع المشروع ونطاق العمل ولغة الموقع، ثم أرسل الموجز عبر واتساب أو البريد أو انسخه. الموجز يجمع النطاق فقط — بلا أسعار أو التزامات.",
    steps: ["نوع المشروع", "نطاق العمل", "لغة الموقع"],
    stepMeta: ["STEP 01 / TYPE", "STEP 02 / SCOPE", "STEP 03 / LANGUAGE"],
    typeLegend: "ما نوع المشروع الذي تفكر فيه؟",
    scopesLegend: "ما الذي تحتاجه تحديدًا؟ اختر كل ما ينطبق.",
    languageLegend: "بأي لغة يجب أن يكون الموقع؟",
    notesLabel: "ملاحظات إضافية",
    notesOptional: "اختياري",
    notesPlaceholder: "مثال: لدينا تصميم Figma جاهز، أو الموقع الحالي يحتاج إعادة هيكلة…",
    previewLabel: "LIVE BRIEF",
    previewTitle: "ملخص الموجز",
    previewEmpty: "لم يُحدَّد بعد",
    previewEmptyScopes: "لم يُحدَّد نطاق بعد",
    previewLabels: { type: "نوع المشروع", scopes: "نطاق العمل", language: "لغة الموقع", notes: "ملاحظات" },
    previewNoNotes: "—",
    actions: { whatsapp: "إرسال عبر واتساب", email: "إرسال بالبريد", copy: "نسخ الموجز", copied: "تم النسخ", copyError: "انسخ النص يدويًا", reset: "إعادة ضبط" },
    referencePrefix: "مرجع مشابه:",
    hint: "لا يُرسَل شيء تلقائيًا من هذه الصفحة — أنت من يضغط زر الإرسال.",
    summaryTitle: "موجز مشروع جديد — أحمد حمدي",
    mailSubject: "موجز مشروع جديد",
    joinScopes: "، ",
  },
  en: {
    index: "05",
    eyebrow: "Project Brief",
    meta: "SCOPE ONLY · NO PRICING",
    title: "Build your project brief in three steps",
    desc: "Pick the project type, scope, and site language, then send the brief via WhatsApp or email, or copy it. The brief captures scope only — no pricing, no commitment.",
    steps: ["Project type", "Scope of work", "Site language"],
    stepMeta: ["STEP 01 / TYPE", "STEP 02 / SCOPE", "STEP 03 / LANGUAGE"],
    typeLegend: "What kind of project are you thinking about?",
    scopesLegend: "What do you need specifically? Pick everything that applies.",
    languageLegend: "Which language should the site be in?",
    notesLabel: "Additional notes",
    notesOptional: "optional",
    notesPlaceholder: "e.g. we already have a Figma design, or the current site needs restructuring…",
    previewLabel: "LIVE BRIEF",
    previewTitle: "Brief summary",
    previewEmpty: "Not set yet",
    previewEmptyScopes: "No scope selected yet",
    previewLabels: { type: "Project type", scopes: "Scope", language: "Language", notes: "Notes" },
    previewNoNotes: "—",
    actions: { whatsapp: "Send via WhatsApp", email: "Send by email", copy: "Copy brief", copied: "Copied", copyError: "Copy it manually", reset: "Reset" },
    referencePrefix: "Similar reference:",
    hint: "Nothing is sent automatically from this page — you press the send button.",
    summaryTitle: "New project brief — Ahmed Hamdy",
    mailSubject: "New project brief",
    joinScopes: ", ",
  },
} as const;

function labelFor(options: BriefOption[], id: string, lang: "ar" | "en") {
  return options.find((option) => option.id === id)?.label[lang] ?? "";
}

const OPTION_BASE =
  "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt";

const VALID_TYPES = new Set(BRIEF_TYPES.map((option) => option.id));
const VALID_SCOPES = new Set(BRIEF_SCOPES.map((option) => option.id));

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
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<number | null>(null);

  // Apply presets from ?type=&scopes=&ref= or same-page service CTAs.
  useEffect(() => {
    const applyPreset = (detail: BriefPresetDetail) => {
      if (detail.type && VALID_TYPES.has(detail.type)) {
        setType(detail.type);
      }
      if (Array.isArray(detail.scopes)) {
        const filtered = detail.scopes.filter((id) => VALID_SCOPES.has(id));
        if (filtered.length > 0) setScopes(filtered);
      }
      if (detail.ref) {
        const matched = PROJECTS.find((project) => project.slug === detail.ref);
        if (matched) {
          setNotes(`${copy.referencePrefix} ${matched.name}`.slice(0, NOTES_MAX));
        }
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

  const isDirty =
    type !== BRIEF_DEFAULTS.type ||
    language !== BRIEF_DEFAULTS.language ||
    notes.length > 0 ||
    scopes.length !== BRIEF_DEFAULTS.scopes.length ||
    BRIEF_DEFAULTS.scopes.some((id) => !scopes.includes(id));

  function handleReset() {
    setType(BRIEF_DEFAULTS.type);
    setScopes(BRIEF_DEFAULTS.scopes);
    setLanguage(BRIEF_DEFAULTS.language);
    setNotes("");
    setCopyState("idle");
  }

  const typeLabel = labelFor(BRIEF_TYPES, type, lang);
  const languageLabel = labelFor(BRIEF_LANGUAGES, language, lang);
  const scopeLabels = useMemo(
    () => BRIEF_SCOPES.filter((scope) => scopes.includes(scope.id)).map((scope) => scope.label[lang]),
    [scopes, lang]
  );

  const summary = useMemo(() => {
    const lines = [
      copy.summaryTitle,
      `${copy.previewLabels.type}: ${typeLabel}`,
      `${copy.previewLabels.scopes}: ${
        scopeLabels.length ? scopeLabels.join(copy.joinScopes) : copy.previewEmptyScopes
      }`,
      `${copy.previewLabels.language}: ${languageLabel}`,
    ];
    const trimmed = notes.trim();
    if (trimmed) lines.push(`${copy.previewLabels.notes}: ${trimmed}`);
    return lines.join("\n");
  }, [copy, typeLabel, languageLabel, scopeLabels, notes]);

  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(summary)}`;
  const mailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(summary)}`;

  function toggleScope(id: string) {
    setScopes((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 2400);
  }

  return (
    <section id="brief" className="section-pad scroll-mt-20 border-b border-hairline bg-paper">
      <div className="shell">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="size-2.5 shrink-0 bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <span
              className="border border-ink/20 bg-canvas px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink"
              dir="ltr"
            >
              {copy.meta}
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              className={cn(
                "text-4xl font-bold leading-[1.14] text-ink sm:text-5xl lg:col-span-7 lg:text-[3.5rem] lg:leading-[1.1]",
                lang === "en" && "tracking-[-0.035em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-base leading-8 text-muted lg:col-span-5 lg:justify-self-end">
              {copy.desc}
            </p>
          </div>
        </header>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Steps */}
          <form
            aria-label={copy.eyebrow}
            onSubmit={(event) => event.preventDefault()}
            className="min-w-0 space-y-10 lg:col-span-7"
          >
            {/* Step 01 — type */}
            <fieldset className="border-t-2 border-ink pt-5">
              <legend className="sr-only">{copy.typeLegend}</legend>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-mono text-4xl font-semibold leading-none tracking-[-0.03em] text-ink md:text-5xl"
                    dir="ltr"
                  >
                    01
                  </span>
                  <div>
                    <p
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-cobalt"
                      dir="ltr"
                    >
                      {copy.stepMeta[0]}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-ink md:text-2xl">{copy.steps[0]}</h3>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted" dir="ltr">
                  {pad2(1)} / 03
                </span>
              </div>
              <p className="mt-3 text-sm text-muted">{copy.typeLegend}</p>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {BRIEF_TYPES.map((option) => {
                  const checked = type === option.id;
                  return (
                    <label key={option.id} className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="brief-type"
                        value={option.id}
                        checked={checked}
                        onChange={() => setType(option.id)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "flex h-full items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                          OPTION_BASE,
                          checked
                            ? "border-ink bg-ink text-white"
                            : "border-hairline-strong bg-canvas/70 text-ink hover:border-ink"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center rounded-full border",
                            checked ? "border-white/80" : "border-hairline-strong"
                          )}
                        >
                          {checked && <span className="size-2 rounded-full bg-white" />}
                        </span>
                        {option.label[lang]}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 02 — scope */}
            <fieldset className="border-t-2 border-ink pt-5">
              <legend className="sr-only">{copy.scopesLegend}</legend>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-mono text-4xl font-semibold leading-none tracking-[-0.03em] text-ink md:text-5xl"
                    dir="ltr"
                  >
                    02
                  </span>
                  <div>
                    <p
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-cobalt"
                      dir="ltr"
                    >
                      {copy.stepMeta[1]}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-ink md:text-2xl">{copy.steps[1]}</h3>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted" dir="ltr">
                  {pad2(2)} / 03
                </span>
              </div>
              <p className="mt-3 text-sm text-muted">{copy.scopesLegend}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {BRIEF_SCOPES.map((option) => {
                  const checked = scopes.includes(option.id);
                  return (
                    <label key={option.id} className="relative block cursor-pointer">
                      <input
                        type="checkbox"
                        name="brief-scopes"
                        value={option.id}
                        checked={checked}
                        onChange={() => toggleScope(option.id)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                          OPTION_BASE,
                          checked
                            ? "border-ink bg-ink text-white"
                            : "border-hairline-strong bg-canvas/70 text-ink hover:border-ink"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center rounded-sm border",
                            checked
                              ? "border-white bg-white text-ink"
                              : "border-hairline-strong bg-surface"
                          )}
                        >
                          {checked && <Check className="size-3" strokeWidth={3} />}
                        </span>
                        {option.label[lang]}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 03 — language + notes */}
            <fieldset className="border-t-2 border-ink pt-5">
              <legend className="sr-only">{copy.languageLegend}</legend>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-mono text-4xl font-semibold leading-none tracking-[-0.03em] text-ink md:text-5xl"
                    dir="ltr"
                  >
                    03
                  </span>
                  <div>
                    <p
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-cobalt"
                      dir="ltr"
                    >
                      {copy.stepMeta[2]}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-ink md:text-2xl">{copy.steps[2]}</h3>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted" dir="ltr">
                  {pad2(3)} / 03
                </span>
              </div>
              <p className="mt-3 text-sm text-muted">{copy.languageLegend}</p>

              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {BRIEF_LANGUAGES.map((option) => {
                  const checked = language === option.id;
                  return (
                    <label key={option.id} className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="brief-language"
                        value={option.id}
                        checked={checked}
                        onChange={() => setLanguage(option.id)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                          OPTION_BASE,
                          checked
                            ? "border-ink bg-ink text-white"
                            : "border-hairline-strong bg-canvas/70 text-ink hover:border-ink"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-2 shrink-0 rounded-full",
                            checked ? "bg-white" : "border border-hairline-strong"
                          )}
                        />
                        {option.label[lang]}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-hairline-strong pt-5">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="brief-notes" className="text-sm font-semibold text-ink">
                    {copy.notesLabel}{" "}
                    <span className="font-normal text-muted">({copy.notesOptional})</span>
                  </label>
                  <span className="font-mono text-[11px] text-muted" dir="ltr" aria-hidden="true">
                    {notes.length} / {NOTES_MAX}
                  </span>
                </div>
                <textarea
                  id="brief-notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value.slice(0, NOTES_MAX))}
                  maxLength={NOTES_MAX}
                  rows={3}
                  placeholder={copy.notesPlaceholder}
                  className="mt-2 w-full resize-y border-0 border-b border-hairline-strong bg-transparent px-0 py-2.5 text-sm leading-7 text-ink transition-colors placeholder:text-muted/70 focus:border-cobalt"
                />
              </div>
            </fieldset>
          </form>

          {/* Live brief ticket */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <div className="on-dark relative overflow-hidden bg-obsidian text-white">
                <div aria-hidden="true" className="h-1.5 w-full bg-cobalt" />

                <div className="relative p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/55"
                      dir="ltr"
                    >
                      {copy.previewLabel}
                    </span>
                    <span
                      className="flex items-center gap-2 font-mono text-[11px] text-white/60"
                      dir="ltr"
                    >
                      <span className="size-1.5 rounded-full bg-cobalt-tint" aria-hidden="true" />
                      READY
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-white">{copy.previewTitle}</h3>
                    {isDirty && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/70 transition-colors hover:border-white hover:text-white"
                      >
                        <RotateCcw className="size-3" aria-hidden="true" />
                        {copy.actions.reset}
                      </button>
                    )}
                  </div>

                  <dl className="mt-6 border-t border-white/15 text-sm" aria-live="polite">
                    <div className="grid grid-cols-[5rem_1fr] gap-4 border-b border-dashed border-white/15 py-3.5 sm:grid-cols-[7rem_1fr]">
                      <dt className="text-xs leading-6 text-white/50">{copy.previewLabels.type}</dt>
                      <dd className="font-medium leading-6 text-white">{typeLabel}</dd>
                    </div>
                    <div className="grid grid-cols-[5rem_1fr] gap-4 border-b border-dashed border-white/15 py-3.5 sm:grid-cols-[7rem_1fr]">
                      <dt className="text-xs leading-6 text-white/50">{copy.previewLabels.scopes}</dt>
                      <dd className="leading-6 text-white">
                        {scopeLabels.length > 0 ? (
                          <span className="flex flex-wrap gap-1.5">
                            {scopeLabels.map((label) => (
                              <span
                                key={label}
                                className="border border-white/20 bg-white/[0.05] px-2 py-0.5 text-xs leading-5 text-white/85"
                              >
                                {label}
                              </span>
                            ))}
                          </span>
                        ) : (
                          <span className="text-white/55">{copy.previewEmptyScopes}</span>
                        )}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[5rem_1fr] gap-4 border-b border-dashed border-white/15 py-3.5 sm:grid-cols-[7rem_1fr]">
                      <dt className="text-xs leading-6 text-white/50">{copy.previewLabels.language}</dt>
                      <dd className="font-medium leading-6 text-white">{languageLabel}</dd>
                    </div>
                    <div className="grid grid-cols-[5rem_1fr] gap-4 py-3.5 sm:grid-cols-[7rem_1fr]">
                      <dt className="text-xs leading-6 text-white/50">{copy.previewLabels.notes}</dt>
                      <dd className="whitespace-pre-wrap break-words leading-6 text-white/85">
                        {notes.trim() || <span className="text-white/55">{copy.previewNoNotes}</span>}
                      </dd>
                    </div>
                  </dl>

                  {/* Perforation with paper notches cut into the ticket edges */}
                  <div className="relative my-6 -mx-6 sm:-mx-8">
                    <div className="border-t border-dashed border-white/25" />
                    <span
                      aria-hidden="true"
                      className="absolute -start-3.5 top-1/2 size-7 -translate-y-1/2 rounded-full bg-paper"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -end-3.5 top-1/2 size-7 -translate-y-1/2 rounded-full bg-paper"
                    />
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-obsidian transition-colors hover:bg-cobalt-tint"
                  >
                    <WhatsAppIcon className="size-4" />
                    {copy.actions.whatsapp}
                  </a>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    <a
                      href={mailHref}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-white"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      {copy.actions.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-transparent px-4 text-sm font-medium text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white"
                    >
                      {copyState === "copied" ? (
                        <Check className="size-4 text-white" aria-hidden="true" />
                      ) : (
                        <Copy className="size-4" aria-hidden="true" />
                      )}
                      {copyState === "copied"
                        ? copy.actions.copied
                        : copyState === "error"
                          ? copy.actions.copyError
                          : copy.actions.copy}
                    </button>
                  </div>
                  <p className="sr-only" role="status" aria-live="polite">
                    {copyState === "copied"
                      ? copy.actions.copied
                      : copyState === "error"
                        ? copy.actions.copyError
                        : ""}
                  </p>

                  <p className="mt-5 flex items-start gap-2 border-t border-white/15 pt-4 text-xs leading-6 text-white/60">
                    <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-white/30" aria-hidden="true" />
                    {copy.hint}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
