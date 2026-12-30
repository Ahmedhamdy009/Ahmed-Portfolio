"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { Lang } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    idle: "نسخ الرابط",
    copied: "تم النسخ",
    error: "تعذّر النسخ",
  },
  en: {
    idle: "Copy link",
    copied: "Link copied",
    error: "Copy failed",
  },
} as const;

export default function CopyLinkButton({
  lang,
  url,
  className,
}: {
  lang: Lang;
  url: string;
  className?: string;
}) {
  const copy = COPY[lang];
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("error");
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:text-cobalt",
          className
        )}
      >
        {state === "copied" ? (
          <Check className="size-3.5 text-emerald-ink" aria-hidden="true" />
        ) : (
          <Link2 className="size-3.5" aria-hidden="true" />
        )}
        <span>{state === "copied" ? copy.copied : state === "error" ? copy.error : copy.idle}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? copy.copied : state === "error" ? copy.error : ""}
      </span>
    </>
  );
}
