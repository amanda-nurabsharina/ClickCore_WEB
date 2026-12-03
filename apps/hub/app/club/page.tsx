import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export default function ClubProductPage() {
  return (
    <HubLayout>
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "4rem 2rem" }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>SAAS MANAJEMEN KLUB RENANG</div>
        <h1 style={{ fontSize: 36, fontWeight: 900, margin: "8px 0 14px" }}>ClickCore Club</h1>
        <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.7 }}>
          Dirancang khusus untuk klub renang dan akademi akuatik: database atlet, time trial internal, raport evaluasi berkala, jadwal &amp; payroll pelatih, buku kas, serta website profil klub otomatis di subdomain <code>{"{klub}.clickcore.id"}</code>.
        </p>
        <div style={{ marginTop: 24 }}>
          <Link href="/pricing" style={{ padding: "12px 22px", borderRadius: 10, background: "#0284c7", color: "#fff", textDecoration: "none", fontWeight: 700 }}>
            Lihat Paket &amp; Harga
          </Link>
        </div>
      </section>
    </HubLayout>
  );
}
