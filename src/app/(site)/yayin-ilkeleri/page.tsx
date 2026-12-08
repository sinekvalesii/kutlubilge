import Link from "next/link";
import type { Metadata } from "next";
import { StaticPage } from "@/components/static/static-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Yayın ilkeleri",
  description: "Kutlu Bilge'nin kaynak kullanımı, doğrulama, düzeltme, örnek içerik ve topluluk denetimine ilişkin yayın ilkeleri.",
  path: "/yayin-ilkeleri",
});

export default function PrinciplesPage() {
  return (
    <StaticPage
      kicker="Yayın"
      title="Yayın ilkeleri"
      lede="Okurun güveni, yayının tek sermayesidir. Aşağıdaki ilkeler her yazıya, her düzeltmeye ve her topluluk kararına uygulanır."
      updated="8 Aralık 2026"
    >
      <h2>Kaynak ve doğrulama</h2>
      <p>
        Olgusal her iddia doğrulanabilir bir kaynağa dayanmalıdır. Birincil kaynaklar (makaleler, arşiv belgeleri, resmî veriler)
        ikincil anlatımlara tercih edilir. Tek bir çalışmaya dayanan bulgular “kanıtlandı” diye değil, “bir çalışma gösteriyor ki” diye aktarılır.
      </p>
      <h2>Uzlaşı ve tartışma</h2>
      <p>
        Bilim topluluğunda geniş uzlaşı bulunan konular ile süren tartışmalar açıkça ayrılır. Azınlık görüşleri, uzlaşıya eşdeğermiş
        gibi sunulmaz; ama tartışmanın gerçekten sürdüğü yerlerde farklı tarafların en güçlü argümanları aktarılır.
      </p>
      <h2>Düzeltmeler</h2>
      <p>
        Hata fark edildiğinde yazı düzeltilir ve önemli düzeltmeler yazının sonunda tarihiyle belirtilir. Hata bildirimlerini{" "}
        <Link href="/iletisim">iletişim</Link> sayfasından iletebilirsiniz.
      </p>
      <h2>Örnek ve editoryal içerik</h2>
      <p>
        Yayın kurulunun sayfa yapısını göstermek için hazırladığı örnek metinler, yazının başında açık bir uyarıyla işaretlenir ve gerçek,
        hakemli araştırma gibi sunulmaz.
      </p>
      <h2>Görseller</h2>
      <p>
        Kapak illüstrasyonları yayına özgü olarak üretilmiştir. Başka kaynaklardan alınan görsellerde lisans ve kaynak belirtilir; her
        görselin erişilebilirlik için alternatif metni bulunur.
      </p>
      <h2>Topluluk denetimi</h2>
      <p>
        Yorum ve paylaşımlar yayımlanmadan önce onaylanmaz; ancak hakaret, nefret söylemi, kişisel veri ifşası, spam ve reklam içeren
        içerikler editörlerce gizlenir ya da kaldırılır. Kuralları tekrar tekrar ihlal eden hesaplar askıya alınabilir.
      </p>
      <h2>Bağımsızlık</h2>
      <p>Yazıların içeriği reklam veren ya da sponsor talebiyle değiştirilmez. Sponsorlu bir içerik yayımlanırsa açıkça belirtilir.</p>
    </StaticPage>
  );
}
