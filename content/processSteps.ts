import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    order: 1,
    published: true,
    name: "Talk & Clarify",
    description:
      "We start with a straightforward WhatsApp or call to understand your business, your audience, and what the website needs to achieve.",
    detail:
      "No complicated onboarding decks or technical jargon. We look at what you offer, who your customers are, and what makes someone choose you—then decide what belongs on the site and what doesn't.",
    inPractice:
      "You get a clear outline of pages, scope, timeline, and pricing before a single pixel is designed.",
  },
  {
    order: 2,
    published: true,
    name: "Structure & Design",
    description:
      "We shape the layout, copy hierarchy, and visual direction—checked early on phone, tablet, and desktop sizes.",
    detail:
      "Every page is organized so a first-time visitor understands your offer within seconds. Rather than shrinking a desktop layout down as an afterthought, we design mobile and desktop together.",
    inPractice:
      "You review real layouts and copy early, with focused rounds of feedback so nothing feels unexpected.",
  },
  {
    order: 3,
    published: true,
    name: "Build & Optimize",
    description:
      "We build with clean, modern code, optimized images, accessible controls, and direct enquiry or checkout integrations.",
    detail:
      "Speed and usability are treated as core features, not last-minute checks. Images are compressed in modern formats, animations stay light and optional, and forms or WhatsApp links are tested end to end.",
    inPractice:
      "You receive a private staging link to click through the live site on your own phone before launch.",
  },
  {
    order: 4,
    published: true,
    name: "Launch & Support",
    description:
      "We take the site live on your domain, verify everything works cleanly, and stay available as your business grows.",
    detail:
      "A launch shouldn't feel like a cliff edge. We handle domain connection, basic SEO setup, final polish, and show you how to manage updates or product additions smoothly.",
    inPractice:
      "Need new pages, seasonal edits, or new features later? We're a WhatsApp message away.",
  },
];
