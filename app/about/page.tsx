import type { Metadata } from "next";
import { getAboutPageContent } from "@/lib/content";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About — SEVONA",
  description: "Why SEVONA exists — the belief and the philosophy behind every product decision.",
};

export default async function Page() {
  const content = await getAboutPageContent();
  return <AboutPage content={content} />;
}
