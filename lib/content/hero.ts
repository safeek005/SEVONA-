import { heroContent } from "@/content/hero";
import { HeroContent } from "@/types";

export async function getHeroContent(): Promise<HeroContent> {
  return heroContent;
}
