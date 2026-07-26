import type { Metadata } from "next";
import { getProcessSteps } from "@/lib/content";
import { Process } from "@/components/process/Process";
import { COLOR } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Process — SEVONA",
  description: "How philosophy becomes products.",
};

export default async function Page() {
  const steps = await getProcessSteps();
  return (
    <main style={{ backgroundColor: COLOR.paper, paddingTop: 60 }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 100, paddingBottom: 40 }}>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "#2E43E0", marginBottom: 16 }}>
          Process
        </p>
        <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(2.2rem,5.5vw,3.6rem)", color: COLOR.ink, letterSpacing: "-0.01em", marginBottom: 24 }}>
          How philosophy becomes products
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, lineHeight: 1.7, color: COLOR.graphite, maxWidth: 620 }}>
          A belief is easy to state and expensive to keep. These four steps are how it actually
          gets kept — on the fortieth revision, on the deadline nobody moved, on the detail no
          one else would have checked. None of them are a formality; skipping any one of them is
          exactly how a considered product turns into a merely finished one.
        </p>
      </div>
      <Process steps={steps} />
    </main>
  );
}
