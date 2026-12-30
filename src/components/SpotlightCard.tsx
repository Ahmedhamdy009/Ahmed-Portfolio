"use client";

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Zero-re-render pointer-tracking spotlight wrapper.
 * Updates CSS custom properties directly on the DOM node.
 */
export default function SpotlightCard({
  children,
  className,
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      onMouseMove={handleMove}
      className={cn(
        "spotlight-card",
        tone === "light" && "spotlight-light",
        className
      )}
    >
      {children}
    </div>
  );
}
