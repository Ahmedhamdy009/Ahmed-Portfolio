"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
  const [firstName, ...lastNameParts] = HERO.name[lang].split(" ");
  const lastName = lastNameParts.join(" ");

  return (
    <section
      className="grain relative overflow-hidden border-b border-hairline"
      aria-labelledby="hero-title"
    >
      {/* Blueprint column rules + oversized outlined monogram */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="shell grid h-full grid-cols-4 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, column) => (
            <div
              key={column}
              className={cn(
                "h-full border-s border-hairline/70",
                column >= 4 && "hidden lg:block"
              )}
            />
          ))}
        </div>
        <span
          dir="ltr"
          className="stroke-ink absolute -bottom-[0.2em] end-[-0.03em] hidden select-none font-sans text-[25vw] font-bold leading-none lg:block"
        >
          AH.
        </span>
      </div>

      <div className="shell relative">
        {/* Meta bar */}
        <div className="flex items-center justify-between gap-4 border-b border-hairline py-4">
          <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
            <span className="size-2 shrink-0 bg-cobalt" aria-hidden="true" />
            {HERO.kicker[lang]}
          </p>
          <p
            className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:block"
            dir="ltr"
          >
            AH. / Portfolio
          </p>
        </div>

        <div className="grid items-stretch gap-10 pb-12 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-0 lg:pt-14">
          {/* Copy */}
          <div className="min-w-0 lg:col-span-7 lg:flex lg:flex-col lg:pb-14 lg:pe-4 xl:pe-10">
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className={cn(
                "font-bold text-ink text-[clamp(3.6rem,10.5vw,9rem)]",
                lang === "en"
                  ? "leading-[0.9] tracking-[-0.045em]"
                  : "leading-[1.04]"
              )}
            >
              <span className="block">{firstName}</span>
              <span className="block">
                {lastName}
                <span className="text-cobalt">.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg font-semibold sm:text-xl lg:text-2xl"
            >
              <span className="text-muted">{HERO.rotatingLead[lang]}</span>
              <span className="inline-flex min-h-[1.4em] items-center overflow-hidden text-cobalt">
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
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted md:text-lg md:leading-9"
            >
              {HERO.bio[lang]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href={localeHref(lang, "/projects")}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-cobalt px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-ink"
              >
                {HERO.primaryCta[lang]}
                <ForwardArrow
                  className={cn("size-4 transition-transform duration-300", arrowNudge)}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={localeHref(lang, "/#brief")}
                className="group inline-flex h-12 items-center gap-3 rounded-full border border-hairline-strong bg-canvas/60 pe-2 ps-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                {HERO.secondaryCta[lang]}
                <span className="flex size-8 items-center justify-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-cobalt">
                  <ForwardArrow
                    className={cn("size-3.5 transition-transform duration-300", arrowNudge)}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Portrait column — bleeds to the hero's bottom edge on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="relative min-w-0 lg:col-span-5"
          >
            <figure className="relative aspect-[4/5] w-full overflow-hidden bg-cobalt lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
              <Image
                src={HERO.portrait.src}
                alt={HERO.portrait.alt[lang]}
                width={HERO.portrait.width}
                height={HERO.portrait.height}
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                className="h-full w-full object-cover object-top mix-blend-luminosity"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 p-5 text-white sm:p-6">
                <span className="min-w-0">
                  <span className="block h-1 w-8 bg-cobalt-tint" aria-hidden="true" />
                  <span className="mt-3 block max-w-xs text-sm font-semibold leading-6">
                    {HERO.portrait.caption[lang]}
                  </span>
                </span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55"
                  dir="ltr"
                >
                  Portrait / 01
                </span>
              </figcaption>
            </figure>

            {/* Performance ticket pinned over the portrait seam */}
            <div className="absolute end-4 top-4 z-20 flex max-w-[calc(100%-2rem)] items-center gap-3 bg-obsidian px-4 py-3 text-white shadow-[0_28px_60px_-28px_rgba(11,14,20,0.85)] sm:end-6 sm:top-6 lg:end-auto lg:-start-8 lg:top-10 lg:max-w-none">
              <span
                className="font-mono text-3xl font-semibold leading-none text-emerald"
                dir="ltr"
              >
                {HERO.cards.performance.value}
              </span>
              <span className="h-9 w-px bg-white/15" aria-hidden="true" />
              <span className="block">
                <span className="block text-sm font-semibold leading-5">
                  {HERO.cards.performance.title[lang]}
                </span>
                <span
                  className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50"
                  dir="ltr"
                >
                  {HERO.cards.performance.subtitle}
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
