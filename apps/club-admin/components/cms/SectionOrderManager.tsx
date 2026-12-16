"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ArrowDown, ArrowUp, Award, Building2, Eye, EyeOff, GraduationCap, Image as ImageIcon, Layers, MessageSquareQuote, Save, UserCheck } from "lucide-react";
import { cmsCard, cmsHeaderCard, cmsIconBadge, cmsInput, cmsLabel, cmsPrimaryBtn } from "./cmsStyles";

interface SectionItem {
  id?: number;
  page_slug: string;
  section_code: string;
  section_type: string;
  badge_text: string;
  title: string;
  description: string;
  sort_order: number;
  is_published: boolean;
}

const DEFAULT_SECTIONS: SectionItem[] = [
  { page_slug: "homepage", section_code: "hero", section_type: "hero", badge_text: "KLUB RENANG RESMI", title: "Banner Utama & Header Hero", description: "Slider foto kegiatan, judul headline hero, dan statistik prestasi.", sort_order: 1, is_published: true },
  { page_slug: "homepage", section_code: "programs", section_type: "programs", badge_text: "KURIKULUM", title: "Program Pelatihan Renang", description: "Daftar kelas renang berjenjang dari usia dini hingga prestasi.", sort_order: 2, is_published: true },
  { page_slug: "homepage", section_code: "coaches", section_type: "coaches", badge_text: "TIM PELATIH", title: "Tim Kepelatihan Profesional", description: "Profil pelatih berlisensi resmi.", sort_order: 3, is_published: true },
  { page_slug: "homepage", section_code: "facilities", section_type: "facilities", badge_text: "FASILITAS", title: "Fasilitas Kolam & Pendukung", description: "Informasi kolam renang dan sarana latihan.", sort_order: 4, is_published: true },
  { page_slug: "homepage", section_code: "achievements", section_type: "achievements", badge_text: "PRESTASI", title: "Rekam Jejak Prestasi", description: "Daftar medali dan kejuaraan yang diraih klub.", sort_order: 5, is_published: true },
  { page_slug: "homepage", section_code: "testimonials", section_type: "testimonials", badge_text: "TESTIMONI", title: "Testimoni Orang Tua & Atlet", description: "Ulasan anggota dan orang tua murid.", sort_order: 6, is_published: true },
];

const ICONS: Record<string, any> = {
  hero: ImageIcon,
  programs: GraduationCap,
  coaches: UserCheck,
  facilities: Building2,
  achievements: Award,
  testimonials: MessageSquareQuote,
};

export function SectionOrderManager({ onNotify }: { onNotify: (msg: string, isErr?: boolean) => void }) {
  const [sections, setSections] = useState<SectionItem[]>(DEFAULT_SECTIONS);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<SectionItem[]>("/api/v1/cms/sections?page_slug=homepage").then((r) => {
      if (r.success && Array.isArray(r.data) && r.data.length > 0) {
        const merged = DEFAULT_SECTIONS.map((def) => {
          const found = r.data!.find((s) => s.section_code === def.section_code);
          return found ? { ...def, ...found } : def;
        }).sort((a, b) => a.sort_order - b.sort_order);
        setSections(merged);
      }
    });
  }, []);

  function move(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const tmp = next[idx];
    next[idx] = next[target];
    next[target] = tmp;
    setSections(next.map((s, i) => ({ ...s, sort_order: i + 1 })));
  }

  function updateField(idx: number, patch: Partial<SectionItem>) {
    setSections((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  }

  async function saveAll() {
    setSaving(true);
    const res = await apiFetch("/api/v1/cms/sections/batch", {
      method: "POST",
      body: JSON.stringify({ sections }),
    });
    setSaving(false);
    if (res.success) onNotify("Urutan & visibilitas section landing page berhasil disimpan!");
    else onNotify(res.message || "Gagal menyimpan urutan section.", true);
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}><Layers size={22} /></div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Urutan &amp; Visibilitas Section</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Atur urutan tampil, judul section, atau sembunyikan bagian tertentu di landing page klub.</p>
          </div>
        </div>
        <button type="button" disabled={saving} onClick={saveAll} style={cmsPrimaryBtn}>
          <Save size={16} />
          <span>{saving ? "Menyimpan..." : "Simpan Susunan Section"}</span>
        </button>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {sections.map((sec, idx) => {
          const Icon = ICONS[sec.section_code] || Layers;
          return (
            <div key={sec.section_code} style={{ ...cmsCard, padding: 16, opacity: sec.is_published ? 1 : 0.65 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: "#e0f2fe", color: "#0284c7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <strong style={{ fontSize: 14 }}>#{idx + 1} · {sec.section_code.toUpperCase()}</strong>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{sec.is_published ? "Ditampilkan di Landing Page" : "Disembunyikan"}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button type="button" onClick={() => move(idx, -1)} disabled={idx === 0} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }} title="Naik"><ArrowUp size={14} /></button>
                  <button type="button" onClick={() => move(idx, 1)} disabled={idx === sections.length - 1} style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }} title="Turun"><ArrowDown size={14} /></button>
                  <button
                    type="button"
                    onClick={() => updateField(idx, { is_published: !sec.is_published })}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "6px 10px",
                      borderRadius: 8,
                      border: "1px solid #cbd5e1",
                      background: sec.is_published ? "#ecfdf5" : "#f1f5f9",
                      color: sec.is_published ? "#047857" : "#475569",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {sec.is_published ? <Eye size={14} /> : <EyeOff size={14} />}
                    <span>{sec.is_published ? "Tampil" : "Sembunyi"}</span>
                  </button>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                <div>
                  <label style={cmsLabel}>Badge Section</label>
                  <input value={sec.badge_text || ""} onChange={(e) => updateField(idx, { badge_text: e.target.value })} style={cmsInput} />
                </div>
                <div>
                  <label style={cmsLabel}>Judul Section</label>
                  <input value={sec.title || ""} onChange={(e) => updateField(idx, { title: e.target.value })} style={cmsInput} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
