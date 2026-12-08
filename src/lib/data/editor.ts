import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import articlesJson from "@/content/generated/articles.json";
import { CATEGORY_SEEDS } from "@/content/categories";
import type { UserRole } from "@/lib/types";

/** Editörde seçilebilecek hazır kapaklar: sitenin kendi illüstrasyonları. */
export function coverLibrary() {
  const seen = new Set<string>();
  return [
    ...articlesJson.map((a) => ({ src: a.cover_image as string, label: `Kapak · ${a.title}` })),
    ...CATEGORY_SEEDS.map((c) => ({ src: c.cover_image as string, label: `Bölüm · ${c.name}` })),
  ].filter((i) => i.src && !seen.has(i.src) && seen.add(i.src));
}

export async function editorLookups(supabase: SupabaseClient, withAuthors: boolean) {
  const [tagsRes, authorsRes] = await Promise.all([
    supabase.from("tags").select("name").order("name").limit(500),
    withAuthors
      ? supabase.from("profiles").select("id, full_name, role").in("role", ["admin", "editor", "yazar"]).eq("is_banned", false).order("full_name")
      : Promise.resolve({ data: null }),
  ]);
  return {
    tagSuggestions: ((tagsRes.data ?? []) as Array<{ name: string }>).map((t) => t.name),
    authors: (authorsRes.data as Array<{ id: string; full_name: string; role: UserRole }> | null) ?? null,
  };
}
