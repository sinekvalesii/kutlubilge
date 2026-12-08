"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconComment, IconDots, IconExternal, IconLink, IconShare, IconStar, IconTrash } from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { Avatar } from "@/components/ui";
import { formatCompact, formatDateTime, formatRelative } from "@/lib/format";
import { mediaPathFromUrl } from "@/lib/media";
import { POST_KIND_LABELS, ROLE_LABELS, isEditor } from "@/lib/roles";
import { getBrowserClient } from "@/lib/supabase/client";
import type { Post } from "@/lib/types";
import { cn } from "@/lib/utils";

const URL_RE = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]'])/g;

/** Düz metindeki bağlantıları güvenli <a> öğelerine dönüştürür (HTML yorumlanmaz). */
function Linkified({ text }: { text: string }) {
  const parts = text.split(URL_RE);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} href={part} target="_blank" rel="nofollow ugc noopener noreferrer" className="link-inline break-all">
            {part.replace(/^https?:\/\/(www\.)?/, "").slice(0, 48)}
            {part.replace(/^https?:\/\/(www\.)?/, "").length > 48 ? "…" : ""}
          </a>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function PostCard({
  post,
  initiallyLiked = false,
  detail = false,
  onRemoved,
}: {
  post: Post;
  initiallyLiked?: boolean;
  detail?: boolean;
  onRemoved?: () => void;
}) {
  const { state } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [liked, setLiked] = useState(initiallyLiked);
  const [likes, setLikes] = useState(post.like_count);
  const [burst, setBurst] = useState(0);
  const [status, setStatus] = useState(post.status);
  const [removed, setRemoved] = useState(false);
  const busy = useRef(false);
  const userId = state.status === "auth" ? state.userId : null;
  const viewerRole = state.status === "auth" ? state.profile?.role : undefined;
  const isOwner = Boolean(userId && post.author?.id === userId);
  const canModerate = isEditor(viewerRole);
  const path = `/topluluk/${post.id}`;

  if (removed) return null;

  const toggleLike = async () => {
    if (state.status === "disabled") return toast("Beğeni özelliği, veritabanı bağlandığında etkinleşecek.");
    if (!userId) return toast("Beğenmek için giriş yapın — buraya tıklayın.", "default", `/giris?next=${encodeURIComponent(path)}`);
    if (busy.current) return;
    busy.current = true;
    const supabase = getBrowserClient()!;
    const next = !liked;
    setLiked(next);
    setLikes((c) => Math.max(0, c + (next ? 1 : -1)));
    if (next) setBurst((b) => b + 1);
    const { error } = next
      ? await supabase.from("likes").insert({ user_id: userId, post_id: post.id })
      : await supabase.from("likes").delete().eq("user_id", userId).eq("post_id", post.id);
    if (error && error.code !== "23505") {
      setLiked(!next);
      setLikes((c) => Math.max(0, c + (next ? -1 : 1)));
      toast("İşlem tamamlanamadı.", "error");
    }
    busy.current = false;
  };

  const share = async () => {
    const url = `${window.location.origin}${path}`;
    if ("share" in navigator && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: `${post.author?.full_name ?? "Kutlu Bilge"} — Topluluk`, url });
        return;
      } catch {
        /* vazgeçildi */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Paylaşım bağlantısı kopyalandı.", "success");
    } catch {
      toast("Bağlantı kopyalanamadı.", "error");
    }
  };

  const remove = async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    if (!window.confirm("Bu paylaşımı kalıcı olarak silmek istediğinize emin misiniz?")) return;
    const { error } = await supabase.from("posts").delete().eq("id", post.id);
    if (error) return toast("Paylaşım silinemedi.", "error");
    const imagePath = post.image_url ? mediaPathFromUrl(post.image_url) : null;
    if (imagePath) void supabase.storage.from("media").remove([imagePath]);
    toast("Paylaşım silindi.");
    if (detail) {
      router.push("/topluluk");
      router.refresh();
    } else {
      setRemoved(true);
      onRemoved?.();
    }
  };

  const toggleHidden = async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const next = status === "visible" ? "hidden" : "visible";
    const { error } = await supabase.from("posts").update({ status: next }).eq("id", post.id);
    if (error) return toast("Durum güncellenemedi.", "error");
    setStatus(next);
    toast(next === "hidden" ? "Paylaşım gizlendi." : "Paylaşım yeniden görünür.");
  };

  const author = post.author;
  const kindLabel = POST_KIND_LABELS[post.kind];

  return (
    <article className={cn("relative", detail ? "py-2" : "border-b border-rule py-7")} aria-labelledby={`p-${post.id}`}>
      {status === "hidden" && (
        <p className="mb-4 border-l-2 border-danger/50 bg-paper-2 px-3 py-2 text-xs text-danger">
          Bu paylaşım moderasyon nedeniyle gizlendi; yalnızca siz ve editörler görebilirsiniz.
        </p>
      )}
      <header className="flex items-start gap-3">
        {author ? (
          <Link href={`/uye/${author.username}`} className="shrink-0" aria-label={`${author.full_name} profili`}>
            <Avatar src={author.avatar_url} name={author.full_name} size={detail ? 48 : 42} />
          </Link>
        ) : (
          <Avatar name="?" size={42} />
        )}
        <div className="min-w-0 flex-1">
          <p id={`p-${post.id}`} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[0.92rem] leading-tight">
            {author ? (
              <Link href={`/uye/${author.username}`} className="font-semibold hover:underline">
                {author.full_name}
              </Link>
            ) : (
              <span className="font-semibold">Silinmiş üye</span>
            )}
            {author?.role && author.role !== "uye" && (
              <span className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-bronze">{ROLE_LABELS[author.role]}</span>
            )}
          </p>
          <p className="mt-1 text-xs text-ink-3">
            {author && <span>@{author.username} · </span>}
            <Link href={path} className="hover:text-ink hover:underline">
              <time dateTime={post.created_at} title={formatDateTime(post.created_at)}>
                {formatRelative(post.created_at)}
              </time>
            </Link>
          </p>
        </div>
        <span
          className={cn(
            "mt-0.5 shrink-0 border px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.16em]",
            post.kind === "soru" ? "border-navy text-navy" : post.kind === "kesif" ? "border-bronze text-bronze" : "border-rule text-ink-3",
          )}
        >
          {kindLabel}
        </span>
        {(isOwner || canModerate) && (
          <PostMenu>
            {canModerate && (
              <MenuItem onClick={toggleHidden}>{status === "visible" ? "Paylaşımı gizle" : "Yeniden göster"}</MenuItem>
            )}
            <MenuItem onClick={remove} danger icon={<IconTrash size={15} />}>
              Sil
            </MenuItem>
          </PostMenu>
        )}
      </header>

      <div className={cn("mt-3", detail ? "sm:pl-[60px]" : "sm:pl-[54px]")}>
        <p
          className={cn(
            "whitespace-pre-line break-words text-ink",
            post.kind === "soru"
              ? "font-serif text-[1.28rem] leading-snug"
              : detail
                ? "text-[1.08rem] leading-relaxed"
                : "text-[1rem] leading-relaxed",
          )}
        >
          <Linkified text={post.body} />
        </p>

        {post.image_url && (
          <figure className="mt-4 overflow-hidden border border-rule bg-paper-2">
            <div className="relative aspect-[16/10]">
              <Image
                src={post.image_url}
                alt={post.image_alt ?? ""}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            {post.image_alt && detail && <figcaption className="px-3 py-2 text-xs text-ink-3">{post.image_alt}</figcaption>}
          </figure>
        )}

        {post.article && (
          <Link
            href={`/${post.article.category?.slug ?? "kesfet"}/${post.article.slug}`}
            className="group mt-4 block border border-ink px-5 py-4 transition-colors hover:bg-paper-2"
          >
            <span className="kicker">{post.article.category?.name ?? "Kutlu Bilge"} · Yazı</span>
            <span className="mt-1.5 block font-serif text-[1.22rem] leading-snug group-hover:underline">{post.article.title}</span>
            {post.article.excerpt && <span className="mt-1.5 line-clamp-2 block text-sm text-ink-3">{post.article.excerpt}</span>}
          </Link>
        )}

        {post.link_url && !post.article && (
          <a
            href={post.link_url}
            target="_blank"
            rel="nofollow ugc noopener noreferrer"
            className="mt-4 flex items-center gap-3 border border-rule px-4 py-3 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink"
          >
            <IconExternal size={16} className="shrink-0 text-bronze" />
            <span className="min-w-0 flex-1 truncate">
              <span className="font-semibold">{hostOf(post.link_url)}</span>
              <span className="text-ink-3"> — {post.link_url.replace(/^https?:\/\//, "")}</span>
            </span>
          </a>
        )}

        <footer className="mt-4 flex items-center gap-6 text-sm text-ink-3">
          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={liked}
            aria-label={liked ? "Beğeniyi geri al" : "Beğen"}
            className={cn("relative inline-flex items-center gap-1.5 font-semibold transition-colors", liked ? "text-bronze" : "hover:text-ink")}
          >
            <span className="relative grid h-8 w-8 place-items-center">
              <m.span
                key={burst}
                initial={burst ? { scale: 0.55, rotate: -25 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 14 }}
              >
                <IconStar size={18} filled={liked} />
              </m.span>
              <AnimatePresence>
                {burst > 0 && liked && (
                  <m.span
                    key={`r-${burst}`}
                    className="pointer-events-none absolute inset-0 rounded-full border border-bronze-bright"
                    initial={{ scale: 0.4, opacity: 0.9 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </AnimatePresence>
            </span>
            <span className="tabular-nums">{formatCompact(likes)}</span>
          </button>
          {detail ? (
            <span className="inline-flex items-center gap-1.5">
              <IconComment size={18} /> <span className="tabular-nums">{formatCompact(post.comment_count)}</span>
            </span>
          ) : (
            <Link href={`${path}#yanitlar`} className="inline-flex items-center gap-1.5 font-semibold hover:text-ink" aria-label="Yanıtlar">
              <IconComment size={18} /> <span className="tabular-nums">{formatCompact(post.comment_count)}</span>
            </Link>
          )}
          <button type="button" onClick={share} className="ml-auto inline-flex items-center gap-1.5 font-semibold hover:text-ink">
            {detail ? <IconLink size={17} /> : <IconShare size={17} />}
            <span className="hidden sm:inline">Paylaş</span>
          </button>
        </footer>
      </div>
    </article>
  );
}

function PostMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div className="relative -mr-2 -mt-1" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="grid h-9 w-9 place-items-center text-ink-3 hover:text-ink"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Paylaşım seçenekleri"
      >
        <IconDots size={18} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-30 mt-1 w-48 border border-ink bg-paper py-1 shadow-[0_16px_40px_-18px_rgb(0_0_0/0.4)]" onClick={() => setOpen(false)}>
          {children}
        </div>
      )}
    </div>
  );
}

function MenuItem({ children, onClick, danger, icon }: { children: ReactNode; onClick: () => void; danger?: boolean; icon?: ReactNode }) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn("flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm hover:bg-paper-2", danger ? "text-danger" : "text-ink-2 hover:text-ink")}
    >
      {icon}
      {children}
    </button>
  );
}
