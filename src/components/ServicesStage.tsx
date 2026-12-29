"use client";

import { useState, type KeyboardEvent } from "react";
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
  RefreshCw,
  Search,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, type ServiceIcon } from "@/data/portfolio-data";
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

export default function ServicesStage() {
  const lang = useLang();
  const [active, setActive] = useState(0);
  const copy = COPY[lang];
  const service = SERVICES[active];
  const ActiveIcon = SERVICE_ICONS[service.icon];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    const total = SERVICES.length;

    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % total;
        break;
      case "ArrowUp":
        next = (index - 1 + total) % total;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = total - 1;
        break;
      case "ArrowRight":
        next = lang === "ar" ? (index - 1 + total) % total : (index + 1) % total;
        break;
      case "ArrowLeft":
        next = lang === "ar" ? (index + 1) % total : (index - 1 + total) % total;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    document.getElementById(`service-tab-${next}`)?.focus();
  }

  return (
    <section id="services" className="section-pad scroll-mt-20 border-b border-hairline">
      <div className="shell">
        <header className="border-t border-hairline-strong pt-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-cobalt" dir="ltr">
              {copy.index}
            </span>
            <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
            <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
          </div>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2
              className={cn(
                "text-3xl font-bold leading-[1.15] text-ink md:text-[2.75rem] md:leading-[1.1]",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-sm leading-7 text-muted md:text-base md:leading-8">
              {copy.desc}
            </p>
          </div>
        </header>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Tab list: horizontal scroll pills on mobile → vertical index on desktop */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label={copy.tabsLabel}
              className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-hairline lg:px-0 lg:pb-0"
            >
              {SERVICES.map((item, index) => {
                const selected = active === index;
                return (
                  <button
                    key={item.id}
                    id={`service-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="service-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "flex shrink-0 snap-start items-center gap-3 rounded-full border px-4 py-2.5 text-start text-sm font-medium transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:border-hairline lg:px-2 lg:py-4 lg:text-base",
                      selected
                        ? "border-obsidian bg-obsidian text-white lg:bg-transparent lg:text-ink"
                        : "border-hairline bg-surface text-muted hover:text-ink lg:bg-transparent"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        selected ? "text-cobalt" : "text-muted/70"
                      )}
                      dir="ltr"
                    >
                      {item.index}
                    </span>
                    <span
                      className={cn(
                        "whitespace-nowrap lg:whitespace-normal",
                        selected && "lg:font-semibold"
                      )}
                    >
                      {item.title[lang]}
                    </span>
                    <Arrow
                      className={cn(
                        "ms-auto hidden size-4 shrink-0 transition-opacity lg:block",
                        selected ? "text-cobalt opacity-100" : "opacity-0"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage panel */}
          <div className="lg:col-span-7">
            <div
              id="service-panel"
              role="tabpanel"
              aria-labelledby={`service-tab-${active}`}
              className="relative overflow-hidden rounded-lg bg-obsidian text-white lg:sticky lg:top-28"
            >
              <div
                aria-hidden="true"
                className="obsidian-grid pointer-events-none absolute inset-0 opacity-70"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="relative p-6 sm:p-8 md:p-10"
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className="flex size-12 items-center justify-center rounded-md border border-white/10 bg-obsidian-soft text-white">
                      <ActiveIcon className="size-5" aria-hidden="true" />
                    </span>
                    <span
                      className="font-mono text-5xl font-semibold leading-none text-white/10 md:text-6xl"
                      dir="ltr"
                      aria-hidden="true"
                    >
                      {service.index}
                    </span>
                  </div>

                  {lang === "ar" && (
                    <p
                      className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45"
                      dir="ltr"
                    >
                      {service.title.en}
                    </p>
                  )}

                  <h3
                    className={cn(
                      "text-2xl font-bold text-white md:text-3xl",
                      lang === "ar" ? "mt-2" : "mt-8",
                      lang === "en" && "tracking-[-0.02em]"
                    )}
                  >
                    {service.title[lang]}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-8 text-white/70 md:text-base">
                    {service.description[lang]}
                  </p>

                  <div className="mt-7 border-t border-dark-border pt-5">
                    <p className="text-xs font-medium text-white/45">{copy.tagsLabel}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          dir="ltr"
                          className="rounded border border-dark-border bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/80"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href={localeHref(lang, "/#brief")}
                      className="group inline-flex h-11 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-obsidian transition-colors hover:bg-cobalt-tint"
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
                      className="text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      {copy.contact}
                    </Link>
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
