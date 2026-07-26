import { COLOR } from "@/lib/tokens";

/**
 * A fictional product mockup, in the same spirit as the hero's
 * CodeMockup — a realistic-looking interface that's entirely
 * constructed, not a screenshot of anything real. Built to the
 * reference image's general shape (nav, stat row, process pipeline)
 * without claiming pixel-for-pixel fidelity to it.
 */
export function InterfacesMockup() {
  const stats = [
    { label: "Screens Designed", value: "200+" },
    { label: "Products Shipped", value: "40+" },
    { label: "Client Satisfaction", value: "99%" },
    { label: "Avg Load Time", value: "2.1s" },
  ];
  const steps = ["Research", "Structure", "Design", "Review", "Validate", "Ship"];

  return (
    <div style={{ backgroundColor: "#0B0B0D", padding: 20, fontFamily: "var(--font-sans)" }}>
      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <svg width="12" height="12" viewBox="0 0 10 10" aria-hidden="true">
            <polygon points="0,0 4,10 5,7 6,10 10,0 8,0 5,4.5 2,0" fill={COLOR.signalDark} />
          </svg>
          <span style={{ color: "rgba(250,249,246,0.9)", fontSize: 11, fontWeight: 680, letterSpacing: "0.04em" }}>SEVONA</span>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Work", "Services", "Process"].map((item) => (
            <span key={item} style={{ color: "rgba(250,249,246,0.35)", fontSize: 9.5 }}>
              {item}
            </span>
          ))}
        </div>
        <span style={{ backgroundColor: COLOR.signalDark, color: "#fff", fontSize: 9.5, fontWeight: 680, padding: "5px 10px", borderRadius: 4 }}>
          Start a Project
        </span>
      </div>

      {/* Headline */}
      <p style={{ color: COLOR.signalDark, fontSize: 9.5, fontWeight: 680, letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 6px 0" }}>
        Project Overview
      </p>
      <p style={{ color: "rgba(250,249,246,0.95)", fontSize: 19, fontWeight: 655, lineHeight: 1.3, margin: "0 0 8px 0", maxWidth: 300 }}>
        Every detail earns its place.
      </p>
      <p style={{ color: "rgba(250,249,246,0.4)", fontSize: 10.5, lineHeight: 1.5, margin: "0 0 20px 0", maxWidth: 320 }}>
        We design interfaces that feel effortless because every state, transition, and interaction has a purpose.
      </p>

      {/* Stat row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 20 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ backgroundColor: "rgba(250,249,246,0.04)", border: "1px solid rgba(250,249,246,0.08)", borderRadius: 6, padding: "10px 8px" }}>
            <p style={{ color: "rgba(250,249,246,0.92)", fontSize: 13, fontWeight: 680, margin: "0 0 2px 0" }}>{s.value}</p>
            <p style={{ color: "rgba(250,249,246,0.35)", fontSize: 8, margin: 0, lineHeight: 1.3 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Process pipeline */}
      <div style={{ backgroundColor: "rgba(250,249,246,0.03)", border: "1px solid rgba(250,249,246,0.08)", borderRadius: 6, padding: "14px 10px" }}>
        <p style={{ color: "rgba(250,249,246,0.35)", fontSize: 8.5, fontWeight: 680, letterSpacing: "0.05em", textTransform: "uppercase", margin: "0 0 12px 0" }}>
          Interface Review Process
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {steps.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div
                  style={{
                    width: 20, height: 20, borderRadius: "50%",
                    backgroundColor: i === 3 ? COLOR.signalDark : "rgba(250,249,246,0.08)",
                    border: i === 3 ? "none" : "1px solid rgba(250,249,246,0.15)",
                  }}
                />
                <span style={{ color: i === 3 ? "rgba(250,249,246,0.9)" : "rgba(250,249,246,0.35)", fontSize: 7.5, whiteSpace: "nowrap" }}>{step}</span>
              </div>
              {i < steps.length - 1 && <div style={{ flex: 1, height: 1, backgroundColor: "rgba(250,249,246,0.1)", margin: "0 2px 14px" }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
