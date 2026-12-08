import type { MetadataRoute } from "next";
import { getAllArticlePaths } from "@/lib/data/articles";
import { getCategories, getPopularTags } from "@/lib/data/categories";
import { SITE_URL } from "@/lib/env";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories, tags] = await Promise.all([getAllArticlePaths(), getCategories(), getPopularTags(200)]);
  const now = new Date();
  const url = (p: string) => `${SITE_URL}${p}`;
  return [
    { url: url("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: url("/kesfet"), lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: url("/topluluk"), lastModified: now, changeFrequency: "hourly", priority: 0.6 },
    ...["/hakkinda", "/yayin-ilkeleri", "/iletisim", "/gizlilik", "/kullanim-kosullari"].map((p) => ({
      url: url(p),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...categories.map((c) => ({ url: url(`/${c.slug}`), lastModified: now, changeFrequency: "daily" as const, priority: 0.8 })),
    ...articles.map((a) => ({
      url: url(`/${a.category}/${a.slug}`),
      lastModified: new Date(a.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...tags.map((t) => ({ url: url(`/etiket/${t.slug}`), changeFrequency: "weekly" as const, priority: 0.4 })),
  ];
}
