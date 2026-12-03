"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

export default function ClubDashboardPage() {
  const [membersCount, setMembersCount] = useState(0);
  const [coachesCount, setCoachesCount] = useState(0);
  const [balance, setBalance] = useState(0);
  const [sessionsCount, setSessionsCount] = useState(0);

  useEffect(() => {
    apiFetch<unknown[]>("/api/v1/club/members").then((r) => setMembersCount(r.data?.length || 0));
    apiFetch<unknown[]>("/api/v1/club/coaches").then((r) => setCoachesCount(r.data?.length || 0));
    apiFetch<{ balance: number }>("/api/v1/club/finance/summary").then((r) => setBalance(r.data?.balance || 0));
    apiFetch<unknown[]>("/api/v1/club/time-trial/sessions").then((r) => setSessionsCount(r.data?.length || 0));
  }, []);

  return (
    <ClubShell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Dashboard Klub</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>
            Ringkasan operasional klub, anggota, keuangan, dan time trial.
          </p>
        </div>
        <Link
          href="/onboarding"
          style={{ padding: "9px 14px", borderRadius: 8, background: "#0284c7", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}
        >
          Buka Wizard Onboarding
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
        {[
          { label: "Total Anggota", val: membersCount, href: "/members" },
          { label: "Total Pelatih", val: coachesCount, href: "/coaches" },
          { label: "Saldo Kas Klub", val: `Rp ${balance.toLocaleString("id-ID")}`, href: "/finance" },
          { label: "Sesi Time Trial", val: sessionsCount, href: "/time-trials" },
        ].map((card) => (
          <Link
            key={card.label}
            href={card.href}
            style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: 12,
              padding: "1.25rem",
              textDecoration: "none",
              color: "#0f172a",
            }}
          >
            <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{card.label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 6 }}>{card.val}</div>
          </Link>
        ))}
      </div>
    </ClubShell>
  );
}
