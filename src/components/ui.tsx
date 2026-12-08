import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn, initials } from "@/lib/utils";
import { IconArrowRight } from "./icons";
import { StarMark } from "./brand";

/* ───────────── Görseller ───────────── */

export function CoverImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  ratio = "16/10",
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  ratio?: string;
}) {
  const style = { aspectRatio: ratio };
  if (!src) {
    return (
      <div className={cn("img-zoom relative overflow-hidden", className)} style={style}>
        <div className="absolute inset-0 grid place-items-center bg-paper-2 text-rule">
          <StarMark className="h-10 w-10" />
        </div>
      </div>
    );
  }
  const isLocal = src.startsWith("/");
  return (
    <div className={cn("img-zoom relative overflow-hidden", className)} style={style}>
      {isLocal ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      )}
    </div>
  );
}

export function Avatar({
  src,
  name,
  size = 40,
  className,
}: {
  src?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
}) {
  const style = { width: size, height: size };
  if (src) {
    const isLocal = src.startsWith("/");
    return (
      <span
        className={cn("relative inline-block shrink-0 overflow-hidden rounded-full bg-paper-2 ring-1 ring-rule", className)}
        style={style}
      >
        {isLocal ? (
          <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <Image src={src} alt="" fill sizes={`${size * 2}px`} className="object-cover" />
        )}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full bg-paper-2 font-serif text-ink-2 ring-1 ring-rule",
        className,
      )}
      style={{ ...style, fontSize: Math.max(11, size * 0.38) }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

/* ───────────── Tipografi yardımcıları ───────────── */

export function Kicker({ children, className, href }: { children: ReactNode; className?: string; href?: string }) {
  if (href) {
    return (
      <Link href={href} className={cn("kicker transition-colors hover:text-ink", className)}>
        {children}
      </Link>
    );
  }
  return <span className={cn("kicker", className)}>{children}</span>;
}

export function SectionHeading({
  numeral,
  title,
  lede,
  href,
  linkLabel = "Tümünü gör",
  className,
  as: Tag = "h2",
}: {
  numeral?: string;
  title: string;
  lede?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("rule-ink flex flex-col gap-3 pt-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="flex items-baseline gap-4">
        {numeral && <span className="numeral text-3xl leading-none sm:text-4xl">{numeral}</span>}
        <div>
          <Tag className="font-serif text-[1.65rem] leading-tight tracking-[-0.01em] sm:text-[2rem]">{title}</Tag>
          {lede && <p className="mt-1 max-w-xl text-sm text-ink-3">{lede}</p>}
        </div>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-ink-2 hover:text-ink sm:self-auto"
        >
          <span className="link-title">{linkLabel}</span>
          <IconArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  children,
  action,
  className,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center border border-dashed border-rule px-6 py-14 text-center", className)}>
      <StarMark className="mb-4 h-6 w-6 text-bronze-bright" />
      <p className="font-serif text-xl">{title}</p>
      {children && <div className="mt-2 max-w-md text-sm text-ink-3">{children}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Breadcrumb({ items }: { items: Array<{ name: string; href?: string }> }) {
  return (
    <nav aria-label="Konum" className="text-xs text-ink-3">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => (
          <li key={`${item.name}-${i}`} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-rule">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-ink hover:underline">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="line-clamp-1 text-ink-2">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );
  return (
    <nav aria-label="Sayfalar" className="mt-12 flex items-center justify-center gap-1.5 text-sm">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} className="btn btn-ghost btn-sm" rel="prev">
          Önceki
        </Link>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i > 0 && pages[i - 1] !== p - 1 && <span className="px-1 text-ink-3">…</span>}
          <Link
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              "grid h-9 min-w-9 place-items-center px-2 font-semibold tabular-nums",
              p === page ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2",
            )}
          >
            {p}
          </Link>
        </span>
      ))}
      {page < totalPages && (
        <Link href={hrefFor(page + 1)} className="btn btn-ghost btn-sm" rel="next">
          Sonraki
        </Link>
      )}
    </nav>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} aria-hidden />;
}

export function CardSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      <Skeleton className="aspect-[16/10] w-full" />
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-6 w-11/12" />
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="h-3 w-32" />
    </div>
  );
}

export function Notice({
  tone = "info",
  children,
  className,
}: {
  tone?: "info" | "success" | "danger";
  children: ReactNode;
  className?: string;
}) {
  const tones = {
    info: "border-rule bg-paper-2 text-ink-2",
    success: "border-success/40 bg-paper-2 text-success",
    danger: "border-danger/40 bg-paper-2 text-danger",
  } as const;
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn("border-l-2 px-4 py-3 text-sm", tones[tone], className)}>
      {children}
    </div>
  );
}
