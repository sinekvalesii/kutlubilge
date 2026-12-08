import { z } from "zod";

export const USERNAME_RE = /^[a-z0-9_]{3,24}$/;
export const RESERVED_USERNAMES = new Set([
  "admin", "yonetim", "yonetici", "kutlubilge", "kutlu_bilge", "editor", "destek", "api", "root",
  "sistem", "moderator", "panel", "giris", "kayit", "uye", "yazar", "null", "undefined",
]);

const email = z.string().trim().toLowerCase().min(5, "E-posta adresinizi girin.").max(254).email("Geçerli bir e-posta adresi girin.");
const password = z
  .string()
  .min(8, "Şifre en az 8 karakter olmalı.")
  .max(72, "Şifre en fazla 72 karakter olabilir.")
  .regex(/[A-Za-zÇĞİÖŞÜçğıöşü]/, "Şifre en az bir harf içermeli.")
  .regex(/\d/, "Şifre en az bir rakam içermeli.");
const username = z
  .string()
  .trim()
  .toLowerCase()
  .regex(USERNAME_RE, "Kullanıcı adı 3–24 karakter olmalı; yalnızca küçük harf, rakam ve alt çizgi içerebilir.")
  .refine((v) => !RESERVED_USERNAMES.has(v), "Bu kullanıcı adı kullanılamaz.");
const fullName = z.string().trim().min(2, "Adınızı ve soyadınızı girin.").max(80, "Ad soyad en fazla 80 karakter olabilir.");

export const signUpSchema = z
  .object({
    full_name: fullName,
    username,
    email,
    password,
    password_confirm: z.string(),
    terms: z.literal("on", { error: "Devam etmek için kullanım koşullarını kabul etmelisiniz." }),
  })
  .refine((d) => d.password === d.password_confirm, { path: ["password_confirm"], message: "Şifreler eşleşmiyor." });

export const signInSchema = z.object({
  identifier: z.string().trim().min(3, "E-posta adresinizi ya da kullanıcı adınızı girin.").max(254),
  password: z.string().min(1, "Şifrenizi girin.").max(72),
});

export const resetRequestSchema = z.object({ email });

export const newPasswordSchema = z
  .object({ password, password_confirm: z.string() })
  .refine((d) => d.password === d.password_confirm, { path: ["password_confirm"], message: "Şifreler eşleşmiyor." });

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .transform((v) => v || null)
  .refine((v) => v === null || /^https?:\/\/[^\s]+$/i.test(v), "Geçerli bir bağlantı girin (https:// ile başlamalı).");

export const profileSchema = z.object({
  full_name: fullName,
  username,
  bio: z.string().trim().max(300, "Biyografi en fazla 300 karakter olabilir.").transform((v) => v || null),
  website: z
    .string()
    .trim()
    .max(200)
    .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v) || null)
    .refine((v) => v === null || /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v), "Geçerli bir web adresi girin."),
  interests: z.array(z.string().regex(/^[a-z0-9-]+$/)).max(12, "En fazla 12 ilgi alanı seçebilirsiniz."),
  avatar_url: optionalUrl,
  cover_url: optionalUrl,
});

export const postSchema = z.object({
  kind: z.enum(["dusunce", "kesif", "soru", "baglanti"]),
  body: z.string().trim().min(2, "Paylaşımınız boş olamaz.").max(1000, "Paylaşım en fazla 1000 karakter olabilir."),
  image_url: optionalUrl,
  image_alt: z.string().trim().max(200).transform((v) => v || null),
  link_url: optionalUrl,
  article_slug: z.string().trim().max(120).transform((v) => v || null),
});

export const commentSchema = z.object({
  body: z.string().trim().min(2, "Yorumunuz en az 2 karakter olmalı.").max(2000, "Yorum en fazla 2000 karakter olabilir."),
});

export const articleSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  title: z.string().trim().min(3, "Başlık en az 3 karakter olmalı.").max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Kısa ad yalnızca küçük harf, rakam ve tire içerebilir.")
    .max(120),
  excerpt: z.string().trim().max(500, "Spot metni en fazla 500 karakter olabilir."),
  content: z.string().max(400_000, "İçerik çok uzun."),
  category_id: z.string().uuid("Bir kategori seçin."),
  author_id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  cover_image: z.string().trim().max(600).transform((v) => v || null),
  cover_alt: z.string().trim().max(300).transform((v) => v || null),
  cover_caption: z.string().trim().max(400).transform((v) => v || null),
  seo_title: z.string().trim().max(120).transform((v) => v || null),
  seo_description: z.string().trim().max(320).transform((v) => v || null),
  canonical_url: optionalUrl,
  published_at: z.string().trim().transform((v) => v || null),
  is_editors_pick: z.boolean(),
  is_sample: z.boolean(),
  tags: z.array(z.string().trim().min(1).max(60)).max(15, "En fazla 15 etiket ekleyebilirsiniz."),
  footnotes: z.array(z.object({ n: z.number().int().min(1).max(999), text: z.string().trim().min(1).max(1200) })).max(80),
  bibliography: z
    .array(z.object({ text: z.string().trim().min(1).max(1200), url: z.string().trim().max(600).nullable().optional() }))
    .max(80),
});

export const categorySchema = z.object({
  id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  name: z.string().trim().min(2, "Kategori adı en az 2 karakter olmalı.").max(60),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Kısa ad yalnızca küçük harf, rakam ve tire içerebilir.")
    .max(60),
  numeral: z.string().trim().max(8).transform((v) => v || null),
  description: z.string().trim().max(300).transform((v) => v || null),
  long_description: z.string().trim().max(1200).transform((v) => v || null),
  subtopics: z.array(z.string().trim().min(1).max(40)).max(12),
  cover_image: z.string().trim().max(600).transform((v) => v || null),
  sort_order: z.coerce.number().int().min(0).max(10000),
  show_in_nav: z.boolean(),
});

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Adınızı yazın.").max(80, "En fazla 80 karakter."),
  email: z.string().trim().toLowerCase().email("Geçerli bir e-posta adresi girin.").max(254),
  subject: z.string().trim().min(2, "Konu yazın.").max(120, "En fazla 120 karakter."),
  body: z.string().trim().min(10, "Mesajınız en az 10 karakter olmalı.").max(4000, "En fazla 4000 karakter."),
});
