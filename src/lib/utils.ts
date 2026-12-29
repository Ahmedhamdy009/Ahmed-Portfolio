import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Lang } from "@/data/portfolio-data";

/** Merge conditional classes and de-duplicate conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Localized, trailing-slash-aware href builder.
 * Arabic lives at the site root; English lives under `/en/`.
 * Hash-only targets (e.g. "/#services") are preserved.
 */
export function localeHref(lang: Lang, path = "/") {
  const [rawPath, hash] = path.split("#");
  const clean = rawPath.replace(/^\/+|\/+$/g, "");
  const prefix = lang === "en" ? "/en" : "";
  const base = clean ? `${prefix}/${clean}/` : prefix ? `${prefix}/` : "/";
  return hash ? `${base}#${hash}` : base;
}

/** Swap the active language while staying on the same page. */
export function switchLangHref(pathname: string) {
  const clean = pathname.replace(/\/+$/g, "") || "/";
  if (clean === "/" || clean === "/ar") return "/en/";
  if (clean === "/en") return "/";
  if (clean.startsWith("/en/")) return `${clean.slice(3)}/`;
  return `/en${clean}/`;
}

/** Two-digit index labels (01, 02, …). */
export function pad2(value: number) {
  return String(value).padStart(2, "0");
}
