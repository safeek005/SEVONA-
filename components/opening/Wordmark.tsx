"use client";

import { motion } from "framer-motion";
import { COLOR, EASE, TIMING, Stage } from "@/lib/tokens";
import { VGlyph } from "./VGlyph";

interface WordmarkProps {
  stage: Stage;
  reducedMotion: boolean;
}

/**
 * Recognizable SEVONA wordmark lockup with the signature V-construction.
 */
export function Wordmark({ stage, reducedMotion }: WordmarkProps) {
  const vActive = reducedMotion || stage !== "loading";

  const letterTransition = reducedMotion
    ? { duration: 0 }
    : { duration: TIMING.lettersFadeMs / 1000, ease: EASE.reveal };

  return (
    <div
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
      }}
    >
      <motion.span initial={false} animate={{ opacity: 1 }} transition={letterTransition}>
        SE
      </motion.span>
      <VGlyph active={vActive} reducedMotion={reducedMotion} />
      <motion.span initial={false} animate={{ opacity: 1 }} transition={letterTransition}>
        ONA
      </motion.span>
    </div>
  );
}
