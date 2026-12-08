import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils";

const OTP_TYPES: EmailOtpType[] = ["signup", "invite", "magiclink", "recovery", "email_change", "email"];

/**
 * E-posta doğrulama ve şifre yenileme bağlantılarının dönüş adresi.
 * Hem token_hash (önerilen e-posta şablonu) hem de PKCE "code" akışını destekler.
 */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const code = url.searchParams.get("code");
  const next = safeNextPath(url.searchParams.get("next"), "/panel");

  const fail = NextResponse.redirect(new URL("/giris?hata=dogrulama", request.url));
  if (!isSupabaseConfigured) return fail;

  const supabase = await createClient();
  if (tokenHash && type && OTP_TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      const target = type === "recovery" ? "/sifre-yenile" : type === "signup" || type === "email" ? `${next}${next.includes("?") ? "&" : "?"}dogrulandi=1` : next;
      return NextResponse.redirect(new URL(target, request.url));
    }
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }
  return fail;
}
