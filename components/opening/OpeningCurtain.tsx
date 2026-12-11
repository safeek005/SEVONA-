"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { COLOR, EASE, LOADING_STAGE_MS, TIMING } from "@/lib/tokens";
import { useOpening } from "@/lib/context/OpeningContext";
import { useLenis } from "@/lib/hooks/useLenis";

interface FlightTarget {
  dx: number;
  dy: number;
  scale: number;
}

export function OpeningCurtain() {
  const { phase, reducedMotion, heroVRef, startFlight, completeIntro } = useOpening();
  const [legsConverged, setLegsConverged] = useState(false);
  const [flight, setFlight] = useState<FlightTarget | null>(null);

  const flyingVRef = useRef<HTMLDivElement>(null);
  const canSkip = useRef(false);
  const hasScheduled = useRef(false);
  const lenisRef = useLenis(reducedMotion);

  // Force top of page on initial opening so measured target coordinates match scrollY=0
  useLayoutEffect(() => {
    if (typeof window === "undefined" || phase === "ready" || reducedMotion) return;
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      window.history.scrollRestoration = prevRestoration;
    };
  }, [phase, reducedMotion]);

  // Lock smooth scrolling while the intro + flight execute
  useEffect(() => {
    if (phase !== "ready" && !reducedMotion) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [phase, reducedMotion, lenisRef]);

  // Main choreography timeline + interaction skip + safety failsafe (runs once per mount)
  useEffect(() => {
    if (reducedMotion || phase === "ready" || hasScheduled.current) return;
    hasScheduled.current = true;

    const skipTimer = setTimeout(() => {
      canSkip.current = true;
    }, 180);

    const tConverge = setTimeout(() => {
      setLegsConverged(true);
    }, TIMING.introSplitHoldMs);

    const tFly = setTimeout(() => {
      const beginFlight = () => {
        const startEl = flyingVRef.current;
        const endEl = heroVRef.current;
        if (!startEl || !endEl) {
          completeIntro();
          return;
        }
        const sRect = startEl.getBoundingClientRect();
        const eRect = endEl.getBoundingClientRect();
        if (sRect.width === 0 || eRect.width === 0) {
          completeIntro();
          return;
        }
        const dx = eRect.left + eRect.width / 2 - (sRect.left + sRect.width / 2);
        const dy = eRect.top + eRect.height / 2 - (sRect.top + sRect.height / 2);
        const scale = eRect.width / sRect.width;
        setFlight({ dx, dy, scale });
        startFlight();
      };

      if (typeof document !== "undefined" && document.fonts?.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 120)),
        ]).then(beginFlight);
      } else {
        beginFlight();
      }
    }, LOADING_STAGE_MS + TIMING.poiseBeatMs);

    // Failsafe timer if onAnimationComplete is interrupted or skipped
    const tDoneBackup = setTimeout(
      completeIntro,
      LOADING_STAGE_MS + TIMING.poiseBeatMs + TIMING.flightMs + 160
    );

    const tHardFailsafe = setTimeout(completeIntro, 2800);

    const handleSkip = () => {
      if (!canSkip.current) return;
      completeIntro();
    };

    window.addEventListener("wheel", handleSkip, { passive: true });
    window.addEventListener("touchstart", handleSkip, { passive: true });
    window.addEventListener("keydown", handleSkip);
    window.addEventListener("click", handleSkip);

    return () => {
      clearTimeout(skipTimer);
      clearTimeout(tConverge);
      clearTimeout(tFly);
      clearTimeout(tDoneBackup);
      clearTimeout(tHardFailsafe);
      window.removeEventListener("wheel", handleSkip);
      window.removeEventListener("touchstart", handleSkip);
      window.removeEventListener("keydown", handleSkip);
      window.removeEventListener("click", handleSkip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  if (phase === "ready" || reducedMotion) {
    return null;
  }

  const isFlying = phase === "flying" && flight !== null;

  return (
    <>
      <noscript>
        <style>{".sevona-opening-curtain, .sevona-opening-v-stage { display: none !important; } [data-hero-reveal='true'], .sevona-wordmark-intro * { opacity: 1 !important; filter: none !important; transform: none !important; }"}</style>
      </noscript>

      {/* Clean full-viewport white backdrop that dissolves smoothly during V flight */}
      <motion.div
        className="sevona-opening-curtain"
        role="presentation"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isFlying ? 0 : 1 }}
        transition={{
          duration: TIMING.backdropFadeMs / 1000,
          delay: isFlying ? 0.08 : 0,
          ease: "easeOut",
        }}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          zIndex: 90,
          backgroundColor: COLOR.paper,
          pointerEvents: isFlying ? "none" : "auto",
        }}
      />

      {/* Centered V construction that scales down & travels seamlessly into Hero Wordmark */}
      <div
        className="sevona-opening-v-stage"
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <motion.div
          ref={flyingVRef}
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={
            isFlying
              ? { x: flight.dx, y: flight.dy, scale: flight.scale }
              : { x: 0, y: 0, scale: 1 }
          }
          transition={
            isFlying
              ? { duration: TIMING.flightMs / 1000, ease: EASE.macro }
              : { duration: 0 }
          }
          onAnimationComplete={() => {
            if (isFlying) completeIntro();
          }}
          style={{
            width: "clamp(64px, 8.2vw, 90px)",
            aspectRatio: "105 / 100",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        >
          <svg
            viewBox="0 0 105 100"
            width="100%"
            height="100%"
            focusable="false"
            style={{ display: "block", overflow: "visible" }}
          >
            <motion.polygon
              points="0,0 24,0 52.5,100"
              fill={COLOR.ink}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              initial={{ x: -10, y: -8, rotate: -7 }}
              animate={legsConverged ? { x: 0, y: 0, rotate: 0 } : { x: -10, y: -8, rotate: -7 }}
              transition={{ duration: TIMING.constructMs / 1000, ease: EASE.reveal }}
            />
            <motion.polygon
              points="105,0 81,0 52.5,100"
              fill={COLOR.ink}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              initial={{ x: 10, y: -8, rotate: 7 }}
              animate={legsConverged ? { x: 0, y: 0, rotate: 0 } : { x: 10, y: -8, rotate: 7 }}
              transition={{ duration: TIMING.constructMs / 1000, ease: EASE.reveal }}
            />
          </svg>
        </motion.div>
      </div>
    </>
  );
}
