import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { StoryCard } from "@/components/article-cards";
import {
  ArticleInteractionProvider,
  ArticleToolbar,
  MobileActionBar,
  ReadTracker,
  ReadingProgress,
  TableOfContents,
} from "@/components/article/interactions";
import { Comments } from "@/components/article/comments";
import { Ornament, StarMark } from "@/components/brand";
import { FollowButton } from "@/components/follow-button";
import { IconArrowUpRight, IconEye } from "@/components/icons";
import { Avatar, Breadcrumb, CoverImage } from "@/components/ui";
import { getAllArticlePaths, getArticleBySlug, getRelatedArticles } from "@/lib/data/articles";
import { formatCompact, formatDate, readingLabel } from "@/lib/format";
import { prepareArticleHtml, sanitizeArticleHtml, sanitizeInlineHtml } from "@/lib/html";
import { ROLE_LABELS } from "@/lib/roles";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata, jsonLdScript } from "@/lib/seo";
import { articlePath } from "@/lib/utils";

export const revalidate = 300;
export const dynamicParams = true;

type Params = { kategori: string; slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const paths = await getAllArticlePaths();
  return paths.slice(0, 300).map((p) => ({ kategori: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Yazı bulunamadı", robots: { index: false } };
  const path = articlePath(article.category.slug, article.slug);
  const base = buildMetadata({
    title: article.seo_title ?? article.title,
    description: article.seo_description ?? article.excerpt,
    path,
    type: "article",
  });
  return {
    ...base,
    alternates: { canonical: article.canonical_url ?? path },
    authors: article.author ? [{ name: article.author.full_name, url: `/uye/${article.author.username}` }] : undefined,
    keywords: article.tags.map((t) => t.name),
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.published_at ?? undefined,
      modifiedTime: article.updated_at,
      section: article.category.name,
      tags: article.tags.map((t) => t.name),
      authors: article.author ? [article.author.full_name] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { kategori, slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  const path = articlePath(article.category.slug, article.slug);
  if (article.category.slug !== kategori) permanentRedirect(path);

  // Derinlemesine savunma: içerik kaydedilirken temizlenir, gösterilirken bir kez daha temizlenir.
  const { html, toc } = prepareArticleHtml(sanitizeArticleHtml(article.content), article.footnotes);
  const related = await getRelatedArticles(article, 3);
  const updated = article.updated_at && article.published_at && new Date(article.updated_at).getTime() - new Date(article.published_at).getTime() > 86400000;

  return (
    <ArticleInteractionProvider articleId={article.id} initialLikes={article.like_count} path={path} title={article.title}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          articleJsonLd(article, path),
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: article.category.name, path: `/${article.category.slug}` },
            { name: article.title, path },
          ]),
        ])}
      />
      <ReadingProgress targetId="makale-govdesi" />
      <ReadTracker articleId={article.id} targetId="makale-govdesi" />

      <article>
        {/* ───── Başlık alanı ───── */}
        <header className="container-kb pt-8 sm:pt-12">
          <div className="mx-auto max-w-4xl">
            <Breadcrumb
              items={[
                { name: "Ana Sayfa", href: "/" },
                { name: article.category.name, href: `/${article.category.slug}` },
                { name: article.title },
              ]}
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <Link href={`/${article.category.slug}`} className="kicker hover:text-ink">
                {article.category.numeral && <span className="mr-1.5">{article.category.numeral} ·</span>}
                {article.category.name}
              </Link>
              {article.is_editors_pick && (
                <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  <StarMark className="h-2.5 w-2.5 text-bronze-bright" /> Editörün seçimi
                </span>
              )}
            </div>
            <h1 className="display-xl mt-5 text-balance">{article.title}</h1>
            <p className="dek mt-6 max-w-3xl text-[1.3rem] leading-snug sm:text-[1.5rem]">{article.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {article.author && (
                <Link href={`/uye/${article.author.username}`} className="group flex items-center gap-3">
                  <Avatar src={article.author.avatar_url} name={article.author.full_name} size={44} />
                  <span>
                    <span className="block text-sm font-semibold group-hover:underline">{article.author.full_name}</span>
                    <span className="block text-xs text-ink-3">{ROLE_LABELS[article.author.role]}</span>
                  </span>
                </Link>
              )}
              <p className="meta flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {article.published_at && <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>}
                <span aria-hidden>·</span>
                <span>{readingLabel(article.reading_minutes)}</span>
                {article.view_count > 0 && (
                  <>
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                      <IconEye size={14} /> {formatCompact(article.view_count)} okunma
                    </span>
                  </>
                )}
                {updated && (
                  <>
                    <span aria-hidden>·</span>
                    <span>Güncellendi: {formatDate(article.updated_at)}</span>
                  </>
                )}
              </p>
            </div>
            <div className="mt-6">
              <ArticleToolbar />
            </div>
          </div>
        </header>

        {/* ───── Kapak ───── */}
        <figure className="container-kb mt-10">
          <CoverImage src={article.cover_image} alt={article.cover_alt ?? ""} priority ratio="16/9" sizes="(min-width: 1344px) 1264px, 100vw" />
          {article.cover_caption && (
            <figcaption className="mx-auto mt-3 max-w-4xl text-[0.8rem] leading-relaxed text-ink-3">{article.cover_caption}</figcaption>
          )}
        </figure>

        {/* ───── Gövde ───── */}
        <div className="container-kb mt-12 sm:mt-16">
          <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,42rem)_1fr] xl:gap-16">
            <aside className="hidden lg:block" data-print="hide">
              <div className="sticky top-24">
                <TableOfContents items={toc} />
              </div>
            </aside>

            <div className="min-w-0">
              <TableOfContents items={toc} mobile />
              {article.is_sample && (
                <aside className="mb-10 border-l-2 border-bronze bg-paper-2/70 px-5 py-4 text-sm leading-relaxed text-ink-2" aria-label="Editoryal not">
                  <strong className="font-semibold text-ink">Editoryal örnek içerik.</strong> Bu yazı, Kutlu Bilge&apos;nin yayın
                  kurgusunu göstermek için yayın kurulu tarafından hazırlanmış örnek bir metindir. Kaynakçadaki eserler
                  gerçektir; metin ise hakem denetiminden geçmiş bir araştırma olarak sunulmamaktadır.
                </aside>
              )}

              <div id="makale-govdesi" className="prose-kb" dangerouslySetInnerHTML={{ __html: html }} />

              <Ornament className="my-14" />

              {article.footnotes.length > 0 && (
                <section aria-labelledby="dipnotlar-baslik" className="border-t border-ink pt-6">
                  <h2 id="dipnotlar-baslik" className="kicker">
                    Notlar
                  </h2>
                  <ol className="mt-5 space-y-3 text-[0.88rem] leading-relaxed text-ink-2">
                    {article.footnotes.map((fn) => (
                      <li key={fn.n} id={`dipnot-${fn.n}`} className="grid scroll-mt-28 grid-cols-[1.8rem_1fr] gap-2 target:bg-wash">
                        <a href={`#dipnot-ref-${fn.n}`} className="font-semibold text-bronze tabular-nums hover:underline" aria-label={`${fn.n} numaralı dipnot işaretine dön`}>
                          {fn.n}.
                        </a>
                        <span dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(fn.text) }} />
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {article.bibliography.length > 0 && (
                <section aria-labelledby="kaynakca-baslik" className="mt-12 border-t border-ink pt-6">
                  <h2 id="kaynakca-baslik" className="kicker">
                    Kaynakça
                  </h2>
                  <ul className="mt-5 space-y-3.5 text-[0.88rem] leading-relaxed text-ink-2">
                    {article.bibliography.map((b, i) => (
                      <li key={i} className="pl-6 -indent-6">
                        <span dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(b.text) }} />
                        {b.url && (
                          <>
                            {" "}
                            <a href={b.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 indent-0 text-navy underline decoration-navy/30 underline-offset-2 hover:text-bronze">
                              Kaynağa git <IconArrowUpRight size={12} />
                            </a>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {article.tags.length > 0 && (
                <div className="mt-12 flex flex-wrap gap-2" aria-label="Etiketler">
                  {article.tags.map((t) => (
                    <Link key={t.slug} href={`/etiket/${t.slug}`} className="chip">
                      #{t.name}
                    </Link>
                  ))}
                </div>
              )}

              {article.author && (
                <section className="mt-14 flex flex-col gap-5 border-y border-rule py-8 sm:flex-row sm:items-start" aria-label="Yazar hakkında">
                  <Avatar src={article.author.avatar_url} name={article.author.full_name} size={64} />
                  <div className="flex-1">
                    <p className="kicker">Yazar</p>
                    <Link href={`/uye/${article.author.username}`} className="mt-1 block font-serif text-2xl hover:underline">
                      {article.author.full_name}
                    </Link>
                    {article.author.bio && <p className="mt-2 text-sm leading-relaxed text-ink-2">{article.author.bio}</p>}
                  </div>
                  <FollowButton profileId={article.author.id} username={article.author.username} />
                </section>
              )}

              <div className="mt-10">
                <ArticleToolbar />
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* ───── İlgili yazılar ───── */}
      {related.length > 0 && (
        <section className="container-kb mt-24" aria-labelledby="ilgili-yazilar">
          <div className="rule-ink pt-4">
            <h2 id="ilgili-yazilar" className="font-serif text-[1.8rem]">
              İlgili yazılar
            </h2>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <StoryCard key={a.id} a={a} />
            ))}
          </div>
        </section>
      )}

      {/* ───── Yorumlar ───── */}
      <div className="container-kb mt-24">
        <div className="mx-auto max-w-3xl">
          <Comments articleId={article.id} path={path} />
        </div>
      </div>

      <MobileActionBar />
    </ArticleInteractionProvider>
  );
}
