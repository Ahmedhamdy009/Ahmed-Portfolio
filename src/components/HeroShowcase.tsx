"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Code2, Gauge } from "lucide-react";
import { HERO } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroShowcase() {
  const lang = useLang();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % HERO.rotating.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reduced]);

  const rotating = HERO.rotating[reduced ? 0 : index % HERO.rotating.length][lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";

  return (
    <section className="relative overflow-hidden border-b border-hairline" aria-labelledby="hero-title">
      {/* Architectural blueprint rules aligned to the 12-column shell */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="shell grid h-full grid-cols-4 md:grid-cols-8 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, column) => (
            <div
              key={column}
              className={cn(
                "h-full border-s border-hairline",
                column >= 4 && "hidden md:block",
                column >= 8 && "hidden lg:block"
              )}
            />
          ))}
        </div>
      </div>

      <div className="shell relative grid items-center gap-16 pb-16 pt-10 sm:gap-20 md:pb-20 md:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex items-center gap-2.5 text-sm font-medium text-muted"
          >
            <span className="size-2 shrink-0 bg-cobalt" aria-hidden="true" />
            {HERO.kicker[lang]}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
            className={cn(
              "mt-5 text-5xl font-bold text-ink sm:text-6xl lg:text-7xl",
              lang === "en" ? "leading-[1.02] tracking-[-0.035em]" : "leading-[1.18]"
            )}
          >
            {HERO.name[lang]}
            <span className="text-cobalt">.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
            className="mt-4"
          >
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-semibold text-ink sm:text-xl md:text-2xl">
              <span className="text-muted">{HERO.rotatingLead[lang]}</span>
              <span className="inline-flex min-h-[1.5em] items-center overflow-hidden align-bottom text-cobalt">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={rotating}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="inline-block"
                  >
                    {rotating}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted md:text-lg md:leading-9"
          >
            {HERO.bio[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href={localeHref(lang, "/projects")}
              className="group inline-flex h-12 items-center gap-2 rounded-md bg-cobalt px-6 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
            >
              {HERO.primaryCta[lang]}
              <ForwardArrow
                className={cn("size-4 transition-transform duration-300", arrowNudge)}
                aria-hidden="true"
              />
            </Link>
            <Link
              href={localeHref(lang, "/#brief")}
              className="inline-flex h-12 items-center rounded-md border border-hairline-strong bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              {HERO.secondaryCta[lang]}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            className="mt-10 grid max-w-lg grid-cols-3 border-y border-hairline"
          >
            {HERO.strip.map((item, itemIndex) => (
              <div
                key={item.value + itemIndex}
                className={cn(
                  "flex min-w-0 flex-col gap-1 px-4 py-3.5 first:ps-0",
                  itemIndex > 0 && "border-s border-hairline"
                )}
              >
                <span
                  dir="ltr"
                  className={cn(
                    "font-mono text-lg font-semibold leading-none",
                    item.tone === "verified" ? "text-emerald" : "text-ink"
                  )}
                >
                  {item.value}
                </span>
                <span className="text-xs leading-5 text-muted">{item.label[lang]}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Portrait composition */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[420px] lg:me-0 lg:ms-auto">
            {/* Offset architectural frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -end-4 start-8 top-12 rounded-lg border border-hairline-strong"
            />

            <figure className="relative rounded-lg border border-hairline bg-surface p-3">
              <div className="relative overflow-hidden rounded-md bg-canvas">
                <Image
                  src={HERO.portrait.src}
                  alt={HERO.portrait.alt[lang]}
                  width={HERO.portrait.width}
                  height={HERO.portrait.height}
                  priority
                  sizes="(min-width: 1024px) 420px, (min-width: 480px) 420px, 88vw"
                  className="aspect-square h-auto w-full object-cover"
                />
                {/* Registration ticks */}
                <span aria-hidden="true" className="absolute start-3 top-3 size-3 border-s-2 border-t-2 border-cobalt" />
                <span aria-hidden="true" className="absolute end-3 top-3 size-3 border-e-2 border-t-2 border-cobalt" />
                <span aria-hidden="true" className="absolute bottom-3 start-3 size-3 border-b-2 border-s-2 border-cobalt" />
                <span aria-hidden="true" className="absolute bottom-3 end-3 size-3 border-b-2 border-e-2 border-cobalt" />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1.5 pb-0.5 pt-3">
                <span className="text-xs font-medium leading-5 text-ink">
                  {HERO.portrait.caption[lang]}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-muted" dir="ltr">
                  PORTRAIT / 01
                </span>
              </figcaption>
            </figure>

            {/* Floating spec card — performance */}
            <div className="absolute -top-5 -start-3 z-10 flex items-center gap-3 rounded-lg border border-hairline bg-surface px-3.5 py-3 sm:-start-6 sm:px-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-cobalt-tint text-cobalt">
                <Gauge className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-lg font-semibold leading-none text-emerald" dir="ltr">
                  {HERO.cards.performance.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-ink">
                  {HERO.cards.performance.title[lang]}
                </p>
                <p className="font-mono text-[10px] text-muted" dir="ltr">
                  {HERO.cards.performance.subtitle}
                </p>
              </div>
            </div>

            {/* Floating spec card — stack */}
            <div className="absolute -bottom-7 -end-3 z-10 flex items-center gap-3 rounded-lg border border-white/10 bg-obsidian px-4 py-3 text-white sm:-end-6">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-obsidian-soft text-white">
                <Code2 className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">{HERO.cards.stack.title[lang]}</p>
                <p className="mt-0.5 font-mono text-[10px] text-white/55" dir="ltr">
                  {HERO.cards.stack.subtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
