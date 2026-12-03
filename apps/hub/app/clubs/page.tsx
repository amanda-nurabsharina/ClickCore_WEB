import { HubLayout } from "@/components/HubLayout";

export const dynamic = "force-dynamic";

export default async function ClubsDirectoryPage() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  let clubs: Array<{ id: number; slug: string; name: string; city?: string; province?: string; primary_host?: string }> = [];
  try {
    const res = await fetch(`${apiUrl}/api/v1/public/hub/clubs`, { cache: "no-store" });
    const json = await res.json();
    if (json?.success) clubs = json.data || [];
  } catch {}

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8 }}>Direktori Klub Renang</h1>
        <p style={{ color: "#64748b", marginBottom: 24 }}>Klub renang yang tergabung dalam ekosistem ClickCore Club.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {clubs.map((c) => (
            <div key={c.id} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 18 }}>
              <strong style={{ fontSize: 18 }}>{c.name}</strong>
              <div style={{ fontSize: 13, color: "#64748b", margin: "4px 0 12px" }}>{c.city || "-"}, {c.province || "Indonesia"}</div>
              {c.primary_host && (
                <a href={`https://${c.primary_host}`} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>
                  Kunjungi Website Klub →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </HubLayout>
  );
}
