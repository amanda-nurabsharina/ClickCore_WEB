import Link from "next/link";
import React from "react";

export function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "system-ui, -apple-system, sans-serif", color: "#0f172a", background: "#ffffff" }}>
      <header style={{ borderBottom: "1px solid #e2e8f0", background: "#ffffff", color: "#0f172a", padding: "0.9rem 2rem", position: "sticky", top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <Link href="/" style={{ textDecoration: "none", color: "#0f172a", fontWeight: 900, fontSize: 19, letterSpacing: "-0.02em" }}>
            ClickCore <span style={{ color: "#0284c7" }}>Hub</span>
          </Link>
          <nav style={{ display: "flex", gap: 18, alignItems: "center", fontSize: 14, flexWrap: "wrap" }}>
            <Link href="/meets" style={{ color: "#334155", textDecoration: "none", fontWeight: 600 }}>Turnamen</Link>
            <Link href="/athletes" style={{ color: "#334155", textDecoration: "none", fontWeight: 600 }}>Atlet</Link>
            <Link href="/rankings" style={{ color: "#334155", textDecoration: "none", fontWeight: 600 }}>Ranking</Link>
            <Link href="/records" style={{ color: "#334155", textDecoration: "none", fontWeight: 600 }}>Rekor</Link>
            <Link href="/clubs" style={{ color: "#334155", textDecoration: "none", fontWeight: 600 }}>Klub</Link>
            <Link href="/pricing" style={{ color: "#0284c7", textDecoration: "none", fontWeight: 700 }}>Produk SaaS</Link>
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", color: "#64748b", padding: "2.5rem 2rem", fontSize: 13 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <strong style={{ color: "#0f172a", fontSize: 15 }}>ClickCore Ecosystem</strong>
            <div style={{ marginTop: 4 }}>ClickCore Club · ClickCore Tournament · ClickCore Hub</div>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <Link href="/club" style={{ color: "#475569", textDecoration: "none" }}>ClickCore Club</Link>
            <Link href="/tournament" style={{ color: "#475569", textDecoration: "none" }}>ClickCore Turnamen</Link>
            <Link href="/pricing" style={{ color: "#475569", textDecoration: "none" }}>Harga</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
