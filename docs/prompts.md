# Prompt Log — AL-Fursan Healthcare Landing Page

Verbatim record of instructions given, what was built in response, and assumptions made.
Any LLM/system prompts used *inside the product* (e.g. an AI qualifier widget) live here as the single source of truth — none exist yet.

---

## 2026-07-22 — Initial build prompt

**Prompt (verbatim, summarized header):** "Claude Code Build Prompt — AL-Fursan Healthcare Automation Landing Page." Full single-page pitch site targeting healthcare orgs; mandatory six-file `/docs` protocol; fixed tech stack (Next.js App Router + TS, Tailwind, Framer Motion, R3F+drei, Lenis, Zod, Resend, Vercel); detailed brand system (near-black `#0A0A0A`, green accent `#22C55E`, Space Grotesk / JetBrains Mono, numbered mono eyebrows, browser-frame mockups, left social rail, WhatsApp bubble); 8 numbered sections + footer; 9 build phases. Begin at Phase 0, create six docs first, show `architecture.md` and `phase.md`, proceed to Phase 1 on confirmation.

**Official links provided:**
- Email: `info@alfursantechnologies.com`
- Instagram: `https://www.instagram.com/alfursantechnologies/`
- LinkedIn: `https://www.linkedin.com/company/113098052/`
- WhatsApp: `+923098318300`
- Reference image (`image.png`) = AL-Fursan footer, for social-icon + logo styling.

**Built in response (Phase 0):**
- Scaffolded Next.js 16 / TypeScript / Tailwind v4 (`--app --src-dir --ts --tailwind --eslint`).
- Wired fonts via `next/font`: Space Grotesk, JetBrains Mono, Inter.
- Defined brand tokens in `globals.css` `@theme` block (Tailwind v4 uses CSS-based config, not `tailwind.config.js`).
- Created all six `/docs` files.

**Assumptions made:**
- Tailwind v4 (scaffold default) → brand tokens live in `@theme` in `globals.css`, not a JS config. "Tokens in Tailwind config" requirement satisfied via the CSS-first equivalent.
- Body font: Inter chosen as the "clean geometric sans" (prompt left it open with an e.g.).
- LinkedIn public company URL normalized from the admin/dashboard URL provided.
- No DB provisioned by default — email is the store of record (see `database.md`). Will revisit if a durable store is requested.
- Deploy URL placeholder `alfursan-healthcare.vercel.app` in metadata until real domain is set.

---

## 2026-07-22 — "yes and complete all work"

**Prompt (verbatim):** "yes and complete all wrok"

**Built in response:** Confirmed Phase 0 and executed Phases 1 through 9 in one pass (see phase.md changelog). Installed framer-motion, lenis, zod, three, @react-three/fiber, @react-three/drei, resend. Created full component tree (`lib/`, `components/ui`, `components/layout`, `components/hero`, `components/sections`), API route, error boundaries, SEO files, security headers.

**Assumptions made:**
- "Complete all work" = build every phase end-to-end without pausing between phases for confirmation.
- Deploy + live Lighthouse run left to the user (needs Vercel account/credentials — irreversible/credentialed step). Analytics deferred as a post-deploy one-liner rather than guessing a provider.
- Notify adapter no-ops gracefully (logs a warning, returns success) when `RESEND_API_KEY` is unset, so the form works in local/dev before email is configured.
- Rate limit is in-memory (single-region marketing form). Documented upgrade path to Upstash if multi-instance.
- CSP allows `'unsafe-inline'` for scripts/styles to keep the page statically generated (no nonce middleware). Justified: the page never renders user input back to the DOM, so reflected-XSS surface is nil. Documented in security.md + next.config.ts.
- The "1,284 tasks run this week" WhatsApp counter chip is a static design element per the brief's example, not a live metric.

## LLM system prompts used inside the product

_None._ No AI chat/qualifier widget has been added. If one is added, its full system prompt is recorded here verbatim as the single source of truth.
