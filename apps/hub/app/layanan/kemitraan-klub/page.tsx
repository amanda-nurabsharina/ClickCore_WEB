import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export default function KemitraanKlubPage() {
  return (
    <HubLayout>
      <section style={{ maxWidth: 1020, margin: "0 auto", padding: "3.5rem 1.5rem" }}>
        <span style={{ display: "inline-block", padding: "5px 12px", borderRadius: 999, background: "#e0f2fe", color: "#0284c7", fontSize: 12, fontWeight: 700 }}>
          CLUB ASSOCIATE
        </span>
        <h1 style={{ fontSize: 36, fontWeight: 900, margin: "12px 0 12px" }}>Kemitraan Klub (Club Associate)</h1>
        <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.7, maxWidth: 720 }}>
          Setiap klub mitra mendapatkan dashboard manajemen internal (anggota, pelatih, payroll, kas, time trial, raport) sekaligus landing page resmi di subdomain <code>{"{namaklub}.clickcore.id"}</code> yang terhubung langsung dengan ClickCore Hub.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, margin: "28px 0" }}>
          {[
            { t: "Landing Page Resmi Klub", d: "Tampil profesional di {slug}.clickcore.id lengkap dengan CMS banner, program, pelatih, dan prestasi." },
            { t: "Team Entry 1-Klik", d: "Daftarkan banyak atlet klub sekaligus ke turnamen di ClickCore Hub tanpa input ulang biodata." },
            { t: "Update PB Otomatis", d: "Hasil resmi kejuaraan langsung memperbarui Personal Best atlet di database klub." },
          ].map((c) => (
            <div key={c.t} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 17 }}>{c.t}</h3>
              <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.55 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/signup?type=club" style={{ padding: "11px 22px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 14 }}>
            Gabung Club Associate (Trial 14 Hari)
          </Link>
          <Link href="/clubs" style={{ padding: "11px 22px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontWeight: 700, fontSize: 14 }}>
            Lihat Club Community
          </Link>
        </div>
      </section>
    </HubLayout>
  );
}
