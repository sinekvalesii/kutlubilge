"use server";

import { revalidatePath } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { sessionWithRole } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { formatDateTime } from "@/lib/format";
import { sanitizeArticleHtml, sanitizeInlineHtml } from "@/lib/html";
import { isAllowedImageSource } from "@/lib/media";
import { isEditor } from "@/lib/roles";
import type { ActionState, ArticleStatus, UserRole } from "@/lib/types";
import { isSafeHttpUrl, slugify } from "@/lib/utils";
import { articleSchema, categorySchema, fieldErrors } from "@/lib/validation";

/*
 * Yönetim eylemleri. Her eylem önce oturumu ve rolü sunucuda doğrular; ardından
 * isteği kullanıcının kendi oturumuyla (RLS'ye tabi) çalıştırır. Böylece arayüzde
 * gizlenen bir düğme atlatılsa bile veritabanı yetkisiz işlemi reddeder.
 */

const STAFF: UserRole[] = ["admin", "editor", "yazar"];
const EDITORS: UserRole[] = ["admin", "editor"];
const ADMINS: UserRole[] = ["admin"];
const DENIED: ActionState = { error: "Bu işlem için yetkiniz yok." };
const NOT_READY: ActionState = { error: "Yönetim işlemleri, veritabanı bağlandığında kullanılabilir." };

const uuid = z.string().uuid();

function refreshSite() {
  // Yayın içeriği değiştiğinde ana sayfa, kategori ve yazı sayfalarının önbelleğini yenile.
  revalidatePath("/", "layout");
}

function dbError(code: string | undefined, fallback: string): ActionState {
  if (code === "42501") return DENIED;
  if (code === "KB429") return { error: "Çok fazla işlem yapıldı; lütfen biraz bekleyin." };
  return { error: fallback };
}

/* ───────────────────────────── Yazılar ───────────────────────────── */

export type SaveIntent = "draft" | "review" | "publish" | "update";

async function syncTags(supabase: SupabaseClient, articleId: string, names: string[]) {
  const seen = new Set<string>();
  const tags = names
    .map((n) => ({ name: n.trim().replace(/\s+/g, " ").slice(0, 60), slug: slugify(n, 60) }))
    .filter((t) => t.slug && t.name && !seen.has(t.slug) && seen.add(t.slug));

  const { error: delError } = await supabase.from("article_tags").delete().eq("article_id", articleId);
  if (delError) return delError;
  if (tags.length === 0) return null;
  const { error: upError } = await supabase.from("tags").upsert(tags, { onConflict: "slug", ignoreDuplicates: true });
  if (upError) return upError;
  const { data, error } = await supabase.from("tags").select("id, slug").in("slug", tags.map((t) => t.slug));
  if (error) return error;
  const rows = ((data ?? []) as Array<{ id: string }>).map((t) => ({ article_id: articleId, tag_id: t.id }));
  const { error: insError } = await supabase.from("article_tags").insert(rows);
  return insError;
}

export async function saveArticle(input: unknown, intent: SaveIntent): Promise<ActionState & { id?: string; status?: ArticleStatus }> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(STAFF);
  if (!session) return DENIED;
  const { supabase, user, profile } = session;
  const editor = isEditor(profile.role);

  const parsed = articleSchema.safeParse(input);
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), error: "Lütfen işaretli alanları düzeltin." };
  const d = parsed.data;

  type Existing = { id: string; status: ArticleStatus; author_id: string | null; published_at: string | null };
  let existing: Existing | null = null;
  if (d.id) {
    const { data } = await supabase.from("articles").select("id, status, author_id, published_at").eq("id", d.id).maybeSingle();
    if (!data) return { error: "Yazı bulunamadı ya da düzenleme yetkiniz yok." };
    const found = data as unknown as Existing;
    existing = found;
    if (!editor && (found.author_id !== user.id || !["draft", "review"].includes(found.status))) {
      return { error: "Yayımlanmış ya da başkasına ait yazıları yalnızca editörler düzenleyebilir." };
    }
  }

  let status: ArticleStatus;
  if (intent === "draft") status = "draft";
  else if (intent === "review") status = "review";
  else if (intent === "publish") {
    if (!editor) return { error: "Yayımlama yetkisi editör ve yöneticilerdedir. Yazınızı incelemeye gönderebilirsiniz." };
    status = "published";
  } else {
    status = existing?.status ?? "draft";
    if (!editor && !["draft", "review"].includes(status)) status = "draft";
  }

  let publishedAt: string | null = null;
  if (d.published_at) {
    const t = new Date(d.published_at);
    if (Number.isNaN(t.getTime())) return { fieldErrors: { published_at: "Geçerli bir tarih seçin." } };
    publishedAt = t.toISOString();
  }
  if ((status === "published" || status === "scheduled") && !publishedAt) {
    publishedAt = existing?.published_at ?? new Date().toISOString();
  }

  if (d.cover_image && !isAllowedImageSource(d.cover_image)) {
    return { fieldErrors: { cover_image: "Kapak görseli yalnızca yüklenen görsellerden ya da sitenin kendi görsellerinden seçilebilir." } };
  }

  let authorId: string | null = existing?.author_id ?? user.id;
  if (editor && d.author_id && d.author_id !== authorId) {
    const { data: author } = await supabase.from("profiles").select("id, role").eq("id", d.author_id).maybeSingle();
    if (!author || !STAFF.includes((author as { role: UserRole }).role)) {
      return { fieldErrors: { author_id: "Yazar olarak yalnızca yazar, editör ya da yönetici seçilebilir." } };
    }
    authorId = d.author_id;
  }

  const row = {
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt,
    content: sanitizeArticleHtml(d.content),
    footnotes: d.footnotes.map((f) => ({ n: f.n, text: sanitizeInlineHtml(f.text) })).filter((f) => f.text),
    bibliography: d.bibliography
      .map((b) => ({ text: sanitizeInlineHtml(b.text), url: b.url && isSafeHttpUrl(b.url) ? b.url : null }))
      .filter((b) => b.text),
    cover_image: d.cover_image,
    cover_alt: d.cover_alt,
    cover_caption: d.cover_caption,
    category_id: d.category_id,
    author_id: authorId,
    status,
    published_at: publishedAt,
    seo_title: d.seo_title,
    seo_description: d.seo_description,
    canonical_url: d.canonical_url,
    ...(editor ? { is_editors_pick: d.is_editors_pick, is_sample: d.is_sample } : {}),
  };

  const query = existing
    ? supabase.from("articles").update(row).eq("id", existing.id)
    : supabase.from("articles").insert(row);
  const { data: saved, error } = await query.select("id, status, published_at").single();
  if (error || !saved) {
    if (error?.code === "23505") return { fieldErrors: { slug: "Bu kısa ad başka bir yazıda kullanılıyor." } };
    if (error?.code === "23503") return { fieldErrors: { category_id: "Seçilen kategori bulunamadı." } };
    if (error?.code === "23514") return { error: "Bazı alanlar kurallara uymuyor (başlık 3–200, spot en fazla 500 karakter)." };
    return dbError(error?.code, "Yazı kaydedilemedi. Lütfen tekrar deneyin.");
  }
  const result = saved as { id: string; status: ArticleStatus; published_at: string | null };

  const tagError = await syncTags(supabase, result.id, d.tags);
  refreshSite();

  const message =
    result.status === "published"
      ? "Yazı yayımlandı."
      : result.status === "scheduled"
        ? `Yazı ${formatDateTime(result.published_at)} tarihinde yayımlanmak üzere zamanlandı.`
        : result.status === "review"
          ? "Yazı incelemeye gönderildi."
          : result.status === "archived"
            ? "Arşivdeki yazı güncellendi."
            : "Taslak kaydedildi.";
  return {
    ok: true,
    id: result.id,
    status: result.status,
    message: tagError ? `${message} (Etiketler kaydedilemedi.)` : message,
  };
}

export async function deleteArticle(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(STAFF);
  if (!session) return DENIED;
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "Geçersiz istek." };
  const { data, error } = await session.supabase.from("articles").delete().eq("id", id.data).select("id");
  if (error) return dbError(error.code, "Yazı silinemedi.");
  if (!data?.length) return { error: "Yazı silinemedi: yalnızca kendi taslaklarınızı silebilirsiniz." };
  refreshSite();
  return { ok: true, message: "Yazı silindi.", redirectTo: "/yonetim/makaleler" };
}

export async function setArticleStatus(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const id = uuid.safeParse(formData.get("id"));
  const status = z.enum(["draft", "review", "published", "archived"]).safeParse(formData.get("status"));
  if (!id.success || !status.success) return { error: "Geçersiz istek." };
  const patch: Record<string, unknown> = { status: status.data };
  if (status.data === "published") {
    const { data } = await session.supabase.from("articles").select("published_at").eq("id", id.data).maybeSingle();
    if (!(data as { published_at: string | null } | null)?.published_at) patch.published_at = new Date().toISOString();
  }
  const { error } = await session.supabase.from("articles").update(patch).eq("id", id.data);
  if (error) return dbError(error.code, "Durum güncellenemedi.");
  refreshSite();
  const labels = { draft: "Yazı taslağa alındı.", review: "Yazı incelemeye alındı.", published: "Yazı yayımlandı.", archived: "Yazı arşivlendi." };
  return { ok: true, message: labels[status.data] };
}

export async function setHeadline(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const raw = formData.get("id");
  const id = raw ? uuid.safeParse(raw) : null;
  if (id && !id.success) return { error: "Geçersiz istek." };
  const { error } = await session.supabase.rpc("set_headline", { p_article_id: id ? id.data : null });
  if (error) return dbError(error.code, "Manşet güncellenemedi.");
  refreshSite();
  return { ok: true, message: id ? "Manşet güncellendi." : "Manşet kaldırıldı; ana sayfa editörün seçimini kullanacak." };
}

export async function toggleEditorsPick(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "Geçersiz istek." };
  const value = formData.get("value") === "1";
  const { error } = await session.supabase.from("articles").update({ is_editors_pick: value }).eq("id", id.data);
  if (error) return dbError(error.code, "Seçki güncellenemedi.");
  refreshSite();
  return { ok: true, message: value ? "Editörün seçimine eklendi." : "Editörün seçiminden çıkarıldı." };
}

/* ───────────────────────────── Kategoriler ve etiketler ───────────────────────────── */

export async function saveCategory(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const parsed = categorySchema.safeParse({
    id: formData.get("id") ?? "",
    name: formData.get("name") ?? "",
    slug: formData.get("slug") ?? "",
    numeral: formData.get("numeral") ?? "",
    description: formData.get("description") ?? "",
    long_description: formData.get("long_description") ?? "",
    subtopics: String(formData.get("subtopics") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    cover_image: formData.get("cover_image") ?? "",
    sort_order: formData.get("sort_order") ?? 0,
    show_in_nav: formData.get("show_in_nav") === "on",
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), error: "Lütfen işaretli alanları düzeltin." };
  const { id, ...row } = parsed.data;
  if (row.cover_image && !isAllowedImageSource(row.cover_image)) {
    return { fieldErrors: { cover_image: "Görsel yolu /art/… biçiminde ya da Supabase depolama adresi olmalı." } };
  }
  const { error } = id
    ? await session.supabase.from("categories").update(row).eq("id", id)
    : await session.supabase.from("categories").insert(row);
  if (error) {
    if (error.code === "23505") return { fieldErrors: { slug: "Bu kısa ad başka bir kategoride kullanılıyor." } };
    if (error.code === "23514") return { fieldErrors: { slug: "Bu kısa ad sistem sayfalarından biri için ayrılmış." } };
    return dbError(error.code, "Kategori kaydedilemedi.");
  }
  refreshSite();
  return { ok: true, message: id ? "Kategori güncellendi." : "Kategori oluşturuldu." };
}

export async function deleteCategory(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(ADMINS);
  if (!session) return { error: "Kategorileri yalnızca yöneticiler silebilir." };
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "Geçersiz istek." };
  const { error } = await session.supabase.from("categories").delete().eq("id", id.data);
  if (error) {
    if (error.code === "23503") return { error: "Bu kategoride yazılar var. Önce yazıları başka bir kategoriye taşıyın." };
    return dbError(error.code, "Kategori silinemedi.");
  }
  refreshSite();
  return { ok: true, message: "Kategori silindi." };
}

export async function saveTag(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const name = String(formData.get("name") ?? "").trim().replace(/\s+/g, " ");
  const slug = slugify(String(formData.get("slug") ?? "") || name, 60);
  const id = formData.get("id") ? uuid.safeParse(formData.get("id")) : null;
  if (name.length < 1 || name.length > 60 || !slug) return { fieldErrors: { name: "Etiket adı 1–60 karakter olmalı." } };
  if (id && !id.success) return { error: "Geçersiz istek." };
  const { error } = id
    ? await session.supabase.from("tags").update({ name, slug }).eq("id", id.data)
    : await session.supabase.from("tags").insert({ name, slug });
  if (error) {
    if (error.code === "23505") return { fieldErrors: { name: "Bu etiket zaten var." } };
    return dbError(error.code, "Etiket kaydedilemedi.");
  }
  refreshSite();
  return { ok: true, message: id ? "Etiket güncellendi." : "Etiket oluşturuldu." };
}

export async function deleteTag(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "Geçersiz istek." };
  const { error } = await session.supabase.from("tags").delete().eq("id", id.data);
  if (error) return dbError(error.code, "Etiket silinemedi.");
  refreshSite();
  return { ok: true, message: "Etiket silindi." };
}

/* ───────────────────────────── Kullanıcılar ───────────────────────────── */

export async function setUserRole(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(ADMINS);
  if (!session) return { error: "Rolleri yalnızca yöneticiler değiştirebilir." };
  const id = uuid.safeParse(formData.get("id"));
  const role = z.enum(["admin", "editor", "yazar", "uye"]).safeParse(formData.get("role"));
  if (!id.success || !role.success) return { error: "Geçersiz istek." };
  if (id.data === session.user.id) return { error: "Kendi rolünüzü değiştiremezsiniz." };
  const { data, error } = await session.supabase.from("profiles").update({ role: role.data }).eq("id", id.data).select("username");
  if (error || !data?.length) return dbError(error?.code, "Rol güncellenemedi.");
  revalidatePath("/yonetim/kullanicilar");
  return { ok: true, message: "Rol güncellendi." };
}

export async function setUserBan(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(ADMINS);
  if (!session) return { error: "Bu işlemi yalnızca yöneticiler yapabilir." };
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "Geçersiz istek." };
  if (id.data === session.user.id) return { error: "Kendinizi engelleyemezsiniz." };
  const banned = formData.get("value") === "1";
  const { data, error } = await session.supabase.from("profiles").update({ is_banned: banned }).eq("id", id.data).select("username");
  if (error || !data?.length) return dbError(error?.code, "İşlem tamamlanamadı.");
  revalidatePath("/yonetim/kullanicilar");
  return { ok: true, message: banned ? "Hesap askıya alındı." : "Hesap yeniden etkinleştirildi." };
}

/* ───────────────────────────── Moderasyon ───────────────────────────── */

export async function moderate(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(EDITORS);
  if (!session) return DENIED;
  const table = z.enum(["comments", "posts", "post_comments"]).safeParse(formData.get("table"));
  const op = z.enum(["hide", "show", "delete"]).safeParse(formData.get("op"));
  const id = uuid.safeParse(formData.get("id"));
  if (!table.success || !op.success || !id.success) return { error: "Geçersiz istek." };

  const q = session.supabase.from(table.data);
  const { error } =
    op.data === "delete"
      ? await q.delete().eq("id", id.data)
      : await q.update({ status: op.data === "hide" ? "hidden" : "visible" }).eq("id", id.data);
  if (error) return dbError(error.code, "İşlem tamamlanamadı.");
  revalidatePath(table.data === "comments" ? "/yonetim/yorumlar" : "/yonetim/topluluk");
  if (table.data !== "comments") revalidatePath("/topluluk");
  return { ok: true, message: op.data === "delete" ? "Kalıcı olarak silindi." : op.data === "hide" ? "Gizlendi." : "Yeniden görünür." };
}

/* ───────────────────────────── Bülten ───────────────────────────── */

export async function deleteSubscriber(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole(ADMINS);
  if (!session) return { error: "Aboneleri yalnızca yöneticiler silebilir." };
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "Geçersiz istek." };
  const { error } = await session.supabase.from("newsletter_subscribers").delete().eq("id", id.data);
  if (error) return dbError(error.code, "Abone silinemedi.");
  revalidatePath("/yonetim/bulten");
  return { ok: true, message: "Abone listeden silindi." };
}

/* ───────────────────────────── İletişim mesajları ───────────────────────────── */

export async function handleMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const op = z.enum(["read", "unread", "delete"]).safeParse(formData.get("op"));
  const id = uuid.safeParse(formData.get("id"));
  if (!op.success || !id.success) return { error: "Geçersiz istek." };
  const session = await sessionWithRole(op.data === "delete" ? ADMINS : EDITORS);
  if (!session) return DENIED;
  const q = session.supabase.from("contact_messages");
  const { error } =
    op.data === "delete" ? await q.delete().eq("id", id.data) : await q.update({ is_read: op.data === "read" }).eq("id", id.data);
  if (error) return dbError(error.code, "İşlem tamamlanamadı.");
  revalidatePath("/yonetim/mesajlar");
  return { ok: true, message: op.data === "delete" ? "Mesaj silindi." : op.data === "read" ? "Okundu olarak işaretlendi." : "Okunmadı olarak işaretlendi." };
}
