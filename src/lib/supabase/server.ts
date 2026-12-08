import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { REMEMBER_COOKIE, SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "@/lib/env";

export function sessionOnly(options: CookieOptions): CookieOptions {
  const rest = { ...options };
  delete rest.maxAge;
  delete rest.expires;
  return rest;
}

/**
 * İstek çerezlerini okuyan sunucu istemcisi — oturum gerektiren sayfalar,
 * Server Action'lar ve Route Handler'lar için. Tüm sorgular RLS'ye tabidir.
 */
export async function createClient(options: { remember?: boolean } = {}): Promise<SupabaseClient> {
  if (!isSupabaseConfigured) throw new Error("Supabase yapılandırılmamış.");
  const cookieStore = await cookies();
  const remember = options.remember ?? cookieStore.get(REMEMBER_COOKIE)?.value !== "0";

  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, remember ? options : sessionOnly(options));
          }
        } catch {
          // Server Component içinden çağrıldığında çerez yazılamaz; oturum yenilemesini proxy üstlenir.
        }
      },
    },
  });
}

/**
 * Çerez okumayan, oturumsuz istemci. Herkese açık içerik için kullanılır;
 * böylece sayfalar statik üretilip (ISR) önbelleğe alınabilir.
 */
export function createPublicClient(): SupabaseClient {
  if (!isSupabaseConfigured) throw new Error("Supabase yapılandırılmamış.");
  return createSupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
