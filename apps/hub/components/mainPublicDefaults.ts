export interface MainHeroConfig {
  slide1_badge: string;
  slide1_title: string;
  slide1_desc: string;
  slide1_bullet1: string;
  slide1_bullet2: string;
  slide1_cta_primary: string;
  slide1_cta_secondary: string;
  slide1_image_url: string;
  slide1_caption_left: string;
  slide1_caption_right: string;
  slide2_badge: string;
  slide2_price_hint: string;
  slide2_title: string;
  slide2_desc: string;
  slide2_bullet1: string;
  slide2_bullet2: string;
  slide2_cta_primary: string;
  slide2_cta_secondary: string;
  slide2_image_url: string;
  slide2_caption_left: string;
  slide2_caption_right: string;
}

export interface MainEcosystemConfig {
  badge: string;
  title: string;
  desc: string;
  card1_badge: string;
  card1_title: string;
  card1_desc: string;
  card1_cta: string;
  card2_badge: string;
  card2_title: string;
  card2_desc: string;
  card2_cta1: string;
  card2_cta2: string;
}

export interface MainStepsConfig {
  badge: string;
  title: string;
  subtitle: string;
  steps: Array<{ no: string; badge: string; title: string; desc: string }>;
}

export interface MainServicesBannerConfig {
  services_badge: string;
  services_title: string;
  services: Array<{
    badge: string;
    title: string;
    desc: string;
    cta: string;
    href: string;
  }>;
  banner_badge: string;
  banner_title: string;
  banner_subtitle: string;
  banner_chips: string[];
  wa_box_badge: string;
  wa_box_title: string;
  wa_box_desc: string;
}

export interface MainFaqItem {
  q: string;
  a: string;
}

export const DEFAULT_MAIN_HERO: MainHeroConfig = {
  slide1_badge: "Slide 01 · ClickCore Hub · Portal Kejuaraan & Klasemen Akuatik",
  slide1_title: "Agenda Kejuaraan, Klasemen Waktu & Operasional Lomba Terpadu",
  slide1_desc:
    "Menghubungkan atlet, pelatih, penonton, dan panitia perlombaan dalam satu layar: dari pendaftaran online dan heat center-out hingga papan skor arena dan klasemen catatan waktu resmi.",
  slide1_bullet1: "Heat Center-Out 3–12 Lintasan",
  slide1_bullet2: "Live Scoreboard & E-Sertifikat QR",
  slide1_cta_primary: "ClickCore Hub →",
  slide1_cta_secondary: "Cari & Daftar Lomba",
  slide1_image_url: "https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=1400&auto=format&fit=crop",
  slide1_caption_left: "Operasional Kejuaraan Terintegrasi",
  slide1_caption_right: "3–12 Line · Live Arena",
  slide2_badge: "Slide 02 · ClickCore Club · Software Manajemen Klub",
  slide2_price_hint: "Mulai Rp 15rb/atlet/bln",
  slide2_title: "Kelola Master Atlet, Time Trial, Raport Resmi & Kas Klub Dalam Satu Layar",
  slide2_desc:
    "ClickCore Club merapikan data pembinaan klub renang dari hulu ke hilir—verifikasi berkas KU I–V, pencatatan Time Trial vs Target Klub, cetak raport evaluasi A4, hingga payroll pelatih dan halaman resmi Club Associate.",
  slide2_bullet1: "Master Atlet KU I–V, Time Trial & Raport A4",
  slide2_bullet2: "Terhubung otomatis ke klasemen & Club Community",
  slide2_cta_primary: "ClickCore Club →",
  slide2_cta_secondary: "Daftarkan Club",
  slide2_image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
  slide2_caption_left: "Sistem Operasional Klub & Akademi",
  slide2_caption_right: "Master · Atlet · Raport · Kas",
};

export const DEFAULT_MAIN_ECOSYSTEM: MainEcosystemConfig = {
  badge: "JARINGAN EKOSISTEM AKUATIK · CLICKCORE.ID",
  title: "Satu Club Community Nasional untuk Klub, Atlet Binaan, dan Rekam Jejak Prestasi",
  desc: "Seluruh klub yang tergabung di clickcore.id mendapatkan halaman profil resmi, sinkronisasi otomatis data biodata dan kelompok umur atlet (KU I–V), kemudahan pengiriman kontingen lomba secara kolektif, hingga pencatatan rekor Personal Best (PB).",
  card1_badge: "KLASEMEN TERBUKA",
  card1_title: "Peringkat & Selisih Waktu Lintas Kejuaraan",
  card1_desc: "Bandingkan catatan waktu terbaik perenang Putra/Putri berdasarkan Turnamen Resmi maupun Time Trial klub lengkap dengan selisih detik antar seri.",
  card1_cta: "Cek Tabel Klasemen →",
  card2_badge: "KLUB MITRA NASIONAL",
  card2_title: "Daftarkan Club & Sinkronkan Atlet ke Tabel Resmi",
  card2_desc: "Tampilkan profil klub di Club Community nasional, sinkronkan nama atlet ke papan klasemen resmi, dan permudah pendaftaran kontingen lomba.",
  card2_cta1: "+ Daftar Club",
  card2_cta2: "Komunitas",
};

export const DEFAULT_MAIN_STEPS: MainStepsConfig = {
  badge: "PROSEDURAL PENDAFTARAN END-TO-END",
  title: "4 Langkah Mudah Hingga Club Anda Resmi Aktif",
  subtitle: "Setiap pengajuan klub melewati verifikasi prefix kode unik oleh HQ agar rekam jejak atlet tetap valid.",
  steps: [
    { no: "LANGKAH 01", badge: "PIC / Pengurus Club", title: "Isi Profil Club & Pilih Skema", desc: "Lengkapi nama klub, kode singkatan unik (Prefix ID atlet), data Pelatih Kepala, kontak WA PIC, dan pilih paket." },
    { no: "LANGKAH 02", badge: "Otomatis oleh Sistem", title: "Terbit Kode Tracking Pengajuan", desc: "Sistem langsung menerbitkan Kode Tracking resmi (CLB-REG-XXXX) beserta tiket pengajuan." },
    { no: "LANGKAH 03", badge: "Owner HQ ClickCore", title: "Verifikasi Internal HQ", desc: "Tim HQ meninjau keabsahan profil klub serta keunikan Prefix Kode agar ID atlet lintas klub tidak bentrok." },
    { no: "LANGKAH 04", badge: "Admin Club Aktif", title: "Publikasi & Akses Workspace", desc: "Status berubah Terverifikasi. Profil klub tampil di Club Community & Workspace Admin siap dipakai." },
  ],
};

export const DEFAULT_MAIN_SERVICES: MainServicesBannerConfig = {
  services_badge: "Layanan Kami · clickcore.id",
  services_title: "Dukungan Ekosistem untuk EO, Klub Mitra & Atlet Mandiri",
  services: [
    {
      badge: "Layanan 01 · EO & Panitia",
      title: "Manajemen Klasemen & Turnamen",
      desc: "Kelola registrasi peserta, seri Center-Out, meja juri, live scoreboard arena, dan papan klasemen terbuka.",
      cta: "Pelajari ClickCore Hub →",
      href: "/hub",
    },
    {
      badge: "Layanan 02 · Club Associate",
      title: "Kemitraan Klub (Club Associate)",
      desc: "Klub mitra mendapat landing page resmi di clickcore.id, eksposur Club Community, serta koneksi data atlet.",
      cta: "+ Daftarkan Club Mitra",
      href: "/signup",
    },
    {
      badge: "Layanan 03 · Atlet Associate",
      title: "Kemitraan Atlet (Atlet Associate)",
      desc: "Untuk perenang mandiri yang belum terikat klub. Dapatkan profil resmi, rekam PB, dan daftar kejuaraan terbuka.",
      cta: "Daftar Profil Atlet Mandiri",
      href: "/layanan/kemitraan-atlet",
    },
  ],
  banner_badge: "MANAJEMEN TURNAMEN TERPADU · CLICKCORE HUB",
  banner_title: "Gelar Fun Swim, Internal Meet, General Competition, hingga Festival Nasional",
  banner_subtitle: "Satu platform siap pakai untuk segala skala perlombaan (3–12 lintasan, Single & Dual-Pool).",
  banner_chips: [
    "Daftar Online: Klub & Atlet Mandiri terverifikasi",
    "Heat Center-Out: Seeding 3–12 line & estafet",
    "Timer 6-Slip: Meja juri digital & audit TD",
    "QRIS & WA Bot: Tagihan kolektif & info PIC",
    "Live Scoreboard: Layar LED arena real-time",
    "Klasemen Liga: Poin klub & juara umum",
    "E-Sertifikat QR: Piagam & sync PB otomatis",
    "Sponsor & Tim: Kop acara & pendampingan",
  ],
  wa_box_badge: "SKEMA FLEKSIBEL · TANPA PAKET KAKU",
  wa_box_title: "Yuk Diskusikan Konsep & Kebutuhan Event Renang Anda",
  wa_box_desc: "Siapkan perkiraan tanggal, jumlah lintasan, dan estimasi peserta untuk penawaran terbaik.",
};

export const DEFAULT_MAIN_FAQS: MainFaqItem[] = [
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
