import type { Metadata } from "next";
import "./globals.css";
import { RootShell, rootMetadata, rootViewport } from "@/views/RootShell";
import NotFoundView from "@/views/NotFoundView";

export const metadata: Metadata = rootMetadata("ar");
export const viewport = rootViewport;

/**
 * Global 404 document. Required because the app uses one root layout per
 * locale (route groups) instead of a single top-level layout.
 */
export default function GlobalNotFound() {
  return (
    <RootShell lang="ar">
      <NotFoundView />
    </RootShell>
  );
}
