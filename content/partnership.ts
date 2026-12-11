import { PartnershipContent } from "@/types";
import { contactInfo } from "@/data/company";

export const partnershipContent: PartnershipContent = {
  hinge: "Start with a quick conversation.",
  question: "What kind of website are you looking to build?",
  questionPlaceholder: "e.g. A business website for my clinic, an online store, or a redesign of our current site.",
  followUpQuestion: "Where should we reply?",
  optionalIntro: "Optional details — helpful if you already have them in mind.",
  timelineOptions: [
    { label: "As soon as possible", value: "asap" },
    { label: "Within 1–2 months", value: "1-2-months" },
    { label: "Just exploring", value: "exploring" },
  ],
  budgetPlaceholder: "Optional budget range",
  sendLabel: "Send enquiry",
  responseExpectation: contactInfo.responseExpectation,
  alternateContactLine: `Prefer WhatsApp or email? ${contactInfo.phone} · ${contactInfo.email}`,
  confirmation: {
    headline: "Received.",
    body: "Thank you — we read every enquiry personally and will reply soon.",
  },
};
