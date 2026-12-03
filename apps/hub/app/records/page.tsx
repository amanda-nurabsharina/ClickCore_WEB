import { formatMSToTime } from "@clickcore/swim-utils";
import { HubLayout } from "@/components/HubLayout";

export const dynamic = "force-dynamic";

export default async function RecordsPage() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  let records: Array<{ id: number; scope: string; event_key: string; pool_length: string; gender: string; age_group: string; athlete_name: string; time_ms: number; achieved_at: string }> = [];
  try {
    const res = await fetch(`${apiUrl}/api/v1/public/hub/records`, { cache: "no-store" });
    const json = await res.json();
    if (json?.success) records = json.data || [];
  } catch {}

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8 }}>Rekor ClickCore</h1>
        <p style={{ color: "#64748b", marginBottom: 20 }}>Rekor terbaik berdasarkan kelompok umur dan panjang kolam.</p>
        <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                <th style={{ padding: 10 }}>Nomor</th>
                <th style={{ padding: 10 }}>Kolam</th>
                <th style={{ padding: 10 }}>Gender / KU</th>
                <th style={{ padding: 10 }}>Pemegang Rekor</th>
                <th style={{ padding: 10 }}>Waktu</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <td style={{ padding: 10, fontWeight: 700 }}>{r.event_key.replaceAll("_", " ")}</td>
                  <td style={{ padding: 10 }}>{r.pool_length}</td>
                  <td style={{ padding: 10 }}>{r.gender} · {r.age_group}</td>
                  <td style={{ padding: 10 }}>{r.athlete_name}</td>
                  <td style={{ padding: 10, fontWeight: 800, color: "#0284c7" }}>{formatMSToTime(r.time_ms)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </HubLayout>
  );
}
