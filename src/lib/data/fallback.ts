import "server-only";
import articlesJson from "@/content/generated/articles.json";
import { CATEGORY_SEEDS } from "@/content/categories";
import { EDITORIAL_POSTS, EDITORIAL_PROFILE } from "@/content/editorial";
import type { Article, ArticleListItem, AuthorDetail, Category, Post } from "@/lib/types";

/**
 * Supabase bağlantısı tanımlanmadığında kullanılan yerel, salt okunur veri.
 * İçerik `npm run content` ile Markdown dosyalarından üretilir; seed.sql ile birebir aynıdır.
 */

export const FB_CATEGORIES: Category[] = CATEGORY_SEEDS.map((c, i) => ({
  id: `cat-${c.slug}`,
  slug: c.slug,
  name: c.name,
  numeral: c.numeral,
  description: c.description,
  long_description: c.long_description,
  subtopics: c.subtopics,
  cover_image: c.cover_image,
  sort_order: (i + 1) * 10,
  show_in_nav: c.show_in_nav,
}));

const categoryBySlug = new Map(FB_CATEGORIES.map((c) => [c.slug, c]));

const AUTHOR: AuthorDetail = {
  id: EDITORIAL_PROFILE.id,
  username: EDITORIAL_PROFILE.username,
  full_name: EDITORIAL_PROFILE.full_name,
  avatar_url: EDITORIAL_PROFILE.avatar_url,
  bio: EDITORIAL_PROFILE.bio,
  role: EDITORIAL_PROFILE.role,
};

export const FB_ARTICLES: Article[] = articlesJson
  .map((raw) => {
    const cat = categoryBySlug.get(raw.category_slug)!;
    return {
      id: raw.id,
      slug: raw.slug,
      title: raw.title,
      excerpt: raw.excerpt,
      content: raw.content,
      footnotes: raw.footnotes,
      bibliography: raw.bibliography,
      cover_image: raw.cover_image,
      cover_alt: raw.cover_alt,
      cover_caption: raw.cover_caption,
      published_at: raw.published_at,
      reading_minutes: raw.reading_minutes,
      view_count: 0,
      like_count: 0,
      comment_count: 0,
      is_editors_pick: raw.is_editors_pick,
      is_headline: raw.is_headline,
      is_sample: raw.is_sample,
      seo_title: raw.seo_title,
      seo_description: raw.seo_description,
      canonical_url: null,
      og_image: null,
      status: "published" as const,
      created_at: raw.published_at,
      updated_at: raw.published_at,
      tags: raw.tags,
      category: { slug: cat.slug, name: cat.name, numeral: cat.numeral },
      author: AUTHOR,
    } satisfies Article;
  })
  .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));

export function toListItem(a: Article): ArticleListItem {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    cover_image: a.cover_image,
    cover_alt: a.cover_alt,
    published_at: a.published_at,
    reading_minutes: a.reading_minutes,
    view_count: a.view_count,
    like_count: a.like_count,
    comment_count: a.comment_count,
    is_editors_pick: a.is_editors_pick,
    is_headline: a.is_headline,
    is_sample: a.is_sample,
    category: a.category,
    author: a.author
      ? { id: a.author.id, username: a.author.username, full_name: a.author.full_name, avatar_url: a.author.avatar_url }
      : null,
  };
}

export const FB_LIST: ArticleListItem[] = FB_ARTICLES.map(toListItem);

export const FB_POSTS: Post[] = EDITORIAL_POSTS.map((p) => {
  const article = p.article_slug ? FB_ARTICLES.find((a) => a.slug === p.article_slug) : null;
  return {
    id: p.id,
    kind: p.kind,
    body: p.body,
    image_url: null,
    image_alt: null,
    link_url: null,
    created_at: p.created_at,
    like_count: 0,
    comment_count: 0,
    status: "visible" as const,
    author: { id: AUTHOR.id, username: AUTHOR.username, full_name: AUTHOR.full_name, avatar_url: AUTHOR.avatar_url, role: AUTHOR.role },
    article: article
      ? { slug: article.slug, title: article.title, excerpt: article.excerpt, category: article.category }
      : null,
  };
});

export const FB_PROFILE = EDITORIAL_PROFILE;
