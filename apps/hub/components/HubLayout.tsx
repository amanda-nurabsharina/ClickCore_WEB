"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export function HubLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"produk" | "layanan" | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpenMenu(null);
  }, [pathname]);

  function handleNavClick() {
    setOpenMenu(null);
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
      onClick={() => openMenu && setOpenMenu(null)}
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

            {/* Produk Dropdown */}
            <div style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "produk" ? null : "produk")}
                className="cc-nav-link"
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  fontSize: 14,
                  fontWeight: 600,
                  color: openMenu === "produk" ? "#0284c7" : "#334155",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontFamily: "inherit",
                }}
              >
                Produk <span style={{ fontSize: 11 }}>▾</span>
              </button>
              {openMenu === "produk" && (
                <div
                  className="cc-dropdown"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 12px)",
                    left: 0,
                    width: 290,
                    background: "#ffffff",
                    border: "1px solid #e0f2fe",
                    borderRadius: 16,
                    padding: 10,
                    boxShadow: "0 12px 32px rgba(15,23,42,0.1)",
                    display: "grid",
                    gap: 4,
                  }}
                >
                  <Link
                    href="/tournament"
                    onClick={handleNavClick}
                    className="cc-nav-link"
                    style={{ display: "flex", gap: 12, padding: 10, borderRadius: 10, textDecoration: "none", color: "#0f172a" }}
                  >
                    <span style={{ fontSize: 18, color: "#0284c7" }}>🏆</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>ClickCore Hub</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>Halaman Turnamen &amp; Operasional Lomba</div>
                    </div>
                  </Link>
                  <Link
                    href="/club"
                    onClick={handleNavClick}
                    className="cc-nav-link"
                    style={{ display: "flex", gap: 12, padding: 10, borderRadius: 10, textDecoration: "none", color: "#0f172a" }}
                  >
                    <span style={{ fontSize: 18, color: "#0284c7" }}>⚙️</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>ClickCore Club</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>Halaman Manajemen Klub &amp; Akademi</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Layanan Kami Dropdown */}
            <div style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "layanan" ? null : "layanan")}
                className="cc-nav-link"
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  fontSize: 14,
                  fontWeight: 600,
                  color: openMenu === "layanan" ? "#0284c7" : "#334155",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontFamily: "inherit",
                }}
              >
                Layanan Kami <span style={{ fontSize: 11 }}>▾</span>
              </button>
              {openMenu === "layanan" && (
                <div
                  className="cc-dropdown"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 12px)",
                    left: 0,
                    width: 320,
                    background: "#ffffff",
                    border: "1px solid #e0f2fe",
                    borderRadius: 16,
                    padding: 10,
                    boxShadow: "0 12px 32px rgba(15,23,42,0.1)",
                    display: "grid",
                    gap: 4,
                  }}
                >
                  <Link
                    href="/layanan/klasemen-turnamen"
                    onClick={handleNavClick}
                    className="cc-nav-link"
                    style={{ display: "flex", gap: 12, padding: 10, borderRadius: 10, textDecoration: "none", color: "#0f172a" }}
                  >
                    <span style={{ fontSize: 18, color: "#0284c7" }}>🏆</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>Manajemen Klasemen Turnamen</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>Sistem lomba &amp; papan klasemen untuk EO</div>
                    </div>
                  </Link>
                  <Link
                    href="/layanan/kemitraan-klub"
                    onClick={handleNavClick}
                    className="cc-nav-link"
                    style={{ display: "flex", gap: 12, padding: 10, borderRadius: 10, textDecoration: "none", color: "#0f172a" }}
                  >
                    <span style={{ fontSize: 18, color: "#0284c7" }}>🏟️</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>Kemitraan Klub (Club Associate)</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>Klub mitra dapat landing page resmi</div>
                    </div>
                  </Link>
                  <Link
                    href="/layanan/kemitraan-atlet"
                    onClick={handleNavClick}
                    className="cc-nav-link"
                    style={{ display: "flex", gap: 12, padding: 10, borderRadius: 10, textDecoration: "none", color: "#0f172a" }}
                  >
                    <span style={{ fontSize: 18, color: "#ea580c" }}>🏅</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>Kemitraan Atlet (Atlet Associate)</div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>Atlet mandiri profil resmi &amp; daftar lomba</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/clubs"
              onClick={handleNavClick}
              className="cc-nav-link"
              style={{
                color: pathname === "/clubs" ? "#0284c7" : "#334155",
                textDecoration: "none",
                fontWeight: pathname === "/clubs" ? 700 : 600,
              }}
            >
              Club Community
            </Link>
            <Link
              href="/pricing"
              onClick={handleNavClick}
              className="cc-nav-link"
              style={{
                color: pathname === "/pricing" ? "#0284c7" : "#334155",
                textDecoration: "none",
                fontWeight: pathname === "/pricing" ? 700 : 600,
              }}
            >
              Penawaran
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
