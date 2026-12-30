"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HERO, METRICS } from "@/data/portfolio-data";
import { CountUp, useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    label: "نبذة وأرقام موثقة",
    eyebrow: "عن أحمد حمدي",
  },
  en: {
    label: "About & key figures",
    eyebrow: "About Ahmed Hamdy",
  },
} as const;

function splitMetric(value: string) {
  const match = /^(\d+)(.*)$/.exec(value);
  return match ? { number: Number(match[1]), suffix: match[2] } : { number: 0, suffix: value };
}

/**
 * Calm editorial statement pairing Ahmed's real portrait inside a Double-Bezel
 * frame with pure typographic hairline metrics (zero boxes, zero fluff).
 */
export default function MetricsBand() {
  const lang = useLang();
  const copy = COPY[lang];

  return (
    <section
      aria-label={copy.label}
      className="border-t border-white/[0.07] bg-carbon py-20 sm:py-28"
    >
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Dignified Double-Bezel Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
            className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:mx-0 lg:max-w-[340px]"
          >
            <div className="bezel-outer">
              <figure className="bezel-inner overflow-hidden">
                <Image
                  src={HERO.portrait.src}
                  alt={HERO.portrait.alt[lang]}
                  width={600}
                  height={600}
                  sizes="(min-width: 1024px) 340px, 300px"
                  className="aspect-square w-full object-cover object-top"
                />
                <figcaption className="border-t border-white/[0.07] bg-obsidian/70 px-4 py-3 text-xs font-medium text-secondary">
                  {HERO.portrait.caption[lang]}
                </figcaption>
              </figure>
            </div>
          </motion.div>

          {/* Manifesto + Pure Typographic Hairline Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
            <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink sm:text-2xl sm:leading-[1.6]">
              {HERO.bio[lang]}
            </p>

            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 pt-2 sm:grid-cols-4">
              {METRICS.map((metric, idx) => {
                const { number, suffix } = splitMetric(metric.value);
                const verified = metric.tone === "verified";
                return (
                  <div
                    key={metric.value + idx}
                    className={cn(
                      "min-w-0 border-t pt-5",
                      verified ? "border-emerald/55" : "border-white/[0.12]"
                    )}
                  >
                    <div
                      dir="ltr"
                      className={cn(
                        "tnum font-mono text-3xl font-medium leading-none tracking-[-0.03em] sm:text-4xl",
                        verified ? "text-emerald" : "text-ink"
                      )}
                    >
                      <CountUp value={number} suffix={suffix} />
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-secondary">
                      {metric.label[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
