"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { BarChart2, Check, Edit2, FileText, Image as ImageIcon, Layers, Plus, Trash2, Upload, X } from "lucide-react";
import {
  cmsCard,
  cmsDangerBtn,
  cmsHeaderCard,
  cmsIconBadge,
  cmsInput,
  cmsLabel,
  cmsPrimaryBtn,
  cmsSecondaryBtn,
} from "./cmsStyles";

interface BannerItem {
  id?: number;
  title: string;
  badge_text: string;
  description: string;
  image_url: string;
  cta_primary_text: string;
  cta_primary_url: string;
  cta_secondary_text: string;
  cta_secondary_url: string;
  sort_order: number;
  status: string;
}

interface HeroConfigPayload {
  badge_text?: string;
  title_prefix?: string;
  title_highlight?: string;
  subtitle?: string;
  features?: string[];
  cta_primary_text?: string;
  cta_primary_url?: string;
  cta_secondary_text?: string;
  cta_secondary_url?: string;
  trust_text_1?: string;
  trust_text_2?: string;
  stats?: Array<{ value: string; label: string }>;
}

const QUICK_IMAGES = [
  { label: "Kolam Renang Olympic", url: "https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=1600&auto=format&fit=crop" },
  { label: "Touchpad & Start Block", url: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?q=80&w=1600&auto=format&fit=crop" },
  { label: "Medali & Perenang", url: "https://images.unsplash.com/photo-1560090995-01632a28895b?q=80&w=1600&auto=format&fit=crop" },
  { label: "Water Splash Dynamic", url: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=1600&auto=format&fit=crop" },
];

export function BannerManager({ onNotify }: { onNotify: (msg: string, isErr?: boolean) => void }) {
  const [subTab, setSubTab] = useState<"kotak1" | "kotak2" | "kotak3">("kotak1");

  // Kotak 1 & 3 (stored in cms_sections section_code='hero')
  const [badgeText, setBadgeText] = useState("Official Swim Academy & Event Partner");
  const [titlePrefix, setTitlePrefix] = useState("Akademi Renang Profesional &");
  const [titleHighlight, setTitleHighlight] = useState("Pembinaan Atlet Berprestasi");
  const [subtitle, setSubtitle] = useState(
    "Kurikulum renang berjenjang dari usia dini hingga atlet prestasi dengan pelatih berlisensi resmi dan monitoring time trial berkala."
  );
  const [features, setFeatures] = useState([
    "Pelatih Berlisensi Resmi PRSI / Akuatik",
    "Kolam Standar Kompetisi",
    "Evaluasi Time Trial Berkala",
    "Terintegrasi ke ClickCore Hub",
  ]);
  const [ctaPrimaryText, setCtaPrimaryText] = useState("Daftar Trial Gratis");
  const [ctaPrimaryUrl, setCtaPrimaryUrl] = useState("#kontak");
  const [ctaSecondaryText, setCtaSecondaryText] = useState("Lihat Program");
  const [ctaSecondaryUrl, setCtaSecondaryUrl] = useState("#program");
  const [trustText1, setTrustText1] = useState("Terdaftar & Diakui Resmi");
  const [trustText2, setTrustText2] = useState("Pembinaan Atlet Berjenjang");
  const [stats, setStats] = useState([
    { value: "350+", label: "Murid Aktif" },
    { value: "12+", label: "Pelatih Berlisensi" },
    { value: "120+", label: "Medali Kejuaraan" },
    { value: "25+", label: "Event Diikuti" },
  ]);
  const [savingHero, setSavingHero] = useState(false);

  // Kotak 2 (cms_banners CRUD)
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);
  const [slideTitle, setSlideTitle] = useState("");
  const [slideBadge, setSlideBadge] = useState("KLUB RENANG RESMI");
  const [slideDesc, setSlideDesc] = useState("");
  const [slideImageUrl, setSlideImageUrl] = useState(QUICK_IMAGES[0].url);
  const [slideSortOrder, setSlideSortOrder] = useState(1);
  const [slideStatus, setSlideStatus] = useState("published");
  const [savingSlide, setSavingSlide] = useState(false);

  async function loadAll() {
    const [bRes, sRes] = await Promise.all([
      apiFetch<BannerItem[]>("/api/v1/cms/banners"),
      apiFetch<Array<{ section_code: string; content_payload?: HeroConfigPayload }>>("/api/v1/cms/sections?page_slug=homepage"),
    ]);
    if (bRes.success && Array.isArray(bRes.data)) setBanners(bRes.data);
    if (sRes.success && Array.isArray(sRes.data)) {
      const heroSec = sRes.data.find((s) => s.section_code === "hero");
      const p = heroSec?.content_payload;
      if (p) {
        if (p.badge_text) setBadgeText(p.badge_text);
        if (p.title_prefix) setTitlePrefix(p.title_prefix);
        if (p.title_highlight) setTitleHighlight(p.title_highlight);
        if (p.subtitle) setSubtitle(p.subtitle);
        if (Array.isArray(p.features) && p.features.length > 0) setFeatures(p.features);
        if (p.cta_primary_text) setCtaPrimaryText(p.cta_primary_text);
        if (p.cta_primary_url) setCtaPrimaryUrl(p.cta_primary_url);
        if (p.cta_secondary_text) setCtaSecondaryText(p.cta_secondary_text);
        if (p.cta_secondary_url) setCtaSecondaryUrl(p.cta_secondary_url);
        if (p.trust_text_1) setTrustText1(p.trust_text_1);
        if (p.trust_text_2) setTrustText2(p.trust_text_2);
        if (Array.isArray(p.stats) && p.stats.length > 0) setStats(p.stats);
      }
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function saveHeroConfig(e: React.FormEvent) {
    e.preventDefault();
    setSavingHero(true);
    const payload: HeroConfigPayload = {
      badge_text: badgeText,
      title_prefix: titlePrefix,
      title_highlight: titleHighlight,
      subtitle,
      features,
      cta_primary_text: ctaPrimaryText,
      cta_primary_url: ctaPrimaryUrl,
      cta_secondary_text: ctaSecondaryText,
      cta_secondary_url: ctaSecondaryUrl,
      trust_text_1: trustText1,
      trust_text_2: trustText2,
      stats,
    };
    const res = await apiFetch("/api/v1/cms/sections", {
      method: "POST",
      body: JSON.stringify({
        page_slug: "homepage",
        section_code: "hero",
        section_type: "hero",
        badge_text: badgeText,
        title: `${titlePrefix} ${titleHighlight}`.trim(),
        description: subtitle,
        content_payload: payload,
        sort_order: 1,
        is_published: true,
      }),
    });
    setSavingHero(false);
    if (res.success) {
      onNotify("Konfigurasi Teks Hero & Statistik Counter berhasil disimpan!");
    } else {
      onNotify(res.message || "Gagal menyimpan konfigurasi hero.", true);
    }
  }

  function resetSlideForm() {
    setEditingId(undefined);
    setSlideTitle("");
    setSlideBadge("KLUB RENANG RESMI");
    setSlideDesc("");
    setSlideImageUrl(QUICK_IMAGES[0].url);
    setSlideSortOrder(banners.length + 1);
    setSlideStatus("published");
  }

  function editSlide(b: BannerItem) {
    setEditingId(b.id);
    setSlideTitle(b.title);
    setSlideBadge(b.badge_text || "");
    setSlideDesc(b.description || "");
    setSlideImageUrl(b.image_url);
    setSlideSortOrder(b.sort_order || 1);
    setSlideStatus(b.status || "published");
  }

  function handleSlideFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setSlideImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  }

  async function saveSlide(e: React.FormEvent) {
    e.preventDefault();
    setSavingSlide(true);
    const res = await apiFetch("/api/v1/cms/banners", {
      method: "POST",
      body: JSON.stringify({
        id: editingId,
        title: slideTitle,
        badge_text: slideBadge,
        description: slideDesc,
        image_url: slideImageUrl,
        cta_primary_text: ctaPrimaryText,
        cta_primary_url: ctaPrimaryUrl,
        cta_secondary_text: ctaSecondaryText,
        cta_secondary_url: ctaSecondaryUrl,
        sort_order: slideSortOrder,
        status: slideStatus,
      }),
    });
    setSavingSlide(false);
    if (res.success) {
      onNotify(editingId ? "Slide banner diperbarui!" : "Slide banner baru ditambahkan!");
      resetSlideForm();
      loadAll();
    } else {
      onNotify(res.message || "Gagal menyimpan banner.", true);
    }
  }

  async function removeSlide(id?: number) {
    if (!id) return;
    const res = await apiFetch(`/api/v1/cms/banners/${id}`, { method: "DELETE" });
    if (res.success) {
      onNotify("Banner dihapus.");
      loadAll();
    } else {
      onNotify(res.message || "Gagal menghapus banner.", true);
    }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}>
            <Layers size={22} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Hero Banner &amp; Statistik Counter</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>
              Kelola Teks Hero + Fitur (Kotak 1), Slider Gambar Hero (Kotak 2), dan Statistik Counter (Kotak 3).
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[
            { id: "kotak1" as const, label: "1. Teks Hero & CTA", icon: FileText },
            { id: "kotak2" as const, label: `2. Slider Banner (${banners.length})`, icon: ImageIcon },
            { id: "kotak3" as const, label: "3. Statistik Counter", icon: BarChart2 },
          ].map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "0.5rem 0.9rem",
                  borderRadius: 10,
                  border: active ? "1px solid #0284c7" : "1px solid #e2e8f0",
                  background: active ? "#e0f2fe" : "#ffffff",
                  color: active ? "#0369a1" : "#475569",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {subTab === "kotak1" && (
        <form onSubmit={saveHeroConfig} style={{ ...cmsCard, display: "grid", gap: 14 }}>
          <div>
            <label style={cmsLabel}>Badge Atas Hero</label>
            <input value={badgeText} onChange={(e) => setBadgeText(e.target.value)} style={cmsInput} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            <div>
              <label style={cmsLabel}>Judul Hero (Baris 1)</label>
              <input value={titlePrefix} onChange={(e) => setTitlePrefix(e.target.value)} style={cmsInput} />
            </div>
            <div>
              <label style={cmsLabel}>Judul Hero Highlight (Baris 2)</label>
              <input value={titleHighlight} onChange={(e) => setTitleHighlight(e.target.value)} style={cmsInput} />
            </div>
          </div>
          <div>
            <label style={cmsLabel}>Subjudul / Deskripsi Hero</label>
            <textarea rows={2} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} style={cmsInput} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
            {features.map((f, idx) => (
              <div key={idx}>
                <label style={cmsLabel}>Poin Keunggulan #{idx + 1}</label>
                <input
                  value={f}
                  onChange={(e) => {
                    const next = [...features];
                    next[idx] = e.target.value;
                    setFeatures(next);
                  }}
                  style={cmsInput}
                />
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            <div>
              <label style={cmsLabel}>Tombol CTA Utama</label>
              <input value={ctaPrimaryText} onChange={(e) => setCtaPrimaryText(e.target.value)} style={cmsInput} />
            </div>
            <div>
              <label style={cmsLabel}>URL CTA Utama</label>
              <input value={ctaPrimaryUrl} onChange={(e) => setCtaPrimaryUrl(e.target.value)} style={cmsInput} />
            </div>
            <div>
              <label style={cmsLabel}>Tombol CTA Sekunder</label>
              <input value={ctaSecondaryText} onChange={(e) => setCtaSecondaryText(e.target.value)} style={cmsInput} />
            </div>
            <div>
              <label style={cmsLabel}>URL CTA Sekunder</label>
              <input value={ctaSecondaryUrl} onChange={(e) => setCtaSecondaryUrl(e.target.value)} style={cmsInput} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            <div>
              <label style={cmsLabel}>Trust Badge 1</label>
              <input value={trustText1} onChange={(e) => setTrustText1(e.target.value)} style={cmsInput} />
            </div>
            <div>
              <label style={cmsLabel}>Trust Badge 2</label>
              <input value={trustText2} onChange={(e) => setTrustText2(e.target.value)} style={cmsInput} />
            </div>
          </div>
          <div>
            <button type="submit" disabled={savingHero} style={cmsPrimaryBtn}>
              <Check size={16} />
              <span>{savingHero ? "Menyimpan..." : "Simpan Teks Hero & Fitur"}</span>
            </button>
          </div>
        </form>
      )}

      {subTab === "kotak2" && (
        <div style={{ display: "grid", gap: 18 }}>
          <form onSubmit={saveSlide} style={{ ...cmsCard, display: "grid", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>
                {editingId ? "Edit Slide Banner" : "Tambah Slide Banner Baru"}
              </h3>
              {editingId && (
                <button type="button" onClick={resetSlideForm} style={cmsSecondaryBtn}>
                  <X size={14} /> Batal Edit
                </button>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
              <div>
                <label style={cmsLabel}>Judul Banner</label>
                <input required placeholder="Contoh: Penerimaan Siswa Baru 2026" value={slideTitle} onChange={(e) => setSlideTitle(e.target.value)} style={cmsInput} />
              </div>
              <div>
                <label style={cmsLabel}>Badge Text</label>
                <input placeholder="KLUB RENANG RESMI" value={slideBadge} onChange={(e) => setSlideBadge(e.target.value)} style={cmsInput} />
              </div>
              <div>
                <label style={cmsLabel}>Urutan (Sort Order)</label>
                <input type="number" value={slideSortOrder} onChange={(e) => setSlideSortOrder(Number(e.target.value))} style={cmsInput} />
              </div>
              <div>
                <label style={cmsLabel}>Status</label>
                <select value={slideStatus} onChange={(e) => setSlideStatus(e.target.value)} style={cmsInput}>
                  <option value="published">Published (Tampil)</option>
                  <option value="draft">Draft (Sembunyi)</option>
                </select>
              </div>
            </div>

            <div>
              <label style={cmsLabel}>Deskripsi Banner</label>
              <textarea rows={2} placeholder="Deskripsi singkat slide..." value={slideDesc} onChange={(e) => setSlideDesc(e.target.value)} style={cmsInput} />
            </div>

            <div>
              <label style={cmsLabel}>URL Gambar Banner atau Pilih Preset / Upload</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                <input required value={slideImageUrl} onChange={(e) => setSlideImageUrl(e.target.value)} style={{ ...cmsInput, flex: 1, minWidth: 220 }} />
                <label style={{ ...cmsSecondaryBtn, cursor: "pointer" }}>
                  <Upload size={14} /> Unggah Foto
                  <input type="file" accept="image/*" onChange={handleSlideFile} style={{ display: "none" }} />
                </label>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {QUICK_IMAGES.map((q) => (
                  <button
                    key={q.url}
                    type="button"
                    onClick={() => setSlideImageUrl(q.url)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      border: "1px solid #cbd5e1",
                      background: slideImageUrl === q.url ? "#e0f2fe" : "#f8fafc",
                      color: slideImageUrl === q.url ? "#0369a1" : "#475569",
                      fontSize: 11.5,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <button type="submit" disabled={savingSlide} style={cmsPrimaryBtn}>
                <Plus size={16} />
                <span>{savingSlide ? "Menyimpan..." : editingId ? "Simpan Perubahan Slide" : "Tambah Slide Banner"}</span>
              </button>
            </div>
          </form>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
            {banners.map((b) => (
              <div key={b.id} style={{ ...cmsCard, padding: 14, display: "grid", gap: 10 }}>
                <div style={{ height: 120, borderRadius: 10, overflow: "hidden", background: "#f1f5f9" }}>
                  <img src={b.image_url} alt={b.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 14 }}>{b.title}</strong>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 999,
                        background: b.status === "published" ? "#dcfce7" : "#f1f5f9",
                        color: b.status === "published" ? "#166534" : "#64748b",
                      }}
                    >
                      {b.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>Urutan #{b.sort_order}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" onClick={() => editSlide(b)} style={cmsSecondaryBtn}>
                    <Edit2 size={13} /> Edit
                  </button>
                  <button type="button" onClick={() => removeSlide(b.id)} style={cmsDangerBtn}>
                    <Trash2 size={13} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === "kotak3" && (
        <form onSubmit={saveHeroConfig} style={{ ...cmsCard, display: "grid", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
            {stats.map((st, idx) => (
              <div key={idx} style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>COUNTER #{idx + 1}</div>
                <input
                  placeholder="Angka (mis. 350+)"
                  value={st.value}
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setStats(next);
                  }}
                  style={cmsInput}
                />
                <input
                  placeholder="Label (mis. Murid Aktif)"
                  value={st.label}
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setStats(next);
                  }}
                  style={cmsInput}
                />
              </div>
            ))}
          </div>
          <div>
            <button type="submit" disabled={savingHero} style={cmsPrimaryBtn}>
              <Check size={16} />
              <span>{savingHero ? "Menyimpan..." : "Simpan Statistik Counter"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
