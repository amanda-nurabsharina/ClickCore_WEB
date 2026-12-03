import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClickCore Console",
  description: "Admin internal ClickCore: manajemen tenant, approval turnamen ke Hub, CMS Hub, moderasi data atlet, dan tagihan langganan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
