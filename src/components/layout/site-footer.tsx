import Link from "next/link";
import { Emblem, Wordmark } from "@/components/brand";
import { NewsletterForm } from "@/components/newsletter-form";
import { getCategories } from "@/lib/data/categories";
import { SITE_TAGLINE } from "@/lib/env";

export async function SiteFooter() {
  const categories = await getCategories();
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t-[3px] border-double border-ink bg-paper-2/60" data-print="hide">
      <div className="container-kb">
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col gap-4" aria-label="Kutlu Bilge — Ana sayfa">
              <Emblem className="h-10 w-10 text-bronze" />
              <Wordmark size="md" />
            </Link>
            <p className="mt-4 max-w-sm font-serif text-lg italic leading-snug text-ink-2">{SITE_TAGLINE}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-3">
              Bilim, felsefe, tarih ve insan düşüncesi üzerine kaynaklı, derinlikli ve özenle yayımlanan bağımsız bir dijital yayın.
            </p>
            <div className="mt-8 max-w-sm">
              <p className="kicker mb-3">Kutlu Bilge Mektubu</p>
              <NewsletterForm source="footer" compact />
            </div>
          </div>

          <nav aria-label="Bölümler" className="lg:col-span-4">
            <p className="kicker mb-4">Bölümler</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="group inline-flex items-baseline gap-2.5 text-ink-2 hover:text-ink">
                    <span className="numeral w-7 text-sm">{c.numeral}</span>
                    <span className="link-title">{c.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <nav aria-label="Platform">
              <p className="kicker mb-4">Platform</p>
              <ul className="space-y-2.5 text-[0.95rem] text-ink-2">
                <li><Link className="hover:text-ink" href="/kesfet">Keşfet</Link></li>
                <li><Link className="hover:text-ink" href="/topluluk">Topluluk</Link></li>
                <li><Link className="hover:text-ink" href="/rastgele" prefetch={false}>Rastgele yazı</Link></li>
                <li><Link className="hover:text-ink" href="/kayit">Üye ol</Link></li>
                <li><Link className="hover:text-ink" href="/panel">Kontrol paneli</Link></li>
              </ul>
            </nav>
            <nav aria-label="Kurumsal">
              <p className="kicker mb-4">Kurumsal</p>
              <ul className="space-y-2.5 text-[0.95rem] text-ink-2">
                <li><Link className="hover:text-ink" href="/hakkinda">Hakkında</Link></li>
                <li><Link className="hover:text-ink" href="/yayin-ilkeleri">Yayın ilkeleri</Link></li>
                <li><Link className="hover:text-ink" href="/kullanim-kosullari">Kullanım koşulları</Link></li>
                <li><Link className="hover:text-ink" href="/gizlilik">Gizlilik</Link></li>
                <li><Link className="hover:text-ink" href="/iletisim">İletişim</Link></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-rule py-6 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Kutlu Bilge. Bütün hakları saklıdır. İçerikler kaynak gösterilerek alıntılanabilir.</p>
          <p>
            Tasarım ve geliştirme: <span className="font-semibold text-ink-2">selcukyus</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
