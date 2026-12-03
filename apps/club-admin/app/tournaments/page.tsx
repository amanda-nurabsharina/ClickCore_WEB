"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Meet { id: number; slug: string; name: string; location: string; pool_length: string; }
interface Member { id: number; member_number: string; full_name: string; }

export default function ClubTournamentsPage() {
  const [meets, setMeets] = useState<Meet[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedMeet, setSelectedMeet] = useState(0);
  const [selectedMember, setSelectedMember] = useState(0);
  const [eventId, setEventId] = useState(0);
  const [seedTime, setSeedTime] = useState("NT");
  const [pic, setPic] = useState("");
  const [contact, setContact] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    apiFetch<Meet[]>("/api/v1/club/tournaments").then((r) => setMeets(r.data || []));
    apiFetch<Member[]>("/api/v1/club/members").then((r) => setMembers(r.data || []));
  }, []);

  async function submitEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedMeet || !selectedMember || !eventId) return;
    const res = await apiFetch<{ registration_code: string }>("/api/v1/club/team-entry", {
      method: "POST",
      body: JSON.stringify({
        tournament_id: selectedMeet,
        pic,
        contact,
        entries: [{ member_id: selectedMember, swimming_event_id: eventId, time_seed: seedTime }],
      }),
    });
    if (res.success && res.data) {
      setMsg(`Team entry terkirim! Kode registrasi: ${res.data.registration_code}`);
    } else {
      setMsg(res.message || "Gagal mengirim team entry.");
    }
  }

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Team Entry ke Turnamen (ClickCore Hub)</h1>
      {msg && <div style={{ marginBottom: 12, padding: 10, background: "#ecfdf5", color: "#065f46", borderRadius: 8 }}>{msg}</div>}

      <form onSubmit={submitEntry} style={{ background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0", maxWidth: 560, display: "grid", gap: 12 }}>
        <select value={selectedMeet} onChange={(e) => setSelectedMeet(Number(e.target.value))} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}>
          <option value={0}>Pilih Turnamen Published...</option>
          {meets.map((m) => <option key={m.id} value={m.id}>{m.name} ({m.location})</option>)}
        </select>
        <select value={selectedMember} onChange={(e) => setSelectedMember(Number(e.target.value))} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}>
          <option value={0}>Pilih Atlet Klub...</option>
          {members.map((m) => <option key={m.id} value={m.id}>{m.member_number} — {m.full_name}</option>)}
        </select>
        <input type="number" required placeholder="ID Nomor Lomba (dari Meet Page)" value={eventId || ""} onChange={(e) => setEventId(Number(e.target.value))} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="Seed Time (mm:ss.cc atau NT)" value={seedTime} onChange={(e) => setSeedTime(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="Nama PIC / Official Klub" value={pic} onChange={(e) => setPic(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <input placeholder="No WA PIC" value={contact} onChange={(e) => setContact(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
        <button type="submit" style={{ padding: 10, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Kirim Team Entry
        </button>
      </form>
    </ClubShell>
  );
}
