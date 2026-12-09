"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell, NavItem } from "@clickcore/ui";
import { apiFetch } from "@clickcore/api-client";

const CLUB_NAV: NavItem[] = [
  { group: "UTAMA", href: "/", label: "Dashboard Klub" },
  { group: "UTAMA", href: "/onboarding", label: "Wizard Onboarding" },
  { group: "KLUB & TIME TRIAL", href: "/members", label: "Anggota & Import" },
  { group: "KLUB & TIME TRIAL", href: "/coaches", label: "Pelatih & Payroll" },
  { group: "KLUB & TIME TRIAL", href: "/time-trials", label: "Time Trial" },
  { group: "KLUB & TIME TRIAL", href: "/reports", label: "Raport Atlet" },
  { group: "KLUB & TIME TRIAL", href: "/tournaments", label: "Team Entry Turnamen" },
  { group: "KEUANGAN", href: "/finance", label: "Buku Kas & Keuangan" },
  { group: "WEBSITE KLUB", href: "/cms", label: "CMS Landing Page" },
  { group: "PENGATURAN", href: "/settings", label: "Role & User" },
  { group: "PENGATURAN", href: "/billing", label: "Langganan & Tagihan" },
];

export interface MePayload {
  user: { id: number; full_name: string; email: string };
  claims: { tid?: number; tenant_id?: number; tslug?: string; role?: string };
}

export function ClubShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [me, setMe] = useState<MePayload | null>(null);

  useEffect(() => {
    apiFetch<MePayload>("/api/v1/auth/me").then((res) => {
      const tenantId = res.data?.claims?.tid ?? res.data?.claims?.tenant_id;
      if (!res.success || !res.data || !tenantId) {
        router.push("/login");
        return;
      }
      setMe(res.data);
    });
  }, [router]);

  async function handleLogout() {
    await apiFetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <AdminShell
      brand="CLICKCORE CLUB"
      subtitle="Portal Manajemen Klub"
      tenantName={me?.claims?.tslug ? `${me.claims.tslug.toUpperCase()} Club` : undefined}
      navItems={CLUB_NAV}
      onLogout={handleLogout}
    >
      {children}
    </AdminShell>
  );
}
