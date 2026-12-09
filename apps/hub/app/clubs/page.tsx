import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export const dynamic = "force-dynamic";

export default async function ClubsDirectoryPage() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  let clubs: Array<{ id: number; slug: string; name: string; city?: string; province?: string; primary_host?: string }> = [];
  let athletes: Array<{ id: number; public_slug: string; full_name: string; gender: string; birth_year?: number; province?: string }> = [];

  try {
    const [cRes, aRes] = await Promise.all([
      fetch(`${apiUrl}/api/v1/public/hub/clubs`, { cache: "no-store" }),
      fetch(`${apiUrl}/api/v1/public/hub/athletes`, { cache: "no-store" }),
    ]);
    const cJson = await cRes.json();
    const aJson = await aRes.json();
    if (cJson?.success) clubs = cJson.data || [];
    if (aJson?.success) athletes = aJson.data || [];
  } catch {}

  return (
    <HubLayout>
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <span style={{ display: "inline-block", padding: "5px 12px", borderRadius: 999, background: "#e0f2fe", color: "#0284c7", fontSize: 12, fontWeight: 700 }}>
          CLUB COMMUNITY
        </span>
        <h1 style={{ fontSize: 32, fontWeight: 900, margin: "10px 0 8px" }}>Komunitas Klub &amp; Atlet ClickCore</h1>
        <p style={{ color: "#64748b", marginBottom: 28 }}>
          Jelajahi klub renang mitra beserta website resminya serta profil atlet terdaftar di ekosistem ClickCore.
        </p>

        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 14 }}>Klub Renang Mitra ({clubs.length})</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 40 }}>
          {clubs.map((c) => (
            <div key={c.id} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <strong style={{ fontSize: 18 }}>{c.name}</strong>
              <div style={{ fontSize: 13, color: "#64748b", margin: "4px 0 12px" }}>{c.city || "-"}, {c.province || "Indonesia"}</div>
              {c.primary_host && (
                <a href={`https://${c.primary_host}`} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>
                  {c.primary_host} →
                </a>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>Atlet Terdaftar ({athletes.length})</h2>
          <Link href="/athletes" style={{ fontSize: 13, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>
            Cari semua atlet →
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {athletes.slice(0, 12).map((a) => (
            <Link key={a.id} href={`/athletes/${a.public_slug}`} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, textDecoration: "none", color: "#0f172a" }}>
              <strong style={{ fontSize: 15 }}>{a.full_name}</strong>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                {a.gender} · {a.birth_year ? `Lahir ${a.birth_year}` : "KU"} · {a.province || "Indonesia"}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </HubLayout>
  );
}
