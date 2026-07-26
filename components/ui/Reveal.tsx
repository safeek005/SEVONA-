"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/tokens";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  durationMs?: number;
  className?: string;
}

/**
 * The one scroll-reveal mechanism used everywhere on the site outside
 * the opening sequence (which has its own, separate choreography).
 * Fade + rise, `macro` easing — matches the Story/Capabilities design
 * docs' own description of section entrances.
 */
export function Reveal({ children, delay = 0, durationMs = 900, className }: RevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
      animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
      transition={{ duration: reducedMotion ? 0 : durationMs / 1000, delay: reducedMotion ? 0 : delay / 1000, ease: EASE.macro }}
    >
      {children}
    </motion.div>
  );
}
