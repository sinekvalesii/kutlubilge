export type UserRole = "admin" | "editor" | "yazar" | "uye";
export type ArticleStatus = "draft" | "review" | "scheduled" | "published" | "archived";
export type ContentStatus = "visible" | "hidden";
export type PostKind = "dusunce" | "kesif" | "soru" | "baglanti";
export type NotificationKind =
  | "follow"
  | "article_like"
  | "article_comment"
  | "comment_reply"
  | "post_like"
  | "post_comment"
  | "system";

export interface CategoryRef {
  slug: string;
  name: string;
  numeral: string | null;
}

export interface Category extends CategoryRef {
  id: string;
  description: string | null;
  long_description: string | null;
  subtopics: string[];
  cover_image: string | null;
  sort_order: number;
  show_in_nav: boolean;
}

export interface TagRef {
  slug: string;
  name: string;
}

export interface Tag extends TagRef {
  id: string;
}

export interface AuthorRef {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
}

export interface AuthorDetail extends AuthorRef {
  bio: string | null;
  role: UserRole;
}

export interface ArticleListItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover_image: string | null;
  cover_alt: string | null;
  published_at: string | null;
  reading_minutes: number;
  view_count: number;
  like_count: number;
  comment_count: number;
  is_editors_pick: boolean;
  is_headline: boolean;
  is_sample: boolean;
  category: CategoryRef;
  author: AuthorRef | null;
}

export interface Footnote {
  n: number;
  text: string;
}

export interface BibliographyEntry {
  text: string;
  url?: string | null;
}

export interface Article extends Omit<ArticleListItem, "author"> {
  content: string;
  footnotes: Footnote[];
  bibliography: BibliographyEntry[];
  cover_caption: string | null;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  og_image: string | null;
  status: ArticleStatus;
  created_at: string;
  updated_at: string;
  tags: TagRef[];
  author: AuthorDetail | null;
}

export interface Profile {
  id: string;
  username: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  website: string | null;
  interests: string[];
  role: UserRole;
  is_banned: boolean;
  is_system: boolean;
  created_at: string;
}

export interface ProfileStats {
  followers: number;
  following: number;
  posts: number;
  articles: number;
}

export interface Post {
  id: string;
  kind: PostKind;
  body: string;
  image_url: string | null;
  image_alt: string | null;
  link_url: string | null;
  created_at: string;
  like_count: number;
  comment_count: number;
  status: ContentStatus;
  author: (AuthorRef & { role?: UserRole }) | null;
  article: { slug: string; title: string; excerpt?: string | null; category: CategoryRef | null } | null;
}

export interface Comment {
  id: string;
  body: string;
  created_at: string;
  parent_id: string | null;
  status: ContentStatus;
  author: AuthorRef | null;
}

export interface NotificationItem {
  id: string;
  kind: NotificationKind;
  is_read: boolean;
  created_at: string;
  post_id: string | null;
  comment_id: string | null;
  message: string | null;
  actor: Pick<AuthorRef, "username" | "full_name" | "avatar_url"> | null;
  article: { slug: string; title: string; category: { slug: string } | null } | null;
}

export interface SearchResults {
  articles: Array<Pick<ArticleListItem, "id" | "slug" | "title" | "excerpt" | "reading_minutes"> & {
    category: CategoryRef;
  }>;
  people: Array<AuthorRef & { role: UserRole; bio: string | null }>;
  categories: CategoryRef[];
}

export type ActionState = {
  ok?: boolean;
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
  redirectTo?: string;
};
