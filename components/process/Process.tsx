import { ProcessStep } from "@/types";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface ProcessProps {
  steps: ProcessStep[];
}

/**
 * A visual timeline — one continuous spine, numbered markers, each
 * step's content hanging off it. Replaces the previous full-bleed
 * text sections: same content, but the sequence itself is now the
 * visual, which is what a process page's layout should be arguing.
 * The step names are SEVONA's own (Think / Design / Build / Refine),
 * not renamed to a generic five-step template — the treatment
 * changed, the brand language didn't.
 */
export function Process({ steps }: ProcessProps) {
  return (
    <section style={{ backgroundColor: COLOR.paper }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 72, paddingBottom: 140 }}>
        <div style={{ position: "relative" }}>
          {/* The spine */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute", left: 27, top: 8, bottom: 8, width: 1,
              background: `linear-gradient(to bottom, transparent, ${COLOR.border} 40px, ${COLOR.border} calc(100% - 40px), transparent)`,
            }}
          />

          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 96 }}>
            {steps.map((step, i) => (
              <li key={step.name} style={{ position: "relative", paddingLeft: 88 }}>
                <Reveal delay={i * 60}>
                  {/* Marker */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute", left: 0, top: 0, width: 56, height: 56,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      backgroundColor: COLOR.paper, border: `1px solid ${COLOR.border}`,
                      borderRadius: "50%",
                      fontFamily: "var(--font-mono)", fontSize: 15, color: COLOR.signal,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h2
                    style={{
                      fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.7rem,3.8vw,2.4rem)",
                      color: COLOR.ink, letterSpacing: "-0.01em", margin: "6px 0 16px 0",
                    }}
                  >
                    {step.name}
                  </h2>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 17, lineHeight: 1.7, color: COLOR.ink, margin: "0 0 16px 0" }}>
                    {step.detail}
                  </p>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 15, lineHeight: 1.65, color: COLOR.graphite, fontStyle: "italic", margin: 0 }}>
                    {step.inPractice}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
