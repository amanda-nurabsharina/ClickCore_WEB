"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell, NavItem } from "@clickcore/ui";
import { apiFetch } from "@clickcore/api-client";
import { Award, ClipboardList, FileSpreadsheet, Globe, LayoutDashboard, ListChecks, Trophy } from "lucide-react";

const TOURNAMENT_NAV: NavItem[] = [
  { group: "UTAMA", href: "/", label: "Dashboard Turnamen", icon: <LayoutDashboard size={16} /> },
  { group: "MANAJEMEN KEJUARAAN", href: "/meets", label: "Master Turnamen & Approval", icon: <Trophy size={16} /> },
  { group: "MANAJEMEN KEJUARAAN", href: "/events", label: "Master Nomor Lomba", icon: <ListChecks size={16} /> },
  { group: "MANAJEMEN KEJUARAAN", href: "/registrations", label: "Pendaftaran & Bayar", icon: <ClipboardList size={16} /> },
  { group: "MANAJEMEN KEJUARAAN", href: "/heatsheet", label: "Buku Acara & Heat", icon: <FileSpreadsheet size={16} /> },
  { group: "OPERASIONAL PANITIA", href: "/results", label: "Catat Hasil Lomba", icon: <Award size={16} /> },
  { group: "HUB MEET PAGE", href: "/meet-cms", label: "CMS Meet Page (Hub)", icon: <Globe size={16} /> },
];

export function TournamentShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [slug, setSlug] = useState<string | undefined>(undefined);

  useEffect(() => {
    apiFetch<{ claims: { tid?: number; tenant_id?: number; tslug?: string } }>("/api/v1/auth/me").then((res) => {
      const tenantId = res.data?.claims?.tid ?? res.data?.claims?.tenant_id;
      if (!res.success || !res.data || !tenantId) {
        router.push("/login");
        return;
      }
      setSlug(res.data?.claims?.tslug);
    });
  }, [router]);

  async function handleLogout() {
    await apiFetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <AdminShell
      brand="CLICKCORE TOURNAMENT"
      subtitle="Manajemen Kejuaraan"
      tenantName={slug ? `${slug.toUpperCase()} Organizer` : undefined}
      navItems={TOURNAMENT_NAV}
      onLogout={handleLogout}
    >
      {children}
    </AdminShell>
  );
}
