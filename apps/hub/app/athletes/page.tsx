"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { HubLayout } from "@/components/HubLayout";

interface Athlete {
  id: number;
  public_slug: string;
  full_name: string;
  gender: string;
  birth_year?: number;
  province?: string;
}

export default function AthletesSearchPage() {
  const [q, setQ] = useState("");
  const [list, setList] = useState<Athlete[]>([]);

  useEffect(() => {
    const query = q ? `?q=${encodeURIComponent(q)}` : "";
    apiFetch<Athlete[]>(`/api/v1/public/hub/athletes${query}`).then((r) => setList(r.data || []));
  }, [q]);

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8 }}>Database Atlet Renang</h1>
        <p style={{ color: "#64748b", marginBottom: 20 }}>Cari profil atlet, catatan waktu terbaik (Best Time), dan riwayat kejuaraan.</p>

        <input
          placeholder="Cari nama atlet..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ width: "100%", maxWidth: 420, padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", marginBottom: 20 }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {list.map((a) => (
            <Link key={a.id} href={`/athletes/${a.public_slug}`} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, textDecoration: "none", color: "#0f172a" }}>
              <strong style={{ fontSize: 16 }}>{a.full_name}</strong>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                {a.gender} · {a.birth_year ? `Lahir ${a.birth_year}` : "KU"} · {a.province || "Indonesia"}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </HubLayout>
  );
}
