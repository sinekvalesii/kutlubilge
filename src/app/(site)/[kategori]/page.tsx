import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid, StoryHero, StoryRanked } from "@/components/article-cards";
import { IconArrowRight } from "@/components/icons";
import { Breadcrumb, EmptyState } from "@/components/ui";
import { getArticles } from "@/lib/data/articles";
import { getCategories, getCategoryBySlug, getTagsForCategory } from "@/lib/data/categories";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript } from "@/lib/seo";

export const revalidate = 300;
export const dynamicParams = true;

type Params = { kategori: string };

export async function generateStaticParams(): Promise<Params[]> {
  const categories = await getCategories();
  return categories.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { kategori } = await params;
  const category = await getCategoryBySlug(kategori);
  if (!category) return { title: "Bölüm bulunamadı", robots: { index: false } };
  return buildMetadata({
    title: `${category.name} yazıları`,
    description: category.description ?? undefined,
    path: `/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { kategori } = await params;
  const category = await getCategoryBySlug(kategori);
  if (!category) notFound();

  const [latest, popular, tags] = await Promise.all([
    getArticles({ categorySlugs: [category.slug], limit: 13 }),
    getArticles({ categorySlugs: [category.slug], order: "views", limit: 5 }),
    getTagsForCategory(category.slug),
  ]);
  const featured = latest.find((a) => a.is_editors_pick) ?? latest[0];
  const rest = latest.filter((a) => a.id !== featured?.id);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: category.name, path: `/${category.slug}` },
          ]),
        )}
      />
      {/* ───── Bölüm kapağı ───── */}
      <section className="relative overflow-hidden border-b border-ink">
        {category.cover_image && (
          <img src={category.cover_image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/92 to-paper/40" />
        <div className="container-kb relative py-14 sm:py-20">
          <Breadcrumb items={[{ name: "Ana Sayfa", href: "/" }, { name: category.name }]} />
          <div className="mt-8 max-w-2xl">
            <p className="kicker">Bölüm {category.numeral}</p>
            <h1 className="display-xl mt-4">{category.name}</h1>
            {category.description && <p className="dek mt-5 text-[1.35rem] leading-snug">{category.description}</p>}
            {category.long_description && (
              <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ink-2">{category.long_description}</p>
            )}
            {category.subtopics.length > 0 && (
              <div className="mt-7">
                <p className="kicker mb-3 text-ink-3">İlgili alt konular</p>
                <div className="flex flex-wrap gap-2">
                  {category.subtopics.map((s) => (
                    <Link key={s} href={`/kesfet?kategori=${category.slug}&q=${encodeURIComponent(s)}`} className="chip bg-paper/70">
                      {s}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {!featured ? (
        <div className="container-kb py-20">
          <EmptyState
            title="Bu bölümde henüz yazı yok"
            action={
              <Link href="/kesfet" className="btn btn-ghost">
                Diğer yazıları keşfet
              </Link>
            }
          >
            Yayın kurulu bu bölüm için yeni yazılar hazırlıyor. Bülten aboneliğiyle ilk yayımlandığında haberdar olabilirsiniz.
          </EmptyState>
        </div>
      ) : (
        <>
          <section className="container-kb mt-14" aria-label="Öne çıkan yazı">
            <StoryHero a={featured} label="Öne çıkan" />
          </section>

          <section className="container-kb mt-20">
            <div className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="rule-ink flex items-end justify-between pt-4">
                  <h2 className="font-serif text-[1.8rem]">Yeni yazılar</h2>
                  <Link href={`/kesfet?kategori=${category.slug}`} className="group inline-flex items-center gap-2 text-sm font-semibold">
                    <span className="link-title">Tüm {category.name.toLocaleLowerCase("tr-TR")} yazıları</span>
                    <IconArrowRight size={15} />
                  </Link>
                </div>
                {rest.length > 0 ? (
                  <ArticleGrid items={rest} className="mt-8 lg:grid-cols-2" />
                ) : (
                  <p className="mt-8 text-sm text-ink-3">Bu bölümdeki diğer yazılar yakında burada olacak.</p>
                )}
              </div>
              <aside className="lg:col-span-4">
                <div className="space-y-12 lg:sticky lg:top-24">
                  {popular.length > 0 && (
                    <div>
                      <div className="rule-double pt-4">
                        <h2 className="font-serif text-[1.5rem]">Popüler</h2>
                      </div>
                      <div className="mt-6">
                        {popular.map((a, i) => (
                          <StoryRanked key={a.id} a={a} rank={i + 1} />
                        ))}
                      </div>
                    </div>
                  )}
                  {tags.length > 0 && (
                    <div>
                      <div className="rule-ink pt-4">
                        <h2 className="font-serif text-[1.5rem]">Etiketler</h2>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {tags.map((t) => (
                          <Link key={t.slug} href={`/etiket/${t.slug}`} className="chip">
                            #{t.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </section>
        </>
      )}
    </>
  );
}
