import Link from "next/link";
import type { Metadata } from "next";
import { StaticPage } from "@/components/static/static-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Hakkımızda",
  description: "Kutlu Bilge; bilim, felsefe, tarih ve düşünce üzerine kaynaklı, derinlikli ve özenle düzenlenmiş Türkçe bir yayın.",
  path: "/hakkinda",
});

export default function AboutPage() {
  return (
    <StaticPage
      kicker="Yayın"
      title="Hakkımızda"
      lede="Bilginin izinde, düşüncenin ötesinde. Kutlu Bilge, merakı ciddiye alan okurlar için kurulmuş bir dijital yayındır."
      aside={
        <div className="band-night p-6">
          <p className="kicker">Künye</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-ink-3">Yayın</dt>
              <dd>Kutlu Bilge</dd>
            </div>
            <div>
              <dt className="text-ink-3">Yayın dili</dt>
              <dd>Türkçe</dd>
            </div>
            <div>
              <dt className="text-ink-3">Tasarım ve geliştirme</dt>
              <dd>selcukyus (M. Selçuk)</dd>
            </div>
          </dl>
        </div>
      }
    >
      <p>
        Kutlu Bilge; bilim, felsefe, tarih, teknoloji, psikoloji, astronomi, sosyoloji, arkeoloji ve sanat üzerine yazılar yayımlar.
        Amacımız haberi hızlı vermek değil, konuyu doğru ve derin anlatmaktır: bir fikrin nereden geldiğini, neye dayandığını ve nerede
        tartışmalı olduğunu göstermek.
      </p>
      <h2>Neyi farklı yapıyoruz?</h2>
      <ul>
        <li>Her yazı kaynakçasıyla yayımlanır; iddialar mümkün olduğunca birincil kaynaklara bağlanır.</li>
        <li>Bilimsel uzlaşı ile süren tartışmayı ayrı ayrı gösteririz; kesin olmayanı kesinmiş gibi sunmayız.</li>
        <li>Dipnot, tablo, şekil ve bilgi kutularıyla uzun okumayı kolaylaştıran bir sayfa düzeni kullanırız.</li>
        <li>Okurlar yazıları tartışabilir, toplulukta kendi keşiflerini ve sorularını paylaşabilir.</li>
      </ul>
      <h2>Örnek içerik hakkında</h2>
      <p>
        Yayının ilk aşamasında sitede yer alan bazı yazılar, yayın kurulu tarafından sayfa yapısını ve editoryal yaklaşımı göstermek için
        hazırlanmış <strong>örnek metinlerdir</strong>. Bu yazıların başında açıkça belirtilir. Kaynakçadaki eserler gerçektir; ancak örnek
        yazılar hakemli bir araştırma ya da özgün bir bilimsel bulgu niteliği taşımaz.
      </p>
      <h2>Bize katılın</h2>
      <p>
        Bütün yazılar üyeliksiz okunabilir. <Link href="/kayit">Ücretsiz üyelik</Link> ile yazıları kaydedebilir, yorum yapabilir ve
        toplulukta paylaşımda bulunabilirsiniz. Yazar olarak katkı sunmak isterseniz <Link href="/iletisim">bize yazın</Link>; ilkelerimizi{" "}
        <Link href="/yayin-ilkeleri">yayın ilkeleri</Link> sayfasında bulabilirsiniz.
      </p>
    </StaticPage>
  );
}
