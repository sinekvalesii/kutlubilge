import Link from "next/link";
import { formatDate, readingLabel, dateParts, formatCompact } from "@/lib/format";
import type { ArticleListItem } from "@/lib/types";
import { articlePath, cn } from "@/lib/utils";
import { Avatar, CoverImage } from "./ui";
import { IconArrowRight } from "./icons";

function Meta({ a, showAuthor = true, className }: { a: ArticleListItem; showAuthor?: boolean; className?: string }) {
  return (
    <p className={cn("meta flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      {showAuthor && a.author && <span className="font-medium text-ink-2">{a.author.full_name}</span>}
      {showAuthor && a.author && <span aria-hidden>·</span>}
      {a.published_at && <time dateTime={a.published_at}>{formatDate(a.published_at)}</time>}
      <span aria-hidden>·</span>
      <span>{readingLabel(a.reading_minutes)}</span>
    </p>
  );
}

function KickerLine({ a, extra }: { a: ArticleListItem; extra?: string }) {
  return (
    <p className="kicker flex items-center gap-2">
      <span>{a.category.name}</span>
      {extra && (
        <>
          <span aria-hidden className="text-rule">/</span>
          <span className="text-ink-3">{extra}</span>
        </>
      )}
    </p>
  );
}

/** Manşet: büyük görsel + dev başlık */
export function StoryHero({ a, label = "Haftanın yazısı" }: { a: ArticleListItem; label?: string }) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <article className="group grid gap-8 lg:grid-cols-12 lg:gap-12">
      <Link href={href} className="lg:col-span-7" tabIndex={-1} aria-hidden>
        <CoverImage src={a.cover_image} alt={a.cover_alt ?? ""} priority ratio="16/11" sizes="(min-width:1024px) 58vw, 100vw" />
      </Link>
      <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
        <div>
          <KickerLine a={a} extra={label} />
          <h2 className="mt-5 text-balance font-serif text-[clamp(2.3rem,4.4vw,4.4rem)] font-[450] leading-[1.02] tracking-[-0.02em]">
            <Link href={href} className="link-title">
              {a.title}
            </Link>
          </h2>
          <p className="dek mt-6 text-[1.28rem] leading-snug sm:text-[1.4rem]">{a.excerpt}</p>
        </div>
        <div className="mt-8 flex items-end justify-between gap-6 border-t border-rule pt-5">
          <div className="flex items-center gap-3">
            <Avatar src={a.author?.avatar_url} name={a.author?.full_name} size={38} />
            <Meta a={a} />
          </div>
          <Link
            href={href}
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold sm:inline-flex"
          >
            Okumaya başla
            <IconArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Standart kart: görsel üstte */
export function StoryCard({
  a,
  size = "md",
  showExcerpt = true,
  priority,
  className,
}: {
  a: ArticleListItem;
  size?: "sm" | "md" | "lg";
  showExcerpt?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <article className={cn("group flex flex-col", className)}>
      <Link href={href} tabIndex={-1} aria-hidden>
        <CoverImage
          src={a.cover_image}
          alt={a.cover_alt ?? ""}
          priority={priority}
          ratio={size === "lg" ? "4/3" : "16/10"}
          sizes={size === "lg" ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
        />
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <KickerLine a={a} />
        <h3 className={cn("mt-2.5", size === "lg" ? "display-l" : size === "sm" ? "title-s" : "title-m")}>
          <Link href={href} className="link-title">
            {a.title}
          </Link>
        </h3>
        {showExcerpt && <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-2">{a.excerpt}</p>}
        <Meta a={a} className="mt-4" />
      </div>
    </article>
  );
}

/** Yatay satır: küçük görsel + başlık */
export function StoryRow({ a, reverse, className }: { a: ArticleListItem; reverse?: boolean; className?: string }) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <article className={cn("group grid grid-cols-[1fr_7.5rem] gap-5 sm:grid-cols-[1fr_10rem]", reverse && "sm:grid-cols-[10rem_1fr]", className)}>
      <div className={cn(reverse && "sm:order-2")}>
        <KickerLine a={a} />
        <h3 className="title-s mt-2">
          <Link href={href} className="link-title">
            {a.title}
          </Link>
        </h3>
        <Meta a={a} showAuthor={false} className="mt-2.5" />
      </div>
      <Link href={href} tabIndex={-1} aria-hidden className={cn(reverse && "sm:order-1")}>
        <CoverImage src={a.cover_image} alt="" ratio="1/1" sizes="160px" />
      </Link>
    </article>
  );
}

/** Yalnızca metin: numaralı */
export function StoryText({ a, index, className }: { a: ArticleListItem; index?: number; className?: string }) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <article className={cn("group", className)}>
      <div className="flex items-baseline gap-3">
        {index !== undefined && <span className="numeral text-2xl leading-none">{String(index).padStart(2, "0")}</span>}
        <KickerLine a={a} />
      </div>
      <h3 className="title-m mt-3">
        <Link href={href} className="link-title">
          {a.title}
        </Link>
      </h3>
      <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-2">{a.excerpt}</p>
      <Meta a={a} showAuthor={false} className="mt-3" />
    </article>
  );
}

/** Sıralı liste: dev rakam */
export function StoryRanked({ a, rank }: { a: ArticleListItem; rank: number }) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <article className="group grid grid-cols-[2.6rem_1fr] gap-3 border-t border-rule py-4 first:border-t-0 first:pt-0">
      <span className="numeral text-[2.4rem] leading-[0.9]" aria-hidden>
        {rank}
      </span>
      <div>
        <p className="kicker">{a.category.name}</p>
        <h3 className="title-s mt-1.5">
          <Link href={href} className="link-title">
            {a.title}
          </Link>
        </h3>
        <p className="meta mt-1.5">
          {readingLabel(a.reading_minutes)}
          {a.view_count > 0 && <> · {formatCompact(a.view_count)} okunma</>}
        </p>
      </div>
    </article>
  );
}

/** Kronolojik dizin: solda tarih */
export function StoryIndex({ a }: { a: ArticleListItem }) {
  const href = articlePath(a.category.slug, a.slug);
  const { day, month } = dateParts(a.published_at);
  return (
    <article className="group grid grid-cols-[3.4rem_1fr] gap-4 border-t border-rule py-5 sm:grid-cols-[4.5rem_1fr_9rem] sm:gap-6">
      <div className="text-center">
        <div className="font-serif text-[1.9rem] leading-none tabular-nums">{day}</div>
        <div className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-3">{month}</div>
      </div>
      <div>
        <p className="kicker">{a.category.name}</p>
        <h3 className="title-s mt-1.5 sm:text-[1.32rem]">
          <Link href={href} className="link-title">
            {a.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink-3">{a.excerpt}</p>
      </div>
      <Link href={href} tabIndex={-1} aria-hidden className="hidden sm:block">
        <CoverImage src={a.cover_image} alt="" ratio="4/3" sizes="144px" />
      </Link>
    </article>
  );
}

/** Gece bandı için tipografik kart */
export function StoryNight({ a, large }: { a: ArticleListItem; large?: boolean }) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <article className="group">
      <p className="kicker">{a.category.name}</p>
      <h3 className={cn("mt-3", large ? "display-l" : "title-m")}>
        <Link href={href} className="link-title">
          {a.title}
        </Link>
      </h3>
      <p className={cn("dek mt-4", large ? "text-xl leading-snug" : "line-clamp-3 text-[1.02rem] leading-relaxed")}>{a.excerpt}</p>
      <p className="meta mt-4">
        {formatDate(a.published_at)} · {readingLabel(a.reading_minutes)}
      </p>
    </article>
  );
}

export function ArticleGrid({ items, className }: { items: ArticleListItem[]; className?: string }) {
  return (
    <div className={cn("grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((a) => (
        <StoryCard key={a.id} a={a} />
      ))}
    </div>
  );
}
