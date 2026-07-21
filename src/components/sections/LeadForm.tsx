"use client";

import { useState } from "react";
import { leadSchema, bottlenecks, bottleneckLabels } from "@/lib/schema";
import { CtaButton } from "@/components/ui/CtaButton";
import { whatsappUrl } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "rate_limited";

const field =
  "w-full rounded-lg border border-[color:var(--color-border)] bg-[#0d0d0d] px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[color:var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[color:var(--color-accent)]";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Client-side validation with the same schema as the server.
    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      const fe: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0];
        if (typeof k === "string" && !fe[k]) fe[k] = issue.message;
      }
      setErrors(fe);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      const body = await res.json().catch(() => ({}));
      if (res.status === 429) setStatus("rate_limited");
      else {
        if (body?.fields) setErrors(body.fields);
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[color:var(--color-border-hover)] bg-surface p-8 text-center">
        <p className="font-display text-2xl font-bold text-white">Request received.</p>
        <p className="mt-3 text-body">
          We&apos;ll be in touch within one business day to book your free audit. Prefer to talk now?
        </p>
        <div className="mt-6 flex justify-center">
          <CtaButton href={whatsappUrl("Hi AL-Fursan — I just booked an audit.")} external>
            Message us on WhatsApp
          </CtaButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {/* Honeypot — visually hidden, off-screen, not tab-reachable. */}
      <div className="absolute left-[-9999px]" aria-hidden>
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field name="name" label="Name" error={errors.name} placeholder="Dr. Sara Khan" />
      <Field name="email" label="Work email" type="email" error={errors.email} placeholder="you@clinic.com" />
      <Field name="organization" label="Organization" error={errors.organization} placeholder="Riverside Family Clinic" />
      <Field name="role" label="Role" error={errors.role} placeholder="Practice Manager" />

      <label className="block sm:col-span-2">
        <span className="text-sm text-body">Biggest manual bottleneck</span>
        <select name="bottleneck" defaultValue="" className={`${field} mt-2`} aria-label="Biggest manual bottleneck">
          <option value="" disabled>
            Select one…
          </option>
          {bottlenecks.map((b) => (
            <option key={b} value={b}>
              {bottleneckLabels[b]}
            </option>
          ))}
        </select>
        {errors.bottleneck && <span className="mt-1 block text-xs text-[color:var(--color-danger)]">{errors.bottleneck}</span>}
      </label>

      <label className="block sm:col-span-2">
        <span className="text-sm text-body">Anything else? (optional)</span>
        <textarea name="message" rows={4} className={`${field} mt-2 resize-y`} placeholder="Tell us a little about your practice and where the time goes." />
      </label>

      {status === "error" && (
        <p className="sm:col-span-2 text-sm text-[color:var(--color-danger)]">
          We couldn&apos;t send that just now. Please try again or{" "}
          <a className="underline" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            reach us on WhatsApp
          </a>
          .
        </p>
      )}
      {status === "rate_limited" && (
        <p className="sm:col-span-2 text-sm text-[color:var(--color-warn)]">
          Looks like that&apos;s already come through a few times.{" "}
          <a className="underline" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            Reach us directly on WhatsApp
          </a>{" "}
          and we&apos;ll jump on it.
        </p>
      )}

      <div className="sm:col-span-2 mt-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-accent-glow disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Book my free audit"}
        </button>
        <a
          href={whatsappUrl("Hi AL-Fursan — I'd like a free workflow audit.")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-body underline-offset-4 hover:text-white hover:underline"
        >
          or message us on WhatsApp →
        </a>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  type = "text",
  placeholder,
}: {
  name: string;
  label: string;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm text-body">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`${field} mt-2`}
      />
      {error && <span className="mt-1 block text-xs text-[color:var(--color-danger)]">{error}</span>}
    </label>
  );
}
