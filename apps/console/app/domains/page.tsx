"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@clickcore/api-client";

interface ClubDomainRow {
  tenant_id: number;
  name: string;
  type: string;
  slug: string;
  status: string;
  host: string;
}

interface DomainConfigPayload {
  club_base_domain: string;
  wildcard_pattern: string;
  reserved_slugs: string[];
  clubs: ClubDomainRow[];
}

export default function ConsoleDomainsPage() {
  const router = useRouter();
  const [baseDomain, setBaseDomain] = useState("clickcore.id");
  const [syncExisting, setSyncExisting] = useState(true);
  const [reserved, setReserved] = useState<string[]>([]);
  const [clubs, setClubs] = useState<ClubDomainRow[]>([]);
  const [slugEdits, setSlugEdits] = useState<Record<number, string>>({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    const res = await apiFetch<DomainConfigPayload>("/api/v1/console/domains/config");
    if (!res.success) {
      router.push("/login");
      return;
    }
    if (res.data) {
      setBaseDomain(res.data.club_base_domain);
      setReserved(res.data.reserved_slugs || []);
      setClubs(res.data.clubs || []);
      const map: Record<number, string> = {};
      for (const c of res.data.clubs || []) {
        map[c.tenant_id] = c.slug;
      }
      setSlugEdits(map);
    }
  }, [router]);

  useEffect(() => { load(); }, [load]);

  async function saveBaseDomain(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setErr("");
    const res = await apiFetch<{ club_base_domain: string; synced_tenants: number }>(
      "/api/v1/console/domains/config",
      {
        method: "PUT",
        body: JSON.stringify({ club_base_domain: baseDomain, sync_existing: syncExisting }),
      }
    );
    if (!res.success) {
      setErr(res.message || "Gagal menyimpan base domain.");
      return;
    }
    setMsg(
      `Domain utama diset ke *.${res.data?.club_base_domain}` +
        (syncExisting ? ` (${res.data?.synced_tenants} tenant disinkronkan).` : ".")
    );
    load();
  }

  async function saveSubdomain(tenantId: number) {
    setMsg("");
    setErr("");
    const slug = slugEdits[tenantId];
    const res = await apiFetch<ClubDomainRow>(`/api/v1/console/tenants/${tenantId}/subdomain`, {
      method: "PUT",
      body: JSON.stringify({ slug }),
    });
    if (!res.success) {
      setErr(res.message || "Gagal update subdomain.");
      return;
    }
    setMsg(`Subdomain ${res.data?.name} diperbarui menjadi ${res.data?.host}`);
    load();
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>CLICKCORE CONSOLE · DOMAIN &amp; BRANDING</div>
            <h1 style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 800 }}>Setup Subdomain Klub (*.{baseDomain})</h1>
          </div>
          <Link href="/" style={{ color: "#0284c7", textDecoration: "none", fontWeight: 700 }}>← Kembali ke Console</Link>
        </div>

        {msg && <div style={{ marginBottom: 14, padding: 10, background: "#dcfce7", color: "#166534", borderRadius: 8 }}>{msg}</div>}
        {err && <div style={{ marginBottom: 14, padding: 10, background: "#fef2f2", color: "#dc2626", borderRadius: 8 }}>{err}</div>}

        <form onSubmit={saveBaseDomain} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, marginBottom: 22 }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 17 }}>Domain Utama Wildcard</h2>
          <p style={{ margin: "0 0 14px", fontSize: 13, color: "#64748b" }}>
            Semua klub yang subscribe otomatis memakai subdomain <code>{"{slug}."}{baseDomain}</code> sebagai identitas resmi ClickCore.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <input
              required
              value={baseDomain}
              onChange={(e) => setBaseDomain(e.target.value)}
              placeholder="clickcore.id"
              style={{ padding: 10, borderRadius: 8, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", minWidth: 240 }}
            />
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#475569", cursor: "pointer" }}>
              <input type="checkbox" checked={syncExisting} onChange={(e) => setSyncExisting(e.target.checked)} />
              Sinkronkan semua subdomain tenant yang sudah ada
            </label>
            <button type="submit" style={{ padding: "10px 18px", borderRadius: 8, border: "none", background: "#0284c7", color: "#ffffff", fontWeight: 700, cursor: "pointer" }}>
              Simpan Domain Utama
            </button>
          </div>
          {reserved.length > 0 && (
            <div style={{ marginTop: 12, fontSize: 12, color: "#64748b" }}>
              <strong>Reserved slugs:</strong> {reserved.sort().join(", ")}
            </div>
          )}
        </form>

        <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left", color: "#475569" }}>
                <th style={{ padding: 12 }}>Klub / Tenant</th>
                <th style={{ padding: 12 }}>Status</th>
                <th style={{ padding: 12 }}>Slug Subdomain</th>
                <th style={{ padding: 12 }}>URL Publik</th>
                <th style={{ padding: 12 }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {clubs.map((c) => (
                <tr key={c.tenant_id} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <td style={{ padding: 12, fontWeight: 700 }}>
                    {c.name}
                    <div style={{ fontSize: 11, color: "#64748b", fontWeight: 400 }}>{c.type.toUpperCase()}</div>
                  </td>
                  <td style={{ padding: 12 }}>{c.status}</td>
                  <td style={{ padding: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <input
                        value={slugEdits[c.tenant_id] ?? c.slug}
                        onChange={(e) => setSlugEdits({ ...slugEdits, [c.tenant_id]: e.target.value.toLowerCase() })}
                        style={{ padding: "6px 8px", borderRadius: 6, background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", width: 130 }}
                      />
                      <span style={{ color: "#64748b", fontSize: 12 }}>.{baseDomain}</span>
                    </div>
                  </td>
                  <td style={{ padding: 12, color: "#0284c7", fontSize: 13 }}>
                    <a href={`https://${c.host}`} target="_blank" rel="noreferrer" style={{ color: "#0284c7", textDecoration: "none" }}>
                      {c.host}
                    </a>
                  </td>
                  <td style={{ padding: 12 }}>
                    <button onClick={() => saveSubdomain(c.tenant_id)} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: "#059669", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                      Update Subdomain
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
