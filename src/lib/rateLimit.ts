// ponytail: in-memory fixed-window limiter. Fine for a single-region marketing
// form. If this ever runs multi-instance and abuse matters, swap for Upstash Redis.
const WINDOW_MS = 10 * 60 * 1000; // 10 min
const MAX = 5; // per IP per window

const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(ip: string): { ok: boolean } {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }
  if (entry.count >= MAX) return { ok: false };
  entry.count += 1;
  return { ok: true };
}
