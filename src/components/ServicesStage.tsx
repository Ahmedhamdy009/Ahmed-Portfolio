"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Gauge,
  LayoutTemplate,
  Mail,
  MonitorSmartphone,
  PenTool,
  RefreshCw,
  Search,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import {
  BRAND,
  SERVICE_BRIEF_PRESETS,
  SERVICES,
  type ServiceIcon,
} from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const SERVICE_ICONS: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  cart: ShoppingBag,
  layout: LayoutTemplate,
  refresh: RefreshCw,
  gauge: Gauge,
  search: Search,
  pen: PenTool,
  devices: MonitorSmartphone,
};

const COPY = {
  ar: {
    eyebrow: "قدراتنا وخدماتنا المتخصصة",
    title: "منظومة تطوير ووردبريس وواجهات أمامية تحت سقف واحد",
    allLink: "ابنِ موجز مشروعك",
    tabsLabel: "قائمة الخدمات",
    deliverablesLabel: "المهارات والتقنيات المطبّقة",
    requestBtn: "اطلب هذه الخدمة",
    waBtn: "اسأل عبر واتساب",
    contactBtn: "بريد",
    waTemplate: (title: string) =>
      `مرحباً أحمد، أرغب في الاستفسار عن خدمة: ${title}`,
  },
  en: {
    eyebrow: "Specialized capabilities & services",
    title: "WordPress & frontend engineering under one roof",
    allLink: "Build your project brief",
    tabsLabel: "Services list",
    deliverablesLabel: "Applied skills & technologies",
    requestBtn: "Request this service",
    waBtn: "Ask on WhatsApp",
    contactBtn: "Email",
    waTemplate: (title: string) =>
      `Hi Ahmed, I'd like to ask about: ${title}`,
  },
} as const;

/**
 * Asymmetric split-screen interactive services stage (Kayan ServicesStageV2 pattern).
 * Numbered index with shared-element `layoutId` cobalt rail + sticky dark showcase stage.
 */
export default function ServicesStage() {
  const lang = useLang();
  const copy = COPY[lang];
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const panelRef = useRef<HTMLDivElement>(null);

  const current = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];
  const Icon = SERVICE_ICONS[current.icon];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const openById = (id: string | null) => {
      if (!id) return;
      if (SERVICES.some((s) => s.id === id)) setSelectedId(id);
    };
    openById(new URLSearchParams(window.location.search).get("service"));
    const onOpen = (event: Event) => openById((event as CustomEvent<string>).detail);
    window.addEventListener("ah:open-service", onOpen);
    return () => window.removeEventListener("ah:open-service", onOpen);
  }, []);

  function handleSelect(id: string) {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  }

  function buildBriefHref(serviceId: string) {
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (!preset) return localeHref(lang, "/#brief");
    const params = new URLSearchParams({
      type: preset.type,
      scopes: preset.scopes.join(","),
    });
    return `${localeHref(lang, "/")}?${params.toString()}#brief`;
  }

  function handleRequest(serviceId: string) {
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (preset) {
      window.dispatchEvent(new CustomEvent("ah:brief-select", { detail: preset }));
    }
  }

  const waHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(
    copy.waTemplate(current.title[lang])
  )}`;

  return (
    <section
      id="services"
      className="scroll-mt-28 border-b border-hairline bg-white py-20 sm:py-24"
    >
      <div className="shell">
        <header className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold text-cobalt">
              <span className="h-[2px] w-8 bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2
              className={cn(
                "text-3xl font-black leading-[1.18] text-ink sm:text-5xl",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              {copy.title}
            </h2>
          </div>
          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex items-center gap-2 self-start border-b-2 border-ink pb-1 text-sm font-extrabold text-ink transition-colors hover:border-cobalt hover:text-cobalt lg:self-auto"
          >
            {copy.allLink}
            <ForwardArrow className="size-4" aria-hidden="true" />
          </Link>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 pt-10 lg:grid-cols-12 lg:gap-12">
          {/* Numbered Editorial Index */}
          <div
            role="tablist"
            aria-label={copy.tabsLabel}
            className="divide-y divide-hairline border-b border-hairline lg:col-span-5"
          >
            {SERVICES.map((srv) => {
              const isActive = srv.id === selectedId;
              return (
                <button
                  key={srv.id}
                  id={`service-tab-${srv.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${srv.id}`}
                  onClick={() => handleSelect(srv.id)}
                  onMouseEnter={() => setSelectedId(srv.id)}
                  className="group relative flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-start transition-colors sm:py-5"
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-service-rail"
                      aria-hidden="true"
                      className="absolute bottom-2 start-0 top-2 w-[3px] rounded-full bg-cobalt"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  <div className="flex min-w-0 items-center gap-4 ps-4">
                    <span
                      dir="ltr"
                      className={cn(
                        "font-mono text-xs font-bold transition-colors",
                        isActive ? "text-cobalt" : "text-muted"
                      )}
                    >
                      {srv.index}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-base font-extrabold transition-colors sm:text-lg",
                          isActive ? "text-ink" : "text-muted group-hover:text-ink"
                        )}
                      >
                        {srv.title[lang]}
                      </p>
                      <p dir="ltr" className="mt-0.5 truncate font-mono text-[11px] font-medium text-muted">
                        {lang === "ar" ? srv.title.en : srv.summary.en}
                      </p>
                    </div>
                  </div>
                  <ForwardArrow
                    className={cn(
                      "size-4 shrink-0 transition-all",
                      isActive
                        ? cn("text-cobalt", lang === "ar" ? "-translate-x-1" : "translate-x-1")
                        : "text-ink/25 group-hover:text-ink"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Sticky Dark Showcase Stage */}
          <div ref={panelRef} className="scroll-mt-28 lg:sticky lg:top-32 lg:col-span-7">
            <div
              id={`service-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${current.id}`}
              className="on-dark bg-fine-noise relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-obsidian p-7 text-white shadow-[0_25px_70px_-20px_rgba(7,9,15,0.45)] sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 start-[-6rem] size-80 rounded-full bg-cobalt/22 blur-[100px]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between gap-8"
                >
                  <div>
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-cobalt text-white shadow-lg shadow-cobalt/35">
                        <Icon className="size-7" aria-hidden="true" />
                      </div>
                      <span
                        dir="ltr"
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-semibold text-cobalt-soft"
                      >
                        {current.index} / {current.title.en}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white sm:text-4xl">
                      {current.title[lang]}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                      {current.description[lang]}
                    </p>

                    <div className="mt-7">
                      <p className="mb-3 text-xs font-bold text-white/60">
                        {copy.deliverablesLabel}
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {current.tags.map((tag) => (
                          <div
                            key={tag}
                            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-sm font-medium text-white/90"
                          >
                            <CheckCircle2
                              className="size-4 shrink-0 text-cobalt-sky"
                              aria-hidden="true"
                            />
                            <span dir="ltr" className="font-mono text-xs sm:text-sm">
                              {tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Stage Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={buildBriefHref(current.id)}
                      onClick={() => handleRequest(current.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-obsidian transition-colors hover:bg-cobalt-tint"
                    >
                      {copy.requestBtn}
                      <ForwardArrow className="size-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-dark px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald"
                    >
                      <WhatsAppIcon className="size-4" />
                      {copy.waBtn}
                    </a>
                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(current.title[lang])}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3.5 text-sm font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
                    >
                      <Mail className="size-4 text-cobalt-sky" aria-hidden="true" />
                      {copy.contactBtn}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
