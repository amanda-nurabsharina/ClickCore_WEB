import { AppPlaceholder } from "@clickcore/ui";

export default function HomePage() {
  return (
    <AppPlaceholder
      name="ClickCore Club Admin"
      subtitle="Dashboard manajemen klub renang: anggota, pelatih, payroll, buku kas, time trial, raport atlet, dan CMS landing klub."
      domainHint="club.clickcore.id"
      port={3001}
      apiHealthPath="/api/v1/club/health"
    />
  );
}
