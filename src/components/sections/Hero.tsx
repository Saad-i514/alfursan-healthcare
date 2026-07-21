"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CtaButton } from "@/components/ui/CtaButton";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero3D } from "@/components/hero/Hero3D";

const line1 = ["Software", "&", "automations", "that"];
const line2 = ["run", "your", "practice"];

export function Hero() {
  const reduce = useReducedMotion();

  const word = (w: string, i: number, base: number) => (
    <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
      <motion.span
        className="inline-block"
        initial={reduce ? false : { y: "110%" }}
        animate={reduce ? undefined : { y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: base + i * 0.06 }}
      >
        {w}&nbsp;
      </motion.span>
    </span>
  );

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-36 md:px-8 md:pb-28 md:pt-44 lg:grid-cols-[1.1fr_1fr]">
        {/* Left: copy */}
        <div>
          <Eyebrow n="01">Healthcare Automation</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-white">
            <span className="block">{line1.map((w, i) => word(w, i, 0.1))}</span>
            <span className="block">
              {line2.map((w, i) => word(w, i, 0.1 + line1.length * 0.06))}
              <span className="text-accent">.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-[54ch] text-body md:text-lg">
            We&apos;re an AI automation studio building custom software, agents and integrations
            that take the repetitive work off healthcare teams — plus the web and mobile apps
            around them. So your staff treat patients, not paperwork.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <CtaButton href="#contact">Book a free workflow audit</CtaButton>
            <CtaButton href="#solution" variant="ghost">
              See how it works
            </CtaButton>
          </div>
        </div>

        {/* Right: 3D / poster inside browser frame */}
        <BrowserFrame title="al-fursan · connected-systems.dashboard">
          <div className="relative aspect-[4/3] w-full">
            <Hero3D />
          </div>
        </BrowserFrame>
      </div>
    </section>
  );
}
