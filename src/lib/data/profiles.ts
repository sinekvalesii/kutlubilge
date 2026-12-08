import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";
import type { ArticleListItem, Profile, ProfileStats } from "@/lib/types";
import { FB_LIST, FB_POSTS, FB_PROFILE } from "./fallback";
import { mapListRows } from "./articles";

export const PROFILE_COLUMNS: string =
  "id, username, full_name, bio, avatar_url, cover_url, website, interests, role, is_banned, is_system, created_at";

const NESTED_ARTICLE: string =
  "id, slug, title, excerpt, cover_image, cover_alt, published_at, reading_minutes, view_count, like_count, comment_count, is_editors_pick, is_headline, is_sample, category:categories!articles_category_id_fkey(slug, name, numeral), author:profiles!articles_author_id_fkey(id, username, full_name, avatar_url)";

export async function getProfileByUsername(supabase: SupabaseClient | null, username: string): Promise<Profile | null> {
  if (!isSupabaseConfigured || !supabase) return username === FB_PROFILE.username ? FB_PROFILE : null;
  const { data } = await supabase.from("profiles").select(PROFILE_COLUMNS).eq("username", username.toLowerCase()).maybeSingle();
  return (data as unknown as Profile | null) ?? null;
}

export async function getProfileStats(supabase: SupabaseClient | null, profileId: string): Promise<ProfileStats> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      followers: 0,
      following: 0,
      posts: FB_POSTS.filter((p) => p.author?.id === profileId).length,
      articles: FB_LIST.filter((a) => a.author?.id === profileId).length,
    };
  }
  const { data } = await supabase.rpc("profile_stats", { p_profile_id: profileId });
  const s = (data ?? {}) as Partial<ProfileStats>;
  return { followers: Number(s.followers ?? 0), following: Number(s.following ?? 0), posts: Number(s.posts ?? 0), articles: Number(s.articles ?? 0) };
}

export async function getLikedArticles(supabase: SupabaseClient, profileId: string, limit = 24): Promise<ArticleListItem[]> {
  const { data } = await supabase
    .from("likes")
    .select(`created_at, article:articles!likes_article_id_fkey(${NESTED_ARTICLE})`)
    .eq("user_id", profileId)
    .not("article_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(limit);
  return mapListRows(((data ?? []) as unknown as Array<{ article: unknown }>).map((r) => r.article).filter(Boolean));
}

export async function getBookmarkedArticles(supabase: SupabaseClient, userId: string, limit = 60): Promise<ArticleListItem[]> {
  const { data } = await supabase
    .from("bookmarks")
    .select(`created_at, article:articles!bookmarks_article_id_fkey(${NESTED_ARTICLE})`)
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return mapListRows(((data ?? []) as unknown as Array<{ article: unknown }>).map((r) => r.article).filter(Boolean));
}

export async function getReadingHistory(supabase: SupabaseClient, userId: string, limit = 60) {
  const { data } = await supabase
    .from("reading_history")
    .select(`progress, read_count, last_read_at, article:articles!reading_history_article_id_fkey(${NESTED_ARTICLE})`)
    .eq("user_id", userId)
    .order("last_read_at", { ascending: false })
    .limit(limit);
  return ((data ?? []) as unknown as Array<{ progress: number; read_count: number; last_read_at: string; article: unknown }>)
    .map((r) => ({ progress: r.progress, read_count: r.read_count, last_read_at: r.last_read_at, article: mapListRows([r.article])[0] }))
    .filter((r) => r.article);
}

export async function getFollowing(supabase: SupabaseClient, profileId: string, limit = 60) {
  const { data } = await supabase
    .from("follows")
    .select("created_at, profile:profiles!follows_following_id_fkey(id, username, full_name, avatar_url, bio, role)")
    .eq("follower_id", profileId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return ((data ?? []) as unknown as Array<{ profile: Pick<Profile, "id" | "username" | "full_name" | "avatar_url" | "bio" | "role"> | null }>)
    .map((r) => r.profile)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
}

export async function getFollowers(supabase: SupabaseClient, profileId: string, limit = 60) {
  const { data } = await supabase
    .from("follows")
    .select("created_at, profile:profiles!follows_follower_id_fkey(id, username, full_name, avatar_url, bio, role)")
    .eq("following_id", profileId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return ((data ?? []) as unknown as Array<{ profile: Pick<Profile, "id" | "username" | "full_name" | "avatar_url" | "bio" | "role"> | null }>)
    .map((r) => r.profile)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
}

/** Topluluk kenar çubuğu için yazarlar ve editörler. */
export async function getStaffProfiles(supabase: SupabaseClient | null, limit = 6) {
  if (!isSupabaseConfigured || !supabase) return [FB_PROFILE];
  const { data } = await supabase
    .from("profiles")
    .select(PROFILE_COLUMNS)
    .in("role", ["yazar", "editor", "admin"])
    .eq("is_banned", false)
    .order("created_at", { ascending: true })
    .limit(limit);
  return (data ?? []) as unknown as Profile[];
}
