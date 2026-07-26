import { COLOR } from "@/lib/tokens";

export function FullStackMockup() {
  const features = [
    { title: "Aligned from the Start", desc: "Design, data, and logic work together from day one." },
    { title: "Built for Change", desc: "A clear structure that adapts without breaking." },
  ];
  const layers = ["Interface", "Logic", "Data & Permissions", "Infrastructure"];
  const stats = [
    { label: "Projects Delivered", value: "50+" },
    { label: "Client Satisfaction", value: "98%" },
    { label: "Avg Relationship", value: "5 Yrs" },
    { label: "Avg Efficiency Gain", value: "2.5x" },
  ];

  return (
    <div style={{ backgroundColor: COLOR.paper, padding: 20, fontFamily: "var(--font-sans)" }}>
      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <span style={{ color: COLOR.ink, fontSize: 13, fontWeight: 680 }}>V.</span>
        <div style={{ display: "flex", gap: 12 }}>
          {["Overview", "Features", "Architecture"].map((item, i) => (
            <span key={item} style={{ color: i === 0 ? COLOR.signal : COLOR.graphite, fontSize: 8.5, fontWeight: i === 0 ? 655 : 440 }}>
              {item}
            </span>
          ))}
        </div>
        <span style={{ backgroundColor: COLOR.signal, color: "#fff", fontSize: 8.5, fontWeight: 680, padding: "5px 10px", borderRadius: 4 }}>Request Demo</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {/* Left: text + features */}
        <div>
          <p style={{ color: COLOR.signal, fontSize: 8.5, fontWeight: 680, letterSpacing: "0.05em", textTransform: "uppercase", margin: "0 0 6px 0" }}>Product Health</p>
          <p style={{ color: COLOR.ink, fontSize: 15, fontWeight: 655, lineHeight: 1.25, margin: "0 0 10px 0" }}>
            Built as a Whole.
            <br />
            Designed to Last.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {features.map((f) => (
              <div key={f.title} style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                <span style={{ width: 6, height: 6, borderRadius: 2, backgroundColor: COLOR.signal, marginTop: 3, flexShrink: 0 }} />
                <div>
                  <p style={{ color: COLOR.ink, fontSize: 9, fontWeight: 620, margin: 0 }}>{f.title}</p>
                  <p style={{ color: COLOR.graphite, fontSize: 8, margin: 0, lineHeight: 1.4 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: layered stack */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, justifyContent: "center" }}>
          {layers.map((layer, i) => (
            <div
              key={layer}
              style={{
                backgroundColor: COLOR.paperDeep,
                border: `1px solid ${COLOR.border}`,
                borderRadius: 5,
                padding: "8px 10px",
                marginLeft: i * 8,
                boxShadow: "0 2px 6px rgba(20,19,17,0.04)",
              }}
            >
              <p style={{ color: COLOR.ink, fontSize: 9, fontWeight: 620, margin: 0 }}>{layer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stat row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 18, paddingTop: 14, borderTop: `1px solid ${COLOR.border}` }}>
        {stats.map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <p style={{ color: COLOR.ink, fontSize: 13, fontWeight: 680, margin: "0 0 2px 0" }}>{s.value}</p>
            <p style={{ color: COLOR.graphite, fontSize: 7.5, margin: 0, lineHeight: 1.3 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
