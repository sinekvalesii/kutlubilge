"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  IconBookmark,
  IconCheck,
  IconClose,
  IconLink,
  IconMail,
  IconMinus,
  IconPlus,
  IconShare,
  IconStar,
  IconTextSize,
} from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { useTheme } from "@/components/theme";
import { getBrowserClient } from "@/lib/supabase/client";
import { formatCompact } from "@/lib/format";
import { cn } from "@/lib/utils";

/* ─────────────────────────── Etkileşim durumu ─────────────────────────── */

interface Ctx {
  liked: boolean;
  likeCount: number;
  bookmarked: boolean;
  toggleLike: () => void;
  toggleBookmark: () => void;
  share: () => void;
  copyLink: () => void;
  url: string;
  title: string;
  shareOpen: boolean;
  setShareOpen: (v: boolean) => void;
  burst: number;
}

const ArticleCtx = createContext<Ctx | null>(null);
const useArticle = () => useContext(ArticleCtx)!;

export function ArticleInteractionProvider({
  articleId,
  initialLikes,
  path,
  title,
  children,
}: {
  articleId: string;
  initialLikes: number;
  path: string;
  title: string;
  children: ReactNode;
}) {
  const { state } = useAuth();
  const toast = useToast();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikes);
  const [bookmarked, setBookmarked] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const busy = useRef(false);
  const [url, setUrl] = useState(path);
  const userId = state.status === "auth" ? state.userId : null;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(`${window.location.origin}${path}`);
  }, [path]);

  // Güncel beğeni sayısı ve kullanıcının durumu
  useEffect(() => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    let active = true;
    void supabase
      .from("articles")
      .select("like_count")
      .eq("id", articleId)
      .maybeSingle()
      .then(({ data }) => {
        if (active && data) setLikeCount((data as { like_count: number }).like_count);
      });
    if (userId) {
      void Promise.all([
        supabase.from("likes").select("id").eq("user_id", userId).eq("article_id", articleId).maybeSingle(),
        supabase.from("bookmarks").select("article_id").eq("user_id", userId).eq("article_id", articleId).maybeSingle(),
      ]).then(([l, b]) => {
        if (!active) return;
        setLiked(Boolean(l.data));
        setBookmarked(Boolean(b.data));
      });
    }
    return () => {
      active = false;
    };
  }, [articleId, userId]);

  const requireAuth = useCallback(
    (action: string) => {
      if (state.status === "disabled") {
        toast("Bu özellik, site veritabanına bağlandığında etkinleşecek.");
        return false;
      }
      if (!userId) {
        toast(`${action} için giriş yapın — buraya tıklayın.`, "default", `/giris?next=${encodeURIComponent(path)}`);
        return false;
      }
      return true;
    },
    [state.status, userId, toast, path],
  );

  const toggleLike = useCallback(async () => {
    if (!requireAuth("Yazıyı beğenmek") || busy.current) return;
    const supabase = getBrowserClient()!;
    busy.current = true;
    const next = !liked;
    setLiked(next);
    setLikeCount((c) => Math.max(0, c + (next ? 1 : -1)));
    if (next) setBurst((b) => b + 1);
    const { error } = next
      ? await supabase.from("likes").insert({ user_id: userId, article_id: articleId })
      : await supabase.from("likes").delete().eq("user_id", userId!).eq("article_id", articleId);
    if (error && error.code !== "23505") {
      setLiked(!next);
      setLikeCount((c) => Math.max(0, c + (next ? -1 : 1)));
      toast("İşlem tamamlanamadı. Lütfen tekrar deneyin.", "error");
    }
    busy.current = false;
  }, [requireAuth, liked, userId, articleId, toast]);

  const toggleBookmark = useCallback(async () => {
    if (!requireAuth("Yazıyı kaydetmek") || busy.current) return;
    const supabase = getBrowserClient()!;
    busy.current = true;
    const next = !bookmarked;
    setBookmarked(next);
    const { error } = next
      ? await supabase.from("bookmarks").insert({ user_id: userId, article_id: articleId })
      : await supabase.from("bookmarks").delete().eq("user_id", userId!).eq("article_id", articleId);
    if (error && error.code !== "23505") {
      setBookmarked(!next);
      toast("İşlem tamamlanamadı. Lütfen tekrar deneyin.", "error");
    } else {
      toast(next ? "Okuma listenize eklendi." : "Okuma listenizden çıkarıldı.", "success", next ? "/panel/okuma-listesi" : undefined);
    }
    busy.current = false;
  }, [requireAuth, bookmarked, userId, articleId, toast]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast("Bağlantı panoya kopyalandı.", "success");
    } catch {
      toast("Bağlantı kopyalanamadı.", "error");
    }
  }, [url, toast]);

  const share = useCallback(async () => {
    if (typeof navigator !== "undefined" && "share" in navigator && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* kullanıcı vazgeçti */
      }
    }
    setShareOpen(true);
  }, [title, url]);

  return (
    <ArticleCtx.Provider
      value={{ liked, likeCount, bookmarked, toggleLike, toggleBookmark, share, copyLink, url, title, shareOpen, setShareOpen, burst }}
    >
      {children}
      <ShareSheet />
    </ArticleCtx.Provider>
  );
}

/* ─────────────────────────── Düğmeler ─────────────────────────── */

function LikeButton({ compact }: { compact?: boolean }) {
  const { liked, likeCount, toggleLike, burst } = useArticle();
  return (
    <button
      type="button"
      onClick={toggleLike}
      aria-pressed={liked}
      aria-label={liked ? "Beğeniyi geri al" : "Beğen"}
      className={cn(
        "relative inline-flex items-center gap-2 text-sm font-semibold transition-colors",
        liked ? "text-bronze" : "text-ink-2 hover:text-ink",
      )}
    >
      <span className="relative grid h-9 w-9 place-items-center">
        <m.span key={burst} initial={burst ? { scale: 0.6, rotate: -30 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
          <IconStar size={21} filled={liked} />
        </m.span>
        <AnimatePresence>
          {burst > 0 && liked && (
            <m.span key={`b-${burst}`} className="pointer-events-none absolute inset-0" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.7 }}>
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i / 8) * Math.PI * 2;
                return (
                  <m.span
                    key={i}
                    className="absolute left-1/2 top-1/2 h-1 w-1 rotate-45 bg-bronze-bright"
                    initial={{ x: 0, y: 0, scale: 1 }}
                    animate={{ x: Math.cos(a) * 20, y: Math.sin(a) * 20, scale: 0.4 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                  />
                );
              })}
              <m.span
                className="absolute inset-0 rounded-full border border-bronze-bright"
                initial={{ scale: 0.4, opacity: 0.9 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.55 }}
              />
            </m.span>
          )}
        </AnimatePresence>
      </span>
      {!compact && <span>Beğen</span>}
      <span className="tabular-nums">{formatCompact(likeCount)}</span>
    </button>
  );
}

function BookmarkButton({ compact }: { compact?: boolean }) {
  const { bookmarked, toggleBookmark } = useArticle();
  return (
    <button
      type="button"
      onClick={toggleBookmark}
      aria-pressed={bookmarked}
      aria-label={bookmarked ? "Okuma listesinden çıkar" : "Kaydet"}
      className={cn(
        "inline-flex items-center gap-2 text-sm font-semibold transition-colors",
        bookmarked ? "text-bronze" : "text-ink-2 hover:text-ink",
      )}
    >
      <span className="grid h-9 w-9 place-items-center">
        <IconBookmark size={20} filled={bookmarked} />
      </span>
      {!compact && <span>{bookmarked ? "Kaydedildi" : "Kaydet"}</span>}
    </button>
  );
}

function IconAction({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-9 w-9 place-items-center text-ink-2 transition-colors hover:text-ink"
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}

export function ArticleToolbar() {
  const { share, copyLink } = useArticle();
  return (
    <div className="flex items-center justify-between gap-2 border-y border-rule py-1.5" data-print="hide">
      <div className="flex items-center gap-3 sm:gap-5">
        <LikeButton />
        <BookmarkButton />
      </div>
      <div className="flex items-center gap-0.5">
        <IconAction onClick={share} label="Paylaş">
          <IconShare size={19} />
        </IconAction>
        <IconAction onClick={copyLink} label="Bağlantıyı kopyala">
          <IconLink size={19} />
        </IconAction>
        <ReaderSettings />
      </div>
    </div>
  );
}

/** Mobilde ekranın altında sabit duran eylem çubuğu. */
export function MobileActionBar() {
  const { share } = useArticle();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 600 && (y < last || y + window.innerHeight < document.body.scrollHeight - 400));
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ type: "spring", stiffness: 380, damping: 36 }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-ink bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
          data-print="hide"
        >
          <div className="flex items-center justify-around px-4 py-1">
            <LikeButton compact />
            <BookmarkButton compact />
            <IconAction onClick={share} label="Paylaş">
              <IconShare size={20} />
            </IconAction>
            <ReaderSettings up />
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────── Paylaşım ─────────────────────────── */

function ShareSheet() {
  const { shareOpen, setShareOpen, url, title, copyLink } = useArticle();
  const enc = encodeURIComponent;
  const links = [
    { label: "X", href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: "Telegram", href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}` },
  ];
  useEffect(() => {
    if (!shareOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShareOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shareOpen, setShareOpen]);
  return (
    <AnimatePresence>
      {shareOpen && (
        <m.div
          className="fixed inset-0 z-[66] flex items-end justify-center bg-ink/35 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setShareOpen(false)}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Yazıyı paylaş"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="w-full max-w-md border border-ink bg-paper p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="kicker">Paylaş</p>
                <p className="mt-2 font-serif text-xl leading-snug">{title}</p>
              </div>
              <button type="button" onClick={() => setShareOpen(false)} className="grid h-9 w-9 place-items-center" aria-label="Kapat">
                <IconClose size={18} />
              </button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="chip justify-center py-2.5">
                  {l.label}
                </a>
              ))}
              <a href={`mailto:?subject=${enc(title)}&body=${enc(url)}`} className="chip justify-center gap-1.5 py-2.5">
                <IconMail size={14} /> E-posta
              </a>
            </div>
            <div className="mt-5 flex items-stretch border border-rule">
              <input readOnly value={url} className="min-w-0 flex-1 bg-transparent px-3 text-xs text-ink-3" aria-label="Yazının bağlantısı" />
              <button type="button" onClick={copyLink} className="btn btn-primary btn-sm">
                <IconLink size={14} /> Kopyala
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────── Okuma ayarları ─────────────────────────── */

const SIZES = [1, 1.0625, 1.125, 1.1875, 1.25, 1.3125];

function readPrefs(): { size: number; font: "sans" | "serif" } {
  try {
    const r = JSON.parse(localStorage.getItem("kb-reader") || "{}") as { size?: number; font?: "sans" | "serif" };
    return { size: r.size ?? 1.125, font: r.font ?? "sans" };
  } catch {
    return { size: 1.125, font: "sans" };
  }
}

function ReaderSettings({ up }: { up?: boolean }) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<{ size: number; font: "sans" | "serif" }>({ size: 1.125, font: "sans" });
  const [theme, setTheme] = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefs(readPrefs());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const apply = (next: { size: number; font: "sans" | "serif" }) => {
    setPrefs(next);
    document.documentElement.style.setProperty("--reader-size", `${next.size}rem`);
    document.documentElement.setAttribute("data-reader-font", next.font);
    try {
      localStorage.setItem("kb-reader", JSON.stringify(next));
    } catch {
      /* yoksay */
    }
  };
  const idx = SIZES.indexOf(prefs.size);
  const step = (d: number) => apply({ ...prefs, size: SIZES[Math.min(SIZES.length - 1, Math.max(0, (idx < 0 ? 2 : idx) + d))] });

  return (
    <div className="relative" ref={ref}>
      <IconAction onClick={() => setOpen((v) => !v)} label="Okuma ayarları">
        <IconTextSize size={20} />
      </IconAction>
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: up ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: up ? 6 : -6 }}
            transition={{ duration: 0.16 }}
            className={cn(
              "absolute right-0 z-50 w-72 border border-ink bg-paper p-4 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)]",
              up ? "bottom-full mb-2" : "top-full mt-2",
            )}
            role="dialog"
            aria-label="Okuma ayarları"
          >
            <p className="kicker">Yazı boyutu</p>
            <div className="mt-2 flex items-center justify-between border border-rule">
              <button type="button" onClick={() => step(-1)} className="grid h-10 w-12 place-items-center hover:bg-paper-2" aria-label="Yazıyı küçült" disabled={idx === 0}>
                <IconMinus size={16} />
              </button>
              <span className="font-serif text-lg tabular-nums">{Math.round(prefs.size * 16)} pt</span>
              <button type="button" onClick={() => step(1)} className="grid h-10 w-12 place-items-center hover:bg-paper-2" aria-label="Yazıyı büyüt" disabled={idx === SIZES.length - 1}>
                <IconPlus size={16} />
              </button>
            </div>
            <p className="kicker mt-4">Yazı tipi</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["sans", "serif"] as const).map((font) => (
                <button key={font} type="button" onClick={() => apply({ ...prefs, font })} className="chip justify-center py-2" aria-pressed={prefs.font === font}>
                  <span className={font === "serif" ? "font-serif text-base" : "text-sm"}>{font === "sans" ? "Modern" : "Klasik"}</span>
                  {prefs.font === font && <IconCheck size={13} />}
                </button>
              ))}
            </div>
            <p className="kicker mt-4">Okuma modu</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["light", "dark"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setTheme(t)} className="chip justify-center py-2" aria-pressed={theme === t}>
                  {t === "light" ? "Aydınlık" : "Karanlık"}
                  {theme === t && <IconCheck size={13} />}
                </button>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────── İlerleme ve izleme ─────────────────────────── */

export function ReadingProgress({ targetId }: { targetId: string }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      setP(done);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [targetId]);
  return (
    <div
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-bronze"
      style={{ transform: `scaleX(${p})` }}
      role="progressbar"
      aria-label="Okuma ilerlemesi"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(p * 100)}
      data-print="hide"
    />
  );
}

/** Okunma sayacı ve (üyeler için) okuma geçmişi. */
export function ReadTracker({ articleId, targetId }: { articleId: string; targetId: string }) {
  const { state } = useAuth();
  const userId = state.status === "auth" ? state.userId : null;
  const best = useRef(0);
  const saved = useRef(-1);

  useEffect(() => {
    const key = `kb-v-${articleId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* yoksay */
    }
    const t = window.setTimeout(() => {
      void fetch("/api/views", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: articleId }), keepalive: true });
    }, 4000);
    return () => window.clearTimeout(t);
  }, [articleId]);

  useEffect(() => {
    if (!userId) return;
    const supabase = getBrowserClient();
    const el = document.getElementById(targetId);
    if (!supabase || !el) return;
    const save = async () => {
      const progress = Math.round(best.current * 100);
      if (progress === saved.current) return;
      saved.current = progress;
      await supabase
        .from("reading_history")
        .upsert(
          { user_id: userId, article_id: articleId, progress, last_read_at: new Date().toISOString() },
          { onConflict: "user_id,article_id" },
        );
    };
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / rect.height));
      if (done > best.current + 0.2 || (done > 0.95 && best.current < 1)) {
        best.current = done > 0.95 ? 1 : done;
        void save();
      }
    };
    const first = window.setTimeout(() => {
      best.current = Math.max(best.current, 0.05);
      void save();
    }, 8000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, [userId, articleId, targetId]);

  return null;
}

/* ─────────────────────────── İçindekiler ─────────────────────────── */

export function TableOfContents({ items, mobile }: { items: Array<{ id: string; text: string; level: 2 | 3 }>; mobile?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => Boolean(e));
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0 },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [items]);

  if (items.length === 0) return null;
  const list = (
    <ol className="space-y-0.5 text-[0.84rem]">
      {items.map((item, i) => (
        <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
          <a
            href={`#${item.id}`}
            className={cn(
              "group flex gap-3 border-l-2 py-1.5 pl-3 leading-snug transition-colors",
              active === item.id ? "border-bronze text-ink" : "border-rule text-ink-3 hover:border-ink-3 hover:text-ink",
            )}
          >
            {item.level === 2 && <span className="numeral w-6 shrink-0 text-sm">{toRomanSmall(items, i)}</span>}
            <span>{item.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
  if (mobile) {
    return (
      <details className="group mb-10 border-y border-ink py-3 lg:hidden" data-print="hide">
        <summary className="flex cursor-pointer list-none items-center justify-between">
          <span className="kicker">İçindekiler</span>
          <span className="text-xs text-ink-3 group-open:hidden">{items.filter((i) => i.level === 2).length} bölüm · göster</span>
          <span className="hidden text-xs text-ink-3 group-open:inline">gizle</span>
        </summary>
        <div className="mt-4">{list}</div>
      </details>
    );
  }
  return (
    <nav aria-label="İçindekiler">
      <p className="kicker mb-4">İçindekiler</p>
      {list}
    </nav>
  );
}

function toRomanSmall(items: Array<{ level: 2 | 3 }>, index: number) {
  const n = items.slice(0, index + 1).filter((i) => i.level === 2).length;
  return ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][n] ?? String(n);
}

export function LoginHint({ path, children }: { path: string; children: ReactNode }) {
  return (
    <Link href={`/giris?next=${encodeURIComponent(path)}`} className="link-inline">
      {children}
    </Link>
  );
}
