"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { COLOR, EASE, TIMING } from "@/lib/tokens";
import { OpeningPhase } from "@/lib/context/OpeningContext";
import { VGlyph } from "./VGlyph";

interface WordmarkProps {
  phase: OpeningPhase;
  reducedMotion: boolean;
  vRef?: React.RefObject<HTMLSpanElement>;
}

/**
 * The real hero SEVONA wordmark lockup:
 * - While the intro is "constructing", "SE" and "ONA" stay hidden and VGlyph
 *   holds the exact inline space (opacity: 0) with zero layout shift.
 * - As the flying V travels into place ("flying"), "SE" and "ONA" softly resolve
 *   around the landing position.
 * - The instant flight settles ("ready"), VGlyph flips visible cleanly on the
 *   exact pixel coordinates with zero jump or duplicate mark.
 */
export const Wordmark = forwardRef<HTMLDivElement, WordmarkProps>(function Wordmark(
  { phase, reducedMotion, vRef },
  ref
) {
  const lettersSettled = reducedMotion || phase === "flying" || phase === "ready";
  const vVisible = reducedMotion || phase === "ready";

  const letterTransition = reducedMotion
    ? { duration: 0 }
    : phase === "flying"
      ? {
          duration: TIMING.wordmarkResolveMs / 1000,
          delay: TIMING.wordmarkResolveDelayMs / 1000,
          ease: EASE.macro,
        }
      : { duration: 0 };

  return (
    <div
      ref={ref}
      className="sevona-wordmark-intro"
      aria-label="SEVONA"
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
        fontWeight: 655,
        letterSpacing: "-0.015em",
        color: COLOR.ink,
        lineHeight: 1,
        minHeight: "1em",
      }}
    >
      <motion.span
        initial={false}
        animate={{
          opacity: lettersSettled ? 1 : 0,
          filter: lettersSettled ? "blur(0px)" : "blur(6px)",
        }}
        transition={letterTransition}
      >
        SE
      </motion.span>
      <VGlyph ref={vRef} visible={vVisible} />
      <motion.span
        initial={false}
        animate={{
          opacity: lettersSettled ? 1 : 0,
          filter: lettersSettled ? "blur(0px)" : "blur(6px)",
        }}
        transition={letterTransition}
      >
        ONA
      </motion.span>
    </div>
  );
});
