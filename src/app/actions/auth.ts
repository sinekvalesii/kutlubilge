"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { REMEMBER_COOKIE, SITE_URL, isSupabaseConfigured } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";
import { safeNextPath } from "@/lib/utils";
import { fieldErrors, newPasswordSchema, resetRequestSchema, signInSchema, signUpSchema } from "@/lib/validation";

const NOT_CONFIGURED: ActionState = {
  error: "Üyelik sistemi henüz etkin değil: Supabase bağlantısı yapılandırıldığında kayıt ve giriş açılacak.",
};

function authErrorMessage(code?: string, message?: string) {
  const m = (message ?? "").toLowerCase();
  if (code === "user_already_exists" || m.includes("already registered")) return "Bu e-posta adresiyle kayıtlı bir hesap zaten var.";
  if (code === "weak_password" || m.includes("weak")) return "Şifre yeterince güçlü değil. Daha uzun ve tahmin edilmesi zor bir şifre seçin.";
  if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || m.includes("rate limit"))
    return "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.";
  if (code === "email_not_confirmed" || m.includes("not confirmed")) return "E-posta adresinizi henüz doğrulamadınız. Gelen kutunuzu kontrol edin.";
  if (code === "signup_disabled") return "Yeni üyelik şu anda kapalı.";
  return null;
}

export async function signUp(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_CONFIGURED;
  const parsed = signUpSchema.safeParse({
    full_name: formData.get("full_name"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    password_confirm: formData.get("password_confirm"),
    terms: formData.get("terms") ?? undefined,
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), error: "Lütfen işaretli alanları düzeltin." };
  const d = parsed.data;

  const supabase = await createClient();
  const { data: available } = await supabase.rpc("is_username_available", { p_username: d.username });
  if (available === false) return { fieldErrors: { username: "Bu kullanıcı adı alınmış. Başka bir ad deneyin." } };

  const { data, error } = await supabase.auth.signUp({
    email: d.email,
    password: d.password,
    options: {
      data: { full_name: d.full_name, username: d.username },
      emailRedirectTo: `${SITE_URL}/auth/confirm?next=/panel`,
    },
  });
  if (error) return { error: authErrorMessage(error.code, error.message) ?? "Kayıt tamamlanamadı. Lütfen tekrar deneyin." };

  // Supabase, var olan bir e-posta için güvenlik gereği hata yerine boş kimlik listesiyle döner.
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    return { error: "Bu e-posta adresiyle kayıtlı bir hesap zaten var. Giriş yapmayı ya da şifrenizi sıfırlamayı deneyin." };
  }
  if (data.session) redirect("/panel?hosgeldin=1");
  return {
    ok: true,
    message: `Neredeyse hazır! ${d.email} adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıkladıktan sonra giriş yapabilirsiniz.`,
  };
}

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_CONFIGURED;
  const parsed = signInSchema.safeParse({ identifier: formData.get("identifier"), password: formData.get("password") });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const remember = formData.get("remember") === "on";
  const next = safeNextPath(String(formData.get("next") ?? ""), "/panel");

  let email = parsed.data.identifier.toLowerCase();
  if (!email.includes("@")) {
    const admin = createAdminClient();
    if (!admin) return { error: "Kullanıcı adıyla giriş şu an kullanılamıyor; lütfen e-posta adresinizle giriş yapın." };
    const { data } = await admin.rpc("get_login_email", { p_identifier: email });
    if (!data) return { error: "E-posta / kullanıcı adı ya da şifre hatalı." };
    email = String(data);
  }

  const cookieStore = await cookies();
  cookieStore.set(REMEMBER_COOKIE, remember ? "1" : "0", {
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    httpOnly: false,
    ...(remember ? { maxAge: 60 * 60 * 24 * 400 } : {}),
  });

  const supabase = await createClient({ remember });
  const { error } = await supabase.auth.signInWithPassword({ email, password: parsed.data.password });
  if (error) {
    return { error: authErrorMessage(error.code, error.message) ?? "E-posta / kullanıcı adı ya da şifre hatalı." };
  }
  redirect(next);
}

export async function requestPasswordReset(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_CONFIGURED;
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${SITE_URL}/auth/confirm?next=/sifre-yenile`,
  });
  if (error && authErrorMessage(error.code, error.message)?.startsWith("Çok fazla")) {
    return { error: authErrorMessage(error.code, error.message)! };
  }
  // Hesabın var olup olmadığını açığa çıkarmamak için her durumda aynı mesaj.
  return {
    ok: true,
    message: "Bu adrese kayıtlı bir hesap varsa, şifre yenileme bağlantısı birkaç dakika içinde gelen kutunuza ulaşacak.",
  };
}

export async function updatePassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_CONFIGURED;
  const parsed = newPasswordSchema.safeParse({
    password: formData.get("password"),
    password_confirm: formData.get("password_confirm"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Bağlantının süresi dolmuş olabilir. Lütfen yeni bir şifre yenileme bağlantısı isteyin." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    if (error.code === "same_password") return { fieldErrors: { password: "Yeni şifre eskisiyle aynı olamaz." } };
    return { error: authErrorMessage(error.code, error.message) ?? "Şifre güncellenemedi." };
  }
  redirect("/panel?sifre=guncellendi");
}

export async function signOutAction() {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  const cookieStore = await cookies();
  cookieStore.delete(REMEMBER_COOKIE);
  redirect("/");
}
