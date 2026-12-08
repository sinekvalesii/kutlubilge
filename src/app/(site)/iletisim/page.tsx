import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { StaticPage } from "@/components/static/static-page";
import { getSession } from "@/lib/auth";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "İletişim",
  description: "Kutlu Bilge yayın kuruluna yazın: hata bildirimi, yazı önerisi, iş birliği ve sorularınız için.",
  path: "/iletisim",
});

export default async function ContactPage() {
  const session = await getSession();
  return (
    <StaticPage
      plain
      kicker="Yayın kurulu"
      title="İletişim"
      lede="Hata bildirimi, yazı önerisi, iş birliği ya da yalnızca bir soru: mesajınız doğrudan yayın kuruluna ulaşır."
      aside={
        <div className="space-y-6 border-t border-ink pt-4 text-sm text-ink-2">
          <div>
            <p className="kicker">Hata mı buldunuz?</p>
            <p className="mt-2">Yazının adresini ve düzeltilmesi gereken bölümü belirtirseniz daha hızlı inceleriz.</p>
          </div>
          <div>
            <p className="kicker">Yazar olmak</p>
            <p className="mt-2">
              Önerinizi kısa bir özet ve kaynak listesiyle gönderin. İlkelerimiz için <Link href="/yayin-ilkeleri" className="link-inline">yayın ilkeleri</Link>.
            </p>
          </div>
        </div>
      }
    >
      <div>
        <ContactForm defaults={session ? { name: session.profile.full_name, email: session.user.email ?? "" } : undefined} />
      </div>
    </StaticPage>
  );
}
