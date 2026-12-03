"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@clickcore/api-client";

export default function ClubLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiFetch<{ active_tenant?: { id: number } }>("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
      if (!res.success) {
        setError(res.message || "Login gagal");
        return;
      }
      if (!res.data?.active_tenant?.id) {
        setError("Akun ini belum terhubung ke tenant klub.");
        return;
      }
      router.push("/");
    } catch {
      setError("Gagal terhubung ke ClickCore API.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0f172a",
        color: "#f8fafc",
        fontFamily: "system-ui, sans-serif",
        padding: "1.5rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 400,
          background: "#1e293b",
          border: "1px solid #334155",
          borderRadius: 16,
          padding: "2rem",
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: "#38bdf8", marginBottom: 6 }}>
          CLICKCORE CLUB
        </div>
        <h1 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 800 }}>Login Admin Klub</h1>
        {error && (
          <div style={{ background: "#450a0a", color: "#fecaca", padding: 10, borderRadius: 8, fontSize: 13, marginBottom: 14 }}>
            {error}
          </div>
        )}
        <input
          required
          placeholder="Email atau Username"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          style={{ width: "100%", boxSizing: "border-box", padding: 10, borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", marginBottom: 12 }}
        />
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", boxSizing: "border-box", padding: 10, borderRadius: 8, border: "1px solid #475569", background: "#0f172a", color: "#fff", marginBottom: 18 }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 11, borderRadius: 8, border: "none", background: "#0284c7", color: "#fff", fontWeight: 700, cursor: "pointer" }}
        >
          {loading ? "Memproses..." : "Masuk ke ClickCore Club"}
        </button>
      </form>
    </main>
  );
}
