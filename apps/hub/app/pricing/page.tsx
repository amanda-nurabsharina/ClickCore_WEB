import Link from "next/link";
import { HubLayout } from "@/components/HubLayout";

export default function PricingPage() {
  const plans = [
    { name: "Club Starter", target: "Klub Rintisan", features: ["Hingga 50 member aktif", "Landing page subdomain", "Time trial & raport atlet", "500 WA broadcast/bln"] },
    { name: "Club Pro", target: "Klub Profesional", features: ["Member unlimited", "Subdomain + Custom domain", "Payroll pelatih & buku kas", "Team entry ke turnamen Hub"] },
    { name: "Meet Per-Event", target: "Panitia Kejuaraan", features: ["1 event di ClickCore Hub", "Hingga 500 peserta", "Buku acara & live scoreboard SSE", "E-sertifikat otomatis"] },
    { name: "Organizer Pro", target: "Pengcab / EO Rutin", features: ["Event unlimited", "Peserta unlimited", "Sinkronisasi ranking & rekor Hub", "20.000 WA broadcast/bln"] },
  ];

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "4rem 2rem" }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, marginBottom: 8 }}>Paket Langganan ClickCore</h1>
        <p style={{ color: "#64748b", marginBottom: 28 }}>Pilih paket sesuai kebutuhan klub atau penyelenggara kejuaraan Anda.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {plans.map((p) => (
            <div key={p.name} style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: 22 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>{p.target}</div>
              <h2 style={{ margin: "6px 0 14px", fontSize: 20 }}>{p.name}</h2>
              <ul style={{ paddingLeft: 18, color: "#475569", fontSize: 14, lineHeight: 1.8 }}>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Link href="/signup" style={{ display: "inline-block", marginTop: 12, padding: "8px 14px", borderRadius: 8, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                Mulai Trial 14 Hari
              </Link>
            </div>
          ))}
        </div>
      </section>
    </HubLayout>
  );
}
