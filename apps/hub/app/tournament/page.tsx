import { HubLayout } from "@/components/HubLayout";
import { HubHomeClient } from "@/components/HubHomeClient";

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

export default async function TournamentProductPage() {
  const data = await getHomeData();
  const stats = data?.stats || { clubs: 0, athletes: 0, meets: 0, official_results: 0 };
  const featuredMeets = data?.featured_meets || [];
  const sections: Array<{ section_code: string; content_payload?: unknown }> = data?.sections || [];

  const compSec = sections.find((s) => s.section_code === "hub_comparison");
  const faqSec = sections.find((s) => s.section_code === "hub_faq");

  return (
    <HubLayout>
      <HubHomeClient
        site={data?.site}
        stats={stats}
        featuredMeets={featuredMeets}
        cmsComparison={Array.isArray(compSec?.content_payload) ? compSec.content_payload : undefined}
        cmsFaqs={Array.isArray(faqSec?.content_payload) ? faqSec.content_payload : undefined}
      />
    </HubLayout>
  );
}
