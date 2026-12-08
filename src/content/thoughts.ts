import { dayOfYear } from "@/lib/format";

export interface Thought {
  text: string;
  author: string;
  source: string;
}

export interface Fact {
  text: string;
  topic: string;
}

/**
 * "Kutlu Bilge'den Bir Düşünce" — kaynağı doğrulanabilir alıntılar.
 * Çeviriler editoryaldir; yaygın ama kaynağı belirsiz atıflar bilinçli olarak dışarıda bırakılmıştır.
 */
export const THOUGHTS: Thought[] = [
  { text: "Sorgulanmamış bir hayat, insan için yaşanmaya değmez.", author: "Sokrates", source: "Platon, Sokrates'in Savunması, 38a" },
  { text: "Bütün insanlar doğaları gereği bilmek ister.", author: "Aristoteles", source: "Metafizik, I.1, 980a" },
  { text: "Hayret, filozofun duygusudur; felsefenin bundan başka bir başlangıcı yoktur.", author: "Platon", source: "Theaitetos, 155d" },
  { text: "Düşünüyorum, öyleyse varım.", author: "René Descartes", source: "Yöntem Üzerine Konuşma, 1637" },
  { text: "Daha ileriyi görebildiysem, bu devlerin omuzlarında durduğum içindir.", author: "Isaac Newton", source: "Robert Hooke'a mektup, 1675" },
  { text: "İki şey zihnimi her zaman yeni ve artan bir hayranlıkla doldurur: üstümdeki yıldızlı gök ve içimdeki ahlak yasası.", author: "Immanuel Kant", source: "Pratik Aklın Eleştirisi, 1788" },
  { text: "Dilimin sınırları, dünyamın sınırları demektir.", author: "Ludwig Wittgenstein", source: "Tractatus Logico-Philosophicus, 5.6" },
  { text: "Hayatta en hakiki mürşit ilimdir.", author: "Mustafa Kemal Atatürk", source: "Samsun, 1924" },
  { text: "İnsan bir kamıştır, doğanın en zayıfı; ama düşünen bir kamış.", author: "Blaise Pascal", source: "Düşünceler, 1670" },
  { text: "Hiçbir şey hiçten var olmaz.", author: "Lucretius", source: "Şeylerin Doğası Üzerine, I. kitap" },
  { text: "Bilgi güçtür.", author: "Francis Bacon", source: "Meditationes Sacrae, 1597" },
  { text: "Bilgisizlik, bilgiden çok daha sık özgüven doğurur.", author: "Charles Darwin", source: "İnsanın Türeyişi, 1871" },
  { text: "İnsan, her şeyin ölçüsüdür.", author: "Protagoras", source: "Platon'un Theaitetos'unda aktarıldığı biçimiyle, 152a" },
  { text: "Yüce olan her şey, nadir olduğu kadar zordur.", author: "Baruch Spinoza", source: "Etika, V. kısım" },
  { text: "İnsanlar öğretirken öğrenir.", author: "Seneca", source: "Lucilius'a Mektuplar, 7.8" },
  { text: "Ne biliyorum?", author: "Michel de Montaigne", source: "Denemeler, II.12" },
  { text: "İlim ilim bilmektir, ilim kendin bilmektir.", author: "Yunus Emre", source: "Divan" },
  { text: "Bir \"niçin\"i olan, hemen her \"nasıl\"a katlanabilir.", author: "Friedrich Nietzsche", source: "Putların Alacakaranlığı, 1889" },
  { text: "Dünyanın ebedi gizemi, anlaşılabilir oluşudur.", author: "Albert Einstein", source: "Fizik ve Gerçeklik, 1936" },
  { text: "İlk ilke, kendini kandırmamaktır; kandırılması en kolay kişi de sensin.", author: "Richard Feynman", source: "Cargo Cult Science, 1974" },
  { text: "Olağanüstü iddialar, olağanüstü kanıtlar gerektirir.", author: "Carl Sagan", source: "Cosmos, 1980" },
  { text: "Aynı ırmağa iki kez girilmez.", author: "Herakleitos", source: "Platon'un Kratylos'unda aktarıldığı biçimiyle, 402a" },
  { text: "Geçmişi hatırlayamayanlar, onu tekrarlamaya mahkûmdur.", author: "George Santayana", source: "The Life of Reason, 1905" },
  { text: "Gözlem alanında şans, yalnızca hazırlıklı zihinlerden yanadır.", author: "Louis Pasteur", source: "Lille konferansı, 1854" },
  { text: "Kuşku hoş bir durum değildir; ama kesinlik gülünç bir durumdur.", author: "Voltaire", source: "Büyük Friedrich'e mektup, 1770" },
  { text: "Hakikati arayan kişi, eskilerin yazdıklarına güvenip kalmaz; onları eleştiriden geçirir.", author: "İbnü'l-Heysem", source: "Batlamyus Üzerine Şüpheler (özetle)" },
];

/** "Günün bilgisi" — her biri yaygın kabul görmüş, doğrulanabilir bilgiler. */
export const FACTS: Fact[] = [
  { topic: "Astronomi", text: "Güneş'ten çıkan ışık Dünya'ya yaklaşık 8 dakika 20 saniyede ulaşır. Gökyüzünde gördüğümüz Güneş, aslında birkaç dakika önceki Güneş'tir." },
  { topic: "Kozmoloji", text: "Evren 13,8 milyar yaşında olduğu hâlde gözlemlenebilir evrenin yarıçapı yaklaşık 46,5 milyar ışık yılıdır; aradaki farkı uzayın genişlemesi açıklar." },
  { topic: "Nörobilim", text: "İnsan beyninde ortalama 86 milyar nöron bulunduğu tahmin ediliyor. Bu sayı, 2009'da yayımlanan bir sayım çalışmasıyla netleşti." },
  { topic: "Arkeoloji", text: "Göbeklitepe'nin en eski anıtsal yapıları MÖ 10. binyıla tarihlenir; yani Stonehenge'in ilk evresinden yaklaşık altı bin yıl öncesine." },
  { topic: "Biyoloji", text: "Tek bir insan hücresindeki DNA uç uca eklense yaklaşık iki metre uzunluğa ulaşır; bu iplik, birkaç mikrometrelik bir çekirdeğe sığar." },
  { topic: "Astronomi", text: "Venüs kendi ekseni etrafında yaklaşık 243 Dünya gününde döner, Güneş'in çevresini ise 225 günde dolanır. Yani orada bir gün, bir yıldan uzundur." },
  { topic: "Fizik", text: "Işığın boşluktaki hızı ölçülen değil, tanımlanan bir değerdir: 1983'ten beri metre, ışığın saniyenin 1/299.792.458'inde aldığı yol olarak tanımlanır." },
  { topic: "Biyoloji", text: "Ahtapotların üç kalbi vardır: ikisi kanı solungaçlara, üçüncüsü vücudun geri kalanına pompalar." },
  { topic: "Yer bilimi", text: "Dünya'nın yaşı, meteoritler ve en eski minerallerin radyometrik ölçümlerine göre yaklaşık 4,54 milyar yıldır." },
  { topic: "Bilim tarihi", text: "Eratosthenes, MÖ 3. yüzyılda yalnızca bir gölge açısı ve iki kent arasındaki mesafeyle Dünya'nın çevresini şaşırtıcı bir yakınlıkla hesapladı." },
  { topic: "Bilim tarihi", text: "Antikythera düzeneği, MÖ 2. ya da 1. yüzyıldan kalma, tutulmaları ve gezegen konumlarını hesaplayan dişli bir mekanizmadır." },
  { topic: "Biyoloji", text: "Vücudumuzdaki bakteri sayısı, insan hücrelerinin sayısıyla kabaca aynı mertebededir; bir zamanlar sanıldığı gibi on kat fazla değildir." },
  { topic: "Astronomi", text: "Astronomik birim 2012'den beri tam olarak 149.597.870.700 metre olarak tanımlanır; yaklaşık olarak Dünya ile Güneş arasındaki ortalama uzaklıktır." },
  { topic: "Biyoloji", text: "Su ayıları (tardigradlar), 2007'de uzay boşluğuna ve kozmik ışınıma doğrudan maruz bırakıldıkları bir deneyden sağ çıkmayı başardı." },
  { topic: "Fizik", text: "Mutlak sıfır, yani sıcaklığın kuramsal alt sınırı −273,15 °C'dir. Laboratuvarlarda bu sınıra milyarda bir derecenin de altında yaklaşılabildi." },
  { topic: "Fizik", text: "GPS uydularındaki saatler görelilik etkileri yüzünden günde yaklaşık 38 mikrosaniye hızlı işler; düzeltilmeselerdi konum hatası günde kilometrelerce birikirdi." },
  { topic: "Astronomi", text: "Halley Kuyruklu Yıldızı Güneş'in çevresini yaklaşık 76 yılda bir dolanır; bir sonraki görünümünün 2061'de olması bekleniyor." },
  { topic: "Biyoloji", text: "Bal arıları, \"sallanma dansı\" ile kovandaki diğer arılara besin kaynağının yönünü ve uzaklığını aktarır. Bu keşif Karl von Frisch'e 1973 Nobel Ödülü'nü kazandırdı." },
  { topic: "Bilim tarihi", text: "Uluğ Bey'in 15. yüzyılda Semerkant'ta derlettiği yıldız kataloğu, bin kadar yıldızın konumunu içerir ve döneminin en hassas ölçümleri arasındadır." },
  { topic: "Bilim tarihi", text: "Takiyüddin, 1577'de İstanbul'da dönemin en donanımlı rasathanelerinden birini kurdu; rasathane yalnızca üç yıl sonra, 1580'de yıktırıldı." },
  { topic: "Fizik", text: "Su en yoğun hâline yaklaşık 4 °C'de ulaşır. Bu yüzden göller yüzeyden donar ve buz tabakası altındaki yaşamı korur." },
  { topic: "Astrofizik", text: "Bir nötron yıldızından alınacak bir çay kaşığı madde, Dünya'da milyarlarca ton ağırlığında olurdu." },
  { topic: "Biyoloji", text: "Bilinen en yaşlı ağaçlardan bazıları, 4.800 yaşını aşmış Büyük Havza kıl çamlarıdır; bazıları piramitlerden daha yaşlıdır." },
  { topic: "Bilim", text: "Aziz Sancar, DNA onarım mekanizmaları üzerine çalışmalarıyla 2015 Nobel Kimya Ödülü'nü Tomas Lindahl ve Paul Modrich ile paylaştı." },
  { topic: "Evrim", text: "Kuşlar, teropod dinozorların yaşayan torunlarıdır. Bir serçeye bakarken, bir dinozor soyunun bugüne ulaşmış koluna bakıyorsunuz." },
  { topic: "Astronomi", text: "Güneş, Samanyolu'nun merkezi etrafındaki bir turunu yaklaşık 225–250 milyon yılda tamamlar; buna \"galaktik yıl\" denir." },
  { topic: "Astronomi", text: "Ay her yıl Dünya'dan yaklaşık 3,8 santimetre uzaklaşıyor. Bu, Apollo görevlerinde bırakılan yansıtıcılara lazer gönderilerek ölçülüyor." },
];

export function getDailyThought(date = new Date()) {
  return THOUGHTS[dayOfYear(date) % THOUGHTS.length];
}

export function getDailyFact(date = new Date()) {
  return FACTS[(dayOfYear(date) * 7 + 3) % FACTS.length];
}
