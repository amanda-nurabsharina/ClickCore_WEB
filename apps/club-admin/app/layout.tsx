import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClickCore Club Admin",
  description: "Dashboard manajemen klub renang: anggota, pelatih, payroll, buku kas, time trial, raport atlet, dan CMS landing klub.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
