"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

interface Meet { id: number; name: string; slug: string; }

export default function MeetCmsPage() {
  const [meets, setMeets] = useState<Meet[]>([]);
  const [meetId, setMeetId] = useState(0);
  const [cms, setCms] = useState({ app_name: "", app_tagline: "", wa_number: "", email: "", address: "", footer_description: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    apiFetch<Meet[]>("/api/v1/tournament/meets").then((r) => setMeets(r.data || []));
  }, []);

  async function loadCMS(id: number) {
    setMeetId(id);
    if (!id) return;
    const res = await apiFetch<{ cms?: typeof cms }>(`/api/v1/tournament/meets/${id}/cms`);
    if (res.data?.cms) setCms(res.data.cms);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!meetId) return;
    const res = await apiFetch(`/api/v1/tournament/meets/${meetId}/cms`, {
      method: "POST",
      body: JSON.stringify(cms),
    });
    if (res.success) setMsg("CMS Meet Page tersimpan (akan tampil di ClickCore Hub setelah di-approve).");
  }

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>CMS Meet Page (Tampil di ClickCore Hub)</h1>
      {msg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{msg}</div>}

      <select value={meetId} onChange={(e) => loadCMS(Number(e.target.value))} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", marginBottom: 16 }}>
        <option value={0}>Pilih Turnamen...</option>
        {meets.map((m) => <option key={m.id} value={m.id}>{m.name} (/meets/{m.slug})</option>)}
      </select>

      {meetId > 0 && (
        <form onSubmit={save} style={{ background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0", maxWidth: 600, display: "grid", gap: 12 }}>
          <input placeholder="Judul Tampilan Meet di Hub" value={cms.app_name || ""} onChange={(e) => setCms({ ...cms, app_name: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Subjudul / Tagline Kejuaraan" value={cms.app_tagline || ""} onChange={(e) => setCms({ ...cms, app_tagline: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Kontak WA Panitia (628...)" value={cms.wa_number || ""} onChange={(e) => setCms({ ...cms, wa_number: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Email Panitia" value={cms.email || ""} onChange={(e) => setCms({ ...cms, email: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Lokasi / Venue Kolam" value={cms.address || ""} onChange={(e) => setCms({ ...cms, address: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <textarea placeholder="Informasi Tambahan / Ketentuan Lomba" value={cms.footer_description || ""} onChange={(e) => setCms({ ...cms, footer_description: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <button type="submit" style={{ padding: 10, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            Simpan Meet Page CMS
          </button>
        </form>
      )}
    </TournamentShell>
  );
}
