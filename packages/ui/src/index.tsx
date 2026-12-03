"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavItem {
  href: string;
  label: string;
  group?: string;
}

export function AdminShell({
  brand,
  subtitle,
  tenantName,
  navItems,
  onLogout,
  children,
}: {
  brand: string;
  subtitle: string;
  tenantName?: string;
  navItems: NavItem[];
  onLogout: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const groups = Array.from(new Set(navItems.map((n) => n.group || "MENU")));

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <aside
        style={{
          width: 256,
          background: "#0f172a",
          color: "#f8fafc",
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ paddingBottom: 16, borderBottom: "1px solid #1e293b", marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#38bdf8", letterSpacing: "0.08em" }}>
              {brand}
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, marginTop: 4 }}>
              {tenantName || subtitle}
            </div>
          </div>

          <nav style={{ display: "grid", gap: 16 }}>
            {groups.map((grp) => (
              <div key={grp}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    color: "#64748b",
                    letterSpacing: "0.08em",
                    marginBottom: 6,
                    paddingLeft: 8,
                  }}
                >
                  {grp}
                </div>
                <div style={{ display: "grid", gap: 4 }}>
                  {navItems
                    .filter((i) => (i.group || "MENU") === grp)
                    .map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          style={{
                            display: "block",
                            padding: "8px 12px",
                            borderRadius: 8,
                            fontSize: 13,
                            fontWeight: active ? 700 : 500,
                            textDecoration: "none",
                            background: active ? "#0284c7" : "transparent",
                            color: active ? "#ffffff" : "#cbd5e1",
                          }}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <button
          onClick={onLogout}
          style={{
            width: "100%",
            padding: "9px 12px",
            borderRadius: 8,
            border: "1px solid #334155",
            background: "transparent",
            color: "#fca5a5",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Keluar (Logout)
        </button>
      </aside>

      <main style={{ flex: 1, padding: "2rem", overflowX: "auto" }}>{children}</main>
    </div>
  );
}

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
          ClickCore Platform
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 800 }}>{name}</h1>
        <p style={{ margin: "0 0 20px", color: "#cbd5e1", lineHeight: 1.6 }}>{subtitle}</p>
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
