import { getArticleBySlug } from "@/lib/data/articles";
import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Kutlu Bilge yazısı";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ kategori: string; slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return renderOg({ kicker: "Kutlu Bilge", title: "Yazı bulunamadı" });
  return renderOg({
    kicker: article.category.name,
    title: article.title,
    footer: `${article.author?.full_name ?? "Kutlu Bilge"} · ${article.reading_minutes} dk okuma`,
  });
}
