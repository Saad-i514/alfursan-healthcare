"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

interface Props extends HTMLMotionProps<"div"> {
  delay?: number;
}

// Fade + 24px rise on scroll into view. Static end-state under reduced-motion.
export function Reveal({ children, delay = 0, ...rest }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <motion.div {...rest}>{children}</motion.div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
