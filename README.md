# Kutlu Bilge

> Bilginin izinde, düşüncenin ötesinde.

Bilim, felsefe, tarih, teknoloji, psikoloji, astronomi, sosyoloji, arkeoloji ve sanat üzerine Türkçe dijital yayın platformu: editoryal dergi düzeni, kaynakçalı uzun okuma deneyimi, üyelik, topluluk, kişisel panel ve rol tabanlı yönetim paneli.

Tasarım ve geliştirme: **selcukyus (M. Selçuk)**

---

## İçindekiler

1. [Özellikler](#özellikler)
2. [Teknoloji](#teknoloji)
3. [Klasör yapısı](#klasör-yapısı)
4. [Yerelde çalıştırma](#yerelde-çalıştırma)
5. [Supabase kurulumu](#supabase-kurulumu)
6. [Ortam değişkenleri](#ortam-değişkenleri)
7. [İlk yöneticiyi atama](#ilk-yöneticiyi-atama)
8. [GitHub](#github)
9. [Vercel'de yayın](#vercelde-yayın)
10. [Alan adı bağlama](#alan-adı-bağlama)
11. [Güvenlik modeli](#güvenlik-modeli)
12. [İçerik üretimi](#içerik-üretimi)
13. [Bilinen sınırlar](#bilinen-sınırlar)

---

## Özellikler

**Okur deneyimi**
- Ana sayfa: manşet, editörün seçimi, tematik bölümler (Bilimin Sınırları, Felsefenin Derinlikleri, Tarihin Hafızası, Evren ve Ötesi, İnsan ve Zihin), yeni yayınlananlar, çok okunanlar, günün düşüncesi, bülten
- 12 kategori sayfası (kapak, tanıtım, öne çıkan, yeni, popüler, alt başlıklar), etiket sayfaları
- Yazı sayfası: okuma ilerleme çubuğu, içindekiler, yazı boyutu, açık/koyu tema, kaydet, beğen, paylaş, bağlantı kopyala, dipnotlar, kaynakça, bilgi kutuları, numaralı şekiller, tablolar, alıntılar, ilgili yazılar, yorumlar (yanıtlı)
- Keşfet: kategori, tarih, okuma süresi, popülerlik, en yeni, en çok okunan, editörün seçimi filtreleri; başlık/içerik/yazar/kategori/kullanıcı araması
- Anlık arama (⌘K), rastgele yazı, kişiselleştirilmiş öneriler

**Üyelik ve topluluk**
- Kayıt (ad soyad, kullanıcı adı canlı kontrolü, şifre gücü, koşullar), e-posta doğrulama, e-posta veya kullanıcı adıyla giriş, beni hatırla, şifre sıfırlama
- Herkese açık profil: kapak, fotoğraf, biyografi, ilgi alanları, yazılar, paylaşımlar, beğeniler, takipçi/takip; kaydedilenler yalnızca sahibine
- Topluluk: düşünce / keşif / soru / bağlantı paylaşımları, görsel yükleme, yazı bağlama, beğeni, yanıt, takip; “Öne çıkanlar” (etkileşim + tazelik algoritması), “En yeni”, “Takip ettiklerim”
- Gerçek zamanlı bildirimler (takip, beğeni, yorum, yanıt)
- Kişisel panel: genel bakış, okuma listesi, okuma geçmişi, bildirimler, profil düzenleme, bülten tercihi, hesap ve güvenlik (e-posta/şifre değiştirme, tüm cihazlardan çıkış, hesabı silme)

**Yönetim paneli (`/yonetim`)**
- Roller: **Yönetici**, **Editör**, **Yazar**, **Üye**
- Yazılar: oluşturma, düzenleme, silme, taslak, incelemeye gönderme, yayımlama, zamanlama, önizleme
- Gelişmiş metin editörü (TipTap): başlıklar, biçimler, bağlantı, listeler, alıntı + kaynak, bilgi kutuları, şekil (görsel + açıklama), tablo, dipnot, ayraç, sözcük sayacı, yerel otomatik yedek, Ctrl+S
- Kapak yükleme, etiketler, SEO başlığı/açıklaması, kanonik adres, arama sonucu önizlemesi
- Manşet ve editörün seçimi, kategori ve etiket yönetimi, kullanıcı rolleri ve askıya alma, yorum ve topluluk denetimi, bülten aboneleri (CSV dışa aktarma), iletişim mesajları, istatistikler

**SEO ve performans**
- Yazıya özel başlık, açıklama, Open Graph görseli (otomatik üretilir), kanonik adres, `sitemap.xml`, `robots.txt`, Schema.org `Article` + `BreadcrumbList` + `Organization` + `WebSite`
- Anlamlı adresler: `/bilim/kuantum-fizigi-gercekligi-nasil-degistirdi`
- Statik üretim + 5 dakikalık ISR, kendi sunucusundan yüklenen yazı tipleri, tembel görsel yükleme, iskelet ekranlar, hata sınırları, erişilebilirlik (klavye, odak, ARIA, `prefers-reduced-motion`)

---

## Teknoloji

| Katman | Kullanılan |
|---|---|
| Çatı | Next.js 16 (App Router), React 19, TypeScript |
| Stil | Tailwind CSS 4, özel tasarım sistemi (`src/app/globals.css`) |
| Veri | Supabase: PostgreSQL, Auth, Storage, Realtime |
| Hareket | Framer Motion |
| Editör | TipTap 3 |
| Doğrulama | Zod, sanitize-html |

Yazı tipleri: Newsreader ve Schibsted Grotesk (SIL Open Font License 1.1), `public/fonts` içinde.

---

## Klasör yapısı

```
kutlu-bilge/
├─ content/articles/          # Örnek yazılar (Markdown + kaynakça)
├─ scripts/
│  ├─ build-content.ts        # Markdown → JSON + supabase/seed.sql
│  └─ generate-art.mjs        # Kapak ve kategori illüstrasyonları (SVG)
├─ supabase/
│  ├─ migrations/             # Şema, RLS, tetikleyiciler, fonksiyonlar, Storage
│  └─ seed.sql                # Kategoriler, yayın kurulu profili, örnek yazılar
├─ public/                    # Yazı tipleri, illüstrasyonlar, marka dosyaları
├─ assets/fonts/              # Open Graph görselleri için yazı tipleri
└─ src/
   ├─ app/
   │  ├─ (site)/              # Okur sayfaları (ana sayfa, kategori, yazı, keşfet,
   │  │                       #  topluluk, profil, panel, giriş/kayıt, yasal sayfalar)
   │  ├─ yonetim/             # Yönetim paneli
   │  ├─ actions/             # Sunucu eylemleri (yetki kontrolü burada)
   │  ├─ api/                 # Arama, görüntülenme, OG görseli
   │  ├─ auth/confirm/        # E-posta doğrulama / şifre sıfırlama dönüşü
   │  ├─ sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx
   ├─ components/             # Arayüz bileşenleri
   ├─ content/                # Kategori tanımları, günün düşünceleri, üretilmiş içerik
   ├─ lib/                    # Veri katmanı, Supabase istemcileri, SEO, doğrulama
   └─ proxy.ts                # Oturum yenileme ve korumalı sayfa yönlendirmeleri
```

---

## Yerelde çalıştırma

Gereksinim: Node.js 20.9 veya üzeri.

```bash
npm install
cp .env.example .env.local   # değerleri doldurun (aşağıya bakın)
npm run dev                  # http://localhost:3000
```

Supabase bilgileri girilmeden de site **önizleme modunda** açılır: yazılar yerel dosyadan okunur, üyelik/yorum/beğeni gibi özellikler “veritabanı bağlandığında etkinleşecek” notuyla kapalı görünür.

Diğer komutlar:

```bash
npm run build       # üretim derlemesi
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run content     # content/articles → JSON + supabase/seed.sql
npm run art         # illüstrasyonları yeniden üret
```

---

## Supabase kurulumu

1. [supabase.com](https://supabase.com) üzerinde yeni bir proje oluşturun (bölge olarak `Central EU (Frankfurt)` önerilir).
2. **SQL Editor** → yeni sorgu → `supabase/migrations/20261208000000_kutlu_bilge.sql` dosyasının tamamını yapıştırıp çalıştırın.
3. Ardından `supabase/seed.sql` dosyasını çalıştırın (kategoriler, yayın kurulu profili, 18 örnek yazı ve açılış paylaşımları).
   Her iki dosya da tekrar çalıştırılabilir (idempotent).
4. **Authentication → URL Configuration**
   - *Site URL*: `https://alanadiniz.com` (yerelde `http://localhost:3000`)
   - *Redirect URLs*: `https://alanadiniz.com/**`, `http://localhost:3000/**` ve Vercel önizleme adresiniz (`https://*.vercel.app/**`)
5. **Authentication → Email Templates** — bağlantıları aşağıdakilerle değiştirin:
   - *Confirm signup*:
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/panel`
   - *Reset password*:
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/sifre-yenile`
   - *Change email address*:
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email_change&next=/panel/hesap`
6. **Authentication → Providers → Email**: “Confirm email” açık kalsın. Şifre kuralı için en az 8 karakter önerilir.
7. **Project Settings → API Keys**: *Project URL*, *Publishable key* ve *Secret key* değerlerini bir sonraki adımda kullanacaksınız.
8. (Önerilir) **Authentication → SMTP Settings**: Supabase’in yerleşik e-posta servisi saatlik gönderimi sınırlar. Yayında kendi SMTP sağlayıcınızı (Resend, Postmark, Brevo vb.) bağlayın.

Storage kovası (`media`) ve Realtime ayarları migration ile otomatik kurulur.

---

## Ortam değişkenleri

| Değişken | Açıklama | Gizli mi? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Sitenin tam adresi, sonunda `/` olmadan | Hayır |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase proje adresi | Hayır |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable (anon) anahtar — erişim RLS ile sınırlı | Hayır |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret (service_role) anahtar — yalnızca sunucuda; kullanıcı adıyla giriş ve hesap silme için | **Evet** |

Gerçek anahtarları **hiçbir zaman** koda, sohbete ya da GitHub’a yazmayın; yalnızca `.env.local` (yerel) ve Vercel ortam değişkenlerine girin.

---

## İlk yöneticiyi atama

Siteye normal bir üye gibi kayıt olun ve e-postanızı doğrulayın. Ardından Supabase **SQL Editor**’de:

```sql
update public.profiles set role = 'admin' where username = 'kullanici_adiniz';
```

Sonraki rol değişikliklerini `/yonetim/kullanicilar` sayfasından yapabilirsiniz.

---

## GitHub

```bash
git clone https://github.com/sinekvalesii/kutlubilge.git
cd kutlubilge
npm install
```

`.env.local` dosyası `.gitignore` içindedir; depoya gönderilmez.

---

## Vercel’de yayın

1. [vercel.com](https://vercel.com) → **Add New → Project** → GitHub’dan `sinekvalesii/kutlubilge` deposunu seçin.
2. Framework otomatik olarak **Next.js** algılanır; derleme ayarlarını değiştirmeyin.
3. **Environment Variables** bölümüne yukarıdaki dört değişkeni girin (`NEXT_PUBLIC_SITE_URL` için şimdilik `https://kutlubilge.vercel.app` gibi Vercel adresini yazabilirsiniz).
4. **Deploy**. Her `main` gönderiminde site otomatik yeniden yayımlanır.
5. Alan adını bağladıktan sonra `NEXT_PUBLIC_SITE_URL` değerini gerçek adresle güncelleyip **Redeploy** yapın ve Supabase *Site URL* ayarını da güncelleyin.

---

## Alan adı bağlama

1. Vercel → Proje → **Settings → Domains** → alan adınızı ekleyin (`kutlubilge.com` ve `www.kutlubilge.com`).
2. Alan adı sağlayıcınızın DNS panelinde Vercel’in gösterdiği kayıtları oluşturun. Genellikle:
   - Kök alan (`@`): **A** kaydı → `76.76.21.21`
   - `www`: **CNAME** kaydı → `cname.vercel-dns.com`
   (Vercel ekranında farklı değer gösterilirse onu kullanın.)
3. DNS yayılımı birkaç dakika ile birkaç saat sürebilir; SSL sertifikası otomatik verilir.
4. `NEXT_PUBLIC_SITE_URL`, Supabase *Site URL* ve *Redirect URLs* değerlerini yeni adresle güncelleyin.
5. Google Search Console’a alan adını ekleyip `https://alanadiniz.com/sitemap.xml` adresini gönderin.

---

## Güvenlik modeli

- **Yetki sunucuda denetlenir.** Arayüzde düğme gizlemek tek başına güvenlik sayılmaz: her korumalı sayfa ve her sunucu eylemi oturumu ve rolü sunucuda doğrular; ardından istek kullanıcının kendi oturumuyla çalışır.
- **Row Level Security** bütün tablolarda açıktır. Yazar yayımlayamaz, üye rolünü değiştiremez, kimse başkası adına içerik oluşturamaz, kaydedilenler ve okuma geçmişi kişiye özeldir — bunlar veritabanı politikaları ve tetikleyicilerle de zorunludur.
- **Şifreler** Supabase Auth tarafından bcrypt ile karma olarak saklanır; uygulama şifre görmez ve saklamaz.
- **HTML temizleme:** yazı içeriği kaydedilirken ve gösterilirken iki kez `sanitize-html` ile temizlenir.
- **Hız sınırları:** paylaşım, yorum ve iletişim formu için veritabanı düzeyinde sınır vardır.
- **Depolama:** kullanıcılar yalnızca `media/<klasör>/<kendi-id>/` altına görsel yükleyebilir (5 MB, yalnızca görsel türleri).
- Güvenlik başlıkları (HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) `next.config.ts` içinde tanımlıdır.

---

## İçerik üretimi

Örnek yazılar `content/articles/*.md` içindedir. Ön bilgi (frontmatter) alanları: `title`, `slug`, `category`, `excerpt`, `cover`, `tags`, `publishedAt`, `editorsPick`, `bibliography` vb. Özel sözdizimi:

- Dipnot: `[^1]`
- Bilgi kutusu: `:::bilgi Başlık` … `:::` (`tanim`, `not`, `uyari`, `deney` de kullanılabilir)
- Şekil: `![alternatif metin](/figures/ornek.svg "Şekil açıklaması")`
- Alıntı kaynağı: `> — Kişi, *Eser*`

`npm run content` komutu yazıları `src/content/generated/articles.json` ve `supabase/seed.sql` dosyalarına dönüştürür. Yayındaki sitede yeni yazılar yönetim panelinden eklenir.

> Örnek yazılar yayın kurulunun sayfa yapısını göstermek için hazırladığı metinlerdir ve sitede açıkça “örnek içerik” olarak işaretlenir. Kaynakçalardaki eserler gerçektir; yayına başlamadan önce yazıları kendi editoryal sürecinizden geçirmeniz önerilir.

---

## Bilinen sınırlar

- **Bülten gönderimi:** abonelik, ayrılma bağlantısı ve CSV dışa aktarma çalışır; e-postaların gönderilmesi için bir gönderim servisi (Resend, Postmark, Brevo vb.) bağlanmalıdır.
- **Yasal metinler** (gizlilik, kullanım koşulları) sistemin gerçek davranışına göre yazılmıştır; yayından önce bir hukukçuya gözden geçirtmeniz önerilir.

---

© Kutlu Bilge · Tasarım ve geliştirme: selcukyus (M. Selçuk)
