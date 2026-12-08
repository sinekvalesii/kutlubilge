import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid } from "@/components/article-cards";
import { Breadcrumb, EmptyState } from "@/components/ui";
import { getArticlesByTag } from "@/lib/data/articles";
import { getTagBySlug } from "@/lib/data/categories";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 300;

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) return { title: "Etiket bulunamadı", robots: { index: false } };
  return buildMetadata({
    title: `#${tag.name}`,
    description: `Kutlu Bilge'de “${tag.name}” etiketiyle yayımlanan yazılar.`,
    path: `/etiket/${tag.slug}`,
  });
}

export default async function TagPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) notFound();
  const items = await getArticlesByTag(tag.slug);
  return (
    <div className="container-kb pt-10 sm:pt-14">
      <Breadcrumb items={[{ name: "Ana Sayfa", href: "/" }, { name: "Keşfet", href: "/kesfet" }, { name: `#${tag.name}` }]} />
      <header className="mt-8 max-w-3xl">
        <p className="kicker">Etiket</p>
        <h1 className="display-l mt-3">#{tag.name}</h1>
        <p className="mt-3 text-ink-3">{items.length} yazı</p>
      </header>
      <div className="mt-12">
        {items.length > 0 ? (
          <ArticleGrid items={items} />
        ) : (
          <EmptyState
            title="Bu etiketle yayımlanmış yazı yok"
            action={
              <Link href="/kesfet" className="btn btn-ghost">
                Keşfet
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
