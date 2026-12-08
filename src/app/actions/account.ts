"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { sessionWithRole } from "@/lib/auth";
import { REMEMBER_COOKIE, SITE_URL, isSupabaseConfigured } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";
import { fieldErrors, newPasswordSchema } from "@/lib/validation";

const NOT_READY: ActionState = { error: "Bu işlem, veritabanı bağlandığında kullanılabilir." };
const EXPIRED: ActionState = { error: "Oturumunuz sona ermiş. Lütfen yeniden giriş yapın." };

/** Hassas işlemlerden önce mevcut şifreyi doğrular. */
async function verifyPassword(email: string | undefined, password: string) {
  if (!email || !password) return false;
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return !error;
}

export async function changeEmail(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole();
  if (!session) return EXPIRED;
  const parsed = z
    .object({ email: z.string().trim().toLowerCase().email("Geçerli bir e-posta adresi girin.").max(254) })
    .safeParse({ email: formData.get("email") });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  if (parsed.data.email === session.user.email) return { fieldErrors: { email: "Bu zaten mevcut e-posta adresiniz." } };

  const { error } = await session.supabase.auth.updateUser(
    { email: parsed.data.email },
    { emailRedirectTo: `${SITE_URL}/auth/confirm?next=/panel/hesap` },
  );
  if (error) {
    if (error.code === "email_exists") return { fieldErrors: { email: "Bu e-posta adresi başka bir hesapta kullanılıyor." } };
    if (error.message?.toLowerCase().includes("rate limit")) return { error: "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin." };
    return { error: "E-posta değişikliği başlatılamadı." };
  }
  return {
    ok: true,
    message: `Onay bağlantısı ${parsed.data.email} adresine gönderildi. Değişiklik, bağlantıya tıkladığınızda tamamlanır (güvenlik gereği eski adresinize de bir onay gidebilir).`,
  };
}

export async function changePassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole();
  if (!session) return EXPIRED;
  const current = String(formData.get("current_password") ?? "");
  const parsed = newPasswordSchema.safeParse({
    password: formData.get("password"),
    password_confirm: formData.get("password_confirm"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  if (!(await verifyPassword(session.user.email, current))) {
    return { fieldErrors: { current_password: "Mevcut şifreniz hatalı." } };
  }
  const { error } = await session.supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    if (error.code === "same_password") return { fieldErrors: { password: "Yeni şifre eskisiyle aynı olamaz." } };
    if (error.code === "weak_password") return { fieldErrors: { password: "Şifre yeterince güçlü değil." } };
    return { error: "Şifre güncellenemedi." };
  }
  return { ok: true, message: "Şifreniz güncellendi." };
}

export async function signOutEverywhere() {
  if (!isSupabaseConfigured) redirect("/");
  const session = await sessionWithRole();
  if (session) await session.supabase.auth.signOut({ scope: "global" });
  (await cookies()).delete(REMEMBER_COOKIE);
  redirect("/giris?cikis=tum");
}

export async function setNewsletter(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole();
  if (!session) return EXPIRED;
  const active = formData.get("active") === "1";
  const { error } = await session.supabase.rpc("set_my_newsletter", { p_active: active });
  if (error) return { error: "Tercihiniz kaydedilemedi." };
  revalidatePath("/panel/bulten");
  return { ok: true, message: active ? "Kutlu Bilge Mektubu'na abone oldunuz." : "Bülten aboneliğiniz sonlandırıldı." };
}

export async function deleteAccount(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return NOT_READY;
  const session = await sessionWithRole();
  if (!session) return EXPIRED;
  if (String(formData.get("confirm") ?? "").trim().toLocaleUpperCase("tr-TR") !== "HESABIMI SİL") {
    return { fieldErrors: { confirm: "Onaylamak için kutuya HESABIMI SİL yazın." } };
  }
  if (!(await verifyPassword(session.user.email, String(formData.get("password") ?? "")))) {
    return { fieldErrors: { password: "Şifreniz hatalı." } };
  }
  if (session.profile.role === "admin") {
    return { error: "Yönetici hesapları silinmeden önce başka bir yöneticiye devredilmeli ve rolü düşürülmelidir." };
  }
  const admin = createAdminClient();
  if (!admin) {
    return { error: "Hesap silme şu an kullanılamıyor (sunucu anahtarı tanımlı değil). Lütfen iletişim sayfasından bize yazın." };
  }

  const uid = session.user.id;
  // Kullanıcının yüklediği görselleri temizle (en iyi çaba)
  for (const folder of ["avatars", "covers", "posts", "articles"]) {
    const { data } = await admin.storage.from("media").list(`${folder}/${uid}`, { limit: 1000 });
    const paths = (data ?? []).map((f) => `${folder}/${uid}/${f.name}`);
    if (paths.length) await admin.storage.from("media").remove(paths);
  }
  const { error } = await admin.auth.admin.deleteUser(uid);
  if (error) return { error: "Hesap silinemedi. Lütfen daha sonra tekrar deneyin." };

  await session.supabase.auth.signOut().catch(() => undefined);
  (await cookies()).delete(REMEMBER_COOKIE);
  redirect("/giris?hesap=silindi");
}
