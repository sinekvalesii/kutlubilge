import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/forms";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Kayıt ol",
  description: "Kutlu Bilge'ye ücretsiz üye olun: yazıları kaydedin, yorum yapın, toplulukta düşüncelerinizi paylaşın.",
  alternates: { canonical: "/kayit" },
};

export default async function RegisterPage() {
  if (await getSession()) redirect("/panel");
  return (
    <AuthShell kicker="Ücretsiz üyelik" title="Kutlu Bilge'ye katılın" lede="Bir dakikadan kısa sürer. Bütün yazılar üyeliksiz de okunabilir; üyelik etkileşim içindir.">
      <RegisterForm />
    </AuthShell>
  );
}
