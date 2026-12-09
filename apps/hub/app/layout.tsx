import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClickCore Hub — Portal Kejuaraan & Manajemen Lomba Akuatik",
  description:
    "Menghubungkan atlet, pelatih, penonton, dan panitia perlombaan dalam satu layar: pendaftaran online, heat center-out, live scoreboard, dan klasemen waktu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.className}>
      <body style={{ margin: 0, fontFamily: jakarta.style.fontFamily }}>{children}</body>
    </html>
  );
}
