"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { ChevronDown, ChevronLeft, ChevronRight, Pause, Play, Search } from "lucide-react";

interface HubStats {
  clubs: number;
  athletes: number;
  meets: number;
  official_results: number;
}

interface FeaturedMeet {
  id: number;
  slug: string;
  name: string;
  location: string;
  pool_length: string;
  event_start_date: string;
  event_end_date: string;
}

interface ClubItem {
  id: number;
  slug: string;
  name: string;
  city?: string;
  primary_host?: string;
}

interface AthleteItem {
  id: number;
  slug: string;
  full_name: string;
  gender?: string;
  age_group?: string;
}

interface RankingRow {
  athlete_name: string;
  club_name?: string;
  age_group?: string;
  gender?: string;
  time_str: string;
  meet_name?: string;
  event_name?: string;
}

const STROKES = [
  "50m Gaya Bebas",
  "100m Gaya Bebas",
  "200m Gaya Bebas",
  "50m Gaya Kupu-kupu",
  "100m Gaya Kupu-kupu",
  "50m Gaya Dada",
  "100m Gaya Dada",
  "50m Gaya Punggung",
  "100m Gaya Punggung",
  "200m Gaya Ganti Perorangan",
];

const DEFAULT_FAQS = [
  {
    q: "Bagaimana alur pendaftaran klub baru hingga resmi aktif di clickcore.id?",
    a: "Pengurus mengisi formulir Daftarkan Club di Beranda dan memilih paket (Club Associate Gratis, Starter, Pro, atau Enterprise). Sistem menerbitkan Kode Tracking (CLB-REG-XXXX), lalu tim internal HQ melakukan verifikasi profil & prefix kode klub sebelum mengaktifkan halaman publik dan akun Admin Klub.",
  },
  {
    q: "Apa perbedaan Club Associate (Gratis) dengan paket ClickCore Club berbayar?",
    a: "Club Associate memberikan profil klub resmi di Club Community dan sinkronisasi pendaftaran lomba ke Hub secara gratis. Paket berbayar ClickCore Club menambahkan manajemen internal penuh: Master Atlet & KU, Time Trial vs Target, Raport A4, Payroll Coach, dan Buku Kas.",
  },
  {
    q: "Bagaimana cara memantau status pendaftaran klub yang sudah dikirim?",
    a: "Gunakan Kode Tracking yang diterbitkan saat pengajuan atau hubungi admin HQ ClickCore melalui tombol Konsultasi WhatsApp.",
  },
  {
    q: "Mengapa setiap klub wajib memakai Kode Singkatan Unik (Prefix)?",
    a: "Kode Prefix unik (misalnya MASC, JASC, TBSC) memastikan ID atlet dan catatan waktu nasional di klasemen tidak tertukar atau duplikat antar klub.",
  },
  {
    q: "Bisakah perenang tanpa klub (Independen) ikut kejuaraan resmi di ClickCore Hub?",
    a: "Ya. Melalui layanan Kemitraan Atlet (Atlet Associate), perenang independen bisa mendaftar profil resmi dan ikut kejuaraan terbuka di ClickCore Hub.",
  },
];

const SAMPLE_RANKINGS: RankingRow[] = [
  { athlete_name: "Farrel Aditya Pratama", club_name: "MASC", age_group: "KU II · Putra", time_str: "00:25.84", meet_name: "MASC Open Championship 2026" },
  { athlete_name: "Kadek Arya Putra", club_name: "BSSC", age_group: "KU II · Putra", time_str: "00:25.98", meet_name: "MASC Open Championship 2026" },
  { athlete_name: "Bagas Prasetyo Wibowo", club_name: "JASC", age_group: "KU II · Putra", time_str: "00:26.12", meet_name: "MASC Open Championship 2026" },
  { athlete_name: "Rafael Kenzie Tanoto", club_name: "JASC", age_group: "KU I · Putra", time_str: "00:26.25", meet_name: "MASC Open Championship 2026" },
  { athlete_name: "Satria Danang Pamungkas", club_name: "PSSC", age_group: "KU II · Putra", time_str: "00:26.48", meet_name: "MASC Open Championship 2026" },
];

export function MainPublicHomeClient({
  site,
  stats,
  featuredMeets,
}: {
  site?: { wa_number?: string };
  stats: HubStats;
  featuredMeets: FeaturedMeet[];
}) {
  const [slideIdx, setSlideIdx] = useState<0 | 1>(1);
  const [autoSlide, setAutoSlide] = useState(true);
  const [rankTab, setRankTab] = useState<"swimmer" | "medal">("swimmer");
  const [rankSource, setRankSource] = useState<"official" | "tt">("official");
  const [genderFilter, setGenderFilter] = useState<"ALL" | "M" | "F">("ALL");
  const [selectedStroke, setSelectedStroke] = useState(STROKES[0]);
  const [rankings, setRankings] = useState<RankingRow[]>(SAMPLE_RANKINGS);

  const [meetFilter, setMeetFilter] = useState<"all" | "open" | "live" | "done">("all");
  const [dirMode, setDirMode] = useState<"clubs" | "athletes">("clubs");
  const [dirQuery, setDirQuery] = useState("");
  const [clubs, setClubs] = useState<ClubItem[]>([]);
  const [athletes, setAthletes] = useState<AthleteItem[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!autoSlide) return;
    const t = setInterval(() => setSlideIdx((p) => (p === 0 ? 1 : 0)), 6000);
    return () => clearInterval(t);
  }, [autoSlide]);

  useEffect(() => {
    apiFetch<ClubItem[]>("/api/v1/public/hub/clubs").then((r) => {
      if (r.success && Array.isArray(r.data)) setClubs(r.data);
    });
    apiFetch<AthleteItem[]>("/api/v1/public/hub/athletes").then((r) => {
      if (r.success && Array.isArray(r.data)) setAthletes(r.data);
    });
  }, []);

  useEffect(() => {
    const qs = new URLSearchParams();
    if (genderFilter !== "ALL") qs.set("gender", genderFilter);
    apiFetch<RankingRow[]>(`/api/v1/public/hub/rankings?${qs.toString()}`).then((r) => {
      if (r.success && Array.isArray(r.data) && r.data.length > 0) {
        setRankings(r.data);
      } else {
        setRankings(SAMPLE_RANKINGS);
      }
    });
  }, [genderFilter, selectedStroke, rankSource]);

  const waNum = (site?.wa_number || "6281234567890").replace(/[^0-9]/g, "");
  const waHref = (text: string) => `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;

  const filteredClubs = useMemo(() => {
    const list =
      clubs.length > 0
        ? clubs
        : [
            { id: 1, slug: "masc", name: "MASC Aquatic Swimming Club", city: "Surabaya" },
            { id: 2, slug: "jasc", name: "Jakarta Aquatic Speed Club", city: "Jakarta Selatan" },
            { id: 3, slug: "tbsc", name: "Tirta Bintang Swimming Club", city: "Bandung" },
            { id: 4, slug: "bssc", name: "Bali Shark Swimming Club", city: "Denpasar" },
            { id: 5, slug: "pssc", name: "Pari Sakti Swimming Club", city: "Yogyakarta" },
          ];
    if (!dirQuery.trim()) return list;
    const q = dirQuery.toLowerCase();
    return list.filter((c) => c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q) || (c.city || "").toLowerCase().includes(q));
  }, [clubs, dirQuery]);

  const filteredAthletes = useMemo(() => {
    if (!dirQuery.trim()) return athletes;
    const q = dirQuery.toLowerCase();
    return athletes.filter((a) => a.full_name.toLowerCase().includes(q) || a.slug.toLowerCase().includes(q));
  }, [athletes, dirQuery]);

  const primaryMeet = featuredMeets[0];
  const otherMeets = featuredMeets.slice(1, 5);

  return (
    <div style={{ background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 35%, #f8fafc 100%)", color: "#0f172a" }}>
      {/* 1. HERO 2-SLIDE SHOWCASE */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem 1rem" }}>
        <div style={{ background: "linear-gradient(135deg, #f0f9ff 0%, #ffffff 55%, #e0f2fe 100%)", border: "1px solid #bae6fd", borderRadius: 24, padding: "2rem", boxShadow: "0 14px 36px rgba(2,132,199,0.08)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 28, alignItems: "center" }}>
            {slideIdx === 1 ? (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7", marginBottom: 10 }}>
                  Slide 02 · ClickCore Club · Software Manajemen Klub &nbsp;
                  <span style={{ color: "#c2410c", fontWeight: 800 }}>Mulai Rp 15rb/atlet/bln</span>
                </div>
                <h1 style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.55rem)", fontWeight: 900, lineHeight: 1.15, margin: "0 0 14px", letterSpacing: "-0.025em" }}>
                  Kelola Master Atlet, Time Trial, Raport Resmi &amp; Kas Klub Dalam Satu Layar
                </h1>
                <p style={{ fontSize: 14.5, color: "#475569", lineHeight: 1.65, margin: "0 0 16px" }}>
                  ClickCore Club merapikan data pembinaan klub renang dari hulu ke hilir—verifikasi berkas KU I–V, pencatatan Time Trial vs Target Klub, cetak raport evaluasi A4, hingga payroll pelatih dan halaman resmi Club Associate.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "#334155", marginBottom: 18 }}>
                  <span>✓ Master Atlet KU I–V, Time Trial &amp; Raport A4</span>
                  <span>✓ Terhubung otomatis ke klasemen &amp; Club Community</span>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <Link href="/club" className="cc-btn" style={{ padding: "10px 18px", borderRadius: 999, background: "#072238", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                    ClickCore Club →
                  </Link>
                  <Link href="/signup" className="cc-btn" style={{ padding: "10px 18px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                    Daftarkan Club
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7", marginBottom: 10 }}>
                  Slide 01 · ClickCore Hub · Portal Kejuaraan &amp; Klasemen Akuatik
                </div>
                <h1 style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.55rem)", fontWeight: 900, lineHeight: 1.15, margin: "0 0 14px", letterSpacing: "-0.025em" }}>
                  Agenda Kejuaraan, Klasemen Waktu &amp; Operasional Lomba Terpadu
                </h1>
                <p style={{ fontSize: 14.5, color: "#475569", lineHeight: 1.65, margin: "0 0 16px" }}>
                  Menghubungkan atlet, pelatih, penonton, dan panitia perlombaan dalam satu layar: dari pendaftaran online dan heat center-out hingga papan skor arena dan klasemen catatan waktu resmi.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "#334155", marginBottom: 18 }}>
                  <span>✓ Heat Center-Out 3–12 Lintasan</span>
                  <span>✓ Live Scoreboard &amp; E-Sertifikat QR</span>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <Link href="/tournament" className="cc-btn" style={{ padding: "10px 18px", borderRadius: 999, background: "#072238", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                    ClickCore Hub →
                  </Link>
                  <Link href="/meets" className="cc-btn" style={{ padding: "10px 18px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                    Cari &amp; Daftar Lomba
                  </Link>
                </div>
              </div>
            )}

            {/* RIGHT PREVIEW FRAME */}
            <div style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: 16, overflow: "hidden", boxShadow: "0 14px 30px rgba(15,23,42,0.08)" }}>
              <div style={{ background: "#072238", color: "#fff", padding: "10px 14px", fontSize: 11.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>● ● ● &nbsp; {slideIdx === 1 ? "ClickCore Club · Admin Workspace" : "ClickCore Hub · Meet Operations"}</span>
                <span style={{ color: "#7dd3fc", fontWeight: 700 }}>{slideIdx === 1 ? "Master · Atlet · Raport · Kas" : "Heat · Timer · Scoreboard"}</span>
              </div>
              <div style={{ padding: 16, background: "#f8fafc", display: "grid", gap: 10 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {[
                    { k: "ATLET AKTIF", v: String(stats.athletes || 14) },
                    { k: "KLUB RESMI", v: String(stats.clubs || 5) },
                    { k: "AGENDA LOMBA", v: String(stats.meets || 5) },
                    { k: "HASIL RESMI", v: String(stats.official_results || 80) },
                  ].map((m) => (
                    <div key={m.k} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: 10 }}>
                      <div style={{ fontSize: 9.5, fontWeight: 700, color: "#64748b" }}>{m.k}</div>
                      <div style={{ fontSize: 18, fontWeight: 900, color: "#0284c7", marginTop: 2 }}>{m.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7", marginBottom: 6 }}>
                    {slideIdx === 1 ? "SINKRONISASI END-TO-END" : "LIVE ARENA SCOREBOARD"}
                  </div>
                  <div style={{ fontSize: 12.5, color: "#334155", lineHeight: 1.5 }}>
                    {slideIdx === 1
                      ? "Biodata atlet, KU I–V, dan Personal Best (PB) Time Trial otomatis tersambung ke pendaftaran kejuaraan di ClickCore Hub."
                      : "Penyusunan buku acara otomatis 3–12 lintasan, form timer 6-slip, dan publikasi klasemen resmi real-time."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE CONTROLS */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" onClick={() => setSlideIdx(0)} style={{ padding: "6px 14px", borderRadius: 999, border: slideIdx === 0 ? "none" : "1px solid #e2e8f0", background: slideIdx === 0 ? "#0284c7" : "#fff", color: slideIdx === 0 ? "#fff" : "#334155", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              01. Hub
            </button>
            <button type="button" onClick={() => setSlideIdx(1)} style={{ padding: "6px 14px", borderRadius: 999, border: slideIdx === 1 ? "none" : "1px solid #e2e8f0", background: slideIdx === 1 ? "#0284c7" : "#fff", color: slideIdx === 1 ? "#fff" : "#334155", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              02. Club
            </button>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <button type="button" onClick={() => setAutoSlide(!autoSlide)} style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 999, border: "1px solid #e2e8f0", background: "#fff", fontSize: 11.5, fontWeight: 700, cursor: "pointer" }}>
              {autoSlide ? <Pause size={12} /> : <Play size={12} />}
              <span>{autoSlide ? "Slide Berjalan" : "Dijeda"}</span>
            </button>
            <button type="button" onClick={() => setSlideIdx(slideIdx === 0 ? 1 : 0)} style={{ padding: "6px 9px", borderRadius: 999, border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer" }}><ChevronLeft size={14} /></button>
            <button type="button" onClick={() => setSlideIdx(slideIdx === 0 ? 1 : 0)} style={{ padding: "6px 9px", borderRadius: 999, border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer" }}><ChevronRight size={14} /></button>
          </div>
        </div>
      </section>

      {/* 2. ECOSYSTEM SUMMARY & 2 FEATURE CARDS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "1.5rem" }}>
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 20, padding: "1.75rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>KLUB TERGABUNG</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, margin: "6px 0 14px" }}>
              <span style={{ fontSize: 42, fontWeight: 900 }}>{stats.clubs || 5}</span>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: "#475569" }}>Klub &amp; Akademi Terverifikasi</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, paddingTop: 12, borderTop: "1px solid #f1f5f9" }}>
              <div><strong style={{ fontSize: 18 }}>{stats.athletes || 14}</strong><div style={{ fontSize: 11.5, color: "#64748b" }}>Atlet</div></div>
              <div><strong style={{ fontSize: 18 }}>{stats.official_results || 80}</strong><div style={{ fontSize: 11.5, color: "#64748b" }}>Waktu Resmi</div></div>
              <div><strong style={{ fontSize: 18 }}>{stats.meets || 5}</strong><div style={{ fontSize: 11.5, color: "#64748b" }}>Agenda Lomba</div></div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>JARINGAN EKOSISTEM AKUATIK · CLICKCORE.ID</div>
            <h2 style={{ fontSize: 22, fontWeight: 900, margin: "6px 0 10px" }}>
              Satu Club Community Nasional untuk Klub, Atlet Binaan, dan Rekam Jejak Prestasi
            </h2>
            <p style={{ fontSize: 13.5, color: "#64748b", lineHeight: 1.6, margin: "0 0 16px" }}>
              Seluruh klub yang tergabung di clickcore.id mendapatkan halaman profil resmi, sinkronisasi otomatis data biodata dan kelompok umur atlet (KU I–V), kemudahan pengiriman kontingen lomba secara kolektif, hingga pencatatan rekor Personal Best (PB).
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/clubs" style={{ padding: "9px 16px", borderRadius: 999, background: "#072238", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Jelajahi Komunitas</Link>
              <Link href="/signup" style={{ padding: "9px 16px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Daftar Club →</Link>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18, marginTop: 18 }}>
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#c2410c" }}>KLASEMEN TERBUKA</div>
              <h3 style={{ fontSize: 19, fontWeight: 800, margin: "6px 0 8px" }}>Peringkat &amp; Selisih Waktu Lintas Kejuaraan</h3>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>
                Bandingkan catatan waktu terbaik perenang Putra/Putri berdasarkan Turnamen Resmi maupun Time Trial klub lengkap dengan selisih detik antar seri.
              </p>
            </div>
            <Link href="/rankings" style={{ display: "inline-block", width: "fit-content", marginTop: 12, padding: "9px 16px", borderRadius: 999, background: "#072238", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>
              Cek Tabel Klasemen →
            </Link>
          </div>

          <div style={{ background: "linear-gradient(135deg, #0284c7, #0369a1)", color: "#fff", borderRadius: 18, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#bae6fd" }}>KLUB MITRA NASIONAL</div>
              <h3 style={{ fontSize: 19, fontWeight: 800, margin: "6px 0 8px" }}>Daftarkan Club &amp; Sinkronkan Atlet ke Tabel Resmi</h3>
              <p style={{ fontSize: 13, color: "#e0f2fe", lineHeight: 1.6 }}>
                Tampilkan profil klub di Club Community nasional, sinkronkan nama atlet ke papan klasemen resmi, dan permudah pendaftaran kontingen lomba.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <Link href="/signup" style={{ padding: "9px 16px", borderRadius: 999, background: "#fff", color: "#0284c7", textDecoration: "none", fontSize: 12.5, fontWeight: 800 }}>+ Daftar Club</Link>
              <Link href="/clubs" style={{ padding: "9px 16px", borderRadius: 999, background: "rgba(255,255,255,0.16)", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Komunitas</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4 LANGKAH MUDAH */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 14, marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>PROSEDURAL PENDAFTARAN END-TO-END</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, margin: "6px 0 4px" }}>4 Langkah Mudah Hingga Club Anda Resmi Aktif</h2>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>Setiap pengajuan klub melewati verifikasi prefix kode unik oleh HQ agar rekam jejak atlet tetap valid.</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Link href="/signup" style={{ padding: "9px 16px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Daftarkan Club</Link>
            <Link href="/clubs" style={{ padding: "9px 16px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Cek Status</Link>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14 }}>
          {[
            { no: "LANGKAH 01", badge: "PIC / Pengurus Club", title: "Isi Profil Club & Pilih Skema", desc: "Lengkapi nama klub, kode singkatan unik (Prefix ID atlet), data Pelatih Kepala, kontak WA PIC, dan pilih paket." },
            { no: "LANGKAH 02", badge: "Otomatis oleh Sistem", title: "Terbit Kode Tracking Pengajuan", desc: "Sistem langsung menerbitkan Kode Tracking resmi (CLB-REG-XXXX) beserta tiket pengajuan." },
            { no: "LANGKAH 03", badge: "Owner HQ ClickCore", title: "Verifikasi Internal HQ", desc: "Tim HQ meninjau keabsahan profil klub serta keunikan Prefix Kode agar ID atlet lintas klub tidak bentrok." },
            { no: "LANGKAH 04", badge: "Admin Club Aktif", title: "Publikasi & Akses Workspace", desc: "Status berubah Terverifikasi. Profil klub tampil di Club Community & Workspace Admin siap dipakai." },
          ].map((step) => (
            <div key={step.no} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b" }}>{step.no}</span>
                <span style={{ fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1" }}>{step.badge}</span>
              </div>
              <strong style={{ fontSize: 14.5 }}>{step.title}</strong>
              <p style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.55, margin: "6px 0 0" }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PERINGKAT WAKTU PERENANG & KLASEMEN KLUB */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <div style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "#fff", borderRadius: 18, padding: "1.75rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#bae6fd" }}>KLASEMEN RESMI SERI · {selectedStroke.toUpperCase()}</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, margin: "4px 0 4px" }}>Peringkat Waktu Perenang &amp; Klasemen Klub</h2>
            <p style={{ margin: 0, fontSize: 13, color: "#e0f2fe" }}>Pilih nomor gaya renang di bawah untuk melihat catatan waktu terbaik dan tren posisi.</p>
          </div>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.16)", padding: 4, borderRadius: 999 }}>
            <button type="button" onClick={() => setRankTab("swimmer")} style={{ padding: "7px 14px", borderRadius: 999, border: "none", background: rankTab === "swimmer" ? "#fff" : "transparent", color: rankTab === "swimmer" ? "#0284c7" : "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Peringkat Perenang</button>
            <button type="button" onClick={() => setRankTab("medal")} style={{ padding: "7px 14px", borderRadius: 999, border: "none", background: rankTab === "medal" ? "#fff" : "transparent", color: rankTab === "medal" ? "#0284c7" : "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Medali Klub</button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
          <button type="button" onClick={() => setRankSource("official")} style={{ padding: "6px 14px", borderRadius: 999, border: "none", background: rankSource === "official" ? "#0284c7" : "#e2e8f0", color: rankSource === "official" ? "#fff" : "#334155", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Turnamen Resmi</button>
          <button type="button" onClick={() => setRankSource("tt")} style={{ padding: "6px 14px", borderRadius: 999, border: "none", background: rankSource === "tt" ? "#0284c7" : "#e2e8f0", color: rankSource === "tt" ? "#fff" : "#334155", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Personal Time Trial</button>
          {(["ALL", "M", "F"] as const).map((g) => (
            <button key={g} type="button" onClick={() => setGenderFilter(g)} style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #cbd5e1", background: genderFilter === g ? "#0f172a" : "#fff", color: genderFilter === g ? "#fff" : "#334155", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              {g === "ALL" ? "Semua Kategori" : g === "M" ? "Putra" : "Putri"}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
          {STROKES.map((st) => (
            <button key={st} type="button" onClick={() => setSelectedStroke(st)} style={{ padding: "5px 12px", borderRadius: 999, border: "1px solid #e2e8f0", background: selectedStroke === st ? "#0284c7" : "#fff", color: selectedStroke === st ? "#fff" : "#475569", fontSize: 11.5, fontWeight: 700, cursor: "pointer" }}>
              {st}
            </button>
          ))}
        </div>

        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f8fafc", textAlign: "left", color: "#64748b", fontSize: 11 }}>
                <th style={{ padding: "12px 14px" }}>POSISI</th>
                <th style={{ padding: "12px 14px" }}>PERENANG</th>
                <th style={{ padding: "12px 14px" }}>WAKTU RESMI</th>
                <th style={{ padding: "12px 14px" }}>KLUB</th>
                <th style={{ padding: "12px 14px" }}>NOMOR &amp; KEJUARAAN</th>
              </tr>
            </thead>
            <tbody>
              {rankings.slice(0, 8).map((r, i) => (
                <tr key={i} style={{ borderTop: "1px solid #f1f5f9", background: i < 3 ? "#fffbeb" : "#fff" }}>
                  <td style={{ padding: "12px 14px", fontWeight: 800, color: i === 0 ? "#d97706" : "#475569" }}>#{i + 1}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <strong>{r.athlete_name}</strong>
                    <div style={{ fontSize: 11.5, color: "#64748b" }}>{r.age_group || r.gender || "Atlet"}</div>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ padding: "4px 10px", borderRadius: 999, background: "#e0f2fe", color: "#0369a1", fontWeight: 800, fontFamily: "monospace" }}>{r.time_str}</span>
                  </td>
                  <td style={{ padding: "12px 14px", fontWeight: 700 }}>{r.club_name || "INDEPENDEN"}</td>
                  <td style={{ padding: "12px 14px", color: "#475569" }}>{selectedStroke} · {r.meet_name || "Kejuaraan Resmi"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: "14px 18px", marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <strong style={{ fontSize: 14 }}>Daftarkan Klub &amp; Atlet Anda ke Klasemen Resmi</strong>
            <div style={{ fontSize: 12, color: "#64748b" }}>Klub mitra dapat mendaftarkan roster sekaligus, sementara atlet mandiri bisa ikut kejuaraan terbuka.</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link href="/signup" style={{ padding: "8px 14px", borderRadius: 999, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Daftar Club</Link>
            <Link href="/layanan/kemitraan-atlet" style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid #cbd5e1", background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Atlet Mandiri</Link>
            <Link href="/meets" style={{ padding: "8px 14px", borderRadius: 999, background: "#ea580c", color: "#fff", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Ikut Lomba →</Link>
          </div>
        </div>
      </section>

      {/* 5. DAFTAR KEJUARAAN TERDAFTAR & AGENDA LOMBA */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>Kalender Kejuaraan Terbuka · Pilih Event untuk Daftar Lomba</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, margin: "4px 0 0" }}>Daftar Kejuaraan Terdaftar &amp; Agenda Lomba</h2>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {(["all", "open", "live", "done"] as const).map((f) => (
              <button key={f} type="button" onClick={() => setMeetFilter(f)} style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #cbd5e1", background: meetFilter === f ? "#0284c7" : "#fff", color: meetFilter === f ? "#fff" : "#334155", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                {f === "all" ? "Semua" : f === "open" ? "Buka" : f === "live" ? "Live" : "Selesai"}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
          <div style={{ background: "linear-gradient(135deg, #0284c7, #075985)", color: "#fff", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#bae6fd" }}>Sedang Berlangsung / Agenda Terdekat</span>
              <h3 style={{ fontSize: 22, fontWeight: 900, margin: "8px 0 6px" }}>{primaryMeet ? primaryMeet.name : "MASC Open Aquatic Championship 2026"}</h3>
              <p style={{ fontSize: 13, color: "#e0f2fe", margin: "0 0 18px" }}>{primaryMeet ? `${primaryMeet.location} · ${primaryMeet.pool_length}` : "Kolam Renang Kertajaya Olympic, Surabaya · 50M"}</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href={primaryMeet ? `/meets/${primaryMeet.slug}` : "/meets"} style={{ padding: "9px 16px", borderRadius: 999, background: "#fff", color: "#0284c7", textDecoration: "none", fontSize: 12.5, fontWeight: 800 }}>Live Scoreboard</Link>
              <Link href="/meets" style={{ padding: "9px 16px", borderRadius: 999, background: "rgba(255,255,255,0.16)", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Detail Turnamen</Link>
            </div>
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {(otherMeets.length > 0 ? otherMeets : [
              { id: 2, slug: "bali-open", name: "Bali Open Aquatics Invitational 2026", location: "Kolam Renang Niti Mandala Renon", pool_length: "50M", event_start_date: "2026-07-15", event_end_date: "2026-07-17" },
              { id: 3, slug: "krapnas", name: "Kejurnas Renang Antar Perkumpulan (KRAPNAS)", location: "Stadion Akuatik GBK Senayan", pool_length: "50M", event_start_date: "2026-08-12", event_end_date: "2026-08-15" },
            ]).map((m) => (
              <div key={m.id} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div>
                  <strong style={{ fontSize: 14 }}>{m.name}</strong>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{m.location} · {m.pool_length}</div>
                </div>
                <Link href="/meets" style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #cbd5e1", color: "#0f172a", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Detail</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CARI PROFIL KLUB & ATLET TERDAFTAR */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>Club Community Akuatik (Klub &amp; Atlet)</div>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: "4px 0 0" }}>Cari Profil Klub &amp; Atlet Terdaftar</h2>
          </div>
          <div style={{ display: "flex", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 999, padding: 4 }}>
            <button type="button" onClick={() => setDirMode("clubs")} style={{ padding: "6px 14px", borderRadius: 999, border: "none", background: dirMode === "clubs" ? "#072238" : "transparent", color: dirMode === "clubs" ? "#fff" : "#475569", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Daftar Klub ({filteredClubs.length})</button>
            <button type="button" onClick={() => setDirMode("athletes")} style={{ padding: "6px 14px", borderRadius: 999, border: "none", background: dirMode === "athletes" ? "#072238" : "transparent", color: dirMode === "athletes" ? "#fff" : "#475569", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Daftar Atlet ({athletes.length})</button>
          </div>
        </div>

        <div style={{ position: "relative", marginBottom: 16 }}>
          <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
          <input
            placeholder="Cari klub, kode, kota, atau nama atlet..."
            value={dirQuery}
            onChange={(e) => setDirQuery(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", padding: "11px 14px 11px 38px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13.5 }}
          />
        </div>

        {dirMode === "clubs" ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 14 }}>
            {filteredClubs.map((c) => (
              <div key={c.id} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 16, display: "grid", gap: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>{c.slug.toUpperCase()} · {c.city || "Indonesia"}</div>
                    <strong style={{ fontSize: 14.5 }}>{c.name}</strong>
                  </div>
                  <span style={{ fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: "#ecfdf5", color: "#047857" }}>Terverifikasi</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Link href="/clubs" style={{ flex: 1, textAlign: "center", padding: "7px 10px", borderRadius: 9, border: "1px solid #e2e8f0", color: "#0f172a", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Profil Klub</Link>
                  <a href={c.primary_host ? `http://${c.primary_host}` : "/clubs"} style={{ flex: 1, textAlign: "center", padding: "7px 10px", borderRadius: 9, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Landing →</a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
            {filteredAthletes.slice(0, 9).map((a) => (
              <Link key={a.id} href={`/athletes/${a.slug}`} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 14, textDecoration: "none", color: "#0f172a" }}>
                <strong style={{ fontSize: 14 }}>{a.full_name}</strong>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{a.gender || "Atlet"} · {a.age_group || "Umum"}</div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 7. 3 LAYANAN EKOSISTEM */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>Layanan Kami · clickcore.id</div>
          <h2 style={{ fontSize: 26, fontWeight: 900, margin: "4px 0 0" }}>Dukungan Ekosistem untuk EO, Klub Mitra &amp; Atlet Mandiri</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 18 }}>
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>Layanan 01 · EO &amp; Panitia</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: "8px 0" }}>Manajemen Klasemen &amp; Turnamen</h3>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>Kelola registrasi peserta, seri Center-Out, meja juri, live scoreboard arena, dan papan klasemen terbuka.</p>
            </div>
            <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
              <Link href="/tournament" style={{ textAlign: "center", padding: "10px", borderRadius: 999, background: "#072238", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Pelajari ClickCore Hub →</Link>
            </div>
          </div>

          <div style={{ background: "linear-gradient(160deg, #072238, #0284c7)", color: "#fff", borderRadius: 18, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#bae6fd" }}>Layanan 02 · Club Associate</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: "8px 0" }}>Kemitraan Klub (Club Associate)</h3>
              <p style={{ fontSize: 13, color: "#e0f2fe", lineHeight: 1.6 }}>Klub mitra mendapat landing page resmi di clickcore.id, eksposur Club Community, serta koneksi data atlet.</p>
            </div>
            <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
              <Link href="/signup" style={{ textAlign: "center", padding: "10px", borderRadius: 999, background: "#fff", color: "#0284c7", textDecoration: "none", fontSize: 12.5, fontWeight: 800 }}>+ Daftarkan Club Mitra</Link>
              <Link href="/club" style={{ textAlign: "center", padding: "10px", borderRadius: 999, background: "rgba(255,255,255,0.16)", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Pelajari ClickCore Club</Link>
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#c2410c" }}>Layanan 03 · Atlet Associate</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: "8px 0" }}>Kemitraan Atlet (Atlet Associate)</h3>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>Untuk perenang mandiri yang belum terikat klub. Dapatkan profil resmi, rekam PB, dan daftar kejuaraan terbuka.</p>
            </div>
            <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
              <Link href="/layanan/kemitraan-atlet" style={{ textAlign: "center", padding: "10px", borderRadius: 999, background: "#ea580c", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Daftar Profil Atlet Mandiri</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GELAR FUN SWIM / FESTIVAL NASIONAL BANNER (NO PRICING TABLE HERE) */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 20, padding: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#c2410c" }}>MANAJEMEN TURNAMEN TERPADU · CLICKCORE HUB</div>
              <h2 style={{ fontSize: 24, fontWeight: 900, margin: "4px 0 4px" }}>Gelar Fun Swim, Internal Meet, General Competition, hingga Festival Nasional</h2>
              <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>Satu platform siap pakai untuk segala skala perlombaan (3–12 lintasan, Single &amp; Dual-Pool).</p>
            </div>
            <Link href="/tournament" style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid #cbd5e1", color: "#0f172a", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Lihat Alur Kerja Hub →</Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10, marginBottom: 18 }}>
            {[
              "Daftar Online: Klub & Atlet Mandiri terverifikasi",
              "Heat Center-Out: Seeding 3–12 line & estafet",
              "Timer 6-Slip: Meja juri digital & audit TD",
              "QRIS & WA Bot: Tagihan kolektif & info PIC",
              "Live Scoreboard: Layar LED arena real-time",
              "Klasemen Liga: Poin klub & juara umum",
              "E-Sertifikat QR: Piagam & sync PB otomatis",
              "Sponsor & Tim: Kop acara & pendampingan",
            ].map((item) => (
              <div key={item} style={{ padding: "10px 12px", borderRadius: 10, background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: 12.5, fontWeight: 600 }}>
                ✓ {item}
              </div>
            ))}
          </div>

          <div style={{ background: "linear-gradient(135deg, #072238, #0c395c)", color: "#fff", borderRadius: 16, padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
            <div>
              <div style={{ fontSize: 10.5, fontWeight: 800, color: "#7dd3fc" }}>SKEMA FLEKSIBEL · TANPA PAKET KAKU</div>
              <strong style={{ fontSize: 18 }}>Yuk Diskusikan Konsep &amp; Kebutuhan Event Renang Anda</strong>
              <div style={{ fontSize: 12.5, color: "#cbd5e1", marginTop: 4 }}>Siapkan perkiraan tanggal, jumlah lintasan, dan estimasi peserta untuk penawaran terbaik.</div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <a href={waHref("Halo Tim ClickCore Hub, saya ingin diskusi penyelenggaraan event renang.")} target="_blank" rel="noreferrer" style={{ padding: "9px 16px", borderRadius: 999, background: "#0ea5e9", color: "#fff", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Diskusi WA</a>
              <Link href="/signup" style={{ padding: "9px 16px", borderRadius: 999, background: "#fff", color: "#0f172a", textDecoration: "none", fontSize: 12.5, fontWeight: 700 }}>Ajukan Event</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ EKOSISTEM */}
      <section style={{ maxWidth: 880, margin: "0 auto", padding: "2rem 1.5rem 3.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>FAQ EKOSISTEM CLICKCORE.ID</span>
          <h2 style={{ fontSize: 26, fontWeight: 900, margin: "6px 0 4px" }}>Pertanyaan Umum Pendaftaran &amp; Turnamen</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>Penjelasan ringkas mengenai alur verifikasi, paket layanan, dan integrasi klasemen.</p>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {DEFAULT_FAQS.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={idx} style={{ background: open ? "#f0f9ff" : "#fff", border: `1px solid ${open ? "#bae6fd" : "#e2e8f0"}`, borderRadius: 14, overflow: "hidden" }}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} style={{ width: "100%", textAlign: "left", padding: "15px 18px", border: "none", background: "transparent", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 700, fontSize: 13.5, color: "#0f172a", cursor: "pointer" }}>
                  <span>{f.q}</span>
                  <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                </button>
                {open && <div style={{ padding: "0 18px 15px", fontSize: 13, color: "#475569", lineHeight: 1.65 }}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
