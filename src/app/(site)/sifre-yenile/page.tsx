import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { NewPasswordForm } from "@/components/auth/forms";
import { Notice } from "@/components/ui";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Yeni şifre belirle",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage() {
  const session = await getSession();
  return (
    <AuthShell kicker="Hesap kurtarma" title="Yeni şifrenizi belirleyin" aside="quote">
      {session ? (
        <NewPasswordForm />
      ) : (
        <div className="space-y-5">
          <Notice tone="danger">
            Şifre yenileme bağlantısı geçersiz ya da süresi dolmuş. Lütfen yeni bir bağlantı isteyin.
          </Notice>
          <Link href="/sifremi-unuttum" className="btn btn-primary">
            Yeni bağlantı iste
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
