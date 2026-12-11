"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EASE } from "@/lib/tokens";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Lightweight 220ms fade-in on route change. Avoids blocking mode="wait"
 * delays so mobile and desktop route transitions feel immediate.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const key = pathname === "/" ? "home" : pathname;

  if (reducedMotion || pathname === "/") return <>{children}</>;

  return (
    <motion.div
      key={key}
      initial={{ opacity: 0.92, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: EASE.macro }}
    >
      {children}
    </motion.div>
  );
}
