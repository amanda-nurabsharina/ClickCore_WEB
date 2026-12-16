import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClickCore Console",
  description: "Admin internal ClickCore: manajemen tenant, approval turnamen ke Hub, CMS Hub, moderasi data atlet, dan tagihan langganan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.className}>
      <body style={{ margin: 0, background: "#f8fafc", color: "#0f172a" }}>{children}</body>
    </html>
  );
}
