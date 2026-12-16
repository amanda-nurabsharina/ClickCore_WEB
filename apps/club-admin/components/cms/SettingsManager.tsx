"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { Globe, Mail, MapPin, MessageSquare, Phone, Save, Settings, Share2, Upload } from "lucide-react";
import {
  cmsCard,
  cmsHeaderCard,
  cmsIconBadge,
  cmsInput,
  cmsLabel,
  cmsPrimaryBtn,
  cmsSectionTitle,
} from "./cmsStyles";

interface SitePayload {
  app_name: string;
  app_tagline: string;
  logo_url: string;
  wa_number: string;
  default_wa_template: string;
  footer_description: string;
  footer_text: string;
  email: string;
  address: string;
  social_json?: {
    instagram_url?: string;
    youtube_url?: string;
    tiktok_url?: string;
    facebook_url?: string;
  };
}

export function SettingsManager({ onNotify }: { onNotify: (msg: string, isErr?: boolean) => void }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [appName, setAppName] = useState("");
  const [appTagline, setAppTagline] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [waNumber, setWaNumber] = useState("");
  const [defaultWaTemplate, setDefaultWaTemplate] = useState(
    "Halo Admin, saya ingin menanyakan informasi program latihan dan pendaftaran trial."
  );
  const [footerDescription, setFooterDescription] = useState("");
  const [footerText, setFooterText] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");

  useEffect(() => {
    setLoading(true);
    apiFetch<SitePayload>("/api/v1/cms/site")
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data;
          setAppName(d.app_name || "");
          setAppTagline(d.app_tagline || "");
          setLogoUrl(d.logo_url || "");
          setWaNumber(d.wa_number || "");
          if (d.default_wa_template) setDefaultWaTemplate(d.default_wa_template);
          setFooterDescription(d.footer_description || "");
          setFooterText(d.footer_text || "");
          setEmail(d.email || "");
          setAddress(d.address || "");
          const soc = d.social_json || {};
          setInstagramUrl(soc.instagram_url || "");
          setYoutubeUrl(soc.youtube_url || "");
          setTiktokUrl(soc.tiktok_url || "");
          setFacebookUrl(soc.facebook_url || "");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  function handleLogoFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setLogoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await apiFetch("/api/v1/cms/site", {
      method: "POST",
      body: JSON.stringify({
        app_name: appName,
        app_tagline: appTagline,
        logo_url: logoUrl,
        wa_number: waNumber,
        default_wa_template: defaultWaTemplate,
        footer_description: footerDescription,
        footer_text: footerText,
        email,
        address,
        social_json: {
          instagram_url: instagramUrl,
          youtube_url: youtubeUrl,
          tiktok_url: tiktokUrl,
          facebook_url: facebookUrl,
        },
      }),
    });
    setSaving(false);
    if (res.success) {
      onNotify("Pengaturan Umum website klub berhasil disimpan!");
    } else {
      onNotify(res.message || "Gagal menyimpan pengaturan umum.", true);
    }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}>
            <Settings size={22} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Pengaturan Umum (General Settings)</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>
              Atur Logo, Nama Klub/Aplikasi, Tagline Header, Nomor WhatsApp, Media Sosial &amp; Footer.
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div style={{ ...cmsCard, textAlign: "center", color: "#64748b", fontSize: 13 }}>
          Memuat pengaturan umum...
        </div>
      ) : (
        <form onSubmit={handleSave} style={{ ...cmsCard, display: "grid", gap: 22 }}>
          <div>
            <h3 style={cmsSectionTitle}>
              <Globe size={15} /> 1. Identitas Branding &amp; Header Logo
            </h3>
            <div
              style={{
                padding: 16,
                borderRadius: 12,
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                display: "flex",
                alignItems: "center",
                gap: 16,
                flexWrap: "wrap",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 14,
                  background: "#0f172a",
                  border: "1px solid #cbd5e1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo Klub" style={{ width: "100%", height: "100%", objectFit: "contain", padding: 6 }} />
                ) : (
                  <span style={{ fontSize: 10, fontWeight: 800, color: "#38bdf8" }}>NO LOGO</span>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 220, display: "grid", gap: 8 }}>
                <label style={cmsLabel}>URL Logo atau Unggah Gambar (Dipakai di Header &amp; Footer)</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <input
                    placeholder="https://... atau unggah file logo"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    style={{ ...cmsInput, flex: 1, minWidth: 200 }}
                  />
                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "0.6rem 0.9rem",
                      borderRadius: 10,
                      background: "#0284c7",
                      color: "#fff",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    <Upload size={14} />
                    <span>Pilih Berkas</span>
                    <input type="file" accept="image/*" onChange={handleLogoFile} style={{ display: "none" }} />
                  </label>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
              <div>
                <label style={cmsLabel}>Nama Klub / Aplikasi</label>
                <input
                  required
                  placeholder="Contoh: MASC Swim Club"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  style={cmsInput}
                />
              </div>
              <div>
                <label style={cmsLabel}>Tagline / Subtitle Header</label>
                <input
                  placeholder="Contoh: Akademi Renang Prestasi"
                  value={appTagline}
                  onChange={(e) => setAppTagline(e.target.value)}
                  style={cmsInput}
                />
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 18 }}>
            <h3 style={cmsSectionTitle}>
              <Phone size={15} /> 2. Kontak Resmi &amp; WhatsApp Admin
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
              <div>
                <label style={cmsLabel}>Nomor WhatsApp (Format 628...)</label>
                <input
                  placeholder="6281234567890"
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  style={cmsInput}
                />
              </div>
              <div>
                <label style={cmsLabel}>
                  <Mail size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  Email Resmi Klub
                </label>
                <input
                  type="email"
                  placeholder="admin@klub.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={cmsInput}
                />
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <label style={cmsLabel}>
                <MessageSquare size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                Template Pesan WhatsApp Default
              </label>
              <textarea
                rows={2}
                value={defaultWaTemplate}
                onChange={(e) => setDefaultWaTemplate(e.target.value)}
                style={cmsInput}
              />
            </div>
            <div style={{ marginTop: 12 }}>
              <label style={cmsLabel}>
                <MapPin size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                Alamat Kolam / Sekretariat
              </label>
              <input
                placeholder="Jl. Stadion Akuatik No. 1..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={cmsInput}
              />
            </div>
          </div>

          <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 18 }}>
            <h3 style={cmsSectionTitle}>
              <Share2 size={15} /> 3. Media Sosial &amp; Footer Website
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
              <div>
                <label style={cmsLabel}>Instagram URL</label>
                <input placeholder="https://instagram.com/..." value={instagramUrl} onChange={(e) => setInstagramUrl(e.target.value)} style={cmsInput} />
              </div>
              <div>
                <label style={cmsLabel}>YouTube URL</label>
                <input placeholder="https://youtube.com/..." value={youtubeUrl} onChange={(e) => setYoutubeUrl(e.target.value)} style={cmsInput} />
              </div>
              <div>
                <label style={cmsLabel}>TikTok URL</label>
                <input placeholder="https://tiktok.com/..." value={tiktokUrl} onChange={(e) => setTiktokUrl(e.target.value)} style={cmsInput} />
              </div>
              <div>
                <label style={cmsLabel}>Facebook URL</label>
                <input placeholder="https://facebook.com/..." value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} style={cmsInput} />
              </div>
            </div>
            <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
              <div>
                <label style={cmsLabel}>Deskripsi Singkat Footer</label>
                <textarea
                  rows={2}
                  placeholder="Membangun Karakter, Mengasah Teknik, Mencetak Juara Renang Masa Depan"
                  value={footerDescription}
                  onChange={(e) => setFooterDescription(e.target.value)}
                  style={cmsInput}
                />
              </div>
              <div>
                <label style={cmsLabel}>Teks Copyright Footer</label>
                <input
                  placeholder="© 2026 Klub Renang. All rights reserved."
                  value={footerText}
                  onChange={(e) => setFooterText(e.target.value)}
                  style={cmsInput}
                />
              </div>
            </div>
          </div>

          <div>
            <button type="submit" disabled={saving} style={cmsPrimaryBtn}>
              <Save size={16} />
              <span>{saving ? "Menyimpan..." : "Simpan Pengaturan Umum"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
