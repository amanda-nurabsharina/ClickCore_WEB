"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@clickcore/api-client";

interface Invoice {
  id: number;
  invoice_number: string;
  amount_idr: number;
  status: string;
  sender_bank_owner?: string;
  payment_proof_url?: string;
  tenant?: { name: string; slug: string };
  plan?: { name: string; product: string };
}

export default function ConsoleBillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const res = await apiFetch<Invoice[]>("/api/v1/console/billing/invoices");
    setInvoices(res.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function approve(id: number) {
    const res = await apiFetch(`/api/v1/console/billing/invoices/${id}/approve`, { method: "POST" });
    if (res.success) {
      setMsg("Pembayaran dikonfirmasi & langganan tenant diaktifkan.");
      load();
    }
  }

  async function reject(id: number) {
    const res = await apiFetch(`/api/v1/console/billing/invoices/${id}/reject`, {
      method: "POST",
      body: JSON.stringify({ notes: "Bukti transfer tidak valid." }),
    });
    if (res.success) {
      setMsg("Invoice ditolak.");
      load();
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Konfirmasi Pembayaran SaaS (Manual)</h1>
          <Link href="/" style={{ color: "#0284c7", textDecoration: "none", fontWeight: 700 }}>← Kembali ke Console</Link>
        </div>

        {msg && <div style={{ marginBottom: 14, padding: 10, background: "#dcfce7", color: "#166534", borderRadius: 8 }}>{msg}</div>}

        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left", color: "#475569" }}>
                <th style={{ padding: 12 }}>Invoice</th>
                <th style={{ padding: 12 }}>Tenant</th>
                <th style={{ padding: 12 }}>Paket</th>
                <th style={{ padding: 12 }}>Nominal</th>
                <th style={{ padding: 12 }}>Pengirim</th>
                <th style={{ padding: 12 }}>Status</th>
                <th style={{ padding: 12 }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <td style={{ padding: 12, fontWeight: 700 }}>{inv.invoice_number}</td>
                  <td style={{ padding: 12 }}>{inv.tenant?.name || "-"}</td>
                  <td style={{ padding: 12 }}>{inv.plan?.name || "-"}</td>
                  <td style={{ padding: 12 }}>Rp {inv.amount_idr.toLocaleString("id-ID")}</td>
                  <td style={{ padding: 12 }}>{inv.sender_bank_owner || "-"}</td>
                  <td style={{ padding: 12, fontWeight: 700 }}>{inv.status}</td>
                  <td style={{ padding: 12, display: "flex", gap: 6 }}>
                    {inv.status === "pending_verification" && (
                      <>
                        <button onClick={() => approve(inv.id)} style={{ padding: "5px 10px", borderRadius: 6, border: "none", background: "#059669", color: "#fff", fontSize: 12, cursor: "pointer" }}>Approve</button>
                        <button onClick={() => reject(inv.id)} style={{ padding: "5px 10px", borderRadius: 6, border: "none", background: "#dc2626", color: "#fff", fontSize: 12, cursor: "pointer" }}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
