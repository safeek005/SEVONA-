import type { Metadata } from "next";
import { getCapabilities, getSEO } from "@/lib/content";
import { Capabilities } from "@/components/capabilities/Capabilities";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("services");
  return { title: seo.title, description: seo.description };
}

export default async function Page() {
  const chapters = await getCapabilities();
  return <Capabilities chapters={chapters} />;
}
