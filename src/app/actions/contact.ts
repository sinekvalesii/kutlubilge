"use server";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";
import { contactSchema, fieldErrors } from "@/lib/validation";

export async function sendContactMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return { error: "İletişim formu, veritabanı bağlandığında etkinleşecek." };
  // Bot tuzağı: görünmez alan doluysa sessizce başarılı say.
  if (String(formData.get("website") ?? "").trim()) return { ok: true, message: "Mesajınız alındı." };
  const parsed = contactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    subject: formData.get("subject") ?? "",
    body: formData.get("body") ?? "",
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), error: "Lütfen işaretli alanları kontrol edin." };
  const supabase = await createClient();
  const { error } = await supabase.rpc("submit_contact_message", {
    p_name: parsed.data.name,
    p_email: parsed.data.email,
    p_subject: parsed.data.subject,
    p_body: parsed.data.body,
  });
  if (error) return { error: error.code === "KB429" ? error.message : "Mesajınız gönderilemedi. Lütfen tekrar deneyin." };
  return { ok: true, message: "Mesajınız yayın kuruluna ulaştı. Teşekkür ederiz." };
}
