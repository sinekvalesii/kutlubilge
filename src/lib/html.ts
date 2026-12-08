import sanitizeHtml from "sanitize-html";
import { slugify, stripHtml } from "./utils";
import type { Footnote } from "./types";

/**
 * Makale gövdesi için izin verilen HTML. Zengin metin editörünün ürettiği
 * yapıların tamamını kapsar; betik, stil, iframe ve olay öznitelikleri atılır.
 */
const CALLOUT_TYPES = new Set(["bilgi", "tanim", "not", "uyari", "deney"]);

const ARTICLE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "h2", "h3", "h4", "strong", "em", "u", "s", "a", "blockquote", "cite", "ul", "ol", "li",
    "table", "thead", "tbody", "tr", "th", "td", "figure", "img", "figcaption", "aside", "sup", "sub",
    "hr", "br", "code", "pre", "mark",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "width", "height"],
    aside: ["data-callout"],
    sup: ["data-fn"],
    ol: ["start"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowProtocolRelative: false,
  transformTags: {
    b: "strong",
    i: "em",
    h1: "h2",
    a: (tagName, attribs) => {
      const href = attribs.href ?? "";
      const external = /^https?:\/\//i.test(href);
      const next: Record<string, string> = { href };
      if (attribs.title) next.title = attribs.title;
      if (external) {
        next.target = "_blank";
        next.rel = "noopener noreferrer";
      }
      return { tagName, attribs: next };
    },
    aside: (tagName, attribs) => ({
      tagName,
      attribs: { "data-callout": CALLOUT_TYPES.has(attribs["data-callout"] ?? "") ? attribs["data-callout"] : "bilgi" },
    }),
    sup: (tagName, attribs) => {
      const fn = attribs["data-fn"];
      const out: Record<string, string> = {};
      if (fn && /^\d{1,3}$/.test(fn)) out["data-fn"] = fn;
      return { tagName, attribs: out };
    },
  },
  exclusiveFilter: (frame) => {
    if (frame.tag === "img") {
      const src = frame.attribs.src ?? "";
      return !(src.startsWith("/") || /^https:\/\//i.test(src));
    }
    return false;
  },
};

export function sanitizeArticleHtml(html: string) {
  return sanitizeHtml(html ?? "", ARTICLE_OPTIONS).trim();
}

const INLINE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ["em", "strong", "a", "i", "b", "code"],
  allowedAttributes: { a: ["href"] },
  allowedSchemes: ["http", "https"],
  transformTags: {
    b: "strong",
    i: "em",
    a: (tagName, attribs) => ({
      tagName,
      attribs: { href: attribs.href ?? "#", target: "_blank", rel: "noopener noreferrer" },
    }),
  },
};

/** Dipnot ve kaynakça gibi kısa satır içi metinler için. */
export function sanitizeInlineHtml(html: string) {
  return sanitizeHtml(html ?? "", INLINE_OPTIONS).trim();
}

export function sanitizePlainText(text: string) {
  return sanitizeHtml(text ?? "", { allowedTags: [], allowedAttributes: {} }).trim();
}

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * Temizlenmiş HTML'i okumaya hazırlar: başlıklara bağlantı kimlikleri ekler,
 * içindekiler listesini çıkarır, tabloları kaydırılabilir kaba sarar ve
 * dipnot işaretlerini bağlantıya dönüştürür.
 */
export function prepareArticleHtml(html: string, footnotes: Footnote[] = []) {
  const toc: TocEntry[] = [];
  const used = new Map<string, number>();
  const footnoteNumbers = new Set(footnotes.map((f) => f.n));

  let out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, level: string, inner: string) => {
    const text = stripHtml(inner);
    const base = slugify(text, 60) || "bolum";
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    toc.push({ id, text, level: level === "2" ? 2 : 3 });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });

  out = out.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");

  out = out.replace(/<sup data-fn="(\d{1,3})">[\s\S]*?<\/sup>/g, (_m, n: string) => {
    if (!footnoteNumbers.has(Number(n))) return `<sup>${n}</sup>`;
    return `<sup class="fn-ref" id="dipnot-ref-${n}"><a href="#dipnot-${n}" aria-label="Dipnot ${n}">${n}</a></sup>`;
  });

  out = out.replace(/<img (?![^>]*loading=)/g, '<img loading="lazy" decoding="async" ');

  return { html: out, toc };
}
