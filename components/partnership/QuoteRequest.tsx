"use client";

import { useState } from "react";
import { ContactInfo } from "@/types";
import { COLOR, CONTAINER_CLASS, DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/tokens";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface QuoteRequestProps {
  info: ContactInfo;
}

const QUICK_MESSAGES = [
  { label: "Business website", text: "Hi SEVONA, I\u2019m looking for a website for my business." },
  { label: "Online store", text: "Hi SEVONA, I want to build an online store for my products." },
  { label: "Portfolio", text: "Hi SEVONA, I\u2019m looking for a portfolio website to showcase my work." },
  { label: "Custom website", text: "Hi SEVONA, I need a custom website built around a specific workflow." },
];

export function QuoteRequest({ info }: QuoteRequestProps) {
  const [waMessage, setWaMessage] = useState(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <div style={{ backgroundColor: COLOR.paper }}>
      <section className={`${CONTAINER_CLASS} pt-28 md:pt-36 pb-20 md:pb-28`}>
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
          Contact SEVONA
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 400,
            fontSize: "clamp(2.2rem, 4.8vw, 3.7rem)",
            lineHeight: 1.06,
            letterSpacing: "-0.025em",
            color: COLOR.ink,
            margin: "0 0 16px 0",
            maxWidth: 680,
          }}
        >
          Start a conversation about your website.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(1rem, 1.7vw, 1.12rem)",
            lineHeight: 1.65,
            color: COLOR.graphite,
            margin: "0 0 36px 0",
            maxWidth: 580,
          }}
        >
          WhatsApp is our primary line—no long intake forms. Pick a starter note or write your own, then open the conversation directly.
        </p>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Primary WhatsApp Action */}
          <div
            className="lg:col-span-8 p-6 sm:p-8 h-full flex flex-col justify-between"
            style={{ backgroundColor: COLOR.ink, color: COLOR.reverse, borderRadius: 4 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="shrink-0">
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#93A2FF",
                    margin: "0 0 6px 0",
                  }}
                >
                  Primary WhatsApp Contact
                </p>
                <p
                  className="whitespace-nowrap"
                  style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 22, margin: 0 }}
                >
                  {WHATSAPP_DISPLAY}
                </p>
              </div>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 13.5, color: "rgba(250,249,246,0.68)", margin: 0 }}>
                {info.responseExpectation}
              </p>
            </div>

            <div className="pt-6 flex-1 flex flex-col justify-between">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "rgba(250,249,246,0.6)",
                  margin: "0 0 10px 0",
                }}
              >
                Quick message starters
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {QUICK_MESSAGES.map((item) => {
                  const active = waMessage === item.text;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setWaMessage(item.text)}
                      className="px-3.5 py-2 cursor-pointer transition-colors"
                      style={{
                        minHeight: 40,
                        borderRadius: 3,
                        fontFamily: "var(--font-sans)",
                        fontSize: 13,
                        fontWeight: 540,
                        backgroundColor: active ? COLOR.signalDark : "transparent",
                        border: `1px solid ${active ? COLOR.signalDark : COLOR.borderDark}`,
                        color: COLOR.reverse,
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <label className="block mb-5">
                <span
                  className="block mb-2"
                  style={{ fontFamily: "var(--font-sans)", fontSize: 13.5, color: "rgba(250,249,246,0.75)" }}
                >
                  Message (edit before sending)
                </span>
                <textarea
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  rows={3}
                  className="w-full p-3.5"
                  style={{
                    borderRadius: 3,
                    backgroundColor: "rgba(250,249,246,0.05)",
                    border: `1px solid ${COLOR.borderDark}`,
                    color: COLOR.reverse,
                    fontFamily: "var(--font-sans)",
                    fontSize: 15,
                    lineHeight: 1.55,
                  }}
                />
              </label>

              <div>
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sevona-btn-inverse w-full sm:w-auto"
                >
                  <WhatsAppIcon size={16} />
                  <span>Start a WhatsApp conversation</span>
                </a>
              </div>
            </div>
          </div>

          {/* Email Backup (Only backup contact) */}
          <div
            className="lg:col-span-4 p-6 sm:p-8 h-full flex flex-col justify-between gap-6"
            style={{
              backgroundColor: COLOR.paperDeep,
              border: `1px solid ${COLOR.border}`,
              borderRadius: 4,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: COLOR.signal,
                  margin: "0 0 10px 0",
                }}
              >
                Email Backup
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  fontSize: 24,
                  color: COLOR.ink,
                  margin: "0 0 10px 0",
                }}
              >
                Prefer email?
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14.5,
                  lineHeight: 1.65,
                  color: COLOR.graphite,
                  margin: 0,
                }}
              >
                Send a short note with what your business does, any reference links, and your rough timeline.
              </p>
            </div>

            <div className="pt-4" style={{ borderTop: `1px solid ${COLOR.border}` }}>
              <a
                href={`mailto:${info.email}`}
                className="sevona-btn-quiet w-full justify-between"
              >
                <span>{info.email}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
