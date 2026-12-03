import Link from "next/link";
import React from "react";

export function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "system-ui, -apple-system, sans-serif", color: "#0f172a", background: "#ffffff" }}>
      <header style={{ borderBottom: "1px solid #e2e8f0", background: "#0f172a", color: "#f8fafc", padding: "0.9rem 2rem", position: "sticky", top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <Link href="/" style={{ textDecoration: "none", color: "#fff", fontWeight: 900, fontSize: 19, letterSpacing: "-0.02em" }}>
            ClickCore <span style={{ color: "#38bdf8" }}>Hub</span>
          </Link>
          <nav style={{ display: "flex", gap: 18, alignItems: "center", fontSize: 14, flexWrap: "wrap" }}>
            <Link href="/meets" style={{ color: "#e2e8f0", textDecoration: "none", fontWeight: 600 }}>Turnamen</Link>
            <Link href="/athletes" style={{ color: "#e2e8f0", textDecoration: "none", fontWeight: 600 }}>Atlet</Link>
            <Link href="/rankings" style={{ color: "#e2e8f0", textDecoration: "none", fontWeight: 600 }}>Ranking</Link>
            <Link href="/records" style={{ color: "#e2e8f0", textDecoration: "none", fontWeight: 600 }}>Rekor</Link>
            <Link href="/clubs" style={{ color: "#e2e8f0", textDecoration: "none", fontWeight: 600 }}>Klub</Link>
            <Link href="/pricing" style={{ color: "#38bdf8", textDecoration: "none", fontWeight: 700 }}>Produk SaaS</Link>
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer style={{ background: "#0f172a", color: "#94a3b8", padding: "2.5rem 2rem", fontSize: 13 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <strong style={{ color: "#fff", fontSize: 15 }}>ClickCore Ecosystem</strong>
            <div style={{ marginTop: 4 }}>ClickCore Club · ClickCore Tournament · ClickCore Hub</div>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <Link href="/club" style={{ color: "#cbd5e1", textDecoration: "none" }}>ClickCore Club</Link>
            <Link href="/tournament" style={{ color: "#cbd5e1", textDecoration: "none" }}>ClickCore Turnamen</Link>
            <Link href="/pricing" style={{ color: "#cbd5e1", textDecoration: "none" }}>Harga</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
