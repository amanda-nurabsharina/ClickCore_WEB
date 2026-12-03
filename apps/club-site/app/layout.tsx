import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClickCore Club Site",
  description: "Multi-tenant landing page klub renang. Tenant di-resolve otomatis dari Host subdomain atau custom domain.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
