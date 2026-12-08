/**
 * Kategori tanımları — hem yerel önizleme modunda hem de seed.sql üretiminde
 * kullanılır. Sıralama, Romen rakamlı "Bölüm" numaralarını belirler.
 */
export interface CategorySeed {
  slug: string;
  name: string;
  numeral: string;
  description: string;
  long_description: string;
  subtopics: string[];
  cover_image: string;
  show_in_nav: boolean;
}

export const CATEGORY_SEEDS: CategorySeed[] = [
  {
    slug: "bilim",
    name: "Bilim",
    numeral: "I",
    description: "Bilimsel yöntemin, keşiflerin ve bilgimizin sınırlarını zorlayan araştırmaların izinde.",
    long_description:
      "Bilim bir bilgi yığını değil, yanılma ihtimalini ciddiye alan bir sorgulama biçimidir. Bu bölümde deneyin doğuşundan kuantum kuramının şaşırtıcı sonuçlarına kadar, bilginin nasıl üretildiğini ve neden güvenilir olduğunu konuşuyoruz.",
    subtopics: ["Bilimsel yöntem", "Bilim tarihi", "Optik", "Kuantum", "Deney"],
    cover_image: "/art/kategori-bilim.svg",
    show_in_nav: true,
  },
  {
    slug: "felsefe",
    name: "Felsefe",
    numeral: "II",
    description: "Varlık, bilgi, ahlak ve anlam üzerine; düşüncenin en eski ve en güncel soruları.",
    long_description:
      "Felsefe, cevaplardan çok soruların kalitesiyle ilgilenir. Platon'un mağarasından Nietzsche'nin üstinsanına, özgür iradeden bilincin doğasına uzanan bu bölüm, düşünmenin kendisini düşünmeye davet ediyor.",
    subtopics: ["Metafizik", "Epistemoloji", "Etik", "Zihin felsefesi", "Antik felsefe", "Varoluş"],
    cover_image: "/art/kategori-felsefe.svg",
    show_in_nav: true,
  },
  {
    slug: "tarih",
    name: "Tarih",
    numeral: "III",
    description: "Uygarlıklar, fikirler ve insanlar: geçmişin bugüne bıraktığı izler.",
    long_description:
      "Tarih, olmuş olanın kaydı olduğu kadar, bugünü anlamanın da en güçlü aracıdır. Antik bilimin doğuşundan uygarlıkların yükselişine ve çöküşüne, kaynaklara dayanan anlatılarla geçmişin içinden geçiyoruz.",
    subtopics: ["Antik Çağ", "Bilim tarihi", "Uygarlıklar", "Anadolu", "Tarih kuramı"],
    cover_image: "/art/kategori-tarih.svg",
    show_in_nav: true,
  },
  {
    slug: "astronomi",
    name: "Astronomi",
    numeral: "IV",
    description: "Gökyüzünün haritası, yıldızların yaşamı ve evrenin kökeni üzerine.",
    long_description:
      "Gece gökyüzüne bakmak, zamanın derinliğine bakmaktır. Bu bölümde kozmolojinin büyük sorularını, kara deliklerin fiziğini ve teleskopların bize anlattıklarını gözlem verileriyle birlikte ele alıyoruz.",
    subtopics: ["Kozmoloji", "Kara delikler", "Kütleçekim", "Gözlem", "Evrenin kökeni"],
    cover_image: "/art/kategori-astronomi.svg",
    show_in_nav: true,
  },
  {
    slug: "teknoloji",
    name: "Teknoloji",
    numeral: "V",
    description: "Makineler, algoritmalar ve onları biçimlendiren insan kararları.",
    long_description:
      "Teknoloji tarafsız bir araç değil, değerlerimizin somutlaştığı bir alandır. Yapay zekâdan bilgi işlemin tarihine, yeni araçların toplumu nasıl dönüştürdüğünü eleştirel bir gözle inceliyoruz.",
    subtopics: ["Yapay zekâ", "Bilişim tarihi", "Teknoloji etiği", "Gelecek çalışmaları"],
    cover_image: "/art/kategori-teknoloji.svg",
    show_in_nav: true,
  },
  {
    slug: "psikoloji",
    name: "Psikoloji",
    numeral: "VI",
    description: "Zihin, algı, bilinç ve davranış: insanı içeriden anlamaya çalışan bilimler.",
    long_description:
      "Gördüğümüz dünya, beynimizin kurduğu bir modeldir. Bilinç araştırmalarından algı yanılsamalarına, psikoloji ve nörobilimin insan zihni hakkında bildiklerini — ve henüz bilmediklerini — konuşuyoruz.",
    subtopics: ["Bilinç", "Algı", "Nörobilim", "Bilişsel psikoloji", "Yanılsamalar"],
    cover_image: "/art/kategori-psikoloji.svg",
    show_in_nav: true,
  },
  {
    slug: "sosyoloji",
    name: "Sosyoloji",
    numeral: "VII",
    description: "Toplumların nasıl kurulduğu; inançların, anlatıların ve kurumların nasıl yaşadığı.",
    long_description:
      "İnsan, hikâye anlatan bir türdür. Mitlerden kurumlara, ortak anlatıların toplulukları nasıl bir arada tuttuğunu sosyoloji ve antropolojinin klasik ve güncel çalışmalarıyla tartışıyoruz.",
    subtopics: ["Mitoloji", "Din sosyolojisi", "Antropoloji", "Kültür", "Toplumsal değişim"],
    cover_image: "/art/kategori-sosyoloji.svg",
    show_in_nav: false,
  },
  {
    slug: "arkeoloji",
    name: "Arkeoloji",
    numeral: "VIII",
    description: "Toprağın altındaki arşiv: kazılar, buluntular ve insanlığın erken hikâyesi.",
    long_description:
      "Anadolu, insanlık tarihinin en zengin arşivlerinden birini saklıyor. Göbeklitepe'den Taş Tepeler'e, arkeolojinin yöntemlerini ve yeni buluntuların eski kuramları nasıl sarstığını izliyoruz.",
    subtopics: ["Neolitik", "Anadolu arkeolojisi", "Taş Tepeler", "Kazı yöntemleri"],
    cover_image: "/art/kategori-arkeoloji.svg",
    show_in_nav: true,
  },
  {
    slug: "biyoloji",
    name: "Biyoloji",
    numeral: "IX",
    description: "Hücreden ekosisteme; yaşamın dili ve evrimin mantığı.",
    long_description:
      "Yaşam, dört harfli bir alfabeyle yazılmış bir metin gibi okunabilir mi? Genetikten evrime, biyolojinin büyük keşiflerini ve bu keşiflerin doğurduğu yeni soruları ele alıyoruz.",
    subtopics: ["Genetik", "Evrim", "Hücre biyolojisi", "Biyoteknoloji"],
    cover_image: "/art/kategori-biyoloji.svg",
    show_in_nav: false,
  },
  {
    slug: "fizik",
    name: "Fizik",
    numeral: "X",
    description: "Madde, enerji, uzay ve zaman: doğanın temel yasalarını anlamak.",
    long_description:
      "Fizik, en basit soruların en derin cevaplara yol açtığı alandır: Zaman nedir? Madde neden vardır? Görelilikten termodinamiğe, doğanın temel yasalarını ve onların felsefi sonuçlarını konuşuyoruz.",
    subtopics: ["Görelilik", "Zaman", "Termodinamik", "Kuantum kütleçekimi"],
    cover_image: "/art/kategori-fizik.svg",
    show_in_nav: false,
  },
  {
    slug: "matematik",
    name: "Matematik",
    numeral: "XI",
    description: "Sayıların, biçimlerin ve kanıtın dili; evreni okumamızı sağlayan soyutlama.",
    long_description:
      "Matematik icat mı edilir, keşif mi? Bu bölümde soyut yapıların fiziksel dünyayı neden bu kadar iyi betimlediğini ve matematiğin insan zihninde nasıl doğduğunu tartışıyoruz.",
    subtopics: ["Matematik felsefesi", "Sayılar", "Geometri", "Mantık"],
    cover_image: "/art/kategori-matematik.svg",
    show_in_nav: false,
  },
  {
    slug: "sanat-ve-kultur",
    name: "Sanat ve Kültür",
    numeral: "XII",
    description: "Sanat yapıtları, imgeler ve kültürel dönüşümler: görmenin ve yaratmanın tarihi.",
    long_description:
      "Bir resme bakmak, bir görme biçimini devralmaktır. Rönesans perspektifinden minyatür geleneğine, sanatın dünyayı nasıl yeniden kurduğunu kültür tarihiyle birlikte okuyoruz.",
    subtopics: ["Resim", "Rönesans", "Minyatür", "Görsel kültür", "Estetik"],
    cover_image: "/art/kategori-sanat-ve-kultur.svg",
    show_in_nav: false,
  },
];

/** Ana sayfa bölümleri: hangi kategoriler hangi editoryal başlık altında toplanır. */
export const HOME_SECTIONS = [
  {
    key: "bilim",
    title: "Bilimin Sınırları",
    numeral: "II",
    lede: "Bilimsel gelişmeler, deneyler ve bilginin ucundaki araştırmalar.",
    categories: ["bilim", "fizik", "biyoloji", "matematik", "teknoloji"],
    href: "/bilim",
  },
  {
    key: "felsefe",
    title: "Felsefenin Derinlikleri",
    numeral: "III",
    lede: "Cevabı kolay olmayan soruların peşinde.",
    categories: ["felsefe"],
    href: "/felsefe",
  },
  {
    key: "tarih",
    title: "Tarihin Hafızası",
    numeral: "IV",
    lede: "Uygarlıklar, olaylar ve şahsiyetler; toprağın ve belgelerin anlattıkları.",
    categories: ["tarih", "arkeoloji", "sanat-ve-kultur"],
    href: "/tarih",
  },
  {
    key: "evren",
    title: "Evren ve Ötesi",
    numeral: "V",
    lede: "Astronomi, kozmoloji ve uzayın en uç fiziği.",
    categories: ["astronomi"],
    href: "/astronomi",
  },
  {
    key: "zihin",
    title: "İnsan ve Zihin",
    numeral: "VI",
    lede: "Psikoloji, nörobilim ve insan davranışlarının kökleri.",
    categories: ["psikoloji", "sosyoloji"],
    href: "/psikoloji",
  },
] as const;
