"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Member {
  id: number;
  member_number: string;
  full_name: string;
  gender: string;
  birth_date?: string;
  phone?: string;
  status: string;
}

export default function ClubMembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ member_number: "", full_name: "", gender: "PUTRA", phone: "" });
  const [importMsg, setImportMsg] = useState("");

  const load = useCallback(async () => {
    const q = search ? `?q=${encodeURIComponent(search)}` : "";
    const res = await apiFetch<Member[]>(`/api/v1/club/members${q}`);
    setMembers(res.data || []);
  }, [search]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await apiFetch("/api/v1/club/members", { method: "POST", body: JSON.stringify(form) });
    if (res.success) {
      setForm({ member_number: "", full_name: "", gender: "PUTRA", phone: "" });
      load();
    }
  }

  async function handleCSVUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const rows = text
      .split(/\r?\n/)
      .slice(1)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [member_number, full_name, gender, birth_date, phone] = line.split(",").map((s) => s?.trim() || "");
        return { member_number, full_name, gender: gender || "PUTRA", birth_date: birth_date || null, phone };
      });
    const res = await apiFetch<{ inserted: number; skipped: number }>("/api/v1/club/members/import", {
      method: "POST",
      body: JSON.stringify({ members: rows }),
    });
    if (res.success && res.data) {
      setImportMsg(`Import CSV: ${res.data.inserted} berhasil, ${res.data.skipped} dilewati.`);
      load();
    }
  }

  async function handleDelete(id: number) {
    await apiFetch(`/api/v1/club/members/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <ClubShell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>Anggota Klub</h1>
        <label style={{ padding: "8px 14px", borderRadius: 8, background: "#059669", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
          Import CSV
          <input type="file" accept=".csv" onChange={handleCSVUpload} style={{ display: "none" }} />
        </label>
      </div>

      {importMsg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{importMsg}</div>}

      <form onSubmit={handleCreate} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16, background: "#fff", padding: 14, borderRadius: 10, border: "1px solid #e2e8f0" }}>
        <input required placeholder="No. Anggota (MASC-001)" value={form.member_number} onChange={(e) => setForm({ ...form, member_number: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <input required placeholder="Nama Lengkap" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
        <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value="PUTRA">PUTRA</option>
          <option value="PUTRI">PUTRI</option>
        </select>
        <input placeholder="No HP / WA" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <button type="submit" style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          + Tambah
        </button>
      </form>

      <input
        placeholder="Cari nama atau nomor anggota..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", maxWidth: 360, padding: 8, borderRadius: 8, border: "1px solid #cbd5e1", marginBottom: 12 }}
      />

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>No. Anggota</th>
              <th style={{ padding: 10 }}>Nama</th>
              <th style={{ padding: 10 }}>Gender</th>
              <th style={{ padding: 10 }}>Kontak</th>
              <th style={{ padding: 10 }}>Status</th>
              <th style={{ padding: 10 }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10, fontWeight: 700 }}>{m.member_number}</td>
                <td style={{ padding: 10 }}>{m.full_name}</td>
                <td style={{ padding: 10 }}>{m.gender}</td>
                <td style={{ padding: 10 }}>{m.phone || "-"}</td>
                <td style={{ padding: 10 }}>{m.status}</td>
                <td style={{ padding: 10 }}>
                  <button onClick={() => handleDelete(m.id)} style={{ color: "#dc2626", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ClubShell>
  );
}
