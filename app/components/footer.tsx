"use client";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5e5e5", padding: "32px 32px" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 14,
            color: "#a3a3a3",
          }}
        >
          tanstack<span style={{ color: "#f97316" }}>-init</span>
        </span>
        <div style={{ display: "flex", gap: 24 }}>
          {[
            {
              label: "npm",
              href: "https://www.npmjs.com/package/tanstack-init",
            },
            {
              label: "GitHub",
              href: "https://github.com/Stanley-enumahh/Tanstack-init",
            },
            { label: "TanStack Docs", href: "https://tanstack.com/query" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: 13,
                color: "#a3a3a3",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "#171717")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "#a3a3a3")
              }
            >
              {l.label}
            </a>
          ))}
        </div>
        <p style={{ fontSize: 12, color: "#a3a3a3" }}>
          Built by stanley-enumah
        </p>
      </div>
    </footer>
  );
}
