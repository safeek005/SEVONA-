import type { Metadata } from "next";
import { getAboutPageContent, getSEO } from "@/lib/content";
import { AboutPage } from "@/components/about/AboutPage";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("about");
  return { title: seo.title, description: seo.description };
}

export default async function Page() {
  const content = await getAboutPageContent();
  return <AboutPage content={content} />;
}
