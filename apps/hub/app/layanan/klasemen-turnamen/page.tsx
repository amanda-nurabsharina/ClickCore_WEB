import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export default function KlasemenTurnamenPage() {
  return (
    <HubLayout>
      <section style={{ maxWidth: 1020, margin: "0 auto", padding: "3.5rem 1.5rem" }}>
        <span style={{ display: "inline-block", padding: "5px 12px", borderRadius: 999, background: "#e0f2fe", color: "#0284c7", fontSize: 12, fontWeight: 700 }}>
          LAYANAN PENYELENGGARA &amp; EO
        </span>
        <h1 style={{ fontSize: 36, fontWeight: 900, margin: "12px 0 12px" }}>Manajemen Klasemen Turnamen</h1>
        <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.7, maxWidth: 720 }}>
          Sistem lomba dan papan klasemen real-time untuk Event Organizer (EO), Pengcab, maupun klub penyelenggara kejuaraan. Mulai dari pendaftaran online, generator heat center-out 3–12 lintasan, input waktu juri, hingga live scoreboard dan e-sertifikat QR.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, margin: "28px 0" }}>
          {[
            { t: "Heat Center-Out Otomatis", d: "Susun seri dan lintasan tercepat di tengah kolam secara otomatis." },
            { t: "Live Scoreboard SSE", d: "Tayangkan hasil seri, medali klub, dan peringkat secara real-time." },
            { t: "Sinkronisasi Ranking Hub", d: "Hasil resmi otomatis masuk klasemen waktu dan profil atlet." },
          ].map((c) => (
            <div key={c.t} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 17 }}>{c.t}</h3>
              <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.55 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/signup?type=organizer" style={{ padding: "11px 22px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 14 }}>
            Daftarkan Kejuaraan (Trial 14 Hari)
          </Link>
          <Link href="/rankings" style={{ padding: "11px 22px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontWeight: 700, fontSize: 14 }}>
            Lihat Papan Klasemen
          </Link>
        </div>
      </section>
    </HubLayout>
  );
}
