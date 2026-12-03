import { AppPlaceholder } from "@clickcore/ui";

export default function HomePage() {
  return (
    <AppPlaceholder
      name="ClickCore Club Site"
      subtitle="Multi-tenant landing page klub renang. Tenant di-resolve otomatis dari Host subdomain atau custom domain."
      domainHint="{slug}.clickcore.id"
      port={3002}
      apiHealthPath="/api/v1/public/site/health"
    />
  );
}
