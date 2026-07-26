import { capabilities } from "@/content/capabilities";
import { Capability } from "@/types";

export async function getCapabilities(): Promise<Capability[]> {
  return [...capabilities].filter((c) => c.published).sort((a, b) => a.order - b.order);
}
