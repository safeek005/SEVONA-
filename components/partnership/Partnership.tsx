"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PartnershipContent } from "@/types";
import { COLOR, EASE } from "@/lib/tokens";
import { VMark } from "@/components/opening/VMark";

interface PartnershipProps {
  content: PartnershipContent;
  standalone?: boolean;
}

const REVERSE_MUTED = "rgba(250,249,246,0.62)";
const REVERSE_BORDER = "rgba(250,249,246,0.22)";

export function Partnership({ content, standalone = false }: PartnershipProps) {
  const [answer, setAnswer] = useState("");
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [focused, setFocused] = useState(false);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const reducedMotion = useReducedMotion();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (answer.trim().length > 0) {
      debounceRef.current = setTimeout(() => setShowFollowUp(true), 500);
    }
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [answer]);

  const fade = (visible: boolean, spacing: number) => ({
    initial: false,
    animate: { opacity: visible ? 1 : 0, height: visible ? "auto" : 0, marginTop: visible ? spacing : 0 },
    transition: { duration: reducedMotion ? 0 : 0.45, ease: EASE.macro },
    style: { overflow: "hidden" as const, pointerEvents: (visible ? "auto" : "none") as "auto" | "none" },
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("source", "progressive-question");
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
    <section id="contact" style={{ backgroundColor: COLOR.ink }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 140, paddingBottom: 24 }}>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 560, fontSize: "clamp(1.2rem,2.8vw,1.6rem)", color: REVERSE_MUTED, margin: 0 }}>
          {standalone ? "Let's start with one honest question." : content.hinge}
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-6 md:px-10" style={{ paddingTop: 24, paddingBottom: 96 }}>
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE.macro }}
              style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 48, paddingBottom: 48 }}
            >
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(2rem,4.4vw,3rem)", color: COLOR.reverse, margin: 0 }}>
                {content.confirmation.headline}
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: REVERSE_MUTED, maxWidth: 440, margin: 0 }}>{content.confirmation.body}</p>
              <div style={{ marginTop: 8 }}>
                <VMark size={20} color={COLOR.reverse} />
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              style={{ textAlign: "center" }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.85rem,4.6vw,2.9rem)",
                  color: COLOR.reverse, letterSpacing: "-0.01em", margin: "0 0 24px 0",
                }}
              >
                {content.question}
              </h2>

              <textarea
                name="whatAreYouBuilding"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={content.questionPlaceholder}
                rows={2}
                required
                style={{
                  width: "100%", border: "none", borderBottom: `1px solid ${focused ? COLOR.signalDark : "transparent"}`,
                  background: "transparent", resize: "none", textAlign: "center", fontFamily: "var(--font-sans)",
                  fontSize: 18, color: COLOR.reverse, outline: "none", transition: "border-color 240ms",
                  padding: "8px 0",
                }}
              />

              <motion.div {...fade(showFollowUp, 40)}>
                <p style={{ fontFamily: "var(--font-sans)", fontWeight: 560, fontSize: 15, color: REVERSE_MUTED, marginBottom: 16 }}>
                  {content.followUpQuestion}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 360, margin: "0 auto" }}>
                  <input name="name" required={showFollowUp} placeholder="Name" className="sevona-field" />
                  <input name="email" required={showFollowUp} type="email" placeholder="Email" className="sevona-field" onFocus={() => setShowOptional(true)} />
                </div>
              </motion.div>

              <motion.div {...fade(showOptional, 32)}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: REVERSE_MUTED, marginBottom: 14 }}>{content.optionalIntro}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 360, margin: "0 auto" }}>
                  <input name="company" placeholder="Company" className="sevona-field sevona-field--quiet" />
                  <input type="hidden" name="timeline" value={timeline ?? ""} />
                  <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                    {content.timelineOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => setTimeline(opt.value)}
                        style={{
                          fontFamily: "var(--font-sans)", fontSize: 12, padding: "6px 12px", borderRadius: 999,
                          border: `1px solid ${timeline === opt.value ? COLOR.signalDark : REVERSE_BORDER}`,
                          color: timeline === opt.value ? COLOR.signalDark : REVERSE_MUTED, background: "transparent",
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <input name="budget" placeholder={content.budgetPlaceholder} className="sevona-field sevona-field--quiet" />
                </div>
              </motion.div>

              <motion.div {...fade(showFollowUp, 40)}>
                <button type="submit" className="sevona-btn-inverse" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : content.sendLabel}
                </button>
                {status === "error" && (
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#ff9b9b", marginTop: 14 }}>
                    That didn't go through — try again, or use the email below.
                  </p>
                )}
                <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: REVERSE_MUTED, marginTop: 14 }}>{content.responseExpectation}</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: REVERSE_MUTED, marginTop: 6, opacity: 0.8 }}>{content.alternateContactLine}</p>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .sevona-field {
          border: none;
          border-bottom: 1px solid ${REVERSE_BORDER};
          background: transparent;
          text-align: center;
          font-family: var(--font-sans);
          font-size: 15px;
          color: ${COLOR.reverse};
          padding: 8px 0;
          outline: none;
        }
        .sevona-field::placeholder {
          color: ${REVERSE_MUTED};
        }
        .sevona-field:focus {
          border-bottom-color: ${COLOR.signalDark};
        }
        .sevona-field--quiet {
          font-size: 13px;
          color: ${REVERSE_MUTED};
        }
      `}</style>
    </section>
  );
}
