"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";

export default function ConsoleHubCmsPage() {
  const [site, setSite] = useState({ app_name: "", app_tagline: "", wa_number: "", email: "", address: "" });
  const [faqJson, setFaqJson] = useState(
    JSON.stringify(
      [
        {
          q: "Apakah atlet di ClickCore Club harus diinput ulang saat mendaftar kejuaraan di ClickCore Hub?",
          a: "Tidak perlu. Biodata atlet, validasi umur KU, dan catatan Personal Best (PB) Time Trial dari ClickCore Club tersambung otomatis secara end-to-end.",
        },
        {
          q: "Berapa kapasitas lintasan kolam yang didukung oleh Heat Generator?",
          a: "Heat Generator mendukung kolam 3 hingga 12 lintasan (25M SCM maupun 50M LCM).",
        },
      ],
      null,
      2
    )
  );
  const [post, setPost] = useState({ title: "", slug: "", category: "Berita", summary: "", body: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    apiFetch<{ site?: typeof site; sections?: Array<{ section_code: string; content_payload: unknown }> }>("/api/v1/console/hub/cms").then((r) => {
      if (r.data?.site) setSite(r.data.site);
      const faqSec = r.data?.sections?.find((s) => s.section_code === "hub_faq");
      if (faqSec?.content_payload) {
        setFaqJson(JSON.stringify(faqSec.content_payload, null, 2));
      }
    });
  }, []);

  async function saveSite(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const res = await apiFetch("/api/v1/console/hub/cms/site", { method: "POST", body: JSON.stringify(site) });
    if (res.success) setMsg("Hero & WhatsApp ClickCore Hub berhasil disimpan.");
  }

  async function saveFaq(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    try {
      const parsed = JSON.parse(faqJson);
      const res = await apiFetch("/api/v1/console/hub/cms/sections", {
        method: "POST",
        body: JSON.stringify({
          page_slug: "homepage",
          section_code: "hub_faq",
          section_type: "faq",
          title: "Tanya Jawab Seputar ClickCore Hub",
          content_payload: parsed,
          sort_order: 10,
          is_published: true,
        }),
      });
      if (res.success) setMsg("FAQ ClickCore Hub berhasil disimpan.");
    } catch {
      setErr("Format JSON FAQ tidak valid.");
    }
  }

  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const res = await apiFetch("/api/v1/console/hub/posts", { method: "POST", body: JSON.stringify(post) });
    if (res.success) {
      setMsg("Artikel Hub berhasil diterbitkan.");
      setPost({ title: "", slug: "", category: "Berita", summary: "", body: "" });
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>CLICKCORE CONSOLE</div>
            <h1 style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 800 }}>CMS ClickCore Hub (Publik)</h1>
          </div>
          <Link href="/" style={{ color: "#0284c7", textDecoration: "none", fontWeight: 700 }}>← Kembali ke Console</Link>
        </div>

        {msg && <div style={{ marginBottom: 14, padding: 10, background: "#dcfce7", color: "#166534", borderRadius: 8 }}>{msg}</div>}
        {err && <div style={{ marginBottom: 14, padding: 10, background: "#fef2f2", color: "#dc2626", borderRadius: 8 }}>{err}</div>}

        <div style={{ display: "grid", gap: 20 }}>
          <form onSubmit={saveSite} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Hero, Tagline &amp; Kontak WA Hub</h2>
            <input placeholder="Headline Hero Hub" value={site.app_name || ""} onChange={(e) => setSite({ ...site, app_name: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <textarea rows={2} placeholder="Subheadline Hero Hub" value={site.app_tagline || ""} onChange={(e) => setSite({ ...site, app_tagline: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <input placeholder="Nomor WhatsApp Konsultasi (mis. 6281234567890)" value={site.wa_number || ""} onChange={(e) => setSite({ ...site, wa_number: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <button type="submit" style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer", width: "fit-content" }}>Simpan Pengaturan Hub</button>
          </form>

          <form onSubmit={saveFaq} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>FAQ Homepage Hub (JSON Array)</h2>
            <textarea rows={7} value={faqJson} onChange={(e) => setFaqJson(e.target.value)} style={{ padding: 10, borderRadius: 8, background: "#f8fafc", color: "#0f172a", border: "1px solid #cbd5e1", fontFamily: "monospace", fontSize: 12 }} />
            <button type="submit" style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer", width: "fit-content" }}>Simpan FAQ Hub</button>
          </form>

          <form onSubmit={savePost} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Terbitkan Berita / Artikel Hub</h2>
            <input required placeholder="Judul Artikel" value={post.title} onChange={(e) => setPost({ ...post, title: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <input required placeholder="Slug (mis. kejurnas-renang-2026)" value={post.slug} onChange={(e) => setPost({ ...post, slug: e.target.value.toLowerCase() })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <textarea required rows={4} placeholder="Isi Artikel" value={post.body} onChange={(e) => setPost({ ...post, body: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <button type="submit" style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "#059669", color: "#fff", fontWeight: 700, cursor: "pointer", width: "fit-content" }}>Terbitkan</button>
          </form>
        </div>
      </div>
    </main>
  );
}
