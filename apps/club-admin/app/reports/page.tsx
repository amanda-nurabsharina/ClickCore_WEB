"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { ClubShell } from "@/components/ClubShell";

interface Report {
  id: number;
  member_id: number;
  report_period: string;
  report_date: string;
  performance_grade: string;
  evaluator_name: string;
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  useEffect(() => {
    apiFetch<Report[]>("/api/v1/club/reports").then((r) => setReports(r.data || []));
  }, []);

  return (
    <ClubShell>
      <h1 style={{ margin: "0 0 16px", fontSize: 22, fontWeight: 800 }}>Raport Performa Atlet</h1>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
              <th style={{ padding: 10 }}>Periode</th>
              <th style={{ padding: 10 }}>Tanggal</th>
              <th style={{ padding: 10 }}>ID Member</th>
              <th style={{ padding: 10 }}>Predikat</th>
              <th style={{ padding: 10 }}>Evaluator</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 10, fontWeight: 700 }}>{r.report_period}</td>
                <td style={{ padding: 10 }}>{r.report_date}</td>
                <td style={{ padding: 10 }}>#{r.member_id}</td>
                <td style={{ padding: 10 }}>{r.performance_grade}</td>
                <td style={{ padding: 10 }}>{r.evaluator_name || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ClubShell>
  );
}
