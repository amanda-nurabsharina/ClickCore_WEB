"use client";

import { useState } from "react";
import { Award, Building2, ExternalLink, GraduationCap, Image as ImageIcon, Layers, Menu as MenuIcon, MessageSquareQuote, Settings } from "lucide-react";
import { ClubShell } from "@/components/ClubShell";
import { SettingsManager } from "@/components/cms/SettingsManager";
import { BannerManager } from "@/components/cms/BannerManager";
import { AchievementManager, FacilityManager, MenuManager, ProgramManager, TestimonialManager } from "@/components/cms/ContentManagers";
import { SectionOrderManager } from "@/components/cms/SectionOrderManager";

type CmsTab = "settings" | "banners" | "menus" | "programs" | "facilities" | "achievements" | "testimonials" | "sections";

const TABS: Array<{ id: CmsTab; label: string; icon: any }> = [
  { id: "settings", label: "Pengaturan Umum", icon: Settings },
  { id: "banners", label: "Hero & Banner", icon: ImageIcon },
  { id: "menus", label: "Menu Navigasi", icon: MenuIcon },
  { id: "programs", label: "Program Latihan", icon: GraduationCap },
  { id: "facilities", label: "Fasilitas Klub", icon: Building2 },
  { id: "achievements", label: "Prestasi", icon: Award },
  { id: "testimonials", label: "Testimoni", icon: MessageSquareQuote },
  { id: "sections", label: "Urutan Section", icon: Layers },
];

export default function ClubCmsPage() {
  const [activeTab, setActiveTab] = useState<CmsTab>("settings");
  const [toast, setToast] = useState<{ msg: string; isErr?: boolean } | null>(null);

  function notify(msg: string, isErr = false) {
    setToast({ msg, isErr });
    setTimeout(() => setToast(null), 4000);
  }

  return (
    <ClubShell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>CMS Landing Page Klub</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
            Atur tampilan website publik klub Anda: branding, hero banner, program, fasilitas, prestasi, testimoni, dan urutan section.
          </p>
        </div>
        <a
          href="http://localhost:3002"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 14px",
            borderRadius: 10,
            border: "1px solid #cbd5e1",
            background: "#ffffff",
            color: "#0284c7",
            textDecoration: "none",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          <ExternalLink size={14} />
          <span>Lihat Landing Page</span>
        </a>
      </div>

      {toast && (
        <div
          style={{
            marginBottom: 16,
            padding: "10px 14px",
            borderRadius: 10,
            background: toast.isErr ? "#fef2f2" : "#ecfdf5",
            border: `1px solid ${toast.isErr ? "#fecaca" : "#a7f3d0"}`,
            color: toast.isErr ? "#dc2626" : "#065f46",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          {toast.msg}
        </div>
      )}

      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          padding: 6,
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 14,
          marginBottom: 20,
        }}
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "0.55rem 0.95rem",
                borderRadius: 10,
                border: "none",
                background: active ? "#0284c7" : "transparent",
                color: active ? "#ffffff" : "#475569",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <Icon size={15} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "settings" && <SettingsManager onNotify={notify} />}
      {activeTab === "banners" && <BannerManager onNotify={notify} />}
      {activeTab === "menus" && <MenuManager onNotify={notify} />}
      {activeTab === "programs" && <ProgramManager onNotify={notify} />}
      {activeTab === "facilities" && <FacilityManager onNotify={notify} />}
      {activeTab === "achievements" && <AchievementManager onNotify={notify} />}
      {activeTab === "testimonials" && <TestimonialManager onNotify={notify} />}
      {activeTab === "sections" && <SectionOrderManager onNotify={notify} />}
    </ClubShell>
  );
}
