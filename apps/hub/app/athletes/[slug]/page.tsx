import { formatMSToTime } from "@clickcore/swim-utils";
import { HubLayout } from "@/components/HubLayout";

export const dynamic = "force-dynamic";

export default async function AthleteProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  let data: {
    athlete: { full_name: string; gender: string; birth_year?: number; province?: string; nationality: string };
    club_name?: string;
    best_times: Array<{ id: number; event_key: string; pool_length: string; time_ms: number; wa_points: number; swum_at: string }>;
    history: Array<{ id: number; event_key: string; pool_length: string; time_ms: number; rank: number; round: string; swum_at: string }>;
  } | null = null;

  try {
    const res = await fetch(`${apiUrl}/api/v1/public/hub/athletes/${slug}`, { cache: "no-store" });
    const json = await res.json();
    if (json?.success) data = json.data;
  } catch {}

  return (
    <HubLayout>
      <section style={{ maxWidth: 1020, margin: "0 auto", padding: "3rem 2rem" }}>
        {!data ? (
          <h1>Profil atlet tidak ditemukan.</h1>
        ) : (
          <>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>PROFIL ATLET · {data.athlete.nationality}</div>
            <h1 style={{ fontSize: 34, fontWeight: 900, margin: "6px 0" }}>{data.athlete.full_name}</h1>
            <p style={{ color: "#64748b", marginBottom: 28 }}>
              {data.athlete.gender} · {data.athlete.birth_year ? `Tahun Lahir ${data.athlete.birth_year}` : ""} · Klub: <strong>{data.club_name || "Independen"}</strong>
            </p>

            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>Personal Best Times</h2>
            <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden", marginBottom: 32 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                    <th style={{ padding: 10 }}>Nomor</th>
                    <th style={{ padding: 10 }}>Kolam</th>
                    <th style={{ padding: 10 }}>Best Time</th>
                    <th style={{ padding: 10 }}>WA Points</th>
                    <th style={{ padding: 10 }}>Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {data.best_times.map((b) => (
                    <tr key={b.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                      <td style={{ padding: 10, fontWeight: 700 }}>{b.event_key.replaceAll("_", " ")}</td>
                      <td style={{ padding: 10 }}>{b.pool_length}</td>
                      <td style={{ padding: 10, fontWeight: 800, color: "#0284c7" }}>{formatMSToTime(b.time_ms)}</td>
                      <td style={{ padding: 10 }}>{b.wa_points || "-"}</td>
                      <td style={{ padding: 10 }}>{b.swum_at?.slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>Riwayat Lomba</h2>
            <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                    <th style={{ padding: 10 }}>Tanggal</th>
                    <th style={{ padding: 10 }}>Nomor</th>
                    <th style={{ padding: 10 }}>Kolam</th>
                    <th style={{ padding: 10 }}>Waktu</th>
                    <th style={{ padding: 10 }}>Rank</th>
                  </tr>
                </thead>
                <tbody>
                  {data.history.map((h) => (
                    <tr key={h.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                      <td style={{ padding: 10 }}>{h.swum_at?.slice(0, 10)}</td>
                      <td style={{ padding: 10 }}>{h.event_key.replaceAll("_", " ")}</td>
                      <td style={{ padding: 10 }}>{h.pool_length}</td>
                      <td style={{ padding: 10, fontWeight: 700 }}>{formatMSToTime(h.time_ms)}</td>
                      <td style={{ padding: 10 }}>{h.rank > 0 ? `#${h.rank}` : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </HubLayout>
  );
}
