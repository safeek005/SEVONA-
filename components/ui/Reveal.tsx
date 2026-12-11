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

export function Reveal({ children, delay = 0, durationMs = 380, className }: RevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0.96, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.96, y: 10 }}
      transition={{
        duration: durationMs / 1000,
        delay: Math.min(delay, 160) / 1000,
        ease: EASE.macro,
      }}
    >
      {children}
    </motion.div>
  );
}
