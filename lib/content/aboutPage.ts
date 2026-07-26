import { aboutPageContent, AboutPageContent } from "@/content/aboutPage";

export async function getAboutPageContent(): Promise<AboutPageContent> {
  return aboutPageContent;
}
