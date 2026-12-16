export interface ClubHeroConfig {
  badge: string;
  headline: string;
  subheadline: string;
  sync_badge: string;
  sync_text: string;
  cta_primary_text: string;
  cta_secondary_text: string;
  wa_number?: string;
}

export interface ClubComparisonRow {
  no: string;
  activity: string;
  cc_badge: string;
  cc_text: string;
  manual_badge: string;
  manual_text: string;
}

export interface ClubComparisonConfig {
  badge: string;
  title: string;
  subtitle: string;
  rows: ClubComparisonRow[];
}

export interface ClubWorkflowConfig {
  badge_4: string;
  title_4: string;
  subtitle_4: string;
  steps_4: Array<{ no: string; tag: string; title: string; desc: string; output: string }>;
  badge_5: string;
  title_5: string;
  subtitle_5: string;
  steps_5: Array<{ no: string; tag: string; title: string; desc: string; outputs: string }>;
}

export interface ClubPortalsTestimonialsConfig {
  portals_badge: string;
  portals_title: string;
  portals_subtitle: string;
  roles: Array<{
    key: string;
    label: string;
    panel_badge: string;
    panel_title: string;
    panel_desc: string;
    bullets: string[];
  }>;
  testi_badge: string;
  testi_title: string;
  testi_subtitle: string;
  testimonials: Array<{ tag: string; quote: string; author: string }>;
}

export interface ClubPricingConfig {
  badge: string;
  title: string;
  subtitle: string;
  starter_price_per_athlete: number;
  starter_title: string;
  starter_badge: string;
  starter_desc: string;
  starter_features: string[];
  pro_price_label: string;
  pro_title: string;
  pro_badge: string;
  pro_desc: string;
  pro_features: string[];
  ent_title: string;
  ent_badge: string;
  ent_desc: string;
  ent_features: string[];
  matrix_title: string;
  matrix_rows: Array<{ modul: string; starter: string; pro: string; enterprise: string }>;
}

export interface ClubFaqItem {
  q: string;
  a: string;
}

export const DEFAULT_CLUB_HERO: ClubHeroConfig = {
  badge: "ClickCore Club · Manajemen Internal Klub Renang",
  headline: "Kelola Atlet, Coach, Time Trial & Raport Resmi dalam Satu Platform",
  subheadline:
    "Dirancang agar operasional klub renang mengalir rapi dari tepi kolam hingga meja administrasi. Atur dashboard atlet, manajemen pelatih, raport evaluasi atlet, dan jadwal latihan dalam satu ekosistem modern.",
  sync_badge: "Sinkronisasi End-to-End & Kemudahan Penuh",
  sync_text:
    "Biodata Atlet & PB Time Trial Otomatis Tersambung — catat sekali dalam pembinaan harian, langsung terintegrasi ke portal ClickCore Hub tanpa input ulang.",
  cta_primary_text: "Konsultasi via WhatsApp",
  cta_secondary_text: "Pelajari Alur Kerja",
};

export const DEFAULT_CLUB_COMPARISON: ClubComparisonConfig = {
  badge: "Perbandingan Nyata di Lapangan",
  title: "Kenapa Klub Berpindah dari Cara Manual ke ClickCore Club?",
  subtitle: "Lihat perbedaan nyata antara pengelolaan terpecah di Excel/WhatsApp dengan alur terintegrasi di ClickCore Club.",
  rows: [
    {
      no: "01.",
      activity: "Pendataan Atlet, KU I-V & Berkas Akte/KK",
      cc_badge: "Satu Sumber Data Terverifikasi",
      cc_text: "Database terpusat dengan perhitungan KU I-V otomatis dari tanggal lahir serta status verifikasi Akte/KK/Paspor yang tertata rapi.",
      manual_badge: "Terpecah & Rawan Duplikat",
      manual_text: "Data tercecer di banyak file spreadsheet terpisah dan foto dokumen menumpuk di riwayat chat WhatsApp.",
    },
    {
      no: "02.",
      activity: "Time Trial, Personal Best (PB) & Acuan Target",
      cc_badge: "Terukur & Terpantau Otomatis",
      cc_text: "Daftar Kebutuhan Time Trial muncul otomatis, setiap catatan waktu mengunci PB terbaru dan menampilkan selisih terhadap Master Target.",
      manual_badge: "Sulit Melacak Progres",
      manual_text: "Catatan stopwatch ditulis di kertas atau pesan singkat lalu sering terlewat untuk dibandingkan dengan target waktu.",
    },
    {
      no: "03.",
      activity: "Penyusunan Raport Evaluasi Wali Murid",
      cc_badge: "Raport Resmi Siap Cetak",
      cc_text: "Cukup isi form evaluasi satu kali, sistem langsung merangkai Raport Evaluasi Resmi yang konsisten dan dapat diakses orang tua.",
      manual_badge: "Pekerjaan Berulang 3-5 Hari",
      manual_text: "Pelatih atau admin harus menyalin ulang nilai teknik 4 gaya, tinggi/berat badan, dan absensi ke template dokumen setiap semester.",
    },
    {
      no: "04.",
      activity: "Penggajian Coach (Payroll) & Buku Kas Klub",
      cc_badge: "Terintegrasi & Teraudit",
      cc_text: "Pemrosesan Payroll Slip otomatis mencatat pengeluaran ke Buku Kas klub lengkap dengan jurnal koreksi dan Audit Log aktivitas.",
      manual_badge: "Rawan Selisih Pencatatan",
      manual_text: "Perhitungan jam melatih masih manual dan sering terjadi perbedaan antara nominal slip gaji dengan laporan arus kas bulanan.",
    },
    {
      no: "05.",
      activity: "Kesiapan Data Menuju Kejuaraan (End-to-End)",
      cc_badge: "Sinkronisasi End-to-End",
      cc_text: "Biodata atlet & PB Time Trial otomatis tersambung secara end-to-end ke ClickCore Hub untuk kemudahan penuh tanpa input ulang.",
      manual_badge: "Ketik Ulang Setiap Event",
      manual_text: "Setiap kali mengikuti kejuaraan, pengurus klub harus menyusun ulang file peserta, kategori umur, dan catatan waktu terbaik secara manual.",
    },
  ],
};

export const DEFAULT_CLUB_WORKFLOW: ClubWorkflowConfig = {
  badge_4: "Alur Operasional Harian Klub",
  title_4: "Dari Pendataan Atlet Hingga Raport Evaluasi & Payroll Coach dalam 4 Langkah",
  subtitle_4: "Pilih setiap langkah di sebelah kiri untuk melihat ilustrasi dan alur kerja masing-masing modul yang terhubung otomatis tanpa input ulang.",
  steps_4: [
    {
      no: "01",
      tag: "Tahap 01 · Manajemen Atlet & Legalitas",
      title: "Rapikan Biodata Atlet, Hitung KU I-V & Validasi Akte/KK",
      desc: "Input data perenang satu kali beserta dokumen Akte Kelahiran, Kartu Keluarga, atau Paspor. Sistem menghitung Kelompok Umur (KU I-V) secara otomatis, menempatkan atlet ke jadwal latihan, dan mencatat status verifikasi berkas.",
      output: "Output: Biodata atlet dan legalitas usia tertata rapi sebagai satu sumber data klub",
    },
    {
      no: "02",
      tag: "Tahap 02 · Manajemen Time Trial & Master Target",
      title: "Catat Waktu Time Trial Latihan & Bandingkan ke Target",
      desc: "Pantau daftar kebutuhan Time Trial untuk nomor gaya yang belum memiliki catatan waktu. Saat pelatih mencatat waktu latihan, sistem langsung mengunci rekor Personal Best (PB) dan menghitung selisih terhadap Master Target Waktu klub.",
      output: "Output: Rekor Personal Best (PB) & gap target waktu terpantau otomatis",
    },
    {
      no: "03",
      tag: "Tahap 03 · Manajemen Raport Evaluasi Resmi",
      title: "Isi Nilai Evaluasi Teknik & Siapkan Raport untuk Orang Tua",
      desc: "Pelatih mengisi form penilaian 5 aspek teknik renang, antropometri (BMI), kehadiran, serta sikap disiplin. Sistem langsung menyusun Lembar Raport Resmi yang siap dicetak maupun dibaca orang tua dari portal atlet.",
      output: "Output: Lembar cetak Raport Evaluasi Resmi siap unduh & dibaca wali murid",
    },
    {
      no: "04",
      tag: "Tahap 04 · Manajemen Coach, Payroll Slip & Buku Kas",
      title: "Kelola Lisensi Coach, Hitung Slip Gaji & Pantau Kas Klub",
      desc: "Catat profil pelatih beserta lisensi PRSI dan tarif per jam. Saat slip gaji (Payroll Slip) diproses, mutasi pengeluaran langsung tercatat di Buku Kas klub, lengkap dengan jurnal koreksi payroll, CMS Landing Page, dan Audit Log.",
      output: "Output: Slip gaji pelatih & arus kas klub tercatat rapi dengan Audit Log",
    },
  ],
  badge_5: "Arsitektur Data Terhubung",
  title_5: "Aliran Data Otomatis dari Pembinaan Harian ke ClickCore Hub",
  subtitle_5: "Klik tiap titik alur untuk melihat bagaimana input sekali dari tim klub otomatis menggerakkan raport, kas klub, hingga pendaftaran kejuaraan tanpa ketik ulang.",
  steps_5: [
    {
      no: "01",
      tag: "Modul Klub",
      title: "Manajemen Atlet & Legalitas",
      desc: "Biodata perenang, kelompok umur KU I-V otomatis, serta berkas Akte/KK/Paspor tersimpan terverifikasi.",
      outputs: "Master Atlet Terverifikasi, Pengelompokan KU Otomatis, & Status Kelengkapan Berkas.",
    },
    {
      no: "02",
      tag: "Modul Klub",
      title: "Time Trial & Master Target",
      desc: "Pencatatan waktu sesi latihan otomatis mengunci Personal Best (PB) dan membandingkan dengan target limit.",
      outputs: "Grafik Progres Kecepatan, Kebutuhan Time Trial, & Pembaruan PB Otomatis.",
    },
    {
      no: "03",
      tag: "Modul Klub",
      title: "Raport Evaluasi Resmi",
      desc: "Pelatih mengisi form evaluasi berkala, sistem menggabungkan data teknik, fisik, kehadiran, dan indeks kecepatan menjadi raport siap cetak.",
      outputs: "Form Input Nilai 5 aspek teknik (Bebas, Dada, Punggung, Kupu-kupu, Start/Turn/Underwater), hitung BMI otomatis, persentase kehadiran & predikat sikap, catatan pelatih, serta Lembar Cetak Raport Evaluasi Resmi.",
    },
    {
      no: "04",
      tag: "Modul Klub",
      title: "Coach, Payroll & Buku Kas",
      desc: "Data lisensi pelatih, absensi sesi melatih, slip gaji bulanan, hingga mutasi kas klub saling terhubung.",
      outputs: "Slip Gaji Pelatih, Jurnal Pengeluaran Kas Klub, & Audit Log Aktivitas Admin.",
    },
    {
      no: "05",
      tag: "Hub Sync",
      title: "Sinkronisasi End-to-End",
      desc: "Biodata atlet & PB Time Trial langsung siap dipakai mendaftar kejuaraan di portal ClickCore Hub.",
      outputs: "Pendaftaran Lomba Kolektif 1-Klik & Pembaruan Rekor Resmi Kejuaraan.",
    },
  ],
};

export const DEFAULT_CLUB_PORTALS_TESTI: ClubPortalsTestimonialsConfig = {
  portals_badge: "3 Portal Peran Internal Klub",
  portals_title: "Satu Data untuk Admin, Coach & Atlet/Orang Tua",
  portals_subtitle: "Pilih peran di bawah untuk meninjau cakupan akses internal masing-masing di dalam klub, lalu konsultasikan kebutuhan klub Anda via WhatsApp.",
  roles: [
    {
      key: "admin",
      label: "Admin Klub",
      panel_badge: "Portal Internal Pengelola & Admin Klub",
      panel_title: "Admin & Pengurus Klub Renang",
      panel_desc: "Mengendalikan database atlet, verifikasi dokumen legalitas, payroll pelatih, buku kas, hingga pengelolaan landing page publik klub secara internal.",
      bullets: [
        "Master Atlet, pengelompokan KU I-V otomatis, serta verifikasi dokumen Akte, KK, dan Paspor.",
        "Dashboard Analitik Performa Atlet, monitoring Kebutuhan Time Trial, dan pembaruan Master Target Waktu klub.",
        "Manajemen Data Coach, Payroll Slip terhubung ke Buku Kas, CMS Landing Page, dan Audit Log keamanan.",
      ],
    },
    {
      key: "coach",
      label: "Pelatih (Coach)",
      panel_badge: "Portal Lapangan & Evaluasi Pelatih",
      panel_title: "Head Coach & Pelatih Kelompok",
      panel_desc: "Fokus pada pencatatan waktu time trial di tepi kolam, absensi latihan, dan pengisian raport teknik 4 gaya atlet.",
      bullets: [
        "Input hasil Time Trial langsung dari smartphone dan pantau gap terhadap target limit klub.",
        "Isi form evaluasi teknik, antropometri (BMI), kehadiran, dan catatan perkembangan atlet.",
        "Akses jadwal sesi melatih dan riwayat slip honorarium pelatih.",
      ],
    },
    {
      key: "parent",
      label: "Atlet & Orang Tua",
      panel_badge: "Portal Transparansi Wali Murid & Atlet",
      panel_title: "Atlet & Orang Tua / Wali Murid",
      panel_desc: "Memantau jadwal latihan, perkembangan catatan waktu PB, dan mengunduh raport evaluasi resmi klub secara transparan.",
      bullets: [
        "Melihat jadwal latihan mingguan dan riwayat kehadiran anak di kolam.",
        "Memantau grafik peningkatan waktu Personal Best (PB) di setiap nomor gaya.",
        "Mengunduh Lembar Raport Evaluasi Resmi berlogo klub setiap periode.",
      ],
    },
  ],
  testi_badge: "Cerita Penerapan di Klub",
  testi_title: "Dipercaya Head Coach & Pengelola Klub untuk Pembinaan Harian",
  testi_subtitle: "Lihat dampak nyata dari pencatatan Time Trial, raport resmi, hingga sinkronisasi kas pelatih di operasional klub sehari-hari.",
  testimonials: [
    {
      tag: "Evaluasi & Raport Atlet",
      quote: "Dulu rekap stopwatch Time Trial anak-anak dan penyusunan raport akhir semester selalu memakan waktu seminggu sendiri. Di ClickCore Club, pelatih input nilai sekali dan raport resmi langsung siap dibagikan ke wali murid.",
      author: "Raditya Pratama, S.Or. · Head Coach MASC Swim Academy",
    },
    {
      tag: "Sinkronisasi End-to-End",
      quote: "Biodata atlet dan PB Time Trial otomatis tersambung dari latihan harian ke pendaftaran lomba. Ditambah sinkronisasi Payroll Coach dan Buku Kas, pekerjaan admin klub jadi jauh lebih ringan.",
      author: "Nadia Kirana, M.Pd. · Koordinator Pembinaan Jakarta Aquatic Club",
    },
  ],
};

export const DEFAULT_CLUB_PRICING: ClubPricingConfig = {
  badge: "Skema Penawaran & Paket Fitur ClickCore Club",
  title: "Pilih Paket Sesuai Skala Atlet & Cabang Klub Anda",
  subtitle: "Mulai dari hitungan per atlet untuk klub rintisan, paket flat untuk akademi berkembang, hingga arsitektur multi-branch.",
  starter_price_per_athlete: 15000,
  starter_title: "ClickCore Club · Starter",
  starter_badge: "Maks. 25 Atlet",
  starter_desc: "Bayar hanya sesuai jumlah atlet aktif yang dibina.",
  starter_features: [
    "Kapasitas 1-25 Atlet · 1 Admin & Maks. 2 Coach",
    "Master Atlet, KU I-V Otomatis & Verifikasi Berkas",
    "Pencatatan Time Trial & Pembanding Target Klub",
    "Sinkronisasi PB ke Hub (Tanpa Portal Wali)",
  ],
  pro_price_label: "Rp 700rb",
  pro_title: "ClickCore Club · Pro",
  pro_badge: "Rekomendasi Akademi",
  pro_desc: "Cocok untuk klub & akademi aktif yang butuh raport resmi orang tua, payroll pelatih, buku kas, dan landing page Club Associate.",
  pro_features: [
    "Hingga 100 Atlet & Multi-Coach (1 Cabang Utama)",
    "Portal Wali: Jadwal Latihan, Materi & Akses Raport A4",
    "Coach Payroll Slip & Buku Kas Terintegrasi + Koreksi",
    "Landing Page Club Associate + CMS Mandiri & Audit Log",
  ],
  ent_title: "ClickCore Club · Enterprise",
  ent_badge: "Multi-Kolam & Branch",
  ent_desc: "Dirancang untuk klub besar atau jaringan akademi dengan banyak lokasi kolam dan manajemen multi-branch dalam satu pusat kendali.",
  ent_features: [
    "Atlet & Pelatih Tanpa Batas (Unlimited)",
    "Mendukung Multi-Kolam & Multi-Branch Club",
    "Konsolidasi Kas, Payroll & Rekor PB Lintas Cabang",
    "White-Label Landing Page & Dukungan Event Internal",
  ],
  matrix_title: "Rincian Fitur Setiap Paket Klub",
  matrix_rows: [
    { modul: "Skema Penawaran", starter: "Rp 15.000 / atlet / bln", pro: "Rp 700.000 / klub / bln", enterprise: "On Discussion (Custom)" },
    { modul: "Kapasitas Atlet Aktif", starter: "Maksimal 25 Atlet", pro: "Hingga 100 Atlet", enterprise: "Tanpa Batas (Unlimited)" },
    { modul: "Struktur Kolam & Cabang", starter: "1 Lokasi Kolam", pro: "1 Cabang Klub (Multi-Grup)", enterprise: "Multi-Kolam & Multi-Branch Club" },
    { modul: "Kapasitas Pelatih & Admin", starter: "1 Admin · Maks. 2 Coach", pro: "Multi-Coach & Admin (1 Cabang)", enterprise: "Multi-Admin & Staff Lintas Cabang" },
    { modul: "Master Atlet, KU I-V & Verifikasi Akte/KK", starter: "Termasuk", pro: "Termasuk", enterprise: "Termasuk + Audit Pusat" },
    { modul: "Time Trial & Pembanding Target Klub", starter: "Termasuk (Pencatatan Dasar)", pro: "Termasuk + Kebutuhan TT Otomatis", enterprise: "Termasuk + Konsolidasi Lintas Cabang" },
    { modul: "Sinkronisasi Biodata & PB ke ClickCore Hub", starter: "Otomatis", pro: "Otomatis + Pendaftaran Kolektif", enterprise: "Otomatis + Dukungan Event Internal" },
    { modul: "Portal Orang Tua / Wali & Atlet", starter: "— (Khusus Admin & Coach)", pro: "Jadwal Latihan, Materi & Akses Raport", enterprise: "Portal Wali Penuh Lintas Cabang" },
    { modul: "Input Nilai & Cetak Raport Resmi (A4)", starter: "—", pro: "Termasuk (Kop Klub & BMI)", enterprise: "Termasuk + Custom per Cabang" },
    { modul: "Coach Payroll Slip & Buku Kas Klub", starter: "—", pro: "Termasuk (Terintegrasi)", enterprise: "Termasuk + Konsolidasi Keuangan Pusat" },
    { modul: "Halaman Landing Page (Club Associate)", starter: "Profil Dasar di Club Community", pro: "Landing Page Klub + CMS Mandiri", enterprise: "Custom Domain / White-Label Portal" },
  ],
};

export const DEFAULT_CLUB_FAQS: ClubFaqItem[] = [
  {
    q: "Modul manajemen klub apa saja yang sudah tersedia di ClickCore Club?",
    a: "Seluruh operasional internal klub tersedia dalam satu sistem: Master Atlet & Jadwal Latihan, Verifikasi Akte/KK/Paspor, Dashboard Analitik & Kebutuhan Time Trial, Master Target Waktu, Form Input & Cetak Raport Evaluasi Resmi, Data Coach & Payroll Slip, Buku Kas Klub, CMS Landing Page, dan Audit Log.",
  },
  {
    q: "Apa yang dimaksud dengan Biodata Atlet & PB Time Trial Otomatis Tersambung?",
    a: "Setiap biodata atlet dan catatan Personal Best (PB) yang tercatat pada pembinaan harian di ClickCore Club otomatis terbaca saat klub mendaftarkan atletnya ke kejuaraan di portal ClickCore Hub tanpa ketik ulang.",
  },
  {
    q: "Bagaimana keamanan data internal klub di ClickCore Club?",
    a: "Setiap klub memiliki isolasi data multi-tenant tersendiri, kontrol akses berbasis role (Admin, Coach, Bendahara), serta Audit Log yang merekam aktivitas penting.",
  },
  {
    q: "Bagaimana proses onboarding jika klub kami ingin mulai menggunakan ClickCore Club?",
    a: "Klik Konsultasi via WhatsApp atau ajukan pendaftaran dari portal ClickCore Hub. Tim kami akan menyiapkan subdomain `{klub}.clickcore.id`, import data atlet dari Excel, dan training singkat untuk pelatih.",
  },
];
