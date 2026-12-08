/**
 * Ortam değişkenleri. NEXT_PUBLIC_ ile başlayanlar derleme anında koda gömülür;
 * gizli anahtarlar (service role) yalnızca sunucu modüllerinde okunur.
 */
export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** Supabase bağlantısı tanımlı değilse site salt okunur önizleme modunda çalışır. */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl().replace(/\/+$/, "");
export const SITE_NAME = "Kutlu Bilge";
export const SITE_TAGLINE = "Bilginin izinde, düşüncenin ötesinde.";
export const SITE_DESCRIPTION =
  "Kutlu Bilge; bilim, felsefe, tarih, astronomi, psikoloji, arkeoloji ve insan düşüncesi üzerine kaynaklı, derinlikli ve özenle yayımlanan bir dijital yayın platformudur.";

/** "Beni hatırla" seçilmediğinde oturum çerezleri tarayıcı kapanınca silinir. */
export const REMEMBER_COOKIE = "kb-remember";
