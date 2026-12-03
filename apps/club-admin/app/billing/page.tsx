"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Plan { code: string; name: string; product: string; price_idr: number; billing_cycle: string; }
interface Invoice { id: number; invoice_number: string; amount_idr: number; status: string; sender_bank_owner?: string; plan?: Plan; }

export default function ClubBillingPage() {
  const [sub, setSub] = useState<{ status?: string; trial_ends_at?: string; current_period_end?: string; plan?: Plan } | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [sender, setSender] = useState<Record<number, string>>({});
  const [proof, setProof] = useState<Record<number, string>>({});
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const [bRes, pRes] = await Promise.all([
      apiFetch<{ subscription: typeof sub; invoices: Invoice[] }>("/api/v1/core/billing"),
      apiFetch<Plan[]>("/api/v1/public/hub/plans"),
    ]);
    if (bRes.data) {
      setSub(bRes.data.subscription);
      setInvoices(bRes.data.invoices || []);
    }
    setPlans((pRes.data || []).filter((p) => p.product === "club"));
  }, []);

  useEffect(() => { load(); }, [load]);

  async function createInvoice(plan_code: string) {
    const res = await apiFetch("/api/v1/core/billing/upgrade", { method: "POST", body: JSON.stringify({ plan_code }) });
    if (res.success) {
      setMsg("Invoice dibuat. Silakan transfer dan konfirmasi di bawah.");
      load();
    }
  }

  async function confirmTransfer(invId: number) {
    const res = await apiFetch(`/api/v1/core/billing/invoices/${invId}/confirm`, {
      method: "POST",
      body: JSON.stringify({
        sender_bank_owner: sender[invId] || "",
        payment_proof_url: proof[invId] || "",
      }),
    });
    if (res.success) {
      setMsg("Bukti transfer terkirim. Menunggu verifikasi tim ClickCore di Console.");
      load();
    }
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Langganan &amp; Tagihan (Manual Transfer)</h1>
      {msg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{msg}</div>}

      <div style={{ background: "#fff", padding: 18, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 18 }}>
        <div style={{ fontSize: 12, color: "#64748b" }}>Paket Saat Ini</div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>
          {sub?.plan?.name || "Belum ada langganan"} ({sub?.status?.toUpperCase() || "-"})
        </div>
        {sub?.trial_ends_at && <div style={{ fontSize: 13, color: "#64748b" }}>Trial berakhir: {sub.trial_ends_at.slice(0, 10)}</div>}
        {sub?.current_period_end && <div style={{ fontSize: 13, color: "#059669" }}>Aktif hingga: {sub.current_period_end.slice(0, 10)}</div>}
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        {plans.map((p) => (
          <div key={p.code} style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e2e8f0", minWidth: 220 }}>
            <strong>{p.name}</strong>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#0284c7", margin: "6px 0" }}>Rp {p.price_idr.toLocaleString("id-ID")}</div>
            <button onClick={() => createInvoice(p.code)} style={{ padding: "7px 12px", borderRadius: 6, border: "none", background: "#0284c7", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              Pilih / Perpanjang Paket
            </button>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", padding: 18, borderRadius: 10, border: "1px solid #e2e8f0" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 16 }}>Riwayat Invoice</h2>
        {invoices.map((inv) => (
          <div key={inv.id} style={{ padding: "12px 0", borderTop: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{inv.invoice_number} — {inv.plan?.name}</strong>
              <span style={{ fontWeight: 700 }}>{inv.status.toUpperCase()} · Rp {inv.amount_idr.toLocaleString("id-ID")}</span>
            </div>
            {inv.status === "unpaid" && (
              <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                <input placeholder="Nama Pemilik Rekening Pengirim" value={sender[inv.id] || ""} onChange={(e) => setSender({ ...sender, [inv.id]: e.target.value })} style={{ padding: 7, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
                <input placeholder="URL Bukti Transfer (opsional)" value={proof[inv.id] || ""} onChange={(e) => setProof({ ...proof, [inv.id]: e.target.value })} style={{ padding: 7, borderRadius: 6, border: "1px solid #cbd5e1", flex: 1 }} />
                <button onClick={() => confirmTransfer(inv.id)} style={{ padding: "7px 12px", borderRadius: 6, border: "none", background: "#059669", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  Konfirmasi Transfer
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </ClubShell>
  );
}
