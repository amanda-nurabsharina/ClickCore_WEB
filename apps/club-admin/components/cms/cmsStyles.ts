import type { CSSProperties } from "react";

export const cmsCard: CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: 16,
  padding: "1.5rem",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
};

export const cmsHeaderCard: CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: 16,
  padding: "1.25rem 1.5rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexWrap: "wrap",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
};

export const cmsIconBadge: CSSProperties = {
  width: 44,
  height: 44,
  borderRadius: 12,
  background: "linear-gradient(135deg, #0284c7, #0369a1)",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  boxShadow: "0 6px 14px rgba(2, 132, 199, 0.22)",
};

export const cmsInput: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "0.625rem 0.875rem",
  borderRadius: 10,
  border: "1px solid #cbd5e1",
  background: "#ffffff",
  color: "#0f172a",
  fontSize: 13.5,
  outline: "none",
};

export const cmsLabel: CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  color: "#334155",
  marginBottom: 6,
};

export const cmsSectionTitle: CSSProperties = {
  fontSize: 12,
  fontWeight: 800,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "#0284c7",
  display: "flex",
  alignItems: "center",
  gap: 8,
  margin: "0 0 12px",
};

export const cmsPrimaryBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "0.65rem 1.15rem",
  borderRadius: 10,
  border: "none",
  background: "#0284c7",
  color: "#ffffff",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};

export const cmsSecondaryBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "0.55rem 0.95rem",
  borderRadius: 10,
  border: "1px solid #cbd5e1",
  background: "#ffffff",
  color: "#334155",
  fontSize: 12.5,
  fontWeight: 700,
  cursor: "pointer",
};

export const cmsDangerBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "0.45rem 0.75rem",
  borderRadius: 8,
  border: "1px solid #fecaca",
  background: "#fef2f2",
  color: "#dc2626",
  fontSize: 12,
  fontWeight: 700,
  cursor: "pointer",
};
