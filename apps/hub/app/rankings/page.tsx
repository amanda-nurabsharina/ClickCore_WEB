"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { formatMSToTime } from "@clickcore/swim-utils";
import { HubLayout } from "@/components/HubLayout";

interface RankRow {
  athlete_id: number;
  public_slug: string;
  full_name: string;
  birth_year?: number;
  club_name?: string;
  age_group: string;
  time_ms: number;
  wa_points: number;
  swum_at: string;
}

export default function RankingsPage() {
  const [eventKey, setEventKey] = useState("50M_FREESTYLE");
  const [poolLength, setPoolLength] = useState("50M");
  const [gender, setGender] = useState("PUTRA");
  const [rows, setRows] = useState<RankRow[]>([]);

  useEffect(() => {
    apiFetch<RankRow[]>(
      `/api/v1/public/hub/rankings?event_key=${eventKey}&pool_length=${poolLength}&gender=${gender}`
    ).then((r) => setRows(r.data || []));
  }, [eventKey, poolLength, gender]);

  return (
    <HubLayout>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 8 }}>Ranking Nasional &amp; Daerah</h1>
        <p style={{ color: "#64748b", marginBottom: 20 }}>Kolam 25M (SCM) dan 50M (LCM) dipisahkan sesuai standar kompetisi.</p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          <select value={eventKey} onChange={(e) => setEventKey(e.target.value)} style={{ padding: 9, borderRadius: 8, border: "1px solid #cbd5e1" }}>
            <option value="50M_FREESTYLE">50m Gaya Bebas</option>
            <option value="100M_FREESTYLE">100m Gaya Bebas</option>
            <option value="50M_BREASTSTROKE">50m Gaya Dada</option>
            <option value="50M_BACKSTROKE">50m Gaya Punggung</option>
            <option value="50M_BUTTERFLY">50m Gaya Kupu-kupu</option>
          </select>
          <select value={poolLength} onChange={(e) => setPoolLength(e.target.value)} style={{ padding: 9, borderRadius: 8, border: "1px solid #cbd5e1" }}>
            <option value="50M">50M (LCM)</option>
            <option value="25M">25M (SCM)</option>
          </select>
          <select value={gender} onChange={(e) => setGender(e.target.value)} style={{ padding: 9, borderRadius: 8, border: "1px solid #cbd5e1" }}>
            <option value="PUTRA">PUTRA</option>
            <option value="PUTRI">PUTRI</option>
          </select>
        </div>

        <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                <th style={{ padding: 10 }}>Rank</th>
                <th style={{ padding: 10 }}>Atlet</th>
                <th style={{ padding: 10 }}>Tahun</th>
                <th style={{ padding: 10 }}>Klub</th>
                <th style={{ padding: 10 }}>KU</th>
                <th style={{ padding: 10 }}>Waktu</th>
                <th style={{ padding: 10 }}>WA Points</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.athlete_id} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <td style={{ padding: 10, fontWeight: 800 }}>#{idx + 1}</td>
                  <td style={{ padding: 10 }}>
                    <Link href={`/athletes/${r.public_slug}`} style={{ color: "#0284c7", fontWeight: 700, textDecoration: "none" }}>
                      {r.full_name}
                    </Link>
                  </td>
                  <td style={{ padding: 10 }}>{r.birth_year || "-"}</td>
                  <td style={{ padding: 10 }}>{r.club_name || "-"}</td>
                  <td style={{ padding: 10 }}>{r.age_group}</td>
                  <td style={{ padding: 10, fontWeight: 800 }}>{formatMSToTime(r.time_ms)}</td>
                  <td style={{ padding: 10 }}>{r.wa_points || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </HubLayout>
  );
}
