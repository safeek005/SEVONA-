import { ProcessStep } from "@/types";
import { COLOR, CONTAINER_CLASS, buildWhatsAppUrl } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface ProcessProps {
  steps: ProcessStep[];
}

export function Process({ steps }: ProcessProps) {
  return (
    <section style={{ backgroundColor: COLOR.paper }}>
      <div className={`${CONTAINER_CLASS} pt-4 pb-20`}>
        <div style={{ borderTop: `1px solid ${COLOR.borderStrong}` }}>
          {steps.map((step, i) => (
            <Reveal key={step.name} delay={i * 40}>
              <div
                className="grid sm:grid-cols-12 gap-4 sm:gap-8 py-9 md:py-11"
                style={{ borderBottom: `1px solid ${COLOR.border}` }}
              >
                <div className="sm:col-span-4">
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      fontWeight: 500,
                      color: COLOR.signal,
                    }}
                  >
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
                      color: COLOR.ink,
                      letterSpacing: "-0.015em",
                      margin: "8px 0 0 0",
                    }}
                  >
                    {step.name}
                  </h2>
                </div>

                <div className="sm:col-span-8 flex flex-col gap-3">
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 440,
                      fontSize: 16,
                      lineHeight: 1.7,
                      color: COLOR.ink,
                      margin: 0,
                    }}
                  >
                    {step.detail}
                  </p>
                  <p
                    className="pt-3 m-0"
                    style={{
                      borderTop: `1px solid ${COLOR.border}`,
                      fontFamily: "var(--font-sans)",
                      fontWeight: 500,
                      fontSize: 14.5,
                      lineHeight: 1.6,
                      color: COLOR.graphite,
                    }}
                  >
                    {step.inPractice}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="sevona-btn-signal"
          >
            <WhatsAppIcon size={16} />
            <span>Start Step 01 on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
