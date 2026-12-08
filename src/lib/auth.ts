import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/lib/types";
import { PROFILE_COLUMNS } from "@/lib/data/profiles";

export interface Session {
  user: User;
  profile: Profile;
  supabase: SupabaseClient;
}

/**
 * Oturumdaki kullanıcıyı ve profilini döndürür. Kimlik, Supabase Auth sunucusunda
 * doğrulanır (getUser). Rol bilgisi her istekte veritabanından okunur.
 */
export const getSession = cache(async (): Promise<Session | null> => {
  // Oturuma bağlı sayfalar her zaman istek anında üretilir (statik önbelleğe alınmaz).
  await connection();
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select(PROFILE_COLUMNS).eq("id", user.id).maybeSingle();
  if (!profile) return null;
  return { user, profile: profile as unknown as Profile, supabase };
});

export async function requireSession(next = "/panel"): Promise<Session> {
  const session = await getSession();
  if (!session) redirect(`/giris?next=${encodeURIComponent(next)}`);
  return session;
}

/** Yetkisiz rollerde panele yönlendirir. Yönetim sayfalarının ve eylemlerinin ilk savunma hattı. */
export async function requireRole(roles: UserRole[], next = "/yonetim"): Promise<Session> {
  const session = await requireSession(next);
  if (!roles.includes(session.profile.role) || session.profile.is_banned) redirect("/panel?yetki=yok");
  return session;
}

/** Server Action'lar için: yönlendirme yerine null döner. */
export async function sessionWithRole(roles?: UserRole[]): Promise<Session | null> {
  const session = await getSession();
  if (!session || session.profile.is_banned) return null;
  if (roles && !roles.includes(session.profile.role)) return null;
  return session;
}
