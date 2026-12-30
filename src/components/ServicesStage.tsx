"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Gauge,
  LayoutTemplate,
  MonitorSmartphone,
  PenTool,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_BRIEF_PRESETS, SERVICES, type ServiceIcon } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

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
    index: "02",
    eyebrow: "الخدمات",
    title: "ثماني خدمات متكاملة",
    desc: "من قالب ووردبريس مخصص إلى متجر WooCommerce وبوابة عقارية — كل خدمة مبنية على المعايير نفسها: كود نظيف، سرعة، واستجابة كاملة.",
    tabsLabel: "قائمة الخدمات",
    tagsLabel: "أدوات ومهارات مرتبطة",
    cta: "اطلب هذه الخدمة",
    contact: "أو تواصل مباشرة",
  },
  en: {
    index: "02",
    eyebrow: "Services",
    title: "Eight focused services",
    desc: "From a custom WordPress theme to a WooCommerce store and a property portal — every service follows the same standards: clean code, speed, and full responsiveness.",
    tabsLabel: "Services list",
    tagsLabel: "Related skills & tools",
    cta: "Request this service",
    contact: "Or get in touch directly",
  },
} as const;

/**
 * Ruled accordion — one row per service. No horizontal scrollers, so narrow
 * viewports never overflow; the first service opens by default.
 */
export default function ServicesStage() {
  const lang = useLang();
  const copy = COPY[lang];
  const [open, setOpen] = useState<number | null>(0);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";

  // Open a specific service accordion when linked from the footer or ?service=<id>.
  useEffect(() => {
    const openById = (id: string | null) => {
      if (!id) return;
      const idx = SERVICES.findIndex((service) => service.id === id);
      if (idx !== -1) setOpen(idx);
    };
    openById(new URLSearchParams(window.location.search).get("service"));
    const onOpenService = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      openById(detail);
    };
    window.addEventListener("ah:open-service", onOpenService);
    return () => window.removeEventListener("ah:open-service", onOpenService);
  }, []);

  function buildBriefHref(serviceId: string) {
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (!preset) return localeHref(lang, "/#brief");
    const params = new URLSearchParams({
      type: preset.type,
      scopes: preset.scopes.join(","),
    });
    return `${localeHref(lang, "/")}?${params.toString()}#brief`;
  }

  function handleRequestService(serviceId: string) {
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (!preset) return;
    window.dispatchEvent(new CustomEvent("ah:brief-select", { detail: preset }));
  }

  return (
    <section id="services" className="section-pad scroll-mt-20 border-b border-hairline">
      <div className="shell">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="size-2.5 shrink-0 bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
              dir="ltr"
            >
              Services / 08
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              className={cn(
                "text-4xl font-bold leading-[1.12] text-ink sm:text-5xl lg:col-span-7 lg:text-[3.75rem]",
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

        <ul aria-label={copy.tabsLabel} className="mt-10 border-b-2 border-ink md:mt-14">
          {SERVICES.map((item, index) => {
            const isOpen = open === index;
            const Icon = SERVICE_ICONS[item.icon];
            const panelId = `service-panel-${item.id}`;
            const triggerId = `service-trigger-${item.id}`;

            return (
              <li
                key={item.id}
                className={cn(
                  "border-t border-hairline-strong",
                  index === 0 && "border-t-2 border-ink"
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? panelId : undefined}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="group grid w-full grid-cols-12 items-center gap-3 py-5 text-start md:gap-4 md:py-6"
                  >
                    <span
                      className={cn(
                        "col-span-2 font-mono text-xs font-medium transition-colors sm:col-span-1",
                        isOpen ? "text-cobalt" : "text-muted"
                      )}
                      dir="ltr"
                    >
                      {item.index}
                    </span>
                    <span
                      className={cn(
                        "hidden size-10 items-center justify-center transition-colors sm:col-span-1 sm:flex",
                        isOpen
                          ? "bg-ink text-white"
                          : "bg-paper text-ink group-hover:bg-ink group-hover:text-white"
                      )}
                    >
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "col-span-8 text-lg font-bold leading-snug transition-colors sm:col-span-9 md:text-2xl",
                        isOpen ? "text-ink" : "text-ink/75 group-hover:text-ink"
                      )}
                    >
                      {item.title[lang]}
                    </span>
                    <span
                      className={cn(
                        "col-span-2 flex size-8 shrink-0 items-center justify-center justify-self-end rounded-full border transition-all duration-300 sm:col-span-1",
                        isOpen
                          ? "rotate-45 border-ink bg-ink text-white"
                          : "border-hairline-strong text-ink group-hover:border-ink"
                      )}
                      aria-hidden="true"
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 md:ps-[16.6667%] md:pe-[8.3333%]">
                        {lang === "ar" && (
                          <p
                            className="font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt"
                            dir="ltr"
                          >
                            {item.title.en}
                          </p>
                        )}
                        <p className="mt-2 max-w-2xl text-sm leading-8 text-muted md:text-base md:leading-9">
                          {item.description[lang]}
                        </p>

                        <ul aria-label={copy.tagsLabel} className="mt-5 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <li
                              key={tag}
                              dir="ltr"
                              className="border border-hairline-strong bg-canvas px-2.5 py-1 font-mono text-[11px] leading-5 text-ink"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                          <Link
                            href={buildBriefHref(item.id)}
                            onClick={() => handleRequestService(item.id)}
                            className="group inline-flex h-11 items-center gap-2 rounded-full bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-ink"
                          >
                            {copy.cta}
                            <Arrow
                              className={cn(
                                "size-4 shrink-0 transition-transform duration-300",
                                arrowNudge
                              )}
                              aria-hidden="true"
                            />
                          </Link>
                          <Link
                            href={localeHref(lang, "/#contact")}
                            className="text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-cobalt hover:underline"
                          >
                            {copy.contact}
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
