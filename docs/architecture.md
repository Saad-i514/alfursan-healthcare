# Architecture — AL-Fursan Healthcare Landing Page

Single-page, anchor-scrolled pitch site. Next.js 16 (App Router) + TypeScript + Tailwind v4.

## Folder structure

```
src/
  app/
    layout.tsx        # root: fonts (Space Grotesk / JetBrains Mono / Inter), metadata, <html>/<body>
    page.tsx          # server component — composes all sections in order
    globals.css       # Tailwind import + @theme brand tokens (single source of truth for color/font)
    error.tsx         # route error boundary (Phase 9)
    not-found.tsx     # 404 (Phase 9)
    api/
      lead/route.ts   # POST lead form → Zod validate → notify (Phase 6)
  components/
    layout/           # Nav, SocialRail, WhatsAppBubble, SmoothScroll (Lenis)
    sections/         # one file per numbered section (Hero…FinalCta) — self-contained
    ui/               # shared primitives: Eyebrow, CtaButton, Card, BrowserFrame, Counter, Reveal
    hero/             # Scene3D (R3F, dynamic ssr:false) + HeroPoster fallback
  lib/                # schema.ts (Zod), rateLimit.ts, roi.ts (calculator math), site.ts (links/const)
public/               # poster images, og image, favicon
docs/                 # the six living docs
```

Why: `sections/` mirrors the page 1:1 so each numbered block is independently editable. `ui/` holds anything used by 2+ sections (DRY, no premature abstraction). `hero/` isolates the only WebGL code so it never leaks into the critical path.

## Server vs client boundaries

- **Server (default):** `page.tsx`, all static section markup that carries no interactivity. Copy and layout ship as HTML — zero JS cost.
- **Client (`"use client"`):** only what needs it — `Reveal`/`Counter` (Framer Motion + IntersectionObserver), `SmoothScroll` (Lenis), `Scene3D` (R3F), the ROI calculator, the lead form. Each is a leaf component so the client boundary stays as small as possible.

## Route map

- `/` — the entire page (sections are anchors `#hero`, `#problem`, … `#contact`).
- `/api/lead` — `POST` only. JSON contract in `docs/Error-Handling.md`.
- No other routes. No dynamic segments. No PHI, ever (see `docs/database.md`).

## Component inventory (responsibility)

| Component | Responsibility |
|---|---|
| `layout/Nav` | Fixed top nav, logo `AL-Fursan.` (green period), anchor links, CTA |
| `layout/SocialRail` | Left-edge fixed vertical rail: LinkedIn / Instagram / WhatsApp + divider line |
| `layout/WhatsAppBubble` | Bottom-right green bubble + "tasks run this week" counter chip |
| `layout/SmoothScroll` | Lenis wrapper; no-op under reduced-motion |
| `ui/Eyebrow` | Numbered mono section label (`01. HEALTHCARE AUTOMATION`) |
| `ui/Section` | Section shell: eyebrow + display heading + intro + Reveal (used by sections 02–07) |
| `sections/RoiCalculator` | Client-side ROI slider (section 04), math from `lib/roi.ts` |
| `sections/LeadForm` | Client form: shared Zod validate, submit states, honeypot (section 08) |
| `ui/CtaButton` | Pill CTA (solid green / ghost variants) + magnetic hover |
| `ui/Card` | Dark surface, hairline border → green on hover |
| `ui/BrowserFrame` | Three-dot browser mock frame with mono titlebar |
| `ui/Counter` | Count-up on viewport enter; static under reduced-motion |
| `ui/Reveal` | Fade + 24px rise stagger wrapper; static under reduced-motion |
| `hero/Scene3D` | R3F orbiting-nodes slab, dynamic `ssr:false`, capability-gated |
| `hero/HeroPoster` | Static `next/image` fallback for the 3D scene |
| `sections/*` | Hero, Problem, Solution, Impact, WhatWeBuild, HowWeWork, Trust, FinalCta, Footer |

## Data flow (lead form)

`FinalCta form (client, Zod)` → `POST /api/lead` → `route.ts` re-validates with the **same** Zod schema → honeypot + rate-limit check → email via swappable adapter (`lib/notify.ts`, Resend default) → JSON `{ ok: true }` / typed error. No DB by default (see database.md); notification is the store of record.

## Animation / 3D isolation

- Framer Motion lives only inside `ui/Reveal`, `ui/Counter`, and section-local micro-interactions — never in `page.tsx`.
- All WebGL is behind `dynamic(() => import('@/components/hero/Scene3D'), { ssr: false })` with `HeroPoster` as the loading + fallback state. A capability check (WebGL support + not `prefers-reduced-motion` + not save-data) decides whether the scene mounts at all.

## Dependencies & justification

| Dep | Why | Alternative rejected |
|---|---|---|
| framer-motion | Reveal/stagger/counter with reduced-motion support built in | Hand-rolled IO + CSS — more code, still needed for magnetic hover |
| @react-three/fiber + drei | The one 3D hero requirement | Raw three.js — far more boilerplate |
| lenis | Smooth scroll matching main site feel | Native — no momentum control |
| zod | One schema validates client + server (DRY, trust boundary) | Manual checks — duplicated, error-prone |
| resend | Lead email notification, single adapter | Nodemailer/SMTP — heavier config |

Everything else (IntersectionObserver, fetch, CSS) is native — no dep added for what a few lines do.

## Performance budget

- **LCP** < 2.5s mobile — hero LCP element is text/poster (HTML), not WebGL. 3D never blocks first paint.
- **CLS** < 0.05 — all images via `next/image` with explicit dimensions; fonts via `next/font` (no layout shift).
- **First-load JS** target < ~140KB gzip for the non-3D page; R3F bundle loads only after paint and only on capable devices.
- Server components ship copy as HTML at ~zero JS. Client islands are leaf-only.
