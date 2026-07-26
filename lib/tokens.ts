/**
 * SEVONA — Design tokens
 *
 * Source of truth: the locked SEVONA identity system + the four
 * approved design documents (Opening, Story, Capabilities, Case
 * Studies). Nothing in this file is a new decision — every value
 * here already existed in the design phase and is being carried
 * over verbatim.
 *
 * Do not add tokens speculatively. If a future section needs a
 * value that isn't here, that's a sign the design doc for that
 * section should be checked again before inventing one.
 */

export const COLOR = {
  ink: "#141311",
  paper: "#FCFCFB",
  paperDeep: "#F3F3F0",
  graphite: "#6B6862",
  reverse: "#FAF9F6",
  signal: "#2E43E0",
  signalDark: "#5468FF", // dark-mode signal, boosted 8% lightness per spec
  border: "rgba(20,19,17,0.08)",
  borderDark: "rgba(250,249,246,0.1)",
} as const;

// Framer Motion accepts cubic-bezier eases as 4-tuples. These are the
// same curves used as CSS strings during the design/prototype phase —
// only the representation changed, not the values.
export const EASE = {
  /** Page transitions, entrances. */
  macro: [0.16, 0.84, 0.44, 1] as [number, number, number, number],
  /** Hover, dropdown, tab switch. */
  standard: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
  /** Button press, toggle. */
  micro: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
  /** The V's construction and the letters' resolve — reserved for
   *  the wordmark only, per the identity system. Never reused as a
   *  generic UI easing. */
  reveal: "easeOut" as const,
} as const;

// Motion timing — the opening sequence's choreography, in ms.
export const TIMING = {
  atmosphereFadeMs: 900, // the environment is the first thing to appear
  silenceMs: 600, // pure stillness once the atmosphere is present, before any text
  lettersFadeMs: 900, // "SE ONA" resolving calmly into focus
  holdMs: 1400, // deliberate pause on the incomplete word — the tension beat
  constructMs: 1100, // the V's legs converging to a locked point — the climax
  settleMs: 1000, // roughly one second of pure stillness after the word completes
} as const;

export const LOADING_STAGE_MS =
  TIMING.atmosphereFadeMs + TIMING.silenceMs + TIMING.lettersFadeMs + TIMING.holdMs;

// Font stand-ins: Inter and JetBrains Mono are both true variable
// fonts, so fractional weights (655 / 680 / 620 / 560) render as
// real interpolated cuts, not rounded stock weights — the closest
// open approximation of "weight on a dial, not a switch" until the
// licensed Sevona Sans / Sevona Mono files are dropped in via
// next/font/local.
export const FONT_WEIGHT = {
  display: 655, // hero / display, 72px+
  heading: 620, // section headings, body-adjacent lockups
  nav: 680, // navigation / small UI, 14–20px
  signature: 560, // lowercase / signature contexts
  body: 440,
} as const;

export type Stage = "loading" | "constructing" | "settling" | "ready";
