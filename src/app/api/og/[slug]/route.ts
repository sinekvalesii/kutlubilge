import { getArticleBySlug } from "@/lib/data/articles";
import { renderOg } from "@/lib/og";

/** Yapılandırılmış veride (Schema.org) kullanılan sabit adresli yazı görseli. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  const res = article
    ? await renderOg({ kicker: article.category.name, title: article.title, footer: `${article.author?.full_name ?? "Kutlu Bilge"} · ${article.reading_minutes} dk okuma` })
    : await renderOg({ kicker: "Kutlu Bilge", title: "Bilginin izinde, düşüncenin ötesinde." });
  res.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
  return res;
}
