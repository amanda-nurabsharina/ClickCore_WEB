"use client";

import { useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

export default function ClubOnboardingPage() {
  const [step, setStep] = useState(1);
  const [site, setSite] = useState({ app_name: "", app_tagline: "", wa_number: "", email: "", address: "" });
  const [banner, setBanner] = useState({ title: "", badge_text: "KLUB RENANG RESMI", description: "", image_url: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=1200" });
  const [csvText, setCsvText] = useState("MASC-001,Rayhan Al Fatih,PUTRA,2014-05-10,08123456789\nMASC-002,Alya Putri,PUTRI,2015-08-21,08129876543");
  const [msg, setMsg] = useState("");

  async function saveSite() {
    const res = await apiFetch("/api/v1/cms/site", { method: "POST", body: JSON.stringify(site) });
    if (res.success) {
      setMsg("Profil website klub tersimpan.");
      setStep(2);
    }
  }

  async function saveBanner() {
    const res = await apiFetch("/api/v1/cms/banners", { method: "POST", body: JSON.stringify({ ...banner, status: "published" }) });
    if (res.success) {
      setMsg("Banner hero tersimpan.");
      setStep(3);
    }
  }

  async function importCSV() {
    const rows = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [member_number, full_name, gender, birth_date, phone] = line.split(",").map((s) => s?.trim() || "");
        return { member_number, full_name, gender: gender || "PUTRA", birth_date: birth_date || null, phone };
      });
    const res = await apiFetch<{ inserted: number; skipped: number }>("/api/v1/club/members/import", {
      method: "POST",
      body: JSON.stringify({ members: rows }),
    });
    if (res.success && res.data) {
      setMsg(`Import selesai: ${res.data.inserted} masuk, ${res.data.skipped} dilewati.`);
    }
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 800 }}>Wizard Onboarding Klub</h1>
      <p style={{ margin: "0 0 20px", color: "#64748b" }}>Siapkan landing page klub &amp; data anggota dalam 3 langkah cepat.</p>

      {msg && (
        <div style={{ background: "#ecfdf5", border: "1px solid #10b981", color: "#065f46", padding: 12, borderRadius: 8, marginBottom: 16 }}>
          {msg}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            onClick={() => setStep(n)}
            style={{
              padding: "8px 14px",
              borderRadius: 8,
              border: "1px solid #cbd5e1",
              background: step === n ? "#0284c7" : "#fff",
              color: step === n ? "#fff" : "#0f172a",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Langkah {n}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div style={{ background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0", maxWidth: 540, display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>1. Identitas &amp; Kontak Website Klub</h2>
          <input placeholder="Nama Klub (tampil di header)" value={site.app_name} onChange={(e) => setSite({ ...site, app_name: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Tagline Klub" value={site.app_tagline} onChange={(e) => setSite({ ...site, app_tagline: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Nomor WhatsApp Admin (628...)" value={site.wa_number} onChange={(e) => setSite({ ...site, wa_number: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Email Klub" value={site.email} onChange={(e) => setSite({ ...site, email: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Alamat Kolam Latihan" value={site.address} onChange={(e) => setSite({ ...site, address: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <button onClick={saveSite} style={{ padding: 10, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            Simpan &amp; Lanjut
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={{ background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0", maxWidth: 540, display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>2. Banner Utama Landing Page</h2>
          <input placeholder="Judul Hero" value={banner.title} onChange={(e) => setBanner({ ...banner, title: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Badge" value={banner.badge_text} onChange={(e) => setBanner({ ...banner, badge_text: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <textarea placeholder="Deskripsi singkat" value={banner.description} onChange={(e) => setBanner({ ...banner, description: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="URL Gambar Banner" value={banner.image_url} onChange={(e) => setBanner({ ...banner, image_url: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <button onClick={saveBanner} style={{ padding: 10, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            Simpan Banner &amp; Lanjut
          </button>
        </div>
      )}

      {step === 3 && (
        <div style={{ background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0", maxWidth: 640, display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>3. Import Data Anggota (CSV / Paste dari Excel)</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>Format per baris: <code>no_anggota,nama_lengkap,PUTRA/PUTRI,YYYY-MM-DD,no_hp</code></p>
          <textarea rows={6} value={csvText} onChange={(e) => setCsvText(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", fontFamily: "monospace", fontSize: 12 }} />
          <button onClick={importCSV} style={{ padding: 10, borderRadius: 8, border: "none", background: "#059669", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            Import Anggota Sekarang
          </button>
        </div>
      )}
    </ClubShell>
  );
}
