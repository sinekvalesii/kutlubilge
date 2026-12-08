"use server";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function subscribeNewsletter(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const source = String(formData.get("source") ?? "site").slice(0, 40);
  if (!EMAIL_RE.test(email) || email.length > 254) return { error: "Geçerli bir e-posta adresi girin." };
  if (!isSupabaseConfigured) {
    return { error: "Bülten aboneliği, site veritabanına bağlandığında etkinleşecek." };
  }
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("subscribe_newsletter", { p_email: email, p_source: source });
  if (error) return { error: "Abonelik kaydedilemedi. Lütfen biraz sonra tekrar deneyin." };
  if (data === "already") return { ok: true, message: "Bu adres zaten listemizde. İlginiz için teşekkürler." };
  if (data === "resubscribed") return { ok: true, message: "Aboneliğiniz yeniden etkinleştirildi." };
  return { ok: true, message: "Aboneliğiniz alındı. Kutlu Bilge Mektubu'na hoş geldiniz." };
}

export async function unsubscribe(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return { error: "Bülten sistemi henüz etkin değil." };
  const token = String(formData.get("token") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(token)) return { error: "Geçersiz bağlantı." };
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("unsubscribe_newsletter", { p_token: token });
  if (error) return { error: "İşlem tamamlanamadı. Lütfen tekrar deneyin." };
  if (data === false) return { error: "Bu bağlantıya ait bir abonelik bulunamadı." };
  return { ok: true, message: "Bülten listesinden çıkarıldınız. Bir daha e-posta almayacaksınız." };
}
