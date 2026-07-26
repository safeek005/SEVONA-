"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EASE } from "@/lib/tokens";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * A 450ms fade + 12px settle on route change — the same macro easing
 * used for the opening sequence's entrances, nothing louder. No
 * slide, no wipe, no mask reveal: on a monochrome, restrained site,
 * anything more assertive than this competes with the content
 * instead of framing it.
 *
 * The homepage is keyed as a constant ("home"), not by pathname —
 * that's deliberate. OpeningExperience lives inside `children` on
 * that route, and if it keyed on pathname like everything else, it
 * would fully remount (and replay its several-second cinematic
 * intro) every single time someone clicked back to "/" mid-session.
 * A stable key keeps that component instance — and its "already
 * played" state — alive across repeat visits, while every other
 * route still gets a fresh transition on every navigation.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const key = pathname === "/" ? "home" : pathname;

  if (reducedMotion) return <>{children}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={key}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: EASE.macro }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
