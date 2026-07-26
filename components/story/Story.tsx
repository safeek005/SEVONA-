"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { StoryBeat } from "@/types";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface StoryProps {
  beats: StoryBeat[];
}

export function Story({ beats }: StoryProps) {
  return (
    <section id="about" style={{ backgroundColor: COLOR.paper }}>
      {beats.map((beat, i) => {
        switch (beat.type) {
          case "act":
            return <ActMarker key={i} number={beat.number} title={beat.title} />;
          case "line":
            return (
              <Scene key={i} size={beat.size} align={beat.align} muted={beat.muted} durationMs={beat.durationMs}>
                {beat.text}
              </Scene>
            );
          case "silence":
            return <div key={i} aria-hidden="true" style={{ height: beat.height }} />;
          case "pin":
            return <BeliefPin key={i}>{beat.text}</BeliefPin>;
          case "philosophyTriplet":
            return <PhilosophyLines key={i} lines={beat.lines} emphasisIndex={beat.emphasisIndex} />;
          default:
            return null;
        }
      })}
    </section>
  );
}

function ActMarker({ number, title }: { number: string; title: string }) {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ paddingTop: 96, paddingBottom: 4 }}>
      <Reveal>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.signal, fontVariantNumeric: "tabular-nums" }}>{number}</span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: COLOR.graphite }}>
            {title}
          </span>
        </div>
      </Reveal>
    </div>
  );
}

const SCENE_SIZE = {
  sm: { fontSize: "clamp(1.2rem, 2.8vw, 1.6rem)", fontWeight: 560 },
  md: { fontSize: "clamp(1.55rem, 3.8vw, 2.35rem)", fontWeight: 620 },
  lg: { fontSize: "clamp(1.85rem, 4.6vw, 2.9rem)", fontWeight: 655 },
};

function Scene({
  children, size = "md", align = "left", muted = false, durationMs,
}: { children: React.ReactNode; size?: "sm" | "md" | "lg"; align?: "left" | "center"; muted?: boolean; durationMs?: number }) {
  const s = SCENE_SIZE[size];
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ paddingTop: 28, paddingBottom: 28, textAlign: align }}>
      <Reveal durationMs={durationMs}>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: s.fontSize,
            fontWeight: s.fontWeight,
            letterSpacing: "-0.01em",
            lineHeight: 1.4,
            color: muted ? COLOR.graphite : COLOR.ink,
            margin: 0,
            maxWidth: align === "center" ? 640 : 700,
            marginLeft: align === "center" ? "auto" : 0,
            marginRight: align === "center" ? "auto" : 0,
          }}
        >
          {children}
        </p>
      </Reveal>
    </div>
  );
}

/**
 * The site's first pinned moment. Holds center-frame across a tall
 * scroll region, then releases — used exactly once here (a second,
 * final use appears in the Capabilities automation chapter; nowhere
 * else, per the established pin budget).
 */
function BeliefPin({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.72, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.72, 1], [0.95, 1, 1, 0.97]);
  const blur = useTransform(scrollYProgress, [0, 0.22, 0.72, 1], [8, 0, 0, 5]);

  const textStyle: React.CSSProperties = {
    fontFamily: "var(--font-sans)",
    fontSize: "clamp(2rem, 5.2vw, 3.8rem)",
    fontWeight: 655,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
    color: COLOR.ink,
    margin: 0,
    textAlign: "center",
  };

  if (reducedMotion) {
    return (
      <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <p style={textStyle}>{children}</p>
      </div>
    );
  }

  return (
    <div ref={ref} style={{ position: "relative", height: "220vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.p
          className="max-w-3xl px-6 md:px-10"
          style={{ ...textStyle, opacity, scale, filter: useTransform(blur, (b) => `blur(${b}px)`) }}
        >
          {children}
        </motion.p>
      </div>
    </div>
  );
}

function PhilosophyLines({ lines, emphasisIndex }: { lines: string[]; emphasisIndex: number }) {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ paddingTop: 12, paddingBottom: 12 }}>
      {lines.map((line, i) => (
        <Reveal key={line} delay={i * 130}>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
              fontWeight: 620,
              color: i === emphasisIndex ? COLOR.ink : COLOR.graphite,
              letterSpacing: "-0.01em",
              margin: "0 0 12px 0",
              lineHeight: 1.25,
            }}
          >
            {line}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
