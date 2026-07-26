import { Capability } from "@/types";

export const capabilities: Capability[] = [
  {
    slug: "interfaces",
    order: 1,
    published: true,
    title: "Design the Parts No One Notices",
    subhead: "Interfaces, considered down to the state nobody asked about.",
    why:
      "Most interface problems aren't visible until they're wrong — a hitch in a transition, a label that almost makes sense, a state that loads half a second too long. Nobody files a ticket for \"this felt slightly off.\" They just trust the product a little less.",
    problem:
      "The gap between it works and it feels considered — the part of a brief that never makes it into a requirements doc, and the entire reason some products feel expensive and others just feel finished.",
    approach:
      "Every interface decision gets reviewed twice — once for function, once for how it will feel the four-hundredth time someone uses it, not just the first.",
    clientExperience:
      "Fewer options presented, not more — because most of the exploring happens before anyone outside SEVONA sees a screen. What they see has already survived several rounds of being wrong.",
    timelessness:
      "Interface trends turn over every few years. Attention to how something actually behaves under real use doesn't — it's the difference between a product that ages and one that just gets old.",
    visualMotif: "A handful of thin hairline guides, slightly out of alignment, that slowly drift into perfect register as the chapter scrolls into view.",
  },
  {
    slug: "intelligence",
    order: 2,
    published: true,
    title: "Apply Intelligence Where It's Earned",
    subhead:
      "Most requests for AI aren't requests for intelligence. They're requests for less friction. Sometimes those are the same thing. Usually they aren't.",
    why:
      "\"AI-powered\" has become a decoration companies add whether or not it does anything. The fastest way to make a product worse is to give it intelligence nobody asked for.",
    problem:
      "Knowing where automation genuinely helps a person decide or think faster — versus where it just adds another layer between someone and the thing they're trying to do.",
    approach:
      "The first deliverable on most AI engagements is a short list of places not to use it. What's left earns its place through evidence, not enthusiasm.",
    clientExperience:
      "Fewer features than a typical AI vendor would pitch, and considerably more confidence that the ones that ship actually improve something.",
    timelessness:
      "Models will keep changing. The judgment about when intelligence should stay invisible and when it should speak doesn't expire with the next release.",
    visualMotif: "A sparse field of small nodes, mostly still — exactly one connection quietly forms as the reader reaches the approach paragraph.",
  },
  {
    slug: "automation",
    order: 3,
    published: true,
    title: "Remove the Work No One Should Do",
    subhead: "Most operational pain isn't a missing feature.",
    why:
      "Most operational pain isn't a missing feature. It's a person doing something twice, manually, that a system already knows how to do once.",
    problem:
      "The unglamorous, repeated, easy-to-overlook tasks that quietly consume a team's attention and never make it onto a strategy slide.",
    approach:
      "Engagements usually start by watching how a team actually works for a few days before proposing anything — not asking what they want automated, but noticing what they've stopped noticing.",
    clientExperience:
      "A shorter list of manual steps at the end of most weeks — and, less obviously but more importantly, fewer moments where someone has to remember to do something instead of the system remembering for them.",
    timelessness:
      "The tools for automating a task will keep changing. The discipline of noticing what shouldn't require a person at all isn't tied to any tool — and it's the part that actually compounds.",
    visualMotif: "A vertical column of eight small tick-marks beside a pinned headline, quietly losing marks as the visitor scrolls: eight becomes five becomes two.",
  },
  {
    slug: "full-stack",
    order: 4,
    published: true,
    title: "Build the Whole Product, Not Just the Interface",
    subhead: "A beautiful interface sitting on a fragile system is still a fragile product.",
    why:
      "A beautiful interface sitting on a fragile system is still a fragile product. Most agencies stop exactly at the boundary where that fragility begins.",
    problem:
      "The handoff gap — the point where a design team finishes and an engineering team, often a different one, often a different company, has to guess at what was intended.",
    approach:
      "The people who shape how a product looks stay in the room for how it's built, so nothing gets simplified for the sake of a handoff document. Not full-stack as a sales term — structural: fewer places for intention to get lost.",
    clientExperience:
      "One relationship instead of several vendors to coordinate, and a product where the usually-invisible parts — data, permissions, what happens when something fails — were considered from the start instead of patched in later.",
    timelessness:
      "Interfaces will keep changing shape. A system built on a clear, honest structure underneath keeps being useful long after its surface has been redesigned twice.",
    visualMotif: "Three to four thin horizontal planes, labeled in mono caps, that begin slightly apart and draw together into one flush, aligned stack.",
  },
];
