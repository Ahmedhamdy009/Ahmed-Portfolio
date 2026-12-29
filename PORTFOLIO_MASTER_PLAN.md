# Ahmed-Portfolio — Master Architecture, Visual Identity & OpenCode Execution Plan

> **Owner:** Ahmed Hamdy (`AH.`) — WordPress & Frontend Developer
> **Target Repo:** `https://github.com/Ahmedhamdy009/Ahmed-Portfolio.git`
> **Working Directory:** `D:\Ahmed-Portfolio`
> **Architecture Reference (structure & motion patterns ONLY — do NOT copy branding/content):** `D:\موقع شركة كيان الرسمي`
> **Single Source of Truth for Data:** `f:\portfolio-data-inventory-2026-12-28-ar.md`
> **Target Hosting:** Vercel (`ahmedhamdy09.me` apex primary, `www` redirects cleanly)

---

## 1. Visual Identity Direction (Distinctive — NOT Kayan, NOT Generic AI Slop)

Concept: **Swiss Engineering Editorial** — crisp warm-paper light canvas paired with obsidian showcase bands, razor-thin hairline borders, strong typographic hierarchy, and a single high-authority cobalt accent.

| Token | Role | Value |
| :--- | :--- | :--- |
| `--bg-canvas` | Primary page canvas (warm architectural paper) | `#F7F6F2` |
| `--bg-surface` | Cards & elevated surfaces | `#FFFFFF` |
| `--bg-obsidian` | Contrast showcase bands & footer | `#0E1116` |
| `--bg-obsidian-soft` | Subtle surface inside dark bands | `#161B22` |
| `--ink-primary` | Main typography | `#111418` |
| `--ink-secondary` | Supporting copy | `#5B626E` |
| `--border-hairline` | Crisp 1px structural dividers | `rgba(17, 20, 24, 0.08)` |
| `--border-dark` | Dividers inside obsidian bands | `rgba(255, 255, 255, 0.10)` |
| `--accent-cobalt` | Primary signature accent (links, active states, CTAs) | `#1E40AF` |
| `--accent-cobalt-hover` | Hover / active accent | `#1D4ED8` |
| `--accent-cobalt-tint` | Subtle pill/highlight background | `#EEF2FF` |
| `--signal-emerald` | Verified / PageSpeed 95+ signal ONLY (never decorative) | `#059669` |

### Typography Pairing (`next/font/google`)
- **Arabic UI & Headings:** `IBM Plex Sans Arabic` (`400`, `500`, `600`, `700`)
- **English UI & Headings:** `IBM Plex Sans` (`400`, `500`, `600`, `700`)
- **Metrics, Indices & Tech Tags (`01..07`, `99/100`, `0.7s`):** `JetBrains Mono` (`400`, `500`, `600`)

### Anti-Slop Rules
- NO purple/pink/cyan gradients.
- NO glowing neon blobs or glossy glassmorphism everywhere.
- NO generic rounded card soup — use architectural hairline grids, generous whitespace, and clear visual rhythm.
- Respect `prefers-reduced-motion` on all `framer-motion` animations.
- Only animate compositor-safe properties (`transform`, `opacity`).

---

## 2. Tech Stack & Lean Architecture (`/ponytail` Discipline)

Mirror the **proven quality & stack** of `D:\موقع شركة كيان الرسمي` without carrying its agency bloat (~35+ pages/WP snapshots):

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + `@theme` design tokens in `globals.css`
- **Motion:** `framer-motion` v12 (shared layout pills, staggered entrance, scroll progress hairline, subtle parallax)
- **Icons:** `lucide-react`
- **Data Layer:** Single typed source file `src/data/portfolio-data.ts` (containing both `ar` and `en` content derived strictly from `f:\portfolio-data-inventory-2026-12-28-ar.md`)
- **Bilingual Support:** Arabic RTL (default) & English LTR cleanly structured
- **SEO:** `metadata`, `sitemap.ts`, `robots.ts`, `Person` + `WebSite` + `Article` JSON-LD

### Lean Component Map (~12 focused components)
1. `Navbar.tsx` — Minimal sticky bar: `AH.` mark, concise nav links, AR/EN switch, primary CTA.
2. `HeroShowcase.tsx` — Asymmetric split hero: role kicker, bold display headline, rotating specialty subtitle, portrait (`about-portrait-1-1.webp`), subtle metric strip (`95+`, `0 Plugin Bloat`, `100% Client Control`).
3. `MetricsBand.tsx` — Clean hairline ticker/grid of real inventory stats (with honest framing).
4. `PortfolioGallery.tsx` — Filterable showcase (`All`, `WordPress`, `WooCommerce`, `Real Estate`, `Frontend`, `Landing Page`) with Framer Motion `layoutId` active pill, index numbers (`01`..`07`), device frame preview, speed badges, and links to case-study pages.
5. `ServicesStage.tsx` — Interactive architectural list/stage of the 8 core services (inspired by Kayan's `ServicesStageV2`, redesigned for `AH.` identity).
6. `ProcessTimeline.tsx` — 4-stage delivery timeline (`Discovery & Scope`, `UI/UX & Prototyping`, `Clean Development`, `QA, Launch & Handover`) with exact deliverables.
7. `TechStackGrid.tsx` — Clean grouped skill matrix (no noisy percentage bars!).
8. `ProjectBriefBuilder.tsx` — Lightweight interactive brief builder (inspired by Kayan's `QuoteBuilder`, **NO automated fake pricing**) that gathers project type/scope/notes and opens a pre-filled WhatsApp message or submits to the contact endpoint.
9. `ContactSection.tsx` — Direct email (`contact@ahmedhamdy09.me`), WhatsApp (`+20 155 387 2075`), social links, and contact form with Cloudflare Turnstile hook.
10. `FloatingDock.tsx` — Subtle bottom quick-action dock (Home, Projects, Services, Brief, WhatsApp) inspired by Kayan's `FloatingDock`.
11. `Footer.tsx` — Obsidian structured footer with nav, preserved blog links, and social links.
12. `MotionPrimitives.tsx` — Small shared reveal/parallax helpers respecting `reduced-motion`.

### Pages & Routes
- `/` — Full portfolio homepage (Arabic RTL or matching inventory default)
- `/ar/` & `/en/` (or clean locale routing preserving existing SEO URLs — keep blog URLs `wp-security-architect` and `wp-elementor-architect` intact)
- `/projects` — Full archive of all 7 projects with category filter
- `/project/[slug]` — Full case study page (Challenge, Technical Solution, Strengths, Tech Stack, Live Site Link, Next Project) — include redirect or preserve `/project/al-mathaq/` for Velvet Aurelia
- `/blog` & `/blog/[slug]` — The 2 technical articles (`wp-security-architect`, `wp-elementor-architect`)
- `/api/contact` — Clean server route (ready for `Resend` env key later, validates input safely)

---

## 3. Strict Content Rules (From `f:\portfolio-data-inventory-2026-12-28-ar.md`)

- **DO INCLUDE (all from inventory):**
  - Identity: `Ahmed Hamdy` / `أحمد حمدي`, mark `AH.`
  - 8 exact services + listed skills/tools
  - 7 exact projects: `One-Shop`, `Aurelia Estates`, `Elysium Villas`, `Aglow Shop`, `Realtor`, `Kronos Labs`, `Velvet Aurelia`
  - 4-stage workflow + deliverables
  - 2 blog article entries (`wp-security-architect`, `wp-elementor-architect`)
  - Exact contact & social links (email, WhatsApp, LinkedIn, GitHub, X, Facebook, Instagram, TikTok)
- **DO NOT INVENT:**
  - NO fake client testimonials (omit Testimonials section in v1).
  - NO fake pricing/packages (brief builder collects scope → WhatsApp/email).
  - NO fake years of experience or client counts.
  - NO CV download button.
  - NO invented city or "Available for hire" claims.
  - Note: Flag the existing `10+ Projects Built` vs `7 displayed projects` discrepancy cleanly in a code comment / handoff note for final user review before DNS cutover.

---

## 4. OpenCode Skills Installed (`C:\Users\Ahmed Hamdy\.config\opencode\skills\`)

OpenCode should actively use these installed skills while building:
- `ponytail` — Keep code minimal, clean, zero bloat.
- `frontend-design` / `high-end-visual-design` / `taste-skill` / `impeccable` / `unslop` — High-craft visual execution.
- `tailwind-design-system` / `react-patterns` — Clean Tailwind v4 tokens & React 19 patterns.
- `arabic-rtl-clarity` — Proper RTL/LTR bidirectional polish.
- `fixing-accessibility` / `fixing-motion-performance` — WCAG & GPU-smooth motion.
- `seo` / `web-performance-optimization` / `baseline-ui` — Core Web Vitals 95+ & SEO readiness.

---

## 5. Step-by-Step Build Execution Order

1. **Phase 1 — Scaffold:** Initialize Next.js 15 + TypeScript + Tailwind v4 + Framer Motion + Lucide inside `D:\Ahmed-Portfolio`. Configure `git remote add origin https://github.com/Ahmedhamdy009/Ahmed-Portfolio.git`.
2. **Phase 2 — Design System:** Write `globals.css` tokens, load `IBM Plex Sans Arabic`, `IBM Plex Sans`, and `JetBrains Mono` via `next/font/google`, create `MotionPrimitives.tsx`.
3. **Phase 3 — Unified Data Layer:** Create `src/data/portfolio-data.ts` strictly from `f:\portfolio-data-inventory-2026-12-28-ar.md` (no invented facts). Add clean SVG/placeholder visuals where local asset files are not yet copied, clearly listed in a final asset checklist.
4. **Phase 4 — Core Homepage & Components:** Build all 12 focused components following the Swiss Engineering Editorial aesthetic and studying motion/layout mechanics from `D:\موقع شركة كيان الرسمي\src\components\`.
5. **Phase 5 — Case Studies, Blog & Contact API:** Build `/projects`, `/project/[slug]`, `/blog`, `/blog/[slug]`, `/api/contact`, `sitemap.ts`, `robots.ts`, and `JSON-LD` schema.
6. **Phase 6 — Verification Gate:** Run `npm run build` + `npx tsc --noEmit` + `npm run lint`. Fix every error and warning. Report exact file tree, build output, and any missing media assets (`about-portrait-1-1.webp`, project screenshots) needed before Vercel deploy.
