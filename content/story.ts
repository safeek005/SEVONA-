import { StoryBeat } from "@/types";

export const storyBeats: StoryBeat[] = [
  { type: "act", number: "01", title: "The Problem" },
  { type: "line", size: "md", text: "Software used to be finished before it shipped." },
  { type: "line", size: "md", text: "Now it ships — and finishing happens later. Sometimes never." },
  { type: "silence", height: 88 },
  { type: "line", size: "sm", muted: true, text: "Nobody decided this on purpose." },
  { type: "line", size: "sm", muted: true, text: "It happened one deadline at a time." },

  { type: "act", number: "02", title: "The Shift" },
  { type: "line", size: "md", text: "Speed became the only thing anyone could measure." },
  { type: "line", size: "sm", muted: true, text: "So speed became the goal." },
  { type: "line", size: "md", text: "Craft doesn't show up on a roadmap. It doesn't have a metric." },
  { type: "line", size: "md", text: "It got cut first — quietly, then completely." },
  {
    type: "line",
    size: "lg",
    durationMs: 1100,
    text: '"Good enough" stopped being an insult. It became a strategy.',
  },
  { type: "silence", height: 120 },

  { type: "act", number: "03", title: "The Belief" },
  { type: "line", size: "sm", muted: true, text: "We noticed." },
  { type: "line", size: "sm", muted: true, text: "And we didn't agree." },
  {
    type: "pin",
    text: "SEVONA exists because we believe a product deserves the same care as a building, an instrument, a film — considered down to the pixel, the millisecond, the sentence.",
  },

  { type: "act", number: "04", title: "The Philosophy" },
  { type: "line", size: "sm", muted: true, text: "That belief holds three shapes." },
  {
    type: "philosophyTriplet",
    emphasisIndex: 1,
    lines: ["Less noise. More clarity.", "Less complexity. More craft.", "Less trend. More time."],
  },
  { type: "silence", height: 88 },

  { type: "act", number: "05", title: "The Process" },
  { type: "line", size: "md", text: "A belief is easy to say." },
  {
    type: "line",
    size: "md",
    text: "It's expensive to keep — on the fortieth revision, on the deadline nobody moved, on the detail no one else would have checked.",
  },
  { type: "line", size: "lg", durationMs: 1100, text: "We keep it anyway. Every time." },
  { type: "silence", height: 120 },

  { type: "act", number: "06", title: "The Invitation" },
  {
    type: "line",
    size: "md",
    text: "None of this is a promise. It's a habit — the same one, applied to every product we touch.",
  },
  { type: "line", size: "sm", align: "center", muted: true, durationMs: 1100, text: "What that looks like, in practice —" },
];
