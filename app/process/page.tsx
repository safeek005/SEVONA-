import type { Metadata } from "next";
import { getProcessSteps, getSEO } from "@/lib/content";
import { Process } from "@/components/process/Process";
import { COLOR, CONTAINER_CLASS } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("process");
  return { title: seo.title, description: seo.description };
}

export default async function Page() {
  const steps = await getProcessSteps();
  return (
    <main style={{ backgroundColor: COLOR.paper }}>
      <section className={`${CONTAINER_CLASS} pt-28 md:pt-36 pb-10`}>
        <Reveal>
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
            Process
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(2.2rem, 4.8vw, 3.7rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: COLOR.ink,
              margin: "0 0 18px 0",
            }}
          >
            Clear steps, honest timelines, no surprises.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.7vw, 1.12rem)",
              lineHeight: 1.7,
              color: COLOR.graphite,
              margin: 0,
              maxWidth: 620,
            }}
          >
            Working with a studio shouldn&apos;t feel mysterious. Here is how we take a project from your first WhatsApp message to a fast, finished website.
          </p>
        </Reveal>
      </section>
      <Process steps={steps} />
    </main>
  );
}
