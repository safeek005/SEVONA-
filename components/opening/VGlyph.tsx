"use client";

import { motion } from "framer-motion";
import { COLOR, EASE, TIMING } from "@/lib/tokens";

interface VGlyphProps {
  /** True once construction should be locked (legs at rest, true point). */
  active: boolean;
  reducedMotion: boolean;
}

/**
 * The only constructed letterform in the identity. Two triangular
 * legs, 105:100, meeting at a true point.
 *
 * It is never faded in and never drawn. While the word is held as
 * "SE ONA", the V is not in the room at all — opacity has no
 * transition, so its presence is instant, not a fade. The instant
 * construction begins, the legs are simply present, already split
 * apart, and only their POSITION animates to the locked point.
 */
export function VGlyph({ active, reducedMotion }: VGlyphProps) {
  const positionTransition = reducedMotion
    ? { duration: 0 }
    : { duration: TIMING.constructMs / 1000, ease: EASE.reveal };

  const legTransition = {
    x: positionTransition,
    y: positionTransition,
    rotate: positionTransition,
    opacity: { duration: 0 }, // presence is instant — only position animates
  };

  return (
    <svg
      viewBox="0 0 105 100"
      width="0.92em"
      height="0.9em"
      aria-hidden="true"
      focusable="false"
      style={{ display: "inline-block", verticalAlign: "-0.03em", overflow: "visible", flexShrink: 0 }}
    >
      <motion.polygon
        points="0,0 24,0 52.5,100"
        fill={COLOR.ink}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={active ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: -7, y: -6, rotate: -5, opacity: 0 }}
        transition={legTransition}
      />
      <motion.polygon
        points="105,0 81,0 52.5,100"
        fill={COLOR.ink}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={active ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: 7, y: -6, rotate: 5, opacity: 0 }}
        transition={legTransition}
      />
    </svg>
  );
}
