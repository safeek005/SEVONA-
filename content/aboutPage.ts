export interface AboutPageContent {
  eyebrow: string;
  headline: string;
  intro: string[];
  beliefStatement: string;
  philosophy: { line: string; emphasis?: boolean }[];
  closing: string;
}

/**
 * The About page tells the same story as the homepage's Story
 * sequence — the problem, the shift, the belief, the philosophy —
 * but as a page someone can actually read in one sitting, not a
 * scroll-triggered sequence they've already watched once as the
 * homepage teaser. No pin, no silence beats, no act markers.
 */
export const aboutPageContent: AboutPageContent = {
  eyebrow: "About",
  headline: "Why SEVONA exists",
  intro: [
    "Software used to be finished before it shipped. Now it ships, and finishing happens later — sometimes never. Nobody decided this on purpose; it happened one deadline at a time, as speed became the only thing anyone could measure.",
    "Craft doesn't show up on a roadmap. It doesn't have a metric. So it got cut first — quietly, then completely — until \"good enough\" stopped being an insult and became a strategy.",
    "We noticed. And we didn't agree.",
  ],
  beliefStatement:
    "SEVONA exists because we believe a product deserves the same care as a building, an instrument, a film — considered down to the pixel, the millisecond, the sentence.",
  philosophy: [
    { line: "Less noise. More clarity." },
    { line: "Less complexity. More craft.", emphasis: true },
    { line: "Less trend. More time." },
  ],
  closing:
    "That belief is easy to state and expensive to keep — on the fortieth revision, on the deadline nobody moved, on the detail no one else would have checked. We keep it anyway. Every time. What that looks like in practice is the rest of this site.",
};
