import { AppPlaceholder } from "@clickcore/ui";

export default function HomePage() {
  return (
    <AppPlaceholder
      name="ClickCore Hub"
      subtitle="Portal publik ClickCore: pengenalan SaaS, direktori turnamen, live scoreboard, profil atlet, ranking & rekor."
      domainHint="clickcore.id"
      port={3000}
      apiHealthPath="/api/v1/public/hub/health"
    />
  );
}
