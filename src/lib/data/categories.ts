import "server-only";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/server";
import type { Category, Tag } from "@/lib/types";
import { FB_ARTICLES, FB_CATEGORIES } from "./fallback";

const CATEGORY_COLUMNS =
  "id, slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav";

export const getCategories = cache(async (): Promise<Category[]> => {
  if (!isSupabaseConfigured) return FB_CATEGORIES;
  const { data, error } = await createPublicClient()
    .from("categories")
    .select(CATEGORY_COLUMNS)
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("[kategoriler]", error.message);
    return [];
  }
  return (data ?? []) as Category[];
});

export async function getCategoryBySlug(slug: string) {
  const all = await getCategories();
  return all.find((c) => c.slug === slug) ?? null;
}

export async function getNavCategories() {
  const all = await getCategories();
  return all.filter((c) => c.show_in_nav);
}

export async function getCategoryIds(slugs: readonly string[]) {
  const all = await getCategories();
  return all.filter((c) => slugs.includes(c.slug)).map((c) => c.id);
}

/** Bir kategorideki yazılarda en sık geçen etiketler — "İlgili alt konular" için. */
export async function getTagsForCategory(categorySlug: string, limit = 12): Promise<Tag[]> {
  if (!isSupabaseConfigured) {
    const counts = new Map<string, { tag: Tag; n: number }>();
    for (const a of FB_ARTICLES.filter((x) => x.category.slug === categorySlug)) {
      for (const t of a.tags) {
        const entry = counts.get(t.slug) ?? { tag: { id: t.slug, ...t }, n: 0 };
        entry.n += 1;
        counts.set(t.slug, entry);
      }
    }
    return [...counts.values()].sort((a, b) => b.n - a.n).slice(0, limit).map((e) => e.tag);
  }
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return [];
  const supabase = createPublicClient();
  const { data: ids } = await supabase.from("articles").select("id").eq("category_id", category.id).limit(200);
  const articleIds = (ids ?? []).map((r: { id: string }) => r.id);
  if (articleIds.length === 0) return [];
  const { data, error } = await supabase
    .from("article_tags")
    .select("tag:tags!article_tags_tag_id_fkey(id, slug, name)")
    .in("article_id", articleIds)
    .limit(500);
  if (error) {
    console.error("[kategori etiketleri]", error.message);
    return [];
  }
  const counts = new Map<string, { tag: Tag; n: number }>();
  for (const row of (data ?? []) as unknown as Array<{ tag: Tag | null }>) {
    if (!row.tag) continue;
    const entry = counts.get(row.tag.slug) ?? { tag: row.tag, n: 0 };
    entry.n += 1;
    counts.set(row.tag.slug, entry);
  }
  return [...counts.values()].sort((a, b) => b.n - a.n).slice(0, limit).map((e) => e.tag);
}

export async function getTagBySlug(slug: string): Promise<Tag | null> {
  if (!isSupabaseConfigured) {
    for (const a of FB_ARTICLES) {
      const t = a.tags.find((x) => x.slug === slug);
      if (t) return { id: t.slug, ...t };
    }
    return null;
  }
  const { data } = await createPublicClient().from("tags").select("id, slug, name").eq("slug", slug).maybeSingle();
  return (data as Tag | null) ?? null;
}

export async function getPopularTags(limit = 18): Promise<Tag[]> {
  if (!isSupabaseConfigured) {
    const counts = new Map<string, { tag: Tag; n: number }>();
    for (const a of FB_ARTICLES) {
      for (const t of a.tags) {
        const e = counts.get(t.slug) ?? { tag: { id: t.slug, ...t }, n: 0 };
        e.n += 1;
        counts.set(t.slug, e);
      }
    }
    return [...counts.values()].sort((a, b) => b.n - a.n || a.tag.name.localeCompare(b.tag.name, "tr")).slice(0, limit).map((e) => e.tag);
  }
  const { data, error } = await createPublicClient()
    .from("article_tags")
    .select("tag:tags!article_tags_tag_id_fkey(id, slug, name)")
    .limit(1000);
  if (error) return [];
  const counts = new Map<string, { tag: Tag; n: number }>();
  for (const row of (data ?? []) as unknown as Array<{ tag: Tag | null }>) {
    if (!row.tag) continue;
    const e = counts.get(row.tag.slug) ?? { tag: row.tag, n: 0 };
    e.n += 1;
    counts.set(row.tag.slug, e);
  }
  return [...counts.values()].sort((a, b) => b.n - a.n).slice(0, limit).map((e) => e.tag);
}
