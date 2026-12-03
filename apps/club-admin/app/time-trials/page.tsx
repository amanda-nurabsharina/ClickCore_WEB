"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Stroke { id: number; event_code: string; name: string; distance: string; stroke: string; }
interface Session { id: number; title: string; date: string; pool_length: string; max_lanes: number; status: string; }

export default function TimeTrialsPage() {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [sessionForm, setSessionForm] = useState({ title: "", date: new Date().toISOString().slice(0, 10), pool_length: "25M", max_lanes: 6 });

  const load = useCallback(async () => {
    const [stRes, seRes] = await Promise.all([
      apiFetch<Stroke[]>("/api/v1/club/time-trial/strokes"),
      apiFetch<Session[]>("/api/v1/club/time-trial/sessions"),
    ]);
    setStrokes(stRes.data || []);
    setSessions(seRes.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function createSession(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/api/v1/club/time-trial/sessions", { method: "POST", body: JSON.stringify(sessionForm) });
    setSessionForm({ ...sessionForm, title: "" });
    load();
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Time Trial Internal</h1>

      <form onSubmit={createSession} style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "#fff", padding: 14, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 16 }}>
        <input required placeholder="Judul Sesi (mis. Time Trial April)" value={sessionForm.title} onChange={(e) => setSessionForm({ ...sessionForm, title: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
        <input required type="date" value={sessionForm.date} onChange={(e) => setSessionForm({ ...sessionForm, date: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <select value={sessionForm.pool_length} onChange={(e) => setSessionForm({ ...sessionForm, pool_length: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value="25M">25M</option>
          <option value="50M">50M</option>
        </select>
        <button type="submit" style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>+ Sesi TT</button>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <h2 style={{ margin: "0 0 10px", fontSize: 16 }}>Sesi Time Trial ({sessions.length})</h2>
          {sessions.map((s) => (
            <div key={s.id} style={{ padding: "8px 0", borderTop: "1px solid #f1f5f9" }}>
              <strong>{s.title}</strong>
              <div style={{ fontSize: 12, color: "#64748b" }}>{s.date} · Kolam {s.pool_length} · {s.max_lanes} lintasan · {s.status}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <h2 style={{ margin: "0 0 10px", fontSize: 16 }}>Master Gaya ({strokes.length})</h2>
          {strokes.map((st) => (
            <div key={st.id} style={{ padding: "8px 0", borderTop: "1px solid #f1f5f9" }}>
              <strong>{st.event_code} — {st.name}</strong>
              <div style={{ fontSize: 12, color: "#64748b" }}>{st.distance} · {st.stroke}</div>
            </div>
          ))}
        </div>
      </div>
    </ClubShell>
  );
}
