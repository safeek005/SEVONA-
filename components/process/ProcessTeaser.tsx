import Link from "next/link";
import { ProcessStep } from "@/types";
import { COLOR, CONTAINER_CLASS } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface ProcessTeaserProps {
  steps: ProcessStep[];
}

export function ProcessTeaser({ steps }: ProcessTeaserProps) {
  return (
    <section
      aria-labelledby="process-heading"
      style={{
        backgroundColor: COLOR.paperDeep,
        borderTop: `1px solid ${COLOR.border}`,
      }}
    >
      <div className={`${CONTAINER_CLASS} py-14 sm:py-16 md:py-24`}>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12 md:mb-14">
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11.5,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  color: COLOR.signal,
                  margin: "0 0 12px 0",
                }}
              >
                03 / How it works
              </p>
              <h2
                id="process-heading"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  fontSize: "clamp(1.85rem, 3.6vw, 2.9rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  color: COLOR.ink,
                  margin: 0,
                  maxWidth: 560,
                }}
              >
                A calm, clear process from first message to launch.
              </h2>
            </div>

            <Link
              href="/process"
              className="sevona-link-arrow no-underline self-start md:self-end"
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 580,
                fontSize: 14,
                color: COLOR.ink,
              }}
            >
              Read full process <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-7 sm:gap-y-8 lg:gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.name} delay={i * 40}>
              <div
                className="h-full pt-4 sm:pt-5 flex flex-col justify-between gap-3 sm:gap-4 min-w-0"
                style={{ borderTop: `2px solid ${i === 0 ? COLOR.signal : COLOR.ink}` }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11.5,
                      fontWeight: 500,
                      color: COLOR.signal,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.2rem, 2.4vw, 1.5rem)",
                      lineHeight: 1.15,
                      letterSpacing: "-0.015em",
                      color: COLOR.ink,
                      margin: "8px 0 8px 0",
                    }}
                  >
                    {step.name}
                  </h3>
                  <p
                    className="text-[13px] sm:text-[14.5px]"
                    style={{
                      fontFamily: "var(--font-sans)",
                      lineHeight: 1.6,
                      color: COLOR.graphite,
                      margin: 0,
                    }}
                  >
                    {step.description}
                  </p>
                </div>

                <p
                  className="pt-2.5 sm:pt-3 m-0 text-[12px] sm:text-[13px]"
                  style={{
                    borderTop: `1px solid ${COLOR.border}`,
                    fontFamily: "var(--font-sans)",
                    lineHeight: 1.5,
                    color: COLOR.ink,
                  }}
                >
                  {step.inPractice}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
