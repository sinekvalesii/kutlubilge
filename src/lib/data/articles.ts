import "server-only";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/server";
import type { Article, ArticleListItem, TagRef } from "@/lib/types";
import { searchWords, kbNormalize } from "@/lib/utils";
import { getCategories, getCategoryIds } from "./categories";
import { FB_ARTICLES, FB_LIST } from "./fallback";

export const LIST_SELECT: string =
  "id, slug, title, excerpt, cover_image, cover_alt, published_at, reading_minutes, view_count, like_count, comment_count, is_editors_pick, is_headline, is_sample, category:categories!articles_category_id_fkey(slug, name, numeral), author:profiles!articles_author_id_fkey(id, username, full_name, avatar_url)";

const ARTICLE_SELECT: string =
  "id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, published_at, reading_minutes, view_count, like_count, comment_count, is_editors_pick, is_headline, is_sample, seo_title, seo_description, canonical_url, og_image, status, created_at, updated_at, category:categories!articles_category_id_fkey(slug, name, numeral), author:profiles!articles_author_id_fkey(id, username, full_name, avatar_url, bio, role), article_tags(tag:tags!article_tags_tag_id_fkey(slug, name))";

type Row = Record<string, unknown>;

export function mapListRow(row: Row): ArticleListItem | null {
  const category = row.category as ArticleListItem["category"] | null;
  if (!category) return null;
  return {
    id: row.id as string,
    slug: row.slug as string,
    title: row.title as string,
    excerpt: (row.excerpt as string) ?? "",
    cover_image: (row.cover_image as string) ?? null,
    cover_alt: (row.cover_alt as string) ?? null,
    published_at: (row.published_at as string) ?? null,
    reading_minutes: Number(row.reading_minutes ?? 1),
    view_count: Number(row.view_count ?? 0),
    like_count: Number(row.like_count ?? 0),
    comment_count: Number(row.comment_count ?? 0),
    is_editors_pick: Boolean(row.is_editors_pick),
    is_headline: Boolean(row.is_headline),
    is_sample: Boolean(row.is_sample),
    category,
    author: (row.author as ArticleListItem["author"]) ?? null,
  };
}

export function mapListRows(rows: unknown[] | null | undefined) {
  return (rows ?? []).map((r) => mapListRow(r as Row)).filter((x): x is ArticleListItem => x !== null);
}

function mapArticleRow(row: Row): Article | null {
  const base = mapListRow(row);
  if (!base) return null;
  const tags = ((row.article_tags as Array<{ tag: TagRef | null }>) ?? [])
    .map((t) => t.tag)
    .filter((t): t is TagRef => Boolean(t));
  return {
    ...base,
    content: (row.content as string) ?? "",
    footnotes: (row.footnotes as Article["footnotes"]) ?? [],
    bibliography: (row.bibliography as Article["bibliography"]) ?? [],
    cover_caption: (row.cover_caption as string) ?? null,
    seo_title: (row.seo_title as string) ?? null,
    seo_description: (row.seo_description as string) ?? null,
    canonical_url: (row.canonical_url as string) ?? null,
    og_image: (row.og_image as string) ?? null,
    status: row.status as Article["status"],
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
    tags,
    author: (row.author as Article["author"]) ?? null,
  };
}

/** Ana sayfa için tek seferde gereken tüm listeler. */
export const getHomeData = cache(async () => {
  let recent: ArticleListItem[];
  let popular: ArticleListItem[];

  if (!isSupabaseConfigured) {
    recent = FB_LIST;
    popular = [...FB_LIST].sort((a, b) => b.view_count - a.view_count || b.like_count - a.like_count).slice(0, 5);
  } else {
    const supabase = createPublicClient();
    const [recentRes, popularRes] = await Promise.all([
      supabase
        .from("articles")
        .select(LIST_SELECT)
        .not("published_at", "is", null)
        .order("published_at", { ascending: false })
        .limit(80),
      supabase
        .from("articles")
        .select(LIST_SELECT)
        .order("view_count", { ascending: false })
        .order("like_count", { ascending: false })
        .order("published_at", { ascending: false })
        .limit(5),
    ]);
    if (recentRes.error) console.error("[ana sayfa]", recentRes.error.message);
    recent = mapListRows(recentRes.data);
    popular = mapListRows(popularRes.data);
  }

  const headline = recent.find((a) => a.is_headline) ?? recent.find((a) => a.is_editors_pick) ?? recent[0] ?? null;
  const editorsPicks = recent.filter((a) => a.is_editors_pick && a.id !== headline?.id).slice(0, 4);
  return { headline, editorsPicks, recent, popular };
});

export interface ListOptions {
  categorySlugs?: readonly string[];
  limit?: number;
  offset?: number;
  order?: "new" | "views" | "likes";
  editorsPick?: boolean;
  excludeIds?: string[];
  authorId?: string;
}

export async function getArticles(opts: ListOptions = {}): Promise<ArticleListItem[]> {
  const { limit = 12, offset = 0, order = "new" } = opts;
  if (!isSupabaseConfigured) {
    let list = FB_LIST.filter(
      (a) =>
        (!opts.categorySlugs || opts.categorySlugs.includes(a.category.slug)) &&
        (!opts.editorsPick || a.is_editors_pick) &&
        (!opts.excludeIds || !opts.excludeIds.includes(a.id)) &&
        (!opts.authorId || a.author?.id === opts.authorId),
    );
    if (order === "views") list = [...list].sort((a, b) => b.view_count - a.view_count);
    if (order === "likes") list = [...list].sort((a, b) => b.like_count - a.like_count);
    return list.slice(offset, offset + limit);
  }

  const supabase = createPublicClient();
  let query = supabase.from("articles").select(LIST_SELECT).not("published_at", "is", null);
  if (opts.categorySlugs) {
    const ids = await getCategoryIds(opts.categorySlugs);
    if (ids.length === 0) return [];
    query = query.in("category_id", ids);
  }
  if (opts.editorsPick) query = query.eq("is_editors_pick", true);
  if (opts.authorId) query = query.eq("author_id", opts.authorId);
  if (opts.excludeIds?.length) query = query.not("id", "in", `(${opts.excludeIds.join(",")})`);
  if (order === "views") query = query.order("view_count", { ascending: false });
  if (order === "likes") query = query.order("like_count", { ascending: false });
  query = query.order("published_at", { ascending: false }).range(offset, offset + limit - 1);
  const { data, error } = await query;
  if (error) console.error("[yazılar]", error.message);
  return mapListRows(data);
}

export const getArticleBySlug = cache(async (slug: string): Promise<Article | null> => {
  if (!isSupabaseConfigured) return FB_ARTICLES.find((a) => a.slug === slug) ?? null;
  const { data, error } = await createPublicClient().from("articles").select(ARTICLE_SELECT).eq("slug", slug).maybeSingle();
  if (error) console.error("[yazı]", error.message);
  return data ? mapArticleRow(data as unknown as Row) : null;
});

export async function getRelatedArticles(article: Article, limit = 3): Promise<ArticleListItem[]> {
  const sameCategory = await getArticles({ categorySlugs: [article.category.slug], excludeIds: [article.id], limit });
  if (sameCategory.length >= limit) return sameCategory;
  const tagSlugs = new Set(article.tags.map((t) => t.slug));
  const pool = await getArticles({ excludeIds: [article.id, ...sameCategory.map((a) => a.id)], limit: 30 });
  if (!isSupabaseConfigured) {
    const scored = pool
      .map((a) => ({ a, s: (FB_ARTICLES.find((x) => x.id === a.id)?.tags ?? []).filter((t) => tagSlugs.has(t.slug)).length }))
      .sort((x, y) => y.s - x.s)
      .map((x) => x.a);
    return [...sameCategory, ...scored].slice(0, limit);
  }
  return [...sameCategory, ...pool].slice(0, limit);
}

export interface ExploreFilters {
  q?: string;
  kategori?: string;
  tarih?: "7g" | "30g" | "1y" | "";
  sure?: "kisa" | "orta" | "uzun" | "";
  sirala?: "yeni" | "okunan" | "begenilen";
  secki?: boolean;
  sayfa?: number;
}

export const EXPLORE_PAGE_SIZE = 12;

const READ_RANGES: Record<string, [number, number]> = {
  kisa: [1, 5],
  orta: [6, 12],
  uzun: [13, 999],
};

function sinceDate(tarih?: string) {
  const days = tarih === "7g" ? 7 : tarih === "30g" ? 30 : tarih === "1y" ? 365 : 0;
  return days ? new Date(Date.now() - days * 86400000).toISOString() : null;
}

export async function exploreArticles(f: ExploreFilters) {
  const page = Math.max(1, f.sayfa ?? 1);
  const offset = (page - 1) * EXPLORE_PAGE_SIZE;
  const words = searchWords(f.q);
  const since = sinceDate(f.tarih);
  const range = f.sure ? READ_RANGES[f.sure] : null;

  if (!isSupabaseConfigured) {
    let list = FB_ARTICLES.filter((a) => {
      if (f.kategori && a.category.slug !== f.kategori) return false;
      if (f.secki && !a.is_editors_pick) return false;
      if (since && (a.published_at ?? "") < since) return false;
      if (range && (a.reading_minutes < range[0] || a.reading_minutes > range[1])) return false;
      if (words.length) {
        const hay = kbNormalize(`${a.title} ${a.excerpt} ${a.content.replace(/<[^>]+>/g, " ")}`);
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    if (f.sirala === "okunan") list = [...list].sort((a, b) => b.view_count - a.view_count);
    if (f.sirala === "begenilen") list = [...list].sort((a, b) => b.like_count - a.like_count);
    return {
      items: list.slice(offset, offset + EXPLORE_PAGE_SIZE).map((a) => FB_LIST.find((x) => x.id === a.id)!),
      total: list.length,
      page,
    };
  }

  const supabase = createPublicClient();
  let query = supabase.from("articles").select(LIST_SELECT, { count: "exact" }).not("published_at", "is", null);
  if (f.kategori) {
    const cats = await getCategories();
    const cat = cats.find((c) => c.slug === f.kategori);
    if (!cat) return { items: [], total: 0, page };
    query = query.eq("category_id", cat.id);
  }
  if (f.secki) query = query.eq("is_editors_pick", true);
  if (since) query = query.gte("published_at", since);
  if (range) query = query.gte("reading_minutes", range[0]).lte("reading_minutes", range[1]);
  for (const w of words) query = query.like("search_text", `%${w}%`);
  if (f.sirala === "okunan") query = query.order("view_count", { ascending: false });
  if (f.sirala === "begenilen") query = query.order("like_count", { ascending: false });
  query = query.order("published_at", { ascending: false }).range(offset, offset + EXPLORE_PAGE_SIZE - 1);
  const { data, error, count } = await query;
  if (error) console.error("[keşfet]", error.message);
  return { items: mapListRows(data), total: count ?? 0, page };
}

export async function getArticlesByTag(tagSlug: string, limit = 30): Promise<ArticleListItem[]> {
  if (!isSupabaseConfigured) {
    const ids = new Set(FB_ARTICLES.filter((a) => a.tags.some((t) => t.slug === tagSlug)).map((a) => a.id));
    return FB_LIST.filter((a) => ids.has(a.id)).slice(0, limit);
  }
  const supabase = createPublicClient();
  const { data: tag } = await supabase.from("tags").select("id").eq("slug", tagSlug).maybeSingle();
  if (!tag) return [];
  const { data: links } = await supabase.from("article_tags").select("article_id").eq("tag_id", (tag as { id: string }).id);
  const ids = (links ?? []).map((l: { article_id: string }) => l.article_id);
  if (ids.length === 0) return [];
  const { data } = await supabase
    .from("articles")
    .select(LIST_SELECT)
    .in("id", ids)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(limit);
  return mapListRows(data);
}

export async function getAllArticlePaths(): Promise<Array<{ category: string; slug: string; updated_at: string }>> {
  if (!isSupabaseConfigured) {
    return FB_ARTICLES.map((a) => ({ category: a.category.slug, slug: a.slug, updated_at: a.updated_at }));
  }
  const { data, error } = await createPublicClient()
    .from("articles")
    .select("slug, updated_at, category:categories!articles_category_id_fkey(slug)")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(5000);
  if (error) {
    console.error("[yollar]", error.message);
    return [];
  }
  return ((data ?? []) as unknown as Array<{ slug: string; updated_at: string; category: { slug: string } | null }>)
    .filter((r) => r.category)
    .map((r) => ({ category: r.category!.slug, slug: r.slug, updated_at: r.updated_at }));
}

export async function getRandomArticlePath(): Promise<string | null> {
  if (!isSupabaseConfigured) {
    const a = FB_LIST[Math.floor(Math.random() * FB_LIST.length)];
    return a ? `/${a.category.slug}/${a.slug}` : null;
  }
  const { data } = await createPublicClient().rpc("random_article");
  const row = (data as Array<{ slug: string; category_slug: string }> | null)?.[0];
  return row ? `/${row.category_slug}/${row.slug}` : null;
}
