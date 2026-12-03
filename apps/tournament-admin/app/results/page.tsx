"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

interface Reg {
  id: number;
  heat_number: number;
  line_number: number;
  race_result_time?: string;
  rank: number;
  participant?: { name: string; club: string };
  swimming_event?: { event_code: number; event_name: string };
}

export default function ResultsPage() {
  const [rows, setRows] = useState<Reg[]>([]);
  const [inputs, setInputs] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    const res = await apiFetch<Reg[]>("/api/v1/tournament/buku-acara");
    setRows(res.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function saveResult(id: number) {
    const result_time = inputs[id];
    if (!result_time) return;
    await apiFetch(`/api/v1/tournament/registrations/${id}/result`, {
      method: "PUT",
      body: JSON.stringify({ round: "preliminary", result_time }),
    });
    load();
  }

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Catat Hasil Lomba</h1>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>Nomor</th>
              <th style={{ padding: 10 }}>Seri/Lin</th>
              <th style={{ padding: 10 }}>Atlet</th>
              <th style={{ padding: 10 }}>Hasil Tercatat</th>
              <th style={{ padding: 10 }}>Rank</th>
              <th style={{ padding: 10 }}>Input Waktu (mm:ss.cc)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10 }}>{r.swimming_event?.event_code} — {r.swimming_event?.event_name}</td>
                <td style={{ padding: 10 }}>S{r.heat_number} · L{r.line_number}</td>
                <td style={{ padding: 10 }}>{r.participant?.name}</td>
                <td style={{ padding: 10, fontWeight: 700 }}>{r.race_result_time || "-"}</td>
                <td style={{ padding: 10, fontWeight: 800 }}>{r.rank > 0 ? `#${r.rank}` : "-"}</td>
                <td style={{ padding: 10, display: "flex", gap: 6 }}>
                  <input
                    placeholder="00:31.45"
                    value={inputs[r.id] ?? r.race_result_time ?? ""}
                    onChange={(e) => setInputs({ ...inputs, [r.id]: e.target.value })}
                    style={{ padding: 6, borderRadius: 6, border: "1px solid #cbd5e1", width: 100 }}
                  />
                  <button onClick={() => saveResult(r.id)} style={{ padding: "6px 10px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontSize: 12, cursor: "pointer" }}>
                    Simpan
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TournamentShell>
  );
}
