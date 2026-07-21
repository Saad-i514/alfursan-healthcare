# Error Handling — AL-Fursan Healthcare Landing Page

Principle: every failure degrades to something usable, and every user-facing message is friendly, never technical.

## Global strategy

- **`app/error.tsx`** — route-level error boundary. Renders on-brand "Something went wrong" with a retry button and a WhatsApp/email fallback so a broken render never blocks contacting us.
- **`app/not-found.tsx`** — on-brand 404 with a link back to `#hero`.
- **Section resilience** — a section is a self-contained component; a client island that throws is caught by the boundary without taking down the server-rendered copy around it.

## API error contract (`/api/lead`)

Consistent JSON shape, always:

```jsonc
// success
{ "ok": true }
// failure
{ "ok": false, "error": "validation" | "rate_limited" | "server", "fields"?: { "email": "..." } }
```

HTTP codes: `200` ok · `400` validation · `429` rate_limited · `405` wrong method · `500` server. The client switches on `error`, never parses prose.

## Failure modes → graceful degradation

| Failure | Behavior |
|---|---|
| Form submit fails (network/500) | Inline error: "We couldn't send that — try again, or reach us on WhatsApp." Form data preserved; WhatsApp/email shown. |
| Network offline | Submit disabled with note; static content already loaded, page still fully readable. |
| Validation error | Inline per-field messages from shared Zod schema; nothing sent. |
| Rate limited (429) | Friendly "You've sent a few already — reach us directly on WhatsApp." |
| WebGL unsupported / low-end / save-data | 3D never mounts; static `HeroPoster` shows. No broken canvas. |
| 3D scene throws at runtime | Caught in its dynamic boundary → poster fallback. |
| Framer Motion / animation fails | Content is visible by default (CSS not JS gates visibility); animation is progressive enhancement only. |
| Image fails to load | `next/image` reserves space (no CLS); alt text present; sits on dark surface, no broken layout. |
| `prefers-reduced-motion` | All motion collapses to static end-state (globals.css reset + per-component guards). |

## Logging

Server: log outcome + coarse error class for `/api/lead` (see `security.md`). **Never** log message body or contact field values. Client: no third-party error tracker that ships user input; if one is added it must scrub form fields.

## User-facing copy (canonical strings)

- Generic boundary: "Something went wrong on our end. Try again — or message us on WhatsApp and we'll sort it."
- Submit fail: "We couldn't send that just now. Please try again or reach us on WhatsApp."
- Rate limited: "Looks like that's already come through a few times. Reach us directly on WhatsApp and we'll jump on it."
- 404: "That page took a day off. Head back to the top."
