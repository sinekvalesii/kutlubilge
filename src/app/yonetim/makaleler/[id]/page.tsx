import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleEditor } from "@/components/admin/article-editor";
import { IconArrowLeft } from "@/components/icons";
import { requireRole } from "@/lib/auth";
import { getCategories } from "@/lib/data/categories";
import { coverLibrary, editorLookups } from "@/lib/data/editor";
import { SITE_URL } from "@/lib/env";
import { formatDateTime } from "@/lib/format";
import { isEditor } from "@/lib/roles";
import type { ArticleStatus, BibliographyEntry, Footnote } from "@/lib/types";

export const metadata: Metadata = { title: "Yazıyı düzenle" };

interface Row {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category_id: string;
  author_id: string | null;
  cover_image: string | null;
  cover_alt: string | null;
  cover_caption: string | null;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  published_at: string | null;
  status: ArticleStatus;
  is_editors_pick: boolean;
  is_sample: boolean;
  is_headline: boolean;
  footnotes: Footnote[];
  bibliography: BibliographyEntry[];
  created_at: string;
  updated_at: string;
  author: { full_name: string } | null;
  article_tags: Array<{ tag: { name: string } | null }>;
}

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireRole(["admin", "editor", "yazar"], `/yonetim/makaleler/${id}`);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const editor = isEditor(profile.role);

  const [{ data }, categories, lookups] = await Promise.all([
    supabase
      .from("articles")
      .select(
        "id, title, slug, excerpt, content, category_id, author_id, cover_image, cover_alt, cover_caption, seo_title, seo_description, canonical_url, published_at, status, is_editors_pick, is_sample, is_headline, footnotes, bibliography, created_at, updated_at, author:profiles!articles_author_id_fkey(full_name), article_tags(tag:tags!article_tags_tag_id_fkey(name))",
      )
      .eq("id", id)
      .maybeSingle(),
    getCategories(),
    editorLookups(supabase, editor),
  ]);
  const a = data as unknown as Row | null;
  // RLS: yazarlar yalnızca kendi yazılarını ve yayımlanmış yazıları görebilir.
  if (!a || (!editor && a.author_id !== user.id)) notFound();
  const readOnly = !editor && !(a.status === "draft" || a.status === "review");

  return (
    <div>
      <Link href="/yonetim/makaleler" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-3 hover:text-ink">
        <IconArrowLeft size={15} /> Yazılar
      </Link>
      <p className="mt-6 text-xs text-ink-3">
        {a.author?.full_name ?? "Yazarsız"} · oluşturma {formatDateTime(a.created_at)} · son değişiklik {formatDateTime(a.updated_at)}
      </p>
      <div className="mt-6">
        <ArticleEditor
          article={{
            ...a,
            tags: a.article_tags.map((t) => t.tag?.name).filter((n): n is string => Boolean(n)),
            footnotes: Array.isArray(a.footnotes) ? a.footnotes : [],
            bibliography: Array.isArray(a.bibliography) ? a.bibliography : [],
          }}
          categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))}
          authors={lookups.authors}
          tagSuggestions={lookups.tagSuggestions}
          coverLibrary={coverLibrary()}
          role={profile.role}
          userId={user.id}
          readOnly={readOnly}
          siteUrl={SITE_URL}
        />
      </div>
    </div>
  );
}
