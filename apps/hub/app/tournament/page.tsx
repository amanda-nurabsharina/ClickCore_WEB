import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export default function TournamentProductPage() {
  return (
    <HubLayout>
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "4rem 2rem" }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>SAAS MEET MANAGEMENT KEJUARAAN</div>
        <h1 style={{ fontSize: 36, fontWeight: 900, margin: "8px 0 14px" }}>ClickCore Turnamen</h1>
        <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.7 }}>
          Kelola kejuaraan renang tingkat klub, kota, provinsi, hingga nasional: setup nomor lomba, pendaftaran online &amp; team entry dari klub, verifikasi bayar, buku acara otomatis, input hasil lomba real-time, e-sertifikat, dan publikasi otomatis ke ranking ClickCore Hub.
        </p>
        <div style={{ marginTop: 24 }}>
          <Link href="/pricing" style={{ padding: "12px 22px", borderRadius: 10, background: "#0284c7", color: "#fff", textDecoration: "none", fontWeight: 700 }}>
            Lihat Paket Penyelenggara
          </Link>
        </div>
      </section>
    </HubLayout>
  );
}
