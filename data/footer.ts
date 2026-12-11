import { FooterContent } from "@/types";
import { contactInfo } from "./company";

export const footerContent: FooterContent = {
  brandStatement:
    "SEVONA designs and builds business websites, online stores, portfolios, and custom web experiences that make choosing you easy.",
  socialLinks: [
    { label: "WhatsApp", href: contactInfo.whatsappHref, order: 1, published: true },
    { label: "Email", href: `mailto:${contactInfo.email}`, order: 2, published: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/sevona/", order: 3, published: true },
  ],
  copyrightLine: "© 2026 SEVONA.",
  finalSentence: "Websites built with clarity, speed, and restraint.",
};
