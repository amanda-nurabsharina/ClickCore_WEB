"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Tx {
  id: number;
  transaction_type: "IN" | "OUT";
  category: string;
  amount: number;
  transaction_date: string;
  title: string;
  coach_payroll_id?: number;
}

export default function FinancePage() {
  const [summary, setSummary] = useState({ total_in: 0, total_out: 0, balance: 0 });
  const [txs, setTxs] = useState<Tx[]>([]);
  const [form, setForm] = useState({
    transaction_type: "IN" as "IN" | "OUT",
    category: "Iuran Bulanan",
    amount: 0,
    transaction_date: new Date().toISOString().slice(0, 10),
    title: "",
  });

  const load = useCallback(async () => {
    const [sRes, tRes] = await Promise.all([
      apiFetch<typeof summary>("/api/v1/club/finance/summary"),
      apiFetch<Tx[]>("/api/v1/club/finance/transactions"),
    ]);
    if (sRes.data) setSummary(sRes.data);
    setTxs(tRes.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function createTx(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/api/v1/club/finance/transactions", { method: "POST", body: JSON.stringify(form) });
    setForm({ ...form, title: "", amount: 0 });
    load();
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Buku Kas &amp; Keuangan Klub</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: 12, color: "#64748b" }}>Kas Masuk</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#059669" }}>Rp {summary.total_in.toLocaleString("id-ID")}</div>
        </div>
        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: 12, color: "#64748b" }}>Kas Keluar</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#dc2626" }}>Rp {summary.total_out.toLocaleString("id-ID")}</div>
        </div>
        <div style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: 12, color: "#64748b" }}>Saldo</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>Rp {summary.balance.toLocaleString("id-ID")}</div>
        </div>
      </div>

      <form onSubmit={createTx} style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "#fff", padding: 14, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 16 }}>
        <select value={form.transaction_type} onChange={(e) => setForm({ ...form, transaction_type: e.target.value as "IN" | "OUT" })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }}>
          <option value="IN">Kas Masuk (IN)</option>
          <option value="OUT">Kas Keluar (OUT)</option>
        </select>
        <input required placeholder="Judul transaksi" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
        <input required placeholder="Kategori" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <input required type="number" placeholder="Nominal" value={form.amount || ""} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1", width: 130 }} />
        <input required type="date" value={form.transaction_date} onChange={(e) => setForm({ ...form, transaction_date: e.target.value })} style={{ padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" }} />
        <button type="submit" style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Simpan</button>
      </form>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>Tanggal</th>
              <th style={{ padding: 10 }}>Tipe</th>
              <th style={{ padding: 10 }}>Judul</th>
              <th style={{ padding: 10 }}>Kategori</th>
              <th style={{ padding: 10 }}>Nominal</th>
            </tr>
          </thead>
          <tbody>
            {txs.map((t) => (
              <tr key={t.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10 }}>{t.transaction_date}</td>
                <td style={{ padding: 10, fontWeight: 700, color: t.transaction_type === "IN" ? "#059669" : "#dc2626" }}>{t.transaction_type}</td>
                <td style={{ padding: 10 }}>{t.title} {t.coach_payroll_id ? "🔒" : ""}</td>
                <td style={{ padding: 10 }}>{t.category}</td>
                <td style={{ padding: 10 }}>Rp {t.amount.toLocaleString("id-ID")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ClubShell>
  );
}
