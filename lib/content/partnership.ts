import { partnershipContent } from "@/content/partnership";
import { PartnershipContent } from "@/types";

export async function getPartnershipContent(): Promise<PartnershipContent> {
  return partnershipContent;
}
