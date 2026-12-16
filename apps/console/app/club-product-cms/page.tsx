"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { Award, CreditCard, ExternalLink, GitBranch, HelpCircle, Plus, Save, Sparkles, Table2, Trash2, Users } from "lucide-react";
import { ConsoleShell } from "@/components/ConsoleShell";
import {
  ClubComparisonConfig,
  ClubFaqItem,
  ClubHeroConfig,
  ClubPortalsTestimonialsConfig,
  ClubPricingConfig,
  ClubWorkflowConfig,
  DEFAULT_CLUB_COMPARISON,
  DEFAULT_CLUB_FAQS,
  DEFAULT_CLUB_HERO,
  DEFAULT_CLUB_PORTALS_TESTI,
  DEFAULT_CLUB_PRICING,
  DEFAULT_CLUB_WORKFLOW,
} from "../../../hub/components/clubProductDefaults";

type ClubCmsTab = "hero" | "comparison" | "workflow" | "portals" | "pricing" | "faq";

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

export default function ConsoleClubProductCmsPage() {
  const [tab, setTab] = useState<ClubCmsTab>("hero");
  const [toast, setToast] = useState<{ msg: string; isErr?: boolean } | null>(null);

  const [hero, setHero] = useState<ClubHeroConfig>(DEFAULT_CLUB_HERO);
  const [comp, setComp] = useState<ClubComparisonConfig>(DEFAULT_CLUB_COMPARISON);
  const [workflow, setWorkflow] = useState<ClubWorkflowConfig>(DEFAULT_CLUB_WORKFLOW);
  const [portals, setPortals] = useState<ClubPortalsTestimonialsConfig>(DEFAULT_CLUB_PORTALS_TESTI);
  const [pricing, setPricing] = useState<ClubPricingConfig>(DEFAULT_CLUB_PRICING);
  const [faqs, setFaqs] = useState<ClubFaqItem[]>(DEFAULT_CLUB_FAQS);

  function notify(msg: string, isErr = false) {
    setToast({ msg, isErr });
    setTimeout(() => setToast(null), 4000);
  }

  useEffect(() => {
    apiFetch<{ sections?: Array<{ page_slug: string; section_code: string; content_payload?: any }> }>("/api/v1/console/hub/cms").then((r) => {
      if (!r.success || !r.data?.sections) return;
      for (const s of r.data.sections) {
        if (s.page_slug !== "product_club" || !s.content_payload) continue;
        if (s.section_code === "club_hero") setHero({ ...DEFAULT_CLUB_HERO, ...s.content_payload });
        if (s.section_code === "club_comparison") setComp({ ...DEFAULT_CLUB_COMPARISON, ...s.content_payload });
        if (s.section_code === "club_workflow") setWorkflow({ ...DEFAULT_CLUB_WORKFLOW, ...s.content_payload });
        if (s.section_code === "club_portals_testimonials") setPortals({ ...DEFAULT_CLUB_PORTALS_TESTI, ...s.content_payload });
        if (s.section_code === "club_pricing") setPricing({ ...DEFAULT_CLUB_PRICING, ...s.content_payload });
        if (s.section_code === "club_faq" && Array.isArray(s.content_payload)) setFaqs(s.content_payload);
      }
    });
  }, []);

  async function saveSection(sectionCode: string, title: string, payload: unknown, sortOrder: number) {
    const res = await apiFetch("/api/v1/console/hub/cms/sections", {
      method: "POST",
      body: JSON.stringify({
        page_slug: "product_club",
        section_code: sectionCode,
        section_type: "custom",
        title,
        content_payload: payload,
        sort_order: sortOrder,
        is_published: true,
      }),
    });
    if (res.success) notify(`Bagian "${title}" berhasil disimpan ke halaman Produk ClickCore Club!`);
    else notify(res.message || "Gagal menyimpan perubahan.", true);
  }

  const TABS: Array<{ id: ClubCmsTab; label: string; icon: any }> = [
    { id: "hero", label: "Hero & Callout", icon: Sparkles },
    { id: "comparison", label: "Tabel Perbandingan", icon: Table2 },
    { id: "workflow", label: "Alur 4 Langkah & 5 Tahap", icon: GitBranch },
    { id: "portals", label: "Portal Peran & Testimoni", icon: Users },
    { id: "pricing", label: "Paket Harga & Matrix", icon: CreditCard },
    { id: "faq", label: `FAQ Produk (${faqs.length})`, icon: HelpCircle },
  ];

  const hubUrl = process.env.NEXT_PUBLIC_HUB_URL || "http://localhost:3000";

  return (
    <ConsoleShell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>CMS Halaman Produk: ClickCore Club</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
            Atur seluruh konten halaman publik <code>/club</code> di ClickCore Hub (terpisah dari CMS Beranda Hub).
          </p>
        </div>
        <a href={`${hubUrl}/club`} target="_blank" rel="noreferrer" style={{ ...secondaryBtn, textDecoration: "none", color: "#0284c7" }}>
          <ExternalLink size={14} />
          <span>Lihat Halaman /club</span>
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
            saveSection("club_hero", "Hero Produk ClickCore Club", hero, 1);
          }}
          style={{ ...cardStyle, display: "grid", gap: 14 }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            <div><label style={labelStyle}>Badge Atas</label><input value={hero.badge} onChange={(e) => setHero({ ...hero, badge: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Override Nomor WA (opsional)</label><input placeholder="628..." value={hero.wa_number || ""} onChange={(e) => setHero({ ...hero, wa_number: e.target.value })} style={inputStyle} /></div>
          </div>
          <div><label style={labelStyle}>Headline Utama</label><input value={hero.headline} onChange={(e) => setHero({ ...hero, headline: e.target.value })} style={inputStyle} /></div>
          <div><label style={labelStyle}>Subheadline</label><textarea rows={2} value={hero.subheadline} onChange={(e) => setHero({ ...hero, subheadline: e.target.value })} style={inputStyle} /></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            <div><label style={labelStyle}>Badge Kotak Sync</label><input value={hero.sync_badge} onChange={(e) => setHero({ ...hero, sync_badge: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Teks CTA Utama</label><input value={hero.cta_primary_text} onChange={(e) => setHero({ ...hero, cta_primary_text: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Teks CTA Sekunder</label><input value={hero.cta_secondary_text} onChange={(e) => setHero({ ...hero, cta_secondary_text: e.target.value })} style={inputStyle} /></div>
          </div>
          <div><label style={labelStyle}>Deskripsi Kotak Sync</label><textarea rows={2} value={hero.sync_text} onChange={(e) => setHero({ ...hero, sync_text: e.target.value })} style={inputStyle} /></div>
          <div><button type="submit" style={primaryBtn}><Save size={15} /> Simpan Hero Produk Club</button></div>
        </form>
      )}

      {tab === "comparison" && (
        <div style={{ ...cardStyle, display: "grid", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            <div><label style={labelStyle}>Badge</label><input value={comp.badge} onChange={(e) => setComp({ ...comp, badge: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Judul Tabel</label><input value={comp.title} onChange={(e) => setComp({ ...comp, title: e.target.value })} style={inputStyle} /></div>
          </div>
          <div><label style={labelStyle}>Subjudul</label><input value={comp.subtitle} onChange={(e) => setComp({ ...comp, subtitle: e.target.value })} style={inputStyle} /></div>

          {comp.rows.map((r, idx) => (
            <div key={idx} style={{ padding: 14, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ color: "#0284c7", fontSize: 13 }}>Baris {r.no}</strong>
                <button type="button" onClick={() => setComp({ ...comp, rows: comp.rows.filter((_, i) => i !== idx) })} style={dangerBtn}><Trash2 size={13} /> Hapus</button>
              </div>
              <input placeholder="Aktivitas" value={r.activity} onChange={(e) => setComp({ ...comp, rows: comp.rows.map((x, i) => (i === idx ? { ...x, activity: e.target.value } : x)) })} style={inputStyle} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                <input placeholder="Badge ClickCore" value={r.cc_badge} onChange={(e) => setComp({ ...comp, rows: comp.rows.map((x, i) => (i === idx ? { ...x, cc_badge: e.target.value } : x)) })} style={inputStyle} />
                <input placeholder="Badge Manual" value={r.manual_badge} onChange={(e) => setComp({ ...comp, rows: comp.rows.map((x, i) => (i === idx ? { ...x, manual_badge: e.target.value } : x)) })} style={inputStyle} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                <textarea rows={2} placeholder="Kelebihan ClickCore" value={r.cc_text} onChange={(e) => setComp({ ...comp, rows: comp.rows.map((x, i) => (i === idx ? { ...x, cc_text: e.target.value } : x)) })} style={inputStyle} />
                <textarea rows={2} placeholder="Cara Manual" value={r.manual_text} onChange={(e) => setComp({ ...comp, rows: comp.rows.map((x, i) => (i === idx ? { ...x, manual_text: e.target.value } : x)) })} style={inputStyle} />
              </div>
            </div>
          ))}

          <div style={{ display: "flex", gap: 10 }}>
            <button type="button" onClick={() => setComp({ ...comp, rows: [...comp.rows, { no: `0${comp.rows.length + 1}.`, activity: "", cc_badge: "", cc_text: "", manual_badge: "", manual_text: "" }] })} style={secondaryBtn}><Plus size={14} /> Tambah Baris</button>
            <button type="button" onClick={() => saveSection("club_comparison", "Tabel Perbandingan Club", comp, 2)} style={primaryBtn}><Save size={15} /> Simpan Tabel Perbandingan</button>
          </div>
        </div>
      )}

      {tab === "workflow" && (
        <div style={{ ...cardStyle, display: "grid", gap: 18 }}>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 800 }}>4 Langkah Operasional Harian Klub</h3>
            <input value={workflow.title_4} onChange={(e) => setWorkflow({ ...workflow, title_4: e.target.value })} style={{ ...inputStyle, marginBottom: 12 }} />
            <div style={{ display: "grid", gap: 10 }}>
              {workflow.steps_4.map((st, idx) => (
                <div key={idx} style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10 }}>
                    <input value={st.tag} onChange={(e) => setWorkflow({ ...workflow, steps_4: workflow.steps_4.map((x, i) => (i === idx ? { ...x, tag: e.target.value } : x)) })} style={inputStyle} />
                    <input value={st.title} onChange={(e) => setWorkflow({ ...workflow, steps_4: workflow.steps_4.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)) })} style={inputStyle} />
                  </div>
                  <textarea rows={2} value={st.desc} onChange={(e) => setWorkflow({ ...workflow, steps_4: workflow.steps_4.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x)) })} style={inputStyle} />
                  <input value={st.output} onChange={(e) => setWorkflow({ ...workflow, steps_4: workflow.steps_4.map((x, i) => (i === idx ? { ...x, output: e.target.value } : x)) })} style={inputStyle} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 16 }}>
            <h3 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 800 }}>5 Tahap Aliran Data Otomatis ke Hub</h3>
            <input value={workflow.title_5} onChange={(e) => setWorkflow({ ...workflow, title_5: e.target.value })} style={{ ...inputStyle, marginBottom: 12 }} />
            <div style={{ display: "grid", gap: 10 }}>
              {workflow.steps_5.map((st, idx) => (
                <div key={idx} style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10 }}>
                    <input value={st.tag} onChange={(e) => setWorkflow({ ...workflow, steps_5: workflow.steps_5.map((x, i) => (i === idx ? { ...x, tag: e.target.value } : x)) })} style={inputStyle} />
                    <input value={st.title} onChange={(e) => setWorkflow({ ...workflow, steps_5: workflow.steps_5.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)) })} style={inputStyle} />
                  </div>
                  <textarea rows={2} value={st.desc} onChange={(e) => setWorkflow({ ...workflow, steps_5: workflow.steps_5.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x)) })} style={inputStyle} />
                  <input value={st.outputs} onChange={(e) => setWorkflow({ ...workflow, steps_5: workflow.steps_5.map((x, i) => (i === idx ? { ...x, outputs: e.target.value } : x)) })} style={inputStyle} />
                </div>
              ))}
            </div>
          </div>

          <div><button type="button" onClick={() => saveSection("club_workflow", "Alur Kerja ClickCore Club", workflow, 3)} style={primaryBtn}><Save size={15} /> Simpan Alur Kerja</button></div>
        </div>
      )}

      {tab === "portals" && (
        <div style={{ ...cardStyle, display: "grid", gap: 18 }}>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 800 }}>3 Portal Peran Internal (Admin, Coach, Atlet/Ortu)</h3>
            <div style={{ display: "grid", gap: 10 }}>
              {portals.roles.map((r, idx) => (
                <div key={r.key} style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 10 }}>
                    <input value={r.label} onChange={(e) => setPortals({ ...portals, roles: portals.roles.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)) })} style={inputStyle} />
                    <input value={r.panel_title} onChange={(e) => setPortals({ ...portals, roles: portals.roles.map((x, i) => (i === idx ? { ...x, panel_title: e.target.value } : x)) })} style={inputStyle} />
                  </div>
                  <textarea rows={2} value={r.panel_desc} onChange={(e) => setPortals({ ...portals, roles: portals.roles.map((x, i) => (i === idx ? { ...x, panel_desc: e.target.value } : x)) })} style={inputStyle} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}><Award size={15} style={{ verticalAlign: "middle", marginRight: 6 }} />Testimoni Head Coach &amp; Pengelola Klub</h3>
              <button type="button" onClick={() => setPortals({ ...portals, testimonials: [...portals.testimonials, { tag: "Operasional Klub", quote: "", author: "" }] })} style={secondaryBtn}><Plus size={14} /> Tambah Testimoni</button>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {portals.testimonials.map((t, idx) => (
                <div key={idx} style={{ padding: 12, borderRadius: 12, background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", gap: 8 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input placeholder="Tag" value={t.tag} onChange={(e) => setPortals({ ...portals, testimonials: portals.testimonials.map((x, i) => (i === idx ? { ...x, tag: e.target.value } : x)) })} style={inputStyle} />
                    <input placeholder="Penulis" value={t.author} onChange={(e) => setPortals({ ...portals, testimonials: portals.testimonials.map((x, i) => (i === idx ? { ...x, author: e.target.value } : x)) })} style={inputStyle} />
                    <button type="button" onClick={() => setPortals({ ...portals, testimonials: portals.testimonials.filter((_, i) => i !== idx) })} style={dangerBtn}><Trash2 size={13} /></button>
                  </div>
                  <textarea rows={2} placeholder="Kutipan..." value={t.quote} onChange={(e) => setPortals({ ...portals, testimonials: portals.testimonials.map((x, i) => (i === idx ? { ...x, quote: e.target.value } : x)) })} style={inputStyle} />
                </div>
              ))}
            </div>
          </div>

          <div><button type="button" onClick={() => saveSection("club_portals_testimonials", "Portal Peran & Testimoni Club", portals, 4)} style={primaryBtn}><Save size={15} /> Simpan Portal &amp; Testimoni</button></div>
        </div>
      )}

      {tab === "pricing" && (
        <div style={{ ...cardStyle, display: "grid", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            <div><label style={labelStyle}>Judul Section Paket</label><input value={pricing.title} onChange={(e) => setPricing({ ...pricing, title: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Harga Starter per Atlet (IDR)</label><input type="number" value={pricing.starter_price_per_athlete} onChange={(e) => setPricing({ ...pricing, starter_price_per_athlete: Number(e.target.value) })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Label Harga Pro</label><input value={pricing.pro_price_label} onChange={(e) => setPricing({ ...pricing, pro_price_label: e.target.value })} style={inputStyle} /></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            <div><label style={labelStyle}>Deskripsi Starter</label><textarea rows={2} value={pricing.starter_desc} onChange={(e) => setPricing({ ...pricing, starter_desc: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Deskripsi Pro</label><textarea rows={2} value={pricing.pro_desc} onChange={(e) => setPricing({ ...pricing, pro_desc: e.target.value })} style={inputStyle} /></div>
            <div><label style={labelStyle}>Deskripsi Enterprise</label><textarea rows={2} value={pricing.ent_desc} onChange={(e) => setPricing({ ...pricing, ent_desc: e.target.value })} style={inputStyle} /></div>
          </div>

          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <strong style={{ fontSize: 14 }}>Tabel Rincian Fitur Paket ({pricing.matrix_rows.length} baris)</strong>
              <button type="button" onClick={() => setPricing({ ...pricing, matrix_rows: [...pricing.matrix_rows, { modul: "", starter: "", pro: "", enterprise: "" }] })} style={secondaryBtn}><Plus size={14} /> Tambah Baris</button>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {pricing.matrix_rows.map((m, idx) => (
                <div key={idx} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr auto", gap: 8, alignItems: "center" }}>
                  <input placeholder="Modul" value={m.modul} onChange={(e) => setPricing({ ...pricing, matrix_rows: pricing.matrix_rows.map((x, i) => (i === idx ? { ...x, modul: e.target.value } : x)) })} style={inputStyle} />
                  <input placeholder="Starter" value={m.starter} onChange={(e) => setPricing({ ...pricing, matrix_rows: pricing.matrix_rows.map((x, i) => (i === idx ? { ...x, starter: e.target.value } : x)) })} style={inputStyle} />
                  <input placeholder="Pro" value={m.pro} onChange={(e) => setPricing({ ...pricing, matrix_rows: pricing.matrix_rows.map((x, i) => (i === idx ? { ...x, pro: e.target.value } : x)) })} style={inputStyle} />
                  <input placeholder="Enterprise" value={m.enterprise} onChange={(e) => setPricing({ ...pricing, matrix_rows: pricing.matrix_rows.map((x, i) => (i === idx ? { ...x, enterprise: e.target.value } : x)) })} style={inputStyle} />
                  <button type="button" onClick={() => setPricing({ ...pricing, matrix_rows: pricing.matrix_rows.filter((_, i) => i !== idx) })} style={dangerBtn}><Trash2 size={13} /></button>
                </div>
              ))}
            </div>
          </div>

          <div><button type="button" onClick={() => saveSection("club_pricing", "Paket & Harga ClickCore Club", pricing, 5)} style={primaryBtn}><Save size={15} /> Simpan Paket &amp; Matrix</button></div>
        </div>
      )}

      {tab === "faq" && (
        <div style={{ ...cardStyle, display: "grid", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>FAQ Produk ClickCore Club</h2>
              <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Kelola daftar pertanyaan &amp; jawaban yang tampil di halaman <code>/club</code>.</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setFaqs([...faqs, { q: "", a: "" }])} style={secondaryBtn}><Plus size={14} /> Tambah FAQ</button>
              <button type="button" onClick={() => saveSection("club_faq", "FAQ ClickCore Club", faqs.filter((f) => f.q.trim() && f.a.trim()), 6)} style={primaryBtn}><Save size={15} /> Simpan FAQ</button>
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
