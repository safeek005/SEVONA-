import Link from "next/link";
import { ProcessStep } from "@/types";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface ProcessTeaserProps {
  steps: ProcessStep[];
}

export function ProcessTeaser({ steps }: ProcessTeaserProps) {
  return (
    <section className="max-w-4xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <Reveal>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: COLOR.graphite, marginBottom: 20 }}>
          Process
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
          {steps.map((step, i) => (
            <span key={step.name} style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.2rem,3vw,1.7rem)", color: COLOR.ink }}>
              {step.name}
              {i < steps.length - 1 && <span style={{ color: COLOR.graphite, margin: "0 8px" }}>&middot;</span>}
            </span>
          ))}
        </div>
        <Link href="/process" className="sevona-link-arrow" style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 14, color: COLOR.signal, textDecoration: "none" }}>
          How it works <span aria-hidden="true">&rarr;</span>
        </Link>
      </Reveal>
    </section>
  );
}
