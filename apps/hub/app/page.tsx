import { HubLayout } from "@/components/HubLayout";
import { MainPublicHomeClient } from "@/components/MainPublicHomeClient";

export const dynamic = "force-dynamic";

async function getHomeData() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  try {
    const res = await fetch(`${apiUrl}/api/v1/public/hub/home`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.success ? json.data : null;
  } catch {
    return null;
  }
}

export default async function MainPublicLandingPage() {
  const data = await getHomeData();
  const stats = data?.stats || { clubs: 0, athletes: 0, meets: 0, official_results: 0 };
  const featuredMeets = data?.featured_meets || [];
  const sections: Array<{ page_slug?: string; section_code: string; content_payload?: any }> = data?.sections || [];

  const findSec = (code: string) => sections.find((s) => s.section_code === code)?.content_payload;

  return (
    <HubLayout>
      <MainPublicHomeClient
        site={data?.site}
        stats={stats}
        featuredMeets={featuredMeets}
        cmsHero={findSec("main_hero")}
        cmsEcosystem={findSec("main_ecosystem")}
        cmsSteps={findSec("main_steps")}
        cmsServices={findSec("main_services_banner")}
        cmsFaqs={Array.isArray(findSec("main_faq")) ? findSec("main_faq") : undefined}
      />
    </HubLayout>
  );
}
