"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { ChevronDown, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
} from "./clubProductDefaults";

interface PublicClubProductResponse {
  site?: { wa_number?: string };
  sections?: Array<{ section_code: string; content_payload?: any }>;
  clubs?: Array<{ id: number; slug: string; name: string; city?: string }>;
  stats?: { clubs: number; athletes: number; coaches: number };
}

const HERO_TABS = [
  {
    id: "dashboard",
    label: "Dashboard Atlet",
    title: "Analitik Performa Individu & Rekor Personal Best",
    caption: "Pengaturan profil atlet, nilai evaluasi, tingkat kehadiran, & target limit gaya.",
    athlete: "Dashboard Per-Atlet: Farrel Aditya Pratama",
    meta: "MASC-001 · Putra · KU II · Spesialisasi: Gaya Bebas & Kupu-kupu",
  },
  {
    id: "timetrial",
    label: "Jadwal & Time Trial",
    title: "Pencatatan Time Trial & Pembanding Master Target",
    caption: "Otomatis mendeteksi nomor gaya yang belum punya catatan waktu dan mengunci PB baru.",
    athlete: "Sesi Time Trial Sore · Kolam 50M",
    meta: "18 Atlet Terjadwal · 4 Gaya · Auto-Update Personal Best",
  },
  {
    id: "coach",
    label: "Manajemen Pelatih",
    title: "Lisensi PRSI, Jadwal Melatih & Payroll Slip",
    caption: "Slip gaji pelatih terhitung otomatis dari sesi latihan dan langsung masuk ke Buku Kas.",
    athlete: "Coach Raditya Pratama, S.Or.",
    meta: "Lisensi Nasional · 24 Sesi/Bln · Terhubung Buku Kas",
  },
  {
    id: "raport",
    label: "Raport Atlet",
    title: "Raport Evaluasi Resmi Siap Cetak (A4)",
    caption: "Menghitung BMI, nilai 5 aspek teknik, kehadiran, dan catatan pelatih untuk orang tua.",
    athlete: "Raport Semester 1 · Tahun 2026",
    meta: "Grade A (91.25) · Kehadiran 96% · Siap Unduh Wali Murid",
  },
];

export function ClubProductClient() {
  const [hero, setHero] = useState<ClubHeroConfig>(DEFAULT_CLUB_HERO);
  const [comp, setComp] = useState<ClubComparisonConfig>(DEFAULT_CLUB_COMPARISON);
  const [workflow, setWorkflow] = useState<ClubWorkflowConfig>(DEFAULT_CLUB_WORKFLOW);
  const [portalsTesti, setPortalsTesti] = useState<ClubPortalsTestimonialsConfig>(DEFAULT_CLUB_PORTALS_TESTI);
  const [pricing, setPricing] = useState<ClubPricingConfig>(DEFAULT_CLUB_PRICING);
  const [faqs, setFaqs] = useState<ClubFaqItem[]>(DEFAULT_CLUB_FAQS);
  const [waNumber, setWaNumber] = useState("6281234567890");
  const [stats, setStats] = useState({ clubs: 5, athletes: 14, coaches: 3 });
  const [clubs, setClubs] = useState<Array<{ id: number; slug: string; name: string; city?: string }>>([]);

  // Interactive UI states
  const [heroTabIdx, setHeroTabIdx] = useState(0);
  const [step4Idx, setStep4Idx] = useState(0);
  const [step5Idx, setStep5Idx] = useState(2);
  const [autoPlay5, setAutoPlay5] = useState(true);
  const [roleIdx, setRoleIdx] = useState(0);
  const [simAthletes, setSimAthletes] = useState(15);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    apiFetch<PublicClubProductResponse>("/api/v1/public/hub/club-product").then((res) => {
      if (!res.success || !res.data) return;
      if (res.data.site?.wa_number) setWaNumber(res.data.site.wa_number);
      if (res.data.stats) {
        setStats({
          clubs: res.data.stats.clubs || 5,
          athletes: res.data.stats.athletes || 14,
          coaches: res.data.stats.coaches || 3,
        });
      }
      if (Array.isArray(res.data.clubs)) setClubs(res.data.clubs);
      const secs = res.data.sections || [];
      for (const s of secs) {
        if (!s.content_payload) continue;
        if (s.section_code === "club_hero") setHero({ ...DEFAULT_CLUB_HERO, ...s.content_payload });
        if (s.section_code === "club_comparison") setComp({ ...DEFAULT_CLUB_COMPARISON, ...s.content_payload });
        if (s.section_code === "club_workflow") setWorkflow({ ...DEFAULT_CLUB_WORKFLOW, ...s.content_payload });
        if (s.section_code === "club_portals_testimonials") setPortalsTesti({ ...DEFAULT_CLUB_PORTALS_TESTI, ...s.content_payload });
        if (s.section_code === "club_pricing") setPricing({ ...DEFAULT_CLUB_PRICING, ...s.content_payload });
        if (s.section_code === "club_faq" && Array.isArray(s.content_payload)) setFaqs(s.content_payload);
      }
    });
  }, []);

  useEffect(() => {
    if (!autoPlay5) return;
    const t = setInterval(() => {
      setStep5Idx((prev) => (prev + 1) % workflow.steps_5.length);
    }, 4500);
    return () => clearInterval(t);
  }, [autoPlay5, workflow.steps_5.length]);

  const activeWa = (hero.wa_number || waNumber).replace(/[^0-9]/g, "");
  const waHref = (text: string) => `https://wa.me/${activeWa}?text=${encodeURIComponent(text)}`;
  const activeHeroTab = HERO_TABS[heroTabIdx];
  const activeStep4 = workflow.steps_4[step4Idx] || workflow.steps_4[0];
  const activeStep5 = workflow.steps_5[step5Idx] || workflow.steps_5[0];
  const activeRole = portalsTesti.roles[roleIdx] || portalsTesti.roles[0];
  const estStarter = simAthletes * (pricing.starter_price_per_athlete || 15000);

  const displayClubs =
    clubs.length > 0
      ? clubs
      : [
          { id: 1, slug: "masc", name: "MASC Aquatic Swimming Club" },
          { id: 2, slug: "jasc", name: "Jakarta Aquatic Speed Club" },
          { id: 3, slug: "tbsc", name: "Tirta Bintang Swimming Club" },
          { id: 4, slug: "bssc", name: "Bali Shark Swimming Club" },
          { id: 5, slug: "pssc", name: "Pari Sakti Swimming Club" },
        ];

  return (
    <div style={{ background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 30%, #f8fafc 100%)", color: "#0f172a" }}>
      {/* 1. HERO SECTION */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 36, alignItems: "center" }}>
          <div>
            <span style={{ display: "inline-block", padding: "5px 12px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1", fontSize: 12, fontWeight: 700, marginBottom: 14 }}>
              {hero.badge}
            </span>
            <h1 style={{ fontSize: "clamp(1.95rem, 3.6vw, 2.75rem)", fontWeight: 900, lineHeight: 1.14, letterSpacing: "-0.025em", margin: "0 0 16px" }}>
              {hero.headline}
            </h1>
            <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.7, margin: "0 0 18px" }}>{hero.subheadline}</p>

            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: "14px 16px", marginBottom: 20, boxShadow: "0 4px 14px rgba(15,23,42,0.03)" }}>
              <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: "#fff7ed", color: "#c2410c", fontSize: 11, fontWeight: 800, marginBottom: 6 }}>
                {hero.sync_badge}
              </span>
              <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.55 }}>{hero.sync_text}</div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a
                href={waHref("Halo Tim ClickCore Club, saya ingin konsultasi penggunaan sistem manajemen klub.")}
                target="_blank"
                rel="noreferrer"
                className="cc-btn"
                style={{ padding: "11px 20px", borderRadius: 999, background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 13.5, boxShadow: "0 6px 18px rgba(2,132,199,0.25)" }}
              >
                {hero.cta_primary_text}
              </a>
              <a
                href="#alur-kerja"
                className="cc-btn"
                style={{ padding: "11px 20px", borderRadius: 999, background: "#ffffff", border: "1px solid #e2e8f0", color: "#0f172a", textDecoration: "none", fontWeight: 700, fontSize: 13.5 }}
              >
                {hero.cta_secondary_text}
              </a>
            </div>
          </div>

          {/* RIGHT INTERACTIVE MOCKUP WINDOW */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 20, overflow: "hidden", boxShadow: "0 18px 40px rgba(15,23,42,0.08)" }}>
            <div style={{ background: "linear-gradient(135deg, #0b253c, #0f3a5d)", padding: "14px 18px", color: "#fff" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, color: "#bae6fd", marginBottom: 10 }}>
                <span>● ● ● &nbsp; {activeHeroTab.title}</span>
                <span style={{ background: "rgba(255,255,255,0.12)", padding: "2px 8px", borderRadius: 999 }}>0{heroTabIdx + 1} / 04</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {HERO_TABS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setHeroTabIdx(idx)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 999,
                      border: "none",
                      background: heroTabIdx === idx ? "#0ea5e9" : "rgba(255,255,255,0.12)",
                      color: "#ffffff",
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: 18, display: "grid", gap: 14 }}>
              <div style={{ height: 110, borderRadius: 12, background: "linear-gradient(135deg, #0284c7, #38bdf8)", padding: 16, color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.9 }}>CLICKCORE CLUB PREVIEW</span>
                <strong style={{ fontSize: 16 }}>{activeHeroTab.label}</strong>
              </div>

              <div style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 14, background: "#f8fafc" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontSize: 10.5, fontWeight: 800, color: "#0284c7" }}>ANALITIK PERFORMA INDIVIDU</div>
                    <strong style={{ fontSize: 14.5 }}>{activeHeroTab.athlete}</strong>
                    <div style={{ fontSize: 11.5, color: "#64748b", marginTop: 2 }}>{activeHeroTab.meta}</div>
                  </div>
                  <span style={{ padding: "4px 10px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1", fontSize: 11, fontWeight: 700 }}>
                    Status: Aktif · Verified
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 12 }}>
                  {[
                    { k: "REKOR PB", v: "6 Gaya", s: "Auto Sync" },
                    { k: "EVALUASI", v: "Grade A", s: "Skor 91.25" },
                    { k: "KEHADIRAN", v: "96%", s: "Sangat Rajin" },
                    { k: "SIKAP", v: "92 / 100", s: "Sangat Baik" },
                  ].map((m) => (
                    <div key={m.k} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: 8 }}>
                      <div style={{ fontSize: 9.5, fontWeight: 700, color: "#64748b" }}>{m.k}</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: "#0284c7", marginTop: 2 }}>{m.v}</div>
                      <div style={{ fontSize: 10, color: "#64748b" }}>{m.s}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "#64748b" }}>
                <span>{activeHeroTab.caption}</span>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <button type="button" onClick={() => setHeroTabIdx((heroTabIdx + 3) % 4)} style={{ padding: "5px 10px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer", fontSize: 11.5, fontWeight: 700 }}>
                    <ChevronLeft size={12} style={{ verticalAlign: "middle" }} /> Sebelumnya
                  </button>
                  <button type="button" onClick={() => setHeroTabIdx((heroTabIdx + 1) % 4)} style={{ padding: "5px 10px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer", fontSize: 11.5, fontWeight: 700 }}>
                    Berikutnya <ChevronRight size={12} style={{ verticalAlign: "middle" }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. 3 STAT CARDS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18, marginTop: 32 }}>
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: "1.5rem" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>KLUB &amp; AKADEMI AKTIF</div>
            <div style={{ fontSize: 38, fontWeight: 900, margin: "6px 0" }}>{stats.clubs}</div>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.55 }}>
              Mengelola jadwal kolam, absensi latihan, payroll pelatih, hingga buku kas internal klub dalam satu alur kerja yang rapi.
            </p>
          </div>
          <div style={{ background: "linear-gradient(135deg, #072238, #0c395c)", color: "#fff", borderRadius: 16, padding: "1.5rem", boxShadow: "0 12px 28px rgba(7,34,56,0.22)" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#7dd3fc" }}>ATLET TERGABUNG</div>
            <div style={{ fontSize: 38, fontWeight: 900, margin: "6px 0" }}>{stats.athletes}</div>
            <p style={{ margin: 0, fontSize: 13, color: "#cbd5e1", lineHeight: 1.55 }}>
              Setiap catatan Time Trial, perbandingan target waktu, dan raport evaluasi resmi tersimpan rapi untuk atlet serta orang tua.
            </p>
          </div>
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: "1.5rem" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#c2410c" }}>COACH &amp; OFFICIAL</div>
            <div style={{ fontSize: 38, fontWeight: 900, margin: "6px 0" }}>{stats.coaches}</div>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.55 }}>
              Tim pelatih dan administrator klub terhubung langsung ke portal kejuaraan ClickCore Hub tanpa input ulang data atlet saat lomba.
            </p>
          </div>
        </div>

        {/* CONNECTED CLUBS STRIP */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: "1.25rem 1.5rem", marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 800 }}>
              Klub Renang yang Sudah Terhubung di Ekosistem ClickCore{" "}
              <span style={{ marginLeft: 8, padding: "2px 10px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1", fontSize: 11 }}>{stats.clubs} Klub Aktif</span>
            </div>
            <Link href="/" style={{ fontSize: 12.5, fontWeight: 700, color: "#0284c7", textDecoration: "none" }}>
              Lihat Portal ClickCore Hub →
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(165px, 1fr))", gap: 10 }}>
            {displayClubs.map((c) => (
              <div key={c.id} style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", textAlign: "center" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "#0369a1", color: "#fff", fontSize: 10, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
                  {c.slug.slice(0, 4).toUpperCase()}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPARISON TABLE */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "3.5rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 22 }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#c2410c" }}>{comp.badge}</span>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "6px 0 0", maxWidth: 580 }}>{comp.title}</h2>
          </div>
          <p style={{ maxWidth: 380, fontSize: 13.5, color: "#64748b", margin: 0 }}>{comp.subtitle}</p>
        </div>

        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 740 }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "14px 18px", background: "#072238", color: "#fff", fontSize: 13 }}>Aktivitas Pengelolaan Klub</th>
                <th style={{ textAlign: "left", padding: "14px 18px", background: "#0369a1", color: "#fff", fontSize: 13 }}>Kelebihan ClickCore Club</th>
                <th style={{ textAlign: "left", padding: "14px 18px", background: "#f8fafc", color: "#334155", fontSize: 13 }}>Cara Manual (Excel &amp; WhatsApp)</th>
              </tr>
            </thead>
            <tbody>
              {comp.rows.map((r) => (
                <tr key={r.no} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "16px 18px", verticalAlign: "top", width: "26%" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>{r.no}</div>
                    <strong style={{ fontSize: 13.5 }}>{r.activity}</strong>
                  </td>
                  <td style={{ padding: "16px 18px", verticalAlign: "top", background: "#f0f9ff", width: "37%" }}>
                    <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 999, background: "#0284c7", color: "#fff", fontSize: 10.5, fontWeight: 700, marginBottom: 6 }}>
                      {r.cc_badge}
                    </span>
                    <div style={{ fontSize: 13, color: "#0f172a", lineHeight: 1.55 }}>{r.cc_text}</div>
                  </td>
                  <td style={{ padding: "16px 18px", verticalAlign: "top", width: "37%" }}>
                    <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 999, background: "#fff7ed", color: "#c2410c", fontSize: 10.5, fontWeight: 700, marginBottom: 6 }}>
                      {r.manual_badge}
                    </span>
                    <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.55 }}>{r.manual_text}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. 4-STEP OPERATIONAL WORKFLOW */}
      <section id="alur-kerja" style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 22 }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>{workflow.badge_4}</span>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "6px 0 0", maxWidth: 640 }}>{workflow.title_4}</h2>
          </div>
          <p style={{ maxWidth: 380, fontSize: 13.5, color: "#64748b", margin: 0 }}>{workflow.subtitle_4}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 22, alignItems: "stretch" }}>
          <div style={{ display: "grid", gap: 12 }}>
            {workflow.steps_4.map((s, idx) => {
              const active = step4Idx === idx;
              return (
                <button
                  key={s.no}
                  type="button"
                  onClick={() => setStep4Idx(idx)}
                  style={{
                    textAlign: "left",
                    padding: "16px 18px",
                    borderRadius: 14,
                    border: active ? "1px solid #072238" : "1px solid #e2e8f0",
                    background: active ? "linear-gradient(135deg, #072238, #0f3a5d)" : "#ffffff",
                    color: active ? "#ffffff" : "#0f172a",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 800, color: active ? "#7dd3fc" : "#0284c7" }}>{s.tag}</div>
                  <div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 4 }}>{s.title}</div>
                  <div style={{ fontSize: 12.5, color: active ? "#cbd5e1" : "#64748b", marginTop: 6, lineHeight: 1.55 }}>{s.desc}</div>
                  {active && (
                    <div style={{ marginTop: 10, padding: "6px 10px", borderRadius: 8, background: "rgba(255,255,255,0.08)", fontSize: 11.5, color: "#fde68a", fontWeight: 700 }}>
                      {s.output}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div style={{ background: "linear-gradient(135deg, #e0f2fe, #bae6fd)", borderRadius: 18, border: "1px solid #bae6fd", padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ background: "#ffffff", borderRadius: 14, padding: 20, border: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>PREVIEW MODUL TERINTEGRASI</div>
              <h3 style={{ margin: "6px 0 8px", fontSize: 18 }}>{activeStep4.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "#475569", lineHeight: 1.6 }}>{activeStep4.desc}</p>
            </div>
            <div style={{ background: "#072238", color: "#fff", borderRadius: 12, padding: "14px 18px", marginTop: 16 }}>
              <div style={{ fontSize: 11, color: "#7dd3fc", fontWeight: 700 }}>{activeStep4.tag}</div>
              <div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 2 }}>{activeStep4.output}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5-STAGE AUTOMATED DATA FLOW */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>{workflow.badge_5}</span>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "6px 0 0", maxWidth: 640 }}>{workflow.title_5}</h2>
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay5(!autoPlay5)}
            style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
          >
            {autoPlay5 ? <Pause size={13} /> : <Play size={13} />}
            <span>{autoPlay5 ? "Alur Berjalan · Jeda" : "Putar Alur"}</span>
          </button>
        </div>

        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 20, display: "grid", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }}>
            {workflow.steps_5.map((st, idx) => {
              const active = step5Idx === idx;
              const isHub = idx === workflow.steps_5.length - 1;
              return (
                <button
                  key={st.no}
                  type="button"
                  onClick={() => setStep5Idx(idx)}
                  style={{
                    textAlign: "left",
                    padding: 14,
                    borderRadius: 12,
                    border: active ? "none" : "1px solid #e2e8f0",
                    background: isHub ? "#072238" : active ? "linear-gradient(135deg, #0ea5e9, #0284c7)" : "#f8fafc",
                    color: active || isHub ? "#ffffff" : "#0f172a",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 10.5, fontWeight: 700, opacity: 0.85 }}>{st.no} · {st.tag}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginTop: 4 }}>{st.title}</div>
                </button>
              );
            })}
          </div>

          <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 14, padding: 18, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>Tahap {activeStep5.no} · {activeStep5.tag}</div>
              <h3 style={{ margin: "4px 0 8px", fontSize: 20 }}>{activeStep5.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "#475569", lineHeight: 1.6 }}>{activeStep5.desc}</p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 800, color: "#0284c7" }}>Output Otomatis &amp; Koneksi Data</div>
                <div style={{ fontSize: 12.5, color: "#334155", marginTop: 4, lineHeight: 1.5 }}>{activeStep5.outputs}</div>
              </div>
              <a
                href={waHref(`Halo, saya ingin bertanya tentang modul ${activeStep5.title} di ClickCore Club.`)}
                target="_blank"
                rel="noreferrer"
                style={{ padding: "8px 14px", borderRadius: 999, background: "#072238", color: "#fff", textDecoration: "none", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}
              >
                Tanya Modul Ini
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 3 ROLE PORTALS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28, alignItems: "center" }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>{portalsTesti.portals_badge}</span>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "6px 0 10px" }}>{portalsTesti.portals_title}</h2>
            <p style={{ fontSize: 13.5, color: "#64748b", lineHeight: 1.6, margin: "0 0 16px" }}>{portalsTesti.portals_subtitle}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {portalsTesti.roles.map((r, idx) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRoleIdx(idx)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: roleIdx === idx ? "none" : "1px solid #e2e8f0",
                    background: roleIdx === idx ? "#0284c7" : "#ffffff",
                    color: roleIdx === idx ? "#ffffff" : "#334155",
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 24, boxShadow: "0 10px 28px rgba(15,23,42,0.05)" }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>{activeRole.panel_badge}</div>
            <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>{activeRole.panel_title}</h3>
            <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "#475569", lineHeight: 1.6 }}>{activeRole.panel_desc}</p>
            <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
              {activeRole.bullets.map((b, i) => (
                <div key={i} style={{ padding: "10px 12px", borderRadius: 10, background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: 13, color: "#0f172a" }}>
                  <strong style={{ color: "#0284c7", marginRight: 8 }}>0{i + 1}.</strong> {b}
                </div>
              ))}
            </div>
            <a
              href={waHref(`Halo, saya ingin konsultasi akses peran ${activeRole.label} di ClickCore Club.`)}
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-block", padding: "10px 18px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}
            >
              Konsultasi Peran Ini via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>{portalsTesti.testi_badge}</span>
            <h2 style={{ fontSize: 26, fontWeight: 900, margin: "6px 0 0" }}>{portalsTesti.testi_title}</h2>
          </div>
          <p style={{ maxWidth: 380, fontSize: 13.5, color: "#64748b", margin: 0 }}>{portalsTesti.testi_subtitle}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
          {portalsTesti.testimonials.map((t, i) => (
            <div key={i} style={{ background: "#f0f9ff", border: "1px solid #e0f2fe", borderRadius: 16, padding: 22 }}>
              <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: "#fff", color: "#0284c7", fontSize: 11, fontWeight: 700, marginBottom: 10 }}>
                {t.tag}
              </span>
              <p style={{ margin: "0 0 12px", fontSize: 13.5, color: "#334155", lineHeight: 1.65 }}>&ldquo;{t.quote}&rdquo;</p>
              <strong style={{ fontSize: 12.5 }}>{t.author}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* 8. PRICING & MATRIX */}
      <section id="paket" style={{ maxWidth: 1200, margin: "0 auto", padding: "3.5rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>{pricing.badge}</span>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "6px 0 8px" }}>{pricing.title}</h2>
            <p style={{ margin: 0, fontSize: 13.5, color: "#64748b" }}>{pricing.subtitle}</p>
          </div>
          <Link href="/clubs" style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>
            Lihat Contoh Landing Page Club
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20 }}>
          {/* STARTER */}
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 13.5 }}>{pricing.starter_title}</strong>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#0284c7" }}>{pricing.starter_badge}</span>
              </div>
              <div style={{ fontSize: 32, fontWeight: 900, margin: "10px 0 4px" }}>
                Rp {(pricing.starter_price_per_athlete / 1000).toFixed(0)}rb <span style={{ fontSize: 13, fontWeight: 500, color: "#64748b" }}>/atlet/bulan</span>
              </div>
              <p style={{ fontSize: 12.5, color: "#64748b", margin: "0 0 14px" }}>{pricing.starter_desc}</p>

              <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700 }}>
                  <span>Simulasi Atlet</span>
                  <span>{simAthletes} Atlet</span>
                </div>
                <input type="range" min={1} max={25} value={simAthletes} onChange={(e) => setSimAthletes(Number(e.target.value))} style={{ width: "100%", margin: "8px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                  <span style={{ color: "#64748b" }}>Estimasi Tagihan</span>
                  <strong style={{ color: "#0284c7" }}>Rp {estStarter.toLocaleString("id-ID")} / bln</strong>
                </div>
              </div>

              <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
                {pricing.starter_features.map((f, i) => (
                  <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "#f8fafc", fontSize: 12.5 }}>✓ {f}</div>
                ))}
              </div>
            </div>
            <a
              href={waHref(`Halo, saya ingin mendaftar ClickCore Club Starter (${simAthletes} atlet - Rp ${estStarter.toLocaleString("id-ID")}/bln).`)}
              target="_blank"
              rel="noreferrer"
              style={{ display: "block", textAlign: "center", padding: "11px 16px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 13, fontWeight: 700 }}
            >
              Pilih Starter ({simAthletes} Atlet) via WA
            </a>
          </div>

          {/* PRO */}
          <div style={{ background: "linear-gradient(160deg, #072238 0%, #0284c7 100%)", color: "#fff", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 16px 36px rgba(2,132,199,0.28)" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 13.5 }}>{pricing.pro_title}</strong>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 999, background: "rgba(255,255,255,0.16)" }}>{pricing.pro_badge}</span>
              </div>
              <div style={{ fontSize: 32, fontWeight: 900, margin: "10px 0 4px" }}>
                {pricing.pro_price_label} <span style={{ fontSize: 13, fontWeight: 500, color: "#bae6fd" }}>/klub/bulan</span>
              </div>
              <p style={{ fontSize: 12.5, color: "#e0f2fe", margin: "0 0 16px", lineHeight: 1.55 }}>{pricing.pro_desc}</p>
              <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
                {pricing.pro_features.map((f, i) => (
                  <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "rgba(255,255,255,0.12)", fontSize: 12.5 }}>✓ {f}</div>
                ))}
              </div>
            </div>
            <a
              href={waHref("Halo, saya ingin mengaktifkan paket ClickCore Club Pro (Rp 700rb/klub/bulan).")}
              target="_blank"
              rel="noreferrer"
              style={{ display: "block", textAlign: "center", padding: "11px 16px", borderRadius: 999, background: "#fff", color: "#0284c7", textDecoration: "none", fontSize: 13, fontWeight: 800 }}
            >
              Aktifkan Paket Pro via WhatsApp
            </a>
          </div>

          {/* ENTERPRISE */}
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 13.5 }}>{pricing.ent_title}</strong>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#c2410c" }}>{pricing.ent_badge}</span>
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, margin: "10px 0 4px" }}>On Discussion</div>
              <p style={{ fontSize: 12.5, color: "#64748b", margin: "0 0 16px", lineHeight: 1.55 }}>{pricing.ent_desc}</p>
              <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
                {pricing.ent_features.map((f, i) => (
                  <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "#f8fafc", fontSize: 12.5 }}>✓ {f}</div>
                ))}
              </div>
            </div>
            <a
              href={waHref("Halo, saya ingin diskusi paket ClickCore Club Enterprise (Multi-Branch).")}
              target="_blank"
              rel="noreferrer"
              style={{ display: "block", textAlign: "center", padding: "11px 16px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 13, fontWeight: 700 }}
            >
              Diskusikan Kebutuhan Enterprise
            </a>
          </div>
        </div>

        {/* FEATURE COMPARISON MATRIX */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 20, marginTop: 24, overflowX: "auto" }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 17, fontWeight: 800 }}>{pricing.matrix_title}</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680, fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f8fafc", textAlign: "left", color: "#475569" }}>
                <th style={{ padding: "10px 12px" }}>MODUL &amp; KAPABILITAS</th>
                <th style={{ padding: "10px 12px" }}>STARTER</th>
                <th style={{ padding: "10px 12px", color: "#0284c7" }}>PRO</th>
                <th style={{ padding: "10px 12px" }}>ENTERPRISE</th>
              </tr>
            </thead>
            <tbody>
              {pricing.matrix_rows.map((m, i) => (
                <tr key={i} style={{ borderTop: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "10px 12px", fontWeight: 700 }}>{m.modul}</td>
                  <td style={{ padding: "10px 12px", color: "#475569" }}>{m.starter}</td>
                  <td style={{ padding: "10px 12px", fontWeight: 700, color: "#0f172a", background: "#f0f9ff" }}>{m.pro}</td>
                  <td style={{ padding: "10px 12px", color: "#475569" }}>{m.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section style={{ maxWidth: 880, margin: "0 auto", padding: "2rem 1.5rem 3.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: "#0284c7" }}>Pertanyaan Umum</span>
          <h2 style={{ fontSize: 28, fontWeight: 900, margin: "6px 0 0" }}>Tanya Jawab Seputar ClickCore Club</h2>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={idx} style={{ background: open ? "#f0f9ff" : "#fff", border: `1px solid ${open ? "#bae6fd" : "#e2e8f0"}`, borderRadius: 14, overflow: "hidden" }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  style={{ width: "100%", textAlign: "left", padding: "16px 18px", border: "none", background: "transparent", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 700, fontSize: 14, color: "#0f172a", cursor: "pointer" }}
                >
                  <span>{f.q}</span>
                  <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                </button>
                {open && <div style={{ padding: "0 18px 16px", fontSize: 13.5, color: "#475569", lineHeight: 1.65 }}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. BOTTOM BANNER */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem 3.5rem" }}>
        <div style={{ background: "linear-gradient(135deg, #072238, #0c395c)", color: "#fff", borderRadius: 18, padding: "2rem 2.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <strong style={{ fontSize: 18 }}>ClickCore Club</strong>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "#cbd5e1", maxWidth: 460 }}>
              Software manajemen klub renang terpadu dengan biodata atlet &amp; PB Time Trial otomatis tersambung secara end-to-end.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/" style={{ padding: "9px 16px", borderRadius: 999, background: "rgba(255,255,255,0.12)", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>
              Portal ClickCore Hub
            </Link>
            <a
              href={waHref("Halo, saya ingin konsultasi tentang ClickCore Club.")}
              target="_blank"
              rel="noreferrer"
              style={{ padding: "9px 18px", borderRadius: 999, background: "#0ea5e9", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
