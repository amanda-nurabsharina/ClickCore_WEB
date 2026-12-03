import { AppPlaceholder } from "@clickcore/ui";

export default function HomePage() {
  return (
    <AppPlaceholder
      name="ClickCore Console"
      subtitle="Admin internal ClickCore: manajemen tenant, approval turnamen ke Hub, CMS Hub, moderasi data atlet, dan tagihan langganan."
      domainHint="console.clickcore.id"
      port={3004}
      apiHealthPath="/api/v1/console/health"
    />
  );
}
