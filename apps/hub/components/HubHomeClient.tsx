"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface HubHomeProps {
  site?: { app_name?: string; app_tagline?: string; wa_number?: string };
  stats: { clubs: number; athletes: number; meets: number; official_results: number };
  featuredMeets: Array<{
    id: number;
    slug: string;
    name: string;
    location: string;
    pool_length: string;
    event_start_date?: string;
  }>;
  cmsComparison?: Array<{ step: string; title: string; badge: string; clickcore: string; manual_badge: string; manual: string }>;
  cmsFaqs?: Array<{ q: string; a: string }>;
}

const SHOWCASE_TABS = [
  {
    id: "live",
    label: "Live Scoreboard",
    header: "Live Scoreboard Arena · TV & Smartphone",
    code: "01 / 04",
    title: "Papan Skor & Klasemen Real-Time",
    subtitle: "Hasil masuk dari Meja Juri langsung tampil di layar TV kolam & Hub",
    caption: "Pembaruan otomatis setiap lintasan via Server-Sent Events (SSE).",
    lanes: [
      { lane: "L4 · #1", name: "Farrel A.", meta: "00:26.41 · 612 pts" },
      { lane: "L5 · #2", name: "Rafi P.", meta: "00:26.98 · 574 pts" },
      { lane: "L3 · #3", name: "Kevin R.", meta: "00:27.32 · 553 pts" },
      { lane: "L6 · #4", name: "Daffa N.", meta: "00:27.85 · 522 pts" },
    ],
  },
  {
    id: "heat",
    label: "Heat Center-Out",
    header: "Generator Heat Center-Out & Pemetaan Sisi A/B",
    code: "02 / 04",
    title: "Auto-Generate Heat Center-Out (8 Line)",
    subtitle: "Pemetaan otomatis Sisi A & Sisi B dari seed time tercepat",
    caption: "Penempatan lintasan tercepat otomatis di tengah kolam (3 hingga 12 Line).",
    lanes: [
      { lane: "A4 (Tengah)", name: "Farrel A.", meta: "Seed 00:26.84" },
      { lane: "B1 (Tengah)", name: "Rafi P.", meta: "Seed 00:27.19" },
      { lane: "A3", name: "Kevin R.", meta: "Seed 00:27.45" },
      { lane: "B2", name: "Daffa N.", meta: "Seed 00:28.02" },
    ],
  },
  {
    id: "timer",
    label: "Juri & Timer",
    header: "Form Timer 6-Slip & Console Meja Juri",
    code: "03 / 04",
    title: "Input Waktu Presisi & Penetapan DQ",
    subtitle: "Validasi waktu milidetik, kode DQ sesuai regulasi, & Audit Log",
    caption: "Setiap perubahan waktu tercatat lengkap dengan operator & timestamp.",
    lanes: [
      { lane: "Lintasan 1", name: "Bima S.", meta: "00:28.40 · OK" },
      { lane: "Lintasan 2", name: "Nadia K.", meta: "00:29.12 · OK" },
      { lane: "Lintasan 3", name: "Raka D.", meta: "DQ (False Start)" },
      { lane: "Lintasan 4", name: "Salsa M.", meta: "00:27.95 · OK" },
    ],
  },
  {
    id: "cert",
    label: "E-Sertifikat & Sync",
    header: "Piagam QR & Sinkronisasi PB ke ClickCore Club",
    code: "04 / 04",
    title: "E-Sertifikat QR & Pembaruan PB Otomatis",
    subtitle: "Hasil resmi Referee langsung memperbarui profil atlet & klub",
    caption: "Tanpa input ulang: PB atlet langsung sinkron ke ClickCore Club.",
    lanes: [
      { lane: "Juara 1", name: "Farrel A.", meta: "PB Baru: 00:26.41" },
      { lane: "Juara 2", name: "Rafi P.", meta: "PB Baru: 00:26.98" },
      { lane: "Juara 3", name: "Kevin R.", meta: "Sertifikat QR Siap" },
      { lane: "Sync Klub", name: "MASC Swim", meta: "Tersinkron ke Club" },
    ],
  },
];

const DEFAULT_COMPARISON = [
  {
    step: "01. Pendaftaran Atlet, Verifikasi KU & Tagihan",
    badge: "Online + Invoice Otomatis",
    clickcore: "Klub dan atlet mandiri mendaftar langsung secara online. Biodata & PB dari ClickCore Club tersambung tanpa ketik ulang beserta tagihan.",
    manual_badge: "Formulir Kertas & Cek Bukti Manual",
    manual: "Panitia harus merekap ratusan entri Excel dari chat WhatsApp, mengecek mutasi transfer satu per satu, dan rawan salah kelompok umur.",
  },
  {
    step: "02. Penyusunan Buku Acara & Seeding Heat",
    badge: "Auto-Generate Center-Out (Sisi A/B)",
    clickcore: "Sistem otomatis menyusun seri berdasarkan seed time tercepat di lintasan tengah (3 hingga 12 line) dengan pemetaan Sisi A dan Sisi B siap cetak.",
    manual_badge: "Susun Seri Manual Berjam-jam",
    manual: "Panitia teknik begadang mengurutkan atlet ke seri kolam secara manual dan berisiko bentrok lintasan saat Technical Meeting.",
  },
  {
    step: "03. Pencatatan Waktu Timer, Juri & Penalti DQ",
    badge: "Form Timer 6-Slip & Referee Confirm",
    clickcore: "Petugas menginput hasil waktu per lintasan secara rapi, menetapkan kode DQ sesuai regulasi, lalu Referee mengesahkan hasil dengan Audit Log.",
    manual_badge: "Kertas Lecek & Salah Salin Angka",
    manual: "Kertas pencatat lintasan sering tercecer, tulisan sulit dibaca, dan revisi diskualifikasi terlambat diumumkan ke klub.",
  },
  {
    step: "04. Live Scoreboard Arena & Klasemen Medali",
    badge: "Tampil Seketika di TV & Smartphone",
    clickcore: "Begitu waktu masuk, papan skor 4-slide di arena, hasil Dual-Pool, dan klasemen poin medali klub langsung terbarui otomatis.",
    manual_badge: "Tempel Kertas Hasil di Papan",
    manual: "Penonton, pelatih, dan wali atlet berkerumun menunggu hasil cetak di dinding kolam berjam-jam setelah lomba selesai.",
  },
  {
    step: "05. E-Sertifikat QR & Pembaruan PB Klub",
    badge: "Sinkronisasi End-to-End Dua Arah",
    clickcore: "E-Sertifikat ber-QR siap unduh seketika dan catatan waktu resmi Referee langsung memperbarui rekor Personal Best (PB) atlet di ClickCore Club.",
    manual_badge: "Ketik Piagam Satu per Satu",
    manual: "Piagam baru dibagikan berminggu-minggu setelah lomba dan pelatih harus mencatat ulang hasil lomba ke arsip klub masing-masing.",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "#1",
    tag: "Tahap Lomba",
    title: "Registrasi Online & Tagihan",
    detailTag: "Tahap 01 · Pendaftaran Online",
    detailTitle: "Registrasi Atlet Mandiri & Team Entry Klub",
    detailDesc: "Klub di ClickCore Club maupun atlet mandiri mendaftar nomor lomba secara online dengan verifikasi kelompok umur dan upload bukti bayar terstruktur.",
    output: "Daftar Peserta & Invoice Terverifikasi",
  },
  {
    num: "#2",
    tag: "Tahap Lomba",
    title: "Generator Heat Center-Out & Buku Acara",
    detailTag: "Tahap 02 · Seeding Otomatis",
    detailTitle: "Susun Buku Acara & Lintasan Center-Out",
    detailDesc: "Sistem mengurutkan seed time dari terlambat ke tercepat dan menyusun seri serta lintasan secara otomatis (3–12 line).",
    output: "Buku Acara Resmi & Starting List",
  },
  {
    num: "#3",
    tag: "Tahap Lomba",
    title: "Form Timer Lajur & Meja Juri",
    detailTag: "Tahap 03 · Operasional Kolam",
    detailTitle: "Input Hasil Lomba Presisi & Audit Log",
    detailDesc: "Operator mencatat waktu dalam format milidetik, menetapkan status OK/DQ/DNS/DNF, dan setiap perubahan tercatat di Log Audit.",
    output: "Hasil Lomba Tervalidasi Referee",
  },
  {
    num: "#4",
    tag: "Tahap Lomba",
    title: "Live Scoreboard Arena & Klasemen",
    detailTag: "Tahap 04 · Publik, Penonton & Orang Tua",
    detailTitle: "Live Scoreboard Arena & Klasemen",
    detailDesc: "Layar venue dan Hub menayangkan hasil sementara, podium medali klub, dan klasemen atlet yang bisa dipantau langsung dari smartphone.",
    output: "Live Scoreboard SSE & Profil Atlet",
  },
  {
    num: "#5",
    tag: "Club Sync",
    title: "E-Sertifikat QR & Sync PB ke Klub",
    detailTag: "Tahap 05 · Seluruh Ekosistem ClickCore",
    detailTitle: "E-Sertifikat QR & Sync PB ke Klub",
    detailDesc: "Saat hasil resmi dipublikasikan ke Hub, rekor Personal Best (PB) terbaru otomatis tersinkron ke profil atlet dan ClickCore Club.",
    output: "Piagam Tervalidasi QR & Rekor PB Terbaru",
  },
];

const PORTAL_ROLES = [
  {
    id: "panitia",
    label: "Panitia & Referee",
    tag: "Konsol Operasional Penyelenggara",
    title: "Panitia Lomba, Bendahara & Referee",
    desc: "Mengelola verifikasi pembayaran, generate buku acara center-out, meja juri, broadcast WhatsApp PIC, hingga pengesahan hasil resmi.",
    points: [
      "01. Generator Heat otomatis 3–12 lintasan (Pool Side A/B) lengkap dengan kontrol tukar posisi.",
      "02. Form Timer 6-Slip siap cetak, input waktu real-time, penetapan DQ, dan Referee Confirm.",
      "03. Antrean broadcast WhatsApp terjadwal ke PIC klub dan Audit Log seluruh perubahan waktu.",
    ],
    ctaLabel: "Daftarkan Kejuaraan",
    ctaHref: "/signup?type=organizer",
  },
  {
    id: "klub",
    label: "Klub & Pelatih",
    tag: "Terhubung dengan ClickCore Club",
    title: "Admin Klub, Coach & Official Kontingen",
    desc: "Daftarkan banyak atlet sekaligus lewat Team Entry tanpa ketik ulang biodata, pantau jadwal seri anak asuh, dan terima update PB otomatis.",
    points: [
      "01. Tarik biodata & seed time anggota langsung dari database ClickCore Club.",
      "02. Pantau klasemen perolehan medali kontingen dan riwayat waktu tiap perenang.",
      "03. Landing page resmi klub di {slug}.clickcore.id terhubung dengan prestasi turnamen.",
    ],
    ctaLabel: "Daftar ClickCore Club",
    ctaHref: "/signup?type=club",
  },
  {
    id: "publik",
    label: "Publik & Penonton",
    tag: "Akses Terbuka di ClickCore Hub",
    title: "Atlet, Orang Tua & Penggemar Akuatik",
    desc: "Cek jadwal seri, pantau live scoreboard dari smartphone, lihat ranking nasional/provinsi, serta profil perjalanan waktu tiap atlet.",
    points: [
      "01. Pencarian cepat profil atlet, Best Time 25m & 50m, dan poin World Aquatics.",
      "02. Live Scoreboard real-time via SSE langsung di halaman turnamen.",
      "03. Pendaftaran atlet mandiri (Atlet Associate) untuk rekam jejak prestasi resmi.",
    ],
    ctaLabel: "Lihat Klasemen & Ranking",
    ctaHref: "/rankings",
  },
];

const DEFAULT_FAQS = [
  {
    q: "Apakah atlet di ClickCore Club harus diinput ulang saat mendaftar kejuaraan di ClickCore Hub?",
    a: "Tidak perlu. Biodata atlet, validasi umur KU, dan catatan Personal Best (PB) Time Trial dari ClickCore Club tersambung otomatis secara end-to-end ke pendaftaran kejuaraan di ClickCore Hub.",
  },
  {
    q: "Berapa kapasitas lintasan kolam yang didukung oleh Heat Generator?",
    a: "Heat Generator mendukung kolam 3 hingga 12 lintasan (25M SCM maupun 50M LCM), lengkap dengan opsi penguncian & publikasi buku acara.",
  },
  {
    q: "Apakah hasil kejuaraan resmi otomatis memperbarui catatan rekor klub?",
    a: "Ya. Saat panitia mempublikasikan hasil resmi ke ClickCore Hub, catatan waktu langsung masuk ke profil atlet, ranking Hub, dan arsip prestasi klub.",
  },
  {
    q: "Bagaimana cara penyelenggara atau EO mulai memakai ClickCore Hub?",
    a: "Klik Daftarkan Kejuaraan untuk aktivasi Trial 14 Hari secara instan, siapkan nomor lomba & Meet Page CMS, lalu ajukan approval ke tim ClickCore agar tayang di Hub.",
  },
];

export function HubHomeClient({ site, stats, featuredMeets, cmsComparison, cmsFaqs }: HubHomeProps) {
  const [tabIdx, setTabIdx] = useState(1); // Default to Heat Center-Out as in screenshot
  const [workflowIdx, setWorkflowIdx] = useState(4);
  const [roleTab, setRoleTab] = useState("panitia");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeShowcase = SHOWCASE_TABS[tabIdx];
  const activeWorkflow = WORKFLOW_STEPS[workflowIdx];
  const activeRole = PORTAL_ROLES.find((r) => r.id === roleTab) || PORTAL_ROLES[0];
  const comparison = cmsComparison?.length ? cmsComparison : DEFAULT_COMPARISON;
  const faqs = cmsFaqs?.length ? cmsFaqs : DEFAULT_FAQS;
  const waHref = site?.wa_number
    ? `https://wa.me/${site.wa_number.replace(/[^0-9]/g, "")}`
    : "/signup?type=organizer";

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%)",
          padding: "3.5rem 1.5rem 2.5rem",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 36,
            alignItems: "center",
          }}
        >
          {/* LEFT HERO */}
          <div>
            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                borderRadius: 999,
                background: "#e0f2fe",
                color: "#0284c7",
                fontSize: 12,
                fontWeight: 700,
                marginBottom: 16,
              }}
            >
              ClickCore Hub - Portal Kejuaraan &amp; Manajemen Lomba Akuatik
            </span>

            <h1
              style={{
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 900,
                lineHeight: 1.12,
                margin: "0 0 16px",
                letterSpacing: "-0.02em",
                color: "#0f172a",
              }}
            >
              {site?.app_name || "Agenda Kejuaraan, Klasemen Waktu & Operasional Lomba Terpadu"}
            </h1>

            <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.65, margin: "0 0 20px" }}>
              {site?.app_tagline ||
                "Menghubungkan atlet, pelatih, penonton, dan panitia perlombaan dalam satu layar: dari pendaftaran online dan heat center-out hingga papan skor arena dan klasemen catatan waktu."}
            </p>

            {/* Sync Callout Card */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: 14,
                padding: "14px 16px",
                marginBottom: 22,
                boxShadow: "0 4px 14px rgba(15,23,42,0.04)",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: "#fef3c7",
                  color: "#b45309",
                  fontSize: 11,
                  fontWeight: 800,
                  marginBottom: 6,
                }}
              >
                Sinkronisasi End-to-End Dua Arah
              </span>
              <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.55 }}>
                <strong>Biodata &amp; PB Time Trial dari ClickCore Club Masuk Otomatis</strong> saat pendaftaran lomba, dan hasil resmi Referee langsung memperbarui rekor{" "}
                <strong style={{ color: "#0284c7" }}>Personal Best (PB)</strong> atlet di klub.
              </div>
            </div>

            {/* Hero Buttons */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <Link
                href="/signup?type=organizer"
                style={{
                  padding: "11px 20px",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 700,
                  boxShadow: "0 4px 12px rgba(2,132,199,0.28)",
                }}
              >
                Daftarkan Kejuaraan
              </Link>
              <Link
                href="/meets"
                style={{
                  padding: "11px 20px",
                  borderRadius: 999,
                  background: "#ffffff",
                  border: "1px solid #cbd5e1",
                  color: "#0f172a",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                Cari &amp; Daftar Lomba
              </Link>
              <Link
                href="/rankings"
                style={{
                  padding: "11px 18px",
                  borderRadius: 999,
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  color: "#334155",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                Lihat Klasemen
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "10px 14px",
                  color: "#0284c7",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                Konsultasi Panitia (WA)
              </a>
            </div>
          </div>

          {/* RIGHT INTERACTIVE SHOWCASE CARD */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 20,
              border: "1px solid #e2e8f0",
              overflow: "hidden",
              boxShadow: "0 16px 40px rgba(15,23,42,0.08)",
            }}
          >
            <div
              style={{
                background: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
                color: "#ffffff",
                padding: "16px 20px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.9, marginBottom: 10 }}>
                <span>{activeShowcase.header}</span>
                <span>{activeShowcase.code}</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {SHOWCASE_TABS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTabIdx(i)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 999,
                      border: "none",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                      background: tabIdx === i ? "#ffffff" : "rgba(255,255,255,0.18)",
                      color: tabIdx === i ? "#0284c7" : "#ffffff",
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: 20 }}>
              {/* Pool Graphic Header */}
              <div
                style={{
                  background: "linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)",
                  border: "1px solid #bae6fd",
                  borderRadius: 12,
                  padding: "14px 16px",
                  marginBottom: 16,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>SIMULASI MODUL</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>{activeShowcase.title}</div>
                  <div style={{ fontSize: 12, color: "#475569" }}>{activeShowcase.subtitle}</div>
                </div>
                <span style={{ fontSize: 28 }}>🏊</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
                {activeShowcase.lanes.map((ln) => (
                  <div
                    key={ln.lane}
                    style={{
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: 10,
                      padding: "10px 12px",
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#0284c7" }}>{ln.lane}</div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a", marginTop: 2 }}>{ln.name}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{ln.meta}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>{activeShowcase.caption}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setTabIdx((tabIdx + SHOWCASE_TABS.length - 1) % SHOWCASE_TABS.length)}
                    style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #e2e8f0", background: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => setTabIdx((tabIdx + 1) % SHOWCASE_TABS.length)}
                    style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #e2e8f0", background: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                  >
                    Berikutnya
                  </button>
                </div>
                <div style={{ display: "flex", gap: 5 }}>
                  {SHOWCASE_TABS.map((t, i) => (
                    <span
                      key={t.id}
                      style={{
                        width: tabIdx === i ? 18 : 6,
                        height: 6,
                        borderRadius: 999,
                        background: tabIdx === i ? "#0284c7" : "#cbd5e1",
                        transition: "all 0.2s",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 STAT CARDS */}
        <div
          style={{
            maxWidth: 1180,
            margin: "2.5rem auto 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 18,
          }}
        >
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 18, padding: "22px 24px", boxShadow: "0 4px 16px rgba(15,23,42,0.04)" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7", letterSpacing: "0.06em" }}>KLUB TERGABUNG</div>
            <div style={{ fontSize: 40, fontWeight: 900, margin: "6px 0", color: "#0f172a" }}>{stats.clubs}</div>
            <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>
              Kontingen resmi dari berbagai kota sudah terhubung dalam satu portal kejuaraan tanpa perlu rekap spreadsheet manual.
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
              borderRadius: 18,
              padding: "22px 24px",
              color: "#ffffff",
              boxShadow: "0 12px 28px rgba(2,132,199,0.28)",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: "#bae6fd", letterSpacing: "0.06em" }}>ATLET TERDAFTAR</div>
            <div style={{ fontSize: 40, fontWeight: 900, margin: "6px 0" }}>{stats.athletes}</div>
            <div style={{ fontSize: 13, color: "#e0f2fe", lineHeight: 1.5 }}>
              Biodata perenang, kelompok umur KU I–V, hingga catatan waktu Personal Best siap dipakai di berbagai seri kejuaraan.
            </div>
          </div>

          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 18, padding: "22px 24px", boxShadow: "0 4px 16px rgba(15,23,42,0.04)" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#ea580c", letterSpacing: "0.06em" }}>CATATAN WAKTU RESMI</div>
            <div style={{ fontSize: 40, fontWeight: 900, margin: "6px 0", color: "#0f172a" }}>{stats.official_results || stats.meets}</div>
            <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>
              Seluruh hasil dari {stats.meets} agenda kejuaraan disahkan Referee dan otomatis memperbarui peringkat atlet serta klub.
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK ACTION BANNER */}
      <section style={{ padding: "1.5rem 1.5rem 2.5rem" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 18,
            padding: "20px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#0284c7" }}>Klasemen, Agenda &amp; Club Community di clickcore.id</div>
            <h2 style={{ margin: "4px 0", fontSize: 18, fontWeight: 800 }}>
              Cari Klasemen Resmi, Agenda Lomba Terbuka, atau Profil Klub &amp; Atlet?
            </h2>
            <div style={{ fontSize: 13, color: "#64748b" }}>
              Seluruh papan klasemen waktu, jadwal turnamen berlangsung, dan Club Community tampil penuh di ClickCore Hub.
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link href="/rankings" style={{ padding: "9px 16px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
              Klasemen Waktu
            </Link>
            <Link href="/meets" style={{ padding: "9px 16px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
              Agenda Lomba ({featuredMeets.length})
            </Link>
            <Link href="/clubs" style={{ padding: "9px 16px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
              Club Community
            </Link>
          </div>
        </div>
      </section>

      {/* 3. COMPARISON TABLE */}
      <section style={{ padding: "2rem 1.5rem 3.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#ea580c", marginBottom: 6 }}>Perbandingan Operasional Kejuaraan</div>
          <h2 style={{ fontSize: 30, fontWeight: 900, margin: "0 0 22px" }}>
            Mengapa Panitia Lomba Beralih dari Excel ke ClickCore Hub?
          </h2>

          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 18, overflow: "hidden", boxShadow: "0 8px 24px rgba(15,23,42,0.05)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr 1.25fr", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", fontSize: 13, fontWeight: 800 }}>
              <div style={{ padding: "14px 18px", color: "#334155" }}>Tahapan Penyelenggaraan Lomba</div>
              <div style={{ padding: "14px 18px", background: "#0284c7", color: "#ffffff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>Kelebihan ClickCore Hub</span>
                <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 999, background: "#facc15", color: "#0f172a" }}>Solusi Unggulan</span>
              </div>
              <div style={{ padding: "14px 18px", color: "#475569" }}>Cara Manual (Excel &amp; Kertas)</div>
            </div>
            {comparison.map((row) => (
              <div key={row.step} style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr 1.25fr", borderTop: "1px solid #e2e8f0", fontSize: 13 }}>
                <div style={{ padding: "16px 18px", fontWeight: 700, color: "#0f172a" }}>{row.step}</div>
                <div style={{ padding: "16px 18px", background: "#f0f9ff" }}>
                  <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: "#0284c7", color: "#fff", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>
                    {row.badge}
                  </span>
                  <div style={{ color: "#334155", lineHeight: 1.55 }}>{row.clickcore}</div>
                </div>
                <div style={{ padding: "16px 18px" }}>
                  <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: "#fef3c7", color: "#b45309", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>
                    {row.manual_badge}
                  </span>
                  <div style={{ color: "#64748b", lineHeight: 1.55 }}>{row.manual}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 5-STEP INTERACTIVE WORKFLOW */}
      <section style={{ padding: "2rem 1.5rem 3.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7", marginBottom: 6 }}>Alur Penyelenggaraan Kejuaraan</div>
          <h2 style={{ fontSize: 30, fontWeight: 900, margin: "0 0 20px" }}>
            Dari Registrasi Online Hingga E-Sertifikat &amp; Pembaruan PB Klub
          </h2>

          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, marginBottom: 16 }}>
              {WORKFLOW_STEPS.map((st, idx) => {
                const active = workflowIdx === idx;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setWorkflowIdx(idx)}
                    style={{
                      textAlign: "left",
                      padding: 14,
                      borderRadius: 14,
                      border: active ? "1px solid #0284c7" : "1px solid #e2e8f0",
                      background: active ? "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)" : "#f8fafc",
                      color: active ? "#ffffff" : "#0f172a",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, opacity: active ? 0.9 : 0.65 }}>
                      <span>{st.num}</span>
                      <span>{st.tag}</span>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 800, marginTop: 6 }}>{st.title}</div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                borderRadius: 14,
                background: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
                color: "#ffffff",
                padding: "20px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ maxWidth: 620 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#bae6fd" }}>{activeWorkflow.detailTag}</div>
                <h3 style={{ margin: "4px 0 8px", fontSize: 20 }}>{activeWorkflow.detailTitle}</h3>
                <p style={{ margin: 0, fontSize: 13, color: "#e0f2fe", lineHeight: 1.55 }}>{activeWorkflow.detailDesc}</p>
              </div>
              <div style={{ background: "rgba(255,255,255,0.14)", borderRadius: 12, padding: "12px 16px" }}>
                <div style={{ fontSize: 11, color: "#bae6fd" }}>Output Modul</div>
                <div style={{ fontWeight: 800, fontSize: 14, marginTop: 2 }}>{activeWorkflow.output}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-ROLE PORTAL PREVIEW */}
      <section style={{ padding: "2rem 1.5rem 3.5rem" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 28,
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7", marginBottom: 6 }}>3 Akses Ekosistem Turnamen</div>
            <h2 style={{ fontSize: 30, fontWeight: 900, margin: "0 0 12px" }}>
              Portal Khusus untuk Panitia, Klub &amp; Publik
            </h2>
            <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.6, marginBottom: 18 }}>
              Setiap pemangku kepentingan mendapatkan layar yang fokus pada tugasnya masing-masing selama kejuaraan berlangsung.
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {PORTAL_ROLES.map((r) => {
                const active = r.id === roleTab;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRoleTab(r.id)}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 999,
                      border: active ? "none" : "1px solid #e2e8f0",
                      background: active ? "#0284c7" : "#ffffff",
                      color: active ? "#ffffff" : "#334155",
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 24, boxShadow: "0 8px 24px rgba(15,23,42,0.05)" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>{activeRole.tag}</div>
            <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>{activeRole.title}</h3>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, marginBottom: 16 }}>{activeRole.desc}</p>
            <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
              {activeRole.points.map((pt) => (
                <div key={pt} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", fontSize: 13, color: "#334155" }}>
                  {pt}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href={activeRole.ctaHref} style={{ padding: "9px 18px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                {activeRole.ctaLabel}
              </Link>
              <a href={waHref} target="_blank" rel="noreferrer" style={{ padding: "9px 16px", borderRadius: 999, border: "1px solid #e2e8f0", color: "#334155", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                Konsultasi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. EVENT SCALE & FLEXIBLE SCHEME */}
      <section style={{ padding: "2rem 1.5rem 3.5rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 22, padding: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7", marginBottom: 6 }}>Untuk Penyelenggara, Klub &amp; Panitia Kejuaraan</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 10px", maxWidth: 680 }}>
            Mau Gelar Fun Competition, Internal Competition, General Competition, atau Festival Nasional?
          </h2>
          <p style={{ fontSize: 14, color: "#64748b", maxWidth: 740, lineHeight: 1.6, marginBottom: 22 }}>
            Apapun format lombanya—dari Fun Swim pemula, Internal Competition / Time Trial klub, General Competition antar kota dan provinsi, hingga Festival Multi-Kolam Nasional—seluruh modul operasional sudah tersedia.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, marginBottom: 22 }}>
            {[
              { t: "Pendaftaran & Verifikasi ID", d: "Jalur Klub resmi & Atlet Mandiri terverifikasi ClickCore ID" },
              { t: "Heat Center-Out 3–12 Lintasan", d: "Buku acara otomatis, Dual-Pool & pengaturan TM estafet" },
              { t: "Timer 6-Slip & Meja Juri", d: "Input waktu presisi, validasi wasit/DQ & audit log" },
              { t: "Invoice & Broadcast WA", d: "Tagihan kolektif klub otomatis lunas & kirim info ke PIC" },
              { t: "Live Scoreboard Arena", d: "Papan skor real-time untuk seri, medali & peringkat tim" },
              { t: "Klasemen Liga & Multi-Seri", d: "Akumulasi poin klub, juara umum & seri multi-kolam" },
              { t: "E-Sertifikat QR & Sync PB", d: "Piagam QR terverifikasi & riwayat waktu sinkron ke profil" },
              { t: "Branding Sponsor & Tim Teknis", d: "Kustomisasi kop surat/piagam serta pendampingan remote" },
            ].map((item) => (
              <div key={item.t} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>✓ {item.t}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{item.d}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 100%)",
              color: "#ffffff",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#7dd3fc" }}>SKEMA FLEKSIBEL · TANPA PAKET KAKU</div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>Mari Diskusikan Skala &amp; Kebutuhan Kompetisi Anda</div>
              <div style={{ fontSize: 13, color: "#e0f2fe", marginTop: 4 }}>
                Siapkan perkiraan tanggal, jumlah lintasan, dan estimasi peserta—kami siap bantu susun simulasi alurnya.
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={waHref} target="_blank" rel="noreferrer" style={{ padding: "10px 18px", borderRadius: 999, background: "#0ea5e9", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                Open Discussion via WhatsApp
              </a>
              <Link href="/signup?type=organizer" style={{ padding: "10px 18px", borderRadius: 999, background: "#ffffff", color: "#0f172a", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                Ajukan Jadwal Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section style={{ padding: "1rem 1.5rem 3rem" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>Pertanyaan Umum</div>
            <h2 style={{ fontSize: 28, fontWeight: 900, margin: "4px 0 0" }}>Tanya Jawab Seputar ClickCore Hub</h2>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={f.q}
                  style={{
                    background: isOpen ? "#f0f9ff" : "#ffffff",
                    border: isOpen ? "1px solid #bae6fd" : "1px solid #e2e8f0",
                    borderRadius: 14,
                    padding: "14px 18px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      background: "none",
                      border: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#0f172a",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    <span>{f.q}</span>
                    <span style={{ fontSize: 18, color: "#0284c7" }}>{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <p style={{ margin: "10px 0 0", fontSize: 13, color: "#475569", lineHeight: 1.6 }}>{f.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
