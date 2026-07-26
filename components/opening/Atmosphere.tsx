"use client";

import { motion } from "framer-motion";
import { EASE, TIMING } from "@/lib/tokens";

interface AtmosphereProps {
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Fixed, page-wide off-white environment. Blends Paper / Paper Deep
 * with an almost-invisible radial gradient that drifts position over
 * ~100s — slow enough to register as "tactile" rather than
 * "animated." Fades in as its own beat, before any text appears.
 */
export function Atmosphere({ active, reducedMotion }: AtmosphereProps) {
  return (
    <motion.div
      aria-hidden="true"
      className="sevona-atmosphere"
      animate={{ opacity: active ? 1 : 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: TIMING.atmosphereFadeMs / 1000, ease: EASE.macro }}
    />
  );
}
