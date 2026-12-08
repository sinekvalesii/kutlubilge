import Link from "next/link";
import type { Metadata } from "next";
import { StaticPage } from "@/components/static/static-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gizlilik politikası",
  description: "Kutlu Bilge'nin hangi kişisel verileri, hangi amaçla işlediği ve haklarınızı nasıl kullanabileceğiniz.",
  path: "/gizlilik",
});

export default function PrivacyPage() {
  return (
    <StaticPage
      kicker="Yasal"
      title="Gizlilik politikası"
      lede="Yalnızca hizmeti sunmak için gereken verileri topluyoruz; reklam amaçlı takip yapmıyor, verilerinizi satmıyoruz."
      updated="8 Aralık 2026"
    >
      <h2>Hangi verileri işliyoruz?</h2>
      <ul>
        <li>
          <strong>Hesap bilgileri:</strong> ad soyad, kullanıcı adı, e-posta adresi ve isteğe bağlı profil bilgileri (fotoğraf, biyografi,
          web sitesi, ilgi alanları). Şifreniz yalnızca karma (hash) biçiminde saklanır; kimse düz metin olarak göremez.
        </li>
        <li>
          <strong>Etkileşimler:</strong> beğeniler, kaydettiğiniz yazılar, takip ettiğiniz kişiler, yorumlarınız ve paylaşımlarınız.
        </li>
        <li>
          <strong>Okuma geçmişi:</strong> giriş yapmışken okuduğunuz yazılar ve ilerleme oranı; size öneri sunmak için kullanılır ve
          panelinizden silinebilir.
        </li>
        <li>
          <strong>Bülten:</strong> abone olduysanız e-posta adresiniz.
        </li>
        <li>
          <strong>İletişim:</strong> iletişim formuyla gönderdiğiniz ad, e-posta ve mesaj.
        </li>
      </ul>
      <h2>Çerezler ve yerel depolama</h2>
      <p>
        Yalnızca oturumunuzu sürdürmek için zorunlu çerezler ve “beni hatırla” tercihinizi saklayan bir çerez kullanılır. Tema (açık/koyu)
        ve yazı boyutu tercihiniz tarayıcınızın yerel deposunda tutulur. Reklam ya da üçüncü taraf izleme çerezi kullanılmaz.
      </p>
      <h2>Verileri nerede saklıyoruz?</h2>
      <p>
        Veriler, sitenin altyapı sağlayıcıları (veritabanı ve kimlik doğrulama için Supabase, barındırma için Vercel) üzerinde saklanır.
        Verilere erişim satır düzeyinde güvenlik kurallarıyla sınırlandırılmıştır.
      </p>
      <h2>Haklarınız</h2>
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki haklarınızı kullanabilirsiniz: verilerinize erişme, düzeltme ve silme
        talebinde bulunma. Profilinizi <Link href="/panel/profil">panelden</Link> düzenleyebilir, okuma geçmişinizi temizleyebilir ve
        hesabınızı tüm verilerinizle birlikte <Link href="/panel/hesap">hesap ayarlarından</Link> silebilirsiniz. Diğer talepleriniz için{" "}
        <Link href="/iletisim">bize yazın</Link>.
      </p>
    </StaticPage>
  );
}
