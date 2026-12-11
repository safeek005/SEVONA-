import type { Metadata } from "next";
import { getContactInfo, getSEO } from "@/lib/content";
import { QuoteRequest } from "@/components/partnership/QuoteRequest";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("contact");
  return { title: seo.title, description: seo.description };
}

export default async function Page() {
  const contactInfo = await getContactInfo();
  return (
    <main>
      <QuoteRequest info={contactInfo} />
    </main>
  );
}
