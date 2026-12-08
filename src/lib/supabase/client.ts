"use client";

import { createBrowserClient, parseCookieHeader, serializeCookieHeader } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { REMEMBER_COOKIE, SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "@/lib/env";

let browserClient: SupabaseClient | null = null;

/**
 * Tarayıcı istemcisi (tekil). Beğeni, kaydetme, takip, yorum gibi etkileşimler
 * doğrudan bu istemciyle yapılır; yetki kontrolünü veritabanındaki RLS politikaları üstlenir.
 */
export function getBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (browserClient) return browserClient;

  browserClient = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return parseCookieHeader(document.cookie).map(({ name, value }) => ({ name, value: value ?? "" }));
      },
      setAll(cookiesToSet) {
        const remember = !document.cookie.split("; ").some((c) => c === `${REMEMBER_COOKIE}=0`);
        for (const { name, value, options } of cookiesToSet) {
          const opts = { ...options };
          if (!remember && value) {
            delete opts.maxAge;
            delete opts.expires;
          }
          document.cookie = serializeCookieHeader(name, value, opts);
        }
      },
    },
  });
  return browserClient;
}
