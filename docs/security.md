# Security — AL-Fursan Healthcare Landing Page

Public marketing page. One user-input surface: the lead form → `/api/lead`. No auth, no PHI, no user accounts.

## Threat model & controls

| Threat | Control | Phase |
|---|---|---|
| Bot/spam form abuse | Honeypot field (`company_website`) dropped silently if filled + IP rate limit on `/api/lead` | 6 |
| High-volume / scripted spam | Rate limit (e.g. 5 req / 10 min / IP, in-memory or Upstash if scaled); optional Turnstile CAPTCHA if abuse observed | 6 / 9 |
| XSS via form input | No user input is ever rendered back to any page; server strips HTML; message stored/emailed as plain text; React escapes by default | 6 |
| Injection into email | Values encoded into email body as plain text; no template eval; header fields are fixed, not user-controlled | 6 |
| Secret leakage to client | No secret is `NEXT_PUBLIC_`; Resend key server-only; verified no secrets in client bundle before deploy | 6 / 9 |
| Dependency supply chain | Pinned lockfile; `npm audit` reviewed each phase; minimal dep set (see architecture.md) | ongoing |
| DoS on API route | Rate limit + Vercel platform DDoS mitigation; route does cheap work only (validate + send) | 6 / 9 |
| Clickjacking / MIME sniff | Security headers + CSP (below) | 9 |

## Content Security Policy (Phase 9)

Self-first CSP. `default-src 'self'`; `img-src 'self' data:`; `connect-src 'self'` + Resend endpoint if called client-side (it is not — server only); `script-src 'self'` (+ nonce if analytics needs it); `frame-ancestors 'none'`; `base-uri 'self'`. Plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, `X-Frame-Options: DENY`. Set in `next.config.ts` headers().

## Environment variables

| Name | Purpose | `NEXT_PUBLIC_`? | Why |
|---|---|---|---|
| `RESEND_API_KEY` | Send lead notification email | No | Secret — server only, never in bundle |
| `LEAD_NOTIFY_TO` | Inbox that receives leads | No | Not secret but no reason to expose |
| `LEAD_NOTIFY_FROM` | Verified sender address | No | Server-only send config |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata/OG | Yes | Needed at build/render, non-sensitive |

Rule: anything `NEXT_PUBLIC_` must be non-sensitive by definition. No key, token, or inbox-credential ever gets that prefix.

## Logging

Log: request outcome (ok / validation-fail / rate-limited), timestamp, coarse error type. **Never log** the submitter's message body, email, or any field value beyond what's needed to debug delivery. No PHI can exist here by design, but treat contact data as sensitive regardless.

## Pre-deploy checklist

- [ ] No secret has `NEXT_PUBLIC_` prefix; grep bundle for key patterns
- [ ] Security headers + CSP present and tested (no console CSP violations)
- [ ] Honeypot + rate limit verified against a scripted burst
- [ ] Zod schema rejects extra/oversized fields; message sanitized to plain text
- [ ] HTTPS enforced (HSTS); no mixed content
- [ ] `.env` not committed; `.env.example` documents names only
- [ ] `npm audit` reviewed; no unaddressed high/critical
