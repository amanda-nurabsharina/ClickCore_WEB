"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@clickcore/api-client";

interface TenantDomain {
  id: number;
  host: string;
  is_primary: boolean;
}

interface TenantEntitlement {
  id: number;
  product: "club" | "tournament";
}

interface Tenant {
  id: number;
  type: "club" | "organizer";
  slug: string;
  name: string;
  province: string;
  city: string;
  status: "trial" | "active" | "suspended" | "archived";
  domains?: TenantDomain[];
  entitlements?: TenantEntitlement[];
}

export default function ConsoleDashboardPage() {
  const router = useRouter();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    type: "club" as "club" | "organizer",
    name: "",
    slug: "",
    city: "",
    province: "",
    admin_email: "",
    admin_password: "",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [tRes, sRes] = await Promise.all([
        apiFetch<Tenant[]>("/api/v1/console/tenants"),
        apiFetch<Record<string, number>>("/api/v1/console/stats"),
      ]);
      if (!tRes.success) {
        router.push("/login");
        return;
      }
      setTenants(tRes.data || []);
      setStats(sRes.data || {});
    } catch {
      setError("Gagal memuat data Console API.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleCreateTenant(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await apiFetch<Tenant>("/api/v1/console/tenants", {
      method: "POST",
      body: JSON.stringify(form),
    });
    if (!res.success) {
      setError(res.message || "Gagal membuat tenant");
      return;
    }
    setShowCreate(false);
    setForm({
      type: "club",
      name: "",
      slug: "",
      city: "",
      province: "",
      admin_email: "",
      admin_password: "",
    });
    await loadData();
  }

  async function toggleStatus(t: Tenant) {
    const nextStatus = t.status === "suspended" ? "active" : "suspended";
    await apiFetch(`/api/v1/console/tenants/${t.id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: nextStatus }),
    });
    await loadData();
  }

  async function handleLogout() {
    await apiFetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: "2rem",
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7" }}>
              CLICKCORE CONSOLE · INTERNAL
            </div>
            <h1 style={{ margin: "4px 0 0", fontSize: 26, fontWeight: 800 }}>
              Manajemen Tenant &amp; Platform
            </h1>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link
              href="/domains"
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #cbd5e1",
                background: "#ffffff",
                color: "#334155",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Domains
            </Link>
            <Link
              href="/billing"
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #cbd5e1",
                background: "#ffffff",
                color: "#334155",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Billing
            </Link>
            <Link
              href="/hub-cms"
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #cbd5e1",
                background: "#ffffff",
                color: "#334155",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              CMS Hub
            </Link>
            <Link
              href="/approvals"
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #0284c7",
                background: "#f0f9ff",
                color: "#0284c7",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Approval Turnamen
            </Link>
            <button
              onClick={() => setShowCreate(true)}
              style={{
                padding: "10px 16px",
                borderRadius: 8,
                border: "none",
                background: "#0284c7",
                color: "#ffffff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              + Tambah Tenant
            </button>
            <button
              onClick={handleLogout}
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #fecaca",
                background: "#fef2f2",
                color: "#dc2626",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 14,
            marginBottom: "2rem",
          }}
        >
          {[
            { label: "Total Tenant", val: stats.total_tenants ?? 0 },
            { label: "Klub Aktif", val: stats.active_clubs ?? 0 },
            { label: "Organizer Aktif", val: stats.active_organizers ?? 0 },
            { label: "Total User", val: stats.total_users ?? 0 },
          ].map((c) => (
            <div
              key={c.label}
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: 12,
                padding: "1rem 1.25rem",
              }}
            >
              <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{c.label}</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{c.val}</div>
            </div>
          ))}
        </section>

        {error && (
          <div
            style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#dc2626",
              padding: "10px 14px",
              borderRadius: 8,
              marginBottom: 16,
            }}
          >
            {error}{" "}
            <Link href="/login" style={{ color: "#0284c7" }}>
              Ke halaman login
            </Link>
          </div>
        )}

        <section
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left", color: "#475569" }}>
                <th style={{ padding: "12px 16px" }}>Nama Organisasi</th>
                <th style={{ padding: "12px 16px" }}>Tipe</th>
                <th style={{ padding: "12px 16px" }}>Domain</th>
                <th style={{ padding: "12px 16px" }}>Produk</th>
                <th style={{ padding: "12px 16px" }}>Status</th>
                <th style={{ padding: "12px 16px" }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} style={{ padding: 24, textAlign: "center", color: "#64748b" }}>
                    Memuat data tenant...
                  </td>
                </tr>
              ) : tenants.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: 24, textAlign: "center", color: "#64748b" }}>
                    Belum ada tenant. Klik &ldquo;+ Tambah Tenant&rdquo; untuk memulai.
                  </td>
                </tr>
              ) : (
                tenants.map((t) => (
                  <tr key={t.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>
                      {t.name}
                      <div style={{ fontSize: 12, color: "#64748b", fontWeight: 400 }}>
                        /{t.slug} · {t.city || "-"}
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px", textTransform: "uppercase", fontSize: 12 }}>
                      {t.type}
                    </td>
                    <td style={{ padding: "12px 16px", color: "#0284c7", fontSize: 13 }}>
                      {t.domains?.map((d) => d.host).join(", ") || "-"}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 12 }}>
                      {t.entitlements?.map((e) => e.product).join(", ") || "-"}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: 999,
                          fontSize: 12,
                          fontWeight: 700,
                          background: t.status === "suspended" ? "#fee2e2" : "#dcfce7",
                          color: t.status === "suspended" ? "#991b1b" : "#166534",
                        }}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <button
                        onClick={() => toggleStatus(t)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 6,
                          border: "1px solid #cbd5e1",
                          background: "#ffffff",
                          color: "#334155",
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                      >
                        {t.status === "suspended" ? "Aktifkan" : "Suspend"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

        {showCreate && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15,23,42,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
            }}
          >
            <form
              onSubmit={handleCreateTenant}
              style={{
                width: "100%",
                maxWidth: 460,
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: 14,
                padding: "1.5rem",
              }}
            >
              <h2 style={{ margin: "0 0 16px", fontSize: 18 }}>Buat Tenant Baru</h2>
              <div style={{ display: "grid", gap: 10 }}>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value as "club" | "organizer" })
                  }
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#ffffff",
                    color: "#0f172a",
                    border: "1px solid #cbd5e1",
                  }}
                >
                  <option value="club">Club (ClickCore Club)</option>
                  <option value="organizer">Organizer (ClickCore Turnamen)</option>
                </select>
                <input
                  required
                  placeholder="Nama Organisasi (mis. MASC Swim Club)"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#ffffff",
                    color: "#0f172a",
                    border: "1px solid #cbd5e1",
                  }}
                />
                <input
                  required
                  placeholder="Slug subdomain (mis. masc)"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase() })}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#ffffff",
                    color: "#0f172a",
                    border: "1px solid #cbd5e1",
                  }}
                />
                <input
                  placeholder="Kota (mis. Tangerang)"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#ffffff",
                    color: "#0f172a",
                    border: "1px solid #cbd5e1",
                  }}
                />
                <input
                  type="email"
                  placeholder="Email Admin Tenant (opsional)"
                  value={form.admin_email}
                  onChange={(e) => setForm({ ...form, admin_email: e.target.value })}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#ffffff",
                    color: "#0f172a",
                    border: "1px solid #cbd5e1",
                  }}
                />
                <input
                  type="password"
                  placeholder="Password Admin Tenant (opsional)"
                  value={form.admin_password}
                  onChange={(e) => setForm({ ...form, admin_password: e.target.value })}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#ffffff",
                    color: "#0f172a",
                    border: "1px solid #cbd5e1",
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 16 }}>
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 8,
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#475569",
                    cursor: "pointer",
                  }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    border: "none",
                    background: "#0284c7",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
