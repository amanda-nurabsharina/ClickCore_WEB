import { AppPlaceholder } from "@clickcore/ui";

export default function HomePage() {
  return (
    <AppPlaceholder
      name="ClickCore Tournament Admin"
      subtitle="Dashboard penyelenggara turnamen: master turnamen, nomor lomba, verifikasi daftar, buku acara/heat, hasil lomba, e-sertifikat, dan CMS meet page."
      domainHint="event.clickcore.id"
      port={3003}
      apiHealthPath="/api/v1/tournament/health"
    />
  );
}
