"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Code2,
  Gauge,
  LayoutTemplate,
  Mail,
  MonitorSmartphone,
  PenTool,
  RefreshCw,
  Search,
  ShoppingBag,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  BRAND,
  SERVICE_BRIEF_PRESETS,
  SERVICES,
  type Service,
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
    eyebrow: "الخدمات",
    title: "القدرات التي أقدّمها",
    desc: "ثماني خدمات متخصصة تُنفَّذ بمعايير واحدة من النظافة والسرعة وسهولة الإدارة.",
    close: "إغلاق",
    appliedTags: "التقنيات والمهارات المرتبطة",
    requestBtn: "تعبئة الموجز بهذه الخدمة",
    waBtn: "واتساب",
    emailBtn: "بريد",
    waTemplate: (title: string) => `مرحباً أحمد، أرغب في الاستفسار عن خدمة: ${title}`,
  },
  en: {
    eyebrow: "Services",
    title: "What I build",
    desc: "Eight focused services delivered to the same standard of clarity, speed, and easy control.",
    close: "Close",
    appliedTags: "Related skills & tools",
    requestBtn: "Pre-fill brief with this service",
    waBtn: "WhatsApp",
    emailBtn: "Email",
    waTemplate: (title: string) => `Hi Ahmed, I'd like to ask about: ${title}`,
  },
} as const;

export default function ServicesStage() {
  const lang = useLang();
  const copy = COPY[lang];
  const [selected, setSelected] = useState<Service | null>(null);
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const CornerArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const openById = (id: string | null) => {
      if (!id) return;
      const found = SERVICES.find((s) => s.id === id);
      if (found) setSelected(found);
    };
    openById(new URLSearchParams(window.location.search).get("service"));
    const onOpen = (e: Event) => openById((e as CustomEvent<string>).detail);
    window.addEventListener("ah:open-service", onOpen);
    return () => window.removeEventListener("ah:open-service", onOpen);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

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
    setSelected(null);
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (preset) {
      window.dispatchEvent(new CustomEvent("ah:brief-select", { detail: preset }));
    }
  }

  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-white/[0.07] bg-obsidian py-24 lg:py-32"
    >
      <div className="shell">
        <header className="mb-14 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
            <h2
              className={cn(
                "mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-secondary sm:text-base">{copy.desc}</p>
        </header>

        {/* Quiet Hairline-Ruled 2-Col Editorial Matrix */}
        <div className="grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2">
          {SERVICES.map((srv, idx) => {
            const Icon = SERVICE_ICONS[srv.icon];
            const isEven = idx % 2 === 0;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => setSelected(srv)}
                className={cn(
                  "group flex cursor-pointer items-start justify-between gap-5 border-b border-white/[0.08] px-2 py-8 text-start transition-colors duration-200 hover:bg-white/[0.02] sm:px-6",
                  isEven && "md:border-e"
                )}
              >
                <div className="flex min-w-0 items-start gap-4">
                  <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-carbon text-secondary transition-colors duration-200 group-hover:border-white/[0.18] group-hover:text-ink">
                    <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span dir="ltr" className="tnum font-mono text-xs text-muted">
                        {srv.index}
                      </span>
                      <h3 className="text-lg font-medium text-ink transition-colors group-hover:text-white">
                        {srv.title[lang]}
                      </h3>
                    </div>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-secondary">
                      {srv.summary[lang]}
                    </p>
                    <p
                      dir="ltr"
                      className={cn(
                        "mt-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] text-muted",
                        lang === "ar" && "justify-end"
                      )}
                    >
                      {srv.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.06] bg-carbon px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>

                <CornerArrow
                  className="mt-1.5 size-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-cobalt-sky"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Double-Bezel Slide-Over Service Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[lang]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] flex justify-end bg-obsidian/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-s border-white/[0.08] bg-carbon p-6 text-ink shadow-2xl sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span dir="ltr" className="tnum font-mono text-xs text-muted">
                    {selected.index} / 08
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label={copy.close}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] text-secondary transition-colors hover:text-ink"
                  >
                    <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-7 text-2xl font-semibold text-ink sm:text-3xl">
                  {selected.title[lang]}
                </h3>
                <p dir="ltr" className="mt-1.5 font-mono text-xs text-muted">
                  {selected.title.en}
                </p>

                <p className="mt-6 text-base leading-relaxed text-secondary">
                  {selected.description[lang]}
                </p>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <p className="mb-4 text-xs font-medium text-muted">{copy.appliedTags}</p>
                  <ul className="space-y-2.5">
                    {selected.tags.map((tag) => (
                      <li key={tag} className="flex items-center gap-2.5 text-sm text-ink">
                        <Check className="size-4 shrink-0 text-cobalt-sky" strokeWidth={1.5} aria-hidden="true" />
                        <span dir="ltr" className="font-mono text-xs">
                          {tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/[0.08] pt-6">
                <Link
                  href={buildBriefHref(selected.id)}
                  onClick={() => handleRequest(selected.id)}
                  className="group flex h-12 w-full items-center justify-between rounded-full bg-ink pe-1.5 ps-6 text-sm font-medium text-obsidian transition-transform duration-300 studio-ease active:scale-[0.98]"
                >
                  <span>{copy.requestBtn}</span>
                  <span className="flex size-9 items-center justify-center rounded-full bg-obsidian/10">
                    <ForwardArrow className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waTemplate(selected.title[lang]))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.1] text-xs font-medium text-ink transition-colors hover:bg-white/[0.05]"
                  >
                    <WhatsAppIcon className="size-4 text-emerald" />
                    {copy.waBtn}
                  </a>
                  <a
                    href={`mailto:${BRAND.email}?subject=${encodeURIComponent(selected.title[lang])}`}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.1] text-xs font-medium text-ink transition-colors hover:bg-white/[0.05]"
                  >
                    <Mail className="size-4 text-secondary" strokeWidth={1.5} aria-hidden="true" />
                    {copy.emailBtn}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
