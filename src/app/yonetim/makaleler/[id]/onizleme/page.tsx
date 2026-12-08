import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { StatusBadge } from "@/components/admin/action-form";
import { IconArrowLeft } from "@/components/icons";
import { CoverImage, Notice } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { prepareArticleHtml, sanitizeArticleHtml, sanitizeInlineHtml } from "@/lib/html";
import { isEditor } from "@/lib/roles";
import type { ArticleStatus, BibliographyEntry, Footnote } from "@/lib/types";
import { isSafeHttpUrl } from "@/lib/utils";

export const metadata: Metadata = { title: "Önizleme", robots: { index: false, follow: false } };

interface Row {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  cover_alt: string | null;
  cover_caption: string | null;
  status: ArticleStatus;
  published_at: string | null;
  reading_minutes: number;
  is_sample: boolean;
  author_id: string | null;
  footnotes: Footnote[];
  bibliography: BibliographyEntry[];
  category: { name: string; slug: string } | null;
  author: { full_name: string } | null;
}

/** Yayımlanmamış yazıların son kaydedilen hâlini, okur sayfasıyla aynı biçimde gösterir. */
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireRole(["admin", "editor", "yazar"], `/yonetim/makaleler/${id}/onizleme`);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase
    .from("articles")
    .select(
      "id, title, excerpt, content, cover_image, cover_alt, cover_caption, status, published_at, reading_minutes, is_sample, author_id, footnotes, bibliography, category:categories!articles_category_id_fkey(name, slug), author:profiles!articles_author_id_fkey(full_name)",
    )
    .eq("id", id)
    .maybeSingle();
  const a = data as unknown as Row | null;
  if (!a || (!isEditor(profile.role) && a.author_id !== user.id)) notFound();

  const footnotes = Array.isArray(a.footnotes) ? a.footnotes : [];
  const { html } = prepareArticleHtml(sanitizeArticleHtml(a.content), footnotes);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={`/yonetim/makaleler/${a.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-ink-3 hover:text-ink">
          <IconArrowLeft size={15} /> Düzenlemeye dön
        </Link>
        <StatusBadge status={a.status} />
      </div>
      <Notice className="mt-6">Önizleme: son kaydedilen sürüm gösteriliyor. Bu sayfa okurlara açık değildir.</Notice>

      <article className="mt-10">
        <p className="kicker">{a.category?.name}</p>
        <h1 className="display-xl mt-4 text-balance">{a.title || "Başlıksız yazı"}</h1>
        {a.excerpt && <p className="dek mt-5 text-[1.3rem] leading-snug">{a.excerpt}</p>}
        <p className="meta mt-5">
          {a.author?.full_name ?? "Yazarsız"} · {a.published_at ? formatDate(a.published_at) : "Yayın tarihi yok"} · {a.reading_minutes} dk
        </p>
        {a.cover_image && (
          <figure className="mt-8">
            <CoverImage src={a.cover_image} alt={a.cover_alt ?? ""} ratio="16/9" priority sizes="(min-width:1024px) 56rem, 100vw" />
            {a.cover_caption && <figcaption className="mt-2 text-xs text-ink-3">{a.cover_caption}</figcaption>}
          </figure>
        )}
        <div className="mx-auto mt-10 max-w-[42rem]">
          {a.is_sample && (
            <p className="mb-8 border-l-2 border-bronze bg-paper-2 px-4 py-3 text-sm text-ink-2">
              Örnek içerik uyarısı okura bu konumda gösterilir.
            </p>
          )}
          <div className="prose-kb" dangerouslySetInnerHTML={{ __html: html }} />
          {footnotes.length > 0 && (
            <section className="mt-14 border-t border-ink pt-6">
              <h2 className="kicker">Dipnotlar</h2>
              <ol className="mt-4 space-y-2 text-sm text-ink-2">
                {footnotes.map((f) => (
                  <li key={f.n} id={`dipnot-${f.n}`} className="grid grid-cols-[1.8rem_1fr] gap-2">
                    <span className="font-semibold text-bronze">{f.n}</span>
                    <span dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(f.text) }} />
                  </li>
                ))}
              </ol>
            </section>
          )}
          {Array.isArray(a.bibliography) && a.bibliography.length > 0 && (
            <section className="mt-10 border-t border-ink pt-6">
              <h2 className="kicker">Kaynakça</h2>
              <ol className="mt-4 space-y-2.5 text-sm text-ink-2">
                {a.bibliography.map((b, i) => (
                  <li key={i}>
                    <span dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(b.text) }} />
                    {b.url && isSafeHttpUrl(b.url) && (
                      <>
                        {" "}
                        <a href={b.url} target="_blank" rel="noopener noreferrer" className="link-inline break-all">
                          {b.url}
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
