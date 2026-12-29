import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { RootShell, rootMetadata, rootViewport } from "@/views/RootShell";

export const metadata: Metadata = rootMetadata("en");
export const viewport: Viewport = rootViewport;

/** Root layout for English pages under `/en/`. */
export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
