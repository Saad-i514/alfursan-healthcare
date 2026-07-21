# Data — AL-Fursan Healthcare Landing Page

## Hard rule: NO PHI

This is a marketing page. It **never** collects, transmits, or stores Protected Health Information (PHI) or PHI-adjacent data — no patient names, no medical records, no appointment data, nothing about any actual patient. The lead form asks only about the *organization* and *its* contact person. This constraint is enforced by the Zod schema (`lib/schema.ts`): only the fields below are accepted; anything else is stripped.

## Default storage model

**There is no database by default.** A submitted lead becomes an email notification (see `lib/notify.ts`). Email is the store of record. This keeps the attack surface and compliance scope minimal for a marketing page.

If a durable store is added later (e.g. Vercel Marketplace Postgres), it uses the schema below and nothing more.

## Entity: `lead` (contact submission)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | uuid | pk | only if DB added |
| `name` | text | 2–80 chars, required | contact person, not a patient |
| `email` | text | valid work email, required | |
| `organization` | text | 2–120 chars, required | clinic/hospital/lab name |
| `role` | text | 2–80 chars, required | job title |
| `bottleneck` | enum | required | one of the fixed select options |
| `message` | text | 0–2000 chars, optional | free text — sanitized, no HTML |
| `createdAt` | timestamptz | server-set | |
| `sourcePath` | text | server-set | always `/` |

`bottleneck` enum: `appointments` · `claims` · `intake` · `enquiries` · `inventory` · `followups` · `other`.

Honeypot field `company_website` is **never stored** — if present/filled, request is dropped.

## Analytics events (if analytics added, Phase 8)

Privacy-friendly, aggregate only. No cookies that identify a person, no PHI. Events: `page_view`, `cta_click`, `roi_used`, `lead_submitted` (boolean success, no field values).

## Indexes

If DB added: `lead(createdAt)` for admin listing, `lead(email)` non-unique for dedupe review. No index carries PHI.

## Retention

- **Email notifications:** retained per the team inbox policy (outside this app's scope).
- **Leads table (if added):** 24 months, then purge. Rationale: sales follow-up window; nothing here is medical, so no clinical retention rule applies.
- **Analytics:** 14 months aggregate.

## Migration history

- _None yet._ No DB provisioned. First migration will be logged here if/when one is added.
