import type { Metadata } from "next";
import { getCapabilities } from "@/lib/content";
import { Capabilities } from "@/components/capabilities/Capabilities";

export const metadata: Metadata = {
  title: "Services — SEVONA",
  description: "Four kinds of problems. The same standard applied to all of them.",
};

export default async function Page() {
  const chapters = await getCapabilities();
  return <Capabilities chapters={chapters} />;
}
