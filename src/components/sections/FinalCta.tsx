import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { LeadForm } from "./LeadForm";

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden scroll-mt-24 py-24 md:py-32">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal>
          <div className="text-center">
            <Eyebrow n="08">Book a Call</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl">
              Book a free 30-minute workflow audit
            </h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-body md:text-lg">
              We&apos;ll map where your team loses hours, show you what&apos;s automatable, and hand
              you a prioritized plan — no cost, no obligation.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-[color:var(--color-border)] bg-surface p-6 md:p-8">
            <LeadForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
