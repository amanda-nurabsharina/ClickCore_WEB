import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseDomain = process.env.NEXT_PUBLIC_BASE_DOMAIN || "clickcore.id";
  const routes = [
    "",
    "/club",
    "/tournament",
    "/pricing",
    "/signup",
    "/meets",
    "/athletes",
    "/rankings",
    "/records",
    "/clubs",
    "/layanan/klasemen-turnamen",
    "/layanan/kemitraan-klub",
    "/layanan/kemitraan-atlet",
  ];
  return routes.map((path) => ({
    url: `https://${baseDomain}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/meets" || path === "/rankings" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
