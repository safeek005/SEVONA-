"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { COLOR, EASE, buildWhatsAppUrl } from "@/lib/tokens";
import { useOpening } from "@/lib/context/OpeningContext";
import { VMark } from "@/components/opening/VMark";
import { CHAT_TOPICS, CHAT_GREETING, CHAT_FALLBACK_PROMPT, ChatTopic } from "@/content/chatbotFaq";
import { contactInfo } from "@/data/company";

type Message = {
  from: "bot" | "user";
  text: string;
  link?: { label: string; href: string; external?: boolean };
  showContactFallback?: boolean;
};

function matchTopic(input: string): ChatTopic | null {
  const q = input.toLowerCase();
  const rules: [string[], string][] = [
    [["website", "service", "offer", "store", "ecommerce", "portfolio", "build"], "services"],
    [["process", "work with", "how do you work", "steps", "timeline"], "process"],
    [["project", "portfolio", "case stud", "example", "voxxer", "maison", "magazine", "frame"], "projects"],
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
  const reducedMotion = useReducedMotion();
  const { phase } = useOpening();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: CHAT_GREETING }]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function askTopic(topic: ChatTopic) {
    setMessages((prev) => [
      ...prev,
      { from: "user", text: topic.label },
      ...topic.reply.map((text, i) => ({
        from: "bot" as const,
        text,
        link: i === topic.reply.length - 1 ? topic.link : undefined,
      })),
    ]);
  }

  function handleFreeText(e: React.FormEvent) {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    setInputValue("");
    const match = matchTopic(text);
    if (match) {
      setMessages((prev) => [
        ...prev,
        { from: "user", text },
        ...match.reply.map((r, i) => ({
          from: "bot" as const,
          text: r,
          link: i === match.reply.length - 1 ? match.link : undefined,
        })),
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { from: "user", text },
        { from: "bot", text: CHAT_FALLBACK_PROMPT, showContactFallback: true },
      ]);
    }
  }

  const introActive = !reducedMotion && phase !== "ready";

  return (
    <div
      style={{
        position: "fixed",
        bottom: "max(18px, env(safe-area-inset-bottom))",
        right: "max(18px, env(safe-area-inset-right))",
        zIndex: 40,
        opacity: introActive ? 0 : 1,
        pointerEvents: introActive ? "none" : "auto",
        transition: reducedMotion ? "none" : "opacity 260ms ease-out",
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.18, ease: EASE.standard }}
            style={{
              position: "absolute",
              bottom: 56,
              right: 0,
              width: "min(350px, calc(100vw - 32px))",
              backgroundColor: COLOR.ink,
              border: `1px solid ${COLOR.borderDark}`,
              borderRadius: 4,
              boxShadow: "0 20px 48px rgba(0,0,0,0.28)",
              display: "flex",
              flexDirection: "column",
              maxHeight: "min(500px, 70vh)",
              overflow: "hidden",
            }}
            role="dialog"
            aria-label="SEVONA quick help"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "13px 16px",
                borderBottom: `1px solid ${COLOR.borderDark}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <VMark size={14} color={COLOR.reverse} />
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13.5, color: COLOR.reverse }}>
                  SEVONA Quick Help
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick help"
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(250,249,246,0.7)",
                  fontSize: 20,
                  cursor: "pointer",
                  lineHeight: 1,
                  minWidth: 36,
                  minHeight: 36,
                }}
              >
                &times;
              </button>
            </div>

            <div
              ref={scrollRef}
              style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}
            >
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                  <div
                    style={{
                      maxWidth: "88%",
                      fontFamily: "var(--font-sans)",
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      padding: "9px 12px",
                      borderRadius: 4,
                      backgroundColor: m.from === "user" ? COLOR.signalDark : "rgba(250,249,246,0.07)",
                      color: m.from === "user" ? "#fff" : "rgba(250,249,246,0.9)",
                    }}
                  >
                    <div>{m.text}</div>
                    {m.link && (
                      <a
                        href={m.link.href}
                        target={m.link.external ? "_blank" : undefined}
                        rel={m.link.external ? "noopener noreferrer" : undefined}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          marginTop: 8,
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: "#93A2FF",
                          textDecoration: "none",
                        }}
                      >
                        {m.link.label} <span aria-hidden="true">&rarr;</span>
                      </a>
                    )}
                    {m.showContactFallback && (
                      <div className="flex flex-wrap gap-3 mt-2.5 pt-2 border-t border-white/10">
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: 12.5, fontWeight: 600, color: "#93A2FF", textDecoration: "none" }}
                        >
                          Message on WhatsApp &rarr;
                        </a>
                        <a
                          href={`mailto:${contactInfo.email}`}
                          style={{ fontSize: 12.5, color: "rgba(250,249,246,0.75)", textDecoration: "none" }}
                        >
                          {contactInfo.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: "10px 14px",
                borderTop: `1px solid ${COLOR.borderDark}`,
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
              }}
            >
              {CHAT_TOPICS.map((topic) => (
                <button
                  type="button"
                  key={topic.id}
                  onClick={() => askTopic(topic)}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11.5,
                    padding: "6px 10px",
                    borderRadius: 3,
                    border: `1px solid ${COLOR.borderDark}`,
                    color: "rgba(250,249,246,0.84)",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleFreeText} style={{ display: "flex", borderTop: `1px solid ${COLOR.borderDark}` }}>
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a quick question…"
                aria-label="Ask a quick question"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: "12px 14px",
                  color: COLOR.reverse,
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                }}
              />
              <button
                type="submit"
                style={{
                  background: "none",
                  border: "none",
                  color: "#93A2FF",
                  fontWeight: 600,
                  fontSize: 13,
                  padding: "0 16px",
                  cursor: "pointer",
                }}
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close quick help" : "Open quick help"}
        aria-expanded={open}
        className="transition-transform duration-150 hover:scale-[1.04] active:scale-[0.98]"
        style={{
          width: 48,
          height: 48,
          borderRadius: "9999px",
          backgroundColor: COLOR.ink,
          border: `1px solid ${COLOR.borderDark}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 10px 26px rgba(20,19,17,0.22)",
        }}
      >
        {open ? (
          <span style={{ color: COLOR.reverse, fontSize: 20, lineHeight: 1 }}>&times;</span>
        ) : (
          <VMark size={16} color={COLOR.reverse} />
        )}
      </button>
    </div>
  );
}
