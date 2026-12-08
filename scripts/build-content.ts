/**
 * İçerik derleyici — `npm run content`
 *
 * content/articles/*.md dosyalarını okur, Markdown'ı güvenli HTML'e çevirir ve:
 *   1) src/content/generated/articles.json  → Supabase bağlanmadan önizleme için
 *   2) supabase/seed.sql                     → veritabanına örnek içerik yüklemek için
 * dosyalarını üretir. Makaleleri düzenledikten sonra bu komutu yeniden çalıştırın.
 *
 * Markdown uzantıları:
 *   [^1] ... [^1]: Dipnot metni       → dipnotlar
 *   :::bilgi Başlık ... :::           → bilgi kutusu (bilgi | tanim | not | uyari | deney)
 *   ![alt](/figures/x.svg "Açıklama") → numaralı şekil
 *   > alıntı \n> — Kişi, *Eser*       → kaynak gösterilen alıntı
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { CATEGORY_SEEDS } from "../src/content/categories";
import { EDITORIAL_POSTS, EDITORIAL_PROFILE } from "../src/content/editorial";
import { sanitizeArticleHtml, sanitizeInlineHtml } from "../src/lib/html";
import { readingMinutes, slugify } from "../src/lib/utils";

const ROOT = join(__dirname, "..");
const ARTICLES_DIR = join(ROOT, "content", "articles");

marked.setOptions({ gfm: true, breaks: false });

interface Frontmatter {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  coverCaption?: string;
  tags?: string[];
  publishedAt: string;
  editorsPick?: boolean;
  headline?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  bibliography?: Array<{ text: string; url?: string }>;
}

function uuidFrom(input: string) {
  const h = createHash("sha1").update(`kutlu-bilge:${input}`).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-${((parseInt(h[16], 16) & 0x3) | 0x8).toString(16)}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

function renderMarkdown(source: string) {
  const footnotes: Array<{ n: number; text: string }> = [];

  // 1) Dipnot tanımlarını ayıkla
  let body = source.replace(/^\[\^(\d+)\]:\s+(.+)$/gm, (_m, n: string, text: string) => {
    footnotes.push({ n: Number(n), text: sanitizeInlineHtml(marked.parseInline(text.trim()) as string) });
    return "";
  });

  // 2) Bilgi kutuları
  body = body.replace(/^:::(bilgi|tanim|not|uyari|deney)[ \t]*(.*)\n([\s\S]*?)\n:::[ \t]*$/gm, (_m, type: string, title: string, inner: string) => {
    const heading = title.trim() ? `<p><strong>${marked.parseInline(title.trim())}</strong></p>` : "";
    return `\n<aside data-callout="${type}">${heading}${marked.parse(inner.trim())}</aside>\n`;
  });

  // 3) Tek başına duran görseller → numaralı şekil
  body = body.replace(/^!\[([^\]]*)\]\(([^)\s]+)\s+"([^"]+)"\)\s*$/gm, (_m, alt: string, src: string, caption: string) => {
    return `\n<figure><img src="${src}" alt="${alt.replace(/"/g, "&quot;")}"><figcaption>${marked.parseInline(caption)}</figcaption></figure>\n`;
  });

  // 4) Dipnot işaretleri
  body = body.replace(/\[\^(\d+)\]/g, (_m, n: string) => `<sup data-fn="${n}">${n}</sup>`);

  let html = marked.parse(body) as string;

  // 5) Alıntı kaynağı: blok alıntının son paragrafı "— " ile başlıyorsa <cite>
  html = html.replace(/<p>— ([\s\S]*?)<\/p>(\s*<\/blockquote>)/g, "<p><cite>$1</cite></p>$2");

  return { html: sanitizeArticleHtml(html), footnotes: footnotes.sort((a, b) => a.n - b.n) };
}

function q(value: string | null | undefined) {
  if (value === null || value === undefined) return "null";
  if (value.includes("$kb$")) throw new Error("İçerikte $kb$ dizisi kullanılamaz.");
  return `$kb$${value}$kb$`;
}

function main() {
  const files = readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".md")).sort();
  const categorySlugs = new Set(CATEGORY_SEEDS.map((c) => c.slug));
  const tagMap = new Map<string, string>();
  const articles = files.map((file) => {
    const raw = readFileSync(join(ARTICLES_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const fm = data as Frontmatter;
    for (const key of ["title", "slug", "category", "excerpt", "cover", "coverAlt", "publishedAt"] as const) {
      if (!fm[key]) throw new Error(`${file}: "${key}" alanı eksik`);
    }
    if (!categorySlugs.has(fm.category)) throw new Error(`${file}: bilinmeyen kategori "${fm.category}"`);
    if (fm.slug !== slugify(fm.slug)) throw new Error(`${file}: slug biçimi geçersiz`);
    const { html, footnotes } = renderMarkdown(content);
    const tags = (fm.tags ?? []).map((name) => {
      const slug = slugify(name);
      tagMap.set(slug, name);
      return { slug, name };
    });
    return {
      id: uuidFrom(fm.slug),
      slug: fm.slug,
      title: fm.title,
      excerpt: fm.excerpt,
      content: html,
      footnotes,
      bibliography: (fm.bibliography ?? []).map((b) => ({
        text: sanitizeInlineHtml(marked.parseInline(b.text) as string),
        url: b.url ?? null,
      })),
      cover_image: fm.cover,
      cover_alt: fm.coverAlt,
      cover_caption: fm.coverCaption ?? null,
      category_slug: fm.category,
      tags,
      published_at: new Date(fm.publishedAt).toISOString(),
      reading_minutes: readingMinutes(html),
      is_editors_pick: Boolean(fm.editorsPick),
      is_headline: Boolean(fm.headline),
      is_sample: true,
      seo_title: fm.seoTitle ?? null,
      seo_description: fm.seoDescription ?? null,
    };
  });

  const headlines = articles.filter((a) => a.is_headline);
  if (headlines.length > 1) throw new Error("Yalnızca bir makale manşet olabilir.");

  // 1) Yerel önizleme verisi
  const outDir = join(ROOT, "src", "content", "generated");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "articles.json"), JSON.stringify(articles, null, 1));

  // 2) seed.sql
  const lines: string[] = [];
  lines.push("-- ════════════════════════════════════════════════════════════════════");
  lines.push("--  KUTLU BİLGE — örnek içerik (otomatik üretildi: npm run content)");
  lines.push("--  Şema dosyasından SONRA, Supabase SQL Editor'de çalıştırın.");
  lines.push("--  Tekrar çalıştırmak güvenlidir: var olan kayıtların üzerine yazmaz.");
  lines.push("-- ════════════════════════════════════════════════════════════════════");
  lines.push("begin;");
  lines.push("");
  lines.push("-- Kategoriler");
  CATEGORY_SEEDS.forEach((c, i) => {
    lines.push(
      `insert into public.categories (slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav) values (${q(c.slug)}, ${q(c.name)}, ${q(c.numeral)}, ${q(c.description)}, ${q(c.long_description)}, array[${c.subtopics.map(q).join(", ")}]::text[], ${q(c.cover_image)}, ${(i + 1) * 10}, ${c.show_in_nav}) on conflict (slug) do nothing;`,
    );
  });
  lines.push("");
  lines.push("-- Yayın kurulu (giriş yapılamayan sistem profili)");
  const p = EDITORIAL_PROFILE;
  lines.push(
    `insert into public.profiles (id, username, full_name, bio, avatar_url, interests, role, is_system, created_at) values (${q(p.id)}, ${q(p.username)}, ${q(p.full_name)}, ${q(p.bio)}, ${q(p.avatar_url)}, array[${p.interests.map(q).join(", ")}]::text[], 'editor', true, ${q(p.created_at)}) on conflict (id) do nothing;`,
  );
  lines.push("");
  lines.push("-- Etiketler");
  for (const [slug, name] of [...tagMap.entries()].sort()) {
    lines.push(`insert into public.tags (slug, name) values (${q(slug)}, ${q(name)}) on conflict (slug) do nothing;`);
  }
  lines.push("");
  lines.push("-- Makaleler");
  for (const a of articles) {
    lines.push(
      `insert into public.articles (id, slug, title, excerpt, content, footnotes, bibliography, cover_image, cover_alt, cover_caption, category_id, author_id, status, published_at, is_editors_pick, is_headline, is_sample, seo_title, seo_description) values (${q(a.id)}, ${q(a.slug)}, ${q(a.title)}, ${q(a.excerpt)}, ${q(a.content)}, ${q(JSON.stringify(a.footnotes))}::jsonb, ${q(JSON.stringify(a.bibliography))}::jsonb, ${q(a.cover_image)}, ${q(a.cover_alt)}, ${q(a.cover_caption)}, (select id from public.categories where slug = ${q(a.category_slug)}), ${q(p.id)}, 'published', ${q(a.published_at)}, ${a.is_editors_pick}, ${a.is_headline}, true, ${q(a.seo_title)}, ${q(a.seo_description)}) on conflict (slug) do nothing;`,
    );
    if (a.tags.length) {
      lines.push(
        `insert into public.article_tags (article_id, tag_id) select a.id, t.id from public.articles a join public.tags t on t.slug in (${a.tags.map((t) => q(t.slug)).join(", ")}) where a.slug = ${q(a.slug)} on conflict do nothing;`,
      );
    }
  }
  lines.push("");
  lines.push("-- Topluluk açılış paylaşımları");
  for (const post of EDITORIAL_POSTS) {
    const articleRef = post.article_slug ? `(select id from public.articles where slug = ${q(post.article_slug)})` : "null";
    lines.push(
      `insert into public.posts (id, author_id, kind, body, article_id, created_at) values (${q(post.id)}, ${q(p.id)}, '${post.kind}', ${q(post.body)}, ${articleRef}, ${q(post.created_at)}) on conflict (id) do nothing;`,
    );
  }
  lines.push("");
  lines.push("commit;");
  writeFileSync(join(ROOT, "supabase", "seed.sql"), lines.join("\n") + "\n");

  console.log(`✓ ${articles.length} makale, ${tagMap.size} etiket derlendi.`);
  for (const a of articles) console.log(`  · ${a.category_slug}/${a.slug} — ${a.reading_minutes} dk`);
}

main();
