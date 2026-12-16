"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell, NavItem } from "@clickcore/ui";
import { apiFetch } from "@clickcore/api-client";
import { Award, CreditCard, FileText, Globe, LayoutDashboard, Rocket, Settings, Timer, Trophy, UserCheck, Users, Wallet } from "lucide-react";

const CLUB_NAV: NavItem[] = [
  { group: "UTAMA", href: "/", label: "Dashboard Klub", icon: <LayoutDashboard size={16} /> },
  { group: "UTAMA", href: "/onboarding", label: "Wizard Onboarding", icon: <Rocket size={16} /> },
  { group: "KLUB & TIME TRIAL", href: "/members", label: "Anggota & Import", icon: <Users size={16} /> },
  { group: "KLUB & TIME TRIAL", href: "/coaches", label: "Pelatih & Payroll", icon: <UserCheck size={16} /> },
  { group: "KLUB & TIME TRIAL", href: "/time-trials", label: "Time Trial", icon: <Timer size={16} /> },
  { group: "KLUB & TIME TRIAL", href: "/reports", label: "Raport Atlet", icon: <Award size={16} /> },
  { group: "KLUB & TIME TRIAL", href: "/tournaments", label: "Team Entry Turnamen", icon: <Trophy size={16} /> },
  { group: "KEUANGAN", href: "/finance", label: "Buku Kas & Keuangan", icon: <Wallet size={16} /> },
  { group: "WEBSITE KLUB", href: "/cms", label: "CMS Landing Page", icon: <Globe size={16} /> },
  { group: "PENGATURAN", href: "/settings", label: "Role & User", icon: <Settings size={16} /> },
  { group: "PENGATURAN", href: "/billing", label: "Langganan & Tagihan", icon: <CreditCard size={16} /> },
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
