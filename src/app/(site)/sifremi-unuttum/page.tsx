import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotForm } from "@/components/auth/forms";

export const metadata: Metadata = {
  title: "Şifremi unuttum",
  robots: { index: false, follow: true },
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      kicker="Hesap kurtarma"
      title="Şifrenizi mi unuttunuz?"
      lede="Hesabınıza kayıtlı e-posta adresini yazın; şifrenizi yenilemeniz için bir bağlantı gönderelim."
      aside="quote"
    >
      <ForgotForm />
    </AuthShell>
  );
}
