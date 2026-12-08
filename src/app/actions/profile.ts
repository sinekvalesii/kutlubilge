"use server";

import { revalidatePath } from "next/cache";
import { sessionWithRole } from "@/lib/auth";
import { getCategories } from "@/lib/data/categories";
import { isSupabaseConfigured } from "@/lib/env";
import { isMediaUrl, mediaPathFromUrl } from "@/lib/media";
import type { ActionState } from "@/lib/types";
import { fieldErrors, profileSchema } from "@/lib/validation";

export async function updateProfile(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return { error: "Profil düzenleme, veritabanı bağlandığında etkinleşecek." };
  const session = await sessionWithRole();
  if (!session) return { error: "Oturumunuz sona ermiş. Lütfen yeniden giriş yapın." };
  const current = session.profile;

  const parsed = profileSchema.safeParse({
    full_name: formData.get("full_name") ?? "",
    username: formData.get("username") ?? "",
    bio: formData.get("bio") ?? "",
    website: formData.get("website") ?? "",
    interests: formData.getAll("interests").map(String),
    avatar_url: formData.get("avatar_url") ?? "",
    cover_url: formData.get("cover_url") ?? "",
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), error: "Lütfen işaretli alanları düzeltin." };
  const d = parsed.data;

  // Görseller yalnızca kişinin kendi depolama klasöründen ya da mevcut değerden gelebilir.
  const uid = session.user.id;
  if (d.avatar_url && d.avatar_url !== current.avatar_url && !isMediaUrl(d.avatar_url, "avatars", uid)) {
    return { error: "Profil fotoğrafı doğrulanamadı. Lütfen yeniden yükleyin." };
  }
  if (d.cover_url && d.cover_url !== current.cover_url && !isMediaUrl(d.cover_url, "covers", uid)) {
    return { error: "Kapak görseli doğrulanamadı. Lütfen yeniden yükleyin." };
  }

  const validSlugs = new Set((await getCategories()).map((c) => c.slug));
  const interests = [...new Set(d.interests.filter((s) => validSlugs.has(s)))];

  if (d.username !== current.username) {
    const { data: available } = await session.supabase.rpc("is_username_available", { p_username: d.username });
    if (available === false) return { fieldErrors: { username: "Bu kullanıcı adı alınmış." } };
  }

  const { error } = await session.supabase
    .from("profiles")
    .update({
      full_name: d.full_name,
      username: d.username,
      bio: d.bio,
      website: d.website,
      interests,
      avatar_url: d.avatar_url,
      cover_url: d.cover_url,
    })
    .eq("id", uid);

  if (error) {
    if (error.code === "23505") return { fieldErrors: { username: "Bu kullanıcı adı alınmış." } };
    if (error.code === "23514") return { error: "Girilen bilgilerden biri kurallara uymuyor. Lütfen kontrol edin." };
    return { error: "Profil kaydedilemedi. Lütfen tekrar deneyin." };
  }

  // Değiştirilen eski görselleri depodan temizle (en iyi çaba).
  const stale = [
    current.avatar_url !== d.avatar_url && isMediaUrl(current.avatar_url, "avatars", uid) ? current.avatar_url : null,
    current.cover_url !== d.cover_url && isMediaUrl(current.cover_url, "covers", uid) ? current.cover_url : null,
  ]
    .map((u) => (u ? mediaPathFromUrl(u) : null))
    .filter((p): p is string => Boolean(p));
  if (stale.length) await session.supabase.storage.from("media").remove(stale);

  revalidatePath(`/uye/${current.username}`);
  if (d.username !== current.username) revalidatePath(`/uye/${d.username}`);
  revalidatePath("/panel", "layout");
  return { ok: true, message: "Profiliniz güncellendi.", redirectTo: `/uye/${d.username}` };
}
