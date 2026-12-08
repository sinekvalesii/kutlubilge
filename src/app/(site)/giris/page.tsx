import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/forms";
import { getSession } from "@/lib/auth";
import { safeNextPath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Giriş yap",
  robots: { index: false, follow: true },
  alternates: { canonical: "/giris" },
};

const NOTICES: Record<string, string> = {
  dogrulama: "Doğrulama bağlantısı geçersiz ya da süresi dolmuş. Lütfen tekrar giriş yapmayı deneyin veya yeni bir bağlantı isteyin.",
  oturum: "Bu sayfayı görüntülemek için giriş yapmanız gerekiyor.",
  cikis: "Tüm cihazlardaki oturumlarınız kapatıldı. Yeniden giriş yapabilirsiniz.",
  silindi: "Hesabınız ve size ait veriler silindi. Bizi okumayı sürdürmek için üyelik gerekmez.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; hata?: string; cikis?: string; hesap?: string }>;
}) {
  const sp = await searchParams;
  const next = safeNextPath(sp.next, "/panel");
  if (await getSession()) redirect(next);
  const notice = sp.hata
    ? NOTICES[sp.hata]
    : sp.hesap === "silindi"
      ? NOTICES.silindi
      : sp.cikis
        ? NOTICES.cikis
        : sp.next
          ? NOTICES.oturum
          : undefined;
  return (
    <AuthShell kicker="Üye girişi" title="Tekrar hoş geldiniz" lede="Okuma listenize, yorumlarınıza ve topluluğa kaldığınız yerden devam edin.">
      <LoginForm next={next} notice={notice} />
    </AuthShell>
  );
}
