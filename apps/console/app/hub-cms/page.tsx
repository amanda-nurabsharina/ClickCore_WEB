"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";

export default function ConsoleHubCmsPage() {
  const [site, setSite] = useState({ app_name: "", app_tagline: "", email: "", address: "" });
  const [post, setPost] = useState({ title: "", slug: "", category: "Berita", summary: "", body: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    apiFetch<{ site?: typeof site }>("/api/v1/console/hub/cms").then((r) => {
      if (r.data?.site) setSite(r.data.site);
    });
  }, []);

  async function saveSite(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/console/hub/cms/site", { method: "POST", body: JSON.stringify(site) });
    if (res.success) setMsg("CMS ClickCore Hub berhasil disimpan.");
  }

  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/console/hub/posts", { method: "POST", body: JSON.stringify(post) });
    if (res.success) {
      setMsg("Artikel Hub berhasil diterbitkan.");
      setPost({ title: "", slug: "", category: "Berita", summary: "", body: "" });
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>CMS ClickCore Hub (Internal)</h1>
          <Link href="/" style={{ color: "#0284c7", textDecoration: "none", fontWeight: 700 }}>← Kembali ke Console</Link>
        </div>

        {msg && <div style={{ marginBottom: 14, padding: 10, background: "#dcfce7", color: "#166534", borderRadius: 8 }}>{msg}</div>}

        <div style={{ display: "grid", gap: 20 }}>
          <form onSubmit={saveSite} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Hero &amp; Pengaturan Hub</h2>
            <input placeholder="Headline Hero Hub" value={site.app_name || ""} onChange={(e) => setSite({ ...site, app_name: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <input placeholder="Subheadline Hub" value={site.app_tagline || ""} onChange={(e) => setSite({ ...site, app_tagline: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <button type="submit" style={{ padding: 10, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Simpan Pengaturan Hub</button>
          </form>

          <form onSubmit={savePost} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, display: "grid", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Terbitkan Berita / Artikel Hub</h2>
            <input required placeholder="Judul Artikel" value={post.title} onChange={(e) => setPost({ ...post, title: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <input required placeholder="Slug (mis. kejurnas-renang-2026)" value={post.slug} onChange={(e) => setPost({ ...post, slug: e.target.value.toLowerCase() })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <textarea required rows={4} placeholder="Isi Artikel" value={post.body} onChange={(e) => setPost({ ...post, body: e.target.value })} style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1" }} />
            <button type="submit" style={{ padding: 10, borderRadius: 8, border: "none", background: "#059669", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Terbitkan</button>
          </form>
        </div>
      </div>
    </main>
  );
}
