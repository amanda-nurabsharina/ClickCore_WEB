"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ExternalLink, Globe, HelpCircle, Layers, ListChecks, Plus, Save, Sparkles, Trash2, Upload } from "lucide-react";
import { ConsoleShell } from "@/components/ConsoleShell";
import {
  DEFAULT_MAIN_ECOSYSTEM,
  DEFAULT_MAIN_FAQS,
  DEFAULT_MAIN_HERO,
  DEFAULT_MAIN_SERVICES,
  DEFAULT_MAIN_STEPS,
  MainEcosystemConfig,
  MainFaqItem,
  MainHeroConfig,
  MainServicesBannerConfig,
  MainStepsConfig,
} from "../../../hub/components/mainPublicDefaults";

type PublicCmsTab = "hero" | "ecosystem" | "steps" | "services" | "faq";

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
  padding: "0.6rem 0.85rem",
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

export default function ConsolePublicCmsPage() {
  const [tab, setTab] = useState<PublicCmsTab>("hero");
  const [toast, setToast] = useState<{ msg: string; isErr?: boolean } | null>(null);

  const [hero, setHero] = useState<MainHeroConfig>(DEFAULT_MAIN_HERO);
  const [eco, setEco] = useState<MainEcosystemConfig>(DEFAULT_MAIN_ECOSYSTEM);
  const [stepsCfg, setStepsCfg] = useState<MainStepsConfig>(DEFAULT_MAIN_STEPS);
  const [svcCfg, setSvcCfg] = useState<MainServicesBannerConfig>(DEFAULT_MAIN_SERVICES);
  const [faqs, setFaqs] = useState<MainFaqItem[]>(DEFAULT_MAIN_FAQS);

  function notify(msg: string, isErr = false) {
    setToast({ msg, isErr });
    setTimeout(() => setToast(null), 4000);
  }

  useEffect(() => {
    apiFetch<{ sections?: Array<{ page_slug: string; section_code: string; content_payload?: any }> }>("/api/v1/console/hub/cms").then((r) => {
      if (!r.success || !r.data?.sections) return;
      for (const s of r.data.sections) {
        if (s.page_slug !== "main_public" || !s.content_payload) continue;
        if (s.section_code === "main_hero") setHero({ ...DEFAULT_MAIN_HERO, ...s.content_payload });
        if (s.section_code === "main_ecosystem") setEco({ ...DEFAULT_MAIN_ECOSYSTEM, ...s.content_payload });
        if (s.section_code === "main_steps") setStepsCfg({ ...DEFAULT_MAIN_STEPS, ...s.content_payload });
        if (s.section_code === "main_services_banner") setSvcCfg({ ...DEFAULT_MAIN_SERVICES, ...s.content_payload });
        if (s.section_code === "main_faq" && Array.isArray(s.content_payload)) setFaqs(s.content_payload);
      }
    });
  }, []);

  async function saveSection(sectionCode: string, title: string, payload: unknown, sortOrder: number) {
    const res = await apiFetch("/api/v1/console/hub/cms/sections", {
      method: "POST",
      body: JSON.stringify({
        page_slug: "main_public",
        section_code: sectionCode,
        section_type: "custom",
        title,
        content_payload: payload,
        sort_order: sortOrder,
        is_published: true,
      }),
    });
    if (res.success) notify(`Bagian "${title}" berhasil disimpan ke Beranda Publik (/)!`);
    else notify(res.message || "Gagal menyimpan perubahan.", true);
  }

  function handleHeroImageUpload(field: "slide1_image_url" | "slide2_image_url", e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setHero((prev) => ({ ...prev, [field]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  }

  const TABS: Array<{ id: PublicCmsTab; label: string; icon: any }> = [
    { id: "hero", label: "Hero 2-Slide", icon: Sparkles },
    { id: "ecosystem", label: "Ekosistem & Kartu", icon: Globe },
    { id: "steps", label: "4 Langkah Daftar", icon: ListChecks },
    { id: "services", label: "3 Layanan & Event", icon: Layers },
    { id: "faq", label: `FAQ Ekosistem (${faqs.length})`, icon: HelpCircle },
  ];

  const hubUrl = process.env.NEXT_PUBLIC_HUB_URL || "http://localhost:3000";

  return (
    <ConsoleShell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>CMS Beranda Publik Utama (clickcore.id)</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
            Atur konten halaman awal publik <code>/</code> (terpisah dari CMS Produk Hub dan CMS Produk Club).
          </p>
        </div>
        <a href={hubUrl} target="_blank" rel="noreferrer" style={{ ...secondaryBtn, textDecoration: "none", color: "#0284c7" }}>
          <ExternalLink size={14} />
          <span>Lihat Beranda Publik</span>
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

      {tab === "hero" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSection("main_hero", "Hero 2-Slide Beranda Publik", hero, 1);
          }}
          style={{ ...cardStyle, display: "grid", gap: 18 }}
        >
          <div style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 10 }}>
            <strong style={{ color: "#0284c7", fontSize: 13.5 }}>Slide 01 · ClickCore Hub</strong>
            <div><label style={labelStyle}>Badge Slide 01</label><input value={hero.slide1_badge} onChange={(e) => setHero({ ...hero, slide1_badge: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Headline Slide 01</label><input value={hero.slide1_title} onChange={(e) => setHero({ ...hero, slide1_title: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Deskripsi Slide 01</label><textarea rows={2} value={hero.slide1_desc} onChange={(e) => setHero({ ...hero, slide1_desc: e.target.value })} style={inputStyle} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input value={hero.slide1_cta_primary} onChange={(e) => setHero({ ...hero, slide1_cta_primary: e.target.value })} style={inputStyle} />
              <input value={hero.slide1_cta_secondary} onChange={(e) => setHero({ ...hero, slide1_cta_secondary: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div><label style={labelStyle}>Caption Kiri Preview Slide 01</label><input value={hero.slide1_caption_left} onChange={(e) => setHero({ ...hero, slide1_caption_left: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Caption Kanan Preview Slide 01</label><input value={hero.slide1_caption_right} onChange={(e) => setHero({ ...hero, slide1_caption_right: e.target.value })} style={inputStyle} /></div>
            </div>
            <div>
              <label style={labelStyle}>Gambar Preview Slide 01 (URL atau Upload)</label>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                {hero.slide1_image_url && <img src={hero.slide1_image_url} alt="Preview Slide 01" style={{ width: 96, height: 60, objectFit: "cover", borderRadius: 8, border: "1px solid #cbd5e1" }} />}
                <input value={hero.slide1_image_url} onChange={(e) => setHero({ ...hero, slide1_image_url: e.target.value })} style={{ ...inputStyle, flex: 1, minWidth: 200 }} />
                <label style={{ ...secondaryBtn, cursor: "pointer" }}>
                  <Upload size={14} /> Upload Gambar
                  <input type="file" accept="image/*" onChange={(e) => handleHeroImageUpload("slide1_image_url", e)} style={{ display: "none" }} />
                </label>
              </div>
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 10 }}>
            <strong style={{ color: "#0284c7", fontSize: 13.5 }}>Slide 02 · ClickCore Club</strong>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
              <div><label style={labelStyle}>Badge Slide 02</label><input value={hero.slide2_badge} onChange={(e) => setHero({ ...hero, slide2_badge: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Hint Harga</label><input value={hero.slide2_price_hint} onChange={(e) => setHero({ ...hero, slide2_price_hint: e.target.value })} style={inputStyle} /></div>
            </div>
            <div><label style={labelStyle}>Headline Slide 02</label><input value={hero.slide2_title} onChange={(e) => setHero({ ...hero, slide2_title: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Deskripsi Slide 02</label><textarea rows={2} value={hero.slide2_desc} onChange={(e) => setHero({ ...hero, slide2_desc: e.target.value })} style={inputStyle} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input value={hero.slide2_cta_primary} onChange={(e) => setHero({ ...hero, slide2_cta_primary: e.target.value })} style={inputStyle} />
              <input value={hero.slide2_cta_secondary} onChange={(e) => setHero({ ...hero, slide2_cta_secondary: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div><label style={labelStyle}>Caption Kiri Preview Slide 02</label><input value={hero.slide2_caption_left} onChange={(e) => setHero({ ...hero, slide2_caption_left: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>Caption Kanan Preview Slide 02</label><input value={hero.slide2_caption_right} onChange={(e) => setHero({ ...hero, slide2_caption_right: e.target.value })} style={inputStyle} /></div>
            </div>
            <div>
              <label style={labelStyle}>Gambar Preview Slide 02 (URL atau Upload)</label>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                {hero.slide2_image_url && <img src={hero.slide2_image_url} alt="Preview Slide 02" style={{ width: 96, height: 60, objectFit: "cover", borderRadius: 8, border: "1px solid #cbd5e1" }} />}
                <input value={hero.slide2_image_url} onChange={(e) => setHero({ ...hero, slide2_image_url: e.target.value })} style={{ ...inputStyle, flex: 1, minWidth: 200 }} />
                <label style={{ ...secondaryBtn, cursor: "pointer" }}>
                  <Upload size={14} /> Upload Gambar
                  <input type="file" accept="image/*" onChange={(e) => handleHeroImageUpload("slide2_image_url", e)} style={{ display: "none" }} />
                </label>
              </div>
            </div>
          </div>

          <div><button type="submit" style={primaryBtn}><Save size={15} /> Simpan Hero Beranda Publik</button></div>
        </form>
      )}

      {tab === "ecosystem" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSection("main_ecosystem", "Ekosistem & Kartu Fitur", eco, 2);
          }}
          style={{ ...cardStyle, display: "grid", gap: 14 }}
        >
          <div><label style={labelStyle}>Badge Ekosistem</label><input value={eco.badge} onChange={(e) => setEco({ ...eco, badge: e.target.value })} style={inputStyle} /></div>
          <div><label style={labelStyle}>Judul Ekosistem</label><input value={eco.title} onChange={(e) => setEco({ ...eco, title: e.target.value })} style={inputStyle} /></div>
          <div><label style={labelStyle}>Deskripsi Ekosistem</label><textarea rows={2} value={eco.desc} onChange={(e) => setEco({ ...eco, desc: e.target.value })} style={inputStyle} /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
              <strong style={{ fontSize: 13 }}>Kartu Kiri (Klasemen Terbuka)</strong>
              <input value={eco.card1_title} onChange={(e) => setEco({ ...eco, card1_title: e.target.value })} style={inputStyle} />
              <textarea rows={2} value={eco.card1_desc} onChange={(e) => setEco({ ...eco, card1_desc: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ padding: 12, borderRadius: 12, background: "#f0f9ff", border: "1px solid #bae6fd", display: "grid", gap: 8 }}>
              <strong style={{ fontSize: 13, color: "#0284c7" }}>Kartu Kanan (Klub Mitra)</strong>
              <input value={eco.card2_title} onChange={(e) => setEco({ ...eco, card2_title: e.target.value })} style={inputStyle} />
              <textarea rows={2} value={eco.card2_desc} onChange={(e) => setEco({ ...eco, card2_desc: e.target.value })} style={inputStyle} />
            </div>
          </div>
          <div><button type="submit" style={primaryBtn}><Save size={15} /> Simpan Ekosistem &amp; Kartu</button></div>
        </form>
      )}

      {tab === "steps" && (
        <div style={{ ...cardStyle, display: "grid", gap: 14 }}>
          <div><label style={labelStyle}>Judul Section 4 Langkah</label><input value={stepsCfg.title} onChange={(e) => setStepsCfg({ ...stepsCfg, title: e.target.value })} style={inputStyle} /></div>
          <div><label style={labelStyle}>Subjudul</label><input value={stepsCfg.subtitle} onChange={(e) => setStepsCfg({ ...stepsCfg, subtitle: e.target.value })} style={inputStyle} /></div>
          {stepsCfg.steps.map((st, idx) => (
            <div key={st.no} style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10 }}>
                <input value={st.badge} onChange={(e) => setStepsCfg({ ...stepsCfg, steps: stepsCfg.steps.map((x, i) => (i === idx ? { ...x, badge: e.target.value } : x)) })} style={inputStyle} />
                <input value={st.title} onChange={(e) => setStepsCfg({ ...stepsCfg, steps: stepsCfg.steps.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)) })} style={inputStyle} />
              </div>
              <textarea rows={2} value={st.desc} onChange={(e) => setStepsCfg({ ...stepsCfg, steps: stepsCfg.steps.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x)) })} style={inputStyle} />
            </div>
          ))}
          <div><button type="button" onClick={() => saveSection("main_steps", "4 Langkah Pendaftaran Club", stepsCfg, 3)} style={primaryBtn}><Save size={15} /> Simpan 4 Langkah</button></div>
        </div>
      )}

      {tab === "services" && (
        <div style={{ ...cardStyle, display: "grid", gap: 16 }}>
          <div><label style={labelStyle}>Judul Section Layanan</label><input value={svcCfg.services_title} onChange={(e) => setSvcCfg({ ...svcCfg, services_title: e.target.value })} style={inputStyle} /></div>
          {svcCfg.services.map((sv, idx) => (
            <div key={idx} style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <input value={sv.badge} onChange={(e) => setSvcCfg({ ...svcCfg, services: svcCfg.services.map((x, i) => (i === idx ? { ...x, badge: e.target.value } : x)) })} style={inputStyle} />
                <input value={sv.title} onChange={(e) => setSvcCfg({ ...svcCfg, services: svcCfg.services.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)) })} style={inputStyle} />
              </div>
              <textarea rows={2} value={sv.desc} onChange={(e) => setSvcCfg({ ...svcCfg, services: svcCfg.services.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x)) })} style={inputStyle} />
            </div>
          ))}
          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 14, display: "grid", gap: 10 }}>
            <strong style={{ fontSize: 14 }}>Banner Event &amp; Diskusi WA</strong>
            <input value={svcCfg.banner_title} onChange={(e) => setSvcCfg({ ...svcCfg, banner_title: e.target.value })} style={inputStyle} />
            <input value={svcCfg.wa_box_title} onChange={(e) => setSvcCfg({ ...svcCfg, wa_box_title: e.target.value })} style={inputStyle} />
            <input value={svcCfg.wa_box_desc} onChange={(e) => setSvcCfg({ ...svcCfg, wa_box_desc: e.target.value })} style={inputStyle} />
          </div>
          <div><button type="button" onClick={() => saveSection("main_services_banner", "Layanan & Banner Event", svcCfg, 4)} style={primaryBtn}><Save size={15} /> Simpan Layanan &amp; Banner</button></div>
        </div>
      )}

      {tab === "faq" && (
        <div style={{ ...cardStyle, display: "grid", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>FAQ Ekosistem Beranda Publik</h2>
              <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Pertanyaan umum pendaftaran klub, prefix kode, dan turnamen.</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setFaqs([...faqs, { q: "", a: "" }])} style={secondaryBtn}><Plus size={14} /> Tambah FAQ</button>
              <button type="button" onClick={() => saveSection("main_faq", "FAQ Ekosistem Beranda Publik", faqs.filter((f) => f.q.trim() && f.a.trim()), 5)} style={primaryBtn}><Save size={15} /> Simpan FAQ</button>
            </div>
          </div>
          {faqs.map((item, idx) => (
            <div key={idx} style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 12.5, color: "#0284c7" }}>FAQ #{idx + 1}</strong>
                <button type="button" onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))} style={dangerBtn}><Trash2 size={13} /> Hapus</button>
              </div>
              <input placeholder="Pertanyaan..." value={item.q} onChange={(e) => setFaqs(faqs.map((f, i) => (i === idx ? { ...f, q: e.target.value } : f)))} style={inputStyle} />
              <textarea rows={2} placeholder="Jawaban..." value={item.a} onChange={(e) => setFaqs(faqs.map((f, i) => (i === idx ? { ...f, a: e.target.value } : f)))} style={inputStyle} />
            </div>
          ))}
        </div>
      )}
    </ConsoleShell>
  );
}
