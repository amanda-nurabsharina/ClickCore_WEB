"use client";

import { useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";
import { HubLayout } from "@/components/HubLayout";

export default function KemitraanAtletPage() {
  const [form, setForm] = useState({
    full_name: "",
    gender: "PUTRA",
    birth_date: "",
    province: "",
  });
  const [createdSlug, setCreatedSlug] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setCreatedSlug("");
    setLoading(true);
    try {
      const res = await apiFetch<{ public_slug: string }>("/api/v1/public/hub/athletes/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      if (!res.success || !res.data?.public_slug) {
        setErr(res.message || "Pendaftaran gagal.");
        return;
      }
      setCreatedSlug(res.data.public_slug);
      setForm({ full_name: "", gender: "PUTRA", birth_date: "", province: "" });
    } catch {
      setErr("Gagal terhubung ke ClickCore API.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <HubLayout>
      <section style={{ maxWidth: 680, margin: "0 auto", padding: "3.5rem 1.5rem" }}>
        <span style={{ display: "inline-block", padding: "5px 12px", borderRadius: 999, background: "#ffedd5", color: "#ea580c", fontSize: 12, fontWeight: 700 }}>
          ATLET ASSOCIATE
        </span>
        <h1 style={{ fontSize: 34, fontWeight: 900, margin: "12px 0 10px" }}>Kemitraan Atlet Mandiri</h1>
        <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.65, marginBottom: 24 }}>
          Untuk perenang independen/pelajar yang belum tergabung di klub mitra: buat profil resmi di ClickCore Hub untuk melacak Best Time, poin World Aquatics, dan riwayat lomba.
        </p>

        {err && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", padding: 12, borderRadius: 10, marginBottom: 14 }}>{err}</div>}
        {createdSlug && (
          <div style={{ background: "#dcfce7", border: "1px solid #86efac", color: "#166534", padding: 14, borderRadius: 10, marginBottom: 16 }}>
            Profil Atlet Associate berhasil dibuat!{" "}
            <Link href={`/athletes/${createdSlug}`} style={{ fontWeight: 800, color: "#0284c7" }}>
              Buka Profil Atlet →
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 24, display: "grid", gap: 12 }}>
          <input required placeholder="Nama Lengkap Atlet" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #cbd5e1" }}>
            <option value="PUTRA">PUTRA</option>
            <option value="PUTRI">PUTRI</option>
          </select>
          <input type="date" placeholder="Tanggal Lahir" value={form.birth_date} onChange={(e) => setForm({ ...form, birth_date: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <input placeholder="Provinsi / Kota Asal (mis. Banten)" value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value })} style={{ padding: 11, borderRadius: 8, border: "1px solid #cbd5e1" }} />
          <button type="submit" disabled={loading} style={{ padding: 12, borderRadius: 999, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            {loading ? "Memproses..." : "Daftarkan Profil Atlet Associate"}
          </button>
        </form>
      </section>
    </HubLayout>
  );
}
