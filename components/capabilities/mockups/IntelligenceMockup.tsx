import { COLOR } from "@/lib/tokens";

export function IntelligenceMockup() {
  const stats = [
    { label: "Active Users", value: "2,560", delta: "+8.2%" },
    { label: "Conversion Rate", value: "7.48%", delta: "+3.1%" },
    { label: "Avg Response", value: "1.42s", delta: "-4.3%" },
    { label: "Task Success", value: "98.6%", delta: "+2.7%" },
  ];
  const chartPoints = "0,38 15,32 30,34 45,22 60,26 75,14 90,18 105,6";
  const navIcons = ["home", "chart", "grid", "gear"];

  return (
    <div style={{ backgroundColor: "#0B0B0D", display: "flex", fontFamily: "var(--font-sans)", minHeight: 260 }}>
      {/* Slim sidebar */}
      <div style={{ width: 34, borderRight: "1px solid rgba(250,249,246,0.08)", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 0", gap: 16 }}>
        <span style={{ color: "rgba(250,249,246,0.9)", fontSize: 12, fontWeight: 680 }}>S.</span>
        {navIcons.map((icon, i) => (
          <span key={icon} style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: i === 0 ? COLOR.signalDark : "rgba(250,249,246,0.12)" }} />
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 18 }}>
        <p style={{ color: COLOR.signalDark, fontSize: 10, fontWeight: 655, margin: "0 0 2px 0" }}>Intelligence</p>
        <p style={{ color: "rgba(250,249,246,0.95)", fontSize: 17, fontWeight: 655, lineHeight: 1.25, margin: "0 0 14px 0" }}>
          that drives real outcomes.
        </p>

        {/* Mini chart */}
        <div style={{ backgroundColor: "rgba(250,249,246,0.03)", border: "1px solid rgba(250,249,246,0.08)", borderRadius: 6, padding: "10px 12px", marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <span style={{ color: "rgba(250,249,246,0.4)", fontSize: 8.5 }}>Total Revenue</span>
            <span style={{ color: "rgba(250,249,246,0.9)", fontSize: 12, fontWeight: 680 }}>$24,780</span>
          </div>
          <svg viewBox="0 0 110 45" width="100%" height="34" preserveAspectRatio="none" aria-hidden="true">
            <polyline points={chartPoints} fill="none" stroke={COLOR.signalDark} strokeWidth={1.5} />
          </svg>
        </div>

        {/* Stat grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 14 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ backgroundColor: "rgba(250,249,246,0.03)", border: "1px solid rgba(250,249,246,0.08)", borderRadius: 5, padding: "7px 9px" }}>
              <p style={{ color: "rgba(250,249,246,0.35)", fontSize: 7.5, margin: "0 0 2px 0" }}>{s.label}</p>
              <p style={{ color: "rgba(250,249,246,0.9)", fontSize: 11.5, fontWeight: 655, margin: 0 }}>
                {s.value} <span style={{ color: COLOR.signalDark, fontSize: 8 }}>{s.delta}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Quote block */}
        <div style={{ backgroundColor: "rgba(250,249,246,0.03)", border: "1px solid rgba(250,249,246,0.08)", borderRadius: 6, padding: "10px 12px" }}>
          <p style={{ color: "rgba(250,249,246,0.75)", fontSize: 9.5, fontStyle: "italic", lineHeight: 1.5, margin: "0 0 6px 0" }}>
            &ldquo;Great interfaces don&apos;t just look good. They make the right thing feel effortless.&rdquo;
          </p>
          <p style={{ color: COLOR.signalDark, fontSize: 8, margin: 0 }}>— SEVONA Design Principle</p>
        </div>
      </div>
    </div>
  );
}
