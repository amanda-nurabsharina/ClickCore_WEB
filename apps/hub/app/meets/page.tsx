import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export const dynamic = "force-dynamic";

export default async function HubMeetsPage() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  let meets: Array<{ id: number; slug: string; name: string; location: string; pool_length: string; organizer_name: string; event_start_date?: string }> = [];
  try {
    const res = await fetch(`${apiUrl}/api/v1/public/hub/meets`, { cache: "no-store" });
    const json = await res.json();
    if (json?.success) meets = json.data || [];
  } catch {}

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8 }}>Direktori Turnamen Renang</h1>
        <p style={{ color: "#64748b", marginBottom: 24 }}>Daftar kejuaraan resmi yang dipublikasikan melalui ClickCore.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16 }}>
          {meets.map((m) => (
            <Link key={m.id} href={`/meets/${m.slug}`} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, textDecoration: "none", color: "#0f172a" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>{m.organizer_name} · Kolam {m.pool_length}</div>
              <h2 style={{ margin: "6px 0", fontSize: 18 }}>{m.name}</h2>
              <div style={{ fontSize: 13, color: "#64748b" }}>{m.location || "-"} · {m.event_start_date?.slice(0, 10) || "Segera"}</div>
            </Link>
          ))}
        </div>
      </section>
    </HubLayout>
  );
}
