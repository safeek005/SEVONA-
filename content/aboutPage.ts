export interface AboutPageContent {
  eyebrow: string;
  headline: string;
  intro: string[];
  beliefStatement: string;
  philosophy: { line: string; emphasis?: boolean }[];
  closing: string;
}

export const aboutPageContent: AboutPageContent = {
  eyebrow: "About SEVONA",
  headline: "Websites built with clarity, speed, and care.",
  intro: [
    "Most businesses don't need a complicated agency pitch or a bloated website packed with effects that slow down a phone screen. They need a site that explains clearly what they do, shows real proof of their work, and makes it effortless for a visitor to get in touch or buy.",
    "Too often, websites get built backwards—templates picked before the offer is clear, heavy animations added to hide weak structure, and mobile usability treated as an afterthought.",
    "SEVONA works the other way around.",
  ],
  beliefStatement:
    "Every website we design and build—whether a five-page business site, an online store, a creative portfolio, or a custom web experience—is shaped around how a real visitor reads, taps, and decides.",
  philosophy: [
    { line: "Less noise. More clarity." },
    { line: "Less clutter. More craft.", emphasis: true },
    { line: "Less bloat. More speed." },
  ],
  closing:
    "When a website feels calm, loads quickly on mobile data, and puts the right action in front of the right person, it quietly does its job every single day.",
};
