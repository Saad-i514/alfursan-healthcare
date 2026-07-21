import { Section } from "@/components/ui/Section";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Reveal } from "@/components/ui/Reveal";

const builds = [
  {
    title: "Custom Web Platforms",
    frame: "practice-portal.app",
    caps: ["Patient & staff portals", "Dashboards & reporting", "EHR / API integrations", "Role-based access"],
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
  },
  {
    title: "Mobile Apps",
    frame: "patient-app.mobile",
    caps: ["Patient booking & records", "Staff on-the-go tools", "Push reminders", "Offline-friendly"],
    stack: ["React Native", "Expo", "Cloud"],
  },
  {
    title: "AI Agents & Integrations",
    frame: "agents.pipeline",
    caps: ["WhatsApp AI receptionist", "Document & claims pipelines", "Workflow orchestration", "Human-in-the-loop"],
    stack: ["Python", "LangGraph", "WhatsApp Business API"],
  },
];

export function WhatWeBuild() {
  return (
    <Section
      id="build"
      n="05"
      eyebrow="What We Build"
      title="The software around the automations"
      intro="Automations rarely live alone. We build the platforms, apps and integrations they plug into — one team, one accountable delivery."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {builds.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.08}>
            <BrowserFrame title={`al-fursan · ${b.frame}`} className="h-full">
              <h3 className="font-display text-lg font-medium text-white">{b.title}</h3>
              <ul className="mt-4 space-y-2">
                {b.caps.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-body">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {b.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[color:var(--color-border)] px-2 py-1 font-mono text-[11px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </BrowserFrame>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
