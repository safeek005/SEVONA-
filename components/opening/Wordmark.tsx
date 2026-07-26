"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { COLOR, EASE, TIMING, Stage } from "@/lib/tokens";
import { VGlyph } from "./VGlyph";

interface WordmarkProps {
  stage: Stage;
  reducedMotion: boolean;
}

/**
 * The wordmark. "SE" and "ONA" are legible and calm almost
 * immediately — the word never looks unresolved. Only the reserved
 * gap between them, sized to the V and no wider, hints that
 * something is missing, and only the V's own construction is the
 * event.
 *
 * One element for the entire sequence — this is never swapped out
 * for a different "hero mark" afterward. It simply keeps existing,
 * settled, as the hero content grows in around it.
 */
export function Wordmark({ stage, reducedMotion }: WordmarkProps) {
  const [lettersVisible, setLettersVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setLettersVisible(true);
      return;
    }
    const t = setTimeout(() => setLettersVisible(true), TIMING.atmosphereFadeMs + TIMING.silenceMs);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  const vActive = reducedMotion || stage !== "loading";

  const letterTransition = reducedMotion
    ? { duration: 0 }
    : { duration: TIMING.lettersFadeMs / 1000, ease: EASE.reveal };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        justifyContent: "center",
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(3.25rem, 12vw, 9rem)",
        fontWeight: 655,
        letterSpacing: "-0.01em",
        color: COLOR.ink,
        lineHeight: 1,
      }}
    >
      <motion.span
        animate={{ opacity: lettersVisible ? 1 : 0, filter: lettersVisible ? "blur(0px)" : "blur(10px)" }}
        transition={letterTransition}
      >
        SE
      </motion.span>
      <VGlyph active={vActive} reducedMotion={reducedMotion} />
      <motion.span
        animate={{ opacity: lettersVisible ? 1 : 0, filter: lettersVisible ? "blur(0px)" : "blur(10px)" }}
        transition={letterTransition}
      >
        ONA
      </motion.span>
    </div>
  );
}
