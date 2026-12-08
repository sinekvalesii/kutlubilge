import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";
import type { Post } from "@/lib/types";
import { FB_POSTS } from "./fallback";

export const POST_SELECT: string =
  "id, kind, body, image_url, image_alt, link_url, created_at, like_count, comment_count, status, author:profiles!posts_author_id_fkey(id, username, full_name, avatar_url, role), article:articles!posts_article_id_fkey(slug, title, excerpt, category:categories!articles_category_id_fkey(slug, name, numeral))";

export type FeedTab = "one-cikanlar" | "en-yeni" | "takip";
export const FEED_PAGE_SIZE = 15;

export async function getFeed(
  supabase: SupabaseClient | null,
  tab: FeedTab,
  page: number,
  viewerId?: string | null,
): Promise<{ posts: Post[]; hasMore: boolean }> {
  const offset = (Math.max(1, page) - 1) * FEED_PAGE_SIZE;
  if (!isSupabaseConfigured || !supabase) {
    return { posts: tab === "takip" ? [] : FB_POSTS, hasMore: false };
  }
  let data: unknown[] | null = null;
  if (tab === "one-cikanlar") {
    const res = await supabase
      .rpc("discover_posts", { p_limit: FEED_PAGE_SIZE + 1, p_offset: offset })
      .select(POST_SELECT);
    if (res.error) console.error("[akış]", res.error.message);
    data = res.data as unknown[] | null;
  } else if (tab === "takip") {
    if (!viewerId) return { posts: [], hasMore: false };
    const { data: follows } = await supabase.from("follows").select("following_id").eq("follower_id", viewerId).limit(500);
    const ids = (follows ?? []).map((f: { following_id: string }) => f.following_id);
    if (ids.length === 0) return { posts: [], hasMore: false };
    const res = await supabase
      .from("posts")
      .select(POST_SELECT)
      .in("author_id", ids)
      .eq("status", "visible")
      .order("created_at", { ascending: false })
      .range(offset, offset + FEED_PAGE_SIZE);
    data = res.data;
  } else {
    const res = await supabase
      .from("posts")
      .select(POST_SELECT)
      .eq("status", "visible")
      .order("created_at", { ascending: false })
      .range(offset, offset + FEED_PAGE_SIZE);
    data = res.data;
  }
  const posts = (data ?? []) as unknown as Post[];
  return { posts: posts.slice(0, FEED_PAGE_SIZE), hasMore: posts.length > FEED_PAGE_SIZE };
}

export async function getPostById(supabase: SupabaseClient | null, id: string): Promise<Post | null> {
  if (!isSupabaseConfigured || !supabase) return FB_POSTS.find((p) => p.id === id) ?? null;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await supabase.from("posts").select(POST_SELECT).eq("id", id).maybeSingle();
  return (data as unknown as Post | null) ?? null;
}

export async function getPostsByAuthor(supabase: SupabaseClient | null, authorId: string, limit = 30): Promise<Post[]> {
  if (!isSupabaseConfigured || !supabase) return FB_POSTS.filter((p) => p.author?.id === authorId);
  const { data } = await supabase
    .from("posts")
    .select(POST_SELECT)
    .eq("author_id", authorId)
    .eq("status", "visible")
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []) as unknown as Post[];
}

export async function getViewerPostLikes(supabase: SupabaseClient | null, viewerId: string | null | undefined, postIds: string[]) {
  if (!isSupabaseConfigured || !supabase || !viewerId || postIds.length === 0) return new Set<string>();
  const { data } = await supabase.from("likes").select("post_id").eq("user_id", viewerId).in("post_id", postIds);
  return new Set((data ?? []).map((r: { post_id: string }) => r.post_id));
}
