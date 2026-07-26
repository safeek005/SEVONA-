import type { Metadata } from "next";
import { getPartnershipContent, getContactInfo } from "@/lib/content";
import { Partnership } from "@/components/partnership/Partnership";
import { QuoteRequest } from "@/components/partnership/QuoteRequest";

export const metadata: Metadata = {
  title: "Contact — SEVONA",
  description: "What are you trying to build?",
};

export default async function Page() {
  const [partnershipContent, contactInfo] = await Promise.all([getPartnershipContent(), getContactInfo()]);
  return (
    <main style={{ paddingTop: 60 }}>
      <Partnership content={partnershipContent} standalone />
      <QuoteRequest info={contactInfo} />
    </main>
  );
}
