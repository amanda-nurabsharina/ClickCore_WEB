"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

interface Meet {
  id: number;
  slug: string;
  name: string;
  location: string;
  pool_length: string;
  max_lanes: number;
  approval_status: string;
  approval_notes?: string;
  is_buku_acara_locked: boolean;
  is_buku_acara_published: boolean;
}

export default function MeetsPage() {
  const [meets, setMeets] = useState<Meet[]>([]);
  const [form, setForm] = useState({ name: "", slug: "", location: "", pool_length: "50M", max_lanes: 8 });
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const res = await apiFetch<Meet[]>("/api/v1/tournament/meets");
    setMeets(res.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function saveMeet(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/tournament/meets", { method: "POST", body: JSON.stringify(form) });
    if (res.success) {
      setForm({ name: "", slug: "", location: "", pool_length: "50M", max_lanes: 8 });
      setMsg("Turnamen dibuat (status: draft).");
      load();
    }
  }

  async function submitApproval(id: number) {
    const res = await apiFetch(`/api/v1/tournament/meets/${id}/submit`, { method: "POST" });
    if (res.success) {
      setMsg("Turnamen diajukan ke Console untuk approval.");
      load();
    }
  }

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Master Turnamen &amp; Approval Hub</h1>
      {msg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{msg}</div>}

      <form onSubmit={saveMeet} style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "#fff", padding: 14, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 16 }}>
        <input required placeholder="Nama Kejuaraan" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
        <input required placeholder="Slug (mis. tangerang-open-2026)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase() })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <input placeholder="Lokasi Kolam" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <select value={form.pool_length} onChange={(e) => setForm({ ...form, pool_length: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value="50M">50M (LCM)</option>
          <option value="25M">25M (SCM)</option>
        </select>
        <button type="submit" style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>+ Buat Turnamen</button>
      </form>

      <div style={{ display: "grid", gap: 12 }}>
        {meets.map((m) => (
          <div key={m.id} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div>
              <strong style={{ fontSize: 16 }}>{m.name}</strong>
              <div style={{ fontSize: 13, color: "#64748b" }}>
                /meets/{m.slug} · {m.location || "-"} · Kolam {m.pool_length} ({m.max_lanes} lintasan)
              </div>
              {m.approval_notes && <div style={{ fontSize: 12, color: "#dc2626", marginTop: 4 }}>Catatan Console: {m.approval_notes}</div>}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: m.approval_status === "published" ? "#dcfce7" : m.approval_status === "rejected" ? "#fee2e2" : "#e0f2fe", color: m.approval_status === "published" ? "#166534" : m.approval_status === "rejected" ? "#991b1b" : "#075985" }}>
                {m.approval_status.toUpperCase()}
              </span>
              {(m.approval_status === "draft" || m.approval_status === "rejected") && (
                <button onClick={() => submitApproval(m.id)} style={{ padding: "7px 12px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  Ajukan Approval Hub
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </TournamentShell>
  );
}
