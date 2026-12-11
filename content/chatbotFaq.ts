import { contactInfo } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/tokens";

export interface ChatTopic {
  id: string;
  label: string;
  reply: string[];
  link?: { label: string; href: string; external?: boolean };
}

export const CHAT_TOPICS: ChatTopic[] = [
  {
    id: "services",
    label: "What websites do you build?",
    reply: [
      "SEVONA designs and builds business websites, online stores, portfolios, and custom web experiences—tailored for desktop, tablet, and fast mobile browsing.",
    ],
    link: { label: "Explore website types", href: "/services" },
  },
  {
    id: "process",
    label: "How does working together go?",
    reply: [
      "We keep it simple: 1) Talk & clarify on WhatsApp, 2) Structure & design for mobile and desktop, 3) Build & optimize speed, 4) Launch & support.",
    ],
    link: { label: "See our process", href: "/process" },
  },
  {
    id: "projects",
    label: "Can I see your work?",
    reply: [
      "Yes — explore client projects Voxxer Motorsports and The Magazine Co., plus our MAISON fashion demo and Frame & Forever photography demo.",
    ],
    link: { label: "View selected work", href: "/projects" },
  },
  {
    id: "contact",
    label: "How do I reach SEVONA?",
    reply: [
      `Message us directly on WhatsApp at ${contactInfo.phone} for the quickest reply, or email ${contactInfo.email}.`,
    ],
    link: { label: "Message on WhatsApp", href: buildWhatsAppUrl(), external: true },
  },
  {
    id: "quote",
    label: "How much does a website cost?",
    reply: [
      "Scope varies—a focused business website takes less time than a custom online store. Send a short message on WhatsApp and we will reply with a clear estimate.",
    ],
    link: { label: "Discuss your website", href: buildWhatsAppUrl(), external: true },
  },
];

export const CHAT_GREETING = "Quick answers about SEVONA — choose a topic below or start a WhatsApp conversation.";
export const CHAT_FALLBACK_PROMPT =
  "For specific project questions, messaging on WhatsApp is fastest — or email us directly below.";
