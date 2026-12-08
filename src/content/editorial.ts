import type { Profile } from "@/lib/types";

/**
 * Yayın kurulu profili: örnek içeriklerin imzası. Giriş yapılabilen bir hesap
 * değildir (auth.users kaydı yoktur); veritabanında is_system = true olarak tutulur.
 */
export const EDITORIAL_PROFILE: Profile = {
  id: "00000000-0000-4000-8000-0000000000b1",
  username: "kutlubilge",
  full_name: "Kutlu Bilge Yayın Kurulu",
  bio: "Kutlu Bilge'nin editoryal ekibi. Bilim, felsefe ve tarih üzerine kaynaklı, sade ve derinlikli metinler hazırlar; örnek içeriklerin tamamı bu imzayla yayımlanır.",
  avatar_url: "/brand/yayin-kurulu.svg",
  cover_url: null,
  website: null,
  interests: ["bilim", "felsefe", "tarih", "astronomi"],
  role: "editor",
  is_banned: false,
  is_system: true,
  created_at: "2026-10-01T09:00:00.000Z",
};

/** Topluluk alanının boş görünmemesi için yayın kurulunun açılış paylaşımları. */
export const EDITORIAL_POSTS = [
  {
    id: "00000000-0000-4000-8000-00000000c001",
    kind: "soru" as const,
    body: "Haftanın sorusu: Bir bilimsel kuramı \"güzel\" bulmak, onun doğru olduğuna dair bir ipucu olabilir mi? Paul Dirac ve Hermann Weyl gibi fizikçiler matematiksel güzelliği açıkça bir rehber olarak gördü. Siz ne düşünüyorsunuz?",
    article_slug: "matematigin-evrensel-dili",
    created_at: "2026-12-06T18:30:00.000Z",
  },
  {
    id: "00000000-0000-4000-8000-00000000c002",
    kind: "kesif" as const,
    body: "Göbeklitepe'de 1995'ten beri süren kazılar, avcı-toplayıcıların anıtsal yapılar inşa edebildiğini gösterdi. Bugün Taş Tepeler projesi kapsamında bölgede onlarca benzer yerleşim araştırılıyor. Yazımız bu tartışmanın nereden nereye geldiğini anlatıyor.",
    article_slug: "gobeklitepe-insanlik-tarihini-nasil-degistirdi",
    created_at: "2026-12-04T10:15:00.000Z",
  },
  {
    id: "00000000-0000-4000-8000-00000000c003",
    kind: "dusunce" as const,
    body: "Topluluk alanına hoş geldiniz. Burası kısa düşüncelerin, okuma notlarının ve iyi soruların yeri. Tek kuralımız: Fikirleri eleştirin, insanları değil; iddialarınızı mümkün olduğunca kaynakla destekleyin.",
    article_slug: null,
    created_at: "2026-12-01T09:00:00.000Z",
  },
];
