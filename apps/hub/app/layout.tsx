import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClickCore Hub",
  description: "Portal publik ClickCore: pengenalan SaaS, direktori turnamen, live scoreboard, profil atlet, ranking & rekor.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
