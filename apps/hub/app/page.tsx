import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export const dynamic = "force-dynamic";

async function getHomeData() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  try {
    const res = await fetch(`${apiUrl}/api/v1/public/hub/home`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.success ? json.data : null;
  } catch {
    return null;
  }
}

export default async function HubHomePage() {
  const data = await getHomeData();
  const stats = data?.stats || { clubs: 0, athletes: 0, meets: 0 };
  const meets: Array<{ id: number; slug: string; name: string; location: string; pool_length: string; event_start_date?: string }> = data?.featured_meets || [];

  return (
    <HubLayout>
      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)", color: "#0f172a", padding: "5rem 2rem", borderBottom: "1px solid #bae6fd" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7", letterSpacing: "0.08em", marginBottom: 10 }}>
            EKOSISTEM RENANG TERPADU INDONESIA
          </div>
          <h1 style={{ fontSize: 44, fontWeight: 900, margin: "0 0 16px", maxWidth: 780, lineHeight: 1.15 }}>
            {data?.site?.app_name || "Satu Platform untuk Klub, Kejuaraan, dan Ranking Atlet Renang."}
          </h1>
          <p style={{ fontSize: 18, color: "#334155", maxWidth: 660, lineHeight: 1.6, margin: "0 0 28px" }}>
            {data?.site?.app_tagline || "Kelola klub di ClickCore Club, jalankan kejuaraan di ClickCore, dan pantau live result serta rekor nasional atlet di ClickCore Hub."}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/meets" style={{ padding: "12px 22px", borderRadius: 10, background: "#0284c7", color: "#fff", textDecoration: "none", fontWeight: 700 }}>
              Lihat Turnamen &amp; Live Result
            </Link>
            <Link href="/rankings" style={{ padding: "12px 22px", borderRadius: 10, border: "1px solid #0284c7", background: "#ffffff", color: "#0284c7", textDecoration: "none", fontWeight: 700 }}>
              Cek Ranking Atlet
            </Link>
            <Link href="/pricing" style={{ padding: "12px 22px", borderRadius: 10, border: "1px solid #cbd5e1", background: "#ffffff", color: "#0f172a", textDecoration: "none", fontWeight: 700 }}>
              Coba SaaS untuk Klub / EO
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginTop: 40, maxWidth: 600 }}>
            {[
              { label: "Klub Terdaftar", val: stats.clubs },
              { label: "Turnamen Published", val: stats.meets },
              { label: "Atlet Terdata", val: stats.athletes },
            ].map((s) => (
              <div key={s.label} style={{ background: "#ffffff", border: "1px solid #bae6fd", borderRadius: 12, padding: "14px 18px" }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: "#0284c7" }}>{s.val}</div>
                <div style={{ fontSize: 12, color: "#475569", fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={{ padding: "4rem 2rem", maxWidth: 1180, margin: "0 auto" }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 20 }}>Produk Ekosistem ClickCore</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 18 }}>
          <div style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: 24, background: "#ffffff" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>UNTUK KLUB RENANG</div>
            <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>ClickCore Club</h3>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.6 }}>
              Admin anggota, coach &amp; payroll, buku kas, time trial internal, raport atlet, plus website landing klub otomatis di subdomain sendiri.
            </p>
            <Link href="/club" style={{ fontSize: 14, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>Pelajari ClickCore Club →</Link>
          </div>
          <div style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: 24, background: "#ffffff" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>UNTUK PENYELENGGARA LOMBA</div>
            <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>ClickCore Turnamen</h3>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.6 }}>
              Setup nomor lomba, pendaftaran online &amp; team entry, verifikasi bayar, buku acara/heat otomatis, input hasil live, hingga e-sertifikat.
            </p>
            <Link href="/tournament" style={{ fontSize: 14, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>Pelajari ClickCore Turnamen →</Link>
          </div>
          <div style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: 24, background: "#ffffff" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>PORTAL PUBLIK &amp; DATA</div>
            <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>ClickCore Hub</h3>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.6 }}>
              Satu profil atlet lintas kejuaraan, best time 25m &amp; 50m, ranking nasional/provinsi, rekor, dan live scoreboard turnamen.
            </p>
            <Link href="/athletes" style={{ fontSize: 14, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>Cari Profil Atlet →</Link>
          </div>
        </div>
      </section>

      {/* FEATURED MEETS */}
      <section style={{ background: "#f8fafc", padding: "4rem 2rem", borderTop: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Kejuaraan Terbaru</h2>
            <Link href="/meets" style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>Lihat semua →</Link>
          </div>
          {meets.length === 0 ? (
            <p style={{ color: "#64748b" }}>Belum ada turnamen yang dipublikasikan.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {meets.map((m) => (
                <Link key={m.id} href={`/meets/${m.slug}`} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, textDecoration: "none", color: "#0f172a" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>Kolam {m.pool_length} · {m.event_start_date?.slice(0, 10) || "Jadwal Segera"}</div>
                  <h3 style={{ margin: "6px 0", fontSize: 18 }}>{m.name}</h3>
                  <div style={{ fontSize: 13, color: "#64748b" }}>{m.location || "Lokasi belum diisi"}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </HubLayout>
  );
}
