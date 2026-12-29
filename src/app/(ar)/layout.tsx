import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { RootShell, rootMetadata, rootViewport } from "@/views/RootShell";

export const metadata: Metadata = rootMetadata("ar");
export const viewport: Viewport = rootViewport;

/** Root layout for Arabic pages (default at `/`, `/ar/`, `/projects/`, `/blog/`, ...). */
export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ar">{children}</RootShell>;
}
