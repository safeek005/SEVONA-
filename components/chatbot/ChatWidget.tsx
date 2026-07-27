"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { COLOR, EASE } from "@/lib/tokens";
import { VMark } from "@/components/opening/VMark";
import { CHAT_TOPICS, CHAT_GREETING, CHAT_FALLBACK_PROMPT, ChatTopic } from "@/content/chatbotFaq";
import { useNavVisibility } from "@/lib/context/NavVisibilityContext";

type Message = { from: "bot" | "user"; text: string; link?: { label: string; href: string } };

/** Very small keyword router for free-typed questions — no model, no
 *  network call, just substring matching against a short, honest set
 *  of intents. Good enough for a personal-portfolio FAQ; anything it
 *  doesn't recognize goes straight to the lead-capture fallback
 *  rather than guessing. */
function matchTopic(input: string): ChatTopic | null {
  const q = input.toLowerCase();
  const rules: [string[], string][] = [
    [["service", "offer", "capabilit", "what do you do"], "services"],
    [["process", "work with", "how do you work", "workflow"], "process"],
    [["project", "portfolio", "case stud", "work you", "examples"], "projects"],
    [["contact", "reach", "email", "phone", "whatsapp", "talk"], "contact"],
    [["cost", "price", "pricing", "budget", "quote", "how much"], "quote"],
  ];
  for (const [keywords, id] of rules) {
    if (keywords.some((k) => q.includes(k))) {
      return CHAT_TOPICS.find((t) => t.id === id) ?? null;
    }
  }
  return null;
}

export function ChatWidget() {
  const pathname = usePathname();
  const { visible: introVisible } = useNavVisibility();
  // Same rule Nav follows: on the homepage, wait for the opening
  // sequence to finish; on every other route, just show it.
  const canShow = pathname === "/" ? introVisible : true;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: CHAT_GREETING }]);
  const [inputValue, setInputValue] = useState("");
  const [showFallback, setShowFallback] = useState(false);
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, showFallback]);

  function askTopic(topic: ChatTopic) {
    setShowFallback(false);
    setMessages((prev) => [
      ...prev,
      { from: "user", text: topic.label },
      ...topic.reply.map((text, i) => ({ from: "bot" as const, text, link: i === topic.reply.length - 1 ? topic.link : undefined })),
    ]);
  }

  function handleFreeText(e: React.FormEvent) {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    setInputValue("");
    const match = matchTopic(text);
    if (match) {
      setShowFallback(false);
      setMessages((prev) => [
        ...prev,
        { from: "user", text },
        ...match.reply.map((r, i) => ({ from: "bot" as const, text: r, link: i === match.reply.length - 1 ? match.link : undefined })),
      ]);
    } else {
      setMessages((prev) => [...prev, { from: "user", text }, { from: "bot", text: CHAT_FALLBACK_PROMPT }]);
      setShowFallback(true);
    }
  }

  async function handleLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLeadStatus("sending");
    const data = new FormData(e.currentTarget);
    data.append("source", "chatbot");
    try {
      const res = await fetch("https://formspree.io/f/mbdnpvnp", { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        setLeadStatus("sent");
        setShowFallback(false);
        setMessages((prev) => [...prev, { from: "bot", text: "Got it — that's on its way to Safeek directly. Expect a personal reply, not an automated one." }]);
      } else {
        setLeadStatus("error");
      }
    } catch {
      setLeadStatus("error");
    }
  }

  return (
    <motion.div
      animate={{ opacity: canShow ? 1 : 0, y: canShow ? 0 : 12 }}
      transition={{ duration: 0.5, ease: EASE.standard }}
      style={{ position: "fixed", bottom: 24, right: 24, zIndex: 200, pointerEvents: canShow ? "auto" : "none" }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE.standard }}
            style={{
              position: "absolute", bottom: 68, right: 0, width: "min(360px, calc(100vw - 48px))",
              backgroundColor: COLOR.ink, border: `1px solid ${COLOR.borderDark}`, borderRadius: 10,
              boxShadow: "0 24px 60px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column",
              maxHeight: "min(520px, 70vh)", overflow: "hidden",
            }}
            role="dialog"
            aria-label="SEVONA assistant"
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 18px", borderBottom: `1px solid ${COLOR.borderDark}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <VMark size={16} color={COLOR.reverse} />
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: 14, color: COLOR.reverse }}>SEVONA Assistant</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                style={{ background: "none", border: "none", color: "rgba(250,249,246,0.5)", fontSize: 18, cursor: "pointer", lineHeight: 1, padding: 4 }}
              >
                &times;
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                  <div
                    style={{
                      maxWidth: "85%", fontFamily: "var(--font-sans)", fontSize: 13.5, lineHeight: 1.55,
                      padding: "9px 13px", borderRadius: 8,
                      backgroundColor: m.from === "user" ? COLOR.signalDark : "rgba(250,249,246,0.06)",
                      color: m.from === "user" ? "#fff" : "rgba(250,249,246,0.85)",
                    }}
                  >
                    {m.text}
                    {m.link && (
                      <a
                        href={m.link.href}
                        style={{
                          display: "inline-flex", alignItems: "center", gap: 4, marginTop: 8, fontSize: 12, fontWeight: 620,
                          color: COLOR.signalDark, textDecoration: "none",
                        }}
                      >
                        {m.link.label} <span aria-hidden="true">&rarr;</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {showFallback && leadStatus !== "sent" && (
                <form onSubmit={handleLeadSubmit} style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                  <input name="name" required placeholder="Name" className="sevona-chat-field" />
                  <input name="email" required type="email" placeholder="Email" className="sevona-chat-field" />
                  <input name="question" required defaultValue={messages.filter((m) => m.from === "user").slice(-1)[0]?.text ?? ""} className="sevona-chat-field" />
                  <button type="submit" disabled={leadStatus === "sending"} className="sevona-btn-inverse" style={{ fontSize: 12.5, padding: "10px 16px", alignSelf: "flex-start" }}>
                    {leadStatus === "sending" ? "Sending…" : "Send to Safeek"}
                  </button>
                  {leadStatus === "error" && (
                    <p style={{ color: "#ff9b9b", fontSize: 11.5, margin: 0 }}>That didn't go through — email Safeek.dev@gmail.com directly.</p>
                  )}
                </form>
              )}
            </div>

            {/* Quick topics */}
            <div style={{ padding: "10px 18px", borderTop: `1px solid ${COLOR.borderDark}`, display: "flex", flexWrap: "wrap", gap: 6 }}>
              {CHAT_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => askTopic(topic)}
                  style={{
                    fontFamily: "var(--font-sans)", fontSize: 11.5, padding: "6px 10px", borderRadius: 999,
                    border: `1px solid ${COLOR.borderDark}`, color: "rgba(250,249,246,0.75)", background: "transparent", cursor: "pointer",
                  }}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            {/* Free text */}
            <form onSubmit={handleFreeText} style={{ display: "flex", borderTop: `1px solid ${COLOR.borderDark}` }}>
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type a question…"
                aria-label="Type a question"
                style={{
                  flex: 1, background: "transparent", border: "none", outline: "none", padding: "12px 18px",
                  color: COLOR.reverse, fontFamily: "var(--font-sans)", fontSize: 13,
                }}
              />
              <button type="submit" style={{ background: "none", border: "none", color: COLOR.signalDark, fontWeight: 680, fontSize: 13, padding: "0 18px", cursor: "pointer" }}>
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        style={{
          width: 52, height: 52, borderRadius: "50%", backgroundColor: COLOR.ink, border: `1px solid ${COLOR.borderDark}`,
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
        }}
      >
        {open ? (
          <span style={{ color: COLOR.reverse, fontSize: 20, lineHeight: 1 }}>&times;</span>
        ) : (
          <VMark size={18} color={COLOR.reverse} />
        )}
      </motion.button>

      <style jsx global>{`
        .sevona-chat-field {
          border: 1px solid ${COLOR.borderDark};
          background: rgba(250, 249, 246, 0.04);
          border-radius: 5px;
          font-family: var(--font-sans);
          font-size: 12.5px;
          color: ${COLOR.reverse};
          padding: 8px 10px;
          outline: none;
        }
        .sevona-chat-field:focus {
          border-color: ${COLOR.signalDark};
        }
        .sevona-chat-field::placeholder {
          color: rgba(250, 249, 246, 0.35);
        }
      `}</style>
    </motion.div>
  );
}