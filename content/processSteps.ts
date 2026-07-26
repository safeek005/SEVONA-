import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    order: 1,
    published: true,
    name: "Think",
    description: "We start by understanding the problem well enough to say no to most of the ideas it produces.",
    detail:
      "Every engagement starts before any design tool opens. We sit with the actual problem — not the feature list someone assumed would solve it — until we understand it well enough to recognize which of the obvious ideas are wrong. Most of them are. Saying no early is cheaper than saying no after something's built.",
    inPractice:
      "In practice: a week of watching how something is actually used today, or a plain conversation about what's failing and why, before a single wireframe exists.",
  },
  {
    order: 2,
    published: true,
    name: "Design",
    description: "Every decision is made twice — once for how it looks, once for how it holds up in six months.",
    detail:
      "Design here isn't a visual pass at the end. Every decision — a layout, a color, a piece of copy — gets reviewed twice: once for whether it looks right today, and once for whether it will still make sense after the fifth revision, the new stakeholder, the feature nobody planned for. Decisions that only survive the first review don't ship.",
    inPractice:
      "In practice: fewer polished mockups shown, more real conversations about what happens when the content is longer than expected, or the user is on a five-year-old phone.",
  },
  {
    order: 3,
    published: true,
    name: "Build",
    description: "Production code from day one. No throwaway prototypes pretending to be the real thing.",
    detail:
      "What gets built is what ships — not a prototype that later gets \"properly\" rebuilt, which is where most of a project's real bugs and real technical debt quietly get introduced. Production-quality code from the first commit means there's no expensive second build hiding at the end of the timeline.",
    inPractice:
      "In practice: real data, real edge cases, and real performance budgets from the first working version — not added later as a cleanup pass that never quite happens.",
  },
  {
    order: 4,
    published: true,
    name: "Refine",
    description: "The last ten percent decides whether something feels inevitable or merely finished.",
    detail:
      "The gap between \"technically done\" and \"actually good\" is almost entirely in the last ten percent — the loading state nobody specced, the error message that actually helps, the transition that makes an interface feel considered instead of assembled. This is the stage most projects cut when the deadline gets tight. We don't.",
    inPractice:
      "In practice: a dedicated pass, after everything already works, whose only job is finding the parts that merely function and making them feel intentional.",
  },
];
