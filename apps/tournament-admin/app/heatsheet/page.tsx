"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

interface Meet { id: number; name: string; }
interface Reg {
  id: number;
  heat_number: number;
  line_number: number;
  time_seed: string;
  participant?: { name: string; club: string };
  swimming_event?: { event_code: number; event_name: string };
}

export default function HeatsheetPage() {
  const [meets, setMeets] = useState<Meet[]>([]);
  const [selectedMeet, setSelectedMeet] = useState(0);
  const [rows, setRows] = useState<Reg[]>([]);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const mRes = await apiFetch<Meet[]>("/api/v1/tournament/meets");
    setMeets(mRes.data || []);
    const q = selectedMeet ? `?tournament_id=${selectedMeet}` : "";
    const bRes = await apiFetch<Reg[]>(`/api/v1/tournament/buku-acara${q}`);
    setRows(bRes.data || []);
  }, [selectedMeet]);

  useEffect(() => { load(); }, [load]);

  async function generate() {
    if (!selectedMeet) return;
    const res = await apiFetch<{ assigned_count: number }>("/api/v1/tournament/buku-acara/generate", {
      method: "POST",
      body: JSON.stringify({ tournament_id: selectedMeet }),
    });
    if (res.success && res.data) {
      setMsg(`Buku Acara berhasil di-generate (${res.data.assigned_count} peserta).`);
      load();
    }
  }

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Buku Acara &amp; Heat</h1>
      {msg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{msg}</div>}

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <select value={selectedMeet} onChange={(e) => setSelectedMeet(Number(e.target.value))} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value={0}>Semua Turnamen</option>
          {meets.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        <button onClick={generate} disabled={!selectedMeet} style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Generate Buku Acara Otomatis
        </button>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>Nomor Lomba</th>
              <th style={{ padding: 10 }}>Seri / Lintasan</th>
              <th style={{ padding: 10 }}>Atlet</th>
              <th style={{ padding: 10 }}>Klub</th>
              <th style={{ padding: 10 }}>Seed</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10 }}>{r.swimming_event?.event_code} — {r.swimming_event?.event_name}</td>
                <td style={{ padding: 10, fontWeight: 700 }}>Seri {r.heat_number} · Lin {r.line_number}</td>
                <td style={{ padding: 10 }}>{r.participant?.name}</td>
                <td style={{ padding: 10 }}>{r.participant?.club}</td>
                <td style={{ padding: 10 }}>{r.time_seed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TournamentShell>
  );
}
