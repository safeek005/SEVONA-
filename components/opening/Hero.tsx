"use client";

import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { COLOR, EASE, TIMING, Stage } from "@/lib/tokens";
import { HeroContent } from "@/types";
import { Wordmark } from "./Wordmark";
import { useMouseParallax } from "@/lib/hooks/useMouseParallax";
import { useHeroScrollProgress } from "@/lib/hooks/useHeroScrollProgress";

interface HeroProps {
  stage: Stage;
  subStage: number; // 0 none, 1 eyebrow, 2 headline, 3 lead, 4 cta, 5 nav-ready
  envVisible: boolean;
  reducedMotion: boolean;
  /** All copy in this section — Hero renders it, it never writes it. */
  content: HeroContent;
}

const fadeUp = (visible: boolean, reducedMotion: boolean, durationMs = 700) => ({
  animate: { opacity: visible ? 1 : 0, y: visible ? 0 : 10 },
  transition: reducedMotion ? { duration: 0 } : { duration: durationMs / 1000, ease: EASE.macro },
});

export function Hero({ stage, subStage, envVisible, reducedMotion, content }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const mouse = useMouseParallax(reducedMotion);
  const isReady = stage === "ready";
  const { scale, y: liftY, opacity: liftOpacity } = useHeroScrollProgress(heroRef, isReady);

  const layerFarX = useTransform(mouse.x, (v) => v * 4);
  const layerFarY = useTransform(mouse.y, (v) => v * 3);
  const heroLightX = useTransform(mouse.x, (v) => v * 8);
  const heroLightY = useTransform(mouse.y, (v) => v * 6);

  const envTransition = reducedMotion
    ? { duration: 0 }
    : { duration: TIMING.atmosphereFadeMs / 1000, ease: EASE.macro };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* The environment is the first thing to appear — light, not
          text — then holds, alive but unchanging, through the
          silence that follows. Two layers only. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: envVisible ? 1 : 0 }}
        transition={envTransition}
        style={{ x: layerFarX, y: layerFarY }}
      >
        <div className="sevona-layer-far" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: envVisible ? 1 : 0 }}
        transition={envTransition}
        style={{ x: heroLightX, y: heroLightY }}
      >
        <div className="sevona-hero-light" />
      </motion.div>

      <motion.div
        className="relative flex flex-col items-center text-center px-6"
        style={{ scale, y: liftY, opacity: liftOpacity }}
      >
        <Wordmark stage={stage} reducedMotion={reducedMotion} />

        {isReady && (
          <>
            <motion.p
              {...fadeUp(subStage >= 1, reducedMotion)}
              className="flex items-center gap-2"
              style={{
                marginTop: 28,
                fontFamily: "var(--font-sans)",
                fontWeight: 680,
                fontSize: 13,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: COLOR.graphite,
              }}
            >
              <span
                aria-hidden="true"
                className="inline-block rounded-full"
                style={{ width: 6, height: 6, backgroundColor: COLOR.signal }}
              />
              {content.eyebrow}
            </motion.p>

            <motion.h1
              {...fadeUp(subStage >= 2, reducedMotion)}
              style={{
                marginTop: 20,
                maxWidth: 780,
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(1.9rem, 4.6vw, 3.4rem)",
                fontWeight: 655,
                letterSpacing: "-0.01em",
                color: COLOR.ink,
                lineHeight: 1.22,
              }}
            >
              {content.headline}
            </motion.h1>

            <motion.p
              {...fadeUp(subStage >= 3, reducedMotion)}
              style={{
                marginTop: 20,
                maxWidth: 520,
                fontFamily: "var(--font-sans)",
                fontWeight: 440,
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                lineHeight: 1.6,
                color: COLOR.graphite,
              }}
            >
              {content.lead}
            </motion.p>

            <motion.div {...fadeUp(subStage >= 4, reducedMotion, 600)} style={{ marginTop: 48 }}>
              <a href={content.cta.href} className="sevona-btn">
                {content.cta.label}
              </a>
            </motion.div>
          </>
        )}
      </motion.div>
    </section>
  );
}
