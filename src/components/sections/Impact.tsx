import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { RoiCalculator } from "./RoiCalculator";

const stats = [
  { to: 15, suffix: "+", label: "admin hours returned / week" },
  { to: 38, suffix: "%", label: "fewer no-shows" },
  { to: 24, suffix: "/7", label: "enquiry response time → instant" },
  { to: 30, suffix: "%", label: "admin cost saved" },
];

export function Impact() {
  return (
    <Section
      id="impact"
      n="04"
      eyebrow="The Impact"
      title="Manual work down. Revenue up."
      intro="Figures below are typical ranges from comparable deployments — not guarantees. Your numbers depend on your workflows, which is exactly what the free audit maps out."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={(i % 4) * 0.08}>
            <div className="rounded-2xl border border-[color:var(--color-border)] bg-surface p-6">
              <p className="font-display text-5xl font-bold text-white">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-3 font-mono text-xs text-muted">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12">
        <Reveal>
          <h3 className="mb-5 font-display text-xl font-medium text-white">
            Estimate your recovery
          </h3>
          <RoiCalculator />
        </Reveal>
      </div>
    </Section>
  );
}
