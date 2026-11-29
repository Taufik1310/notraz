// sitemap.ts
import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL!;
  const products = await getProducts("?per_page=48").catch(() => null);
  return [
    { url: site, changeFrequency: "daily", priority: 1 },
    { url: `${site}/shop`, changeFrequency: "daily", priority: 0.9 },
    ...(products?.data ?? []).map((p) => ({ url: `${site}/shop/${p.slug}`, priority: 0.7 })),
    ...["about", "contact", "faq", "privacy", "terms"].map((p) => ({ url: `${site}/${p}`, priority: 0.5 })),
  ];
}