"use server";

import { revalidatePath } from "next/cache";
import { SITE_URL, isSupabaseConfigured } from "@/lib/env";
import { sessionWithRole } from "@/lib/auth";
import { isMediaUrl } from "@/lib/media";
import type { ActionState } from "@/lib/types";
import { fieldErrors, postSchema } from "@/lib/validation";

/** Paylaşılan bağlantı bu sitedeki bir yazıyı gösteriyorsa kısa adını döndürür. */
function ownArticleSlug(url: string | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const site = new URL(SITE_URL);
    if (u.hostname.replace(/^www\./, "") !== site.hostname.replace(/^www\./, "")) return null;
    const parts = u.pathname.split("/").filter(Boolean);
    return parts.length === 2 && /^[a-z0-9-]+$/.test(parts[1]) ? parts[1] : null;
  } catch {
    return null;
  }
}

export async function createPost(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return { error: "Topluluk, veritabanı bağlandığında etkinleşecek." };
  const session = await sessionWithRole();
  if (!session) return { error: "Paylaşım yapmak için giriş yapmalısınız." };

  const parsed = postSchema.safeParse({
    kind: formData.get("kind") ?? "dusunce",
    body: formData.get("body") ?? "",
    image_url: formData.get("image_url") ?? "",
    image_alt: formData.get("image_alt") ?? "",
    link_url: formData.get("link_url") ?? "",
    article_slug: formData.get("article_slug") ?? "",
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), error: "Lütfen işaretli alanları kontrol edin." };
  const d = parsed.data;

  // Görsel yalnızca kullanıcının kendi klasöründen gelebilir (Storage RLS ile de korunur).
  if (d.image_url && !isMediaUrl(d.image_url, "posts", session.user.id)) {
    return { error: "Görsel doğrulanamadı. Lütfen görseli yeniden yükleyin." };
  }
  if (d.kind === "baglanti" && !d.link_url && !d.article_slug) {
    return { fieldErrors: { link_url: "Paylaşmak istediğiniz bağlantıyı ekleyin." } };
  }

  let articleId: string | null = null;
  let linkUrl = d.link_url;
  const slug = d.article_slug ?? ownArticleSlug(linkUrl);
  if (slug) {
    const { data } = await session.supabase.from("articles").select("id").eq("slug", slug).maybeSingle();
    if (data) {
      articleId = (data as { id: string }).id;
      linkUrl = null;
    }
  }

  const { data, error } = await session.supabase
    .from("posts")
    .insert({
      author_id: session.user.id,
      kind: d.kind,
      body: d.body,
      image_url: d.image_url,
      image_alt: d.image_url ? d.image_alt : null,
      link_url: linkUrl,
      article_id: articleId,
    })
    .select("id")
    .single();

  if (error) {
    if (error.code === "KB429") return { error: error.message };
    if (error.code === "42501") return { error: "Paylaşım yapma izniniz bulunmuyor." };
    return { error: "Paylaşım yayımlanamadı. Lütfen tekrar deneyin." };
  }
  revalidatePath("/topluluk");
  revalidatePath(`/uye/${session.profile.username}`);
  return { ok: true, message: "Paylaşımınız yayımlandı.", redirectTo: `/topluluk/${(data as { id: string }).id}` };
}
