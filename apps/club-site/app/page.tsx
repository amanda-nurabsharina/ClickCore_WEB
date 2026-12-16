import { headers } from "next/headers";

export const dynamic = "force-dynamic";

interface PublicSitePayload {
  tenant: {
    id: number;
    slug: string;
    name: string;
    logo_url?: string;
    theme_json?: { primary?: string };
    city?: string;
  };
  site: {
    app_name?: string;
    app_tagline?: string;
    logo_url?: string;
    wa_number?: string;
    footer_description?: string;
    footer_text?: string;
    email?: string;
    address?: string;
  };
  sections?: Array<{
    section_code: string;
    badge_text?: string;
    title?: string;
    description?: string;
    sort_order: number;
    is_published: boolean;
    content_payload?: {
      badge_text?: string;
      title_prefix?: string;
      title_highlight?: string;
      subtitle?: string;
      features?: string[];
      cta_primary_text?: string;
      cta_primary_url?: string;
      cta_secondary_text?: string;
      cta_secondary_url?: string;
      stats?: Array<{ value: string; label: string }>;
    };
  }>;
  menus: Array<{ id: number; name: string; url: string }>;
  banners: Array<{
    id: number;
    title: string;
    badge_text?: string;
    description?: string;
    image_url?: string;
    cta_primary_text?: string;
    cta_primary_url?: string;
  }>;
  programs: Array<{
    id: number;
    category: string;
    title: string;
    age_badge?: string;
    price?: string;
    description?: string;
  }>;
  coaches: Array<{
    id: number;
    name: string;
    role_title: string;
    license_badge?: string;
    experience?: string;
  }>;
  facilities: Array<{
    id: number;
    title: string;
    tag_text?: string;
    specs_text?: string;
    description?: string;
  }>;
  achievements: Array<{
    id: number;
    title: string;
    year: string;
    medal_type: string;
    event_name?: string;
    winner_name?: string;
  }>;
  testimonials: Array<{
    id: number;
    name: string;
    role_title: string;
    content: string;
    rating: number;
  }>;
}

async function fetchClubSite(host: string): Promise<PublicSitePayload | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  try {
    const res = await fetch(`${apiUrl}/api/v1/public/site/data`, {
      headers: { "X-Tenant-Host": host },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.success ? json.data : null;
  } catch {
    return null;
  }
}

export default async function ClubSitePage({
  searchParams,
}: {
  searchParams?: Promise<{ club?: string }>;
}) {
  const sp = searchParams ? await searchParams : undefined;
  const hdrs = await headers();
  let host = hdrs.get("x-tenant-host") || hdrs.get("host") || "";
  if (sp?.club) {
    host = `${sp.club}.clickcore.id`;
  } else if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
    host = "masc.clickcore.id";
  }
  const data = await fetchClubSite(host);

  if (!data) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#f8fafc",
          color: "#0f172a",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7", marginBottom: 8 }}>
            CLICKCORE CLUB SITE
          </div>
          <h1 style={{ margin: "0 0 8px", fontSize: 26 }}>Website Klub Belum Terdaftar</h1>
          <p style={{ color: "#64748b", maxWidth: 460 }}>
            Domain <code>{host || "(unknown)"}</code> belum terhubung ke klub aktif di platform ClickCore.
          </p>
        </div>
      </main>
    );
  }

  const primary = data.tenant.theme_json?.primary || "#0284c7";
  const clubName = data.site?.app_name || data.tenant.name;
  const hero = data.banners?.[0];
  const heroSec = data.sections?.find((s) => s.section_code === "hero");
  const heroCfg = heroSec?.content_payload;
  const waLink = data.site?.wa_number ? `https://wa.me/${data.site.wa_number.replace(/[^0-9]/g, "")}` : "#kontak";
  const isSectionVisible = (code: string) => {
    const found = data.sections?.find((s) => s.section_code === code);
    return found ? found.is_published : true;
  };
  const sectionTitle = (code: string, fallback: string) =>
    data.sections?.find((s) => s.section_code === code)?.title || fallback;

  return (
    <div style={{ fontFamily: "var(--font-jakarta), system-ui, -apple-system, sans-serif", color: "#0f172a", background: "#ffffff" }}>
      {/* HEADER */}
      <header style={{ borderBottom: "1px solid #e2e8f0", padding: "1rem 2rem", position: "sticky", top: 0, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", zIndex: 20 }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {(data.site?.logo_url || data.tenant.logo_url) && (
              <img src={data.site?.logo_url || data.tenant.logo_url} alt={clubName} style={{ width: 40, height: 40, borderRadius: 10, objectFit: "contain", background: "#f8fafc", border: "1px solid #e2e8f0" }} />
            )}
            <div>
              <strong style={{ fontSize: 18, color: primary }}>{clubName}</strong>
              {data.site?.app_tagline && <div style={{ fontSize: 12, color: "#64748b" }}>{data.site.app_tagline}</div>}
            </div>
          </div>
          <nav style={{ display: "flex", gap: 20, alignItems: "center", fontSize: 14 }}>
            {data.menus?.map((m) => (
              <a key={m.id} href={m.url} style={{ color: "#334155", textDecoration: "none", fontWeight: 600 }}>
                {m.name}
              </a>
            ))}
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              style={{ padding: "8px 16px", borderRadius: 8, background: primary, color: "#fff", textDecoration: "none", fontWeight: 700 }}
            >
              Daftar Trial
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      {isSectionVisible("hero") && (
        <section style={{ background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)", color: "#0f172a", padding: "4.5rem 2rem", borderBottom: "1px solid #bae6fd" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: hero?.image_url ? "1.15fr 0.85fr" : "1fr", gap: 32, alignItems: "center" }}>
            <div>
              <span style={{ display: "inline-block", fontSize: 12, fontWeight: 800, color: primary, marginBottom: 10 }}>
                {heroCfg?.badge_text || hero?.badge_text || "KLUB RENANG RESMI"}
              </span>
              <h1 style={{ fontSize: 40, fontWeight: 900, margin: "0 0 14px", maxWidth: 720, lineHeight: 1.15 }}>
                {heroCfg?.title_prefix ? `${heroCfg.title_prefix} ${heroCfg.title_highlight || ""}`.trim() : hero?.title || `Selamat Datang di ${clubName}`}
              </h1>
              <p style={{ fontSize: 16.5, color: "#334155", maxWidth: 620, lineHeight: 1.6, margin: "0 0 20px" }}>
                {heroCfg?.subtitle || hero?.description || "Membentuk teknik renang yang tepat, disiplin latihan, dan prestasi kejuaraan sejak usia dini."}
              </p>
              {heroCfg?.features && heroCfg.features.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8, marginBottom: 22 }}>
                  {heroCfg.features.map((f, i) => (
                    <div key={i} style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>✓ {f}</div>
                  ))}
                </div>
              )}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href={heroCfg?.cta_primary_url || hero?.cta_primary_url || waLink}
                  style={{ display: "inline-block", padding: "12px 24px", borderRadius: 10, background: primary, color: "#fff", textDecoration: "none", fontWeight: 700 }}
                >
                  {heroCfg?.cta_primary_text || hero?.cta_primary_text || "Hubungi Kami via WhatsApp"}
                </a>
                {heroCfg?.cta_secondary_text && (
                  <a
                    href={heroCfg.cta_secondary_url || "#program"}
                    style={{ display: "inline-block", padding: "12px 24px", borderRadius: 10, background: "#fff", border: "1px solid #cbd5e1", color: "#0f172a", textDecoration: "none", fontWeight: 700 }}
                  >
                    {heroCfg.cta_secondary_text}
                  </a>
                )}
              </div>
              {heroCfg?.stats && heroCfg.stats.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 12, marginTop: 28 }}>
                  {heroCfg.stats.map((st, i) => (
                    <div key={i} style={{ background: "rgba(255,255,255,0.85)", border: "1px solid #bae6fd", borderRadius: 12, padding: "12px 14px" }}>
                      <div style={{ fontSize: 22, fontWeight: 900, color: primary }}>{st.value}</div>
                      <div style={{ fontSize: 12, color: "#475569", fontWeight: 600 }}>{st.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {hero?.image_url && (
              <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid #bae6fd", boxShadow: "0 12px 30px rgba(2,132,199,0.14)", background: "#fff" }}>
                <img src={hero.image_url} alt={hero.title} style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* PROGRAMS */}
      {isSectionVisible("programs") && data.programs?.length > 0 && (
        <section id="program" style={{ padding: "4rem 2rem", maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 20 }}>{sectionTitle("programs", "Program Pelatihan")}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {data.programs.map((p) => (
              <div key={p.id} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: primary }}>{p.category} · {p.age_badge}</div>
                <h3 style={{ margin: "6px 0 8px", fontSize: 18 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.5 }}>{p.description}</p>
                {p.price && <div style={{ fontWeight: 800, marginTop: 10, color: primary }}>{p.price}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* COACHES */}
      {isSectionVisible("coaches") && data.coaches?.length > 0 && (
        <section id="pelatih" style={{ background: "#f8fafc", padding: "4rem 2rem" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto" }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 20 }}>{sectionTitle("coaches", "Tim Pelatih")}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              {data.coaches.map((c) => (
                <div key={c.id} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 18 }}>
                  <h3 style={{ margin: "0 0 4px", fontSize: 17 }}>{c.name}</h3>
                  <div style={{ fontSize: 13, fontWeight: 700, color: primary }}>{c.role_title}</div>
                  {c.license_badge && <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>{c.license_badge}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FACILITIES */}
      {isSectionVisible("facilities") && data.facilities?.length > 0 && (
        <section id="fasilitas" style={{ padding: "4rem 2rem", maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 20 }}>{sectionTitle("facilities", "Fasilitas Klub")}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {data.facilities.map((f) => (
              <div key={f.id} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 20 }}>
                {f.tag_text && <div style={{ fontSize: 11, fontWeight: 700, color: primary }}>{f.tag_text}</div>}
                <h3 style={{ margin: "6px 0 6px", fontSize: 18 }}>{f.title}</h3>
                {f.specs_text && <div style={{ fontSize: 13, fontWeight: 700, color: "#334155", marginBottom: 6 }}>{f.specs_text}</div>}
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.5, margin: 0 }}>{f.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ACHIEVEMENTS & TESTIMONIALS */}
      {((isSectionVisible("achievements") && data.achievements?.length > 0) || (isSectionVisible("testimonials") && data.testimonials?.length > 0)) && (
        <section id="prestasi" style={{ padding: "4rem 2rem", maxWidth: 1120, margin: "0 auto" }}>
          {isSectionVisible("achievements") && data.achievements?.length > 0 && (
            <>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>{sectionTitle("achievements", "Rekam Jejak Prestasi")}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginBottom: 40 }}>
                {data.achievements.map((a) => (
                  <div key={a.id} style={{ border: "1px solid #e2e8f0", borderRadius: 10, padding: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: primary }}>{a.year} · {a.medal_type.toUpperCase()}</div>
                    <div style={{ fontWeight: 700, marginTop: 4 }}>{a.title}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{a.winner_name || a.event_name}</div>
                  </div>
                ))}
              </div>
            </>
          )}
          {isSectionVisible("testimonials") && data.testimonials?.length > 0 && (
            <>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>{sectionTitle("testimonials", "Testimoni")}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
                {data.testimonials.map((t) => (
                  <div key={t.id} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 16 }}>
                    <p style={{ margin: "0 0 10px", fontSize: 14, color: "#334155" }}>&ldquo;{t.content}&rdquo;</p>
                    <strong style={{ fontSize: 13 }}>{t.name}</strong>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{t.role_title}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* FOOTER */}
      <footer id="kontak" style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", color: "#64748b", padding: "3rem 2rem", fontSize: 13 }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <strong style={{ color: "#0f172a", fontSize: 16 }}>{clubName}</strong>
            <p style={{ maxWidth: 420 }}>{data.site?.footer_description || "Klub Renang Resmi"}</p>
            <div>{data.site?.address}</div>
            <div>{data.site?.email}</div>
          </div>
          <div style={{ alignSelf: "flex-end" }}>{data.site?.footer_text || "Powered by ClickCore"}</div>
        </div>
      </footer>
    </div>
  );
}
