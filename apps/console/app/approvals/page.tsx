"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";

interface PendingMeet {
  id: number;
  tenant_id: number;
  slug: string;
  name: string;
  location: string;
  pool_length: string;
  max_lanes: number;
  approval_status: string;
}

export default function ConsoleApprovalsPage() {
  const [meets, setMeets] = useState<PendingMeet[]>([]);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const res = await apiFetch<PendingMeet[]>("/api/v1/console/tournaments/pending?status=submitted");
    setMeets(res.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function approve(id: number) {
    const res = await apiFetch(`/api/v1/console/tournaments/${id}/approve`, { method: "POST" });
    if (res.success) {
      setMsg("Turnamen disetujui dan dipublikasikan ke ClickCore Hub.");
      load();
    }
  }

  async function reject(id: number) {
    const res = await apiFetch(`/api/v1/console/tournaments/${id}/reject`, {
      method: "POST",
      body: JSON.stringify({ notes: notes[id] || "Perlu perbaikan data turnamen." }),
    });
    if (res.success) {
      setMsg("Turnamen dikembalikan ke organizer (rejected).");
      load();
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#0f172a", color: "#f8fafc", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#38bdf8" }}>CLICKCORE CONSOLE</div>
            <h1 style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 800 }}>Antrean Approval Turnamen (Hub)</h1>
          </div>
          <Link href="/" style={{ color: "#38bdf8", textDecoration: "none", fontSize: 14, fontWeight: 700 }}>
            ← Kembali ke Manajemen Tenant
          </Link>
        </div>

        {msg && <div style={{ marginBottom: 14, padding: 10, background: "#064e3b", color: "#6ee7b7", borderRadius: 8 }}>{msg}</div>}

        {meets.length === 0 ? (
          <div style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: 24, color: "#94a3b8" }}>
            Tidak ada turnamen yang menunggu approval saat ini.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {meets.map((m) => (
              <div key={m.id} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <strong style={{ fontSize: 18 }}>{m.name}</strong>
                    <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>
                      Tenant #{m.tenant_id} · /meets/{m.slug} · {m.location || "-"} · Kolam {m.pool_length}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => approve(m.id)} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: "#059669", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                      Approve &amp; Publish ke Hub
                    </button>
                    <button onClick={() => reject(m.id)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #dc2626", background: "transparent", color: "#fca5a5", fontWeight: 700, cursor: "pointer" }}>
                      Reject
                    </button>
                  </div>
                </div>
                <input
                  placeholder="Catatan penolakan (opsional jika reject)"
                  value={notes[m.id] || ""}
                  onChange={(e) => setNotes({ ...notes, [m.id]: e.target.value })}
                  style={{ width: "100%", boxSizing: "border-box", marginTop: 12, padding: 8, borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", fontSize: 13 }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
