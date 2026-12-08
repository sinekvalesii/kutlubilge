import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Bilge Yıldızı — Anadolu Selçuklu geometrik süslemelerindeki sekiz köşeli
 * yıldızdan esinlenen özgün amblem: iki kare, bir halka ve merkezde "bilgi noktası".
 */
const STAR_POINTS = Array.from({ length: 16 }, (_, k) => {
  const angle = ((k * 22.5 - 90) * Math.PI) / 180;
  const r = k % 2 === 0 ? 27 : 20.7;
  return `${(32 + r * Math.cos(angle)).toFixed(2)},${(32 + r * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

export function Emblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      stroke="currentColor"
    >
      <polygon points={STAR_POINTS} strokeWidth="2.2" strokeLinejoin="miter" />
      <rect x="18.5" y="18.5" width="27" height="27" strokeWidth="1" opacity="0.55" />
      <rect x="18.5" y="18.5" width="27" height="27" strokeWidth="1" opacity="0.55" transform="rotate(45 32 32)" />
      <circle cx="32" cy="32" r="9" strokeWidth="2" />
      <circle cx="32" cy="32" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Küçük sekiz köşeli yıldız — wordmark'taki İ noktası ve süs öğeleri için. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.6l2.55 3.3 4.1-.55-.55 4.1L21.4 12l-3.3 2.55.55 4.1-4.1-.55L12 21.4l-2.55-3.3-4.1.55.55-4.1L2.6 12l3.3-2.55-.55-4.1 4.1.55z" />
    </svg>
  );
}

/** Tipografik logo: "KUTLU BİLGE" — İ harfinin noktası bronz bir yıldızdır. */
export function Wordmark({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" | "xl" }) {
  const sizes = {
    sm: "text-[1.05rem] tracking-[0.2em]",
    md: "text-[1.35rem] tracking-[0.2em]",
    lg: "text-[clamp(2.2rem,5vw,3.6rem)] tracking-[0.16em]",
    xl: "text-[clamp(2.6rem,8vw,6.5rem)] tracking-[0.12em]",
  } as const;
  return (
    <span
      className={cn("inline-flex items-baseline font-serif font-medium uppercase leading-none", sizes[size], className)}
      style={{ fontVariationSettings: '"opsz" 72' }}
      aria-label="Kutlu Bilge"
      role="img"
    >
      <span aria-hidden>KUTLU B</span>
      <span aria-hidden className="relative inline-block">
        I
        <StarMark className="absolute left-1/2 top-[-0.34em] h-[0.3em] w-[0.3em] -translate-x-1/2 text-bronze-bright" />
      </span>
      <span aria-hidden>LGE</span>
    </span>
  );
}

export function Logo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const emblem = { sm: "h-6 w-6", md: "h-7 w-7", lg: "h-11 w-11" }[size];
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5 text-ink", className)} aria-label="Kutlu Bilge — Ana sayfa">
      <Emblem className={cn(emblem, "text-bronze transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:rotate-45")} />
      <Wordmark size={size === "lg" ? "lg" : size} />
    </Link>
  );
}

/** Bölüm ayıracı: üç küçük yıldız ve ince çizgiler. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 text-bronze-bright", className)} aria-hidden>
      <span className="h-px w-12 bg-rule" />
      <StarMark className="h-2.5 w-2.5" />
      <StarMark className="h-3.5 w-3.5" />
      <StarMark className="h-2.5 w-2.5" />
      <span className="h-px w-12 bg-rule" />
    </div>
  );
}
