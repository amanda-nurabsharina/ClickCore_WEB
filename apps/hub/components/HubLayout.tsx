"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

export function HubLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  function handleNavClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        color: "#0f172a",
        background: "#f8fafc",
      }}
    >
      {/* TOPBAR (Tanpa tombol Masuk Portal) */}
      <header
        style={{
          borderBottom: "1px solid #e2e8f0",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          position: "sticky",
          top: 0,
          zIndex: 40,
          transition: "box-shadow 200ms ease",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0.85rem 1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          {/* BRAND */}
          <Link
            href="/"
            onClick={handleNavClick}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
              color: "#0f172a",
              fontWeight: 800,
              fontSize: 17,
              letterSpacing: "-0.02em",
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: "999px",
                background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 900,
                fontSize: 15,
                boxShadow: "0 2px 8px rgba(2,132,199,0.28)",
              }}
            >
              ≈
            </span>
            <span>clickcore.id</span>
          </Link>

          {/* NAV */}
          <nav style={{ display: "flex", gap: 22, alignItems: "center", fontSize: 14, flexWrap: "wrap" }}>
            <Link
              href="/"
              onClick={handleNavClick}
              className="cc-nav-link"
              style={{
                color: pathname === "/" ? "#0284c7" : "#334155",
                textDecoration: "none",
                fontWeight: pathname === "/" ? 700 : 600,
              }}
            >
              Beranda
            </Link>

            <Link
              href="/hub"
              onClick={handleNavClick}
              className="cc-nav-link"
              style={{
                color: pathname === "/hub" || pathname === "/tournament" ? "#0284c7" : "#334155",
                textDecoration: "none",
                fontWeight: pathname === "/hub" || pathname === "/tournament" ? 700 : 600,
              }}
            >
              ClickCore Hub
            </Link>

            <Link
              href="/club"
              onClick={handleNavClick}
              className="cc-nav-link"
              style={{
                color: pathname === "/club" ? "#0284c7" : "#334155",
                textDecoration: "none",
                fontWeight: pathname === "/club" ? 700 : 600,
              }}
            >
              ClickCore Club
            </Link>
          </nav>

          {/* SINGLE CTA (No Masuk Portal) */}
          <Link
            href="/meets"
            onClick={handleNavClick}
            className="cc-btn"
            style={{
              padding: "9px 18px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 700,
              boxShadow: "0 4px 12px rgba(2,132,199,0.28)",
            }}
          >
            🔍 Cari &amp; Daftar Lomba
          </Link>
        </div>
      </header>

      <main key={pathname} className="cc-page-transition" style={{ flex: 1 }}>
        {children}
      </main>

      {/* BLUE GRADIENT FOOTER */}
      <footer style={{ padding: "2rem 1.5rem 3rem", background: "#f8fafc" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            borderRadius: 20,
            background: "linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #0ea5e9 100%)",
            color: "#ffffff",
            padding: "2rem 2.25rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 20,
            boxShadow: "0 12px 30px rgba(2,132,199,0.22)",
          }}
        >
          <div style={{ maxWidth: 420 }}>
            <strong style={{ fontSize: 17 }}>ClickCore Hub</strong>
            <p style={{ margin: "6px 0 0", fontSize: 12, color: "#e0f2fe", lineHeight: 1.6 }}>
              Portal kalender kejuaraan, papan klasemen waktu atlet, dan sistem operasional perlombaan akuatik yang terhubung dengan ClickCore Club.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { href: "/rankings", label: "Klasemen Waktu" },
              { href: "/meets", label: "Agenda Lomba" },
              { href: "/clubs", label: "Club Community" },
              { href: "/meets", label: "Cari & Daftar Lomba" },
              { href: "/signup?type=organizer", label: "Daftarkan Kejuaraan" },
            ].map((pill) => (
              <Link
                key={pill.label}
                href={pill.href}
                onClick={handleNavClick}
                className="cc-btn"
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.16)",
                  border: "1px solid rgba(255,255,255,0.28)",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
