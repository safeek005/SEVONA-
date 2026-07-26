"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContactInfo } from "@/types";
import { COLOR, EASE } from "@/lib/tokens";
import { VMark } from "@/components/opening/VMark";

interface QuoteRequestProps {
  info: ContactInfo;
}

const PROJECT_TYPES = ["Interface Design", "AI System", "Automation", "Full Product Build", "Not sure yet"];

/**
 * The second half of Contact's "blend" (Partnership.tsx above this
 * owns the progressive question flow and is untouched). This is the
 * more conventional entry point — a direct question, two honest CTAs,
 * and a short, structured form that only reveals itself once someone
 * actually wants it, rather than confronting every visitor with all
 * seven fields immediately.
 */
export function QuoteRequest({ info }: QuoteRequestProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [projectType, setProjectType] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.append("source", "free-quote-form");
    try {
      const res = await fetch("https://formspree.io/f/mbdnpvnp", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section style={{ backgroundColor: COLOR.paperDeep, borderTop: `1px solid ${COLOR.border}` }}>
      <div className="max-w-2xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE.macro }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 24, paddingBottom: 24 }}
            >
              <VMark size={22} />
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.8rem,4vw,2.6rem)", color: COLOR.ink, margin: 0 }}>
                Request received.
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: COLOR.graphite, maxWidth: 420, margin: 0 }}>
                We read every inquiry personally — no automated triage. {info.responseExpectation}
              </p>
            </motion.div>
          ) : (
            <motion.div key="offer" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2
                style={{
                  fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.9rem,4.4vw,2.8rem)",
                  color: COLOR.ink, letterSpacing: "-0.01em", marginBottom: 16,
                }}
              >
                Ready to build something meaningful?
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 16, lineHeight: 1.7, color: COLOR.graphite, maxWidth: 480, margin: "0 auto 36px" }}>
                If you already know the shape of the project, a short structured brief gets you a
                real answer faster than a conversation would. If you'd rather talk it through
                first, that's a fair way to start too.
              </p>

              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: formOpen ? 40 : 0 }}>
                <button type="button" onClick={() => setFormOpen((v) => !v)} className="sevona-btn">
                  {formOpen ? "Hide the form" : "Get a Free Quote"}
                </button>
                <a href="https://calendly.com/safeek-dev/new-meeting" target="_blank" rel="noopener noreferrer" className="sevona-btn-quiet">
                  Schedule a Consultation
                </a>
              </div>

              <AnimatePresence>
                {formOpen && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: EASE.macro }}
                    onSubmit={handleSubmit}
                    style={{ overflow: "hidden", textAlign: "left" }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 4 }}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Name" required>
                          <input name="name" required className="sevona-quote-field" />
                        </Field>
                        <Field label="Email" required>
                          <input name="email" type="email" required className="sevona-quote-field" />
                        </Field>
                      </div>

                      <Field label="Company" hint="Optional">
                        <input name="company" className="sevona-quote-field" />
                      </Field>

                      <Field label="Project type" required>
                        <input type="hidden" name="projectType" value={projectType ?? ""} />
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {PROJECT_TYPES.map((type) => (
                            <button
                              type="button"
                              key={type}
                              onClick={() => setProjectType(type)}
                              style={{
                                fontFamily: "var(--font-sans)", fontSize: 13, padding: "8px 14px", borderRadius: 999,
                                border: `1px solid ${projectType === type ? COLOR.signal : COLOR.border}`,
                                color: projectType === type ? COLOR.signal : COLOR.graphite,
                                background: projectType === type ? "rgba(46,67,224,0.05)" : "transparent",
                              }}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </Field>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Budget" hint="Optional">
                          <input name="budget" placeholder="If you have a number in mind" className="sevona-quote-field" />
                        </Field>
                        <Field label="Timeline" hint="Optional">
                          <input name="timeline" placeholder="e.g. within 3 months" className="sevona-quote-field" />
                        </Field>
                      </div>

                      <Field label="Tell us about your project" required>
                        <textarea name="message" required rows={4} className="sevona-quote-field" style={{ resize: "vertical" }} />
                      </Field>

                      <button type="submit" className="sevona-btn" style={{ alignSelf: "center", marginTop: 8 }} disabled={status === "sending"}>
                        {status === "sending" ? "Sending…" : "Send Request"}
                      </button>
                      {status === "error" && (
                        <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#b91c1c", textAlign: "center", margin: 0 }}>
                          That didn't go through — try again, or email {info.email} directly.
                        </p>
                      )}
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .sevona-quote-field {
          border: 1px solid ${COLOR.border};
          background: ${COLOR.paper};
          font-family: var(--font-sans);
          font-size: 14px;
          color: ${COLOR.ink};
          padding: 10px 12px;
          outline: none;
          width: 100%;
        }
        .sevona-quote-field:focus {
          border-color: ${COLOR.signal};
        }
        .sevona-btn-quiet {
          display: inline-flex;
          align-items: center;
          padding: 14px 30px;
          background: transparent;
          border: 1px solid ${COLOR.border};
          color: ${COLOR.ink};
          font-family: var(--font-sans);
          font-weight: 680;
          font-size: 14px;
          letter-spacing: 0.03em;
          text-decoration: none;
          transition: border-color 240ms cubic-bezier(0.2, 0.8, 0.2, 1), color 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .sevona-btn-quiet:hover {
          border-color: ${COLOR.signal};
          color: ${COLOR.signal};
        }
      `}</style>
    </section>
  );
}

function Field({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "var(--font-sans)", fontSize: 13 }}>
      <span style={{ color: COLOR.ink, fontWeight: 560 }}>
        {label}
        {!required && hint ? <span style={{ color: COLOR.graphite, fontWeight: 440 }}> — {hint}</span> : null}
      </span>
      {children}
    </label>
  );
}
