import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/lib/schema";
import { rateLimit } from "@/lib/rateLimit";
import { notifyLead } from "@/lib/notify";

// Consistent JSON error contract — see docs/Error-Handling.md.
export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip).ok) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot failure looks like any validation error to a bot.
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && key !== "company_website" && !fields[key]) {
        fields[key] = issue.message;
      }
    }
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 400 });
  }

  // Drop honeypot silently — never store or forward it.
  const { company_website: _hp, ...lead } = parsed.data;
  void _hp;

  try {
    await notifyLead(lead);
  } catch (err) {
    console.error("[lead] notify failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ ok: false, error: "server" }, { status: 405 });
}
