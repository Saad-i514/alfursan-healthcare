import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

const posture = [
  { title: "Data-handling discipline", body: "Least-privilege access, encryption in transit and at rest, and no patient data where it isn't needed." },
  { title: "HIPAA / GDPR-aware architecture", body: "Systems designed around these frameworks — data minimization, consent and access controls built in from day one." },
  { title: "On-prem & private-cloud options", body: "Run sensitive workloads inside your own environment when compliance or policy requires it." },
  { title: "Audit logging & monitoring", body: "Every automated action is logged and traceable, with uptime monitoring and alerting on the pipelines that matter." },
];

const faqs = [
  {
    q: "Will it integrate with our existing EHR?",
    a: "In most cases yes — via API, HL7/FHIR, or a secure integration layer where no direct API exists. The audit confirms the exact path for your systems before any commitment.",
  },
  {
    q: "How long does it take?",
    a: "The audit and blueprint take 1–2 weeks. A first working automation is typically live within 2–6 weeks, then we scale from there.",
  },
  {
    q: "What does it cost?",
    a: "The workflow audit is free. Build cost depends on scope — the blueprint gives you a fixed, itemized estimate with expected impact before you decide.",
  },
  {
    q: "What if it breaks?",
    a: "Automations run with monitoring, alerting and human-in-the-loop fallbacks. If a pipeline fails, work routes back to your team and we're notified — nothing silently drops.",
  },
];

export function Trust() {
  return (
    <Section
      id="trust"
      n="07"
      eyebrow="Trust"
      title="Built for how healthcare handles data"
      intro="This is our engineering approach to compliance and reliability — described honestly. We design around HIPAA and GDPR; we don't claim certifications we don't hold."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {posture.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <Card className="h-full">
              <h3 className="font-display text-lg font-medium text-white">{p.title}</h3>
              <p className="mt-3 text-sm text-body">{p.body}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 divide-y divide-[color:var(--color-border)] rounded-2xl border border-[color:var(--color-border)] bg-surface">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-white marker:hidden">
              <span className="font-medium">{f.q}</span>
              <span className="ml-4 text-accent transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="pb-5 text-sm text-body">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
