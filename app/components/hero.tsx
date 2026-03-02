"use client";
import { useState, useEffect, useRef } from "react";

const terminalLines = [
  { text: "T   tanstack-init", color: "#22d3ee", delay: 200 },
  { text: "|", color: "#404040", delay: 400 },
  { text: "o  Which framework are you using?", color: "#e5e5e5", delay: 700 },
  { text: "|  > React + Vite", color: "#22d3ee", delay: 1000 },
  { text: "|", color: "#404040", delay: 1300 },
  { text: "o  Add TanStack Query Devtools?", color: "#e5e5e5", delay: 1600 },
  { text: "|  Yes", color: "#22d3ee", delay: 1900 },
  { text: "|", color: "#404040", delay: 2100 },
  { text: "o  Installing TanStack Query...", color: "#737373", delay: 2400 },
  { text: "o  Dependencies installed!", color: "#4ade80", delay: 3300 },
  { text: "|", color: "#404040", delay: 3500 },
  { text: "o  Setting up templates...", color: "#737373", delay: 3700 },
  { text: "o  Templates ready!", color: "#4ade80", delay: 4500 },
  { text: "|", color: "#404040", delay: 4700 },
  {
    text: "—  ✔ All done! TanStack Query is ready to use.",
    color: "#4ade80",
    delay: 5000,
  },
];

const commands = [
  {
    pm: "pnpm",
    display: "pnpm dlx tanstack-init",
    cmd: "pnpm dlx tanstack-init",
  },
  { pm: "npm", display: "npx tanstack-init", cmd: "npx tanstack-init" },
  {
    pm: "yarn",
    display: "yarn dlx tanstack-init",
    cmd: "yarn dlx tanstack-init",
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  function runTerminal() {
    setVisibleLines([]);
    timers.current.forEach(clearTimeout);
    timers.current = [];
    terminalLines.forEach((line, i) => {
      const t = setTimeout(() => setVisibleLines((p) => [...p, i]), line.delay);
      timers.current.push(t);
    });
    timers.current.push(setTimeout(runTerminal, 7500));
  }

  useEffect(() => {
    runTerminal();
    return () => timers.current.forEach(clearTimeout);
  }, []);

  function copy() {
    navigator.clipboard.writeText(commands[activeTab].cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      style={{
        paddingTop: 100,
        paddingBottom: 80,
        paddingLeft: 32,
        paddingRight: 32,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* LEFT */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "#fff7ed",
              color: "#f97316",
              border: "1px solid #fed7aa",
              borderRadius: 100,
              padding: "4px 12px",
              fontSize: 12,
              fontFamily: "var(--font-dm-mono)",
              marginBottom: 24,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                background: "#f97316",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            v1.0.0 — now on npm
          </div>

          <h1
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: "-2px",
              marginBottom: 20,
            }}
          >
            TanStack Query,{" "}
            <strong style={{ fontWeight: 600, display: "block" }}>
              ready in <span style={{ color: "#f97316" }}>seconds.</span>
            </strong>
          </h1>

          <p
            style={{
              fontSize: 17,
              color: "#737373",
              fontWeight: 300,
              lineHeight: 1.7,
              marginBottom: 32,
              maxWidth: 400,
            }}
          >
            A CLI that installs and wires up TanStack Query into your existing
            React or Next.js project — automatically.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a
              href="https://www.npmjs.com/package/tanstack-init"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 22px",
                background: "#171717",
                color: "white",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "#404040")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "#171717")
              }
            >
              View on npm
            </a>
            <a
              href="https://github.com/Stanley-enumahh/Tanstack-init"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 22px",
                background: "white",
                color: "#171717",
                border: "1px solid #e5e5e5",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "#fafafa")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "white")
              }
            >
              GitHub →
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Install box */}
          <div
            style={{
              background: "#fafafa",
              border: "1px solid #e5e5e5",
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #e5e5e5",
                padding: "0 4px",
              }}
            >
              {commands.map((c, i) => (
                <button
                  key={c.pm}
                  onClick={() => setActiveTab(i)}
                  style={{
                    padding: "10px 16px",
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: 12,
                    color: activeTab === i ? "#171717" : "#a3a3a3",
                    borderTop: "none",
                    borderLeft: "none",
                    borderRight: "none",
                    borderBottom:
                      activeTab === i
                        ? "2px solid #f97316"
                        : "2px solid transparent",
                    marginBottom: -1,
                    background: "none",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  {c.pm}
                </button>
              ))}
            </div>
            <div style={{ padding: 16 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "white",
                  border: "1px solid #e5e5e5",
                  borderRadius: 12,
                  padding: "14px 16px",
                }}
              >
                <code
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: 14,
                    color: "#171717",
                  }}
                >
                  <span style={{ color: "#f97316" }}>
                    {commands[activeTab].pm === "npm"
                      ? "npx"
                      : commands[activeTab].pm}
                  </span>{" "}
                  {commands[activeTab].pm === "npm"
                    ? "tanstack-init"
                    : "dlx tanstack-init"}
                </code>
                <button
                  onClick={copy}
                  style={{
                    background: copied ? "#f0fdf4" : "none",
                    border: `1px solid ${copied ? "#bbf7d0" : "#e5e5e5"}`,
                    borderRadius: 8,
                    padding: "5px 12px",
                    fontSize: 12,
                    fontFamily: "var(--font-dm-mono)",
                    color: copied ? "#16a34a" : "#a3a3a3",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {copied ? "copied!" : "copy"}
                </button>
              </div>
            </div>
            <div
              style={{
                padding: "0 16px 14px",
                fontSize: 12,
                fontFamily: "var(--font-dm-mono)",
                color: "#a3a3a3",
              }}
            >
              // run inside your existing project folder
            </div>
          </div>

          {/* Terminal */}
          <div
            style={{
              background: "#1c1a18",
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
            }}
          >
            <div
              style={{
                background: "#272420",
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                borderBottom: "1px solid #333028",
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#ff5f57",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#febc2e",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#28c840",
                }}
              />
              <span
                style={{
                  marginLeft: 8,
                  fontSize: 11,
                  color: "#666",
                  fontFamily: "var(--font-dm-mono)",
                }}
              >
                tanstack-init
              </span>
            </div>
            <div
              style={{
                padding: "20px 22px",
                minHeight: 280,
                fontFamily: "var(--font-dm-mono)",
                fontSize: 13,
                lineHeight: 1.8,
              }}
            >
              {terminalLines.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color: line.color,
                    opacity: visibleLines.includes(i) ? 1 : 0,
                    transform: visibleLines.includes(i)
                      ? "translateY(0)"
                      : "translateY(4px)",
                    transition: "opacity 0.3s, transform 0.3s",
                  }}
                >
                  {line.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
