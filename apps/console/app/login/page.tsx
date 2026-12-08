"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@clickcore/api-client";

export default function ConsoleLoginPage() {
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
      const res = await apiFetch<{ user: { is_platform_admin?: boolean } }>(
        "/api/v1/auth/login",
        {
          method: "POST",
          body: JSON.stringify({ identifier, password }),
        }
      );
      if (!res.success) {
        setError(res.message || "Login gagal");
        return;
      }
      if (!res.data?.user?.is_platform_admin) {
        setError("Akun ini bukan Platform Admin ClickCore.");
        return;
      }
      router.push("/");
    } catch {
      setError("Tidak dapat terhubung ke ClickCore API.");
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
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "1.5rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 400,
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 16,
          padding: "2rem",
          boxShadow: "0 4px 20px rgba(15,23,42,0.06)",
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: "#0284c7", marginBottom: 6 }}>
          CLICKCORE CONSOLE
        </div>
        <h1 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 800 }}>
          Login Platform Admin
        </h1>

        {error && (
          <div
            style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#dc2626",
              padding: "10px 12px",
              borderRadius: 8,
              fontSize: 13,
              marginBottom: 14,
            }}
          >
            {error}
          </div>
        )}

        <label style={{ display: "block", fontSize: 13, marginBottom: 6, color: "#475569", fontWeight: 600 }}>
          Email / Username
        </label>
        <input
          type="text"
          required
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="admin@clickcore.id"
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            background: "#ffffff",
            color: "#0f172a",
            marginBottom: 14,
          }}
        />

        <label style={{ display: "block", fontSize: 13, marginBottom: 6, color: "#475569", fontWeight: 600 }}>
          Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            background: "#ffffff",
            color: "#0f172a",
            marginBottom: 20,
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "11px 16px",
            borderRadius: 8,
            border: "none",
            background: "#0284c7",
            color: "#ffffff",
            fontWeight: 700,
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "Memproses..." : "Masuk Console"}
        </button>
      </form>
    </main>
  );
}
