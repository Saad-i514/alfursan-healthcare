# Build Phases — AL-Fursan Healthcare Landing Page

Status legend: `Not started` · `In progress` · `Done`

---

## Phase 0 — Foundation
**Goal:** Repo + toolchain + brand system + docs, ready to build on.
**Status:** Done — 2026-07-22

- [x] Next.js 16 + TS + Tailwind v4 scaffolded (`src/`, App Router, ESLint)
- [x] Fonts wired via `next/font`: Space Grotesk (display), JetBrains Mono (mono), Inter (body)
- [x] Brand tokens defined in `globals.css` `@theme` (colors, fonts, hero glow, eyebrow, reduced-motion reset)
- [x] `/docs` created with all six files populated

**Acceptance:** `npm run build` passes; tokens resolve; no hardcoded hex planned in components. ✅ (build verified end of Phase 0)

---

## Phase 1 — Layout shell
**Goal:** Nav, social rail, WhatsApp bubble, smooth scroll, empty numbered section scaffolding.
**Status:** Done — 2026-07-22

- [x] `layout/Nav` fixed, logo with green period, anchor links + CTA, mobile menu
- [x] `layout/SocialRail` left fixed rail (LinkedIn/Instagram/WhatsApp) + divider
- [x] `layout/WhatsAppBubble` bottom-right + counter chip
- [x] `layout/SmoothScroll` (Lenis), reduced-motion no-op, anchor interception
- [x] `page.tsx` composes 8 sections + footer, each with `ui/Section`/`Eyebrow`
- [x] Real links from `lib/site.ts` (email, insta, linkedin, whatsapp)

**Acceptance:** Page scrolls through all anchored sections; rail + bubble fixed; keyboard-reachable. ✅

---

## Phase 2 — Hero (2D)
**Goal:** Hero type, copy, CTAs, poster inside browser frame. No 3D yet.
**Status:** Done — 2026-07-22

- [x] Healthcare headline in brand style + sub-paragraph
- [x] Primary "Book a free workflow audit" + ghost "See how it works"
- [x] `ui/BrowserFrame` with `HeroPoster` (`next/image`)
- [x] Radial green glow top-left

**Acceptance:** Hero LCP is text/poster; responsive; no CLS.

---

## Phase 3 — Sections 02–07 (static)
**Goal:** All content sections, responsive, correct type scale.
**Status:** Done — 2026-07-22

- [x] 02 Problem — 6 pain cards with cost lines
- [x] 03 Solution — mirrored solutions + outcome line
- [x] 04 Impact — stat blocks (static numbers) + honesty note
- [x] 05 What We Build — 3 browser-frame cards, real stack
- [x] 06 How We Work — 4-step timeline
- [x] 07 Trust — posture copy + FAQ accordion

**Acceptance:** Verified at 375/768/1440/1920; semantic HTML; contrast passes.

---

## Phase 4 — Framer Motion pass
**Goal:** Reveals, staggers, counters, timeline fill, magnetic CTA — all reduced-motion safe.
**Status:** Done — 2026-07-22

- [x] `ui/Reveal` fade+rise stagger
- [x] `ui/Counter` count-up on enter
- [x] Timeline progress line fills on scroll
- [x] Headline mask reveal on load
- [x] Every animation has a static reduced-motion fallback

**Acceptance:** With `prefers-reduced-motion: reduce`, page is fully usable and static.

---

## Phase 5 — 3D hero
**Goal:** R3F orbiting-nodes slab, dynamic import, poster fallback, capability check, perf verified.
**Status:** Done — 2026-07-22

- [x] `hero/Scene3D` R3F + drei, auto-rotate + cursor parallax
- [x] `dynamic(ssr:false)`, poster as loading/fallback
- [x] Capability gate: WebGL + not reduced-motion + not save-data
- [x] Bundle loads after paint only

**Acceptance:** LCP unaffected; graceful poster on unsupported/low-end.

---

## Phase 6 — Lead form
**Goal:** Working, validated, notified, spam-resistant contact form.
**Status:** Done — 2026-07-22

- [x] `lib/schema.ts` Zod (shared client+server)
- [x] `api/lead/route.ts` POST, validate, honeypot, rate limit
- [x] Email via `lib/notify.ts` (Resend adapter, swappable)
- [x] Loading / success / failure UI states, inline validation

**Acceptance:** Valid submit notifies; invalid/bot/over-limit rejected with typed JSON; no PHI stored.

---

## Phase 7 — ROI calculator
**Goal:** Client-side estimate slider in section 04.
**Status:** Done — 2026-07-22

- [x] `lib/roi.ts` transparent math + unit test
- [x] Inputs: staff / monthly patients / admin hours → hours + money recovered
- [x] Explained assumptions visible

**Acceptance:** Math is deterministic, documented, unit-tested.

---

## Phase 8 — SEO / a11y
**Status:** Done — 2026-07-22 (analytics deferred)

- [x] Metadata, OG image (`opengraph-image.tsx`), JSON-LD (Organization), sitemap, robots
- [ ] Analytics — **deferred**: no tracker wired. Add Vercel Analytics (`@vercel/analytics`) post-deploy; privacy-friendly, no cookies. One-line drop-in when wanted.
- [x] Accessibility built in: semantic landmarks (`header`/`main`/`footer`/`section`), `aria-label` on icon-only controls, visible focus rings via focus:ring, native `<details>` FAQ, labelled form fields, keyboard-reachable nav/menu

**Acceptance:** valid structured data ✅; formal Lighthouse a11y run pending real deploy (Phase 9).

---

## Phase 9 — Hardening & deploy
**Status:** In progress — code complete, deploy is the user's step

- [x] Security headers + CSP wired in `next.config.ts` and verified on the running server (all 6 headers present)
- [x] `error.tsx` / `not-found.tsx` + API error contract (`{ ok, error, fields? }`, 200/400/429/405/500)
- [ ] Lighthouse perf 90+ mobile / a11y 100 — **run after deploy** on the real Vercel URL (localhost isn't representative)
- [ ] Deploy to Vercel — **user action**: `vercel` (or push to GitHub + import). Set env vars from `.env.example`.

**Acceptance:** Deploy checklist in `docs/security.md`. Build + type-check + lint + functional smoke test all pass locally.

---

## Changelog

- **2026-07-22** — Phase 0 done. Scaffolded Next.js 16 / TS / Tailwind v4, wired 3 brand fonts, defined `@theme` tokens in `globals.css`, created all six docs. Reference footer screenshot captured for social-icon + logo styling.
- **2026-07-22** — Phases 1–7 complete + 8/9 code-complete in one pass. Built layout shell (Nav, SocialRail, WhatsAppBubble, Lenis SmoothScroll), all 8 sections + footer, 2D+3D hero (R3F orbiting-nodes slab, dynamic `ssr:false`, capability-gated with SVG/CSS poster fallback), Framer Motion reveal/counter/timeline-fill/magnetic-CTA (all reduced-motion safe), Zod-validated lead form + `/api/lead` (honeypot + in-memory rate limit + Resend adapter), client-side ROI calculator (`lib/roi.ts` + passing self-check), SEO (metadata/OG/JSON-LD/sitemap/robots), CSP + security headers, `error.tsx`/`not-found.tsx`. Verified: `next build` ✅, `tsc` ✅, `eslint` ✅ clean, runtime smoke test ✅ (page 200, lead 200/400/405/429 contract, all 6 security headers present). Deferred: analytics (post-deploy one-liner), Lighthouse run + Vercel deploy (user step).
