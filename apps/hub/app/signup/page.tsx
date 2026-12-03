"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { HubLayout } from "@/components/HubLayout";

interface Plan {
  id: number;
  code: string;
  name: string;
  product: "club" | "tournament";
  price_idr: number;
  billing_cycle: string;
}

export default function SignupPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [form, setForm] = useState({
    type: "club" as "club" | "organizer",
    plan_code: "club_starter",
    name: "",
    slug: "",
    city: "",
    admin_name: "",
    admin_email: "",
    admin_password: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiFetch<Plan[]>("/api/v1/public/hub/plans").then((r) => {
      if (r.data) setPlans(r.data);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setLoading(true);
    try {
      const res = await apiFetch("/api/v1/public/signup", {
        method: "POST",
        body: JSON.stringify(form),
      });
      if (!res.success) {
        setErr(res.message || "Pendaftaran gagal.");
        return;
      }
      setMsg(
        `Akun ${form.name} berhasil dibuat dengan Trial 14 Hari! Silakan login di ${
          form.type === "club" ? "club.clickcore.id" : "event.clickcore.id"
        }.`
      );
    } catch {
      setErr("Gagal terhubung ke ClickCore API.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <HubLayout>
      <section style={{ maxWidth: 560, margin: "0 auto", padding: "3.5rem 2rem" }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#0284c7" }}>MULAI TRIAL GRATIS 14 HARI</div>
        <h1 style={{ fontSize: 30, fontWeight: 900, margin: "6px 0 8px" }}>Daftar Organisasi Baru</h1>
        <p style={{ color: "#64748b", marginBottom: 24 }}>
          Aktifkan ClickCore Club atau ClickCore Turnamen secara instan tanpa kartu kredit.
        </p>

        {err && <div style={{ background: "#fee2e2", color: "#991b1b", padding: 12, borderRadius: 8, marginBottom: 14 }}>{err}</div>}
        {msg && <div style={{ background: "#dcfce7", color: "#166534", padding: 12, borderRadius: 8, marginBottom: 14 }}>{msg}</div>}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, border: "1px solid #e2e8f0", borderRadius: 14, padding: 22 }}>
          <select
            value={form.type}
            onChange={(e) => {
              const t = e.target.value as "club" | "organizer";
              setForm({ ...form, type: t, plan_code: t === "club" ? "club_starter" : "meet_single" });
            }}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
          >
            <option value="club">Klub Renang (ClickCore Club)</option>
            <option value="organizer">Penyelenggara Turnamen (ClickCore)</option>
          </select>

          <select
            value={form.plan_code}
            onChange={(e) => setForm({ ...form, plan_code: e.target.value })}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
          >
            {plans
              .filter((p) => (form.type === "club" ? p.product === "club" : p.product === "tournament"))
              .map((p) => (
                <option key={p.code} value={p.code}>
                  {p.name} — Rp {p.price_idr.toLocaleString("id-ID")} / {p.billing_cycle}
                </option>
              ))}
          </select>

          <input required placeholder="Nama Klub / Organizer" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input required placeholder="Slug Subdomain (mis. garudaswim)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase() })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Kota" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input required placeholder="Nama Lengkap Admin" value={form.admin_name} onChange={(e) => setForm({ ...form, admin_name: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input required type="email" placeholder="Email Admin" value={form.admin_email} onChange={(e) => setForm({ ...form, admin_email: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input required type="password" placeholder="Password Admin" value={form.admin_password} onChange={(e) => setForm({ ...form, admin_password: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />

          <button type="submit" disabled={loading} style={{ padding: 12, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            {loading ? "Memproses..." : "Mulai Trial 14 Hari"}
          </button>
        </form>
      </section>
    </HubLayout>
  );
}
