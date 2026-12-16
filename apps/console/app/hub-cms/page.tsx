"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import {
  ArrowDown,
  ArrowUp,
  Edit2,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Newspaper,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ConsoleShell } from "@/components/ConsoleShell";

type HubTab = "general" | "banners" | "faq" | "posts" | "sections";

interface FaqItem {
  q: string;
  a: string;
}

interface HubSection {
  id?: number;
  page_slug: string;
  section_code: string;
  section_type: string;
  badge_text: string;
  title: string;
  description: string;
  content_payload?: unknown;
  sort_order: number;
  is_published: boolean;
}

const DEFAULT_HUB_SECTIONS: HubSection[] = [
  { page_slug: "homepage", section_code: "hero", section_type: "hero", badge_text: "CLICKCORE HUB", title: "Hero & Statistik Ekosistem", description: "Headline utama, mockup interaktif, dan counter klub/atlet/catatan waktu.", sort_order: 1, is_published: true },
  { page_slug: "homepage", section_code: "comparison", section_type: "custom", badge_text: "PERBANDINGAN", title: "Mengapa Beralih dari Excel ke ClickCore Hub", description: "Tabel perbandingan operasional lomba digital vs manual.", sort_order: 2, is_published: true },
  { page_slug: "homepage", section_code: "workflow", section_type: "custom", badge_text: "ALUR LOMBA", title: "Alur End-to-End Penyelenggaraan Kejuaraan", description: "5 tahap dari registrasi online hingga E-Sertifikat QR & Sync PB.", sort_order: 3, is_published: true },
  { page_slug: "homepage", section_code: "portals", section_type: "custom", badge_text: "3 AKSES EKOSISTEM", title: "Portal Khusus Panitia, Klub & Publik", description: "Tampilan khusus sesuai peran masing-masing pemangku kepentingan.", sort_order: 4, is_published: true },
  { page_slug: "homepage", section_code: "pricing_formats", section_type: "custom", badge_text: "FORMAT EVENT", title: "Dukungan Format Kejuaraan & Konsultasi", description: "Fun Swim, Internal Time Trial, General Competition, hingga Festival.", sort_order: 5, is_published: true },
  { page_slug: "homepage", section_code: "hub_faq", section_type: "faq", badge_text: "PERTANYAAN UMUM", title: "Tanya Jawab Seputar ClickCore Hub", description: "Daftar FAQ interaktif untuk penyelenggara dan klub.", sort_order: 6, is_published: true },
];

const QUICK_IMAGES = [
  { label: "Kolam Renang Olympic", url: "https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=1600&auto=format&fit=crop" },
  { label: "Touchpad & Start Block", url: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?q=80&w=1600&auto=format&fit=crop" },
  { label: "Medali & Perenang", url: "https://images.unsplash.com/photo-1560090995-01632a28895b?q=80&w=1600&auto=format&fit=crop" },
];

const cardStyle: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: 16,
  padding: "1.5rem",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "0.625rem 0.875rem",
  borderRadius: 10,
  border: "1px solid #cbd5e1",
  background: "#ffffff",
  color: "#0f172a",
  fontSize: 13.5,
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  color: "#334155",
  marginBottom: 6,
};

const primaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "0.65rem 1.15rem",
  borderRadius: 10,
  border: "none",
  background: "#0284c7",
  color: "#ffffff",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};

const secondaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "0.5rem 0.9rem",
  borderRadius: 9,
  border: "1px solid #cbd5e1",
  background: "#ffffff",
  color: "#334155",
  fontSize: 12.5,
  fontWeight: 700,
  cursor: "pointer",
};

const dangerBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "0.45rem 0.75rem",
  borderRadius: 8,
  border: "1px solid #fecaca",
  background: "#fef2f2",
  color: "#dc2626",
  fontSize: 12,
  fontWeight: 700,
  cursor: "pointer",
};

export default function ConsoleHubCmsPage() {
  const [tab, setTab] = useState<HubTab>("general");
  const [toast, setToast] = useState<{ msg: string; isErr?: boolean } | null>(null);

  // General & Hero Site
  const [site, setSite] = useState({
    app_name: "Agenda Kejuaraan, Klasemen Waktu & Operasional Lomba Terpadu",
    app_tagline:
      "Menghubungkan atlet, pelatih, penonton, dan panitia perlombaan dalam satu layar: dari pendaftaran online dan heat center-out hingga papan skor arena dan klasemen catatan waktu.",
    logo_url: "",
    wa_number: "6281234567890",
    email: "hub@clickcore.id",
    address: "Jakarta, Indonesia",
    footer_description: "Portal kalender kejuaraan, papan klasemen waktu atlet, dan sistem operasional perlombaan akuatik.",
    footer_text: "© 2026 ClickCore Hub. All rights reserved.",
  });

  // Banners
  const [banners, setBanners] = useState<any[]>([]);
  const [bannerForm, setBannerForm] = useState<any>({
    title: "",
    badge_text: "CLICKCORE HUB",
    description: "",
    image_url: QUICK_IMAGES[0].url,
    sort_order: 1,
    status: "published",
  });

  // FAQ Visual Builder
  const [faqs, setFaqs] = useState<FaqItem[]>([
    {
      q: "Apakah atlet di ClickCore Club harus diinput ulang saat mendaftar kejuaraan di ClickCore Hub?",
      a: "Tidak perlu. Biodata atlet, validasi umur KU, dan catatan Personal Best (PB) Time Trial dari ClickCore Club tersambung otomatis secara end-to-end.",
    },
    {
      q: "Berapa kapasitas lintasan kolam yang didukung oleh Heat Generator?",
      a: "Heat Generator mendukung kolam 3 hingga 12 lintasan (25M SCM maupun 50M LCM).",
    },
  ]);

  // Posts
  const [posts, setPosts] = useState<any[]>([]);
  const [postForm, setPostForm] = useState<any>({
    title: "",
    slug: "",
    category: "Berita",
    summary: "",
    body: "",
    is_published: true,
  });

  // Sections
  const [sections, setSections] = useState<HubSection[]>(DEFAULT_HUB_SECTIONS);

  function notify(msg: string, isErr = false) {
    setToast({ msg, isErr });
    setTimeout(() => setToast(null), 4000);
  }

  async function loadAll() {
    const r = await apiFetch<{
      site?: typeof site;
      banners?: any[];
      sections?: HubSection[];
      posts?: any[];
    }>("/api/v1/console/hub/cms");
    if (!r.success || !r.data) return;
    if (r.data.site && r.data.site.app_name) {
      setSite((prev) => ({ ...prev, ...r.data!.site }));
    }
    if (Array.isArray(r.data.banners)) setBanners(r.data.banners);
    if (Array.isArray(r.data.posts)) setPosts(r.data.posts);
    if (Array.isArray(r.data.sections) && r.data.sections.length > 0) {
      const faqSec = r.data.sections.find((s) => s.section_code === "hub_faq");
      if (Array.isArray(faqSec?.content_payload)) {
        setFaqs(faqSec.content_payload as FaqItem[]);
      }
      const merged = DEFAULT_HUB_SECTIONS.map((def) => {
        const found = r.data!.sections!.find((s) => s.section_code === def.section_code);
        return found ? { ...def, ...found } : def;
      }).sort((a, b) => a.sort_order - b.sort_order);
      setSections(merged);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function saveSite(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/console/hub/cms/site", {
      method: "POST",
      body: JSON.stringify(site),
    });
    if (res.success) notify("Pengaturan Umum & Hero ClickCore Hub berhasil disimpan!");
    else notify(res.message || "Gagal menyimpan pengaturan Hub.", true);
  }

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setSite((prev) => ({ ...prev, logo_url: reader.result as string }));
    };
    reader.readAsDataURL(file);
  }

  async function saveBanner(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/console/hub/cms/banners", {
      method: "POST",
      body: JSON.stringify(bannerForm),
    });
    if (res.success) {
      notify(bannerForm.id ? "Banner Hub diperbarui!" : "Banner Hub ditambahkan!");
      setBannerForm({ title: "", badge_text: "CLICKCORE HUB", description: "", image_url: QUICK_IMAGES[0].url, sort_order: banners.length + 1, status: "published" });
      loadAll();
    } else notify(res.message || "Gagal menyimpan banner Hub.", true);
  }

  async function deleteBanner(id: number) {
    const res = await apiFetch(`/api/v1/console/hub/cms/banners/${id}`, { method: "DELETE" });
    if (res.success) {
      notify("Banner Hub dihapus.");
      loadAll();
    }
  }

  async function saveFaqs() {
    const res = await apiFetch("/api/v1/console/hub/cms/sections", {
      method: "POST",
      body: JSON.stringify({
        page_slug: "homepage",
        section_code: "hub_faq",
        section_type: "faq",
        badge_text: "PERTANYAAN UMUM",
        title: "Tanya Jawab Seputar ClickCore Hub",
        content_payload: faqs.filter((f) => f.q.trim() && f.a.trim()),
        sort_order: 6,
        is_published: true,
      }),
    });
    if (res.success) notify("FAQ ClickCore Hub berhasil disimpan!");
    else notify(res.message || "Gagal menyimpan FAQ.", true);
  }

  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/console/hub/posts", {
      method: "POST",
      body: JSON.stringify(postForm),
    });
    if (res.success) {
      notify(postForm.id ? "Artikel diperbarui!" : "Artikel Hub diterbitkan!");
      setPostForm({ title: "", slug: "", category: "Berita", summary: "", body: "", is_published: true });
      loadAll();
    } else notify(res.message || "Gagal menyimpan artikel.", true);
  }

  async function deletePost(id: number) {
    const res = await apiFetch(`/api/v1/console/hub/posts/${id}`, { method: "DELETE" });
    if (res.success) {
      notify("Artikel dihapus.");
      loadAll();
    }
  }

  async function saveSectionsOrder() {
    const res = await apiFetch("/api/v1/console/hub/cms/sections/batch", {
      method: "POST",
      body: JSON.stringify({ sections }),
    });
    if (res.success) notify("Urutan & visibilitas section Hub berhasil disimpan!");
    else notify(res.message || "Gagal menyimpan section Hub.", true);
  }

  const TABS: Array<{ id: HubTab; label: string; icon: any }> = [
    { id: "general", label: "Pengaturan Umum & Hero", icon: Settings },
    { id: "banners", label: `Banner Visual (${banners.length})`, icon: ImageIcon },
    { id: "faq", label: `FAQ Builder (${faqs.length})`, icon: HelpCircle },
    { id: "posts", label: `Berita & Artikel (${posts.length})`, icon: Newspaper },
    { id: "sections", label: "Urutan Section", icon: Layers },
  ];

  return (
    <ConsoleShell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>CMS ClickCore Hub (Publik)</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
            Kelola tampilan portal publik ClickCore Hub: hero, banner visual, FAQ interaktif, berita, dan urutan section.
          </p>
        </div>
        <a
          href={process.env.NEXT_PUBLIC_HUB_URL || "http://localhost:3000"}
          target="_blank"
          rel="noreferrer"
          style={{ ...secondaryBtn, textDecoration: "none", color: "#0284c7" }}
        >
          <ExternalLink size={14} />
          <span>Lihat Portal Hub</span>
        </a>
      </div>

      {toast && (
        <div
          style={{
            marginBottom: 16,
            padding: "10px 14px",
            borderRadius: 10,
            background: toast.isErr ? "#fef2f2" : "#ecfdf5",
            border: `1px solid ${toast.isErr ? "#fecaca" : "#a7f3d0"}`,
            color: toast.isErr ? "#dc2626" : "#065f46",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          {toast.msg}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: 6, background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, marginBottom: 20 }}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "0.55rem 0.95rem",
                borderRadius: 10,
                border: "none",
                background: active ? "#0284c7" : "transparent",
                color: active ? "#ffffff" : "#475569",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <Icon size={15} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === "general" && (
        <form onSubmit={saveSite} style={{ ...cardStyle, display: "grid", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Globe size={18} color="#0284c7" />
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>Identitas Branding, Hero &amp; Kontak Hub</h2>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <div style={{ width: 64, height: 64, borderRadius: 12, background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              {site.logo_url ? <img src={site.logo_url} alt="Logo Hub" style={{ width: "100%", height: "100%", objectFit: "contain", padding: 6 }} /> : <span style={{ fontSize: 10, color: "#38bdf8", fontWeight: 800 }}>HUB LOGO</span>}
            </div>
            <div style={{ flex: 1, minWidth: 220, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input placeholder="URL Logo ClickCore Hub" value={site.logo_url || ""} onChange={(e) => setSite({ ...site, logo_url: e.target.value })} style={{ ...inputStyle, flex: 1, minWidth: 200 }} />
              <label style={{ ...secondaryBtn, cursor: "pointer" }}>
                <Upload size={14} /> Unggah Logo
                <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: "none" }} />
              </label>
            </div>
          </div>

          <div>
            <label style={labelStyle}>Headline Utama Hero Hub</label>
            <input required value={site.app_name || ""} onChange={(e) => setSite({ ...site, app_name: e.target.value })} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Subheadline Hero Hub</label>
            <textarea rows={2} value={site.app_tagline || ""} onChange={(e) => setSite({ ...site, app_tagline: e.target.value })} style={inputStyle} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            <div>
              <label style={labelStyle}>WhatsApp Konsultasi (628...)</label>
              <input value={site.wa_number || ""} onChange={(e) => setSite({ ...site, wa_number: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Email Hub</label>
              <input value={site.email || ""} onChange={(e) => setSite({ ...site, email: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Alamat / Kota</label>
              <input value={site.address || ""} onChange={(e) => setSite({ ...site, address: e.target.value })} style={inputStyle} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
            <div>
              <label style={labelStyle}>Deskripsi Footer Hub</label>
              <input value={site.footer_description || ""} onChange={(e) => setSite({ ...site, footer_description: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Teks Copyright Footer</label>
              <input value={site.footer_text || ""} onChange={(e) => setSite({ ...site, footer_text: e.target.value })} style={inputStyle} />
            </div>
          </div>
          <div>
            <button type="submit" style={primaryBtn}>
              <Save size={15} /> Simpan Pengaturan Hub
            </button>
          </div>
        </form>
      )}

      {tab === "banners" && (
        <div style={{ display: "grid", gap: 18 }}>
          <form onSubmit={saveBanner} style={{ ...cardStyle, display: "grid", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 15 }}>{bannerForm.id ? "Edit Banner Hub" : "Tambah Banner Hub"}</strong>
              {bannerForm.id && (
                <button type="button" onClick={() => setBannerForm({ title: "", badge_text: "CLICKCORE HUB", description: "", image_url: QUICK_IMAGES[0].url, sort_order: 1, status: "published" })} style={secondaryBtn}>
                  <X size={14} /> Batal
                </button>
              )}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              <div><label style={labelStyle}>Judul Banner</label><input required value={bannerForm.title} onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Badge</label><input value={bannerForm.badge_text || ""} onChange={(e) => setBannerForm({ ...bannerForm, badge_text: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Urutan</label><input type="number" value={bannerForm.sort_order} onChange={(e) => setBannerForm({ ...bannerForm, sort_order: Number(e.target.value) })} style={inputStyle} /></div>
              <div>
                <label style={labelStyle}>Status</label>
                <select value={bannerForm.status} onChange={(e) => setBannerForm({ ...bannerForm, status: e.target.value })} style={inputStyle}>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
            <div>
              <label style={labelStyle}>URL Gambar Banner</label>
              <input required value={bannerForm.image_url} onChange={(e) => setBannerForm({ ...bannerForm, image_url: e.target.value })} style={inputStyle} />
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                {QUICK_IMAGES.map((q) => (
                  <button key={q.url} type="button" onClick={() => setBannerForm({ ...bannerForm, image_url: q.url })} style={{ ...secondaryBtn, padding: "4px 10px", fontSize: 11.5 }}>
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
            <div><button type="submit" style={primaryBtn}><Plus size={15} /> {bannerForm.id ? "Simpan Banner" : "Tambah Banner"}</button></div>
          </form>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
            {banners.map((b) => (
              <div key={b.id} style={{ ...cardStyle, padding: 14, display: "grid", gap: 10 }}>
                <img src={b.image_url} alt={b.title} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 10 }} />
                <div>
                  <strong style={{ fontSize: 14 }}>{b.title}</strong>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{b.status} · Urutan #{b.sort_order}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" onClick={() => setBannerForm(b)} style={secondaryBtn}><Edit2 size={13} /> Edit</button>
                  <button type="button" onClick={() => deleteBanner(b.id)} style={dangerBtn}><Trash2 size={13} /> Hapus</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "faq" && (
        <div style={{ ...cardStyle, display: "grid", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>FAQ Interaktif ClickCore Hub</h2>
              <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Tambah, ubah, atau hapus pertanyaan yang tampil di accordion FAQ beranda Hub.</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setFaqs([...faqs, { q: "", a: "" }])} style={secondaryBtn}>
                <Plus size={14} /> Tambah Pertanyaan
              </button>
              <button type="button" onClick={saveFaqs} style={primaryBtn}>
                <Save size={15} /> Simpan Semua FAQ
              </button>
            </div>
          </div>

          {faqs.map((item, idx) => (
            <div key={idx} style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 12.5, color: "#0284c7" }}>FAQ #{idx + 1}</strong>
                <button type="button" onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))} style={dangerBtn}>
                  <Trash2 size={13} /> Hapus
                </button>
              </div>
              <input
                placeholder="Pertanyaan..."
                value={item.q}
                onChange={(e) => setFaqs(faqs.map((f, i) => (i === idx ? { ...f, q: e.target.value } : f)))}
                style={inputStyle}
              />
              <textarea
                rows={2}
                placeholder="Jawaban..."
                value={item.a}
                onChange={(e) => setFaqs(faqs.map((f, i) => (i === idx ? { ...f, a: e.target.value } : f)))}
                style={inputStyle}
              />
            </div>
          ))}
        </div>
      )}

      {tab === "posts" && (
        <div style={{ display: "grid", gap: 18 }}>
          <form onSubmit={savePost} style={{ ...cardStyle, display: "grid", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 15 }}>{postForm.id ? "Edit Artikel Hub" : "Terbitkan Berita / Artikel Hub"}</strong>
              {postForm.id && (
                <button type="button" onClick={() => setPostForm({ title: "", slug: "", category: "Berita", summary: "", body: "", is_published: true })} style={secondaryBtn}>
                  <X size={14} /> Batal
                </button>
              )}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              <div><label style={labelStyle}>Judul Artikel</label><input required value={postForm.title} onChange={(e) => setPostForm({ ...postForm, title: e.target.value, slug: postForm.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Slug URL</label><input required value={postForm.slug} onChange={(e) => setPostForm({ ...postForm, slug: e.target.value.toLowerCase() })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Kategori</label><input value={postForm.category} onChange={(e) => setPostForm({ ...postForm, category: e.target.value })} style={inputStyle} /></div>
            </div>
            <div><label style={labelStyle}>Ringkasan</label><input value={postForm.summary || ""} onChange={(e) => setPostForm({ ...postForm, summary: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Isi Artikel</label><textarea required rows={4} value={postForm.body} onChange={(e) => setPostForm({ ...postForm, body: e.target.value })} style={inputStyle} /></div>
            <div><button type="submit" style={primaryBtn}><Plus size={15} /> {postForm.id ? "Simpan Artikel" : "Terbitkan Artikel"}</button></div>
          </form>

          <div style={{ display: "grid", gap: 10 }}>
            {posts.map((p) => (
              <div key={p.id} style={{ ...cardStyle, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <strong style={{ fontSize: 14.5 }}>{p.title}</strong>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{p.category} · /{p.slug}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" onClick={() => setPostForm(p)} style={secondaryBtn}><Edit2 size={13} /> Edit</button>
                  <button type="button" onClick={() => deletePost(p.id)} style={dangerBtn}><Trash2 size={13} /> Hapus</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "sections" && (
        <div style={{ display: "grid", gap: 14 }}>
          <div style={{ ...cardStyle, padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div>
              <strong style={{ fontSize: 15 }}>Urutan &amp; Visibilitas Section Beranda Hub</strong>
              <div style={{ fontSize: 12.5, color: "#64748b" }}>Atur section yang tampil di halaman utama `clickcore.id`.</div>
            </div>
            <button type="button" onClick={saveSectionsOrder} style={primaryBtn}>
              <Save size={15} /> Simpan Susunan Section
            </button>
          </div>
          {sections.map((sec, idx) => (
            <div key={sec.section_code} style={{ ...cardStyle, padding: 16, opacity: sec.is_published ? 1 : 0.6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                <strong>#{idx + 1} · {sec.section_code.toUpperCase()}</strong>
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => {
                      const next = [...sections];
                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                      setSections(next.map((s, i) => ({ ...s, sort_order: i + 1 })));
                    }}
                    style={secondaryBtn}
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sections.length - 1}
                    onClick={() => {
                      const next = [...sections];
                      [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                      setSections(next.map((s, i) => ({ ...s, sort_order: i + 1 })));
                    }}
                    style={secondaryBtn}
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSections(sections.map((s, i) => (i === idx ? { ...s, is_published: !s.is_published } : s)))}
                    style={{ ...secondaryBtn, background: sec.is_published ? "#ecfdf5" : "#f1f5f9", color: sec.is_published ? "#047857" : "#475569" }}
                  >
                    {sec.is_published ? <Eye size={13} /> : <EyeOff size={13} />}
                    <span>{sec.is_published ? "Tampil" : "Sembunyi"}</span>
                  </button>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                <input placeholder="Badge" value={sec.badge_text || ""} onChange={(e) => setSections(sections.map((s, i) => (i === idx ? { ...s, badge_text: e.target.value } : s)))} style={inputStyle} />
                <input placeholder="Judul Section" value={sec.title || ""} onChange={(e) => setSections(sections.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s)))} style={inputStyle} />
              </div>
            </div>
          ))}
        </div>
      )}
    </ConsoleShell>
  );
}
