"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

export default function ClubCmsPage() {
  const [site, setSite] = useState({ app_name: "", app_tagline: "", wa_number: "", email: "", address: "", footer_description: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    apiFetch<typeof site>("/api/v1/cms/site").then((r) => {
      if (r.data) setSite(r.data);
    });
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/cms/site", { method: "POST", body: JSON.stringify(site) });
    if (res.success) setMsg("Konfigurasi landing page klub berhasil disimpan.");
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>CMS Landing Page Klub</h1>
      {msg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{msg}</div>}
      <form onSubmit={save} style={{ background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0", maxWidth: 600, display: "grid", gap: 12 }}>
        <input placeholder="Nama Aplikasi / Klub" value={site.app_name} onChange={(e) => setSite({ ...site, app_name: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="Tagline" value={site.app_tagline} onChange={(e) => setSite({ ...site, app_tagline: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="Nomor WhatsApp (628...)" value={site.wa_number} onChange={(e) => setSite({ ...site, wa_number: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="Email" value={site.email} onChange={(e) => setSite({ ...site, email: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="Alamat" value={site.address} onChange={(e) => setSite({ ...site, address: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <textarea placeholder="Deskripsi Footer" value={site.footer_description} onChange={(e) => setSite({ ...site, footer_description: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <button type="submit" style={{ padding: 10, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Simpan Pengaturan Website
        </button>
      </form>
    </ClubShell>
  );
}
