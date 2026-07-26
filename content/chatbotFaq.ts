export interface ChatTopic {
  id: string;
  label: string;
  reply: string[];
  /** Optional link shown as a small pill under the reply */
  link?: { label: string; href: string };
}

/**
 * Every fact here is already stated elsewhere on the site — this is
 * a rule-based FAQ, not a model, and it should never assert anything
 * the rest of the site doesn't already commit to. Notably absent on
 * purpose: current availability, specific pricing, and specific
 * turnaround times. None of those are stable facts I can hardcode
 * without risking becoming false the moment they change — the site
 * doesn't commit to numbers anywhere else, and this shouldn't either.
 */
export const CHAT_TOPICS: ChatTopic[] = [
  {
    id: "services",
    label: "What services do you offer?",
    reply: [
      "We design and build modern digital products from concept to launch. Our work spans UI/UX design, websites, web applications, e-commerce experiences, dashboards, AI-powered interfaces, and custom development. Every solution is tailored to solve real business problems while delivering a refined user experience..",
    ],
    link: { label: "See the full breakdown", href: "/services" },
  },
  {
    id: "process",
    label: "How do you work?",
    reply: [
      "Every project begins with understanding the problem before designing the solution. We start with discovery and strategy, move into user experience and interface design, build scalable solutions, and refine every detail before launch. Throughout the process, we keep communication transparent and every decision intentional.",
    ],
    link: { label: "Walk through the process", href: "/process" },
  },
  {
    id: "projects",
    label: "Can I see some work?",
    reply: ["Absolutely. Every project featured in our portfolio is real work, documented honestly from the initial challenge to the final outcome. Our case studies showcase the thinking behind each decision, the trade-offs we made, and the lessons learned throughout the process."],
    link: { label: "View the work", href: "/projects" },
  },
  {
    id: "contact",
    label: "How do I get in touch?",
    reply: [
      "Easiest path is the contact page — either answer one question about what you're building, or use the structured quote form if you already know the shape of the project.",
      "Direct: Safeek.dev@gmail.com, or WhatsApp at +91 63816 68812.",
    ],
    link: { label: "Go to Contact", href: "/contact" },
  },
  {
    id: "quote",
    label: "How much does a project cost?",
    reply: [
      "That depends entirely on scope, so there's no honest number to give here. The quote form asks for a budget range if you have one in mind, but it's optional — the real answer comes after a short conversation about what you're actually building.",
    ],
    link: { label: "Request a quote", href: "/contact" },
  },
];

export const CHAT_GREETING = "Hi — I can answer a few quick questions about SEVONA. What would you like to know?";
export const CHAT_FALLBACK_PROMPT =
  "I don't have a scripted answer for that. Want to leave your name and email? I'll pass your question along directly and you'll hear back personally — not from a bot.";
