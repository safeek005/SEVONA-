import { COLOR, CONTAINER_CLASS, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/tokens";
import { contactInfo } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ContactTeaser() {
  return (
    <section aria-labelledby="contact-cta-heading" style={{ backgroundColor: COLOR.ink }}>
      <div className={`${CONTAINER_CLASS} py-16 md:py-24 text-center`}>
        <Reveal>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: "#93A2FF",
              margin: "0 0 14px 0",
            }}
          >
            04 / Start a conversation
          </p>
          <h2
            id="contact-cta-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(2.1rem, 4.6vw, 3.5rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: COLOR.reverse,
              margin: "0 auto 18px",
              maxWidth: 680,
            }}
          >
            Ready for a website that works as hard as your business?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.6vw, 1.1rem)",
              lineHeight: 1.65,
              color: "rgba(250,249,246,0.72)",
              margin: "0 auto 32px",
              maxWidth: 520,
            }}
          >
            Message us directly on WhatsApp ({WHATSAPP_DISPLAY}) to talk through your website, timeline, or next steps.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="sevona-btn-inverse w-full sm:w-auto"
            >
              <WhatsAppIcon size={16} />
              <span>Start a WhatsApp conversation</span>
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="sevona-link-arrow no-underline py-3 px-4"
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 540,
                fontSize: 14,
                color: "rgba(250,249,246,0.82)",
              }}
            >
              Or email {contactInfo.email} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
