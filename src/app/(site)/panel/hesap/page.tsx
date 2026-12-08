import type { Metadata } from "next";
import { DeleteAccountForm, EmailForm, PasswordForm, SignOutAllForm } from "@/components/panel/account-forms";
import { requireSession } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { ROLE_LABELS } from "@/lib/roles";

export const metadata: Metadata = { title: "Hesap ve güvenlik" };

function Block({ title, lede, children, danger }: { title: string; lede?: string; children: React.ReactNode; danger?: boolean }) {
  return (
    <section className={danger ? "border border-danger/40 p-6" : "border-t border-ink pt-6"}>
      <h2 className={`font-serif text-[1.5rem] ${danger ? "text-danger" : ""}`}>{title}</h2>
      {lede && <p className="mt-1.5 max-w-xl text-sm text-ink-3">{lede}</p>}
      <div className="mt-6 max-w-xl">{children}</div>
    </section>
  );
}

export default async function AccountPage() {
  const { user, profile } = await requireSession("/panel/hesap");
  return (
    <div className="space-y-14">
      <header>
        <p className="kicker">Hesap</p>
        <h1 className="display-l mt-3">Hesap ve güvenlik</h1>
        <p className="mt-3 text-sm text-ink-3">
          {ROLE_LABELS[profile.role]} · {formatDate(profile.created_at)} tarihinde katıldınız
          {user.last_sign_in_at && <> · son giriş {formatDate(user.last_sign_in_at)}</>}
        </p>
      </header>

      <Block title="E-posta adresi" lede="Giriş yapmak ve hesap bildirimleri için kullanılır; profilinizde görünmez.">
        <EmailForm email={user.email ?? ""} />
      </Block>

      <Block title="Şifre" lede="Şifreler yalnızca güvenli biçimde (karma/hash) saklanır; kimse düz metin olarak göremez.">
        <PasswordForm />
      </Block>

      <Block title="Oturumlar" lede="Bir cihazı kaybettiyseniz ya da ortak bir bilgisayarda oturum açık kaldıysa bütün oturumları kapatın.">
        <SignOutAllForm />
      </Block>

      <Block
        danger
        title="Hesabı sil"
        lede="Hesabınız; profiliniz, paylaşımlarınız, yorumlarınız, beğenileriniz, okuma listeniz ve yüklediğiniz görsellerle birlikte kalıcı olarak silinir."
      >
        <DeleteAccountForm />
      </Block>
    </div>
  );
}
