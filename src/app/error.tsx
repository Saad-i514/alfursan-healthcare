"use client";

import { whatsappUrl } from "@/lib/site";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">Error</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">Something went wrong</h1>
      <p className="mt-3 max-w-md text-body">
        Something went wrong on our end. Try again — or message us on WhatsApp and we&apos;ll sort it.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={reset}
          className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black hover:bg-accent-glow"
        >
          Try again
        </button>
        <a
          href={whatsappUrl("Hi AL-Fursan — the site hit an error.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[color:var(--color-border)] px-7 py-3.5 text-sm font-semibold text-white hover:border-[color:var(--color-accent)] hover:text-accent"
        >
          Message on WhatsApp
        </a>
      </div>
    </main>
  );
}
