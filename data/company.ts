import { CompanyInfo, ContactInfo } from "@/types";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/tokens";

export const companyInfo: CompanyInfo = {
  name: "SEVONA",
  tagline: "Digital studio designing and building websites for modern businesses.",
};

export const contactInfo: ContactInfo = {
  email: "hello@sevona.tech",
  phone: WHATSAPP_DISPLAY,
  whatsappHref: buildWhatsAppUrl(),
  responseExpectation: "We reply directly on WhatsApp and email, typically the same day.",
};
