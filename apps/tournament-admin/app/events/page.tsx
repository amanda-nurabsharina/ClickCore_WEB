"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

interface Meet { id: number; name: string; }
interface Ev { id: number; tournament_id: number; event_code: number; event_name: string; distance: string; stroke: string; gender: string; age_group: string; fee: number; }

export default function EventsPage() {
  const [meets, setMeets] = useState<Meet[]>([]);
  const [events, setEvents] = useState<Ev[]>([]);
  const [form, setForm] = useState({ tournament_id: 0, event_code: 101, event_name: "", distance: "50 METER", stroke: "FREESTYLE", gender: "PUTRA", age_group: "KU 3", fee: 150000 });

  const load = useCallback(async () => {
    const [mRes, eRes] = await Promise.all([
      apiFetch<Meet[]>("/api/v1/tournament/meets"),
      apiFetch<Ev[]>("/api/v1/tournament/events"),
    ]);
    setMeets(mRes.data || []);
    setEvents(eRes.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function saveEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!form.tournament_id) return;
    await apiFetch("/api/v1/tournament/events", { method: "POST", body: JSON.stringify(form) });
    setForm({ ...form, event_code: form.event_code + 1, event_name: "" });
    load();
  }

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Master Nomor Lomba</h1>
      <form onSubmit={saveEvent} style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "#fff", padding: 14, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 16 }}>
        <select value={form.tournament_id} onChange={(e) => setForm({ ...form, tournament_id: Number(e.target.value) })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value={0}>Pilih Turnamen...</option>
          {meets.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        <input type="number" placeholder="Kode (101)" value={form.event_code} onChange={(e) => setForm({ ...form, event_code: Number(e.target.value) })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", width: 90 }} />
        <input required placeholder="Nama Nomor (50m Gaya Bebas)" value={form.event_name} onChange={(e) => setForm({ ...form, event_name: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
        <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value="PUTRA">PUTRA</option>
          <option value="PUTRI">PUTRI</option>
        </select>
        <input placeholder="KU (KU 3 / OPEN)" value={form.age_group} onChange={(e) => setForm({ ...form, age_group: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", width: 110 }} />
        <button type="submit" style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>+ Nomor Lomba</button>
      </form>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>Kode</th>
              <th style={{ padding: 10 }}>Nomor Lomba</th>
              <th style={{ padding: 10 }}>Gender</th>
              <th style={{ padding: 10 }}>KU</th>
              <th style={{ padding: 10 }}>Biaya</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10, fontWeight: 700 }}>{ev.event_code}</td>
                <td style={{ padding: 10 }}>{ev.event_name}</td>
                <td style={{ padding: 10 }}>{ev.gender}</td>
                <td style={{ padding: 10 }}>{ev.age_group}</td>
                <td style={{ padding: 10 }}>Rp {ev.fee.toLocaleString("id-ID")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TournamentShell>
  );
}
