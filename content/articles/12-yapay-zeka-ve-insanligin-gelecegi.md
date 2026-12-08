---
title: "Yapay Zekâ ve İnsanlığın Geleceği"
slug: yapay-zeka-ve-insanligin-gelecegi
category: teknoloji
excerpt: "Turing'in 1950'deki sorusundan Nobel ödüllü protein modellerine: Yapay zekâ ne kadar yol aldı, ne yapamıyor ve önümüzdeki yıllarda neye nasıl karar vereceğimiz neden bu kadar önemli?"
cover: /art/kapak-yapay-zeka.svg
coverAlt: "Lacivert zemin üzerinde katmanlar hâlinde dizilmiş düğümler ve aralarını bağlayan ince çizgiler; birkaç bağlantı bronz renkle vurgulanmış."
coverCaption: "Levha XII — Katmanlı bir yapay sinir ağının şematik gösterimi. Vurgulu yollar, tek bir girdinin ağ boyunca izlediği güzergâhı temsil eder."
tags: ["Yapay zekâ", "Teknoloji etiği", "Bilişim tarihi", "Gelecek çalışmaları"]
publishedAt: "2026-11-26T09:00:00+03:00"
seoDescription: "Yapay zekâ nereden geldi, nereye gidiyor? Turing testi, derin öğrenme, AlphaFold, iş gücü üzerindeki etkiler, hizalama sorunu ve yönetişim üzerine dengeli bir değerlendirme."
bibliography:
  - text: "Turing, A. M. (1950). Computing machinery and intelligence. *Mind*, 59(236), 433–460."
    url: "https://doi.org/10.1093/mind/LIX.236.433"
  - text: "McCarthy, J., Minsky, M. L., Rochester, N. ve Shannon, C. E. (1955). *A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence*."
  - text: "Searle, J. R. (1980). Minds, brains, and programs. *Behavioral and Brain Sciences*, 3(3), 417–457."
    url: "https://doi.org/10.1017/S0140525X00005756"
  - text: "Vaswani, A. ve ark. (2017). Attention is all you need. *Advances in Neural Information Processing Systems*, 30."
    url: "https://arxiv.org/abs/1706.03762"
  - text: "Jumper, J. ve ark. (2021). Highly accurate protein structure prediction with AlphaFold. *Nature*, 596, 583–589."
    url: "https://doi.org/10.1038/s41586-021-03819-2"
  - text: "Eloundou, T., Manning, S., Mishkin, P. ve Rock, D. (2023). GPTs are GPTs: An early look at the labor market impact potential of large language models. *arXiv*, 2303.10130."
    url: "https://arxiv.org/abs/2303.10130"
  - text: "Russell, S. (2019). *Human Compatible: Artificial Intelligence and the Problem of Control*. New York: Viking."
  - text: "Avrupa Parlamentosu ve Konseyi (2024). Yapay zekâya ilişkin uyumlaştırılmış kurallar hakkında (AB) 2024/1689 sayılı Tüzük."
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
---

1950'de İngiliz matematikçi Alan Turing, *Mind* dergisinde yayımlanan makalesine şu soruyla başladı: "Makineler düşünebilir mi?"[^1] Ardından, bu sorunun fazla belirsiz olduğunu söyleyip onu daha somut bir soruyla değiştirdi: Bir makine, yazılı bir sohbette kendini bir insandan ayırt edilemeyecek kadar iyi ifade edebilir mi? Yetmiş yılı aşkın bir süre sonra bu soru artık bir düşünce deneyi değil, gündelik bir deneyim.

## Bir yaz okulunda başlayan hikâye

"Yapay zekâ" terimi, John McCarthy, Marvin Minsky, Nathaniel Rochester ve Claude Shannon'ın 1955'te hazırladığı bir araştırma önerisinde doğdu.[^2] Öneri, 1956 yazında Dartmouth Koleji'nde toplanacak küçük bir grubun, öğrenmenin ve zekânın her yönünün ilkesel olarak bir makinenin taklit edebileceği kadar kesin betimlenebileceği varsayımını sınamasını öngörüyordu. İyimserlik büyüktü; bazı katılımcılar, temel sorunların bir kuşak içinde çözüleceğini düşünüyordu.

Sonraki onyıllar bu iyimserliği defalarca sınadı. Kurallar ve sembollerle akıl yürütmeye dayanan ilk yaklaşımlar, satranç gibi kuralları açık alanlarda başarılı oldu; ama gündelik dünyanın belirsizliği karşısında tökezledi. Beklentilerin karşılanamadığı dönemlerde araştırma fonları kesildi; bu dönemlere "yapay zekâ kışları" adı verildi.

## Örneklerden öğrenen makineler

Dönüm noktası, makinelere kuralları tek tek yazmak yerine, onların çok sayıda örnekten kendi kurallarını öğrenmelerini sağlayan yöntemlerin olgunlaşmasıyla geldi. Beynin yapısından gevşek biçimde esinlenen yapay sinir ağları fikri 1940'lardan beri vardı; ama ancak 2010'larda yeterli veri ve hesaplama gücüyle birleşebildi. 2012'de derin bir sinir ağı, görüntü tanıma alanındaki büyük bir yarışmayı açık farkla kazandığında, alanın yönü değişti.

2017'de Google araştırmacılarının yayımladığı "Attention Is All You Need" başlıklı makale, bugünkü büyük dil modellerinin dayandığı **transformer** mimarisini tanıttı.[^3] Bu modeller, metindeki sözcükler arasındaki ilişkileri çok büyük ölçekte öğrenerek, metin üretme, çeviri, özetleme ve kod yazma gibi işlerde beklenmedik yetenekler kazandı.

:::tanim Turing testi
Turing'in "taklit oyunu" adını verdiği deney: Bir sorgulayıcı, yazılı yazışma yoluyla bir insanla ve bir makineyle konuşur ve hangisinin hangisi olduğunu bulmaya çalışır. Makine, sorgulayıcıyı insan kadar sık yanıltabiliyorsa testi geçmiş sayılır. Test, makinenin "gerçekten" düşünüp düşünmediğini değil, düşünüyormuş gibi davranıp davranamadığını ölçer.
:::

## Bilimde yeni bir araç

Yapay zekânın en somut başarılarından bazıları bilimde yaşandı. Bir proteinin amino asit dizisinden üç boyutlu yapısını tahmin etmek, biyolojinin elli yıllık sorunlarından biriydi. DeepMind'ın geliştirdiği AlphaFold, 2020'de bu tahminleri deneysel yöntemlere yaklaşan bir doğrulukla yapabildiğini gösterdi.[^4] 2024 Nobel Kimya Ödülü'nün yarısı, bu çalışma nedeniyle Demis Hassabis ve John Jumper'a verildi. Aynı yıl Nobel Fizik Ödülü de yapay sinir ağlarının temellerini atan John Hopfield ve Geoffrey Hinton'a gitti.

## Anlıyor mu, taklit mi ediyor?

Filozof John Searle, 1980'de bu tartışmanın simgesi hâline gelecek bir düşünce deneyi önerdi.[^5] Çince bilmeyen biri, kapalı bir odada, kendisine verilen kural kitabına bakarak Çince sembolleri işliyor ve dışarıya kusursuz cevaplar veriyor. Dışarıdaki biri için oda Çince "anlıyor"dur; ama içerideki kişi tek bir sözcük bile anlamamaktadır. Searle'e göre bilgisayarlar da sembolleri işler, ama anlamaz.

Bugünkü sistemler bu tartışmayı yeniden alevlendirdi. Bir yandan karmaşık akıl yürütme gerektiren görevlerde etkileyici başarılar gösteriyorlar; öte yandan zaman zaman kendinden emin bir dille, gerçekte var olmayan bilgiler üretebiliyorlar. Bu sistemlerin ne ölçüde "anladığı" sorusu, bilinç ve anlam üzerine felsefi tartışmalarla iç içe geçmiş durumda ve henüz bir uzlaşıya varılmış değil.

## İş, emek ve eşitsizlik

Yapay zekânın toplumsal etkilerinin en çok tartışılan boyutu iş hayatıdır. 2023'te yayımlanan bir çalışma, ABD'deki çalışanların yaklaşık yüzde 80'inin iş görevlerinin en az onda birinin büyük dil modellerinden etkilenebileceğini, yaklaşık yüzde 19'unun ise görevlerinin en az yarısının etkilenebileceğini tahmin etti.[^6] Ancak "etkilenmek" ile "yerini almak" aynı şey değildir. Tarih, yeni teknolojilerin bazı işleri ortadan kaldırırken yeni işler de yarattığını gösteriyor; asıl belirsizlik, bu dönüşümün hızında ve kazanımların toplum içinde nasıl paylaşılacağındadır.

| Soru | İyimser okuma | Temkinli okuma |
|---|---|---|
| Üretkenlik | Rutin işler azalır, yaratıcı işlere zaman kalır | Kazanımlar küçük bir kesimde toplanır |
| Bilim | Keşif hızlanır, yeni ilaçlar ve malzemeler | Doğrulanmamış sonuçlar yayılır |
| Bilgi ortamı | Bilgiye erişim kolaylaşır | Sahte içerik ayırt edilemez hâle gelir |
| Güvenlik | Siber savunma güçlenir | Saldırı araçları da güçlenir |

## Hizalama ve yönetişim

Yapay zekâ araştırmacısı Stuart Russell, 2019'da yayımladığı kitabında alanın temel sorununu şöyle özetledi: Bizden daha yetenekli sistemlerin, bizim gerçekten istediğimiz şeyleri yapmasını nasıl güvence altına alacağız?[^7] Bir sisteme verilen hedef ne kadar dikkatli tanımlanırsa tanımlansın, sistemin bu hedefe beklenmedik ve istenmeyen yollardan ulaşma riski vardır. "Hizalama" adı verilen bu araştırma alanı, son yıllarda hem akademide hem de sanayide hızla büyüdü.

Hükümetler de harekete geçti. Avrupa Birliği'nin 2024'te yürürlüğe giren Yapay Zekâ Tüzüğü, sistemleri risk düzeylerine göre sınıflandırıp kademeli yükümlülükler getiren kapsamlı bir düzenleme olarak dikkat çekiyor.[^8] Türkiye ise 2021'de yayımladığı 2021–2025 Ulusal Yapay Zekâ Stratejisi ile bu alandaki önceliklerini belirlemişti.

## Gelecek bir kader değil

Yapay zekâ üzerine konuşmalar çoğu zaman iki uç arasında gidip gelir: Ya her sorunu çözecek bir kurtarıcı ya da insanlığı tehdit eden bir felaket. İki anlatı da aynı yanılgıyı paylaşır: Geleceği, teknolojinin kendi başına belirleyeceği bir kader gibi görür.

Oysa yapay zekânın nasıl gelişeceği; hangi verilerle eğitileceği, hangi amaçlarla kullanılacağı, kimin denetleyeceği ve kazanımların nasıl paylaşılacağı insan kararlarına bağlıdır. Turing'in makalesinin son cümlesi bugün de geçerliliğini koruyor: Önümüzü ancak kısa bir mesafe görebiliyoruz, ama orada yapılması gereken çok şey olduğunu görebiliyoruz.

[^1]: Turing (1950).
[^2]: McCarthy, Minsky, Rochester ve Shannon (1955).
[^3]: Vaswani ve ark. (2017).
[^4]: Jumper ve ark. (2021). Sonuçlar ilk olarak 2020'deki CASP14 tahmin yarışmasında duyurulmuştu.
[^5]: Searle (1980).
[^6]: Eloundou ve ark. (2023). Çalışmadaki "maruz kalma" ölçütü, görevlerin teknik olarak etkilenebilirliğini ölçer; otomasyonun gerçekten gerçekleşeceğine dair bir öngörü değildir.
[^7]: Russell (2019).
[^8]: (AB) 2024/1689 sayılı Tüzük. Hükümler farklı tarihlerde, kademeli olarak uygulamaya girmektedir.
