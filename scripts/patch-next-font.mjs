/**
 * Upstream workaround for `next/font/google` (Next 15.5.x).
 *
 * Google Fonts intermittently answers with variable-font URLs such as
 * `https://fonts.gstatic.com/l/font?kit=...&skey=...&v=v24` (the response is
 * still WOFF2). Next's loader expects a file extension and crashes with
 * "Cannot read properties of null (reading '1')" when the URL has none.
 *
 * This idempotent postinstall patch teaches the loader to accept extension-less
 * WOFF2 URLs. It is a no-op if the code has already been fixed upstream.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const loaderPath = path.join(
  root,
  "node_modules",
  "next",
  "dist",
  "compiled",
  "@next",
  "font",
  "dist",
  "google",
  "loader.js"
);

const ORIGINAL =
  "const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const PATCHED =
  "const ext = /\\.(woff2?|eot|ttf|otf)(?:[?#].*)?$/i.exec(googleFontFileUrl)?.[1] ?? 'woff2';";

if (!fs.existsSync(loaderPath)) {
  console.warn("[patch-next-font] next font loader not found — skipping.");
  process.exit(0);
}

const source = fs.readFileSync(loaderPath, "utf8");

if (source.includes(PATCHED)) {
  console.log("[patch-next-font] already patched.");
  process.exit(0);
}

if (!source.includes(ORIGINAL)) {
  console.warn("[patch-next-font] loader code changed — nothing patched.");
  process.exit(0);
}

fs.writeFileSync(loaderPath, source.replace(ORIGINAL, PATCHED));
console.log("[patch-next-font] patched next/font loader for extension-less WOFF2 URLs.");
