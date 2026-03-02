const steps = [
  {
    num: "01",
    icon: "⚡",
    title: "Run the command",
    desc: (
      <>
        Inside your project, run{" "}
        <code
          style={{
            fontSize: 12,
            background: "#f5f5f5",
            color: "#f97316",
            padding: "2px 6px",
            borderRadius: 4,
            fontFamily: "var(--font-dm-mono)",
          }}
        >
          pnpm dlx tanstack-init
        </code>
        . No global install needed.
      </>
    ),
  },
  {
    num: "02",
    icon: "🎯",
    title: "Answer 2 questions",
    desc: "Pick your framework — Vite or Next.js. Choose whether to include devtools. That's it.",
  },
  {
    num: "03",
    icon: "🚀",
    title: "Start building",
    desc: (
      <>
        Everything is wired up.{" "}
        <code
          style={{
            fontSize: 12,
            background: "#f5f5f5",
            color: "#f97316",
            padding: "2px 6px",
            borderRadius: 4,
            fontFamily: "var(--font-dm-mono)",
          }}
        >
          QueryClientProvider
        </code>{" "}
        wraps your app. Start writing queries immediately.
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section style={{ padding: "96px 32px", borderTop: "1px solid #f5f5f5" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 11,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#f97316",
            marginBottom: 16,
          }}
        >
          How it works
        </p>
        <h2
          style={{
            fontSize: "clamp(28px, 3vw, 40px)",
            fontWeight: 300,
            letterSpacing: -1.5,
            marginBottom: 56,
          }}
        >
          Three steps. <strong style={{ fontWeight: 600 }}>Zero config.</strong>
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            border: "1px solid #e5e5e5",
            borderRadius: 20,
            overflow: "hidden",
          }}
          className="steps-grid"
        >
          {steps.map((step, i) => (
            <div
              key={step.num}
              style={{
                padding: "40px 36px",
                background: "white",
                borderRight: i < 2 ? "1px solid #e5e5e5" : "none",
              }}
              className="step-card"
            >
              <p
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: 11,
                  color: "#a3a3a3",
                  letterSpacing: 1,
                  marginBottom: 20,
                }}
              >
                {step.num}
              </p>
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: "#fafafa",
                  border: "1px solid #e5e5e5",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  marginBottom: 20,
                }}
              >
                {step.icon}
              </div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  marginBottom: 10,
                  letterSpacing: -0.4,
                }}
              >
                {step.title}
              </h3>
              <p style={{ fontSize: 14, color: "#737373", lineHeight: 1.7 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; }
          .step-card { border-right: none !important; border-bottom: 1px solid #e5e5e5; }
          .step-card:last-child { border-bottom: none; }
        }
      `}</style>
    </section>
  );
}
