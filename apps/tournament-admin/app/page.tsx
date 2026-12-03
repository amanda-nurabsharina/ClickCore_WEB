"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

export default function TournamentDashboardPage() {
  const [meetsCount, setMeetsCount] = useState(0);
  const [eventsCount, setEventsCount] = useState(0);
  const [regsCount, setRegsCount] = useState(0);

  useEffect(() => {
    apiFetch<unknown[]>("/api/v1/tournament/meets").then((r) => setMeetsCount(r.data?.length || 0));
    apiFetch<unknown[]>("/api/v1/tournament/events").then((r) => setEventsCount(r.data?.length || 0));
    apiFetch<unknown[]>("/api/v1/tournament/registrations").then((r) => setRegsCount(r.data?.length || 0));
  }, []);

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 800 }}>Dashboard Turnamen</h1>
      <p style={{ margin: "0 0 24px", color: "#64748b", fontSize: 14 }}>
        Kelola kejuaraan, verifikasi pendaftaran, buku acara, hasil lomba, dan publikasi ke ClickCore Hub.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
        {[
          { label: "Total Turnamen", val: meetsCount, href: "/meets" },
          { label: "Total Nomor Lomba", val: eventsCount, href: "/events" },
          { label: "Total Pendaftaran", val: regsCount, href: "/registrations" },
        ].map((c) => (
          <Link key={c.label} href={c.href} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "1.25rem", textDecoration: "none", color: "#0f172a" }}>
            <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{c.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>{c.val}</div>
          </Link>
        ))}
      </div>
    </TournamentShell>
  );
}
