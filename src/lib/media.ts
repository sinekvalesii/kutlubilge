import { SUPABASE_URL } from "./env";

/** Supabase Storage "media" kovasının herkese açık adres öneki. */
export const MEDIA_PUBLIC_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/media/`;

export type MediaFolder = "avatars" | "covers" | "posts" | "articles";

/** Adres, media kovasında (isteğe bağlı olarak belirli bir klasör/kullanıcı altında) mı? */
export function isMediaUrl(url: string | null | undefined, folder?: MediaFolder, userId?: string) {
  if (!url || !SUPABASE_URL) return false;
  if (!url.startsWith(MEDIA_PUBLIC_PREFIX)) return false;
  const rest = url.slice(MEDIA_PUBLIC_PREFIX.length);
  if (rest.includes("..") || /[\s"'<>]/.test(rest)) return false;
  if (folder && !rest.startsWith(`${folder}/`)) return false;
  if (folder && userId && !rest.startsWith(`${folder}/${userId}/`)) return false;
  return true;
}

/** Media kovasındaki nesnenin kova içi yolu: "posts/<uid>/dosya.webp" */
export function mediaPathFromUrl(url: string) {
  return url.startsWith(MEDIA_PUBLIC_PREFIX) ? decodeURIComponent(url.slice(MEDIA_PUBLIC_PREFIX.length)) : null;
}

/** Sitenin kendi statik görselleri (public/ klasörü). */
export function isLocalAsset(url: string | null | undefined) {
  return Boolean(url && /^\/(art|brand|figures|images)\/[a-z0-9/_.-]+\.(svg|png|jpe?g|webp|avif)$/i.test(url));
}

/**
 * Kapak, profil ve kategori görselleri için izinli kaynaklar: yerel varlıklar ya da
 * Supabase Storage. (next/image yalnızca bu kaynaklar için yapılandırılmıştır.)
 */
export function isAllowedImageSource(url: string | null | undefined) {
  return isLocalAsset(url) || isMediaUrl(url);
}
