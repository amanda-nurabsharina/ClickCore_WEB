"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Role { id: number; name: string; description: string; permissions: string[]; is_system: boolean; }

export default function ClubSettingsPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  useEffect(() => {
    apiFetch<Role[]>("/api/v1/core/roles").then((r) => setRoles(r.data || []));
  }, []);

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Pengaturan Role &amp; Hak Akses</h1>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: 16 }}>
        {roles.map((r) => (
          <div key={r.id} style={{ padding: "10px 0", borderTop: "1px solid #f1f5f9" }}>
            <strong>{r.name}</strong> {r.is_system && <span style={{ fontSize: 11, color: "#0284c7" }}>(System)</span>}
            <div style={{ fontSize: 12, color: "#64748b" }}>{r.description}</div>
          </div>
        ))}
      </div>
    </ClubShell>
  );
}
