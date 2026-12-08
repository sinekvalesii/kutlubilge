import "server-only";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/server";
import type { SearchResults } from "@/lib/types";
import { kbNormalize, searchWords } from "@/lib/utils";
import { FB_ARTICLES, FB_CATEGORIES, FB_PROFILE } from "./fallback";

const EMPTY: SearchResults = { articles: [], people: [], categories: [] };

/** Başlık, içerik, yazar, kategori ve kullanıcılarda Türkçe karakter duyarsız arama. */
export async function searchSite(query: string, limit = 6): Promise<SearchResults> {
  const words = searchWords(query);
  if (words.length === 0) return EMPTY;

  if (!isSupabaseConfigured) {
    const matches = (text: string) => {
      const hay = kbNormalize(text);
      return words.every((w) => hay.includes(w));
    };
    const articles = FB_ARTICLES.filter((a) => matches(`${a.title} ${a.excerpt} ${a.content.replace(/<[^>]+>/g, " ")}`))
      .sort((a, b) => Number(kbNormalize(b.title).includes(words[0])) - Number(kbNormalize(a.title).includes(words[0])))
      .slice(0, limit)
      .map((a) => ({ id: a.id, slug: a.slug, title: a.title, excerpt: a.excerpt, reading_minutes: a.reading_minutes, category: a.category }));
    const people = matches(`${FB_PROFILE.full_name} ${FB_PROFILE.username}`)
      ? [{ id: FB_PROFILE.id, username: FB_PROFILE.username, full_name: FB_PROFILE.full_name, avatar_url: FB_PROFILE.avatar_url, role: FB_PROFILE.role, bio: FB_PROFILE.bio }]
      : [];
    const categories = FB_CATEGORIES.filter((c) => matches(`${c.name} ${c.description ?? ""} ${c.subtopics.join(" ")}`))
      .slice(0, limit)
      .map((c) => ({ slug: c.slug, name: c.name, numeral: c.numeral }));
    return { articles, people, categories };
  }

  const { data, error } = await createPublicClient().rpc("search_site", { p_query: query, p_limit: limit });
  if (error) {
    console.error("[arama]", error.message);
    return EMPTY;
  }
  const r = (data ?? EMPTY) as SearchResults;
  return { articles: r.articles ?? [], people: r.people ?? [], categories: r.categories ?? [] };
}
