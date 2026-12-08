import Link from "next/link";
import type { Metadata } from "next";
import { StaticPage } from "@/components/static/static-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kullanım koşulları",
  description: "Kutlu Bilge'nin kullanımı, üyelik, kullanıcı içerikleri ve fikrî haklara ilişkin koşullar.",
  path: "/kullanim-kosullari",
});

export default function TermsPage() {
  return (
    <StaticPage kicker="Yasal" title="Kullanım koşulları" updated="8 Aralık 2026">
      <p>
        Kutlu Bilge&apos;yi kullanarak aşağıdaki koşulları kabul etmiş olursunuz. Koşullar güncellendiğinde bu sayfadaki tarih değiştirilir.
      </p>
      <h2>Üyelik</h2>
      <p>
        Herkese açık yazıları okumak için üyelik gerekmez. Üye olurken verdiğiniz bilgilerin doğru olması ve şifrenizi kimseyle
        paylaşmamanız gerekir. Hesabınızı dilediğiniz zaman <Link href="/panel/hesap">hesap ayarlarından</Link> silebilirsiniz.
      </p>
      <h2>Kullanıcı içerikleri</h2>
      <p>
        Yorum ve paylaşımlarınızın sorumluluğu size aittir. Başkalarının haklarını ihlal eden, hukuka aykırı, hakaret, nefret söylemi,
        taciz, spam ya da kişisel veri ifşası içeren içerikler kaldırılabilir; ilgili hesaplar askıya alınabilir. Paylaştığınız içeriklerin
        sitede görüntülenmesi için yayına sınırlı, münhasır olmayan bir kullanım izni vermiş olursunuz; içeriklerinizi silerek bu izni sona
        erdirebilirsiniz.
      </p>
      <h2>Fikrî haklar</h2>
      <p>
        Yazıların, illüstrasyonların ve site tasarımının hakları Kutlu Bilge&apos;ye aittir. Kaynak gösterilerek ve bağlantı verilerek kısa
        alıntı yapılabilir; yazıların tamamının izinsiz çoğaltılması yasaktır.
      </p>
      <h2>Sorumluluk</h2>
      <p>
        Yazılar bilgilendirme amaçlıdır; tıbbi, hukuki ya da finansal tavsiye yerine geçmez. Dış bağlantıların içeriğinden ilgili siteler
        sorumludur.
      </p>
      <h2>İletişim</h2>
      <p>
        Koşullarla ilgili sorularınız için <Link href="/iletisim">iletişim</Link> sayfasını kullanabilirsiniz.
      </p>
    </StaticPage>
  );
}
