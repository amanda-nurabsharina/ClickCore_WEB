"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch } from "@clickcore/api-client";
import { HubLayout } from "@/components/HubLayout";

interface MeetDetail {
  tournament: { id: number; name: string; slug: string; location: string; pool_length: string; description: string };
  cms?: { app_name?: string; app_tagline?: string; wa_number?: string; address?: string; footer_description?: string };
  events: Array<{ id: number; event_code: number; event_name: string; gender: string; age_group: string; fee: number }>;
  registrations: Array<{
    id: number;
    heat_number: number;
    line_number: number;
    race_result_time?: string;
    rank: number;
    participant?: { name: string; club: string };
    swimming_event?: { event_code: number; event_name: string };
  }>;
}

export default function HubMeetDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const [data, setData] = useState<MeetDetail | null>(null);
  const [liveResults, setLiveResults] = useState<MeetDetail["registrations"]>([]);
  const [tab, setTab] = useState<"info" | "live" | "register">("info");
  const [regForm, setRegForm] = useState({ name: "", gender: "PUTRA", club: "", pic: "", contact: "", swimming_event_id: 0, time_seed: "NT" });
  const [regMsg, setRegMsg] = useState("");

  useEffect(() => {
    if (!slug) return;
    apiFetch<MeetDetail>(`/api/v1/public/hub/meets/${slug}`).then((res) => {
      if (res.success && res.data) {
        setData(res.data);
        setLiveResults(res.data.registrations || []);
      }
    });
  }, [slug]);

  useEffect(() => {
    if (tab !== "live" || !slug) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
    const es = new EventSource(`${apiUrl}/api/v1/public/hub/meets/${slug}/live-stream`);
    es.addEventListener("results", (ev) => {
      try {
        const parsed = JSON.parse((ev as MessageEvent).data);
        if (parsed?.results) setLiveResults(parsed.results);
      } catch {}
    });
    return () => es.close();
  }, [tab, slug]);

  async function submitRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!regForm.swimming_event_id) return;
    const res = await apiFetch<{ registration_code: string }>(`/api/v1/public/register/${slug}`, {
      method: "POST",
      body: JSON.stringify({
        name: regForm.name,
        gender: regForm.gender,
        club: regForm.club,
        pic: regForm.pic,
        contact: regForm.contact,
        events: [{ swimming_event_id: regForm.swimming_event_id, time_seed: regForm.time_seed }],
      }),
    });
    if (res.success && res.data) {
      setRegMsg(`Pendaftaran berhasil! Kode Anda: ${res.data.registration_code}`);
    } else {
      setRegMsg(res.message || "Pendaftaran gagal.");
    }
  }

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 2rem" }}>
        {!data ? (
          <p>Memuat informasi kejuaraan...</p>
        ) : (
          <>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>MEET PAGE · KOLAM {data.tournament.pool_length}</div>
            <h1 style={{ fontSize: 32, fontWeight: 900, margin: "6px 0" }}>{data.cms?.app_name || data.tournament.name}</h1>
            <p style={{ color: "#64748b", margin: "0 0 20px" }}>{data.cms?.address || data.tournament.location}</p>

            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              {[
                { id: "info", label: "Nomor Lomba & Info" },
                { id: "live", label: "Live Scoreboard (SSE)" },
                { id: "register", label: "Daftar Online" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as typeof tab)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: 8,
                    border: "1px solid #cbd5e1",
                    background: tab === t.id ? "#0284c7" : "#fff",
                    color: tab === t.id ? "#fff" : "#0f172a",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "info" && (
              <div style={{ display: "grid", gap: 10 }}>
                {data.events.map((ev) => (
                  <div key={ev.id} style={{ border: "1px solid #e2e8f0", borderRadius: 10, padding: 14, display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <strong>#{ev.event_code} {ev.event_name}</strong>
                      <div style={{ fontSize: 12, color: "#64748b" }}>{ev.gender} · {ev.age_group}</div>
                    </div>
                    <div style={{ fontWeight: 700, color: "#0284c7" }}>Rp {ev.fee.toLocaleString("id-ID")}</div>
                  </div>
                ))}
              </div>
            )}

            {tab === "live" && (
              <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                      <th style={{ padding: 10 }}>Nomor</th>
                      <th style={{ padding: 10 }}>Seri/Lin</th>
                      <th style={{ padding: 10 }}>Atlet</th>
                      <th style={{ padding: 10 }}>Klub</th>
                      <th style={{ padding: 10 }}>Waktu</th>
                      <th style={{ padding: 10 }}>Rank</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveResults.map((r) => (
                      <tr key={r.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                        <td style={{ padding: 10 }}>{r.swimming_event?.event_code} — {r.swimming_event?.event_name}</td>
                        <td style={{ padding: 10 }}>S{r.heat_number} · L{r.line_number}</td>
                        <td style={{ padding: 10, fontWeight: 700 }}>{r.participant?.name}</td>
                        <td style={{ padding: 10 }}>{r.participant?.club}</td>
                        <td style={{ padding: 10, fontWeight: 800, color: "#0284c7" }}>{r.race_result_time || "-"}</td>
                        <td style={{ padding: 10, fontWeight: 800 }}>{r.rank > 0 ? `#${r.rank}` : "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "register" && (
              <form onSubmit={submitRegister} style={{ maxWidth: 520, display: "grid", gap: 12, border: "1px solid #e2e8f0", borderRadius: 12, padding: 20 }}>
                {regMsg && <div style={{ padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{regMsg}</div>}
                <input required placeholder="Nama Lengkap Atlet" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
                <select value={regForm.gender} onChange={(e) => setRegForm({ ...regForm, gender: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}>
                  <option value="PUTRA">PUTRA</option>
                  <option value="PUTRI">PUTRI</option>
                </select>
                <input required placeholder="Nama Klub / Sekolah" value={regForm.club} onChange={(e) => setRegForm({ ...regForm, club: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
                <select required value={regForm.swimming_event_id} onChange={(e) => setRegForm({ ...regForm, swimming_event_id: Number(e.target.value) })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}>
                  <option value={0}>Pilih Nomor Lomba...</option>
                  {data.events.map((ev) => <option key={ev.id} value={ev.id}>#{ev.event_code} {ev.event_name} ({ev.gender} {ev.age_group})</option>)}
                </select>
                <input placeholder="Seed Time (mm:ss.cc atau NT)" value={regForm.time_seed} onChange={(e) => setRegForm({ ...regForm, time_seed: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
                <input placeholder="No WhatsApp PIC" value={regForm.contact} onChange={(e) => setRegForm({ ...regForm, contact: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
                <button type="submit" style={{ padding: 11, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                  Kirim Pendaftaran
                </button>
              </form>
            )}
          </>
        )}
      </section>
    </HubLayout>
  );
}
