import type { NotificationItem } from "./types";

export const NOTIFICATION_SELECT: string =
  "id, kind, is_read, created_at, post_id, comment_id, message, actor:profiles!notifications_actor_id_fkey(username, full_name, avatar_url), article:articles!notifications_article_id_fkey(slug, title, category:categories!articles_category_id_fkey(slug))";

export function describeNotification(n: NotificationItem) {
  const who = n.actor?.full_name ?? "Bir üye";
  const title = n.article?.title ? `“${n.article.title}”` : "";
  switch (n.kind) {
    case "follow":
      return `${who} sizi takip etmeye başladı.`;
    case "article_like":
      return `${who} ${title} yazınızı beğendi.`;
    case "article_comment":
      return `${who} ${title} yazınıza yorum yaptı.`;
    case "comment_reply":
      return `${who} yorumunuza yanıt verdi.`;
    case "post_like":
      return `${who} paylaşımınızı beğendi.`;
    case "post_comment":
      return `${who} paylaşımınıza yorum yaptı.`;
    default:
      return n.message ?? "Yeni bir bildiriminiz var.";
  }
}

export function notificationHref(n: NotificationItem) {
  if (n.article?.category) {
    const anchor = n.kind === "article_comment" || n.kind === "comment_reply" ? "#yorumlar" : "";
    return `/${n.article.category.slug}/${n.article.slug}${anchor}`;
  }
  if (n.post_id) return `/topluluk/${n.post_id}`;
  if (n.kind === "follow" && n.actor) return `/uye/${n.actor.username}`;
  return "/panel/bildirimler";
}
