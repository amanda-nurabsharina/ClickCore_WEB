"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell, NavItem } from "@clickcore/ui";
import { apiFetch } from "@clickcore/api-client";
import { CheckSquare, CreditCard, ExternalLink, Globe, Home, Layers, LayoutDashboard, Palette } from "lucide-react";

const CONSOLE_NAV: NavItem[] = [
  { group: "UTAMA", href: "/", label: "Dashboard & Tenant", icon: <LayoutDashboard size={16} /> },
  { group: "CLICKCORE HUB", href: "/public-cms", label: "CMS Beranda Publik", icon: <Home size={16} /> },
  { group: "CLICKCORE HUB", href: "/hub-cms", label: "CMS Produk Hub", icon: <Palette size={16} /> },
  { group: "CLICKCORE HUB", href: "/club-product-cms", label: "CMS Produk Club", icon: <Layers size={16} /> },
  { group: "CLICKCORE HUB", href: "/approvals", label: "Approval Turnamen", icon: <CheckSquare size={16} /> },
  { group: "PLATFORM & INFRASTRUKTUR", href: "/domains", label: "Domain & Subdomain", icon: <Globe size={16} /> },
  { group: "PLATFORM & INFRASTRUKTUR", href: "/billing", label: "Langganan & Billing", icon: <CreditCard size={16} /> },
];

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [adminName, setAdminName] = useState<string>("Platform Admin");

  useEffect(() => {
    apiFetch<{ user?: { full_name?: string }; claims?: { is_admin?: boolean } }>("/api/v1/auth/me").then((res) => {
      if (!res.success || !res.data?.claims?.is_admin) {
        router.push("/login");
        return;
      }
      if (res.data.user?.full_name) {
        setAdminName(res.data.user.full_name);
      }
    });
  }, [router]);

  async function handleLogout() {
    await apiFetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <AdminShell
      brand="CLICKCORE CONSOLE"
      subtitle="Internal Hub & Platform"
      tenantName={adminName}
      navItems={CONSOLE_NAV}
      onLogout={handleLogout}
      footerAction={
        <a
          href={process.env.NEXT_PUBLIC_HUB_URL || "http://localhost:3000"}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "8px 12px",
            borderRadius: 9,
            border: "1px solid #bae6fd",
            background: "#f0f9ff",
            color: "#0284c7",
            fontSize: 12.5,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          <ExternalLink size={14} />
          <span>Buka ClickCore Hub</span>
        </a>
      }
    >
      {children}
    </AdminShell>
  );
}
