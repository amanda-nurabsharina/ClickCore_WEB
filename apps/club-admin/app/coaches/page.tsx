"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Coach { id: number; name: string; role_title: string; phone?: string; hourly_rate: number; }
interface Payroll { id: number; coach_id: number; period_title: string; total_amount: number; status: string; }

export default function CoachesPage() {
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [payrolls, setPayrolls] = useState<Payroll[]>([]);
  const [coachForm, setCoachForm] = useState({ name: "", role_title: "Pelatih Utama", phone: "", hourly_rate: 100000 });
  const [payForm, setPayForm] = useState({ coach_id: 0, period_title: "Desember 2026", base_salary: 2500000, total_hours: 10, hourly_rate: 100000 });

  const load = useCallback(async () => {
    const [cRes, pRes] = await Promise.all([
      apiFetch<Coach[]>("/api/v1/club/coaches"),
      apiFetch<Payroll[]>("/api/v1/club/payrolls"),
    ]);
    setCoaches(cRes.data || []);
    setPayrolls(pRes.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function saveCoach(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/api/v1/club/coaches", { method: "POST", body: JSON.stringify(coachForm) });
    setCoachForm({ name: "", role_title: "Pelatih Utama", phone: "", hourly_rate: 100000 });
    load();
  }

  async function createPayroll(e: React.FormEvent) {
    e.preventDefault();
    if (!payForm.coach_id) return;
    await apiFetch("/api/v1/club/payrolls", { method: "POST", body: JSON.stringify(payForm) });
    load();
  }

  async function payNow(id: number) {
    await apiFetch(`/api/v1/club/payrolls/${id}/pay`, { method: "POST" });
    load();
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Pelatih &amp; Payroll</h1>

      <form onSubmit={saveCoach} style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "#fff", padding: 14, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 16 }}>
        <input required placeholder="Nama Pelatih" value={coachForm.name} onChange={(e) => setCoachForm({ ...coachForm, name: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <input required placeholder="Jabatan" value={coachForm.role_title} onChange={(e) => setCoachForm({ ...coachForm, role_title: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <input placeholder="No HP" value={coachForm.phone} onChange={(e) => setCoachForm({ ...coachForm, phone: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <input type="number" placeholder="Tarif/Jam" value={coachForm.hourly_rate} onChange={(e) => setCoachForm({ ...coachForm, hourly_rate: Number(e.target.value) })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", width: 120 }} />
        <button type="submit" style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>+ Pelatih</button>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 16 }}>Daftar Pelatih</h2>
          {coaches.map((c) => (
            <div key={c.id} style={{ padding: "8px 0", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>{c.name}</strong>
                <div style={{ fontSize: 12, color: "#64748b" }}>{c.role_title} · Rp {c.hourly_rate.toLocaleString("id-ID")}/jam</div>
              </div>
              <button onClick={() => setPayForm({ ...payForm, coach_id: c.id, hourly_rate: c.hourly_rate })} style={{ fontSize: 12, color: "#0284c7", background: "none", border: "none", cursor: "pointer" }}>
                Buat Slip
              </button>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 16 }}>Payroll Pelatih</h2>
          <form onSubmit={createPayroll} style={{ display: "grid", gap: 8, marginBottom: 14 }}>
            <select value={payForm.coach_id} onChange={(e) => setPayForm({ ...payForm, coach_id: Number(e.target.value) })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
              <option value={0}>Pilih Pelatih...</option>
              {coaches.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input placeholder="Periode" value={payForm.period_title} onChange={(e) => setPayForm({ ...payForm, period_title: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
            <input type="number" placeholder="Gaji Pokok" value={payForm.base_salary} onChange={(e) => setPayForm({ ...payForm, base_salary: Number(e.target.value) })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
            <button type="submit" style={{ padding: 8, borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Buat Draft Payroll</button>
          </form>

          {payrolls.map((p) => (
            <div key={p.id} style={{ padding: "8px 0", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong>{p.period_title}</strong> — Rp {p.total_amount.toLocaleString("id-ID")}
                <div style={{ fontSize: 12, color: p.status === "PAID" ? "#059669" : "#d97706" }}>{p.status}</div>
              </div>
              {p.status === "DRAFT" && (
                <button onClick={() => payNow(p.id)} style={{ padding: "6px 10px", borderRadius: 6, border: "none", background: "#059669", color: "#fff", fontSize: 12, cursor: "pointer" }}>
                  Bayar &amp; Catat Kas
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </ClubShell>
  );
}
