import type { ArticleStatus, PostKind, UserRole } from "./types";

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Yönetici",
  editor: "Editör",
  yazar: "Yazar",
  uye: "Üye",
};

export const STATUS_LABELS: Record<ArticleStatus, string> = {
  draft: "Taslak",
  review: "İncelemede",
  scheduled: "Zamanlanmış",
  published: "Yayında",
  archived: "Arşivde",
};

export const POST_KIND_LABELS: Record<PostKind, string> = {
  dusunce: "Düşünce",
  kesif: "Keşif",
  soru: "Soru",
  baglanti: "Bağlantı",
};

export const isStaff = (role?: UserRole | null) => role === "admin" || role === "editor" || role === "yazar";
export const isEditor = (role?: UserRole | null) => role === "admin" || role === "editor";
export const isAdmin = (role?: UserRole | null) => role === "admin";
export const canPublish = isEditor;
