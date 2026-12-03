"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { TournamentShell } from "@/components/TournamentShell";

interface Reg {
  id: number;
  registration_code: string;
  time_seed: string;
  payment_status: string;
  payment_proof_url?: string;
  participant?: { name: string; club: string };
  swimming_event?: { event_code: number; event_name: string };
}

export default function RegistrationsPage() {
  const [regs, setRegs] = useState<Reg[]>([]);

  const load = useCallback(async () => {
    const res = await apiFetch<Reg[]>("/api/v1/tournament/registrations");
    setRegs(res.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function verify(id: number, status: "verified" | "rejected") {
    await apiFetch(`/api/v1/tournament/registrations/${id}/verify`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
    load();
  }

  return (
    <TournamentShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Pendaftaran &amp; Verifikasi Pembayaran Manual</h1>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>Kode</th>
              <th style={{ padding: 10 }}>Atlet / Klub</th>
              <th style={{ padding: 10 }}>Nomor Lomba</th>
              <th style={{ padding: 10 }}>Seed</th>
              <th style={{ padding: 10 }}>Status Bayar</th>
              <th style={{ padding: 10 }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {regs.map((r) => (
              <tr key={r.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10, fontWeight: 700 }}>{r.registration_code}</td>
                <td style={{ padding: 10 }}>
                  {r.participant?.name || "-"}
                  <div style={{ fontSize: 12, color: "#64748b" }}>{r.participant?.club}</div>
                </td>
                <td style={{ padding: 10 }}>{r.swimming_event?.event_code} — {r.swimming_event?.event_name}</td>
                <td style={{ padding: 10 }}>{r.time_seed}</td>
                <td style={{ padding: 10, fontWeight: 700 }}>{r.payment_status}</td>
                <td style={{ padding: 10, display: "flex", gap: 6 }}>
                  <button onClick={() => verify(r.id, "verified")} style={{ padding: "5px 10px", borderRadius: 6, border: "none", background: "#059669", color: "#fff", fontSize: 12, cursor: "pointer" }}>Verify</button>
                  <button onClick={() => verify(r.id, "rejected")} style={{ padding: "5px 10px", borderRadius: 6, border: "none", background: "#dc2626", color: "#fff", fontSize: 12, cursor: "pointer" }}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TournamentShell>
  );
}
