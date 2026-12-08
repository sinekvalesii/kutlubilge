import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./env";
import type { Article } from "./types";

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

interface MetaInput {
  title?: string;
  description?: string;
  path: string;
  image?: string | null;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
}

export function buildMetadata({ title, description, path, image, type = "website", noindex }: MetaInput): Metadata {
  const desc = description ?? SITE_DESCRIPTION;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "tr_TR",
      title: title ?? SITE_NAME,
      description: desc,
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? SITE_NAME,
      description: desc,
      ...(image ? { images: [image] } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/brand/logo-kare.png"),
    slogan: "Bilginin izinde, düşüncenin ötesinde.",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "tr-TR",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/kesfet?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function articleJsonLd(article: Article, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seo_title ?? article.title,
    description: article.seo_description ?? article.excerpt,
    image: [absoluteUrl(`/api/og/${article.slug}`)],
    datePublished: article.published_at,
    dateModified: article.updated_at ?? article.published_at,
    inLanguage: "tr-TR",
    articleSection: article.category.name,
    keywords: article.tags.map((t) => t.name).join(", "),
    wordCount: article.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    author: article.author
      ? { "@type": article.author.username === "kutlubilge" ? "Organization" : "Person", name: article.author.full_name, url: absoluteUrl(`/uye/${article.author.username}`) }
      : { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo-kare.png") } },
    citation: article.bibliography.filter((b) => b.url).map((b) => b.url),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** JSON-LD'yi güvenle gömmek için: "<" karakterini kaçırır. */
export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
