"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, MotionValue } from "framer-motion";

/**
 * Tracks pointer position, normalized to roughly -1..1 per axis, and
 * returns spring-smoothed motion values so ambient layers can derive
 * a gentle, lagged parallax via `useTransform` without triggering a
 * single React re-render per mouse move.
 */
export function useMouseParallax(reducedMotion: boolean): { x: MotionValue<number>; y: MotionValue<number> } {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { damping: 30, stiffness: 60, mass: 0.6 });
  const y = useSpring(rawY, { damping: 30, stiffness: 60, mass: 0.6 });

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reducedMotion, rawX, rawY]);

  return { x, y };
}
