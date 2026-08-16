import { PartnershipContent } from "@/types";
import { contactInfo } from "@/data/company";

export const partnershipContent: PartnershipContent = {
  hinge: "— then the next part is simple.",
  question: "What are you trying to build?",
  questionPlaceholder: "A couple of sentences is enough to start.",
  followUpQuestion: "Who should we send this to?",
  optionalIntro: "A few more details, if you have them — none of this is required.",
  timelineOptions: [
    { label: "Not sure yet", value: "unsure" },
    { label: "Within 3 months", value: "3-months" },
    { label: "Later this year", value: "this-year" },
  ],
  budgetPlaceholder: "Only if you already have a number in mind.",
  sendLabel: "Send",
  responseExpectation: "A reply usually comes within a few business days.",
  alternateContactLine: `Prefer email? ${contactInfo.email}`,
  confirmation: {
    headline: "Received.",
    body: "We read every message ourselves — no inbox triage, no automated reply. If this is a fit, you'll hear from us within a few days.",
  },
};
