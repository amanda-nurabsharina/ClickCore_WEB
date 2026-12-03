import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClickCore Tournament Admin",
  description: "Dashboard penyelenggara turnamen: master turnamen, nomor lomba, verifikasi daftar, buku acara/heat, hasil lomba, e-sertifikat, dan CMS meet page.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
