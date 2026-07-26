"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from "framer-motion";
import { Capability } from "@/types";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";
import { InterfacesMockup } from "./mockups/InterfacesMockup";
import { IntelligenceMockup } from "./mockups/IntelligenceMockup";
import { FullStackMockup } from "./mockups/FullStackMockup";

interface CapabilitiesProps {
  chapters: Capability[];
}

/**
 * Custom, on-brand product mockups — fictional interfaces built the
 * same way the hero's CodeMockup is: realistic-looking, entirely
 * constructed, never a screenshot. "Apply Intelligence Where It's
 * Earned" doesn't have a literal AI project to draw from, so its
 * mockup is invented rather than borrowed from an unrelated real
 * project. Automation (the pinned tick-mark chapter) has no entry
 * here — that chapter's own interactive device already is its
 * visual, and doesn't need a second one beside it.
 */
const SERVICE_MOCKUP: Record<string, React.ComponentType> = {
  interfaces: InterfacesMockup,
  intelligence: IntelligenceMockup,
  "full-stack": FullStackMockup,
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
const REVERSE_MUTED = "rgba(250,249,246,0.62)";
const REVERSE_BORDER = "rgba(250,249,246,0.14)";

/**
 * The Services page — backgrounds alternate white/black chapter by
 * chapter as you scroll down the page itself (not one flat color for
 * the whole page). Chapter parity drives both the dark/light flip
 * and the existing alternating left/right layout, so the two rhythms
 * reinforce each other rather than running independently.
 */
export function Capabilities({ chapters }: CapabilitiesProps) {
  return (
    <section id="capabilities">
      <div style={{ backgroundColor: COLOR.paper }}>
        <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ paddingTop: 140, paddingBottom: 40 }}>
          <Reveal>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(1.2rem,2.8vw,1.6rem)", fontWeight: 560, color: COLOR.graphite, margin: 0 }}>
              Four kinds of problems. The same standard applied to all of them.
            </p>
          </Reveal>
        </div>
      </div>

      {chapters.map((chapter, i) =>
        chapter.slug === "automation" ? (
          <AutomationChapter key={chapter.slug} chapter={chapter} numeral={ROMAN[i]} dark={i % 2 === 0} />
        ) : (
          <StandardChapter key={chapter.slug} chapter={chapter} numeral={ROMAN[i]} reversed={i % 2 === 1} dark={i % 2 === 0} />
        )
      )}
    </section>
  );
}

function ChapterNumeral({ numeral, title, dark }: { numeral: string; title: string; dark: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 8 }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.signal }}>{numeral}</span>
      <span
        style={{
          fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase",
          color: dark ? REVERSE_MUTED : COLOR.graphite,
        }}
      >
        {title}
      </span>
    </div>
  );
}

function ChapterMotif({ slug }: { slug: string }) {
  const Mockup = SERVICE_MOCKUP[slug];
  if (!Mockup) return null;
  return (
    <div style={{ width: "100%", fontSize: 0, boxShadow: "0 24px 60px rgba(0,0,0,0.28)" }}>
      <Mockup />
    </div>
  );
}

function StandardChapter({ chapter, numeral, reversed, dark }: { chapter: Capability; numeral: string; reversed: boolean; dark: boolean }) {
  const ink = dark ? COLOR.reverse : COLOR.ink;
  const muted = dark ? REVERSE_MUTED : COLOR.graphite;
  const border = dark ? REVERSE_BORDER : COLOR.border;

  const textCol = (
    <div>
      <ChapterNumeral numeral={numeral} title={chapter.title} dark={dark} />
      <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.6rem,3.6vw,2.4rem)", color: ink, letterSpacing: "-0.01em", margin: "0 0 12px 0" }}>
        {chapter.title}
      </h3>
      <p style={{ fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 16, color: muted, marginBottom: 20 }}>{chapter.subhead}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 15, color: ink, margin: 0 }}>{chapter.why}</p>
        <p style={{ fontSize: 15, color: muted, margin: 0 }}>{chapter.approach}</p>
        <p style={{ fontSize: 15, color: muted, margin: 0 }}>{chapter.clientExperience}</p>
        <p style={{ fontSize: 15, color: muted, margin: 0, fontStyle: "italic" }}>{chapter.timelessness}</p>
      </div>
    </div>
  );

  const visualCol = (
    <div style={{ border: `1px solid ${border}`, overflow: "hidden" }}>
      <ChapterMotif slug={chapter.slug} />
    </div>
  );

  return (
    <div id={chapter.slug} style={{ backgroundColor: dark ? COLOR.ink : COLOR.paper, scrollMarginTop: 74 }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>{reversed ? visualCol : textCol}</Reveal>
          <Reveal delay={120}>{reversed ? textCol : visualCol}</Reveal>
        </div>
      </div>
    </div>
  );
}

function AutomationChapter({ chapter, numeral, dark }: { chapter: Capability; numeral: string; dark: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const marksRemaining = useTransform(scrollYProgress, [0, 1], [8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  const ink = dark ? COLOR.reverse : COLOR.ink;
  const muted = dark ? REVERSE_MUTED : COLOR.graphite;
  const tickColor = dark ? "rgba(250,249,246,0.55)" : COLOR.graphite;

  const body = (
    <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 40, paddingBottom: 96, textAlign: "center" }}>
      <ChapterNumeral numeral={numeral} title={chapter.title} dark={dark} />
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24, textAlign: "left" }}>
        <p style={{ fontSize: 15, color: ink, margin: 0 }}>{chapter.why}</p>
        <p style={{ fontSize: 15, color: muted, margin: 0 }}>{chapter.approach}</p>
        <p style={{ fontSize: 15, color: muted, margin: 0 }}>{chapter.clientExperience}</p>
        <p style={{ fontSize: 15, color: muted, margin: 0, fontStyle: "italic" }}>{chapter.timelessness}</p>
      </div>
    </div>
  );

  if (reducedMotion) {
    return (
      <div id={chapter.slug} style={{ backgroundColor: dark ? COLOR.ink : COLOR.paper, scrollMarginTop: 74 }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 96, paddingBottom: 40, textAlign: "center" }}>
          <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.8rem,4.4vw,2.8rem)", color: ink }}>{chapter.title}</h3>
        </div>
        {body}
      </div>
    );
  }

  return (
    <div id={chapter.slug} style={{ backgroundColor: dark ? COLOR.ink : COLOR.paper, scrollMarginTop: 74 }}>
      <div ref={ref} style={{ position: "relative", height: "200vh" }}>
        <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
          <motion.h3
            style={{
              fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.8rem,4.4vw,2.8rem)",
              color: ink, textAlign: "center", maxWidth: 640, padding: "0 24px", opacity,
            }}
          >
            {chapter.title}
          </motion.h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Array.from({ length: 8 }).map((_, idx) => (
              <TickMark key={idx} index={idx} marksRemaining={marksRemaining} color={tickColor} />
            ))}
          </div>
        </div>
      </div>
      {body}
    </div>
  );
}

function TickMark({ index, marksRemaining, color }: { index: number; marksRemaining: MotionValue<number>; color: string }) {
  const opacity = useTransform(marksRemaining, (n) => (index < n ? 1 : 0));
  return <motion.div style={{ width: 40, height: 2, backgroundColor: color, opacity }} />;
}
