"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Variant = "solid" | "ghost";

interface Props {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}

// Pill CTA with subtle magnetic hover. Static (no magnet) under reduced-motion.
export function CtaButton({ href, variant = "solid", children, external, className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-colors will-change-transform";
  const styles =
    variant === "solid"
      ? "bg-accent text-black hover:bg-accent-glow shadow-[0_0_0_0_rgba(43,224,107,0)] hover:shadow-[0_0_28px_2px_rgba(43,224,107,0.45)]"
      : "border border-[color:var(--color-border)] text-white hover:border-[color:var(--color-accent)] hover:text-accent";

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  }
  function reset() {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </motion.a>
  );
}
