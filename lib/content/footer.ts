import { footerContent } from "@/data/footer";
import { FooterContent } from "@/types";

export async function getFooterContent(): Promise<FooterContent> {
  return {
    ...footerContent,
    socialLinks: [...footerContent.socialLinks].filter((l) => l.published).sort((a, b) => a.order - b.order),
  };
}
