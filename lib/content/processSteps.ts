import { processSteps } from "@/content/processSteps";
import { ProcessStep } from "@/types";

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return [...processSteps].filter((s) => s.published).sort((a, b) => a.order - b.order);
}
