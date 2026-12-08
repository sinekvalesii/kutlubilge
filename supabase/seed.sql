-- ════════════════════════════════════════════════════════════════════
--  KUTLU BİLGE — örnek içerik (otomatik üretildi: npm run content)
--  Şema dosyasından SONRA, Supabase SQL Editor'de çalıştırın.
--  Tekrar çalıştırmak güvenlidir: var olan kayıtların üzerine yazmaz.
-- ════════════════════════════════════════════════════════════════════
begin;

-- Kategoriler
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$bilim$kb$, $kb$Bilim$kb$, $kb$I$kb$, $kb$Bilimsel yöntemin, keşiflerin ve bilgimizin sınırlarını zorlayan araştırmaların izinde.$kb$, $kb$Bilim bir bilgi yığını değil, yanılma ihtimalini ciddiye alan bir sorgulama biçimidir. Bu bölümde deneyin doğuşundan kuantum kuramının şaşırtıcı sonuçlarına kadar, bilginin nasıl üretildiğini ve neden güvenilir olduğunu konuşuyoruz.$kb$, array[$kb$Bilimsel yöntem$kb$, $kb$Bilim tarihi$kb$, $kb$Optik$kb$, $kb$Kuantum$kb$, $kb$Deney$kb$]::text[], $kb$/art/kategori-bilim.svg$kb$, 10, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$felsefe$kb$, $kb$Felsefe$kb$, $kb$II$kb$, $kb$Varlık, bilgi, ahlak ve anlam üzerine; düşüncenin en eski ve en güncel soruları.$kb$, $kb$Felsefe, cevaplardan çok soruların kalitesiyle ilgilenir. Platon'un mağarasından Nietzsche'nin üstinsanına, özgür iradeden bilincin doğasına uzanan bu bölüm, düşünmenin kendisini düşünmeye davet ediyor.$kb$, array[$kb$Metafizik$kb$, $kb$Epistemoloji$kb$, $kb$Etik$kb$, $kb$Zihin felsefesi$kb$, $kb$Antik felsefe$kb$, $kb$Varoluş$kb$]::text[], $kb$/art/kategori-felsefe.svg$kb$, 20, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$tarih$kb$, $kb$Tarih$kb$, $kb$III$kb$, $kb$Uygarlıklar, fikirler ve insanlar: geçmişin bugüne bıraktığı izler.$kb$, $kb$Tarih, olmuş olanın kaydı olduğu kadar, bugünü anlamanın da en güçlü aracıdır. Antik bilimin doğuşundan uygarlıkların yükselişine ve çöküşüne, kaynaklara dayanan anlatılarla geçmişin içinden geçiyoruz.$kb$, array[$kb$Antik Çağ$kb$, $kb$Bilim tarihi$kb$, $kb$Uygarlıklar$kb$, $kb$Anadolu$kb$, $kb$Tarih kuramı$kb$]::text[], $kb$/art/kategori-tarih.svg$kb$, 30, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$astronomi$kb$, $kb$Astronomi$kb$, $kb$IV$kb$, $kb$Gökyüzünün haritası, yıldızların yaşamı ve evrenin kökeni üzerine.$kb$, $kb$Gece gökyüzüne bakmak, zamanın derinliğine bakmaktır. Bu bölümde kozmolojinin büyük sorularını, kara deliklerin fiziğini ve teleskopların bize anlattıklarını gözlem verileriyle birlikte ele alıyoruz.$kb$, array[$kb$Kozmoloji$kb$, $kb$Kara delikler$kb$, $kb$Kütleçekim$kb$, $kb$Gözlem$kb$, $kb$Evrenin kökeni$kb$]::text[], $kb$/art/kategori-astronomi.svg$kb$, 40, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$teknoloji$kb$, $kb$Teknoloji$kb$, $kb$V$kb$, $kb$Makineler, algoritmalar ve onları biçimlendiren insan kararları.$kb$, $kb$Teknoloji tarafsız bir araç değil, değerlerimizin somutlaştığı bir alandır. Yapay zekâdan bilgi işlemin tarihine, yeni araçların toplumu nasıl dönüştürdüğünü eleştirel bir gözle inceliyoruz.$kb$, array[$kb$Yapay zekâ$kb$, $kb$Bilişim tarihi$kb$, $kb$Teknoloji etiği$kb$, $kb$Gelecek çalışmaları$kb$]::text[], $kb$/art/kategori-teknoloji.svg$kb$, 50, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$psikoloji$kb$, $kb$Psikoloji$kb$, $kb$VI$kb$, $kb$Zihin, algı, bilinç ve davranış: insanı içeriden anlamaya çalışan bilimler.$kb$, $kb$Gördüğümüz dünya, beynimizin kurduğu bir modeldir. Bilinç araştırmalarından algı yanılsamalarına, psikoloji ve nörobilimin insan zihni hakkında bildiklerini — ve henüz bilmediklerini — konuşuyoruz.$kb$, array[$kb$Bilinç$kb$, $kb$Algı$kb$, $kb$Nörobilim$kb$, $kb$Bilişsel psikoloji$kb$, $kb$Yanılsamalar$kb$]::text[], $kb$/art/kategori-psikoloji.svg$kb$, 60, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$sosyoloji$kb$, $kb$Sosyoloji$kb$, $kb$VII$kb$, $kb$Toplumların nasıl kurulduğu; inançların, anlatıların ve kurumların nasıl yaşadığı.$kb$, $kb$İnsan, hikâye anlatan bir türdür. Mitlerden kurumlara, ortak anlatıların toplulukları nasıl bir arada tuttuğunu sosyoloji ve antropolojinin klasik ve güncel çalışmalarıyla tartışıyoruz.$kb$, array[$kb$Mitoloji$kb$, $kb$Din sosyolojisi$kb$, $kb$Antropoloji$kb$, $kb$Kültür$kb$, $kb$Toplumsal değişim$kb$]::text[], $kb$/art/kategori-sosyoloji.svg$kb$, 70, false) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$arkeoloji$kb$, $kb$Arkeoloji$kb$, $kb$VIII$kb$, $kb$Toprağın altındaki arşiv: kazılar, buluntular ve insanlığın erken hikâyesi.$kb$, $kb$Anadolu, insanlık tarihinin en zengin arşivlerinden birini saklıyor. Göbeklitepe'den Taş Tepeler'e, arkeolojinin yöntemlerini ve yeni buluntuların eski kuramları nasıl sarstığını izliyoruz.$kb$, array[$kb$Neolitik$kb$, $kb$Anadolu arkeolojisi$kb$, $kb$Taş Tepeler$kb$, $kb$Kazı yöntemleri$kb$]::text[], $kb$/art/kategori-arkeoloji.svg$kb$, 80, true) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$biyoloji$kb$, $kb$Biyoloji$kb$, $kb$IX$kb$, $kb$Hücreden ekosisteme; yaşamın dili ve evrimin mantığı.$kb$, $kb$Yaşam, dört harfli bir alfabeyle yazılmış bir metin gibi okunabilir mi? Genetikten evrime, biyolojinin büyük keşiflerini ve bu keşiflerin doğurduğu yeni soruları ele alıyoruz.$kb$, array[$kb$Genetik$kb$, $kb$Evrim$kb$, $kb$Hücre biyolojisi$kb$, $kb$Biyoteknoloji$kb$]::text[], $kb$/art/kategori-biyoloji.svg$kb$, 90, false) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$fizik$kb$, $kb$Fizik$kb$, $kb$X$kb$, $kb$Madde, enerji, uzay ve zaman: doğanın temel yasalarını anlamak.$kb$, $kb$Fizik, en basit soruların en derin cevaplara yol açtığı alandır: Zaman nedir? Madde neden vardır? Görelilikten termodinamiğe, doğanın temel yasalarını ve onların felsefi sonuçlarını konuşuyoruz.$kb$, array[$kb$Görelilik$kb$, $kb$Zaman$kb$, $kb$Termodinamik$kb$, $kb$Kuantum kütleçekimi$kb$]::text[], $kb$/art/kategori-fizik.svg$kb$, 100, false) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$matematik$kb$, $kb$Matematik$kb$, $kb$XI$kb$, $kb$Sayıların, biçimlerin ve kanıtın dili; evreni okumamızı sağlayan soyutlama.$kb$, $kb$Matematik icat mı edilir, keşif mi? Bu bölümde soyut yapıların fiziksel dünyayı neden bu kadar iyi betimlediğini ve matematiğin insan zihninde nasıl doğduğunu tartışıyoruz.$kb$, array[$kb$Matematik felsefesi$kb$, $kb$Sayılar$kb$, $kb$Geometri$kb$, $kb$Mantık$kb$]::text[], $kb$/art/kategori-matematik.svg$kb$, 110, false) on conflict (slug) do nothing;
insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values ($kb$sanat-ve-kultur$kb$, $kb$Sanat ve Kültür$kb$, $kb$XII$kb$, $kb$Sanat yapıtları, imgeler ve kültürel dönüşümler: görmenin ve yaratmanın tarihi.$kb$, $kb$Bir resme bakmak, bir görme biçimini devralmaktır. Rönesans perspektifinden minyatür geleneğine, sanatın dünyayı nasıl yeniden kurduğunu kültür tarihiyle birlikte okuyoruz.$kb$, array[$kb$Resim$kb$, $kb$Rönesans$kb$, $kb$Minyatür$kb$, $kb$Görsel kültür$kb$, $kb$Estetik$kb$]::text[], $kb$/art/kategori-sanat-ve-kultur.svg$kb$, 120, false) on conflict (slug) do nothing;

-- Yayın kurulu (giriş yapılamayan sistem profili)
insert into public.profiles (id, username, full_name, bio, avatar_url, interests, role, is_system, created_at) values ($kb$00000000-0000-4000-8000-0000000000b1$kb$, $kb$kutlubilge$kb$, $kb$Kutlu Bilge Yayın Kurulu$kb$, $kb$Kutlu Bilge'nin editoryal ekibi. Bilim, felsefe ve tarih üzerine kaynaklı, sade ve derinlikli metinler hazırlar; örnek içeriklerin tamamı bu imzayla yayımlanır.$kb$, $kb$/brand/yayin-kurulu.svg$kb$, array[$kb$bilim$kb$, $kb$felsefe$kb$, $kb$tarih$kb$, $kb$astronomi$kb$]::text[], 'editor', true, $kb$2026-10-01T09:00:00.000Z$kb$) on conflict (id) do nothing;

-- Etiketler
insert into public.tags (slug, name) values ($kb$ahlak-felsefesi$kb$, $kb$Ahlak felsefesi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$algi$kb$, $kb$Algı$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$anadolu-arkeolojisi$kb$, $kb$Anadolu arkeolojisi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$anlati$kb$, $kb$Anlatı$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$antik-cag$kb$, $kb$Antik Çağ$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$antik-felsefe$kb$, $kb$Antik felsefe$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$antik-yunan$kb$, $kb$Antik Yunan$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$antropoloji$kb$, $kb$Antropoloji$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$bell-esitsizligi$kb$, $kb$Bell eşitsizliği$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$bilim-tarihi$kb$, $kb$Bilim tarihi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$bilimsel-yontem$kb$, $kb$Bilimsel yöntem$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$bilinc$kb$, $kb$Bilinç$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$bilisim-tarihi$kb$, $kb$Bilişim tarihi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$bilissel-psikoloji$kb$, $kb$Bilişsel psikoloji$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$biyoteknoloji$kb$, $kb$Biyoteknoloji$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$buyuk-patlama$kb$, $kb$Büyük Patlama$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$determinizm$kb$, $kb$Determinizm$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$din-sosyolojisi$kb$, $kb$Din sosyolojisi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$dna$kb$, $kb$DNA$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$egitim$kb$, $kb$Eğitim$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$entropi$kb$, $kb$Entropi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$epistemoloji$kb$, $kb$Epistemoloji$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$etik$kb$, $kb$Etik$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$evrensellik$kb$, $kb$Evrensellik$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$fizik-felsefesi$kb$, $kb$Fizik felsefesi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$gelecek-calismalari$kb$, $kb$Gelecek çalışmaları$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$genetik$kb$, $kb$Genetik$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$gobeklitepe$kb$, $kb$Göbeklitepe$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$gorelilik$kb$, $kb$Görelilik$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$gorsel-kultur$kb$, $kb$Görsel kültür$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$hawking-isimasi$kb$, $kb$Hawking ışıması$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$ibn-haldun$kb$, $kb$İbn Haldun$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$iskenderiye$kb$, $kb$İskenderiye$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$islam-bilim-tarihi$kb$, $kb$İslam bilim tarihi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$kara-delikler$kb$, $kb$Kara delikler$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$kozmik-sisme$kb$, $kb$Kozmik şişme$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$kozmoloji$kb$, $kb$Kozmoloji$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$kuantum$kb$, $kb$Kuantum$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$kutlecekim$kb$, $kb$Kütleçekim$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$matematik-felsefesi$kb$, $kb$Matematik felsefesi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$milet$kb$, $kb$Milet$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$minyatur$kb$, $kb$Minyatür$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$mitoloji$kb$, $kb$Mitoloji$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$neolitik$kb$, $kb$Neolitik$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$nietzsche$kb$, $kb$Nietzsche$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$nihilizm$kb$, $kb$Nihilizm$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$norobilim$kb$, $kb$Nörobilim$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$optik$kb$, $kb$Optik$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$ozgur-irade$kb$, $kb$Özgür irade$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$platon$kb$, $kb$Platon$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$resim$kb$, $kb$Resim$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$ronesans$kb$, $kb$Rönesans$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$sayilar$kb$, $kb$Sayılar$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$tarih-kurami$kb$, $kb$Tarih kuramı$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$tas-tepeler$kb$, $kb$Taş Tepeler$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$teknoloji-etigi$kb$, $kb$Teknoloji etiği$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$uygarliklar$kb$, $kb$Uygarlıklar$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$varolus$kb$, $kb$Varoluş$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$yanilsamalar$kb$, $kb$Yanılsamalar$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$yapay-zeka$kb$, $kb$Yapay zekâ$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$zaman$kb$, $kb$Zaman$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$zihin-felsefesi$kb$, $kb$Zihin felsefesi$kb$) on conflict (slug) do nothing;
insert into public.tags (slug, name) values ($kb$zor-problem$kb$, $kb$Zor problem$kb$) on conflict (slug) do nothing;

-- Makaleler
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$3792f215-224a-5abf-ae93-9d2aca207b21$kb$, $kb$evrenin-baslangicindan-once-ne-vardi$kb$, $kb$Evrenin Başlangıcından Önce Ne Vardı?$kb$, $kb$Büyük Patlama bir başlangıç mıydı, yoksa bilgimizin ulaşabildiği son kıyı mı? Kozmolojinin en eski sorusunu, bugünkü kuramların ve gözlemlerin ışığında yeniden soruyoruz.$kb$, $kb$<p>Bir çocuğun sorabileceği en basit sorulardan biri, aynı zamanda fiziğin en zor sorularından biridir: "Peki, ondan önce ne vardı?" Evrenin yaklaşık 13,8 milyar yıl önce sıcak ve yoğun bir hâlden genişlemeye başladığını bugün büyük bir güvenle biliyoruz. Ama bu bilginin hemen kıyısında, kozmologların bile sesini alçaltarak konuştuğu bir bölge başlıyor. O bölgede "önce" sözcüğünün bir anlamı olup olmadığı bile tartışmalı.</p>
<h2>Sorunun kendisi sorun olabilir mi?</h2>
<p>Bu soruyu ilk ciddiye alanlar fizikçiler değil, düşünürlerdi. 5. yüzyılda Augustinus, Tanrı'nın dünyayı yaratmadan önce ne yaptığı sorusuna verilen alaycı cevapları bir kenara bırakıp daha incelikli bir öneride bulundu: Dünya zamanın <em>içinde</em> değil, zamanla <em>birlikte</em> var olmuştu.<sup data-fn="1">1</sup> Zaman dünyanın bir özelliğiyse, dünyadan "önce"yi sormak, Kuzey Kutbu'nun kuzeyini sormaya benzer.</p>
<p>Şaşırtıcı olan, yaklaşık on beş yüzyıl sonra benzer bir sezginin modern fizikte yeniden ortaya çıkmasıdır. Einstein'ın genel görelilik kuramında zaman, olayların üzerinde aktığı sabit bir sahne değildir; uzayla birlikte bükülen, uzayıp kısalan dinamik bir yapıdır. Zamanın bir başlangıcı varsa, o başlangıçtan öncesini sormak fiziksel olarak anlamsız olabilir.</p>
<h2>Büyük Patlama ne söyler, ne söylemez?</h2>
<p>"Büyük Patlama" adı yanıltıcıdır. Kuram, boş bir uzayın ortasında bir şeyin patladığını değil, uzayın kendisinin her yerde aynı anda genişlediğini anlatır. Belçikalı fizikçi Georges Lemaître 1927'de genişleyen evren fikrini ortaya attı; Edwin Hubble'ın 1929'da yayımladığı ölçümler, uzak gökadaların uzaklıklarıyla orantılı bir hızla bizden uzaklaştığını gösterdi. 1965'te Arno Penzias ve Robert Wilson'ın neredeyse tesadüfen saptadığı kozmik mikrodalga arka plan ışıması ise evrenin sıcak bir geçmişten geldiğinin en güçlü kanıtı oldu.</p>
<p>Bugün Planck uydusunun ölçümleri evrenin yaşını 13,787 ± 0,020 milyar yıl olarak veriyor.<sup data-fn="2">2</sup> Ancak bu sayı "her şeyin başladığı an"ın değil, denklemlerimizi geriye doğru çalıştırabildiğimiz sürenin ölçüsüdür. Zamanda geriye gittikçe evren daha sıcak ve daha yoğun hâle gelir; yaklaşık 10⁻⁴³ saniye olarak hesaplanan <strong>Planck zamanına</strong> yaklaştığımızda ise genel görelilik ile kuantum mekaniği aynı anda devreye girer ve elimizdeki kuramların hiçbiri güvenilir sonuç vermez.</p>
<aside data-callout="tanim"><p><strong>Tekillik</strong></p><p>Genel göreliliğin denklemlerinde yoğunluğun ve uzay-zaman eğriliğinin sonsuza gittiği nokta. Fizikçilerin çoğu tekilliği doğada gerçekten var olan bir şey olarak değil, kuramın kendi geçerlilik sınırına ulaştığının işareti olarak yorumlar.</p>
</aside><p>Kısacası Büyük Patlama kuramı, evrenin bir başlangıcı olup olmadığını söylemez. Söylediği şudur: Evren bir zamanlar şimdikinden çok daha sıcak ve yoğundu; o zamandan beri genişliyor ve soğuyor.</p>
<h2>Kozmik şişme: Başlangıcın başlangıcı</h2>
<p>1980'lerin başında Alan Guth, standart modelin iki can sıkıcı sorununu çözmek için cesur bir öneride bulundu.<sup data-fn="3">3</sup> Birinci sorun şuydu: Gökyüzünün birbirine hiç ışık gönderememiş kadar uzak iki bölgesi, nasıl oluyor da neredeyse tam olarak aynı sıcaklıkta? İkincisi, evrenin geometrisi neden şaşırtıcı biçimde düz?</p>
<p>Guth'un cevabı, evrenin çok erken bir evrede, saniyenin küçücük bir kesrinde üstel bir hızla şiştiğiydi. Bu <strong>kozmik şişme</strong>, başlangıçta birbirine değen bölgeleri uçsuz bucaksız uzaklıklara taşıyarak sıcaklık eşitliğini açıklıyor, eğriliği de bir balonun yüzeyi gibi gerip düzleştiriyordu. Andrei Linde ve diğerlerinin geliştirdiği sonraki modeller, şişmenin bazı bölgelerde hiç durmadan sürebileceğini, yani evrenimizin daha büyük bir yapının tek bir kabarcığı olabileceğini de öne sürdü.</p>
<p>Ancak şişme de sorunu yalnızca bir adım geri iter. 2003'te Arvind Borde, Alan Guth ve Alexander Vilenkin, ortalamada genişleyen bir uzay-zamanın geçmişe doğru sonsuza kadar uzatılamayacağını gösteren bir teorem kanıtladı.<sup data-fn="4">4</sup> Şişmenin de bir başlangıcı olmalıydı; ya da en azından, kuramın betimleyemediği bir sınırı.</p>
<h2>Sınırsız bir başlangıç</h2>
<p>1983'te James Hartle ve Stephen Hawking bambaşka bir yol önerdi. "Sınırsızlık önerisi" olarak bilinen bu yaklaşımda, evrenin en erken anlarında zaman, uzayın bir başka boyutu gibi davranır. Benzetmeyle anlatırsak: Dünya'nın yüzeyinde hep güneye yürüdüğünüzde Güney Kutbu'na varırsınız, ama orada bir kenar ya da duvar yoktur; yalnızca "daha güneyi" sormak anlamını yitirir. Evrenin başlangıcı da böyle bir kutup olabilir: Bir sınıra çarpmadan sona eren bir geçmiş.</p>
<blockquote>
<p>Evren gerçekten kendi kendine yeten bir şeyse, ne başlangıcı ne de sonu olurdu; yalnızca var olurdu.</p>
<p><cite>Stephen Hawking, <em>A Brief History of Time</em>, 1988 (serbest çeviri)</cite></p>
</blockquote>
<p>Sınırsızlık önerisi matematiksel olarak zarif, ama gözlemle sınanması son derece zor bir fikir. Önerinin bazı biçimlerinin şişmeyi kendiliğinden üretmediğini gösteren eleştiriler de bulunuyor.</p>
<h2>Bir önceki evren mi?</h2>
<p>Bazı kuramlar ise "önce" sorusuna doğrudan bir cevap vermeyi göze alır. Döngü kuantum kütleçekimine dayanan modellerde evren geriye doğru izlendiğinde bir tekilliğe değil, bir <strong>sıçramaya</strong> ulaşır: Bizden önce büzülen bir evren, kuantum etkileri yüzünden çökmeyi durdurmuş ve yeniden genişlemeye başlamıştır.<sup data-fn="5">5</sup> Roger Penrose'un "konformal döngüsel kozmoloji"si ise sonsuza dek genişleyen bir evrenin son hâlinin, matematiksel olarak bir sonraki evrenin başlangıcıyla özdeşleştirilebileceğini öne sürer.</p>
<table>
<thead>
<tr>
<th>Yaklaşım</th>
<th>Temel fikir</th>
<th>"Önce" sorusuna cevabı</th>
</tr>
</thead>
<tbody><tr>
<td>Standart model (ΛCDM)</td>
<td>Sıcak, yoğun bir hâlden genişleme</td>
<td>Kuramın kapsamı dışında</td>
</tr>
<tr>
<td>Kozmik şişme</td>
<td>Çok erken dönemde üstel genişleme</td>
<td>Şişmenin öncesi belirsiz</td>
</tr>
<tr>
<td>Sınırsızlık önerisi</td>
<td>Erken evrende zaman uzay gibi davranır</td>
<td>Soru anlamını yitirir</td>
</tr>
<tr>
<td>Büyük Sıçrama</td>
<td>Önceki bir büzülme evresi</td>
<td>Bir önceki evren vardı</td>
</tr>
<tr>
<td>Konformal döngüsel kozmoloji</td>
<td>Birbirini izleyen sonsuz "çağlar"</td>
<td>Bir önceki çağ vardı</td>
</tr>
</tbody></table>
<h2>Gözlem ne zaman karar verecek?</h2>
<p>Bu modellerin hiçbiri henüz deneysel olarak kesinleşmiş değildir. Şişmenin en heyecan verici öngörülerinden biri, erken evrende oluşan kütleçekim dalgalarının kozmik mikrodalga arka planda bıraktığı belirli bir kutuplanma deseni, yani "B-modları"dır. 2014'te BICEP2 deneyi bu sinyali bulduğunu açıklamış, ancak sonraki ortak analizler sinyalin büyük bölümünün Samanyolu'ndaki tozdan kaynaklandığını göstermişti. Arayış, daha hassas teleskoplarla sürüyor.</p>
<p>Belki de bu sorunun en dürüst cevabı şudur: Bilmiyoruz; ama artık bu soruyu yalnızca felsefi bir merak olarak değil, ölçülebilir öngörüleri olan bir araştırma programı olarak sorabiliyoruz. Augustinus'un ve Hawking'in sezgileri arasında on beş asır var. Bir sonraki adımı atacak olan ise muhtemelen bir düşünce deneyi değil, gökyüzünden gelecek zayıf bir sinyal olacak.</p>$kb$, $kb$[{"n":1,"text":"Augustinus, <em>De Civitate Dei</em>, XI.6. Benzer bir tartışma <em>İtiraflar</em>'ın XI. kitabında, zamanın doğası üzerine yazdığı ünlü bölümde de yer alır."},{"n":2,"text":"Planck Collaboration (2020). Değer ΛCDM modeli varsayımı altında hesaplanmıştır; farklı modellerde küçük sapmalar gösterebilir."},{"n":3,"text":"Guth (1981). Benzer fikirler aynı yıllarda Alexei Starobinsky ve Katsuhiko Sato tarafından da geliştirilmiştir."},{"n":4,"text":"Borde, Guth ve Vilenkin (2003). Teorem kuantum kütleçekimi etkilerini dışarıda bırakan klasik bir sonuçtur; bu yüzden doğrudan \"evrenin kesin bir başlangıcı vardır\" biçiminde okunmamalıdır."},{"n":5,"text":"Ashtekar, Pawlowski ve Singh (2006). Bu modeller hâlâ aktif araştırma konusudur ve henüz gözlemsel bir doğrulamaya sahip değildir."}]$kb$::jsonb, $kb$[{"text":"Augustinus. <em>De Civitate Dei</em> (Tanrı Kenti), XI. kitap, 6. bölüm. 5. yüzyıl.","url":null},{"text":"Hawking, S. (1988). <em>A Brief History of Time</em>. New York: Bantam Books.","url":null},{"text":"Guth, A. H. (1981). Inflationary universe: A possible solution to the horizon and flatness problems. <em>Physical Review D</em>, 23(2), 347–356.","url":"https://doi.org/10.1103/PhysRevD.23.347"},{"text":"Hartle, J. B. ve Hawking, S. W. (1983). Wave function of the Universe. <em>Physical Review D</em>, 28(12), 2960–2975.","url":"https://doi.org/10.1103/PhysRevD.28.2960"},{"text":"Borde, A., Guth, A. H. ve Vilenkin, A. (2003). Inflationary spacetimes are incomplete in past directions. <em>Physical Review Letters</em>, 90(15), 151301.","url":"https://doi.org/10.1103/PhysRevLett.90.151301"},{"text":"Planck Collaboration (2020). Planck 2018 results. VI. Cosmological parameters. <em>Astronomy &amp; Astrophysics</em>, 641, A6.","url":"https://doi.org/10.1051/0004-6361/201833910"},{"text":"Ashtekar, A., Pawlowski, T. ve Singh, P. (2006). Quantum nature of the big bang. <em>Physical Review Letters</em>, 96(14), 141301.","url":"https://doi.org/10.1103/PhysRevLett.96.141301"},{"text":"Penrose, R. (2010). <em>Cycles of Time: An Extraordinary New View of the Universe</em>. Londra: The Bodley Head.","url":null}]$kb$::jsonb, $kb$/art/kapak-evren-oncesi.svg$kb$, $kb$Lacivert zemin üzerinde, soldaki tek bir parlak noktadan sağa doğru açılan iç içe halkalar ve dağınık yıldızlar.$kb$, $kb$Levha I — Genişleyen evrenin şematik gösterimi. Soldaki parlak nokta, bugünkü fizik yasalarımızın geçerliliğini yitirdiği sınırı temsil eder.$kb$, (select id from public.categories where slug = $kb$astronomi$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-12-07T06:00:00.000Z$kb$, true, true, true, $kb$Evrenin Başlangıcından Önce Ne Vardı? Büyük Patlama, Şişme ve Ötesi$kb$, $kb$Büyük Patlama gerçekten bir başlangıç mı? Kozmik şişme, sınırsızlık önerisi ve döngüsel evren modelleri üzerinden kozmolojinin en eski sorusu.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$kozmoloji$kb$, $kb$buyuk-patlama$kb$, $kb$kozmik-sisme$kb$, $kb$zaman$kb$) where a.slug = $kb$evrenin-baslangicindan-once-ne-vardi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$acecfb4a-6e1e-5652-9c8e-a81adc9f65ed$kb$, $kb$insan-bilinci-nedir$kb$, $kb$İnsan Bilinci Nedir?$kb$, $kb$Beyindeki elektrokimyasal süreçler nasıl oluyor da bir kahvenin tadına, bir şarkının hüznüne dönüşüyor? Bilim insanlarının "zor problem" dediği soruya bugün nereden bakıyoruz?$kb$, $kb$<p>Şu anda bu satırları okurken gözünüze ulaşan ışık retinanızda elektrik sinyallerine dönüşüyor, bu sinyaller görme korteksinize ulaşıyor ve milyonlarca nöron belirli bir düzende ateşleniyor. Bunların hepsini, ilkesel olarak, bir laboratuvarda ölçebiliriz. Ölçemediğimiz tek şey, belki de en önemlisi: Okumanın sizin için <em>nasıl bir şey olduğu</em>.</p>
<h2>Bir yarasa olmak nasıl bir şeydir?</h2>
<p>1974'te filozof Thomas Nagel, zihin felsefesinin en çok alıntılanan makalelerinden birini yayımladı. Başlığı bir soruydu: "Bir yarasa olmak nasıl bir şeydir?"<sup data-fn="1">1</sup> Yarasalar dünyayı büyük ölçüde ekolokasyonla, yani yaydıkları seslerin yankısıyla algılar. Bu sürecin fiziğini, sinir sistemindeki karşılığını en ince ayrıntısına kadar öğrenebiliriz. Ama bunların hiçbiri, yankılarla "görmenin" yarasa için nasıl bir deneyim olduğunu bize söylemez.</p>
<p>Nagel'in işaret ettiği şey, bilincin öznel karakteriydi: Bir organizmanın bilinçli olması, onun için "o organizma olmanın nasıl bir şey olduğunun" var olması demektir. Filozoflar bu deneyim niteliklerine, yani kırmızının kırmızılığına, ağrının acıtıcılığına <strong>qualia</strong> adını verir.</p>
<h2>Kolay problemler ve zor problem</h2>
<p>1995'te David Chalmers, bilinç araştırmalarını ikiye ayıran bir ayrım önerdi.<sup data-fn="2">2</sup> "Kolay problemler" dediği sorular aslında hiç de kolay değildi: Beyin uyaranları nasıl ayırt eder, bilgiyi nasıl birleştirir, dikkati nasıl yönlendirir, kendi iç durumlarını nasıl raporlar? Bunlar zordur, ama ilkesel olarak çözülebilir görünür; çünkü hepsi bir <em>işlevin</em> nasıl yerine getirildiğine dair sorulardır.</p>
<aside data-callout="tanim"><p><strong>Zor problem</strong></p><p>Fiziksel süreçlerin neden ve nasıl öznel deneyime eşlik ettiği sorusu. Bütün işlevleri açıklasak bile "bütün bunlar neden deneyimsiz, karanlıkta gerçekleşmiyor?" sorusu cevapsız kalabilir.</p>
</aside><p>Chalmers'a göre zor problem bu işlevsel açıklamaların ötesinde kalıyordu. Bu ayrıma itiraz edenler de az değildir. Daniel Dennett gibi düşünürler, işlevler açıklandığında açıklanacak başka bir şeyin kalmayacağını, "zor problem"in güçlü ama yanıltıcı bir sezgiden doğduğunu savundu. Tartışma bugün de sürüyor.</p>
<h2>Beyinde bilincin izini sürmek</h2>
<p>Felsefi tartışma sürerken nörobilim daha mütevazı bir soruya yöneldi: Belirli bir bilinçli deneyime eşlik eden asgari nöral süreçler nelerdir? 1990'da Francis Crick ve Christof Koch'un açıkça bir araştırma programı olarak önerdiği bu arayışa <strong>bilincin nöral bağıntıları</strong> adı verildi.<sup data-fn="3">3</sup></p>
<p>Bu araştırmaların en verimli yöntemlerinden biri, aynı uyaranın bazen bilinçli olarak algılandığı, bazen algılanmadığı durumları karşılaştırmaktır. Çok kısa gösterilen bir görüntü, hemen ardından gelen bir "maske" görüntüsüyle gizlenebilir; katılımcı hiçbir şey görmediğini söyler, ama beyin görüntüyü yine de işlemiştir. Bazı beyin hasarlarında hastalar, görme alanlarının bir bölümünde hiçbir şey görmediklerini söyledikleri hâlde oradaki nesnelerin yerini şans düzeyinin çok üzerinde bir başarıyla tahmin eder. "Kör görüş" adı verilen bu olgu, algının büyük bölümünün bilincin eşiğinin altında gerçekleşebildiğini gösterir.</p>
<h2>İki büyük kuram</h2>
<p>Günümüzde öne çıkan kuramlardan ikisi, bilinci çok farklı yerlerde arar.</p>
<p><strong>Küresel Çalışma Alanı Kuramı</strong>, Bernard Baars'ın 1988'de önerdiği ve Stanislas Dehaene'in nöral düzeye taşıdığı bir modeldir.<sup data-fn="4">4</sup> Buna göre beyin, birbirinden bağımsız çalışan çok sayıda uzman işlemciden oluşur. Bir bilgi, ancak beyin geneline "yayımlandığında", yani ön ve yan beyin bölgelerini kapsayan geniş bir ağ tarafından bütün sisteme duyurulduğunda bilinçli hâle gelir. Bilinç, bir tiyatronun aydınlatılmış sahnesine benzer.</p>
<p><strong>Bütünleşik Bilgi Kuramı</strong> ise Giulio Tononi'nin geliştirdiği, matematiksel olarak çok daha iddialı bir yaklaşımdır.<sup data-fn="5">5</sup> Kurama göre bilinç, bir sistemin bilgiyi ne ölçüde bütünleşik biçimde işlediğiyle ilgilidir ve Φ (fi) adı verilen bir nicelikle ölçülebilir. Bu görüşe göre bilincin merkezi beynin arka bölgelerindeki yoğun bağlantılı ağlardır; dahası, uygun yapıya sahip her sistem bir ölçüde bilinçli olabilir.</p>
<table>
<thead>
<tr>
<th></th>
<th>Küresel Çalışma Alanı</th>
<th>Bütünleşik Bilgi</th>
</tr>
</thead>
<tbody><tr>
<td>Bilinç nedir?</td>
<td>Bilginin beyin geneline yayımlanması</td>
<td>Sistemdeki bütünleşik bilginin miktarı</td>
</tr>
<tr>
<td>Kritik bölge</td>
<td>Ön ve yan korteks ağları</td>
<td>Arka korteks</td>
</tr>
<tr>
<td>Ölçüt</td>
<td>"Ateşlenme" denen ani ve yaygın etkinlik</td>
<td>Φ değeri</td>
</tr>
<tr>
<td>Makineler için sonucu</td>
<td>Uygun mimariyle mümkün</td>
<td>Bugünkü bilgisayarlar için büyük ölçüde olumsuz</td>
</tr>
</tbody></table>
<h2>Rakip kuramlar aynı deneyde</h2>
<p>Bilim tarihinde nadir görülen bir girişimle, iki kuramın savunucuları 2010'ların sonunda aynı deneyleri birlikte tasarlamayı ve beklenen sonuçları önceden kayda geçirmeyi kabul etti. "Çekişmeli iş birliği" adı verilen bu çalışmanın ilk büyük sonuçları 2025'te <em>Nature</em> dergisinde yayımlandı.<sup data-fn="6">6</sup> 256 katılımcıyla, üç farklı beyin ölçüm yöntemi kullanılarak yapılan deneyler, iki kuramın bazı öngörülerini desteklerken her ikisinin de temel iddialarından bazılarını ciddi biçimde zorladı.</p>
<p>Bu sonuç bir başarısızlık değil, bilimin nasıl ilerlediğinin güzel bir örneğiydi: Kuramlar, kendilerini yanlışlayabilecek deneylere açıkça teslim edildi.</p>
<h2>Kontrollü bir halüsinasyon mu?</h2>
<p>Son yıllarda giderek etkili olan bir başka yaklaşım beyni bir tahmin makinesi olarak görür. Nörobilimci Anil Seth'e göre algıladığımız dünya, beynin duyulardan gelen verilerle sürekli güncellediği bir modeldir; bilinçli deneyimimiz ise bu tahminlerin kendisidir.<sup data-fn="7">7</sup> Seth bunu bir tür "kontrollü halüsinasyon" olarak tanımlar: Gerçeklikle bağını hiç koparmayan, ama ondan doğrudan kopyalanmamış bir iç dünya.</p>
<p>Bilincin ne olduğunu hâlâ bilmiyoruz. Ama soruyu artık daha iyi soruyoruz. Nagel'in yarasası bize bir sınırı hatırlatıyordu: Dışarıdan ne kadar bakarsak bakalım, içeriden bakmanın yerini tutamayabiliriz. Bugünün bilinç bilimi, bu sınırın tam olarak nerede olduğunu ölçmeye çalışıyor.</p>$kb$, $kb$[{"n":1,"text":"Nagel (1974). Makale, bilincin indirgemeci açıklamalarına yönelik en etkili eleştirilerden biri olarak kabul edilir."},{"n":2,"text":"Chalmers (1995). Kavram daha sonra Chalmers'ın <em>The Conscious Mind</em> (1996) kitabında ayrıntılı biçimde geliştirildi."},{"n":3,"text":"Crick ve Koch (1990)."},{"n":4,"text":"Baars (1988); Dehaene (2014)."},{"n":5,"text":"Tononi (2004)."},{"n":6,"text":"Cogitate Consortium ve ark. (2025)."},{"n":7,"text":"Seth (2021)."}]$kb$::jsonb, $kb$[{"text":"Nagel, T. (1974). What is it like to be a bat? <em>The Philosophical Review</em>, 83(4), 435–450.","url":"https://doi.org/10.2307/2183914"},{"text":"Chalmers, D. J. (1995). Facing up to the problem of consciousness. <em>Journal of Consciousness Studies</em>, 2(3), 200–219.","url":null},{"text":"Crick, F. ve Koch, C. (1990). Towards a neurobiological theory of consciousness. <em>Seminars in the Neurosciences</em>, 2, 263–275.","url":null},{"text":"Baars, B. J. (1988). <em>A Cognitive Theory of Consciousness</em>. Cambridge: Cambridge University Press.","url":null},{"text":"Dehaene, S. (2014). <em>Consciousness and the Brain: Deciphering How the Brain Codes Our Thoughts</em>. New York: Viking.","url":null},{"text":"Tononi, G. (2004). An information integration theory of consciousness. <em>BMC Neuroscience</em>, 5, 42.","url":"https://doi.org/10.1186/1471-2202-5-42"},{"text":"Cogitate Consortium, Ferrante, O. ve ark. (2025). Adversarial testing of global neuronal workspace and integrated information theories of consciousness. <em>Nature</em>, 642, 133–142.","url":"https://doi.org/10.1038/s41586-025-08888-1"},{"text":"Seth, A. (2021). <em>Being You: A New Science of Consciousness</em>. Londra: Faber &amp; Faber.","url":null}]$kb$::jsonb, $kb$/art/kapak-bilinc.svg$kb$, $kb$Kâğıt zemin üzerinde ince çizgilerle çizilmiş, ışınsal desenli bir iris ve göz bebeğinin içinde küçük yıldızlar.$kb$, $kb$Levha II — İris dokusu: öznel deneyimin dünyaya açılan penceresi.$kb$, (select id from public.categories where slug = $kb$psikoloji$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-12-03T06:00:00.000Z$kb$, true, false, true, null, $kb$Bilinç nedir? Nagel'in yarasası, Chalmers'ın zor problemi, Küresel Çalışma Alanı ve Bütünleşik Bilgi kuramları ile 2025'te yayımlanan çekişmeli deneyler.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$bilinc$kb$, $kb$zihin-felsefesi$kb$, $kb$norobilim$kb$, $kb$zor-problem$kb$) where a.slug = $kb$insan-bilinci-nedir$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$d914ced8-1db9-5039-9145-0be4fa991ad5$kb$, $kb$zaman-gercekten-var-mi$kb$, $kb$Zaman Gerçekten Var mı?$kb$, $kb$Saatlerimiz zamanı ölçer; peki ölçtükleri şey tam olarak nedir? Newton'un mutlak zamanından Einstein'ın blok evrenine ve denklemlerden kaybolan zamana uzanan bir yolculuk.$kb$, $kb$<p>"Zaman nedir?" diye sorulduğunda Augustinus'un verdiği cevap hâlâ aşılamadı: Kimse sormazsa biliyorum; soran birine açıklamak istediğimde bilmiyorum. Her gün saatlere bakarız, randevulara yetişmeye çalışırız, yaşlanırız. Zamanın akıp gittiğinden emin gibiyizdir. Ama fizik bu kesinliği tek tek söküp almış, yerine çok daha tuhaf bir tablo koymuştur.</p>
<h2>Newton'un saati, Leibniz'in itirazı</h2>
<p>1687'de Isaac Newton, <em>Principia</em>'da zamanı "dışarıdaki hiçbir şeyle ilişkisi olmaksızın, kendi doğası gereği eşit biçimde akan" mutlak bir nicelik olarak tanımladı. Evrende hiçbir şey olmasa bile zaman kozmik bir saat gibi tık tık işlemeye devam edecekti.</p>
<p>Gottfried Leibniz buna itiraz etti. Ona göre zaman, olaylardan bağımsız bir kap değil, olaylar arasındaki sıralama ilişkilerinin kendisiydi. Hiçbir şeyin değişmediği bir evrende "zaman geçti" demenin bir anlamı olmazdı. Bu tartışma, Leibniz ile Newton'un sözcüsü Samuel Clarke arasındaki ünlü mektuplaşmada (1715–1716) doruğa ulaştı ve iki yüzyıl boyunca Newton'un tarafı kazanmış göründü.</p>
<h2>Einstein: Herkesin kendi şimdisi</h2>
<p>1905'te Albert Einstein, ışık hızının bütün gözlemciler için aynı olduğu varsayımından yola çıkarak şaşırtıcı bir sonuca ulaştı: <strong>Eşzamanlılık göreliydi.</strong><sup data-fn="1">1</sup> Bir gözlemci için aynı anda gerçekleşen iki olay, ona göre hareket eden bir başka gözlemci için farklı zamanlarda gerçekleşebilirdi. Hareket eden saatler yavaşlıyor, kütleçekimi güçlü yerlerde zaman daha yavaş akıyordu.</p>
<p>Bunlar soyut çıkarımlar değildir. 1971'de Joseph Hafele ve Richard Keating, atom saatlerini ticari uçaklarla dünyanın çevresinde dolaştırdı ve yerdeki saatlerle aralarında görelilik kuramının öngördüğü farkları ölçtü.<sup data-fn="2">2</sup></p>
<aside data-callout="bilgi"><p><strong>Cebinizdeki görelilik</strong></p><p>GPS uydularındaki atom saatleri, daha zayıf kütleçekimi nedeniyle günde yaklaşık 45 mikrosaniye hızlı, yörünge hızları nedeniyle de yaklaşık 7 mikrosaniye yavaş işler. Net fark günde yaklaşık 38 mikrosaniyedir. Bu düzeltme yapılmasaydı konum hataları günde kilometrelerce birikirdi.</p>
</aside><h2>Bir blok olarak evren</h2>
<p>Görelilik kuramı, zamanı uzayla birlikte dört boyutlu tek bir yapıya, <strong>uzay-zaman</strong>a bağladı. Matematikçi Hermann Minkowski bunu 1908'de verdiği bir konferansta unutulmaz bir cümleyle ilan etti:</p>
<blockquote>
<p>Bundan böyle kendi başına uzay ve kendi başına zaman, birer gölge olmaya mahkûmdur; yalnızca ikisinin bir tür birliği bağımsız bir gerçeklik olarak kalacaktır.</p>
<p><cite>Hermann Minkowski, <em>Raum und Zeit</em>, 1908 (editoryal çeviri)</cite></p>
</blockquote>
<p>Bu tablonun felsefi bir sonucu var. Evrensel bir "şimdi" yoksa, geçmiş, şimdi ve geleceği birbirinden ayıran nesnel bir çizgi de olmayabilir. Bazı fizikçi ve filozoflar bu yüzden <strong>blok evren</strong> görüşünü benimser: Bütün olaylar, dört boyutlu bir yapının içinde eşit derecede "vardır"; zamanın akışı ise bilincimizin bu yapı içindeki yolculuğundan doğan bir izlenimdir. Einstein, 1955'te yakın dostu Michele Besso'nun ölümü üzerine ailesine yazdığı mektupta, inançlı fizikçiler için geçmiş, şimdi ve gelecek arasındaki ayrımın inatçı bir yanılsamadan ibaret olduğunu yazmıştı.</p>
<h2>Zamanın oku nereden geliyor?</h2>
<p>Fiziğin temel yasaları, büyük ölçüde zamanın yönüne kayıtsızdır: Bir gezegenin yörüngesini tersten oynatan bir film de fizik yasalarına uyar. O hâlde neden bir bardağın kırıldığını görürüz de kendiliğinden birleştiğini görmeyiz?</p>
<p>Cevabın anahtarı <strong>entropi</strong>dir, yani kabaca bir sistemdeki düzensizliğin ölçüsü. Termodinamiğin ikinci yasasına göre kapalı bir sistemin entropisi kendiliğinden azalmaz. Ludwig Boltzmann, bunun nedeninin istatistiksel olduğunu gösterdi: Düzensiz durumlar, düzenli durumlardan akıl almaz ölçüde daha fazladır. Ancak bu açıklama yeni bir soru doğurur: Entropi bugün artıyorsa, geçmişte çok daha düşük olmalıydı. Evren neden son derece düşük entropili bir başlangıç durumuna sahipti? Filozof David Albert'in "geçmiş hipotezi" adını verdiği bu varsayım, fiziğin en derin açık sorularından biridir.</p>
<h2>Denklemlerde kaybolan zaman</h2>
<p>Hikâyenin en tuhaf kısmı, kütleçekimini kuantum mekaniğiyle birleştirme çabalarında ortaya çıktı. 1960'larda Bryce DeWitt ve John Wheeler'ın adıyla anılan denklem, evrenin bütününü betimlemeye çalışırken içinde zaman değişkeni barındırmıyordu. Fizikçiler buna "zaman sorunu" adını verdi.</p>
<p>Bazı kuramcılar bunu bir eksiklik değil, bir ipucu olarak gördü. Julian Barbour, evrenin birbirini izleyen anların değil, zamansız "şimdi"lerin bir toplamı olduğunu öne sürdü. Carlo Rovelli ise zamanın temel bir nicelik olmadığını, termodinamik ve bilgi süreçlerinden doğan bir <strong>ortaya çıkış</strong> olduğunu savunur.<sup data-fn="3">3</sup></p>
<p>1983'te Don Page ve William Wootters ilginç bir mekanizma önerdi: Bütün olarak durağan bir evrende, bir alt sistem diğerine "saat" olarak kullanıldığında, değişim kuantum dolanıklığı sayesinde ortaya çıkabilirdi. 2014'te İtalyan araştırmacılar bu fikri birkaç foton üzerinde, küçük ölçekli bir deneyle canlandırmayı başardı.<sup data-fn="4">4</sup></p>
<table>
<thead>
<tr>
<th>Görüş</th>
<th>Öne çıkan isimler</th>
<th>Temel iddia</th>
</tr>
</thead>
<tbody><tr>
<td>Mutlak zaman</td>
<td>Newton</td>
<td>Zaman, olaylardan bağımsız olarak akar</td>
</tr>
<tr>
<td>İlişkisel zaman</td>
<td>Leibniz</td>
<td>Zaman, olaylar arasındaki sıralamadır</td>
</tr>
<tr>
<td>Blok evren</td>
<td>Minkowski, Einstein</td>
<td>Geçmiş, şimdi ve gelecek eşit ölçüde gerçektir</td>
</tr>
<tr>
<td>Şimdicilik</td>
<td>A. N. Prior</td>
<td>Yalnızca şimdi gerçektir</td>
</tr>
<tr>
<td>Ortaya çıkan zaman</td>
<td>Barbour, Rovelli</td>
<td>Zaman temel değildir, daha derin süreçlerden doğar</td>
</tr>
</tbody></table>
<h2>Peki ya akış?</h2>
<p>1908'de İngiliz filozof J. M. E. McTaggart, zamanın gerçek olmadığını iddia eden ünlü bir makale yayımladı.<sup data-fn="5">5</sup> Olayları iki biçimde sıralayabileceğimizi söylüyordu: "geçmiş, şimdi, gelecek" (A-serisi) ya da "önce ve sonra" (B-serisi). McTaggart'a göre zamanın özü değişimdi ve değişim A-serisini gerektiriyordu; ama A-serisi çelişkiliydi. Argümanını bugün pek az kişi olduğu gibi kabul eder, ama ortaya koyduğu ayrım hâlâ tartışmanın temelini oluşturur. Fizik, B-serisini rahatlıkla betimler; "şimdi"nin özel olduğu ve zamanın aktığı duygusunu ise açıklamakta zorlanır.</p>
<p>Belki de zamanın akışı, fizikte değil, bizde yaşayan bir şeydir: Hafızası olan, öngörüde bulunan, entropinin arttığı bir dünyada yaşayan varlıkların deneyimi. Bu, zamanın "yalnızca bir yanılsama" olduğu anlamına gelmez. Gökkuşağı da bir yanılsama değildir; ama göğün bir yerinde asılı duran renkli bir yay olmadığını bilmek, onu daha iyi anlamamızı sağlar.</p>$kb$, $kb$[{"n":1,"text":"Einstein (1905). Makale, bugün özel görelilik kuramı olarak bilinen yaklaşımın temelini oluşturur."},{"n":2,"text":"Hafele ve Keating (1972). Ölçümler, deneysel belirsizlikler içinde kuramla uyumlu bulunmuştur."},{"n":3,"text":"Barbour (1999); Rovelli (2018)."},{"n":4,"text":"Page ve Wootters (1983). Deney: Moreva, E. ve ark. (2014). Time from quantum entanglement: an experimental illustration. <em>Physical Review A</em>, 89, 052122."},{"n":5,"text":"McTaggart (1908)."}]$kb$::jsonb, $kb$[{"text":"McTaggart, J. M. E. (1908). The unreality of time. <em>Mind</em>, 17(68), 457–474.","url":"https://doi.org/10.1093/mind/XVII.4.457"},{"text":"Einstein, A. (1905). Zur Elektrodynamik bewegter Körper. <em>Annalen der Physik</em>, 17, 891–921.","url":"https://doi.org/10.1002/andp.19053221004"},{"text":"Minkowski, H. (1909). Raum und Zeit. <em>Physikalische Zeitschrift</em>, 10, 104–111.","url":null},{"text":"Hafele, J. C. ve Keating, R. E. (1972). Around-the-world atomic clocks: Observed relativistic time gains. <em>Science</em>, 177(4044), 168–170.","url":"https://doi.org/10.1126/science.177.4044.168"},{"text":"Ashby, N. (2003). Relativity in the Global Positioning System. <em>Living Reviews in Relativity</em>, 6, 1.","url":"https://doi.org/10.12942/lrr-2003-1"},{"text":"Page, D. N. ve Wootters, W. K. (1983). Evolution without evolution: Dynamics described by stationary observables. <em>Physical Review D</em>, 27(12), 2885–2892.","url":"https://doi.org/10.1103/PhysRevD.27.2885"},{"text":"Barbour, J. (1999). <em>The End of Time: The Next Revolution in Physics</em>. Londra: Weidenfeld &amp; Nicolson.","url":null},{"text":"Rovelli, C. (2018). <em>The Order of Time</em>. Londra: Allen Lane.","url":null}]$kb$::jsonb, $kb$/art/kapak-zaman.svg$kb$, $kb$Kâğıt zemin üzerinde, tepe noktalarından birleşen iki ışık konisi ve aralarından geçen kıvrımlı bir dünya çizgisi.$kb$, $kb$Levha III — Minkowski ışık konileri. Bronz nokta "şimdi"yi, üstteki koni olası gelecekleri, alttaki koni ulaşılabilir geçmişi gösterir.$kb$, (select id from public.categories where slug = $kb$fizik$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-24T06:00:00.000Z$kb$, true, false, true, null, $kb$Zaman gerçek mi, yoksa bir yanılsama mı? Görelilik, entropi, blok evren ve kuantum kütleçekiminde zamanın kayboluşu üzerine kaynaklı bir inceleme.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$zaman$kb$, $kb$gorelilik$kb$, $kb$entropi$kb$, $kb$fizik-felsefesi$kb$) where a.slug = $kb$zaman-gercekten-var-mi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$67feca61-0d61-5af6-8763-2bbae41d1c1f$kb$, $kb$platonun-magara-alegorisi-gunumuzde-ne-anlatiyor$kb$, $kb$Platon'un Mağara Alegorisi Günümüzde Ne Anlatıyor?$kb$, $kb$Duvara yansıyan gölgeleri gerçek sanan mahkûmlar, yaklaşık 2.400 yıldır felsefenin en güçlü imgesi. Ekranlar ve algoritmalar çağında bu hikâye bize ne söylüyor, ne söylemiyor?$kb$, $kb$<p>Platon'un <em>Devlet</em>'inin yedinci kitabında Sokrates, genç Glaukon'dan bir sahneyi gözünün önüne getirmesini ister. Bir yeraltı mağarası düşünün. İçinde, çocukluklarından beri boyunlarından ve bacaklarından zincirlenmiş insanlar oturuyor. Başlarını çeviremiyorlar; yalnızca karşılarındaki duvarı görebiliyorlar. Arkalarında, yüksekçe bir yerde bir ateş yanıyor. Ateşle mahkûmlar arasında alçak bir duvar uzanıyor ve bu duvarın arkasından insanlar çeşitli nesneler taşıyarak geçiyor. Mahkûmların gördüğü tek şey, bu nesnelerin duvara düşen gölgeleri.</p>
<blockquote>
<p>Şimdi eğitimin ve eğitimsizliğin doğamıza ne yaptığını şöyle bir benzetmeyle düşün.</p>
<p><cite>Platon, <em>Devlet</em>, VII, 514a (editoryal çeviri)</cite></p>
</blockquote>
<h2>Gölgelerden güneşe</h2>
<p>Alegorinin ilk şaşırtıcı noktası, mahkûmların durumlarından şikâyetçi olmamasıdır. Onlar için gölgeler, gerçekliğin ta kendisidir. Aralarında gölgelerin hangi sırayla geçeceğini en iyi tahmin eden kişiye ödüller bile verirler.</p>
<p>Sonra mahkûmlardan biri serbest bırakılır. Başını ateşe çevirmek ona acı verir; ışık gözlerini kamaştırır. Ona az önce gördüğü gölgelerin, aslında bu nesnelerin yansımaları olduğu söylendiğinde inanmaz. Zorla mağaranın dik ve engebeli yolundan yukarı çıkarıldığında acısı artar. Dışarıda önce yalnızca gölgelere ve sudaki yansımalara bakabilir; sonra nesnelerin kendisine, gece gökyüzüne ve en sonunda güneşe.</p>
<p>Platon bu yükselişi rastgele seçmemişti. Alegori, hemen öncesinde anlatılan iki imgeyle birlikte okunmak üzere kurulmuştur: İyi'yi güneşe benzeten <strong>güneş benzetmesi</strong> ve bilgi türlerini dört basamağa ayıran <strong>bölünmüş çizgi</strong>.</p>
<aside data-callout="bilgi"><p><strong>Bölünmüş çizginin dört basamağı</strong></p><p><strong>Eikasia (sanı):</strong> Gölgeler ve yansımalar düzeyi. <strong>Pistis (inanç):</strong> Duyulur nesnelere dair kanaat. <strong>Dianoia (düşünme):</strong> Varsayımlardan yola çıkan matematiksel akıl yürütme. <strong>Noesis (kavrama):</strong> İdelerin kendisine, diyalektikle ulaşılan bilgi. Mağaradan çıkış, bu basamakların imgelerle anlatılmış hâlidir.</p>
</aside><table>
<thead>
<tr>
<th>Alegorideki öğe</th>
<th>Platon'un kastettiği</th>
</tr>
</thead>
<tbody><tr>
<td>Duvardaki gölgeler</td>
<td>Sorgulanmamış görüntüler ve sanılar</td>
</tr>
<tr>
<td>Taşınan nesneler ve ateş</td>
<td>Duyulur dünya ve onun "ışığı"</td>
</tr>
<tr>
<td>Mağaranın dışı</td>
<td>Akılla kavranan idealar dünyası</td>
</tr>
<tr>
<td>Güneş</td>
<td>İyi idesi: hem bilinebilirliğin hem varlığın kaynağı</td>
</tr>
<tr>
<td>Yukarı çıkış</td>
<td>Eğitim; özellikle matematik ve diyalektik</td>
</tr>
</tbody></table>
<h2>Geri dönmenin bedeli</h2>
<p>Alegorinin en karanlık kısmı sonda gelir. Güneşi görmüş olan kişi, mağaradaki eski arkadaşlarını düşünür ve onlara acır. Geri döndüğünde ise gözleri karanlığa alışamadığı için gölgeleri ayırt etmede eskisi kadar başarılı değildir. Mahkûmlar onunla alay eder: Yukarı çıkıp gözlerini bozmuş! Platon cümlesini ürkütücü bir soruyla bitirir: Eğer ellerine geçirebilselerdi, kendilerini çözüp yukarı çıkarmaya çalışan birini öldürmezler miydi?<sup data-fn="1">1</sup></p>
<p>Okurlarının bu satırları okurken neyi düşüneceğini Platon çok iyi biliyordu. Hocası Sokrates, MÖ 399'da Atina'da "gençleri yoldan çıkarmak" ve "kentin tanrılarını tanımamak" suçlamalarıyla yargılanmış ve ölüm cezasına çarptırılmıştı.</p>
<h2>Eğitim bir doldurma değil, bir döndürmedir</h2>
<p>Alegoriden sonra gelen satırlar, metnin belki de en güncel kısmıdır. Sokrates, eğitimin bazılarının sandığı gibi bir şey olmadığını söyler: Bilgi, görmeyen gözlere görme yerleştirir gibi ruha dışarıdan konulamaz. Görme yetisi herkeste zaten vardır; mesele ruhun bütünüyle, karanlıktan aydınlığa doğru <strong>döndürülmesidir</strong>.<sup data-fn="2">2</sup></p>
<p>Platon'un Yunancasındaki <em>periagoge</em> (çevirme, yön değiştirme) kavramı, öğrenmeyi bir bilgi aktarımı değil, bir dikkat ve yönelim dönüşümü olarak görür. Bu fikir, yirminci yüzyılda İris Murdoch'un ahlak felsefesinde yeniden yankılanacaktı: Murdoch'a göre ahlaki yaşamın özü, dikkatimizi kendi benliğimizden gerçekliğe yöneltme çabasıydı.<sup data-fn="3">3</sup></p>
<h2>Ekranlar çağında mağara</h2>
<p>Mağara alegorisinin bugün neden bu kadar sık anıldığını anlamak zor değil. Gün boyu baktığımız ekranlar, bize dünyanın kendisini değil, seçilmiş ve sıralanmış görüntülerini sunar. Eli Pariser'ın 2011'de "filtre balonu" adını verdiği olgu, kişiselleştirilmiş algoritmaların her birimizi kendi tercihlerimizin yansımalarıyla çevrelediğini öne sürer.<sup data-fn="4">4</sup> Gölgelerin sırasını en iyi tahmin edene ödül veren mahkûmlar ile beğeni sayılarını izleyen kullanıcılar arasındaki benzerlik gözden kaçmaz.</p>
<p>Yine de bu benzetmeyi fazla kolay kurmamak gerekir. Platon'un mağarası, yalnızca "medya bizi kandırıyor" demez. Onun derdi, herhangi bir kaynağın görüntülerine değil, sorgulanmamış her kanaate yönelikti; buna, mağaradan çıktığını düşünen kişinin kendi kanaatleri de dahildir. Alegoride kurtuluşun yolu daha fazla görüntü değil, uzun ve acı verici bir düşünme çabasıdır.</p>
<h2>Alegorinin sınırları</h2>
<p>Mağara alegorisi güçlü olduğu kadar tartışmalıdır da. Karl Popper, Platon'un siyaset felsefesinde, hakikati gördüğüne inanan bir azınlığın geri kalanlar adına karar vermesini meşrulaştıran tehlikeli bir eğilim gördü.<sup data-fn="5">5</sup> Güneşi kim gördü? Ve gördüğünü nasıl kanıtlayacak? Bu sorular, alegoriyi okuyan herkesin sorması gereken sorulardır.</p>
<p>Martin Heidegger ise alegoride daha derin bir dönüşüm okudu. Yunancadaki hakikat sözcüğü <em>aletheia</em>, "gizlenmemişlik" anlamına geliyordu; Heidegger'e göre Platon'la birlikte hakikat, varlığın kendini açmasından bakışın doğruluğuna, yani bir tür "doğru görme"ye kaydı.<sup data-fn="6">6</sup></p>
<p>Belki de alegorinin bugünkü en değerli öğüdü, mahkûmları küçümsemememiz gerektiğidir; çünkü hepimiz bir ölçüde onlardanız. Platon'un bize önerdiği şey, mağaradan bir kerede ve sonsuza dek çıkmak değil, gölgelerin gölge olduğunu fark edebilecek kadar başımızı çevirmeye istekli olmaktır.</p>$kb$, $kb$[{"n":1,"text":"<em>Devlet</em>, 517a."},{"n":2,"text":"<em>Devlet</em>, 518b–d."},{"n":3,"text":"Murdoch (1970)."},{"n":4,"text":"Pariser (2011). Filtre balonlarının etkisinin büyüklüğü, sonraki ampirik çalışmalarda tartışma konusu olmuştur."},{"n":5,"text":"Popper (1945)."},{"n":6,"text":"Heidegger (1947)."}]$kb$::jsonb, $kb$[{"text":"Platon. <em>Devlet</em>, VII. kitap, 514a–521b. Türkçesi: S. Eyüboğlu ve M. A. Cimcoz, İstanbul: Türkiye İş Bankası Kültür Yayınları (çeşitli baskılar).","url":null},{"text":"Annas, J. (1981). <em>An Introduction to Plato's Republic</em>. Oxford: Clarendon Press.","url":null},{"text":"Popper, K. (1945). <em>The Open Society and Its Enemies</em>, Cilt I: <em>The Spell of Plato</em>. Londra: Routledge.","url":null},{"text":"Heidegger, M. (1947). <em>Platons Lehre von der Wahrheit</em>. Bern: Francke.","url":null},{"text":"Murdoch, I. (1970). <em>The Sovereignty of Good</em>. Londra: Routledge &amp; Kegan Paul.","url":null},{"text":"Pariser, E. (2011). <em>The Filter Bubble: What the Internet Is Hiding from You</em>. New York: Penguin Press.","url":null}]$kb$::jsonb, $kb$/art/kapak-magara.svg$kb$, $kb$Karanlık bir mağara ağzı, arka plandaki ateşin bronz ışığı ve mağara duvarına düşen çömlek ile hayvan biçimli gölgeler.$kb$, $kb$Levha IV — Mağara: ateş, duvar ve gölgeler. Önde, sırtı ışığa dönük mahkûmların başları.$kb$, (select id from public.categories where slug = $kb$felsefe$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-12-01T06:00:00.000Z$kb$, true, false, true, null, $kb$Platon'un Devlet'teki mağara alegorisi ne anlatır? Gölgeler, güneş ve ruhun yön değiştirmesi; filtre balonları çağında alegorinin gücü ve sınırları.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$platon$kb$, $kb$antik-felsefe$kb$, $kb$epistemoloji$kb$, $kb$egitim$kb$) where a.slug = $kb$platonun-magara-alegorisi-gunumuzde-ne-anlatiyor$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$7d15e176-3c38-52c3-bc4b-d114e7040178$kb$, $kb$antik-cagda-bilimin-dogusu$kb$, $kb$Antik Çağ'da Bilimin Doğuşu$kb$, $kb$Milet'te bir filozofun dünyayı tanrısız açıklama girişiminden İskenderiye'de Dünya'nın çevresinin ölçülmesine: Bilimsel düşüncenin doğduğu yüzyıllara ve bugün hâlâ süren "neden orada?" tartışmasına bakıyoruz.$kb$, $kb$<p>Bugün "bilim" dediğimizde aklımıza laboratuvarlar, teleskoplar ve hakemli dergiler gelir. Ama bilimin özündeki tavır çok daha eskidir: Doğada olup biteni doğanın kendi işleyişiyle açıklamaya çalışmak, açıklamaları tartışmaya açmak ve gözlemle sınamak. Bu tavrın tek bir doğum anı yoktur; ama izini sürmeye başlayınca, yolumuz şaşırtıcı biçimde Anadolu'nun batı kıyılarına çıkar.</p>
<h2>Mezopotamya ve Mısır'ın mirası</h2>
<p>Bilimin Yunanistan'da "sıfırdan" doğduğu fikri artık geçerliliğini yitirdi. Babil'de gökbilimciler, MÖ 7. yüzyıldan itibaren gökyüzü olaylarını, hava durumunu ve fiyatları gece gece kaydettikleri "astronomik günlükler" tuttu. Bu yüzyıllara yayılan veri birikimi, tutulmaları ve gezegen hareketlerini şaşırtıcı bir hassasiyetle hesaplamalarını sağladı.<sup data-fn="1">1</sup> Yaklaşık MÖ 1800'e tarihlenen Plimpton 322 adlı kil tablet, bugün Pisagor üçlüleri dediğimiz sayıların bir listesini içerir. Mısır'da ise MÖ 1550 dolaylarına tarihlenen Rhind Papirüsü, kesirler, alan ve hacim hesaplarına dair onlarca problem barındırır.</p>
<p>Ancak bu birikim, büyük ölçüde pratik amaçlıydı ve genellikle bir kâtip ya da rahip zümresinin tekelindeydi. Hesaplar ustalıklıydı; ama "neden?" sorusu, nadiren yazıya geçiriliyordu.</p>
<h2>Milet'te bir kırılma</h2>
<p>MÖ 6. yüzyılda, bugün Aydın'ın Didim ilçesi sınırlarında kalan Milet kentinde, bir grup düşünür bambaşka bir soru sordu: Her şey neyden oluşur? Thales'in cevabı "su" idi. Cevabın kendisi değil, sorunun biçimi devrim niteliğindeydi: Doğa, tanrıların keyfi müdahaleleriyle değil, tek bir ilkeyle açıklanmaya çalışılıyordu.</p>
<p>Herodotos, Thales'in bir güneş tutulmasını önceden bildirdiğini anlatır; tutulma, bugünkü hesaplarla MÖ 585'e denk düşer.<sup data-fn="2">2</sup> Thales'in öğrencisi Anaksimandros ise daha da cüretkâr bir fikir ortaya attı: Dünya hiçbir şeyin üzerinde durmuyordu, evrenin merkezinde dengede asılı duruyordu. Anaksimenes'in hava, Herakleitos'un ateş ve değişim, Demokritos'un bölünemez atomlar üzerine kurduğu kuramlar birbirini izledi.</p>
<p>Asıl önemli olan, bu düşünürlerin birbirini eleştirmesiydi. Tarihçi G. E. R. Lloyd, Yunan kent devletlerindeki tartışma kültürünün, yani iddiaların açıkça savunulup çürütülebildiği ortamın bu gelişmede belirleyici olduğunu öne sürer.<sup data-fn="3">3</sup></p>
<h2>Doğayı doğayla açıklamak</h2>
<p>Bu yeni tavır kısa sürede tıbba da sıçradı. Hipokrat geleneğine bağlı <em>Kutsal Hastalık Üzerine</em> adlı metin, epilepsinin tanrıların gönderdiği bir hastalık olmadığını, her hastalık gibi doğal bir nedeni olduğunu savunur. Yazara göre hastalığa "kutsal" diyenler, cehaletlerini gizlemek için bu sözcüğe sığınıyordu.</p>
<p>MÖ 4. yüzyılda Aristoteles, bilgiyi sistemli biçimde düzenlemenin belki de en büyük örneğini verdi. Mantık, fizik, metafizik, etik ve siyaset üzerine yazdı; ama en az bilinen yönlerinden biri bir gözlemci olarak titizliğiydi. Midilli adasında deniz canlıları üzerine yaptığı gözlemler, bazı ayrıntılarıyla ancak modern dönemde doğrulanabildi.</p>
<h2>İskenderiye: Bilginin başkenti</h2>
<p>Büyük İskender'in ölümünden sonra Mısır'a hükmeden Ptolemaios hanedanı, İskenderiye'de <em>Mouseion</em> adlı bir araştırma kurumu ve ünlü kütüphaneyi kurdu. Sonraki iki yüzyıl, Antik Çağ biliminin altın çağı oldu.</p>
<p>Öklid, <em>Öğeler</em>'de geometriyi birkaç tanım ve postülattan hareketle kanıtlanan önermeler zinciri olarak düzenledi; bu kitap iki bin yılı aşkın bir süre matematik eğitiminin temeli olarak kaldı. Arşimet, kaldıraç ve kaldırma kuvvetinin yasalarını ortaya koydu, π sayısını 3 10/71 ile 3 1/7 arasına sıkıştırdı. Samoslu Aristarkhos, Güneş'i evrenin merkezine koyan bir model önerdi. Hipparkhos ise etkisi yüzyıllar boyunca sürecek bir yıldız kataloğu hazırladı ve ekinoksların yavaş kaymasını, yani presesyonu fark etti.</p>
<aside data-callout="bilgi"><p><strong>Eratosthenes Dünya'yı nasıl ölçtü?</strong></p><p>MÖ 3. yüzyılda Eratosthenes, yaz gündönümünde Syene'de (bugünkü Asvan) güneşin tam tepede olduğunu, aynı saatte İskenderiye'de ise dikey bir çubuğun bir daire çevresinin yaklaşık elliden biri (7,2°) kadar gölge yaptığını biliyordu. İki kent arasındaki uzaklığı 5.000 stadion kabul ederek Dünya'nın çevresini 250.000 stadion olarak hesapladı. Kullandığı stadionun uzunluğu bilinmediği için sonucun bugünkü birimlerle karşılığı tartışmalıdır; ama tahminlerin çoğu gerçek değerin (yaklaşık 40.000 km) yüzde birkaçı ile on beşi arasında bir yakınlıkta kalır.</p>
</aside><table>
<thead>
<tr>
<th>Düşünür</th>
<th>Yaklaşık dönem</th>
<th>Kalıcı katkısı</th>
</tr>
</thead>
<tbody><tr>
<td>Thales</td>
<td>MÖ 6. yy</td>
<td>Doğayı tek bir ilkeyle açıklama girişimi</td>
</tr>
<tr>
<td>Anaksimandros</td>
<td>MÖ 6. yy</td>
<td>Dayanaksız duran Dünya fikri</td>
</tr>
<tr>
<td>Hipokrat geleneği</td>
<td>MÖ 5.–4. yy</td>
<td>Hastalıkların doğal nedenleri</td>
</tr>
<tr>
<td>Aristoteles</td>
<td>MÖ 4. yy</td>
<td>Mantık ve sistemli gözlem</td>
</tr>
<tr>
<td>Öklid</td>
<td>MÖ 300 dolayları</td>
<td>Aksiyomatik geometri</td>
</tr>
<tr>
<td>Arşimet</td>
<td>MÖ 3. yy</td>
<td>Mekanik ve matematiksel fizik</td>
</tr>
<tr>
<td>Eratosthenes</td>
<td>MÖ 3. yy</td>
<td>Dünya'nın çevresinin ölçümü</td>
</tr>
<tr>
<td>Hipparkhos</td>
<td>MÖ 2. yy</td>
<td>Yıldız kataloğu, presesyon</td>
</tr>
</tbody></table>
<h2>Antikythera: Bir antik hesap makinesi</h2>
<p>1901'de Yunanistan'ın Antikythera adası açıklarında batık bir gemiden çıkarılan aşınmış bronz parçalar, onlarca yıl boyunca bir bilmece olarak kaldı. 2006'da yayımlanan ve parçaları yüksek çözünürlüklü bilgisayarlı tomografiyle inceleyen bir çalışma, bu düzeneğin onlarca dişliden oluşan, Ay'ın evrelerini, tutulmaları ve takvim döngülerini hesaplayan bir alet olduğunu ortaya koydu.<sup data-fn="4">4</sup> MÖ 2. ya da 1. yüzyıla tarihlenen düzenek, benzer karmaşıklıkta bir mekanizmanın Avrupa'da ancak yüzyıllar sonra yeniden yapılabildiğini hatırlatıyor.</p>
<h2>Neden orada, neden o zaman?</h2>
<p>Bilim tarihçileri bu sorunun tek bir cevabı olmadığında hemfikirdir. Yazının yaygınlaşması, Mezopotamya ve Mısır'dan devralınan bilgi birikimi, ticaret yollarının taşıdığı fikirler, kent devletlerinin tartışmaya açık siyasi kültürü ve görece bağımsız bir eğitimli zümrenin varlığı birlikte rol oynamış görünüyor.</p>
<p>Bir de unutulan bir gerçek var: Bu bilgi Roma döneminde ve sonrasında kaybolmadı. Arapçaya çevrilen Yunan metinleri, Bağdat'tan Kurtuba'ya uzanan bir coğrafyada yorumlandı, eleştirildi ve geliştirildi; Latince çeviriler aracılığıyla da Avrupa'nın bilimsel uyanışını besledi. Bilimin doğuşu, bir mucize olmaktan çok, kuşaklar ve diller boyunca süren uzun bir konuşmanın başlangıcıydı.</p>$kb$, $kb$[{"n":1,"text":"Neugebauer (1957), Babil matematiksel astronomisinin bu dönemdeki düzeyini ayrıntılı biçimde inceler."},{"n":2,"text":"Herodotos, I.74. Thales'in tutulmayı gerçekten nasıl ve ne kadar kesin öngördüğü, bilim tarihçileri arasında tartışmalıdır."},{"n":3,"text":"Lloyd (1970)."},{"n":4,"text":"Freeth ve ark. (2006)."}]$kb$::jsonb, $kb$[{"text":"Lindberg, D. C. (2007). <em>The Beginnings of Western Science</em> (2. baskı). Chicago: University of Chicago Press.","url":null},{"text":"Lloyd, G. E. R. (1970). <em>Early Greek Science: Thales to Aristotle</em>. Londra: Chatto &amp; Windus.","url":null},{"text":"Neugebauer, O. (1957). <em>The Exact Sciences in Antiquity</em> (2. baskı). Providence: Brown University Press.","url":null},{"text":"Russo, L. (2004). <em>The Forgotten Revolution: How Science Was Born in 300 BC and Why It Had to Be Reborn</em>. Berlin: Springer.","url":null},{"text":"Freeth, T. ve ark. (2006). Decoding the ancient Greek astronomical calculator known as the Antikythera Mechanism. <em>Nature</em>, 444, 587–591.","url":"https://doi.org/10.1038/nature05357"},{"text":"Herodotos. <em>Tarih</em>, I. kitap, 74. bölüm.","url":null}]$kb$::jsonb, $kb$/art/kapak-antik-bilim.svg$kb$, $kb$Kâğıt zemin üzerinde iç içe geçmiş bronz dişliler, ince ışınsal çizgiler ve armiller küre halkaları.$kb$, $kb$Levha V — Antikythera düzeneğinden esinlenen dişli kompozisyonu.$kb$, (select id from public.categories where slug = $kb$tarih$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-10-31T06:00:00.000Z$kb$, false, false, true, null, $kb$Bilim Antik Çağ'da nasıl doğdu? Mezopotamya'nın mirası, Milet'teki kırılma, İskenderiye'nin altın çağı ve Antikythera düzeneği.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$bilim-tarihi$kb$, $kb$antik-yunan$kb$, $kb$iskenderiye$kb$, $kb$milet$kb$) where a.slug = $kb$antik-cagda-bilimin-dogusu$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$e3235e96-243a-5468-a996-f8cf51a51ff5$kb$, $kb$kuantum-fizigi-gercekligi-nasil-degistirdi$kb$, $kb$Kuantum Fiziği Gerçekliği Nasıl Değiştirdi?$kb$, $kb$Bir elektron aynı anda iki yarıktan geçebilir mi? Ölçmeden önce bir parçacığın özellikleri var mıdır? Yüzyıllık kuantum kuramının sağduyumuzu nasıl alt üst ettiğine bakıyoruz.$kb$, $kb$<p>Yirminci yüzyılın başında fizikçiler, doğanın büyük bölümünü anladıklarını düşünüyordu. Newton'un mekaniği gezegenleri, Maxwell'in denklemleri ışığı, termodinamik ise ısıyı açıklıyordu. Geriye yalnızca birkaç küçük pürüz kalmıştı. O pürüzlerden biri, fiziğin ve belki de felsefenin tarihindeki en köklü dönüşümü başlatacaktı.</p>
<h2>Kuantumun doğduğu yer</h2>
<p>1900'de Max Planck, ısıtılan cisimlerin yaydığı ışığın renk dağılımını açıklamak için çaresiz bir varsayımda bulundu: Enerji sürekli değil, belirli paketler, yani <strong>kuantumlar</strong> hâlinde salınıyordu. Planck bunu bir hesap hilesi olarak görüyordu. 1905'te Albert Einstein ise ışığın kendisinin de bu tür paketlerden oluştuğunu öne sürerek fotoelektrik olayını açıkladı; 1921 Nobel Ödülü'nü görelilik için değil, bu çalışma için alacaktı.</p>
<p>Ardından gelen yirmi beş yıl, bilim tarihinin en yoğun dönemlerinden biri oldu. Niels Bohr atomun kararlı yörüngelerini önerdi (1913), Louis de Broglie maddenin de dalga gibi davranabileceğini ileri sürdü (1924), Werner Heisenberg ve Erwin Schrödinger birbirinden farklı görünen ama eşdeğer olduğu anlaşılan iki matematiksel formülasyon geliştirdi (1925–1926). Max Born ise Schrödinger'in dalga fonksiyonunun bir parçacığın nerede <em>bulunabileceğinin olasılığını</em> verdiğini gösterdi.</p>
<h2>Tek bir elektron, iki yarık</h2>
<p>Kuantum fiziğinin tuhaflığını en iyi özetleyen deney, çift yarık deneyidir. Bir duvarda yan yana iki yarık açın ve arkasına bir ekran koyun. Işık gönderdiğinizde ekranda, iki dalganın birbirini güçlendirdiği ve sönümlediği bölgelerden oluşan açık-koyu şeritler, yani bir <strong>girişim deseni</strong> görürsünüz.</p>
<p>Asıl şaşırtıcı olan, aynı deneyin elektronlarla ve tek tek yapıldığında da işe yaramasıdır. 1989'da Akira Tonomura ve ekibi, elektronları birer birer göndererek ekrana düşüşlerini kaydetti.<sup data-fn="1">1</sup> Her elektron ekranda tek bir nokta olarak beliriyordu; ama binlerce nokta biriktikçe girişim deseni ortaya çıkıyordu. Her elektron, sanki iki yarıktan da geçmiş gibi kendi kendisiyle girişim yapıyordu. Elektronun hangi yarıktan geçtiğini ölçmeye çalıştığınızda ise desen kayboluyordu.</p>
<aside data-callout="tanim"><p><strong>Süperpozisyon</strong></p><p>Bir kuantum sisteminin, ölçülmeden önce birden fazla olası durumun bir birleşimi olarak betimlenmesi. Ölçüm yapıldığında bu olasılıklardan yalnızca biri gözlenir. Süperpozisyonun "gerçekte" neye karşılık geldiği, kuantum yorumları arasındaki tartışmanın ta kendisidir.</p>
</aside><h2>"Tanrı zar atmaz" mı?</h2>
<p>Einstein, kuantum mekaniğinin olasılıksal yapısını hiçbir zaman benimsemedi. 1935'te Boris Podolsky ve Nathan Rosen ile birlikte yayımladığı ünlü makalede, kuramın eksik olduğunu göstermeye çalıştı.<sup data-fn="2">2</sup> Birbirleriyle etkileşmiş iki parçacık birbirinden çok uzaklaştırılsa bile, birinin ölçümü diğeri hakkında anında bilgi veriyordu. Einstein'a göre ya parçacıkların özellikleri baştan belirlenmişti ve kuram bunu göremiyordu ya da doğada, daha sonraki bir mektubunda "uzaktan ürkütücü etki" diye alay edeceği bir şey vardı.</p>
<p>Bu tartışma otuz yıl boyunca felsefi bir anlaşmazlık olarak kaldı. Ta ki 1964'te İrlandalı fizikçi John Bell, sorunun deneyle sınanabileceğini gösterene kadar.<sup data-fn="3">3</sup> Bell, parçacıkların özellikleri baştan belirlenmişse ve hiçbir etki ışıktan hızlı yayılamıyorsa, ölçüm sonuçları arasındaki ilişkilerin belirli bir sınırı aşamayacağını kanıtladı. Kuantum mekaniği ise bu sınırın aşılacağını öngörüyordu.</p>
<aside data-callout="bilgi"><p><strong>Bell testleri ne gösterdi?</strong></p><p>1970'lerden itibaren John Clauser, 1980'lerde Alain Aspect ve 1990'lardan itibaren Anton Zeilinger'in ekipleri, giderek daha titiz deneylerle Bell sınırının aşıldığını gösterdi. 2015'te birbirinden bağımsız üç ekip, deneylerin olası "açık kapılarını" aynı anda kapatan testler yayımladı.<sup data-fn="4">4</sup> Üç fizikçi, bu çalışmalar nedeniyle 2022 Nobel Fizik Ödülü'nü paylaştı.</p>
</aside><p>Sonuç açıktı: Doğa, Einstein'ın hayal ettiği gibi davranmıyordu. Ya parçacıkların ölçümden önce belirli özellikleri yoktu ya da evren, bizim "yerellik" sezgimizi ihlal eden bir biçimde birbirine bağlıydı.</p>
<h2>Yorumlar tartışması</h2>
<p>Kuantum mekaniğinin matematiği yüz yıldır kusursuz biçimde çalışıyor. Tartışma, bu matematiğin gerçeklik hakkında ne söylediği üzerinedir.</p>
<table>
<thead>
<tr>
<th>Yorum</th>
<th>Temel fikir</th>
<th>Ölçüm sırasında ne olur?</th>
</tr>
</thead>
<tbody><tr>
<td>Kopenhag yorumu</td>
<td>Kuram, gözlemlenebilir sonuçları öngörmenin aracıdır</td>
<td>Dalga fonksiyonu "çöker"</td>
</tr>
<tr>
<td>Çok dünyalar (Everett, 1957)</td>
<td>Dalga fonksiyonu tek gerçekliktir, hiç çökmez</td>
<td>Evren dallara ayrılır</td>
</tr>
<tr>
<td>Pilot dalga (Bohm, 1952)</td>
<td>Parçacıkların hep belirli konumları vardır</td>
<td>Gizli değişkenler yerel değildir</td>
</tr>
<tr>
<td>Nesnel çöküş (GRW, 1986)</td>
<td>Çöküş fiziksel ve kendiliğinden bir süreçtir</td>
<td>Büyük sistemlerde çöküş hızlanır</td>
</tr>
<tr>
<td>QBism</td>
<td>Dalga fonksiyonu gözlemcinin inanç derecesidir</td>
<td>Gözlemcinin bilgisi güncellenir</td>
</tr>
</tbody></table>
<p>Wojciech Zurek gibi fizikçilerin geliştirdiği <strong>eşevresizlik</strong> (dekoherans) kuramı, büyük nesnelerin neden süperpozisyonda görünmediğini büyük ölçüde açıkladı: Çevreyle etkileşim, kuantum girişimini neredeyse anında bastırır.<sup data-fn="5">5</sup> Ama eşevresizlik, gözlenen sonuçlardan <em>hangisinin</em> neden gerçekleştiğini açıklamaz. Ölçüm problemi hâlâ açıktır.</p>
<h2>Gündelik hayatımızdaki kuantum</h2>
<p>Bu tartışmalar soyut görünebilir, ama kuantum mekaniği modern dünyanın görünmez altyapısıdır. Bilgisayarlarımızdaki transistörler, market kasalarında barkod okuyan lazerler, hastanelerdeki manyetik rezonans cihazları, GPS'in dayandığı atom saatleri ve ekranlarımızı aydınlatan LED'ler, kuantum kuramı olmadan tasarlanamazdı. Bugün aynı ilkeler, kuantum bilgisayarlar ve dinlenmesi fiziksel olarak tespit edilebilen iletişim sistemleri gibi yeni teknolojilere de kapı açıyor.</p>
<h2>Gerçeklik hakkında ne öğrendik?</h2>
<p>Richard Feynman, 1964'te verdiği konferanslarda kimsenin kuantum mekaniğini anlamadığını rahatlıkla söyleyebileceğini belirtmişti.<sup data-fn="6">6</sup> Bu bir alçakgönüllülük gösterisi değil, dürüst bir tespitti. Kuantum fiziği bize, doğanın sağduyumuzun ölçeğine göre biçimlenmek zorunda olmadığını öğretti.</p>
<p>Belki de kuantum devriminin en derin dersi şudur: "Gerçeklik nedir?" sorusu, laboratuvarda sorulabilen bir soruya dönüştü. Bell'den önce bu bir felsefe tartışmasıydı; Bell'den sonra bir ölçüm meselesi oldu. Gerçekliğin neye benzediğini hâlâ bilmiyoruz; ama neye benzemediğini artık deneylerle biliyoruz.</p>$kb$, $kb$[{"n":1,"text":"Tonomura ve ark. (1989). Benzer deneyler daha önce Pier Giorgio Merli ve meslektaşlarınca da (1976) yapılmıştır."},{"n":2,"text":"Einstein, Podolsky ve Rosen (1935)."},{"n":3,"text":"Bell (1964)."},{"n":4,"text":"Hensen ve ark. (2015). Aynı yıl Viyana ve Boulder'daki (NIST) ekipler de fotonlarla benzer sonuçlar yayımladı."},{"n":5,"text":"Zurek (2003)."},{"n":6,"text":"Feynman (1965). Konferanslar 1964'te Cornell Üniversitesi'nde verilmiş, ertesi yıl kitap olarak yayımlanmıştır."}]$kb$::jsonb, $kb$[{"text":"Einstein, A., Podolsky, B. ve Rosen, N. (1935). Can quantum-mechanical description of physical reality be considered complete? <em>Physical Review</em>, 47, 777–780.","url":"https://doi.org/10.1103/PhysRev.47.777"},{"text":"Bell, J. S. (1964). On the Einstein Podolsky Rosen paradox. <em>Physics Physique Fizika</em>, 1(3), 195–200.","url":"https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195"},{"text":"Tonomura, A., Endo, J., Matsuda, T., Kawasaki, T. ve Ezawa, H. (1989). Demonstration of single-electron buildup of an interference pattern. <em>American Journal of Physics</em>, 57(2), 117–120.","url":"https://doi.org/10.1119/1.16104"},{"text":"Hensen, B. ve ark. (2015). Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres. <em>Nature</em>, 526, 682–686.","url":"https://doi.org/10.1038/nature15759"},{"text":"Everett, H. (1957). \"Relative state\" formulation of quantum mechanics. <em>Reviews of Modern Physics</em>, 29(3), 454–462.","url":"https://doi.org/10.1103/RevModPhys.29.454"},{"text":"Zurek, W. H. (2003). Decoherence, einselection, and the quantum origins of the classical. <em>Reviews of Modern Physics</em>, 75(3), 715–775.","url":"https://doi.org/10.1103/RevModPhys.75.715"},{"text":"Feynman, R. P. (1965). <em>The Character of Physical Law</em>. Londra: BBC.","url":null},{"text":"Nobel Prize Outreach (2022). The Nobel Prize in Physics 2022: Aspect, Clauser, Zeilinger.","url":"https://www.nobelprize.org/prizes/physics/2022/summary/"}]$kb$::jsonb, $kb$/art/kapak-kuantum.svg$kb$, $kb$Lacivert zemin üzerinde, iki yarıktan çıkan ve birbirini kesen dairesel dalga cepheleri ile sağda açık ve koyu girişim şeritleri.$kb$, $kb$Levha VI — Çift yarık deneyi: iki dalga cephesinin üst üste binmesiyle oluşan girişim deseni.$kb$, (select id from public.categories where slug = $kb$bilim$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-28T06:00:00.000Z$kb$, false, false, true, null, $kb$Kuantum fiziği gerçeklik anlayışımızı nasıl değiştirdi? Çift yarık deneyi, EPR, Bell testleri, 2022 Nobel'i ve kuantum yorumları.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$kuantum$kb$, $kb$fizik-felsefesi$kb$, $kb$bell-esitsizligi$kb$, $kb$bilim-tarihi$kb$) where a.slug = $kb$kuantum-fizigi-gercekligi-nasil-degistirdi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$80fae688-f1b3-5b01-b6ea-78f7024fad94$kb$, $kb$insanlik-neden-mitlere-ihtiyac-duydu$kb$, $kb$İnsanlık Neden Mitlere İhtiyaç Duydu?$kb$, $kb$Mitler yalnızca eski insanların "yanlış" açıklamaları mıydı, yoksa toplulukları bir arada tutan anlam haritaları mı? Durkheim'dan bilişsel bilime, hikâye anlatan türün sırrına bakıyoruz.$kb$, $kb$<p>Gündelik dilde "mit" sözcüğü çoğu zaman "yanlış inanç" anlamında kullanılır: "Beynimizin yalnızca yüzde onunu kullandığımız bir mittir." Oysa insanlık tarihinin büyük bölümünde mitler, yanlış bilgiler değil, dünyanın nasıl kurulduğunu, insanın nereden geldiğini ve nasıl yaşaması gerektiğini anlatan kutsal hikâyelerdi. Her toplumun, her çağın kendi mitleri oldu. Bu evrensellik, kendi başına bir soru sorar: İnsan neden hikâye anlatmadan edemez?</p>
<h2>Mit nedir, ne değildir?</h2>
<p>Yunancada <em>mythos</em> başlangıçta yalnızca "söz" ya da "anlatı" demekti. Zamanla, akıl yürütmeye dayalı açıklama anlamındaki <em>logos</em> ile karşıtlık içinde düşünülmeye başlandı. Bu ayrım, mitin "ilkel bilim" olduğu, bilim geliştikçe ortadan kalkacağı yönündeki on dokuzuncu yüzyıl görüşüne zemin hazırladı.</p>
<p>Yirminci yüzyıl antropolojisi bu görüşü büyük ölçüde terk etti. Mitler, gök gürültüsünü ya da mevsimleri açıklamaya çalışan başarısız kuramlar olmaktan çok daha fazlasıydı. Bir topluluğun kim olduğunu, neye değer verdiğini, kime karşı ne borçlu olduğunu da anlatıyorlardı.</p>
<h2>Toplumun aynası</h2>
<p>Fransız sosyolog Émile Durkheim, 1912'de yayımladığı <em>Dinsel Yaşamın İlkel Biçimleri</em>'nde bu fikri radikal bir sonuca taşıdı.<sup data-fn="1">1</sup> Avustralya yerli topluluklarının totem inançlarını inceleyen Durkheim'a göre insanların kutsal saydığı şey, aslında toplumun kendisiydi. Toplu ritüellerde yaşanan coşku, bireylerin kendilerinden büyük bir şeyin parçası olduğunu hissetmesini sağlıyordu. Durkheim bu duyguya "kolektif coşku" adını verdi.</p>
<p>Polonya asıllı antropolog Bronisław Malinowski ise Pasifik'teki Trobriand Adaları'nda yıllarca sürdürdüğü saha çalışmasından sonra mitlerin pratik işlevine dikkat çekti.<sup data-fn="2">2</sup> Ona göre mit, bir toplumun kurumlarının meşruiyet belgesiydi: Toprakların kime ait olduğunu, hangi klanın hangi ayrıcalıkları taşıdığını, ritüellerin neden öyle yapılması gerektiğini, "ilk zamanlarda" olan olaylara dayandırarak açıklıyordu.</p>
<h2>Zihnin gizli dilbilgisi</h2>
<p>Claude Lévi-Strauss, mitlere bambaşka bir açıdan baktı.<sup data-fn="3">3</sup> Yüzlerce farklı kültürün mitlerini karşılaştırdığında, yüzeydeki çeşitliliğin altında ortak bir yapı gördü: Mitler, yaşam ile ölüm, doğa ile kültür, çiğ ile pişmiş gibi karşıtlıklar etrafında örgütleniyor ve bu karşıtlıklar arasında aracılık eden figürler üretiyordu. Ona göre mit, insan zihninin çözülemeyen çelişkileri düşünülebilir kılma biçimiydi.</p>
<p>Romanyalı din tarihçisi Mircea Eliade ise mitlerin zamanla kurduğu ilişkiye odaklandı.<sup data-fn="4">4</sup> Geleneksel toplumlarda ritüeller, dünyanın yaratıldığı o ilk, kutsal zamanı yeniden canlandırıyordu. Yeni yıl kutlamaları, evrenin düzeninin yenilendiği bir tekrardı. Eliade'ye göre bu "bengi dönüş", tarihin dehşetine karşı insanın kurduğu bir sığınaktı.</p>
<table>
<thead>
<tr>
<th>Kuramcı</th>
<th>Eserinin yılı</th>
<th>Mitin temel işlevi</th>
</tr>
</thead>
<tbody><tr>
<td>Émile Durkheim</td>
<td>1912</td>
<td>Toplumsal bağı kutsallaştırmak</td>
</tr>
<tr>
<td>Bronisław Malinowski</td>
<td>1926</td>
<td>Kurumlara meşruiyet kazandırmak</td>
</tr>
<tr>
<td>Mircea Eliade</td>
<td>1949</td>
<td>Kutsal zamanı yenilemek</td>
</tr>
<tr>
<td>Joseph Campbell</td>
<td>1949</td>
<td>Bireysel dönüşümün evrensel haritasını sunmak</td>
</tr>
<tr>
<td>Claude Lévi-Strauss</td>
<td>1955</td>
<td>Çelişkileri düşünülebilir kılmak</td>
</tr>
<tr>
<td>Roland Barthes</td>
<td>1957</td>
<td>Tarihsel olanı "doğal" göstermek</td>
</tr>
</tbody></table>
<h2>Kahramanın yolculuğu</h2>
<p>Amerikalı yazar Joseph Campbell, 1949'da yayımladığı <em>Bin Yüzlü Kahraman</em>'da dünyanın dört bir yanındaki kahraman anlatılarında ortak bir şema gördüğünü öne sürdü: Kahraman sıradan dünyadan ayrılır, sınavlardan geçer, bir dönüşüm yaşar ve kazandığı bilgelikle topluluğuna döner.<sup data-fn="5">5</sup> Bu "tek mit" fikri Hollywood senaristlerini derinden etkiledi. Akademik çevrelerde ise, farklılıkları görmezden gelip benzerlikleri abarttığı gerekçesiyle ciddi biçimde eleştirildi.</p>
<h2>Bilişsel bilimin cevabı</h2>
<p>Son otuz yılda bilişsel bilimciler soruyu farklı sordu: Bazı hikâyeler neden kuşaktan kuşağa aktarılırken diğerleri unutulur? Antropolog Pascal Boyer'e göre kalıcı olan dinsel ve mitolojik kavramların çoğu "asgari düzeyde sezgi karşıtıdır": Gündelik beklentilerimizi büyük ölçüde karşılar, ama bir iki noktada onları çarpıcı biçimde ihlal eder.<sup data-fn="6">6</sup> Konuşan bir ağaç ya da görünmez ama düşünen bir varlık, hem anlaşılır hem de akılda kalıcıdır.</p>
<p>2017'de yayımlanan bir çalışma ise soruya evrimsel bir boyut ekledi.<sup data-fn="7">7</sup> Filipinler'deki Agta avcı-toplayıcıları arasında yapılan araştırmada, toplulukların anlattığı hikâyelerin büyük ölçüde iş birliği, eşitlik ve paylaşım gibi normları işlediği görüldü. İyi hikâye anlatıcılarının bulunduğu kamplarda iş birliği daha yüksekti; anlatıcıların kendileri de daha çok tercih edilen sosyal partnerlerdi. Araştırmacılara göre hikâye anlatmanın uyumsal işlevlerinden biri, iş birliğini örgütlemek olabilirdi.</p>
<aside data-callout="bilgi"><p><strong>Anadolu'nun ve bozkırın anlatıları</strong></p><p>Mezopotamya'nın <em>Gılgamış Destanı</em>, ölümsüzlük arayışının ve dostluğun bilinen en eski edebi anlatılarından biridir. Türk sözlü geleneğinde ise <em>Oğuz Kağan Destanı</em> ve <em>Ergenekon</em> anlatısı, bir topluluğun kökenini ve dağılıp yeniden bir araya gelişini anlatan kurucu hikâyeler olarak kuşaktan kuşağa aktarıldı. Göbeklitepe'deki hayvan kabartmaları ise, sözcükleri bize ulaşmamış olsa da, çok daha eski bir simgesel dünyanın varlığına işaret eder.</p>
</aside><h2>Modern dünyada mit</h2>
<p>Mitler ortadan kalkmadı; biçim değiştirdi. Fransız göstergebilimci Roland Barthes, 1957'de yayımladığı <em>Çağdaş Söylenler</em>'de güreş gösterilerinden deterjan reklamlarına kadar gündelik hayatın imgelerini inceledi.<sup data-fn="8">8</sup> Ona göre modern mit, tarihsel ve toplumsal olarak kurulmuş olanı "doğal" ve "kendiliğinden" gibi gösteren bir anlam üretme biçimiydi. Ulusal anlatılar, marka hikâyeleri, internet efsaneleri ve kahraman girişimci öyküleri, bu anlamda çağımızın mitleridir.</p>
<p>Belki de soruyu tersinden sormak gerekir: Mitlere neden ihtiyaç duymayalım? İnsan, yalnızca olguların değil, anlamların da içinde yaşayan bir türdür. Mitlerin gücü, doğru ya da yanlış olmalarından çok, bir topluluğa ortak bir dünya sunabilmelerinden gelir. Eleştirel düşünce, mitleri yok etmekten çok, onları fark etmemizi ve hangilerinin bize hizmet ettiğini, hangilerinin bizi yönettiğini sorgulamamızı sağlar.</p>$kb$, $kb$[{"n":1,"text":"Durkheim (1912)."},{"n":2,"text":"Malinowski (1926)."},{"n":3,"text":"Lévi-Strauss (1955)."},{"n":4,"text":"Eliade (1949)."},{"n":5,"text":"Campbell (1949)."},{"n":6,"text":"Boyer (2001)."},{"n":7,"text":"Smith ve ark. (2017)."},{"n":8,"text":"Barthes (1957). Kitap Türkçede <em>Çağdaş Söylenler</em> adıyla yayımlanmıştır."}]$kb$::jsonb, $kb$[{"text":"Durkheim, É. (1912). <em>Les formes élémentaires de la vie religieuse</em>. Paris: Alcan.","url":null},{"text":"Malinowski, B. (1926). <em>Myth in Primitive Psychology</em>. Londra: Kegan Paul.","url":null},{"text":"Lévi-Strauss, C. (1955). The structural study of myth. <em>The Journal of American Folklore</em>, 68(270), 428–444.","url":"https://doi.org/10.2307/536768"},{"text":"Eliade, M. (1949). <em>Le mythe de l'éternel retour</em>. Paris: Gallimard.","url":null},{"text":"Campbell, J. (1949). <em>The Hero with a Thousand Faces</em>. New York: Pantheon Books.","url":null},{"text":"Barthes, R. (1957). <em>Mythologies</em>. Paris: Seuil.","url":null},{"text":"Boyer, P. (2001). <em>Religion Explained: The Evolutionary Origins of Religious Thought</em>. New York: Basic Books.","url":null},{"text":"Smith, D. ve ark. (2017). Cooperation and the evolution of hunter-gatherer storytelling. <em>Nature Communications</em>, 8, 1853.","url":"https://doi.org/10.1038/s41467-017-02036-8"}]$kb$::jsonb, $kb$/art/kapak-mitler.svg$kb$, $kb$Kâğıt zemin üzerinde, dairesel bir dünya haritası: iç içe halkalar, merkezdeki küçük daireler ve çemberin dışına taşan üçgenler.$kb$, $kb$Levha VII — Babil Dünya Haritası'ndan esinlenen kozmik düzen şeması: okyanus halkası ve ötesindeki uzak ülkeler.$kb$, (select id from public.categories where slug = $kb$sosyoloji$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-19T06:00:00.000Z$kb$, false, false, true, null, $kb$İnsanlar neden mitlere ihtiyaç duydu? Durkheim, Malinowski, Lévi-Strauss, Eliade ve bilişsel bilim ışığında mitlerin toplumsal ve zihinsel işlevleri.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$mitoloji$kb$, $kb$antropoloji$kb$, $kb$din-sosyolojisi$kb$, $kb$anlati$kb$) where a.slug = $kb$insanlik-neden-mitlere-ihtiyac-duydu$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$08dc8a53-7024-5c5b-abae-ef74677a2cf1$kb$, $kb$kara-deliklerin-ardinda-ne-var$kb$, $kb$Kara Deliklerin Ardında Ne Var?$kb$, $kb$Işığın bile kaçamadığı bölgeler artık yalnızca kuram değil: Onları duyuyor, fotoğraflıyor, yörüngelerini ölçüyoruz. Ama olay ufkunun ardında ne olduğu, fiziğin en derin sorusu olmaya devam ediyor.$kb$, $kb$<p>1783'te İngiliz din adamı ve doğa filozofu John Michell, Newton'un kütleçekim yasası ve ışığın parçacıklardan oluştuğu varsayımıyla ilginç bir hesap yaptı: Yeterince büyük ve yoğun bir yıldızın yüzeyinden çıkan ışık, geri çekilir ve asla uzaklaşamazdı. Böyle "karanlık yıldızlar" evrende var olabilir, ama onları hiçbir zaman göremezdik. Michell'in sezgisi, yüz otuz yılı aşkın bir süre sonra çok daha tuhaf bir biçimde geri dönecekti.</p>
<h2>Karanlık yıldızlardan kara deliklere</h2>
<p>Einstein genel görelilik kuramını 1915'te yayımladığında, kütleçekimi artık bir kuvvet değil, uzay-zamanın eğriliğiydi. Kuramın denklemlerinin ilk tam çözümünü, Birinci Dünya Savaşı'nda cephede görev yapan Alman astronom Karl Schwarzschild buldu.<sup data-fn="1">1</sup> Çözüm, küresel bir kütlenin çevresindeki uzay-zamanı betimliyordu ve belirli bir yarıçapta tuhaf bir şey oluyordu: Denklemler orada sanki anlamını yitiriyordu.</p>
<p>Uzun süre bu yarıçapın matematiksel bir garabet olduğu düşünüldü. 1939'da J. Robert Oppenheimer ve Hartland Snyder, yeterince büyük bir yıldızın kendi kütleçekimi altında sınırsızca çökebileceğini gösterdi.<sup data-fn="2">2</sup> "Kara delik" adı ise ancak 1960'ların sonunda, John Wheeler'ın konuşmalarıyla yaygınlaştı.</p>
<h2>Olay ufku: Geri dönüşü olmayan sınır</h2>
<p>Bir kara deliğin tanımlayıcı özelliği, <strong>olay ufku</strong> adı verilen sınırdır. Bu sınırın içine giren hiçbir şey, ışık dahil, dışarı çıkamaz. Olay ufku bir yüzey ya da duvar değildir; oradan geçen bir astronot, en azından büyük kara deliklerde, özel bir şey hissetmeyebilir. Ama dışarıdaki bir gözlemci için, ufka yaklaşan astronotun saati giderek yavaşlar ve ışığı kırmızıya kayarak söner.</p>
<aside data-callout="bilgi"><p><strong>Schwarzschild yarıçapı</strong></p><p>Dönmeyen bir kara deliğin olay ufkunun yarıçapı, kütlesiyle doğru orantılıdır: r = 2GM/c². Güneş kara deliğe dönüşecek kadar sıkıştırılabilseydi, yarıçapı yaklaşık 3 kilometre olurdu. Aynı işlem Dünya için yapılsaydı, gezegenimizin olay ufku yaklaşık 9 milimetre yarıçaplı, yani kabaca bir fındık büyüklüğünde olurdu.</p>
</aside><p>İlginç bir sonuç: Küçük kara deliklerin yakınındaki kütleçekim farkları, bir cismi boylamasına çekip uzatacak kadar şiddetlidir; fizikçiler buna "spagettileşme" der. Milyarlarca güneş kütlesindeki dev kara deliklerde ise olay ufkunda bu etkiler çok daha zayıftır.</p>
<h2>Kara delikleri görmek</h2>
<p>Işık yaymayan bir şeyi nasıl görebiliriz? Cevap: Çevresine yaptığı etkiyle. 1970'lerin başında X-ışını gözlemleri, Kuğu takımyıldızındaki Cygnus X-1 sisteminde görünmez ama son derece kütleli bir yoldaşın varlığını ortaya koydu.</p>
<p>Samanyolu'nun merkezinde ise Reinhard Genzel ve Andrea Ghez'in ekipleri, onlarca yıl boyunca merkeze yakın yıldızların yörüngelerini izledi. Bu yıldızlar, yaklaşık dört milyon Güneş kütlesindeki görünmez bir nesnenin çevresinde dönüyordu. İki araştırmacı, 2020 Nobel Fizik Ödülü'nü kara deliklerin oluşumunun genel göreliliğin sağlam bir öngörüsü olduğunu gösteren Roger Penrose ile paylaştı.<sup data-fn="3">3</sup></p>
<p>2015'te ise kara delikler ilk kez "duyuldu". LIGO dedektörleri, 1,3 milyar ışık yılı uzaklıkta birleşen iki kara deliğin uzay-zamanda yarattığı kütleçekim dalgalarını kaydetti.<sup data-fn="4">4</sup> 2019'da Olay Ufku Teleskobu, M87 gökadasının merkezindeki 6,5 milyar Güneş kütlesindeki kara deliğin gölgesini fotoğrafladı; 2022'de de Samanyolu'nun merkezindeki Sagittarius A*'nın görüntüsü yayımlandı.<sup data-fn="5">5</sup></p>
<table>
<thead>
<tr>
<th>Tür</th>
<th>Tipik kütle</th>
<th>Örnek</th>
</tr>
</thead>
<tbody><tr>
<td>Yıldızsal kara delik</td>
<td>5–100 Güneş kütlesi</td>
<td>Cygnus X-1</td>
</tr>
<tr>
<td>Orta kütleli kara delik</td>
<td>100–100.000 Güneş kütlesi</td>
<td>Adaylar tartışmalı</td>
</tr>
<tr>
<td>Süper kütleli kara delik</td>
<td>Milyonlarca – milyarlarca Güneş kütlesi</td>
<td>Sagittarius A*, M87*</td>
</tr>
</tbody></table>
<h2>İçeride ne var?</h2>
<p>İşte cevabın "bilmiyoruz" olduğu yer. Genel görelilik, olay ufkunun içinde maddenin sonsuz yoğunluktaki bir <strong>tekilliğe</strong> doğru kaçınılmaz biçimde çöktüğünü söyler. Penrose'un 1965'te kanıtladığı teorem, belirli koşullar altında tekilliklerin kaçınılmaz olduğunu gösterdi.<sup data-fn="6">6</sup> Ama tıpkı Büyük Patlama'da olduğu gibi, tekillik büyük olasılıkla doğada gerçekten var olan bir nokta değil, kuramın susmaya başladığı yerdir. Orada ne olduğunu söyleyebilmek için kütleçekimini kuantum mekaniğiyle birleştiren bir kurama ihtiyacımız var.</p>
<p>Dönen kara delikler daha da karmaşık bir iç yapıya sahiptir. Kuramın bazı çözümleri, uzay-zamanın farklı bölgelerini birbirine bağlayan "solucan delikleri"ne izin verir. Ancak bu yapıların içinden geçilebilir olmadığı, matematiksel olarak var olsalar bile fiziksel olarak kararsız oldukları düşünülüyor. Kara deliklerin içinde yeni evrenlerin doğduğunu öne süren spekülatif kuramlar da var; şimdilik bunların hiçbiri gözlemle sınanabilir değil.</p>
<h2>Buharlaşan kara delikler ve kaybolan bilgi</h2>
<p>1974'te Stephen Hawking, kuantum etkileri hesaba katıldığında kara deliklerin tamamen kara olmadığını gösterdi.<sup data-fn="7">7</sup> Olay ufkunun hemen dışında gerçekleşen kuantum süreçleri nedeniyle kara delikler çok zayıf bir ışıma yayar ve son derece yavaş biçimde buharlaşır. Güneş kütlesinde bir kara deliğin sıcaklığı yaklaşık 60 nanokelvindir, yani mutlak sıfıra derecenin milyonda birinden bile daha yakındır; tamamen buharlaşması için gereken süre ise evrenin bugünkü yaşının sayısız katıdır.</p>
<p>Bu keşif, fiziğin en ünlü bilmecelerinden birini doğurdu. Kuantum mekaniğine göre bilgi asla tamamen yok olamaz. Peki, bir kara deliğe düşen bir kitabın bilgisi, kara delik buharlaşınca nereye gider? Jacob Bekenstein'ın daha önce gösterdiği gibi bir kara deliğin entropisi hacmiyle değil, olay ufkunun alanıyla orantılıydı.<sup data-fn="8">8</sup> Bu tuhaf gözlem, evrendeki bilginin bir anlamda sınır yüzeylerine kodlanmış olabileceğini öne süren "holografik ilke"ye ilham verdi. Son yıllarda yapılan kuramsal çalışmalar, bilginin buharlaşma sürecinde dışarı sızabileceğine dair güçlü ipuçları sundu; ama sorun henüz tam olarak çözülmüş değil.</p>
<p>Kara delikler bize bir şey öğretti: Evrenin en karanlık nesneleri, fiziğin temel sorularını aydınlatan laboratuvarlardır. Olay ufkunun ardında ne olduğunu bilmiyoruz; ama o ufka bakarak, uzay, zaman ve bilginin doğası hakkında her yıl biraz daha fazlasını öğreniyoruz.</p>$kb$, $kb$[{"n":1,"text":"Schwarzschild (1916). Schwarzschild, çözümü yayımladıktan birkaç ay sonra cephede yakalandığı bir hastalık nedeniyle hayatını kaybetti."},{"n":2,"text":"Oppenheimer ve Snyder (1939)."},{"n":3,"text":"The Nobel Prize in Physics 2020, nobelprize.org."},{"n":4,"text":"Abbott ve ark. (2016). Sinyal 14 Eylül 2015'te kaydedilmiş, 2016'da duyurulmuştur. Çalışma 2017 Nobel Fizik Ödülü'ne konu oldu."},{"n":5,"text":"Event Horizon Telescope İş Birliği (2019, 2022)."},{"n":6,"text":"Penrose (1965)."},{"n":7,"text":"Hawking (1974)."},{"n":8,"text":"Bekenstein (1973)."}]$kb$::jsonb, $kb$[{"text":"Schwarzschild, K. (1916). Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie. <em>Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften</em>, 189–196.","url":null},{"text":"Oppenheimer, J. R. ve Snyder, H. (1939). On continued gravitational contraction. <em>Physical Review</em>, 56, 455–459.","url":"https://doi.org/10.1103/PhysRev.56.455"},{"text":"Penrose, R. (1965). Gravitational collapse and space-time singularities. <em>Physical Review Letters</em>, 14(3), 57–59.","url":"https://doi.org/10.1103/PhysRevLett.14.57"},{"text":"Bekenstein, J. D. (1973). Black holes and entropy. <em>Physical Review D</em>, 7(8), 2333–2346.","url":"https://doi.org/10.1103/PhysRevD.7.2333"},{"text":"Hawking, S. W. (1974). Black hole explosions? <em>Nature</em>, 248, 30–31.","url":"https://doi.org/10.1038/248030a0"},{"text":"Abbott, B. P. ve ark. (LIGO ve Virgo İş Birliği) (2016). Observation of gravitational waves from a binary black hole merger. <em>Physical Review Letters</em>, 116, 061102.","url":"https://doi.org/10.1103/PhysRevLett.116.061102"},{"text":"Event Horizon Telescope İş Birliği (2019). First M87 Event Horizon Telescope results. I. The shadow of the supermassive black hole. <em>The Astrophysical Journal Letters</em>, 875, L1.","url":"https://doi.org/10.3847/2041-8213/ab0ec7"},{"text":"Event Horizon Telescope İş Birliği (2022). First Sagittarius A* Event Horizon Telescope results. I. <em>The Astrophysical Journal Letters</em>, 930, L12.","url":"https://doi.org/10.3847/2041-8213/ac6674"}]$kb$::jsonb, $kb$/art/kapak-kara-delik.svg$kb$, $kb$Koyu lacivert zemin üzerinde parlak bronz bir halka, çevresinde eğilmiş ışık çizgileri ve uzak yıldızlar.$kb$, $kb$Levha VIII — Bir kara deliğin gölgesi ve çevresindeki foton halkası; arka plandaki ışık, kütleçekimiyle bükülüyor.$kb$, (select id from public.categories where slug = $kb$astronomi$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-17T06:00:00.000Z$kb$, false, false, true, null, $kb$Kara delikler nedir, nasıl gözlemlenir ve içlerinde ne vardır? Olay ufku, Hawking ışıması, bilgi paradoksu ve Olay Ufku Teleskobu görüntüleri.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$kara-delikler$kb$, $kb$kutlecekim$kb$, $kb$kozmoloji$kb$, $kb$hawking-isimasi$kb$) where a.slug = $kb$kara-deliklerin-ardinda-ne-var$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$0e07659b-edfa-5f9d-a0f3-f30bd4497188$kb$, $kb$ozgur-irade-bir-yanilsama-mi$kb$, $kb$Özgür İrade Bir Yanılsama mı?$kb$, $kb$Beynimiz kararlarımızı biz farkına varmadan mı veriyor? Libet'in ünlü deneyinden çağdaş felsefenin cevaplarına, özgürlük ve sorumluluk üzerine kırk yıllık tartışmanın bir haritası.$kb$, $kb$<p>Bu sabah kahve mi çay mı içeceğinize siz mi karar verdiniz? Soru basit görünür; çoğumuz cevabından eminizdir. Ama bu kararın, beyninizdeki nöronların fizik yasalarına uyan etkinliğinin sonucu olduğunu da kabul ederiz. O hâlde karar veren kimdi: siz mi, yoksa sizi oluşturan süreçler mi? Ve bu ikisi arasında gerçekten bir fark var mı?</p>
<h2>Laplace'ın cini</h2>
<p>1814'te Fransız matematikçi Pierre-Simon Laplace, ünlü bir düşünce deneyi önerdi.<sup data-fn="1">1</sup> Evrendeki bütün parçacıkların konumlarını ve onlara etki eden bütün kuvvetleri belirli bir anda bilen, bu verileri çözümleyebilecek kadar da güçlü bir zekâ düşünün. Böyle bir zekâ için belirsiz hiçbir şey kalmaz; gelecek de geçmiş gibi gözlerinin önünde olur.</p>
<p>Sonradan "Laplace'ın cini" olarak anılan bu imge, <strong>determinizm</strong>in en saf ifadesidir: Her olay, önceki olaylar ve doğa yasaları tarafından kesin olarak belirlenir. Eğer bu doğruysa, verdiğimiz her karar da evrenin başlangıcından beri belirlenmiş olmalıdır.</p>
<h2>Libet'in deneyi</h2>
<p>1983'te nörofizyolog Benjamin Libet, tartışmayı felsefe seminerlerinden laboratuvara taşıyan bir deney yayımladı.<sup data-fn="2">2</sup> Katılımcılardan, istedikleri bir anda bileklerini bükmelerini ve bunu yapma isteğini ilk hissettikleri anda, hızla dönen bir saat üzerindeki noktanın konumunu not etmelerini istedi. Bu sırada kafa derisinden beyin etkinliği kaydediliyordu.</p>
<p>Sonuç çarpıcıydı. Hareketten yaklaşık yarım saniye önce, "hazırlık potansiyeli" adı verilen yavaş bir elektriksel yükselme başlıyordu. Katılımcıların bilinçli olarak hareket etme isteğini fark ettiklerini bildirdikleri an ise hareketten yalnızca yaklaşık 0,2 saniye önceydi. Beyin, kişi farkına varmadan çok önce "karar vermiş" görünüyordu.</p>
<p>Libet'in kendisi bu sonuçtan özgür iradenin tamamen ortadan kalktığı sonucunu çıkarmadı. Bilincin, başlamış bir hareketi son anda durdurabileceğini, yani bir tür "veto" yetkisine sahip olabileceğini öne sürdü.</p>
<h2>Deneyin yeniden okunması</h2>
<p>Sonraki yıllarda Libet'in deneyi hem desteklendi hem de ciddi biçimde sorgulandı. 2008'de John-Dylan Haynes'in ekibi, beyin görüntüleme verileriyle basit bir seçimin sonucunu, kişi kararını bildirmeden birkaç saniye önce, şans düzeyinin biraz üzerinde bir doğrulukla tahmin edebildiğini gösterdi.<sup data-fn="3">3</sup></p>
<p>Ancak 2012'de Aaron Schurger ve meslektaşları, hazırlık potansiyelinin bir "karar" sinyali olmayabileceğini öne sürdü.<sup data-fn="4">4</sup> Onlara göre bu yükselme, beyindeki rastgele dalgalanmaların birikmesinin bir yansımasıydı; hareket, bu birikim bir eşiği aştığında gerçekleşiyordu. Ortalama alındığında, bu rastgele birikimler önceden başlayan bir hazırlık gibi görünüyordu.</p>
<p>2019'da yayımlanan bir başka çalışma, önemli bir ayrıma dikkat çekti.<sup data-fn="5">5</sup> Katılımcılar rastgele, önemsiz seçimler yaptığında hazırlık potansiyeli görülüyordu; ama gerçek sonuçları olan, üzerinde düşünülerek verilen kararlarda bu sinyal belirgin biçimde ortadan kalkıyordu. Bilekten bükme kararı, belki de hayatımızdaki önemli seçimlerin iyi bir modeli değildi.</p>
<h2>Felsefenin cevapları</h2>
<p>Deneyler ne gösterirse göstersin, asıl soru kavramsaldır: "Özgür irade" derken neyi kastediyoruz?</p>
<table>
<thead>
<tr>
<th>Görüş</th>
<th>Determinizm doğru mu?</th>
<th>Özgür irade mümkün mü?</th>
</tr>
</thead>
<tbody><tr>
<td>Sert determinizm</td>
<td>Evet</td>
<td>Hayır</td>
</tr>
<tr>
<td>Uyumculuk (bağdaşırcılık)</td>
<td>Olabilir</td>
<td>Evet: özgürlük, belirlenmişlikle çelişmez</td>
</tr>
<tr>
<td>Özgürlükçülük (liberteryenizm)</td>
<td>Hayır</td>
<td>Evet: gerçek alternatifler vardır</td>
</tr>
<tr>
<td>Sert uyumsuzculuk</td>
<td>Fark etmez</td>
<td>Hayır: ne belirlenmişlik ne rastlantı özgürlük sağlar</td>
</tr>
</tbody></table>
<p>Günümüz felsefecilerinin önemli bir kısmı <strong>uyumcu</strong>dur. Bu gelenek David Hume'a kadar uzanır: Özgürlük, eylemlerimizin nedensiz olması değil, dış zorlama olmadan kendi isteklerimizden kaynaklanmasıdır. Harry Frankfurt bu fikri ince bir ayrımla geliştirdi.<sup data-fn="6">6</sup> İnsanların yalnızca istekleri değil, isteklerine dair istekleri de vardır. Sigarayı bırakmak isteyen bir bağımlı, sigara içme isteğini istemez. Frankfurt'a göre özgür irade, eylemlerimizin, onaylamayı seçtiğimiz isteklerden kaynaklanmasıdır.</p>
<aside data-callout="tanim"><p><strong>Frankfurt senaryoları</strong></p><p>Frankfurt'un 1969'da önerdiği düşünce deneylerinde, bir kişinin başka türlü davranmasını engelleyecek gizli bir düzenek vardır; ama kişi zaten kendi isteğiyle o yönde davrandığı için düzenek hiç devreye girmez. Frankfurt'a göre bu kişi, başka türlü davranma imkânı olmasa da eyleminden sorumludur. Senaryolar, "başka türlü davranabilme" koşulunun ahlaki sorumluluk için zorunlu olup olmadığını tartışmaya açtı.</p>
</aside><h2>Rastlantı da özgürlük değildir</h2>
<p>Kuantum mekaniğinin doğaya gerçek bir belirsizlik soktuğu düşünülür. Bu, özgür iradeyi kurtarır mı? Pek çok düşünüre göre hayır. Kararlarımız beynimizdeki rastgele kuantum olaylarına bağlıysa, bu onları bizim kararlarımız yapmaz; zar atmak da özgürlük değildir. Derk Pereboom gibi sert uyumsuzcular tam da bu ikilemden hareket eder: Ne belirlenmiş ne de rastlantısal bir eylem, bizim ona "kaynaklık" etmemizi sağlayabilir.<sup data-fn="7">7</sup></p>
<h2>Sorumluluk olmadan yaşamak?</h2>
<p>Özgür irade tartışmasının asıl ağırlığı ahlak ve hukuk alanındadır. Bir suçluyu cezalandırmak, onun başka türlü davranabileceğini varsaymaz mı? İngiliz filozof Peter Strawson, 1962'de yayımladığı bir makalede soruyu tersine çevirdi.<sup data-fn="8">8</sup> Öfke, minnet, kırgınlık gibi "tepkisel tutumlar" insan ilişkilerinin vazgeçilmez bir parçasıydı ve metafizik bir kuramın bunları ortadan kaldırması ne mümkün ne de istenir bir şeydi.</p>
<p>Tartışma bugün de bütün canlılığıyla sürüyor. Nörobilimci Robert Sapolsky 2023'te yayımladığı kitabında, davranışlarımızın genlerden çocukluk deneyimlerine kadar sayısız etkenin ürünü olduğunu ve özgür iradeye yer kalmadığını savundu.<sup data-fn="9">9</sup> Aynı yıl genetikçi ve nörobilimci Kevin Mitchell ise evrimin, çevrelerine esnek ve amaçlı biçimde tepki veren organizmalar ürettiğini, özgür iradenin de bu kapasitenin insandaki en gelişmiş biçimi olduğunu öne sürdü.<sup data-fn="10">10</sup></p>
<p>Belki de en makul sonuç şudur: Bilim, özgür iradenin nasıl <em>çalıştığı</em> hakkında bize çok şey anlatabilir, ama ne olduğuna karar vermek felsefi bir iştir. Libet'in deneyleri, bilinçli niyetlerimizin beynimizde başlayan süreçlerin ilk halkası olmadığını gösterdi. Bu, onların hiçbir rol oynamadığı anlamına gelmiyor. Belki de "ben" dediğimiz şey, o süreçlerin dışında değil, ta kendisidir.</p>$kb$, $kb$[{"n":1,"text":"Laplace (1814)."},{"n":2,"text":"Libet ve ark. (1983)."},{"n":3,"text":"Soon ve ark. (2008). Tahmin doğruluğu yaklaşık yüzde 60 düzeyindeydi."},{"n":4,"text":"Schurger, Sitt ve Dehaene (2012)."},{"n":5,"text":"Maoz ve ark. (2019)."},{"n":6,"text":"Frankfurt (1971). Sorumlulukla ilgili düşünce deneyleri ise 1969'da <em>The Journal of Philosophy</em>'de yayımlanan \"Alternate Possibilities and Moral Responsibility\" makalesindedir."},{"n":7,"text":"Pereboom (2001)."},{"n":8,"text":"Strawson (1962)."},{"n":9,"text":"Sapolsky (2023)."},{"n":10,"text":"Mitchell (2023)."}]$kb$::jsonb, $kb$[{"text":"Laplace, P.-S. (1814). <em>Essai philosophique sur les probabilités</em>. Paris: Courcier.","url":null},{"text":"Libet, B., Gleason, C. A., Wright, E. W. ve Pearl, D. K. (1983). Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). <em>Brain</em>, 106(3), 623–642.","url":"https://doi.org/10.1093/brain/106.3.623"},{"text":"Soon, C. S., Brass, M., Heinze, H.-J. ve Haynes, J.-D. (2008). Unconscious determinants of free decisions in the human brain. <em>Nature Neuroscience</em>, 11(5), 543–545.","url":"https://doi.org/10.1038/nn.2112"},{"text":"Schurger, A., Sitt, J. D. ve Dehaene, S. (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. <em>PNAS</em>, 109(42), E2904–E2913.","url":"https://doi.org/10.1073/pnas.1210467109"},{"text":"Maoz, U., Yaffe, G., Koch, C. ve Mudrik, L. (2019). Neural precursors of decisions that matter. <em>eLife</em>, 8, e39787.","url":"https://doi.org/10.7554/eLife.39787"},{"text":"Frankfurt, H. G. (1971). Freedom of the will and the concept of a person. <em>The Journal of Philosophy</em>, 68(1), 5–20.","url":"https://doi.org/10.2307/2024717"},{"text":"Strawson, P. F. (1962). Freedom and resentment. <em>Proceedings of the British Academy</em>, 48, 1–25.","url":null},{"text":"Pereboom, D. (2001). <em>Living Without Free Will</em>. Cambridge: Cambridge University Press.","url":null},{"text":"Sapolsky, R. M. (2023). <em>Determined: A Science of Life Without Free Will</em>. New York: Penguin Press.","url":null},{"text":"Mitchell, K. J. (2023). <em>Free Agents: How Evolution Gave Us Free Will</em>. Princeton: Princeton University Press.","url":null}]$kb$::jsonb, $kb$/art/kapak-ozgur-irade.svg$kb$, $kb$Kâğıt zemin üzerinde, alttaki tek bir noktadan yukarı doğru sürekli ikiye ayrılan dallar; dallardan biri bronz renkle vurgulanmış.$kb$, $kb$Levha IX — Ayrılan yollar bahçesi: Her kavşakta bir seçim, vurgulanan yol ise yalnızca bir olasılık.$kb$, (select id from public.categories where slug = $kb$felsefe$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-03T06:00:00.000Z$kb$, false, false, true, null, $kb$Özgür irade gerçek mi? Libet deneyi ve yeniden yorumları, determinizm, uyumculuk ve ahlaki sorumluluk üzerine kaynaklı bir değerlendirme.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$ozgur-irade$kb$, $kb$determinizm$kb$, $kb$norobilim$kb$, $kb$etik$kb$) where a.slug = $kb$ozgur-irade-bir-yanilsama-mi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$70e4c76c-4e1b-5994-8872-c3df27c6ba4f$kb$, $kb$matematigin-evrensel-dili$kb$, $kb$Matematiğin Evrensel Dili$kb$, $kb$Kâğıt üzerinde, yalnızca mantıkla üretilen yapılar nasıl oluyor da gezegenlerin yörüngesini, atomların davranışını ve evrenin geometrisini bu kadar iyi betimliyor? Matematiğin "akıl almaz etkinliği" üzerine.$kb$, $kb$<p>1623'te Galileo Galilei, bir tartışma kitabı olarak yazdığı <em>Il Saggiatore</em>'de (Tartıcı) sonradan bilimin sloganlarından birine dönüşecek bir fikir ortaya attı: Evren önümüzde açık duran büyük bir kitaptı, ama onu okuyabilmek için yazıldığı dili öğrenmek gerekiyordu. Bu kitap matematik diliyle yazılmıştı; harfleri üçgenler, daireler ve öteki geometrik şekillerdi.<sup data-fn="1">1</sup> Dört yüz yıl sonra bu fikir hâlâ büyüleyici, ama bir o kadar da gizemli.</p>
<h2>Wigner'in şaşkınlığı</h2>
<p>1960'ta Nobel ödüllü fizikçi Eugene Wigner, sonradan klasikleşecek bir makale yayımladı: "Matematiğin Doğa Bilimlerindeki Akıl Almaz Etkinliği".<sup data-fn="2">2</sup> Wigner'in sorusu basitti: Matematikçilerin çoğu zaman tamamen estetik ya da iç tutarlılık kaygılarıyla geliştirdiği kavramlar, nasıl oluyor da yıllar, hatta yüzyıllar sonra fiziksel dünyanın tam olarak bu kavramlarla betimlenebildiği ortaya çıkıyor?</p>
<p>Örnekler şaşırtıcıdır:</p>
<table>
<thead>
<tr>
<th>Matematiksel kavram</th>
<th>Ortaya çıkışı</th>
<th>Beklenmedik uygulaması</th>
</tr>
</thead>
<tbody><tr>
<td>Karmaşık sayılar</td>
<td>16. yy, denklem çözümlerinde bir "hile" olarak</td>
<td>Kuantum mekaniğinin temel dili (20. yy)</td>
</tr>
<tr>
<td>Eğri uzay geometrisi</td>
<td>Riemann, 1854</td>
<td>Einstein'ın genel göreliliği (1915)</td>
</tr>
<tr>
<td>Grup kuramı</td>
<td>19. yy, cebirsel denklemlerin simetrileri</td>
<td>Parçacık fiziği; 1964'te keşfedilen Ω⁻ parçacığının öngörüsü</td>
</tr>
<tr>
<td>Sayılar kuramı</td>
<td>Antik Çağ'dan beri "saf" matematik</td>
<td>1970'lerin sonundan itibaren açık anahtarlı şifreleme</td>
</tr>
</tbody></table>
<p>Son örnek ayrıca ironik bir hikâye barındırır. İngiliz matematikçi G. H. Hardy, 1940'ta yazdığı <em>Bir Matematikçinin Savunması</em>'nda, uğraştığı sayılar kuramının "gerçek" dünyada hiçbir işe yaramamasıyla, dolayısıyla savaşta kullanılamamasıyla gurur duyduğunu yazmıştı.<sup data-fn="3">3</sup> Bugün internet üzerindeki güvenli iletişimin önemli bir kısmı, büyük asal sayıların özelliklerine dayanan şifreleme yöntemleriyle korunuyor.</p>
<h2>İcat mı, keşif mi?</h2>
<p>Wigner'in şaşkınlığının arkasında daha eski bir soru yatar: Matematik insan zihninin bir icadı mıdır, yoksa zaten var olan bir gerçekliğin keşfi mi?</p>
<p><strong>Platoncular</strong> için matematiksel nesneler zihinden bağımsız olarak vardır; π sayısı, insanlar onu hesaplamadan önce de aynı değere sahipti. Bu görüş, matematikçilerin çalışırken yaşadığı "keşfetme" duygusuyla uyumludur. <strong>Biçimciler</strong> ise, en etkili sözcülerinden David Hilbert'in izinden giderek, matematiği belirli kurallara göre sembollerin işlenmesi olarak görür. <strong>Sezgiciler</strong>, Hollandalı matematikçi L. E. J. Brouwer'in öncülüğünde, matematiğin insan zihninin bir yapımı olduğunu ve yalnızca adım adım inşa edilebilen nesnelerin kabul edilmesi gerektiğini savundu.</p>
<p>1931'de genç Avusturyalı mantıkçı Kurt Gödel, bu tartışmanın seyrini değiştiren bir sonuç yayımladı.<sup data-fn="4">4</sup> Aritmetiği içerecek kadar güçlü ve tutarlı her biçimsel sistemde, doğru olduğu hâlde o sistem içinde kanıtlanamayan önermeler vardı. Matematiğin tamamını tek bir kurallar sistemine indirgeme hayali, ilkesel olarak imkânsızdı.</p>
<aside data-callout="bilgi"><p><strong>Euler özdeşliği</strong></p><p>e^(iπ) + 1 = 0. Leonhard Euler'in çalışmalarından türeyen bu eşitlik, matematiğin en temel beş sayısını (0, 1, e, i ve π) toplama, çarpma ve üs alma işlemleriyle tek bir satırda bir araya getirir. Birbirinden çok farklı alanlardan doğan bu sayıların böyle bir ilişki içinde olması, matematiğin iç birliğinin en çarpıcı örneklerinden biri olarak gösterilir.</p>
</aside><h2>Sayı duygusu: Matematik zihinde nasıl doğar?</h2>
<p>Bilişsel bilim, soruya başka bir yerden yaklaşır. Stanislas Dehaene ve meslektaşlarının çalışmaları, insan bebeklerinin ve pek çok hayvanın küçük miktarları ayırt edebildiğini ve büyük miktarları yaklaşık olarak karşılaştırabildiğini gösterdi.<sup data-fn="5">5</sup> Bu "sayı duygusu", matematiğin biyolojik temelini oluşturuyor olabilir.</p>
<p>2004'te Amazon'daki Mundurukú topluluğuyla yapılan bir araştırma, ilginç bir ayrım ortaya koydu.<sup data-fn="6">6</sup> Dillerinde beşten büyük sayılar için kesin sözcükler bulunmayan bu topluluğun üyeleri, büyük miktarları yaklaşık olarak karşılaştırmada Fransız katılımcılar kadar başarılıydı; ama kesin aritmetik işlemlerde zorlanıyordu. Yaklaşık sayı duygusu evrensel görünüyordu; kesin aritmetik ise kültürün ve dilin geliştirdiği bir araçtı.</p>
<h2>Yıldızlara mesaj</h2>
<p>Matematiğin evrenselliğine duyulan güven, en çarpıcı biçimde dünya dışı zekâlarla iletişim girişimlerinde görülür. 1972 ve 1973'te fırlatılan Pioneer uzay araçlarına yerleştirilen plakalar, uzunluk ve zaman birimi olarak hidrojen atomunun belirli bir geçişini kullanıyordu. 1974'te Arecibo radyo teleskobundan gönderilen mesaj ise 1.679 ikili basamaktan oluşuyordu. Bu sayı yalnızca iki asal sayının, 23 ile 73'ün çarpımıydı; mesajı alan bir uygarlığın bitleri 23 sütun ve 73 satırlık bir ızgaraya dizmesi ve böylece bir resim elde etmesi umuluyordu.</p>
<p>Hollandalı matematikçi Hans Freudenthal ise 1960'ta, yalnızca matematiksel kavramlardan yola çıkarak adım adım genişleyen evrensel bir dil, <em>Lincos</em>, tasarlamıştı.<sup data-fn="7">7</sup> Bütün bu girişimlerin ardında aynı varsayım yatar: Fiziği bizimkinden farklı olmayan bir evrende yaşayan her zekâ, asal sayıları ve geometriyi bizim gibi keşfedecektir.</p>
<h2>Harezmî'den bugüne</h2>
<p>Matematiğin evrenselliği, onun tarihine de yansır. 9. yüzyılda Bağdat'ta çalışan Muhammed bin Musa el-Harezmî'nin denklemlerin çözümü üzerine yazdığı eserin başlığındaki <em>el-cebr</em> sözcüğü, bugün "cebir" (algebra) olarak bütün dillere geçti; kendi adının Latinceleşmiş biçimi ise "algoritma" sözcüğüne dönüştü. Hint-Arap rakamları Avrupa'ya bu çeviriler yoluyla ulaştı. 15. yüzyılda Semerkant'ta Uluğ Bey'in rasathanesinde yapılan hesaplar ve orada yetişen Ali Kuşçu'nun İstanbul'a taşıdığı birikim, aynı uzun zincirin halkalarıdır.</p>
<h2>Evren matematiksel mi?</h2>
<p>Fizikçi Max Tegmark, bu soruya en radikal cevabı verenlerdendir.<sup data-fn="8">8</sup> Ona göre evren yalnızca matematikle <em>betimlenmez</em>; evren bir matematiksel yapının <em>ta kendisidir</em>. Bu görüşü eleştirenler ise matematiğin bu kadar etkili görünmesinin bir seçilim etkisi olabileceğini hatırlatır: Matematikle iyi betimlenebilen olgulara odaklanır, betimleyemediklerimizi (bir bulutun biçimini, bir ekonomik krizin ayrıntılarını) "karmaşık" diye bir kenara koyarız.</p>
<p>Wigner makalesini, matematiğin fizik yasalarını formüle etmekteki uygunluğunun, ne anladığımız ne de hak ettiğimiz harika bir armağan olduğunu söyleyerek bitirmişti. Altmış yılı aşkın bir süre sonra bu armağanın nereden geldiğini hâlâ tam olarak bilmiyoruz. Ama onu kullanmayı, kuşaktan kuşağa ve dilden dile aktarmayı çok iyi öğrendik.</p>$kb$, $kb$[{"n":1,"text":"Galilei (1623). İfade özetle aktarılmıştır."},{"n":2,"text":"Wigner (1960)."},{"n":3,"text":"Hardy (1940)."},{"n":4,"text":"Gödel (1931)."},{"n":5,"text":"Dehaene (1997)."},{"n":6,"text":"Pica ve ark. (2004)."},{"n":7,"text":"Freudenthal (1960)."},{"n":8,"text":"Tegmark (2008)."}]$kb$::jsonb, $kb$[{"text":"Galilei, G. (1623). <em>Il Saggiatore</em>. Roma: Accademia dei Lincei.","url":null},{"text":"Wigner, E. P. (1960). The unreasonable effectiveness of mathematics in the natural sciences. <em>Communications on Pure and Applied Mathematics</em>, 13(1), 1–14.","url":"https://doi.org/10.1002/cpa.3160130102"},{"text":"Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. <em>Monatshefte für Mathematik und Physik</em>, 38, 173–198.","url":"https://doi.org/10.1007/BF01700692"},{"text":"Hardy, G. H. (1940). <em>A Mathematician's Apology</em>. Cambridge: Cambridge University Press.","url":null},{"text":"Dehaene, S. (1997). <em>The Number Sense: How the Mind Creates Mathematics</em>. New York: Oxford University Press.","url":null},{"text":"Pica, P., Lemer, C., Izard, V. ve Dehaene, S. (2004). Exact and approximate arithmetic in an Amazonian indigene group. <em>Science</em>, 306(5695), 499–503.","url":"https://doi.org/10.1126/science.1102085"},{"text":"Freudenthal, H. (1960). <em>Lincos: Design of a Language for Cosmic Intercourse</em>. Amsterdam: North-Holland.","url":null},{"text":"Tegmark, M. (2008). The mathematical universe. <em>Foundations of Physics</em>, 38, 101–150.","url":"https://doi.org/10.1007/s10701-007-9186-9"}]$kb$::jsonb, $kb$/art/kapak-matematik.svg$kb$, $kb$Kâğıt zemin üzerinde Fibonacci kareleri, içlerinden geçen altın sarmal ve pergelle çizilmiş ince çember yayları.$kb$, $kb$Levha X — Altın oran sarmalı ve inşa çemberleri: kâğıt üzerinde doğan bir biçimin doğadaki yankıları.$kb$, (select id from public.categories where slug = $kb$matematik$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-05T06:00:00.000Z$kb$, false, false, true, null, $kb$Matematik neden evreni bu kadar iyi açıklar? Galileo, Wigner'in sorusu, icat-keşif tartışması, Gödel, sayı duygusu ve yıldızlara gönderilen matematiksel mesajlar.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$matematik-felsefesi$kb$, $kb$bilim-tarihi$kb$, $kb$sayilar$kb$, $kb$evrensellik$kb$) where a.slug = $kb$matematigin-evrensel-dili$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$f7c190c4-30a9-5b9b-b828-d67be93ca9f3$kb$, $kb$gobeklitepe-insanlik-tarihini-nasil-degistirdi$kb$, $kb$Göbeklitepe İnsanlık Tarihini Nasıl Değiştirdi?$kb$, $kb$Şanlıurfa yakınlarındaki bir tepenin altında, tarımdan önce dikilmiş anıtsal taşlar bulundu. Bu keşif, uygarlığın nasıl başladığına dair bildiğimizi sandığımız hikâyeyi yeniden yazdırdı ve tartışma hâlâ sürüyor.$kb$, $kb$<p>Uzun süre okul kitaplarında anlatılan hikâye basitti: İnsanlar önce tarımı keşfetti, yerleşik hayata geçti, ürettikleri fazla ürünle kalabalık köyler ve kentler kurdu; tapınaklar, anıtlar ve karmaşık inançlar ise bu düzenin ürünü olarak en sona geldi. Şanlıurfa'nın yaklaşık on beş kilometre kuzeydoğusundaki bir tepenin altından çıkan taşlar, bu sıralamayı tersine çevirdi. Ya da en azından, sorunun ne kadar karmaşık olduğunu gösterdi.</p>
<h2>Bir tepenin altında</h2>
<p>Göbeklitepe'nin varlığı aslında 1963'te, İstanbul ve Chicago üniversitelerinin ortak yüzey araştırmasında kayda geçmişti. Ancak yüzeydeki kırık taşlar Orta Çağ'a ait bir mezarlığın kalıntıları sanılmış, alan otuz yıl boyunca neredeyse unutulmuştu. 1994'te Alman Arkeoloji Enstitüsü'nden Klaus Schmidt bölgeyi yeniden ziyaret etti ve tepenin doğal değil, insan eliyle oluşmuş olduğunu fark etti. 1995'te Şanlıurfa Müzesi ile birlikte başlatılan kazılar, kısa sürede arkeolojinin en heyecan verici keşiflerinden birine dönüştü.</p>
<p>Kazılarda, büyük T biçimli dikilitaşların çevrelediği dairesel ve oval yapılar ortaya çıktı. En eski yapılar Çanak Çömleksiz Neolitik dönemin ilk evresine, yani MÖ 10. binyıla tarihleniyordu: bugünden yaklaşık 11.500 yıl önceye.<sup data-fn="1">1</sup> Bu, Stonehenge'in ilk evresinden de, Mezopotamya'da yazının ortaya çıkışından da altı bin yılı aşkın bir süre öncesi demekti.</p>
<h2>Taşları kim dikti?</h2>
<p>Yapıların merkezinde, karşılıklı duran iki büyük dikilitaş yer alır; bunların en büyükleri beş buçuk metreyi bulur ve tonlarca ağırlığındadır. Dikilitaşların bazılarının yan yüzlerinde kollar, ön yüzlerinde birleşen eller, belde kemerler ve kemerlerden sarkan tilki postları kabartma olarak işlenmiştir. Yani bu taşlar, insan ya da insansı varlıkların stilize temsilleridir.</p>
<p>Taşların üzerinde ayrıca zengin bir hayvan dünyası bulunur: tilkiler, yaban domuzları, yılanlar, akbabalar, akrepler, yaban öküzleri ve turnalar. Bu figürler gündelik av hayvanlarının basit tasvirlerinden çok, bir simgeler dünyasına işaret eder.</p>
<aside data-callout="bilgi"><p><strong>Avcı-toplayıcıların anıtları</strong></p><p>Göbeklitepe'nin en eski evrelerinde evcilleştirilmiş bitki ya da hayvan izine rastlanmadı. Buluntular, yapıları inşa edenlerin yabani tahıl toplayan, ceylan ve yaban eşeği avlayan topluluklar olduğunu gösteriyor. Bu ölçekte bir yapıyı planlamak, taş ocağından tonlarca ağırlığındaki blokları çıkarmak, işlemek ve dikmek, yüzlerce insanın uzun süreli iş birliğini gerektirmiş olmalı.</p>
</aside><h2>"Önce tapınak geldi"</h2>
<p>Klaus Schmidt, buluntulardan cesur bir sonuç çıkardı: Göbeklitepe, çevredeki toplulukların belirli zamanlarda bir araya geldiği bir kült merkeziydi; bir anlamda "ilk tapınak". Schmidt'e göre bu buluşmalar, büyük gruplara yiyecek sağlama ihtiyacını doğurmuş ve yabani tahılların yoğun biçimde işlenmesi, zamanla tarımın ortaya çıkışını hızlandırmıştı. Kısacası, önce tapınak, sonra kent gelmişti.<sup data-fn="2">2</sup></p>
<p>Bu tez, alanda bulunan büyük miktardaki hayvan kemiği ve öğütme aletleriyle desteklenen toplu şölen yorumlarıyla birleştiğinde son derece etkili oldu.<sup data-fn="3">3</sup> Bölgenin tarih açısından önemi de bu hikâyeye uyuyordu: Göbeklitepe'nin yalnızca birkaç düzine kilometre uzağındaki Karacadağ'ın yabani siyez buğdayı, genetik çalışmalara göre bugün yetiştirilen siyez buğdayının en yakın akrabasıydı.<sup data-fn="4">4</sup></p>
<h2>Tapınak mı, yerleşim mi?</h2>
<p>Schmidt'in 2014'teki ölümünden sonra da süren kazılar, tabloyu daha karmaşık hâle getirdi. Alanda su toplamaya yarayan sarnıçlar, gündelik işlerin yapıldığı küçük yapılar ve çok sayıda öğütme taşı bulundu. Pek çok araştırmacı artık Göbeklitepe'yi yalnızca bir tören merkezi olarak değil, insanların sürekli ya da uzun süreli yaşadığı bir yerleşim olarak yorumluyor.</p>
<p>Daha 2011'de arkeolog Edward Banning, "tapınak" kavramının kendisini sorgulamıştı: Neolitik dönemde kutsal ile gündelik arasında bugünkü gibi keskin bir ayrım olmayabilirdi; süslü yapılar aynı zamanda konut da olabilirdi.<sup data-fn="5">5</sup> Göbeklitepe'nin önemini azaltmayan, ama onu "insanların yalnızca ibadet için geldiği dağ başındaki tapınak" imgesinden ayıran bu tartışma, arkeolojinin nasıl çalıştığının güzel bir örneğidir: Yeni veriler, en sevilen yorumları bile yeniden düşünmeye zorlar.</p>
<h2>Taş Tepeler ve yeni sorular</h2>
<p>Göbeklitepe yalnız değildir. 2021'den itibaren Kültür ve Turizm Bakanlığı öncülüğünde yürütülen Taş Tepeler projesi kapsamında, Şanlıurfa çevresinde benzer dönemlere ait onlarca yerleşim araştırılıyor. Bunların en dikkat çekicilerinden Karahantepe'de kayaya oyulmuş mekânlar ve insan başı biçimli heykeller gün yüzüne çıktı.</p>
<table>
<thead>
<tr>
<th>Yıl</th>
<th>Gelişme</th>
</tr>
</thead>
<tbody><tr>
<td>1963</td>
<td>İstanbul ve Chicago üniversitelerinin yüzey araştırmasında alan kaydedildi</td>
</tr>
<tr>
<td>1994</td>
<td>Klaus Schmidt alanın anıtsal niteliğini fark etti</td>
</tr>
<tr>
<td>1995</td>
<td>Alman Arkeoloji Enstitüsü ve Şanlıurfa Müzesi kazılara başladı</td>
</tr>
<tr>
<td>2014</td>
<td>Klaus Schmidt hayatını kaybetti; kazılar sürdü</td>
</tr>
<tr>
<td>2018</td>
<td>Göbeklitepe UNESCO Dünya Mirası Listesi'ne girdi</td>
</tr>
<tr>
<td>2019</td>
<td>Türkiye'de "Göbeklitepe Yılı" ilan edildi</td>
</tr>
<tr>
<td>2021</td>
<td>Taş Tepeler projesi başladı</td>
</tr>
</tbody></table>
<p>Bu bulgular, Göbeklitepe'nin tek bir dahice istisna değil, Yukarı Mezopotamya'da yayılmış, birbiriyle bağlantılı bir kültürel dünyanın parçası olduğunu gösteriyor.</p>
<h2>Göbeklitepe neyi değiştirdi?</h2>
<p>Göbeklitepe'nin kesin anlamı hâlâ tartışılıyor; ama değiştirdiği bazı şeyler artık tartışmasız. Avcı-toplayıcıların anıtsal mimari üretebileceği, karmaşık simgesel sistemler geliştirebileceği ve büyük ölçekli iş birliği örgütleyebileceği artık biliniyor. Neolitik dönüşüm, yalnızca ekonomik bir devrim değil, aynı zamanda toplumsal ve düşünsel bir dönüşümdü.</p>
<p>Belki de Göbeklitepe'nin bize bıraktığı en önemli ders, geçmişi kendi kategorilerimizle okumanın sınırlarıdır. "Tapınak", "köy", "din" gibi sözcükler, on bir bin yıl önce o tepede yaşayan insanların dünyasına tam olarak oturmayabilir. Taşlar konuşmuyor; ama onları dikenlerin, bizim sandığımızdan çok daha karmaşık bir dünyada yaşadığını söylüyor.</p>$kb$, $kb$[{"n":1,"text":"UNESCO Dünya Mirası Merkezi kaydı (No. 1572). Radyokarbon tarihleri, en eski anıtsal yapıların MÖ 10. binyılın ikinci yarısına ait olduğunu gösteriyor."},{"n":2,"text":"Schmidt (2006)."},{"n":3,"text":"Dietrich ve ark. (2012). Alanda tahıldan fermente içecek üretilmiş olabileceği yönündeki öneri ise tartışmalıdır."},{"n":4,"text":"Heun ve ark. (1997)."},{"n":5,"text":"Banning (2011)."}]$kb$::jsonb, $kb$[{"text":"Schmidt, K. (2006). <em>Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger</em>. Münih: C. H. Beck. Türkçesi: <em>Taş Çağı Avcılarının Gizemli Kutsal Alanı Göbekli Tepe: En Eski Tapınağı Yapanlar</em>, İstanbul: Arkeoloji ve Sanat Yayınları, 2007.","url":null},{"text":"Dietrich, O., Heun, M., Notroff, J., Schmidt, K. ve Zarnkow, M. (2012). The role of cult and feasting in the emergence of Neolithic communities: New evidence from Göbekli Tepe, south-eastern Turkey. <em>Antiquity</em>, 86(333), 674–695.","url":null},{"text":"Banning, E. B. (2011). So fair a house: Göbekli Tepe and the identification of temples in the Pre-Pottery Neolithic of the Near East. <em>Current Anthropology</em>, 52(5), 619–660.","url":"https://doi.org/10.1086/661207"},{"text":"Heun, M. ve ark. (1997). Site of einkorn wheat domestication identified by DNA fingerprinting. <em>Science</em>, 278(5341), 1312–1314.","url":"https://doi.org/10.1126/science.278.5341.1312"},{"text":"UNESCO Dünya Mirası Merkezi. Göbekli Tepe (No. 1572), 2018.","url":"https://whc.unesco.org/en/list/1572"}]$kb$::jsonb, $kb$/art/kapak-gobeklitepe.svg$kb$, $kb$Arkeolojik çizim levhası: solda dairesel bir yapının plan görünümü ve çevresine dizilmiş T biçimli dikilitaşlar, sağda kabartmalı tek bir T biçimli dikilitaşın önden görünümü.$kb$, $kb$Levha XI — Dairesel bir yapının şematik planı ve T biçimli bir dikilitaşın önden görünümü. Kutlu Bilge özgün çizimi; ölçekli değildir.$kb$, (select id from public.categories where slug = $kb$arkeoloji$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-12-05T06:00:00.000Z$kb$, true, false, true, null, $kb$Göbeklitepe neden önemli? Tarımdan önce dikilen anıtsal yapılar, "önce tapınak geldi" tezi, yeni yorumlar ve Taş Tepeler projesi üzerine kaynaklı bir inceleme.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$gobeklitepe$kb$, $kb$neolitik$kb$, $kb$anadolu-arkeolojisi$kb$, $kb$tas-tepeler$kb$) where a.slug = $kb$gobeklitepe-insanlik-tarihini-nasil-degistirdi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$96930fbb-a4c1-5b47-8e91-b47d0757aae8$kb$, $kb$yapay-zeka-ve-insanligin-gelecegi$kb$, $kb$Yapay Zekâ ve İnsanlığın Geleceği$kb$, $kb$Turing'in 1950'deki sorusundan Nobel ödüllü protein modellerine: Yapay zekâ ne kadar yol aldı, ne yapamıyor ve önümüzdeki yıllarda neye nasıl karar vereceğimiz neden bu kadar önemli?$kb$, $kb$<p>1950'de İngiliz matematikçi Alan Turing, <em>Mind</em> dergisinde yayımlanan makalesine şu soruyla başladı: "Makineler düşünebilir mi?"<sup data-fn="1">1</sup> Ardından, bu sorunun fazla belirsiz olduğunu söyleyip onu daha somut bir soruyla değiştirdi: Bir makine, yazılı bir sohbette kendini bir insandan ayırt edilemeyecek kadar iyi ifade edebilir mi? Yetmiş yılı aşkın bir süre sonra bu soru artık bir düşünce deneyi değil, gündelik bir deneyim.</p>
<h2>Bir yaz okulunda başlayan hikâye</h2>
<p>"Yapay zekâ" terimi, John McCarthy, Marvin Minsky, Nathaniel Rochester ve Claude Shannon'ın 1955'te hazırladığı bir araştırma önerisinde doğdu.<sup data-fn="2">2</sup> Öneri, 1956 yazında Dartmouth Koleji'nde toplanacak küçük bir grubun, öğrenmenin ve zekânın her yönünün ilkesel olarak bir makinenin taklit edebileceği kadar kesin betimlenebileceği varsayımını sınamasını öngörüyordu. İyimserlik büyüktü; bazı katılımcılar, temel sorunların bir kuşak içinde çözüleceğini düşünüyordu.</p>
<p>Sonraki onyıllar bu iyimserliği defalarca sınadı. Kurallar ve sembollerle akıl yürütmeye dayanan ilk yaklaşımlar, satranç gibi kuralları açık alanlarda başarılı oldu; ama gündelik dünyanın belirsizliği karşısında tökezledi. Beklentilerin karşılanamadığı dönemlerde araştırma fonları kesildi; bu dönemlere "yapay zekâ kışları" adı verildi.</p>
<h2>Örneklerden öğrenen makineler</h2>
<p>Dönüm noktası, makinelere kuralları tek tek yazmak yerine, onların çok sayıda örnekten kendi kurallarını öğrenmelerini sağlayan yöntemlerin olgunlaşmasıyla geldi. Beynin yapısından gevşek biçimde esinlenen yapay sinir ağları fikri 1940'lardan beri vardı; ama ancak 2010'larda yeterli veri ve hesaplama gücüyle birleşebildi. 2012'de derin bir sinir ağı, görüntü tanıma alanındaki büyük bir yarışmayı açık farkla kazandığında, alanın yönü değişti.</p>
<p>2017'de Google araştırmacılarının yayımladığı "Attention Is All You Need" başlıklı makale, bugünkü büyük dil modellerinin dayandığı <strong>transformer</strong> mimarisini tanıttı.<sup data-fn="3">3</sup> Bu modeller, metindeki sözcükler arasındaki ilişkileri çok büyük ölçekte öğrenerek, metin üretme, çeviri, özetleme ve kod yazma gibi işlerde beklenmedik yetenekler kazandı.</p>
<aside data-callout="tanim"><p><strong>Turing testi</strong></p><p>Turing'in "taklit oyunu" adını verdiği deney: Bir sorgulayıcı, yazılı yazışma yoluyla bir insanla ve bir makineyle konuşur ve hangisinin hangisi olduğunu bulmaya çalışır. Makine, sorgulayıcıyı insan kadar sık yanıltabiliyorsa testi geçmiş sayılır. Test, makinenin "gerçekten" düşünüp düşünmediğini değil, düşünüyormuş gibi davranıp davranamadığını ölçer.</p>
</aside><h2>Bilimde yeni bir araç</h2>
<p>Yapay zekânın en somut başarılarından bazıları bilimde yaşandı. Bir proteinin amino asit dizisinden üç boyutlu yapısını tahmin etmek, biyolojinin elli yıllık sorunlarından biriydi. DeepMind'ın geliştirdiği AlphaFold, 2020'de bu tahminleri deneysel yöntemlere yaklaşan bir doğrulukla yapabildiğini gösterdi.<sup data-fn="4">4</sup> 2024 Nobel Kimya Ödülü'nün yarısı, bu çalışma nedeniyle Demis Hassabis ve John Jumper'a verildi. Aynı yıl Nobel Fizik Ödülü de yapay sinir ağlarının temellerini atan John Hopfield ve Geoffrey Hinton'a gitti.</p>
<h2>Anlıyor mu, taklit mi ediyor?</h2>
<p>Filozof John Searle, 1980'de bu tartışmanın simgesi hâline gelecek bir düşünce deneyi önerdi.<sup data-fn="5">5</sup> Çince bilmeyen biri, kapalı bir odada, kendisine verilen kural kitabına bakarak Çince sembolleri işliyor ve dışarıya kusursuz cevaplar veriyor. Dışarıdaki biri için oda Çince "anlıyor"dur; ama içerideki kişi tek bir sözcük bile anlamamaktadır. Searle'e göre bilgisayarlar da sembolleri işler, ama anlamaz.</p>
<p>Bugünkü sistemler bu tartışmayı yeniden alevlendirdi. Bir yandan karmaşık akıl yürütme gerektiren görevlerde etkileyici başarılar gösteriyorlar; öte yandan zaman zaman kendinden emin bir dille, gerçekte var olmayan bilgiler üretebiliyorlar. Bu sistemlerin ne ölçüde "anladığı" sorusu, bilinç ve anlam üzerine felsefi tartışmalarla iç içe geçmiş durumda ve henüz bir uzlaşıya varılmış değil.</p>
<h2>İş, emek ve eşitsizlik</h2>
<p>Yapay zekânın toplumsal etkilerinin en çok tartışılan boyutu iş hayatıdır. 2023'te yayımlanan bir çalışma, ABD'deki çalışanların yaklaşık yüzde 80'inin iş görevlerinin en az onda birinin büyük dil modellerinden etkilenebileceğini, yaklaşık yüzde 19'unun ise görevlerinin en az yarısının etkilenebileceğini tahmin etti.<sup data-fn="6">6</sup> Ancak "etkilenmek" ile "yerini almak" aynı şey değildir. Tarih, yeni teknolojilerin bazı işleri ortadan kaldırırken yeni işler de yarattığını gösteriyor; asıl belirsizlik, bu dönüşümün hızında ve kazanımların toplum içinde nasıl paylaşılacağındadır.</p>
<table>
<thead>
<tr>
<th>Soru</th>
<th>İyimser okuma</th>
<th>Temkinli okuma</th>
</tr>
</thead>
<tbody><tr>
<td>Üretkenlik</td>
<td>Rutin işler azalır, yaratıcı işlere zaman kalır</td>
<td>Kazanımlar küçük bir kesimde toplanır</td>
</tr>
<tr>
<td>Bilim</td>
<td>Keşif hızlanır, yeni ilaçlar ve malzemeler</td>
<td>Doğrulanmamış sonuçlar yayılır</td>
</tr>
<tr>
<td>Bilgi ortamı</td>
<td>Bilgiye erişim kolaylaşır</td>
<td>Sahte içerik ayırt edilemez hâle gelir</td>
</tr>
<tr>
<td>Güvenlik</td>
<td>Siber savunma güçlenir</td>
<td>Saldırı araçları da güçlenir</td>
</tr>
</tbody></table>
<h2>Hizalama ve yönetişim</h2>
<p>Yapay zekâ araştırmacısı Stuart Russell, 2019'da yayımladığı kitabında alanın temel sorununu şöyle özetledi: Bizden daha yetenekli sistemlerin, bizim gerçekten istediğimiz şeyleri yapmasını nasıl güvence altına alacağız?<sup data-fn="7">7</sup> Bir sisteme verilen hedef ne kadar dikkatli tanımlanırsa tanımlansın, sistemin bu hedefe beklenmedik ve istenmeyen yollardan ulaşma riski vardır. "Hizalama" adı verilen bu araştırma alanı, son yıllarda hem akademide hem de sanayide hızla büyüdü.</p>
<p>Hükümetler de harekete geçti. Avrupa Birliği'nin 2024'te yürürlüğe giren Yapay Zekâ Tüzüğü, sistemleri risk düzeylerine göre sınıflandırıp kademeli yükümlülükler getiren kapsamlı bir düzenleme olarak dikkat çekiyor.<sup data-fn="8">8</sup> Türkiye ise 2021'de yayımladığı 2021–2025 Ulusal Yapay Zekâ Stratejisi ile bu alandaki önceliklerini belirlemişti.</p>
<h2>Gelecek bir kader değil</h2>
<p>Yapay zekâ üzerine konuşmalar çoğu zaman iki uç arasında gidip gelir: Ya her sorunu çözecek bir kurtarıcı ya da insanlığı tehdit eden bir felaket. İki anlatı da aynı yanılgıyı paylaşır: Geleceği, teknolojinin kendi başına belirleyeceği bir kader gibi görür.</p>
<p>Oysa yapay zekânın nasıl gelişeceği; hangi verilerle eğitileceği, hangi amaçlarla kullanılacağı, kimin denetleyeceği ve kazanımların nasıl paylaşılacağı insan kararlarına bağlıdır. Turing'in makalesinin son cümlesi bugün de geçerliliğini koruyor: Önümüzü ancak kısa bir mesafe görebiliyoruz, ama orada yapılması gereken çok şey olduğunu görebiliyoruz.</p>$kb$, $kb$[{"n":1,"text":"Turing (1950)."},{"n":2,"text":"McCarthy, Minsky, Rochester ve Shannon (1955)."},{"n":3,"text":"Vaswani ve ark. (2017)."},{"n":4,"text":"Jumper ve ark. (2021). Sonuçlar ilk olarak 2020'deki CASP14 tahmin yarışmasında duyurulmuştu."},{"n":5,"text":"Searle (1980)."},{"n":6,"text":"Eloundou ve ark. (2023). Çalışmadaki \"maruz kalma\" ölçütü, görevlerin teknik olarak etkilenebilirliğini ölçer; otomasyonun gerçekten gerçekleşeceğine dair bir öngörü değildir."},{"n":7,"text":"Russell (2019)."},{"n":8,"text":"(AB) 2024/1689 sayılı Tüzük. Hükümler farklı tarihlerde, kademeli olarak uygulamaya girmektedir."}]$kb$::jsonb, $kb$[{"text":"Turing, A. M. (1950). Computing machinery and intelligence. <em>Mind</em>, 59(236), 433–460.","url":"https://doi.org/10.1093/mind/LIX.236.433"},{"text":"McCarthy, J., Minsky, M. L., Rochester, N. ve Shannon, C. E. (1955). <em>A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence</em>.","url":null},{"text":"Searle, J. R. (1980). Minds, brains, and programs. <em>Behavioral and Brain Sciences</em>, 3(3), 417–457.","url":"https://doi.org/10.1017/S0140525X00005756"},{"text":"Vaswani, A. ve ark. (2017). Attention is all you need. <em>Advances in Neural Information Processing Systems</em>, 30.","url":"https://arxiv.org/abs/1706.03762"},{"text":"Jumper, J. ve ark. (2021). Highly accurate protein structure prediction with AlphaFold. <em>Nature</em>, 596, 583–589.","url":"https://doi.org/10.1038/s41586-021-03819-2"},{"text":"Eloundou, T., Manning, S., Mishkin, P. ve Rock, D. (2023). GPTs are GPTs: An early look at the labor market impact potential of large language models. <em>arXiv</em>, 2303.10130.","url":"https://arxiv.org/abs/2303.10130"},{"text":"Russell, S. (2019). <em>Human Compatible: Artificial Intelligence and the Problem of Control</em>. New York: Viking.","url":null},{"text":"Avrupa Parlamentosu ve Konseyi (2024). Yapay zekâya ilişkin uyumlaştırılmış kurallar hakkında (AB) 2024/1689 sayılı Tüzük.","url":"https://eur-lex.europa.eu/eli/reg/2024/1689/oj"}]$kb$::jsonb, $kb$/art/kapak-yapay-zeka.svg$kb$, $kb$Lacivert zemin üzerinde katmanlar hâlinde dizilmiş düğümler ve aralarını bağlayan ince çizgiler; birkaç bağlantı bronz renkle vurgulanmış.$kb$, $kb$Levha XII — Katmanlı bir yapay sinir ağının şematik gösterimi. Vurgulu yollar, tek bir girdinin ağ boyunca izlediği güzergâhı temsil eder.$kb$, (select id from public.categories where slug = $kb$teknoloji$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-26T06:00:00.000Z$kb$, false, false, true, null, $kb$Yapay zekâ nereden geldi, nereye gidiyor? Turing testi, derin öğrenme, AlphaFold, iş gücü üzerindeki etkiler, hizalama sorunu ve yönetişim üzerine dengeli bir değerlendirme.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$yapay-zeka$kb$, $kb$teknoloji-etigi$kb$, $kb$bilisim-tarihi$kb$, $kb$gelecek-calismalari$kb$) where a.slug = $kb$yapay-zeka-ve-insanligin-gelecegi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$24ef5d45-ab4f-5398-a740-89396e3aad66$kb$, $kb$beynimiz-gercekligi-nasil-algiliyor$kb$, $kb$Beynimiz Gerçekliği Nasıl Algılıyor?$kb$, $kb$Gözlerimizi açtığımız anda dünya karşımızdadır; öyle sanırız. Oysa gördüğümüz, beynimizin eksik ve gecikmeli verilerden her an yeniden kurduğu bir tahmindir. Yanılsamalar, bu kurgunun nasıl işlediğini ele veriyor.$kb$, $kb$<p>Bir odaya girdiğinizde onu bütün ayrıntılarıyla, kesintisiz ve renkli bir sahne olarak görürsünüz. Ama bu deneyim, gözlerinize gerçekten ulaşan bilgiyle pek az benzerlik taşır. Retinanızda ışığa duyarlı hücrelerin olmadığı bir delik vardır; keskin renkli görüş yalnızca bakış noktanızın çevresindeki küçük bir alanla sınırlıdır; gözleriniz saniyede birkaç kez sıçrar ve bu sıçramalar sırasında görme neredeyse durur. Yine de dünya size hiçbir zaman delikli, bulanık ya da titrek görünmez. Bunu sağlayan, beyninizin sessiz ve aralıksız bir yeniden kurma çalışmasıdır.</p>
<h2>Gördüğümüz, göze gelen değildir</h2>
<p>Alman fizikçi ve fizyolog Hermann von Helmholtz, 19. yüzyılın ortasında algının bilinçdışı bir çıkarım olduğunu öne sürdü.<sup data-fn="1">1</sup> Ona göre beyin, duyulardan gelen eksik ve belirsiz işaretlerden yola çıkarak, geçmiş deneyimlerinin ışığında dışarıda neyin bulunduğuna dair en olası açıklamayı üretiyordu. Bu süreç o kadar hızlı ve otomatikti ki, sonucu bir çıkarım değil, doğrudan bir görüntü olarak deneyimliyorduk.</p>
<p>Bu fikrin ne kadar doğru olduğunu görmek için kendi gözünüzdeki bir boşluğu bulmanız yeterli.</p>
<figure><img src="/figures/kor-nokta.svg" alt="Siyah bir artı işareti ile sağında, aralarında boşluk bırakılmış dolu bir daire." /><figcaption>Kör nokta testi. Sol gözünüzü kapatın, sağ gözünüzle soldaki artı işaretine bakın ve ekranı yavaşça yaklaştırıp uzaklaştırın.</figcaption></figure><aside data-callout="deney"><p><strong>Kör noktanızı bulun</strong></p><p>Yukarıdaki şekilde sol gözünüzü kapatın ve sağ gözünüzle yalnızca artı işaretine bakın. Ekranı yüzünüze yaklaşık 30–40 santimetre uzaklıktan yavaşça yaklaştırıp uzaklaştırın. Belirli bir mesafede sağdaki daire tamamen kaybolacaktır. O anda dairenin görüntüsü, görme sinirinin retinadan çıktığı ve ışık algılayıcısı bulunmayan noktaya düşmektedir. Dikkat edin: Daire kaybolduğunda yerinde siyah bir delik görmezsiniz; beyniniz boşluğu çevredeki desenle doldurur.</p>
</aside><h2>Tahmin eden beyin</h2>
<p>Son otuz yılda Helmholtz'un sezgisi, <strong>öngörücü kodlama</strong> adı verilen kapsamlı bir kurama dönüştü. 1999'da Rajesh Rao ve Dana Ballard, görme korteksinin üst katmanlarının alt katmanlara sürekli olarak "beklentiler" gönderdiğini, alt katmanların ise yalnızca bu beklentilerle gerçek girdi arasındaki farkı, yani <strong>tahmin hatasını</strong> yukarı ilettiğini öne süren bir model yayımladı.<sup data-fn="2">2</sup> Karl Friston bu düşünceyi, beynin bütün işleyişini "sürprizi en aza indirme" ilkesiyle açıklamaya çalışan çok daha genel bir kurama taşıdı.<sup data-fn="3">3</sup></p>
<p>Bu çerçevede algı, dünyadan bilgiyi pasif biçimde almak değil, dünyaya dair bir hipotezi sürekli sınamak ve düzeltmektir. Gördüğümüz şey, büyük ölçüde beynimizin tahminidir; duyular ise bu tahmini dizginleyen geri bildirimdir.</p>
<h2>Yanılsamaların öğrettikleri</h2>
<p>Yanılsamalar, algının bu yapıcı doğasını gözler önüne serdiği için bilim insanlarının en değerli araçlarındandır.</p>
<p>İtalyan psikolog Gaetano Kanizsa'nın 1955'te tanımladığı üçgende, üç siyah dairenin kesik açıları, kenarları hiç çizilmemiş beyaz bir üçgenin "varlığını" düşündürür.<sup data-fn="4">4</sup> Çoğu kişi bu üçgeni arka plandan biraz daha parlak bile görür. Beyin, en olası açıklamayı (önde duran ve daireleri kısmen örten bir şekli) dünyaya kendisi ekler.</p>
<table>
<thead>
<tr>
<th>Yanılsama</th>
<th>Ne olur?</th>
<th>Neyi gösterir?</th>
</tr>
</thead>
<tbody><tr>
<td>Kanizsa üçgeni (1955)</td>
<td>Çizilmemiş kenarlar görülür</td>
<td>Beyin eksik biçimleri tamamlar</td>
</tr>
<tr>
<td>McGurk etkisi (1976)</td>
<td>Dudak hareketi duyulan heceyi değiştirir</td>
<td>Duyular birbirini etkiler</td>
</tr>
<tr>
<td>Lastik el yanılsaması (1998)</td>
<td>Sahte bir el "kendi elimiz" gibi hissedilir</td>
<td>Beden algısı da bir kurgudur</td>
</tr>
<tr>
<td>"Elbise" fotoğrafı (2015)</td>
<td>Aynı fotoğraf farklı renklerde görülür</td>
<td>Beyin aydınlatma hakkında varsayım yapar</td>
</tr>
</tbody></table>
<p>İskoç psikologlar Harry McGurk ve John MacDonald'ın 1976'da tanımladığı etkide, "ba" hecesinin sesi "ga" diyen dudak görüntüsüyle birlikte verildiğinde, pek çok kişi "da" duyar.<sup data-fn="5">5</sup> Gözünüzü kapattığınızda doğru sesi duyar, açtığınızda yeniden yanılırsınız; bildiğiniz hâlde yanılsamadan kurtulamazsınız.</p>
<p>2015'te internette milyonlarca kişiyi ikiye bölen elbise fotoğrafı da benzer bir ders verdi. Bazıları elbiseyi mavi-siyah, bazıları beyaz-altın görüyordu. Araştırmalar, farkın büyük ölçüde beynin fotoğraftaki aydınlatmayı nasıl yorumladığından kaynaklandığını gösterdi: Elbisenin gölgede olduğunu varsayanlar renkleri bir şekilde, parlak ışık altında olduğunu varsayanlar başka bir şekilde "düzeltiyordu".<sup data-fn="6">6</sup></p>
<h2>Görmediğimiz goril</h2>
<p>Algının sınırları yalnızca yanılsamalarla ortaya çıkmaz. 1999'da Daniel Simons ve Christopher Chabris, katılımcılardan basketbol oynayan bir grubun paslarını saymalarını istedikleri bir video gösterdi.<sup data-fn="7">7</sup> Videonun ortasında goril kostümlü biri sahnenin içinden yürüyerek geçiyor, hatta göğsünü yumrukluyordu. Katılımcıların yaklaşık yarısı gorili hiç fark etmedi.</p>
<p>"Dikkat körlüğü" adı verilen bu olgu, gözümüzün önünde olan her şeyi görmediğimizi, dikkatimizin seçtiği şeyleri gördüğümüzü hatırlatır. Trafikte, ameliyathanede ya da tanık ifadelerinde bunun ciddi sonuçları olabilir.</p>
<h2>Bir an geriden gelen şimdi</h2>
<p>Algının bir başka şaşırtıcı yönü zamanlamasıdır. Işığın retinaya ulaşmasından görsel bir deneyimin oluşmasına kadar onlarca ila yüzlerce milisaniye geçer. Yani algıladığımız "şimdi", aslında az önceki geçmiştir. Beyin bu gecikmeyi kısmen telafi eder: Hareket eden nesnelerin konumunu bir miktar ileriye doğru tahmin eder. Hızla hareket eden bir topu yakalayabilmemiz, kısmen bu öngörü sayesindedir.</p>
<h2>Peki, gerçeklik nerede?</h2>
<p>Bütün bunlar, dünyanın bir kurgudan ibaret olduğu anlamına gelmez. Beynin tahminleri gelişigüzel değildir; milyonlarca yıllık evrim ve bir ömür boyu biriken deneyimle, dünyayla sürekli sınanarak biçimlenmiştir. Gerçekliğe uymayan tahminler, er ya da geç bir duvara çarpar.</p>
<p>Algı araştırmalarının bize öğrettiği şey belki de bir tür alçakgönüllülüktür. Gördüğümüzden emin olmamız, gördüğümüzün doğru olduğunu garanti etmez. Bilimin ölçü aletlerini, kontrollü deneyleri ve bağımsız doğrulamayı bu kadar önemsemesi de bundandır: Bilim, bir anlamda, kendi algımızın yanılgılarını düzeltmek için geliştirdiğimiz ortak ve genişletilmiş bir algıdır.</p>$kb$, $kb$[{"n":1,"text":"Helmholtz (1867)."},{"n":2,"text":"Rao ve Ballard (1999)."},{"n":3,"text":"Friston (2010). Bu yaklaşımın felsefi sonuçları için bkz. Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. <em>Behavioral and Brain Sciences</em>, 36(3), 181–204."},{"n":4,"text":"Kanizsa (1955)."},{"n":5,"text":"McGurk ve MacDonald (1976)."},{"n":6,"text":"Lafer-Sousa, Hermann ve Conway (2015)."},{"n":7,"text":"Simons ve Chabris (1999). Lastik el yanılsaması için bkz. Botvinick ve Cohen (1998)."}]$kb$::jsonb, $kb$[{"text":"Helmholtz, H. von (1867). <em>Handbuch der physiologischen Optik</em>. Leipzig: Voss.","url":null},{"text":"Kanizsa, G. (1955). Margini quasi-percettivi in campi con stimolazione omogenea. <em>Rivista di Psicologia</em>, 49(1), 7–30.","url":null},{"text":"McGurk, H. ve MacDonald, J. (1976). Hearing lips and seeing voices. <em>Nature</em>, 264, 746–748.","url":"https://doi.org/10.1038/264746a0"},{"text":"Botvinick, M. ve Cohen, J. (1998). Rubber hands \"feel\" touch that eyes see. <em>Nature</em>, 391, 756.","url":"https://doi.org/10.1038/35784"},{"text":"Rao, R. P. N. ve Ballard, D. H. (1999). Predictive coding in the visual cortex. <em>Nature Neuroscience</em>, 2(1), 79–87.","url":"https://doi.org/10.1038/4580"},{"text":"Simons, D. J. ve Chabris, C. F. (1999). Gorillas in our midst: Sustained inattentional blindness for dynamic events. <em>Perception</em>, 28(9), 1059–1074.","url":"https://doi.org/10.1068/p281059"},{"text":"Friston, K. (2010). The free-energy principle: A unified brain theory? <em>Nature Reviews Neuroscience</em>, 11(2), 127–138.","url":"https://doi.org/10.1038/nrn2787"},{"text":"Lafer-Sousa, R., Hermann, K. L. ve Conway, B. R. (2015). Striking individual differences in color perception uncovered by \"the dress\" photograph. <em>Current Biology</em>, 25(13), R545–R546.","url":"https://doi.org/10.1016/j.cub.2015.04.053"}]$kb$::jsonb, $kb$/art/kapak-algi.svg$kb$, $kb$Kâğıt zemin üzerinde üç siyah daireden kesilmiş açılar ve aralarında çizilmemiş ama görülen beyaz bir üçgen; köşede ince çizgili bir küp.$kb$, $kb$Levha XIII — Kanizsa üçgeni: Kenarları hiç çizilmediği hâlde beynin tamamladığı bir şekil.$kb$, (select id from public.categories where slug = $kb$psikoloji$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-14T06:00:00.000Z$kb$, false, false, true, null, $kb$Beyin gerçekliği nasıl algılar? Kör nokta, tahmin eden beyin kuramı, görsel yanılsamalar, dikkat körlüğü ve algının gecikmesi üzerine kaynaklı bir inceleme.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$algi$kb$, $kb$norobilim$kb$, $kb$yanilsamalar$kb$, $kb$bilissel-psikoloji$kb$) where a.slug = $kb$beynimiz-gercekligi-nasil-algiliyor$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$e01ae573-f51c-5217-a98e-253ddc19090e$kb$, $kb$nietzsche-ve-ustinsan-kavrami$kb$, $kb$Nietzsche ve Üstinsan Kavramı$kb$, $kb$Felsefe tarihinin en çok yanlış anlaşılan kavramlarından biri: Übermensch. Nietzsche'nin üstinsanı bir ırk ya da bir süper kahraman değil, değerlerin çöktüğü bir çağda kendini aşma çağrısıydı.$kb$, $kb$<p>Böyle Buyurdu Zerdüşt'ün önsözünde, yıllarca dağda yalnız yaşamış Zerdüşt bir pazar yerine iner. Kalabalık, bir ip cambazının gösterisini beklemektedir. Zerdüşt söze girer ve felsefe tarihinin en ünlü, belki de en çok yanlış anlaşılan cümlelerinden birini söyler:</p>
<blockquote>
<p>Size üstinsanı öğretiyorum. İnsan, aşılması gereken bir şeydir. Onu aşmak için ne yaptınız?</p>
<p><cite>Friedrich Nietzsche, <em>Böyle Buyurdu Zerdüşt</em>, Önsöz, 3 (editoryal çeviri)</cite></p>
</blockquote>
<p>Kalabalık güler; onun da ip cambazından söz ettiğini sanar. Bu küçük yanlış anlama, kavramın sonraki yüz yılını da özetler gibidir.</p>
<h2>Tanrı öldü: Bir değerler boşluğu</h2>
<p>Üstinsanı anlamak için, Nietzsche'nin Zerdüşt'ün ilk kitabından bir yıl önce, 1882'de yayımladığı bir başka metne bakmak gerekir. <em>Şen Bilim</em>'in 125. bölümünde, güpegündüz elinde fenerle pazar yerinde koşan bir "deli adam", Tanrı'yı aradığını haykırır. İnanmayanlar onunla alay eder. Deli adam onlara döner: Tanrı öldü, der; onu biz öldürdük, sizler ve ben.<sup data-fn="1">1</sup></p>
<p>Bu cümle çoğu zaman bir ateizm bildirisi olarak okunur, ama Nietzsche'nin derdi daha derindir. Ona göre Avrupa kültürü, yüzyıllardır ahlakını, anlam duygusunu ve hakikat anlayışını Hristiyan Tanrı inancına dayandırmıştı. Modern bilim ve eleştirel düşünce bu inancı zayıflattığında, onun üzerine kurulu bütün değerler de dayanaksız kalacaktı. Deli adamın asıl korkusu, insanların bu olayın büyüklüğünü henüz fark etmemesiydi.</p>
<p>Nietzsche bu tehlikeye <strong>nihilizm</strong> adını verdi: En yüksek değerlerin değersizleşmesi. Önümüzde iki yol vardı. Ya hiçbir şeye inanmayan, konforlu ve sığ bir hayata razı olacaktık ya da değerleri yeniden yaratmanın zor yolunu seçecektik.</p>
<h2>Son insan ve üstinsan</h2>
<p>Zerdüşt, kalabalığa üstinsanın karşıtını da tarif eder: <strong>son insan</strong>. Son insan risk almaz, büyük tutkular taşımaz, her şeyi küçültür. Küçük zevkleri, rahatı ve sağlığı vardır; herkes aynı şeyi ister, herkes aynıdır. "Mutluluğu biz icat ettik," der son insanlar ve göz kırpar.<sup data-fn="2">2</sup> Kalabalığın tepkisi ironiktir: Zerdüşt'ten kendilerine bu son insanı vermesini isterler.</p>
<p>Üstinsan ise bunun tersidir; ama bir tür ya da ırk değil, bir <strong>yön</strong>dür. Nietzsche'nin sık kullandığı <em>Selbstüberwindung</em>, yani "kendini aşma" kavramı burada belirleyicidir. Üstinsan, Tanrı'nın ölümünden sonra değerleri dışarıdan hazır almak yerine kendisi yaratan, kendi yaşamını bir sanat eseri gibi biçimlendirmeye cesaret eden insandır.</p>
<blockquote>
<p>İnsan, hayvan ile üstinsan arasına gerilmiş bir iptir: bir uçurumun üzerindeki ip.</p>
<p><cite>Friedrich Nietzsche, <em>Böyle Buyurdu Zerdüşt</em>, Önsöz, 4 (editoryal çeviri)</cite></p>
</blockquote>
<p>İpin imgesi bilinçli olarak seçilmiştir. İnsan bir varış noktası değil, bir geçiştir. İpin üzerinde durmak tehlikelidir, geri dönmek de, durup beklemek de. Önsözdeki ip cambazı sahnesi bu yüzden trajik biçimde sona erer: Cambaz, arkasından gelen bir soytarının üzerinden atlamasıyla dengesini kaybeder ve düşer.</p>
<aside data-callout="bilgi"><p><strong>Kavram sözlüğü</strong></p><p><strong>Übermensch (üstinsan):</strong> Kendini aşarak yeni değerler yaratan insan idesi. Türkçede zaman zaman "üstün insan" olarak çevrilse de bu çeviri, kavramı bir üstünlük hiyerarşisi gibi gösterdiği için yanıltıcıdır. <strong>Son insan (der letzte Mensch):</strong> Rahatı her şeyin üstünde tutan, tutkusuz ve sığ insan tipi. <strong>Güç istenci (Wille zur Macht):</strong> Nietzsche'ye göre canlıların temel itkisi; kendini aşma ve genişleme yönelimi. <strong>Bengi dönüş (ewige Wiederkunft):</strong> Her şeyin aynı sırayla sonsuz kez tekrarlanacağı düşüncesi. <strong>Amor fati:</strong> "Yazgı sevgisi"; olanı yalnızca katlanılan değil, sevilen bir şey olarak kabullenmek.</p>
</aside><h2>Bengi dönüş: En büyük ağırlık</h2>
<p>Nietzsche'nin üstinsanla birlikte düşündüğü en çarpıcı fikir, <em>Şen Bilim</em>'in 341. bölümünde bir düşünce deneyi olarak ortaya çıkar.<sup data-fn="3">3</sup> Bir gece, en yalnız anınızda bir cin size yaklaşıp, şu anda yaşadığınız ve bugüne kadar yaşadığınız hayatı aynı sırayla, en küçük ayrıntısına kadar sonsuz kez yeniden yaşamak zorunda olduğunuzu söylese ne yapardınız? Dişlerinizi gıcırdatıp bu cine lanet mi okurdunuz, yoksa ona daha tanrısal bir şey duymadığınızı mı söylerdiniz?</p>
<p>Nietzsche bu soruyu "en büyük ağırlık" olarak adlandırır. Önemli olan, evrenin gerçekten bu şekilde tekrar edip etmediği değil, insanın bu düşünceye nasıl tepki verdiğidir. Hayatını sonsuz kez yeniden yaşamayı isteyecek kadar olumlayabilen insan, üstinsana doğru yol almaktadır. Nietzsche'nin <em>amor fati</em>, yani yazgı sevgisi dediği tutum da budur.<sup data-fn="4">4</sup></p>
<h2>Çarpıtılan bir miras</h2>
<p>Nietzsche 1889'da ağır bir zihinsel çöküş yaşadı ve hayatının son on yılını bakıma muhtaç olarak geçirdi. Bu dönemde yazılarının denetimi, kız kardeşi Elisabeth Förster-Nietzsche'nin eline geçti. Elisabeth, koyu bir milliyetçi ve antisemitti; kocası Bernhard Förster, Paraguay'da "saf" bir Alman kolonisi kurmaya çalışmıştı. Nietzsche ise antisemitizmi açıkça küçümsemiş ve bu evliliğe tepki göstermişti.</p>
<p>Elisabeth, kardeşinin yayımlanmamış notlarını seçip düzenleyerek <em>Güç İstenci</em> adıyla bir kitap hâlinde yayımladı. Bu derleme ve Nietzsche'nin kavramlarının bağlamından koparılmış kullanımları, onun felsefesinin yirminci yüzyılda Nasyonal Sosyalist ideoloji tarafından sahiplenilmesine zemin hazırladı.</p>
<p>Savaştan sonra Walter Kaufmann'ın 1950'de yayımladığı çalışma, Nietzsche'yi bu çarpıtmalardan arındırmada belirleyici oldu.<sup data-fn="5">5</sup> İtalyan filologlar Giorgio Colli ve Mazzino Montinari'nin hazırladığı eleştirel basım ise metinleri, Elisabeth'in müdahalelerinden bağımsız biçimde okumayı mümkün kıldı.<sup data-fn="6">6</sup></p>
<h2>Bugün üstinsanı nasıl okumalı?</h2>
<p>Nietzsche kolay bir düşünür değildir ve onu bütünüyle aklamak da bir başka çarpıtma olur. Yazılarında demokrasiye, eşitlik idealine ve "sürü ahlakına" yönelik sert, zaman zaman aristokratik bir küçümseme vardır. Danimarkalı eleştirmen Georg Brandes onun düşüncesini "aristokratik radikalizm" olarak nitelediğinde, Nietzsche bu tanımı memnuniyetle benimsemişti. Bu yönler, bugünkü okurun eleştirel bir mesafeyle yaklaşması gereken taraflardır.</p>
<p>Ama üstinsan kavramının çekirdeğindeki soru hâlâ canlıdır: Hazır anlamların ve kesin otoritelerin zayıfladığı bir dünyada nasıl yaşamalıyız? Nietzsche'nin cevabı, başkalarının değerlerini sorgusuzca devralmak ya da hiçbir şeye inanmayan bir umursamazlığa çekilmek değildir. Cevabı, yaşamı bir görev olarak üstlenmek, kendimizi sürekli yeniden biçimlendirme cesaretini göstermektir. Ve bu yolculuğun, ipin üzerindeki cambaz gibi, her zaman bir düşme riski taşıdığını kabul etmektir.</p>$kb$, $kb$[{"n":1,"text":"<em>Die fröhliche Wissenschaft</em>, §125, \"Der tolle Mensch\". Metindeki bütün alıntılar Almanca asıllarından editoryal olarak çevrilmiştir."},{"n":2,"text":"<em>Also sprach Zarathustra</em>, Önsöz, §5."},{"n":3,"text":"<em>Die fröhliche Wissenschaft</em>, §341, \"Das grösste Schwergewicht\"."},{"n":4,"text":"<em>Die fröhliche Wissenschaft</em>, §276; ayrıca <em>Ecce Homo</em>, \"Neden bu kadar akıllıyım\", §10."},{"n":5,"text":"Kaufmann (1950)."},{"n":6,"text":"Colli ve Montinari (ed.), <em>Kritische Studienausgabe</em> (1980)."}]$kb$::jsonb, $kb$[{"text":"Nietzsche, F. (1882; genişletilmiş baskı 1887). <em>Die fröhliche Wissenschaft</em>. Chemnitz / Leipzig: Ernst Schmeitzner / E. W. Fritzsch.","url":null},{"text":"Nietzsche, F. (1883–1885). <em>Also sprach Zarathustra. Ein Buch für Alle und Keinen</em>. Chemnitz: Ernst Schmeitzner.","url":null},{"text":"Nietzsche, F. (1980). <em>Sämtliche Werke. Kritische Studienausgabe</em> (G. Colli ve M. Montinari, ed.). Münih / Berlin: dtv / de Gruyter.","url":null},{"text":"Kaufmann, W. (1950). <em>Nietzsche: Philosopher, Psychologist, Antichrist</em>. Princeton: Princeton University Press.","url":null},{"text":"Deleuze, G. (1962). <em>Nietzsche et la philosophie</em>. Paris: Presses Universitaires de France.","url":null},{"text":"Heidegger, M. (1961). <em>Nietzsche</em> (2 cilt). Pfullingen: Neske.","url":null}]$kb$::jsonb, $kb$/art/kapak-nietzsche.svg$kb$, $kb$Gravür üslubunda iki dağ zirvesi, aralarına gerilmiş bir ip, ipin ortasında küçük bir ip cambazı ve arkada bronz bir güneş.$kb$, $kb$Levha XIV — "Uçurumun üzerindeki ip": Zerdüşt'ün önsözündeki ip cambazı sahnesinden esinlenen çizim.$kb$, (select id from public.categories where slug = $kb$felsefe$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-12T06:00:00.000Z$kb$, false, false, true, null, $kb$Nietzsche'nin üstinsan (Übermensch) kavramı ne anlama gelir? Tanrı'nın ölümü, nihilizm, bengi dönüş, amor fati ve kavramın tarihsel çarpıtılması.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$nietzsche$kb$, $kb$varolus$kb$, $kb$nihilizm$kb$, $kb$ahlak-felsefesi$kb$) where a.slug = $kb$nietzsche-ve-ustinsan-kavrami$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$629d6152-564e-5725-b3c4-849effb1d11f$kb$, $kb$uygarliklarin-yukselisi-ve-cokusu$kb$, $kb$Uygarlıkların Yükselişi ve Çöküşü$kb$, $kb$Roma, Hititler, Maya kentleri... Büyük uygarlıklar neden çöker? İbn Haldun'un asabiyetinden karmaşıklığın bedeline, tarihçilerin yüzyıllardır sorduğu soruya verdikleri cevaplar ve bu cevapların sınırları.$kb$, $kb$<p>Hattuşa'nın Boğazkale'deki kalıntıları arasında dolaşırken insanın aklına ister istemez aynı soru gelir: Anadolu'nun büyük bölümüne yüzyıllarca hükmetmiş, Mısır'la eşit güç olarak antlaşma imzalamış bir imparatorluğun başkenti nasıl oldu da birkaç kuşak içinde terk edildi? Tarih, bu sorunun farklı versiyonlarıyla doludur. Uygarlıkların neden yükselip çöktüğü, belki de tarih yazımının en eski ve en kalıcı sorusudur.</p>
<h2>Bir çöl filozofunun döngüsü</h2>
<p>Bu soruyu sistematik biçimde soran ilk düşünürlerden biri, 14. yüzyılda yaşamış Tunuslu tarihçi ve devlet adamı İbn Haldun'du. 1377'de tamamladığı <em>Mukaddime</em>, aslında yazacağı büyük tarih kitabının bir girişi olarak tasarlanmıştı; ama tek başına bir başyapıta dönüştü.<sup data-fn="1">1</sup></p>
<p>İbn Haldun'un kuramının merkezinde <strong>asabiyet</strong> kavramı yer alır: Bir topluluğu bir arada tutan, ortak tehlikelere karşı birlikte hareket etmesini sağlayan dayanışma ve aidiyet duygusu. Ona göre zorlu koşullarda yaşayan göçebe topluluklar güçlü bir asabiyete sahipti ve bu sayede yerleşik devletleri fethedebiliyordu. Ama iktidara gelen hanedan, kentin zenginliği ve konforu içinde zamanla bu dayanışmayı yitiriyordu. İbn Haldun'a göre bir hanedanın ömrü genellikle üç kuşağı, yaklaşık yüz yirmi yılı aşmıyordu: Kuranlar, kurulanı koruyanlar ve mirası tüketenler.</p>
<h2>Gibbon, Spengler, Toynbee</h2>
<p>Avrupa'da çöküş sorusu, büyük ölçüde Roma'nın kaderi üzerinden tartışıldı. Edward Gibbon, 1776 ile 1789 arasında yayımladığı altı ciltlik <em>Roma İmparatorluğu'nun Gerileyişi ve Çöküşü</em>'nde, imparatorluğun çöküşünü erdemlerin yitirilmesine, barbar istilalarına ve Hristiyanlığın yurttaşlık bilincini zayıflatmasına bağladı.<sup data-fn="2">2</sup> Gibbon'un üslubu ve kaynak kullanımı modern tarihçiliği derinden etkiledi; bazı yargıları ise bugün aşırı basitleştirici bulunuyor.</p>
<p>Birinci Dünya Savaşı'nın gölgesinde Oswald Spengler, uygarlıkları doğan, olgunlaşan ve kaçınılmaz olarak ölen organizmalara benzetti. İngiliz tarihçi Arnold Toynbee ise on iki ciltlik dev eserinde daha iyimser bir model önerdi.<sup data-fn="3">3</sup> Ona göre uygarlıklar, karşılaştıkları zorluklara (ister iklim, ister dış tehdit olsun) yaratıcı cevaplar verebildikleri sürece yükseliyordu. Çöküş, yaratıcı azınlığın zamanla yalnızca egemen bir azınlığa dönüşmesiyle başlıyordu.</p>
<h2>Karmaşıklığın bedeli</h2>
<p>1988'de Amerikalı antropolog Joseph Tainter, soruya ekonomik bir açıdan yaklaşan etkili bir kuram geliştirdi.<sup data-fn="4">4</sup> Tainter'a göre toplumlar, sorunlarını çözmek için daha karmaşık kurumlara, daha büyük bürokrasilere ve daha fazla uzmanlaşmaya yatırım yapar. Başlangıçta bu yatırımlar yüksek getiri sağlar. Ama zamanla karmaşıklığa yapılan her yeni yatırımın getirisi azalır; sistemi ayakta tutmanın maliyeti, sağladığı faydayı aşmaya başlar. Bu noktada bir kriz, toplumun daha basit ve daha ucuz örgütlenme biçimlerine geri dönmesine, yani "çöküşe" yol açabilir.</p>
<table>
<thead>
<tr>
<th>Kuram</th>
<th>Düşünür</th>
<th>Temel mekanizma</th>
</tr>
</thead>
<tbody><tr>
<td>Asabiyet döngüsü</td>
<td>İbn Haldun (1377)</td>
<td>Dayanışmanın konfor içinde aşınması</td>
</tr>
<tr>
<td>Ahlaki gerileme</td>
<td>Gibbon (1776–1789)</td>
<td>Yurttaşlık erdemlerinin yitirilmesi</td>
</tr>
<tr>
<td>Meydan okuma ve cevap</td>
<td>Toynbee (1934–1961)</td>
<td>Yaratıcı cevap verme yeteneğinin kaybı</td>
</tr>
<tr>
<td>Karmaşıklığın azalan getirisi</td>
<td>Tainter (1988)</td>
<td>Kurumların maliyetinin faydayı aşması</td>
</tr>
<tr>
<td>Çevresel çöküş</td>
<td>Diamond (2005)</td>
<td>Çevre tahribatı, iklim, komşular ve kötü kararlar</td>
</tr>
<tr>
<td>Laik döngüler</td>
<td>Turchin ve Nefedov (2009)</td>
<td>Nüfus baskısı ve seçkin aşırı üretimi</td>
</tr>
</tbody></table>
<h2>MÖ 1177: Tunç Çağı'nın sonu</h2>
<p>Tarihin en çarpıcı çöküş örneklerinden biri, MÖ 12. yüzyılın başlarında Doğu Akdeniz'de yaşandı. Birkaç on yıl içinde Hitit İmparatorluğu dağıldı, Miken sarayları yakıldı, Ugarit gibi zengin liman kentleri yerle bir oldu; Mısır ise ayakta kalsa da ciddi biçimde zayıfladı.</p>
<p>Arkeolog Eric Cline, bu çöküşün tek bir nedeni olmadığını savunur.<sup data-fn="5">5</sup> Uzun süreli kuraklıklar, depremler, kıtlıklar, iç isyanlar ve kaynaklarda "Deniz Kavimleri" olarak anılan göç dalgaları, birbirine sıkı sıkıya bağlı bir ticaret ağında art arda gerçekleşmişti. Sistemin bir parçasındaki kriz, diğerlerine yayılmıştı. Cline'a göre bu çöküş, küreselleşmiş bir dünyanın kırılganlığına dair erken bir uyarıydı.</p>
<h2>İklim, eşitsizlik ve direnç</h2>
<p>Son yıllarda bilimsel yöntemler çöküş tartışmasına yeni veriler ekledi. 1995'te Meksika'daki Chichancanab Gölü'nün dip tortuları üzerinde yapılan bir çalışma, Klasik Maya uygarlığının birçok kentinin terk edildiği MS 800–1000 dönemine denk gelen şiddetli bir kuraklığın izlerini ortaya koydu.<sup data-fn="6">6</sup> Peter Turchin ve meslektaşları ise tarihsel verileri matematiksel modellerle inceleyerek, nüfus artışı, ücretlerin düşmesi ve seçkin konumlar için yarışan kişi sayısının artmasının, siyasi istikrarsızlık dönemlerini öngörmede güçlü göstergeler olduğunu öne sürdü.<sup data-fn="7">7</sup></p>
<p>Jared Diamond'ın 2005'te yayımladığı <em>Çöküş</em> kitabı ise konuyu geniş kitlelere taşıdı. Diamond, çevresel tahribat, iklim değişikliği, düşman komşular, ticaret ortaklarının kaybı ve toplumun bu sorunlara verdiği cevaplar olmak üzere beş etken üzerinde durdu. Kitap ilgi gördüğü kadar eleştirildi de. Bir grup arkeolog ve antropolog, 2010'da yayımladıkları derlemede, "çöküş" olarak anlatılan pek çok olayın aslında topluluklar için bir son değil, bir dönüşüm ve uyum süreci olduğunu vurguladı.<sup data-fn="8">8</sup></p>
<h2>Çöküş mü, dönüşüm mü?</h2>
<p>Bu tartışmanın en bilinen örneği yine Roma'dır. Tarihçi Peter Brown'un öncülüğünü yaptığı yaklaşım, Batı Roma İmparatorluğu'nun yıkılışını bir "çöküş"ten çok, Geç Antik Çağ'ın yeni dinsel, kültürel ve siyasi biçimlerine doğru yaşanan bir dönüşüm olarak okudu. Bryan Ward-Perkins ise 2005'te yayımladığı kitapta arkeolojik verileri öne çıkararak bu iyimser tabloya itiraz etti: Çanak çömlek kalitesinden bina boyutlarına kadar pek çok gösterge, gündelik yaşam standartlarında gerçek ve sert bir düşüşe işaret ediyordu.<sup data-fn="9">9</sup></p>
<p>Unutulmaması gereken bir başka gerçek de şudur: Roma'nın doğu yarısı, başkenti Konstantinopolis'te, bin yıl daha yaşadı. "Roma'nın çöküşü" dediğimiz olay, kimin, nerede ve hangi ölçütle baktığına göre çok farklı görünebilir.</p>
<p>Belki de uygarlıklar tarihinden çıkarılacak en sağlam ders, tek nedenli açıklamalara karşı temkinli olmaktır. Çöküşler genellikle iklim, ekonomi, siyaset ve toplumsal dayanışmanın aynı anda zorlandığı anlarda gerçekleşir. İbn Haldun'un altı yüz yıl önce işaret ettiği gibi, bir toplumu ayakta tutan şey yalnızca zenginliği ya da ordusu değil, insanlarının ortak bir geleceğe inanma ve onun için birlikte hareket etme kapasitesidir.</p>$kb$, $kb$[{"n":1,"text":"İbn Haldun, <em>Mukaddime</em> (1377)."},{"n":2,"text":"Gibbon (1776–1789)."},{"n":3,"text":"Toynbee (1934–1961). Spengler'in eseri <em>Der Untergang des Abendlandes</em> 1918–1922 arasında iki cilt olarak yayımlanmıştır."},{"n":4,"text":"Tainter (1988)."},{"n":5,"text":"Cline (2014)."},{"n":6,"text":"Hodell, Curtis ve Brenner (1995)."},{"n":7,"text":"Turchin ve Nefedov (2009)."},{"n":8,"text":"McAnany ve Yoffee (2010)."},{"n":9,"text":"Ward-Perkins (2005)."}]$kb$::jsonb, $kb$[{"text":"İbn Haldun (1377). <em>Mukaddime</em>. Türkçesi: Süleyman Uludağ, İstanbul: Dergâh Yayınları.","url":null},{"text":"Gibbon, E. (1776–1789). <em>The History of the Decline and Fall of the Roman Empire</em>. Londra: Strahan &amp; Cadell.","url":null},{"text":"Toynbee, A. J. (1934–1961). <em>A Study of History</em> (12 cilt). Londra: Oxford University Press.","url":null},{"text":"Tainter, J. A. (1988). <em>The Collapse of Complex Societies</em>. Cambridge: Cambridge University Press.","url":null},{"text":"Diamond, J. (2005). <em>Collapse: How Societies Choose to Fail or Succeed</em>. New York: Viking.","url":null},{"text":"McAnany, P. A. ve Yoffee, N. (ed.) (2010). <em>Questioning Collapse: Human Resilience, Ecological Vulnerability, and the Aftermath of Empire</em>. Cambridge: Cambridge University Press.","url":null},{"text":"Cline, E. H. (2014). <em>1177 B.C.: The Year Civilization Collapsed</em>. Princeton: Princeton University Press.","url":null},{"text":"Hodell, D. A., Curtis, J. H. ve Brenner, M. (1995). Possible role of climate in the collapse of Classic Maya civilization. <em>Nature</em>, 375, 391–394.","url":"https://doi.org/10.1038/375391a0"},{"text":"Turchin, P. ve Nefedov, S. A. (2009). <em>Secular Cycles</em>. Princeton: Princeton University Press.","url":null},{"text":"Ward-Perkins, B. (2005). <em>The Fall of Rome and the End of Civilization</em>. Oxford: Oxford University Press.","url":null}]$kb$::jsonb, $kb$/art/kapak-uygarliklar.svg$kb$, $kb$Lacivert gökyüzü altında bir ufuk çizgisi boyunca sıralanmış basamaklı bir zigurat, piramit, sütunlu tapınak ve kubbe silüetleri; önde kırık sütunlar.$kb$, $kb$Levha XV — Uygarlıkların silüetleri ve onların üzerinden geçen yükseliş ve düşüş eğrisi.$kb$, (select id from public.categories where slug = $kb$tarih$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-10-29T06:00:00.000Z$kb$, false, false, true, null, $kb$Uygarlıklar neden yükselir ve çöker? İbn Haldun, Gibbon, Toynbee, Tainter ve Diamond'ın kuramları; Tunç Çağı çöküşü, Maya ve Roma örnekleri.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$uygarliklar$kb$, $kb$tarih-kurami$kb$, $kb$ibn-haldun$kb$, $kb$antik-cag$kb$) where a.slug = $kb$uygarliklarin-yukselisi-ve-cokusu$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$d29cb0d3-8149-5ba9-9a9e-2073f27e81fc$kb$, $kb$hayatin-kodu-dna-nasil-okunur$kb$, $kb$Hayatın Kodu: DNA Nasıl Okunur?$kb$, $kb$Dört harfli bir alfabeyle yazılmış üç milyar harflik bir metin: insan genomu. Çift sarmalın keşfinden genomun tamamının okunmasına ve onu düzeltebilen araçlara uzanan yetmiş yılın hikâyesi.$kb$, $kb$<p>Vücudunuzdaki hücrelerin neredeyse her birinde, uç uca eklendiğinde yaklaşık iki metre uzunluğa ulaşan bir molekül bulunur. Bu molekül, birkaç mikrometrelik bir çekirdeğe katlanmış hâlde, sizi oluşturan proteinlerin tarifini taşır. Ve bu tarif yalnızca dört harften oluşan bir alfabeyle yazılmıştır. DNA'nın hikâyesi, bu alfabenin nasıl keşfedildiğinin, nasıl okunmaya başlandığının ve bugün nasıl düzeltilebildiğinin hikâyesidir.</p>
<h2>Nükleinden çift sarmala</h2>
<p>1869'da İsviçreli hekim Friedrich Miescher, hastane sargılarındaki irinden elde ettiği beyaz kan hücrelerinin çekirdeklerinde, fosfor bakımından zengin, bilinmeyen bir madde buldu ve buna "nüklein" adını verdi. Ancak bu maddenin kalıtımla ilgisi uzun süre anlaşılamadı. Kalıtsal bilginin taşıyıcısı olarak çok daha karmaşık yapılı proteinler daha olası görünüyordu.</p>
<p>1944'te Oswald Avery, Colin MacLeod ve Maclyn McCarty, zararsız bir bakteri suşunu hastalık yapan bir suşa dönüştüren maddenin protein değil DNA olduğunu gösterdi.<sup data-fn="1">1</sup> 1952'de Alfred Hershey ve Martha Chase'in virüslerle yaptığı deney bu sonucu güçlendirdi. Artık soru şuydu: Bu molekül bilgiyi nasıl taşıyordu?</p>
<p>Cevap, 1953 baharında <em>Nature</em> dergisinin aynı sayısında yayımlanan üç makaleyle geldi. James Watson ve Francis Crick, DNA'nın birbirine dolanan iki zincirden oluşan bir <strong>çift sarmal</strong> olduğunu öne sürdü.<sup data-fn="2">2</sup> Aynı sayıda yer alan makalelerden biri, King's College London'da Rosalind Franklin ve öğrencisi Raymond Gosling'in elde ettiği X-ışını kırınım verilerini sunuyordu.<sup data-fn="3">3</sup> Franklin'in verileri, özellikle de "Fotoğraf 51" olarak bilinen görüntü, modelin kurulmasında belirleyici olmuştu; ama bu veriler Watson ve Crick'e, Franklin'in bilgisi dışında gösterilmişti. 1962 Nobel Fizyoloji veya Tıp Ödülü Watson, Crick ve Maurice Wilkins'e verildi. Franklin 1958'de, 37 yaşında hayatını kaybetmişti; Nobel ödülleri ölümünden sonra verilmez.</p>
<h2>Dört harfli alfabe</h2>
<p>DNA'nın iki zinciri, dört farklı <strong>baz</strong> arasındaki eşleşmelerle birbirine bağlanır: Adenin (A) her zaman timinle (T), guanin (G) her zaman sitozinle (C) eşleşir. Bu basit kural, Watson ve Crick'in makalesinin sonunda neredeyse alçakgönüllü bir cümleyle işaret ettiği gibi, kopyalamanın mekanizmasını da içinde taşır: Zincirlerden biri, diğerinin şablonudur.</p>
<p>İnsan genomu yaklaşık 3,1 milyar baz çiftinden oluşur. Bunların yalnızca yüzde bir ila ikisi doğrudan protein kodlar; protein kodlayan gen sayısı ise yaklaşık 20.000'dir. Genomun geri kalanı uzun süre "çöp DNA" olarak görüldü; bugün bu bölgelerin önemli bir kısmının genlerin ne zaman ve nerede açılıp kapanacağını düzenlediği biliniyor.</p>
<aside data-callout="bilgi"><p><strong>Bir kodon nasıl okunur?</strong></p><p>Hücre, DNA'daki bir genin kopyasını önce haberci RNA'ya aktarır (transkripsiyon). Ardından ribozomlar bu RNA'yı üçer harflik "kelimeler", yani kodonlar hâlinde okur (translasyon). Dört harften oluşan üçlülerle 64 farklı kodon yazılabilir; bunlar 20 amino asidi ve "dur" işaretlerini kodlar. Örneğin AUG kodonu hem metiyonin amino asidini hem de okumanın başlangıcını belirtir; UAA, UAG ve UGA ise okumayı durdurur. 1961'de Marshall Nirenberg ve Heinrich Matthaei, yalnızca urasilden oluşan yapay bir RNA'nın yalnızca fenilalaninden oluşan bir protein ürettiğini göstererek bu kodun ilk "kelimesini" çözdü.<sup data-fn="4">4</sup></p>
</aside><h2>Okumayı öğrenmek: Dizileme</h2>
<p>Bir genomu okumak, harflerin sırasını, yani <strong>diziyi</strong> belirlemek demektir. 1977'de Frederick Sanger'ın geliştirdiği yöntem, DNA dizilemeyi pratik hâle getirdi ve Sanger'a ikinci Nobel Kimya Ödülü'nü kazandırdı.<sup data-fn="5">5</sup></p>
<p>1990'da başlayan İnsan Genom Projesi, bu yöntemi devasa bir ölçeğe taşıdı. 2001'de genomun ilk taslağı yayımlandı;<sup data-fn="6">6</sup> proje 2003'te tamamlandığında yaklaşık 2,7 milyar dolara mal olmuştu. Ancak "tamamlanmış" genomda bile, tekrar eden dizilerden oluşan ve okunması çok zor olan bölgelerde yüzde sekize yakın boşluk kalmıştı. Bu boşluklar ancak 2022'de, yeni uzun okuma teknolojileri sayesinde kapatılabildi.<sup data-fn="7">7</sup> Bugün bir insan genomunu dizilemenin maliyeti, birkaç yüz dolar mertebesine kadar indi.</p>
<table>
<thead>
<tr>
<th>Yıl</th>
<th>Gelişme</th>
</tr>
</thead>
<tbody><tr>
<td>1869</td>
<td>Miescher, "nüklein"i keşfetti</td>
</tr>
<tr>
<td>1944</td>
<td>Avery ve meslektaşları, kalıtsal maddenin DNA olduğunu gösterdi</td>
</tr>
<tr>
<td>1953</td>
<td>Çift sarmal yapı yayımlandı</td>
</tr>
<tr>
<td>1961</td>
<td>Genetik kodun ilk kelimesi çözüldü</td>
</tr>
<tr>
<td>1977</td>
<td>Sanger dizileme yöntemi geliştirildi</td>
</tr>
<tr>
<td>2001–2003</td>
<td>İnsan genomunun taslağı ve "tamamlanmış" sürümü yayımlandı</td>
</tr>
<tr>
<td>2012</td>
<td>CRISPR-Cas9'un programlanabilir bir araç olduğu gösterildi</td>
</tr>
<tr>
<td>2022</td>
<td>Boşluksuz ilk insan genomu dizisi yayımlandı</td>
</tr>
</tbody></table>
<h2>Okumaktan yazmaya: CRISPR</h2>
<p>2012'de Emmanuelle Charpentier ve Jennifer Doudna'nın ekipleri, bakterilerin virüslere karşı kullandığı bir savunma sistemini, DNA'yı istenen noktadan kesebilen programlanabilir bir araca dönüştürdü.<sup data-fn="8">8</sup> <strong>CRISPR-Cas9</strong> adı verilen bu araç, genetik mühendisliği önceki yöntemlere göre çok daha kolay, ucuz ve hassas hâle getirdi. İki araştırmacı 2020 Nobel Kimya Ödülü'nü paylaştı.</p>
<p>Teknolojinin tıbbi kullanımı da hızla geldi. 2023'te orak hücre hastalığı ve beta talasemi için geliştirilen ilk CRISPR tabanlı tedavi, önce Birleşik Krallık'ta, ardından ABD'de onay aldı. Aynı teknoloji ciddi etik soruları da gündeme getirdi: 2018'de Çinli bir araştırmacının, doğacak bebeklerin genomunu kalıtsal biçimde değiştirdiğini açıklaması dünya bilim camiasında sert tepkiyle karşılandı ve araştırmacı ülkesinde hapis cezasına çarptırıldı.</p>
<h2>Onarılan metin</h2>
<p>Üç milyar harflik bir metin, her hücre bölünmesinde kopyalanırken ve her gün güneş ışığı, kimyasallar ve hücrenin kendi metabolizması tarafından hasara uğrarken nasıl bozulmadan kalabiliyor? Cevap, hücrelerin sahip olduğu olağanüstü <strong>DNA onarım</strong> mekanizmalarındadır.</p>
<p>Mardin Savur doğumlu biyokimyacı Aziz Sancar, bu mekanizmalardan biri olan nükleotit kesip çıkarma onarımını, yani hücrelerin özellikle morötesi ışının neden olduğu hasarı nasıl kesip çıkararak düzelttiğini ayrıntılı biçimde ortaya koydu. Bu çalışmaları nedeniyle 2015 Nobel Kimya Ödülü'nü Tomas Lindahl ve Paul Modrich ile paylaştı.<sup data-fn="9">9</sup> Sancar, bilim alanında Nobel ödülü alan ilk Türk bilim insanıdır.</p>
<h2>Kod, kader değildir</h2>
<p>DNA'yı okuyabilmek, onu tam olarak anladığımız anlamına gelmez. Aynı genoma sahip tek yumurta ikizleri bile farklı hastalıklara yakalanabilir, farklı kişiliklere sahip olabilir. Genlerin ne zaman ve ne ölçüde etkin olacağı, çevre koşullarına, beslenmeye, yaşam deneyimlerine ve epigenetik denilen düzenleyici işaretlere bağlıdır.</p>
<p>Belki de DNA metaforunun en yanıltıcı yanı, onu bir kader kitabı gibi düşünmektir. Daha iyi bir benzetme, bir müzik notasıdır: Nota yazılıdır, ama her icra çalgıya, salona ve icracıya göre farklı biçimlenir. Genetik, bize hayatın notalarını okumayı öğretti. Müziğin kendisini anlamak ise hâlâ devam eden bir çabadır.</p>$kb$, $kb$[{"n":1,"text":"Avery, MacLeod ve McCarty (1944)."},{"n":2,"text":"Watson ve Crick (1953)."},{"n":3,"text":"Franklin ve Gosling (1953). Aynı sayıda Maurice Wilkins, Alexander Stokes ve Herbert Wilson'ın makalesi de yer alır."},{"n":4,"text":"Nirenberg ve Matthaei (1961)."},{"n":5,"text":"Sanger ve ark. (1977). Sanger'ın ilk Nobel Kimya Ödülü (1958), insülinin amino asit dizisini belirleme çalışması içindi."},{"n":6,"text":"International Human Genome Sequencing Consortium (2001)."},{"n":7,"text":"Nurk ve ark. (2022)."},{"n":8,"text":"Jinek ve ark. (2012)."},{"n":9,"text":"The Nobel Prize in Chemistry 2015, nobelprize.org."}]$kb$::jsonb, $kb$[{"text":"Avery, O. T., MacLeod, C. M. ve McCarty, M. (1944). Studies on the chemical nature of the substance inducing transformation of pneumococcal types. <em>Journal of Experimental Medicine</em>, 79(2), 137–158.","url":"https://doi.org/10.1084/jem.79.2.137"},{"text":"Watson, J. D. ve Crick, F. H. C. (1953). Molecular structure of nucleic acids: A structure for deoxyribose nucleic acid. <em>Nature</em>, 171, 737–738.","url":"https://doi.org/10.1038/171737a0"},{"text":"Franklin, R. E. ve Gosling, R. G. (1953). Molecular configuration in sodium thymonucleate. <em>Nature</em>, 171, 740–741.","url":"https://doi.org/10.1038/171740a0"},{"text":"Nirenberg, M. W. ve Matthaei, J. H. (1961). The dependence of cell-free protein synthesis in E. coli upon naturally occurring or synthetic polyribonucleotides. <em>PNAS</em>, 47(10), 1588–1602.","url":"https://doi.org/10.1073/pnas.47.10.1588"},{"text":"Sanger, F., Nicklen, S. ve Coulson, A. R. (1977). DNA sequencing with chain-terminating inhibitors. <em>PNAS</em>, 74(12), 5463–5467.","url":"https://doi.org/10.1073/pnas.74.12.5463"},{"text":"International Human Genome Sequencing Consortium (2001). Initial sequencing and analysis of the human genome. <em>Nature</em>, 409, 860–921.","url":"https://doi.org/10.1038/35057062"},{"text":"Nurk, S. ve ark. (2022). The complete sequence of a human genome. <em>Science</em>, 376(6588), 44–53.","url":"https://doi.org/10.1126/science.abj6987"},{"text":"Jinek, M. ve ark. (2012). A programmable dual-RNA–guided DNA endonuclease in adaptive bacterial immunity. <em>Science</em>, 337(6096), 816–821.","url":"https://doi.org/10.1126/science.1225829"},{"text":"Nobel Prize Outreach (2015). The Nobel Prize in Chemistry 2015: Lindahl, Modrich, Sancar.","url":"https://www.nobelprize.org/prizes/chemistry/2015/summary/"}]$kb$::jsonb, $kb$/art/kapak-dna.svg$kb$, $kb$Lacivert zemin üzerinde birbirine dolanan iki sarmal şerit ve aralarındaki bronz basamaklar; arka planda X biçimli kırınım deseni.$kb$, $kb$Levha XVI — Çift sarmal ve arka planda, X-ışını kırınım fotoğraflarındaki karakteristik X desenini anımsatan noktalar.$kb$, (select id from public.categories where slug = $kb$biyoloji$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-10T06:00:00.000Z$kb$, false, false, true, null, $kb$DNA nasıl okunur? Çift sarmalın keşfi, genetik kod, insan genom projesi, CRISPR ve Aziz Sancar'ın Nobel'e uzanan DNA onarımı çalışmaları üzerine.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$genetik$kb$, $kb$dna$kb$, $kb$bilim-tarihi$kb$, $kb$biyoteknoloji$kb$) where a.slug = $kb$hayatin-kodu-dna-nasil-okunur$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$ce26350e-d0ad-549d-b7b7-cac26f1865c8$kb$, $kb$perspektifin-icadi$kb$, $kb$Perspektifin İcadı: Rönesans Ressamları Uzayı Nasıl Çizdi?$kb$, $kb$Bir aynanın önünde yapılan deney, düz bir duvarı derin bir mekâna dönüştürdü. Rönesans perspektifi yalnızca bir çizim tekniği değil, dünyaya bakmanın yeni bir biçimiydi; tek biçimi değil.$kb$, $kb$<p>On beşinci yüzyılın başlarında bir gün, Floransa Katedrali'nin kapısının önünde garip bir gösteri yapıldı. Mimar Filippo Brunelleschi, karşıdaki vaftizhaneyi küçük bir ahşap pano üzerine resmetmişti. Panonun ortasında küçük bir delik vardı. İzleyiciden, panoyu ters çevirip deliğin arkasından bakmasını ve önüne tuttuğu bir aynada resmin yansımasını görmesini istedi. Aynayı indirdiğinde ise gerçek vaftizhaneyi aynı açıdan görüyordu. Anlatılara göre resimle gerçek yapı, neredeyse ayırt edilemeyecek kadar birbirine benziyordu.<sup data-fn="1">1</sup></p>
<h2>Alberti'nin penceresi</h2>
<p>Brunelleschi'nin yöntemini bilinen ilk yazılı kurallara döken kişi, hümanist mimar ve kuramcı Leon Battista Alberti oldu. 1435'te Latince yazdığı <em>De pictura</em> (Resim Üzerine), ertesi yıl İtalyancaya da çevrildi.<sup data-fn="2">2</sup> Alberti, resmin yüzeyini bir <strong>açık pencere</strong> olarak düşünmeyi önerdi: Ressam, bu pencereden görünen sahneyi, sanki camın üzerine çiziyormuş gibi aktarmalıydı.</p>
<p>Bu fikrin arkasında basit ama güçlü bir geometri yatıyordu. Göz tek bir sabit noktadan bakıyorsa, sahnedeki bütün paralel derinlik çizgileri resim düzleminde tek bir noktada, ufuk çizgisi üzerindeki <strong>merkezî noktada</strong>, bugünkü adıyla kaçış noktasında buluşmalıydı.</p>
<figure><img src="/figures/perspektif-insasi.svg" alt="Ufuk çizgisi, kaçış noktası ve ona doğru daralan dama tahtası zemin ile tek noktalı perspektif inşasını gösteren şema." /><figcaption>Tek kaçış noktalı perspektif inşası. Derinlik çizgileri ufuk çizgisindeki kaçış noktasında birleşir; yatay çizgilerin aralıkları uzaklaştıkça daralır.</figcaption></figure><aside data-callout="deney"><p><strong>Tek noktalı perspektif nasıl çizilir?</strong></p><p>Kâğıdın ortasına yakın bir yere yatay bir <strong>ufuk çizgisi</strong> çizin; bu, bakanın göz hizasıdır. Ufuk çizgisi üzerinde tek bir <strong>kaçış noktası</strong> işaretleyin. Kâğıdın alt kenarında eşit aralıklarla noktalar belirleyip her birini kaçış noktasına bağlayın: Bunlar, zemindeki derinlik çizgileridir. Ardından alt kenara paralel yatay çizgiler çizin, ama bu çizgilerin aralıklarını yukarı çıktıkça giderek daraltın. Ortaya çıkan dama tahtası, düz kâğıt üzerinde derinlik yanılsaması yaratır.</p>
</aside><h2>Duvarı delen tonoz</h2>
<p>Bu yeni dilin bilinen en erken ve en çarpıcı örneklerinden biri, Masaccio'nun Floransa'daki Santa Maria Novella kilisesi için 1425–1427 dolaylarında yaptığı <em>Kutsal Üçleme</em> freskidir. Kilisenin düz duvarına bakan biri, karşısında kasetli bir tonozla örtülü, derin bir şapel görür. Resmin içindeki bütün derinlik çizgileri, izleyicinin göz hizasında, tek bir noktada buluşur. Kilisenin mimarisi, resmin içinde kesintisiz devam ediyor gibidir.</p>
<h2>Bağdat'tan Floransa'ya</h2>
<p>Rönesans perspektifi çoğu zaman tamamen Avrupalı bir icat olarak anlatılır. Oysa bu hikâyenin önemli bir halkası Kahire ve Basra'dan geçer. 11. yüzyılda İbnü'l-Heysem'in yazdığı <em>Kitâbü'l-Menâzır</em> (Optik Kitabı), görmenin, nesnelerin her noktasından göze ulaşan ışınlarla gerçekleştiğini savunan kapsamlı bir kuram ortaya koymuştu. Eser 12. yüzyılın sonu ya da 13. yüzyılın başında Latinceye çevrildi ve Avrupa'da optik üzerine düşünenlerin temel başvuru kaynaklarından biri oldu.</p>
<p>Floransalı heykeltıraş Lorenzo Ghiberti, 15. yüzyılın ortalarında yazdığı <em>Commentarii</em>'de bu optik geleneğe, İbnü'l-Heysem'in Latince adı "Alhazen" üzerinden doğrudan atıfta bulunuyordu. Sanat tarihçisi Hans Belting, 2008'de yayımladığı kitabında perspektifin, Arap optik biliminin bir görme kuramını Batı'nın bir resim kuramına dönüştürmesiyle doğduğunu ileri sürdü.<sup data-fn="3">3</sup> Ancak bu karşılaşmanın ilginç bir paradoksu vardır: Optik bilgiyi üreten İslam dünyasının görsel sanatları, bu bilgiyi resim yapmak için kullanmamayı tercih etti.</p>
<h2>Başka bir görme biçimi: Minyatür</h2>
<p>Osmanlı ve İran minyatür geleneğinde mekân, tek bir gözün tek bir noktadan gördüğü gibi değil, bir bütün olarak, bilinen ve anlamlı olan her şeyin aynı anda görülebileceği biçimde düzenlenir. Bir sarayın hem içi hem dışı, bir kentin hem sokakları hem binaları aynı sayfada yer alabilir. 16. yüzyılda Matrakçı Nasuh'un Irakeyn seferinin güzergâhı üzerindeki kentleri betimlediği minyatürler, hem harita hem resim gibi işleyen eşsiz örneklerdir.</p>
<p>Bu bir "eksiklik" değil, bir seçimdi. Minyatür sanatı, bireysel ve geçici bir bakışı değil, kalıcı ve ideal olanı göstermeyi amaçlıyordu. Orhan Pamuk'un <em>Benim Adım Kırmızı</em> romanı, 16. yüzyıl İstanbul'unda nakkaşların Venedik usulü perspektif ve portre resmiyle karşılaşmasının yarattığı derin gerilimi, tam da bu iki görme biçiminin çatışması olarak anlatır.<sup data-fn="4">4</sup></p>
<table>
<thead>
<tr>
<th>Dönem</th>
<th>Gelişme</th>
</tr>
</thead>
<tbody><tr>
<td>11. yüzyıl</td>
<td>İbnü'l-Heysem'in <em>Kitâbü'l-Menâzır</em>'ı</td>
</tr>
<tr>
<td>Yaklaşık 1200</td>
<td>Eserin Latince çevirisi (<em>De aspectibus</em>)</td>
</tr>
<tr>
<td>1415–1425 dolayları</td>
<td>Brunelleschi'nin ayna deneyleri</td>
</tr>
<tr>
<td>1425–1427 dolayları</td>
<td>Masaccio'nun <em>Kutsal Üçleme</em>'si</td>
</tr>
<tr>
<td>1435–1436</td>
<td>Alberti'nin <em>De pictura</em> / <em>Della pittura</em>'sı</td>
</tr>
<tr>
<td>1525</td>
<td>Dürer'in perspektif düzeneklerini anlatan <em>Underweysung der Messung</em>'u</td>
</tr>
</tbody></table>
<h2>Perspektif bir simge midir?</h2>
<p>Alman sanat tarihçisi Erwin Panofsky, 1927'de yayımladığı ünlü makalesinde perspektifin, görmenin "doğal" ve "doğru" bir aktarımı olmadığını, belirli bir dünya görüşünün <strong>simgesel biçimi</strong> olduğunu savundu.<sup data-fn="5">5</sup> Gerçek görme iki gözle, hareket ederek ve kavisli bir retina üzerinde gerçekleşir; tek bir sabit göze göre kurulan perspektif ise matematiksel olarak tutarlı, homojen ve sonsuz bir uzay varsayar. Panofsky'ye göre bu, Rönesans'ın dünyayı bireysel bir öznenin bakışına göre düzenleyen yeni anlayışının görsel ifadesiydi.</p>
<p>Perspektif, sonraki yüzyıllarda Batı resminin neredeyse tartışmasız kuralı hâline geldi. Fotoğraf makinesinin icadı, bu kuralı mekanik bir kesinliğe kavuşturdu. Ama 19. yüzyılın sonundan itibaren Cézanne'ın ve ardından kübistlerin tablolarında perspektif yeniden kırılmaya başladı. Ressamlar bir nesneyi aynı anda birden fazla açıdan göstererek, ironik biçimde, minyatür ustalarının yüzyıllar önce yaptığı tercihe yaklaştı.</p>
<p>Belki de perspektifin hikâyesinden çıkarılacak ders şudur: Her resim, yalnızca neyin görüldüğünü değil, nasıl görüldüğünü ve kimin gözüyle görüldüğünü de anlatır. Rönesans ressamları bize derinliği çizmeyi öğretti. Minyatür ustaları ise derinliğin, görmenin tek yolu olmadığını hatırlatıyor.</p>$kb$, $kb$[{"n":1,"text":"Brunelleschi'nin deneyini anlatan en ayrıntılı kaynak, ölümünden yaklaşık otuz yıl sonra Antonio Manetti'nin yazdığı biyografidir. Panolar günümüze ulaşmamıştır; deneyin tarihi ve ayrıntıları bu nedenle kesin değildir."},{"n":2,"text":"Alberti (1435). Konunun kapsamlı bir incelemesi için bkz. Edgerton (1975) ve Kemp (1990)."},{"n":3,"text":"Belting (2008)."},{"n":4,"text":"Pamuk (1998)."},{"n":5,"text":"Panofsky (1927)."}]$kb$::jsonb, $kb$[{"text":"Alberti, L. B. (1435). <em>De pictura</em>. İtalyanca sürümü: <em>Della pittura</em> (1436).","url":null},{"text":"Manetti, A. (yak. 1480). <em>Vita di Filippo Brunelleschi</em>.","url":null},{"text":"Panofsky, E. (1927). Die Perspektive als \"symbolische Form\". <em>Vorträge der Bibliothek Warburg 1924–1925</em>, 258–330. Leipzig: Teubner.","url":null},{"text":"Edgerton, S. Y. (1975). <em>The Renaissance Rediscovery of Linear Perspective</em>. New York: Basic Books.","url":null},{"text":"Kemp, M. (1990). <em>The Science of Art: Optical Themes in Western Art from Brunelleschi to Seurat</em>. New Haven: Yale University Press.","url":null},{"text":"Belting, H. (2008). <em>Florenz und Bagdad: Eine westöstliche Geschichte des Blicks</em>. Münih: C. H. Beck.","url":null},{"text":"Pamuk, O. (1998). <em>Benim Adım Kırmızı</em>. İstanbul: İletişim Yayınları.","url":null}]$kb$::jsonb, $kb$/art/kapak-perspektif.svg$kb$, $kb$Kâğıt zemin üzerinde ufuk çizgisindeki tek bir kaçış noktasına doğru daralan dama tahtası zemin ve iki yanda kemerli revaklar.$kb$, $kb$Levha XVII — Tek kaçış noktalı perspektif inşası: bütün derinlik çizgileri ufuktaki bronz noktada buluşur.$kb$, (select id from public.categories where slug = $kb$sanat-ve-kultur$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-07T06:00:00.000Z$kb$, false, false, true, null, $kb$Doğrusal perspektif nasıl icat edildi? Brunelleschi'nin ayna deneyi, Alberti'nin penceresi, Masaccio, İbnü'l-Heysem'in optiği ve minyatür geleneğinin farklı görme biçimi.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$ronesans$kb$, $kb$resim$kb$, $kb$gorsel-kultur$kb$, $kb$minyatur$kb$) where a.slug = $kb$perspektifin-icadi$kb$ on conflict do nothing;
insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values ($kb$0b64a362-5ec1-5ae1-9964-8358b88e13c2$kb$, $kb$ibnul-heysem-ve-deneyin-isigi$kb$, $kb$İbnü'l-Heysem ve Deneyin Işığı$kb$, $kb$Bin yıl önce Kahire'de yazılan bir optik kitabı, görmenin nasıl gerçekleştiğine dair tartışmayı kökünden değiştirdi ve iddiaların deneyle sınanması gerektiğini ısrarla savundu. İbnü'l-Heysem'in mirası neden hâlâ güncel?$kb$, $kb$<p>Karanlık bir odada otururken duvardaki küçük bir delikten içeri sızan ışığın, karşı duvarda dışarıdaki manzaranın soluk ve ters bir görüntüsünü oluşturduğunu fark etmişseniz, insanlığın en eski optik gözlemlerinden birini yeniden yaşamışsınız demektir. Bu olgu Antik Çağ'dan beri biliniyordu. Ama onu sistemli biçimde deneylerle inceleyen ve görmenin doğasına dair büyük bir kuramın parçası hâline getiren kişi, yaklaşık bin yıl önce Kahire'de çalışan bir bilgindi: Ebû Ali el-Hasan ibnü'l-Heysem.</p>
<h2>Basra'dan Kahire'ye</h2>
<p>İbnü'l-Heysem 965 dolaylarında Basra'da doğdu; Avrupa'da Latince adıyla "Alhazen" olarak tanındı. Hayatı hakkında bildiklerimizin önemli bir kısmı, ölümünden çok sonra yazılmış biyografilere dayanır. Bu anlatılara göre Fatımi halifesi Hâkim Biemrillah tarafından Nil'in taşkınlarını düzenlemek üzere Mısır'a davet edildi. Ancak sahada yaptığı incelemeler, böyle bir projenin dönemin imkânlarıyla mümkün olmadığını gösterdi. Hikâyenin devamına göre öfkeli halifenin cezasından korkan İbnü'l-Heysem deli taklidi yaptı ve halifenin ölümüne kadar bir tür ev hapsinde yaşadı.<sup data-fn="1">1</sup> Bu anlatının ne kadarının tarihsel gerçek, ne kadarının sonradan eklenmiş efsane olduğunu bilmiyoruz. Bildiğimiz şey, İbnü'l-Heysem'in 1011–1021 yılları arasında yedi kitaptan oluşan <em>Kitâbü'l-Menâzır</em>'ı, yani Optik Kitabı'nı yazdığıdır.</p>
<h2>Göz mü ışık saçar, nesne mi?</h2>
<p>İbnü'l-Heysem'den önce görme konusunda iki büyük gelenek vardı. Öklid ve Batlamyus gibi matematikçilerin savunduğu <strong>gönderme kuramına</strong> göre gözden çıkan ışınlar nesnelere ulaşıyor ve onları "yokluyordu". Aristoteles'in ve atomcuların savunduğu <strong>alma kuramına</strong> göre ise nesnelerden bir şeyler göze geliyordu. Gönderme kuramı geometrik olarak işlenebilirdi; alma kuramı ise fiziksel açıdan daha makul görünüyordu.</p>
<p>İbnü'l-Heysem iki geleneğin güçlü yanlarını birleştiren yeni bir kuram önerdi. Görülen nesnenin her noktası, ışığı her yöne yayıyordu; görme, bu ışığın göze girmesiyle gerçekleşiyordu. Ama her noktadan gelen sayısız ışın göze ulaşıyorsa, görüntü nasıl olup da karmaşık bir bulanıklığa dönüşmüyordu? İbnü'l-Heysem'in çözümü, gözün yüzeyine dik olarak gelen ışınların ayrıcalıklı olduğunu öne sürmekti. Böylece nesnenin her noktası, gözde tek bir noktaya karşılık geliyor ve düzenli bir görüntü oluşuyordu.<sup data-fn="2">2</sup></p>
<p>Kuramını desteklemek için gündelik deneyimlere başvurdu: Çok parlak bir ışığa baktığımızda gözümüz acır; parlak bir nesneden başımızı çevirdikten sonra bir süre izini görmeye devam ederiz. Bunlar, dışarıdan gelen bir şeyin göze etki ettiğini gösteriyordu.</p>
<h2>Karanlık odada mumlar</h2>
<p><em>Kitâbü'l-Menâzır</em>'ın en çok anılan bölümlerinden biri, karanlık oda üzerine yapılan deneylerdir. İbnü'l-Heysem, karanlık bir odanın dışına birkaç mum ya da kandil yerleştirildiğinde, odanın içinde, açıklığın karşısındaki duvarda her bir alevin ayrı bir ışık lekesi oluşturduğunu gözlemledi. Mumlardan biri örtüldüğünde, ona karşılık gelen leke kayboluyor, diğerleri olduğu gibi kalıyordu. Işık doğrusal yollar izliyor, açıklıktan geçerken kesişiyor ve ters bir görüntü oluşturuyordu.</p>
<figure><img src="/figures/karanlik-oda.svg" alt="Karanlık bir odanın kesiti: dışarıdaki mumdan çıkan ışınlar küçük bir açıklıktan geçip kesişiyor ve arka duvarda ters bir görüntü oluşturuyor." /><figcaption>Karanlık oda ilkesi. Işık ışınları doğrusal yollar izler; dar açıklıktan geçerken kesiştikleri için görüntü ters düşer.</figcaption></figure><aside data-callout="deney"><p><strong>Kendi karanlık odanızı yapın</strong></p><p>Bir ayakkabı kutusunun bir ucuna iğne ile küçük bir delik açın; karşı uçtaki iç yüzeye bir yağlı kâğıt ya da aydınlatıcı bir kâğıt yapıştırın. Kutunun geri kalanını ışık sızdırmayacak biçimde kapatın ve yan tarafa bakmak için küçük bir pencere açın. Deliği aydınlık bir pencereye ya da bir mum alevine doğru tuttuğunuzda, kâğıt üzerinde baş aşağı bir görüntü belirecektir. Deliği büyüttükçe görüntünün parlaklaştığını ama bulanıklaştığını gözlemleyin.</p>
</aside><h2>Sınayarak bilmek</h2>
<p>İbnü'l-Heysem'i yalnızca bir optikçi olarak değil, bir yöntem düşünürü olarak da önemli kılan, bilgiye ulaşma biçimine dair ısrarıdır. Eserlerinde sık kullandığı <em>i'tibâr</em> kavramı, bir iddiayı düzenli gözlem ve deneyle sınamak anlamına gelir. Deneylerini tekrarlanabilir biçimde tarif etmeye özen gösterdi; ölçümlerinde kullandığı düzenekleri ayrıntılı olarak betimledi.</p>
<p>Batlamyus'un eserlerine yönelttiği eleştirileri topladığı <em>Batlamyus Üzerine Şüpheler</em> adlı çalışmasında, hakikati arayan kişinin eskilerin yazdıklarına, yazarları ne kadar saygın olursa olsun, körü körüne güvenmemesi gerektiğini savundu. Ona göre gerçek araştırmacı, okuduğu her şeyi eleştiriden geçirmeli ve bu eleştiriyi kendine de yöneltmeliydi. Bugün "bilimsel şüphecilik" dediğimiz tavrın bu denli açık ifadeleri, dönemin herhangi bir dilinde pek az bulunur.</p>
<h2>Latinceye geçen ışık</h2>
<p><em>Kitâbü'l-Menâzır</em>, 12. yüzyılın sonu ya da 13. yüzyılın başında <em>De aspectibus</em> ya da <em>Perspectiva</em> adıyla Latinceye çevrildi. Bu çeviri, Avrupa'da optik biliminin temel metni hâline geldi. 13. yüzyılda Roger Bacon, Witelo ve John Pecham'ın optik üzerine yazdıkları eserler, büyük ölçüde İbnü'l-Heysem'in kuramına dayanıyordu. 1572'de Basel'de Friedrich Risner tarafından basılan Latince edisyon, eseri daha da geniş bir çevreye ulaştırdı.</p>
<p>Bu zincirin önemli halkalarından biri Johannes Kepler'dir. Kepler 1604'te yayımladığı ve Witelo'nun optiğine "ekler" olarak sunduğu kitabında, görüntünün gözün merceği tarafından retina üzerinde ters olarak oluşturulduğunu gösterdi.<sup data-fn="3">3</sup> İbnü'l-Heysem'in karanlık odası, Kepler'in elinde gözün kendisinin bir modeline dönüşmüştü.</p>
<h2>Bir mirasın devamı</h2>
<p>İbnü'l-Heysem'in açtığı yol İslam dünyasında da sürdü. 14. yüzyılın başında Tebriz'de çalışan Kemaleddin el-Farisî, Optik Kitabı üzerine yazdığı kapsamlı şerhte, içi su dolu cam küreler kullanarak gökkuşağının oluşumunu açıklayan deneyler yaptı. Yaklaşık aynı yıllarda Avrupa'da Freiburglu Theodoric de benzer sonuçlara ulaşmıştı. 16. yüzyılda İstanbul'da rasathane kuran Takiyüddin de optik üzerine bir eser kaleme aldı.</p>
<p>UNESCO, 2015'i Uluslararası Işık Yılı ilan ettiğinde, bu kutlamanın vesilelerinden biri olarak <em>Kitâbü'l-Menâzır</em>'ın yazılışının bininci yılını da andı. İbnü'l-Heysem'in asıl mirası, belki de tek bir buluştan çok bir tutumdur: Bir iddianın değerini, onu kimin söylediğine değil, sınanmaya ne kadar dayandığına göre ölçmek. Bin yıl sonra da bu tutum, bilimin en değerli ışığı olmaya devam ediyor.</p>$kb$, $kb$[{"n":1,"text":"Bu anlatılar özellikle 13. yüzyıl biyografi yazarı İbnü'l-Kıftî'ye dayanır ve tarihçiler tarafından temkinle karşılanır."},{"n":2,"text":"Sabra (1989); Lindberg (1976); Smith (2001)."},{"n":3,"text":"Kepler (1604)."}]$kb$::jsonb, $kb$[{"text":"Sabra, A. I. (çev. ve ed.) (1989). <em>The Optics of Ibn al-Haytham, Books I–III: On Direct Vision</em> (2 cilt). Londra: The Warburg Institute.","url":null},{"text":"Lindberg, D. C. (1976). <em>Theories of Vision from al-Kindi to Kepler</em>. Chicago: University of Chicago Press.","url":null},{"text":"Smith, A. M. (2001). Alhacen's Theory of Visual Perception. <em>Transactions of the American Philosophical Society</em>, 91(4–5).","url":null},{"text":"Kepler, J. (1604). <em>Ad Vitellionem Paralipomena, quibus Astronomiae Pars Optica traditur</em>. Frankfurt: Marnius &amp; Aubrius.","url":null},{"text":"Al-Khalili, J. (2010). <em>Pathfinders: The Golden Age of Arabic Science</em>. Londra: Allen Lane.","url":null},{"text":"Belting, H. (2008). <em>Florenz und Bagdad: Eine westöstliche Geschichte des Blicks</em>. Münih: C. H. Beck.","url":null}]$kb$::jsonb, $kb$/art/kapak-ibnul-heysem.svg$kb$, $kb$Lacivert zemin üzerinde karanlık bir oda kesiti: dışarıdaki mum alevinden çıkan ışınlar küçük bir delikten geçip kesişiyor ve arka duvarda ters bir görüntü oluşturuyor.$kb$, $kb$Levha XVIII — Karanlık oda: Işık ışınları dar bir açıklıktan geçerken kesişir ve görüntüyü ters çevirir.$kb$, (select id from public.categories where slug = $kb$bilim$kb$), $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'published', $kb$2026-11-21T06:00:00.000Z$kb$, true, false, true, null, $kb$İbnü'l-Heysem kimdir? Kitâbü'l-Menâzır, görme kuramı, karanlık oda deneyleri, deneye dayalı yöntem ve Avrupa bilimine etkisi üzerine kaynaklı bir inceleme.$kb$) on conflict (slug) do nothing;
insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in ($kb$bilim-tarihi$kb$, $kb$optik$kb$, $kb$bilimsel-yontem$kb$, $kb$islam-bilim-tarihi$kb$) where a.slug = $kb$ibnul-heysem-ve-deneyin-isigi$kb$ on conflict do nothing;

-- Topluluk açılış paylaşımları
insert into public.posts (id, author_id, kind, body, article_id, created_at) values ($kb$00000000-0000-4000-8000-00000000c001$kb$, $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'soru', $kb$Haftanın sorusu: Bir bilimsel kuramı "güzel" bulmak, onun doğru olduğuna dair bir ipucu olabilir mi? Paul Dirac ve Hermann Weyl gibi fizikçiler matematiksel güzelliği açıkça bir rehber olarak gördü. Siz ne düşünüyorsunuz?$kb$, (select id from public.articles where slug = $kb$matematigin-evrensel-dili$kb$), $kb$2026-12-06T18:30:00.000Z$kb$) on conflict (id) do nothing;
insert into public.posts (id, author_id, kind, body, article_id, created_at) values ($kb$00000000-0000-4000-8000-00000000c002$kb$, $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'kesif', $kb$Göbeklitepe'de 1995'ten beri süren kazılar, avcı-toplayıcıların anıtsal yapılar inşa edebildiğini gösterdi. Bugün Taş Tepeler projesi kapsamında bölgede onlarca benzer yerleşim araştırılıyor. Yazımız bu tartışmanın nereden nereye geldiğini anlatıyor.$kb$, (select id from public.articles where slug = $kb$gobeklitepe-insanlik-tarihini-nasil-degistirdi$kb$), $kb$2026-12-04T10:15:00.000Z$kb$) on conflict (id) do nothing;
insert into public.posts (id, author_id, kind, body, article_id, created_at) values ($kb$00000000-0000-4000-8000-00000000c003$kb$, $kb$00000000-0000-4000-8000-0000000000b1$kb$, 'dusunce', $kb$Topluluk alanına hoş geldiniz. Burası kısa düşüncelerin, okuma notlarının ve iyi soruların yeri. Tek kuralımız: Fikirleri eleştirin, insanları değil; iddialarınızı mümkün olduğunca kaynakla destekleyin.$kb$, null, $kb$2026-12-01T09:00:00.000Z$kb$) on conflict (id) do nothing;

commit;
