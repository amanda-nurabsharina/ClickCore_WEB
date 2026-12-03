import React from "react";

export function AppPlaceholder({
  name,
  subtitle,
  domainHint,
  port,
  apiHealthPath,
}: {
  name: string;
  subtitle: string;
  domainHint: string;
  port: number;
  apiHealthPath: string;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: "#0f172a",
        color: "#f8fafc",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: 560,
          width: "100%",
          background: "#1e293b",
          border: "1px solid #334155",
          borderRadius: 16,
          padding: "2rem",
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#38bdf8",
            marginBottom: 8,
          }}
        >
          ClickCore Platform · Phase 0 Ready
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 800 }}>
          {name}
        </h1>
        <p style={{ margin: "0 0 20px", color: "#cbd5e1", lineHeight: 1.6 }}>
          {subtitle}
        </p>
        <div
          style={{
            background: "#0f172a",
            borderRadius: 10,
            padding: "12px 16px",
            fontSize: 13,
            color: "#94a3b8",
            lineHeight: 1.8,
          }}
        >
          <div>
            <strong>Domain target:</strong> <code>{domainHint}</code>
          </div>
          <div>
            <strong>Local port:</strong> <code>:{port}</code>
          </div>
          <div>
            <strong>API health:</strong> <code>{apiHealthPath}</code>
          </div>
        </div>
      </div>
    </main>
  );
}
