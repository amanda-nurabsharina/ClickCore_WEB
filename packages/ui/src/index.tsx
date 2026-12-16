"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavItem {
  href: string;
  label: string;
  group?: string;
  icon?: React.ReactNode;
}

export function AdminShell({
  brand,
  subtitle,
  tenantName,
  navItems,
  onLogout,
  footerAction,
  children,
}: {
  brand: string;
  subtitle: string;
  tenantName?: string;
  navItems: NavItem[];
  onLogout: () => void;
  footerAction?: React.ReactNode;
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
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      <aside
        style={{
          width: 268,
          background: "#ffffff",
          color: "#0f172a",
          borderRight: "1px solid #e2e8f0",
          padding: "1.25rem 1rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
        <div>
          <div
            style={{
              padding: "0.85rem 0.95rem",
              borderRadius: 14,
              background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
              border: "1px solid #bae6fd",
              marginBottom: 20,
            }}
          >
            <div style={{ fontSize: 10.5, fontWeight: 800, color: "#0284c7", letterSpacing: "0.09em" }}>
              {brand}
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 800, marginTop: 3, color: "#0f172a" }}>
              {tenantName || subtitle}
            </div>
          </div>

          <nav style={{ display: "grid", gap: 18 }}>
            {groups.map((grp) => (
              <div key={grp}>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    color: "#94a3b8",
                    letterSpacing: "0.08em",
                    marginBottom: 8,
                    paddingLeft: 10,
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
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "9px 12px",
                            borderRadius: 10,
                            fontSize: 13.5,
                            fontWeight: active ? 700 : 600,
                            textDecoration: "none",
                            background: active ? "linear-gradient(135deg, #0284c7, #0369a1)" : "transparent",
                            color: active ? "#ffffff" : "#334155",
                            boxShadow: active ? "0 4px 12px rgba(2, 132, 199, 0.22)" : "none",
                            transition: "all 0.15s ease",
                          }}
                        >
                          {item.icon && (
                            <span style={{ display: "inline-flex", opacity: active ? 1 : 0.75 }}>
                              {item.icon}
                            </span>
                          )}
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div style={{ display: "grid", gap: 8, paddingTop: 16, borderTop: "1px solid #f1f5f9" }}>
          {footerAction}
          <button
            onClick={onLogout}
          style={{
            width: "100%",
            padding: "9px 12px",
            borderRadius: 8,
            border: "1px solid #fecaca",
            background: "#fef2f2",
            color: "#dc2626",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Keluar (Logout)
        </button>
        </div>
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
        background: "#f8fafc",
        color: "#0f172a",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: 560,
          width: "100%",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 16,
          padding: "2rem",
          boxShadow: "0 4px 20px rgba(15,23,42,0.05)",
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#0284c7",
            marginBottom: 8,
          }}
        >
          ClickCore Platform
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 800 }}>{name}</h1>
        <p style={{ margin: "0 0 20px", color: "#475569", lineHeight: 1.6 }}>{subtitle}</p>
        <div
          style={{
            background: "#f1f5f9",
            borderRadius: 10,
            padding: "12px 16px",
            fontSize: 13,
            color: "#475569",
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
