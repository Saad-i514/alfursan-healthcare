"use client";

import { useRef } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";

const steps = [
  { title: "Workflow Audit", body: "We map where your team loses time and what it costs.", when: "Week 1 · free" },
  { title: "Blueprint", body: "A prioritized automation plan with expected impact per workflow.", when: "Week 1–2" },
  { title: "Build & Integrate", body: "We build, connect to your systems, and test against real cases.", when: "Week 2–6" },
  { title: "Measure & Scale", body: "Track the numbers, tune, then automate the next bottleneck.", when: "Ongoing" },
];

export function HowWeWork() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });

  return (
    <Section
      id="process"
      n="06"
      eyebrow="How We Work"
      title="From audit to impact in weeks, not quarters"
      intro="A tight, low-risk path. You see the plan and the numbers before we build anything."
    >
      <ol ref={ref} className="relative grid gap-10 md:grid-cols-4 md:gap-6">
        {/* base line */}
        <div className="absolute left-0 top-4 hidden h-px w-full bg-[color:var(--color-border)] md:block" />
        {/* progress fill */}
        <motion.div
          className="absolute left-0 top-4 hidden h-px w-full origin-left bg-accent md:block"
          style={reduce ? { scaleX: 1 } : { scaleX: scrollYProgress }}
        />
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--color-border-hover)] bg-bg font-mono text-xs text-accent">
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-lg font-medium text-white">{s.title}</h3>
            <p className="mt-2 text-sm text-body">{s.body}</p>
            <p className="mt-3 font-mono text-xs text-muted">{s.when}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
