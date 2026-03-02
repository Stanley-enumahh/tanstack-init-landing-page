const viteFiles = [
  {
    icon: "📄",
    name: "queryClient.ts",
    desc: "QueryClient with sensible defaults — 5 min stale time, 2 retries.",
    tag: "created",
  },
  {
    icon: "🪝",
    name: "useExampleQuery.ts",
    desc: "A ready-to-use example hook fetching from JSONPlaceholder.",
    tag: "created",
  },
  {
    icon: "⚙️",
    name: "main.tsx",
    desc: "Automatically wrapped with QueryClientProvider and optional devtools.",
    tag: "modified",
  },
];

const nextFiles = [
  {
    icon: "📄",
    name: "queryClient.ts",
    desc: "QueryClient with sensible defaults — 5 min stale time, 2 retries.",
    tag: "created",
  },
  {
    icon: "🛡️",
    name: "Providers.tsx",
    desc: '"use client" wrapper with QueryClientProvider and devtools.',
    tag: "created",
  },
  {
    icon: "🪝",
    name: "useExampleQuery.ts",
    desc: "A ready-to-use example hook fetching from JSONPlaceholder.",
    tag: "created",
  },
  {
    icon: "⚙️",
    name: "layout.tsx",
    desc: "Automatically updated to wrap children with Providers.",
    tag: "modified",
  },
];

function FileItem({
  icon,
  name,
  desc,
  tag,
}: {
  icon: string;
  name: string;
  desc: string;
  tag: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        padding: "12px 14px",
        background: "white",
        border: "1px solid #e5e5e5",
        borderRadius: 12,
        marginBottom: 6,
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          background: "#fafafa",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 12.5,
            fontWeight: 500,
            color: "#171717",
            marginBottom: 3,
          }}
        >
          {name}
        </p>
        <p style={{ fontSize: 12, color: "#a3a3a3", lineHeight: 1.5 }}>
          {desc}
        </p>
      </div>
      <span
        style={{
          fontSize: 10,
          fontFamily: "var(--font-dm-mono)",
          padding: "3px 8px",
          borderRadius: 100,
          flexShrink: 0,
          marginTop: 2,
          background: tag === "created" ? "#f0fdf4" : "#fff7ed",
          color: tag === "created" ? "#16a34a" : "#f97316",
          border: `1px solid ${tag === "created" ? "#bbf7d0" : "#fed7aa"}`,
        }}
      >
        {tag}
      </span>
    </div>
  );
}

function Card({
  icon,
  title,
  sub,
  files,
}: {
  icon: string;
  title: string;
  sub: string;
  files: typeof viteFiles;
}) {
  return (
    <div
      style={{
        background: "#fafafa",
        border: "1px solid #e5e5e5",
        borderRadius: 20,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "18px 20px",
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            background: "white",
            border: "1px solid #e5e5e5",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}
        >
          {icon}
        </div>
        <div>
          <p style={{ fontWeight: 600, fontSize: 14, letterSpacing: -0.3 }}>
            {title}
          </p>
          <p
            style={{
              fontSize: 11,
              color: "#a3a3a3",
              fontFamily: "var(--font-dm-mono)",
            }}
          >
            {sub}
          </p>
        </div>
      </div>
      <div style={{ padding: 12 }}>
        {files.map((f) => (
          <FileItem key={f.name} {...f} />
        ))}
      </div>
    </div>
  );
}

export default function WhatGetsCreated() {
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
          What gets created
        </p>
        <h2
          style={{
            fontSize: "clamp(28px, 3vw, 40px)",
            fontWeight: 300,
            letterSpacing: -1.5,
            marginBottom: 56,
          }}
        >
          Everything you need,{" "}
          <strong style={{ fontWeight: 600 }}>nothing you don&apos;t.</strong>
        </h2>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
          className="files-grid"
        >
          <Card
            icon="⚡"
            title="React + Vite"
            sub="src/ directory"
            files={viteFiles}
          />
          <Card
            icon="▲"
            title="Next.js"
            sub="app/ directory · App Router"
            files={nextFiles}
          />
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .files-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
