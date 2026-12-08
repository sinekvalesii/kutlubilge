"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconTrash } from "@/components/icons";
import { useToast } from "@/components/providers";
import { CoverImage, EmptyState } from "@/components/ui";
import { formatDate, formatRelative, readingLabel } from "@/lib/format";
import { getBrowserClient } from "@/lib/supabase/client";
import type { ArticleListItem } from "@/lib/types";
import { articlePath } from "@/lib/utils";

function Row({ a, aside, onRemove, removeLabel }: { a: ArticleListItem; aside?: React.ReactNode; onRemove: () => void; removeLabel: string }) {
  const href = articlePath(a.category.slug, a.slug);
  return (
    <m.li layout exit={{ opacity: 0, x: -12 }} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-rule py-5 sm:grid-cols-[9rem_1fr_auto] sm:gap-6">
      <Link href={href} tabIndex={-1} aria-hidden>
        <CoverImage src={a.cover_image} alt="" ratio="4/3" sizes="144px" />
      </Link>
      <div className="min-w-0">
        <p className="kicker">{a.category.name}</p>
        <h2 className="title-s mt-1.5">
          <Link href={href} className="link-title">
            {a.title}
          </Link>
        </h2>
        <p className="meta mt-2">
          {formatDate(a.published_at)} · {readingLabel(a.reading_minutes)}
        </p>
        {aside}
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="col-start-2 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-ink-3 hover:text-danger sm:col-start-3"
        aria-label={`${removeLabel}: ${a.title}`}
      >
        <IconTrash size={14} /> {removeLabel}
      </button>
    </m.li>
  );
}

export function SavedList({ userId, initial }: { userId: string; initial: ArticleListItem[] }) {
  const toast = useToast();
  const [items, setItems] = useState(initial);

  const remove = async (id: string) => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const prev = items;
    setItems((list) => list.filter((a) => a.id !== id));
    const { error } = await supabase.from("bookmarks").delete().eq("user_id", userId).eq("article_id", id);
    if (error) {
      setItems(prev);
      toast("Yazı listeden çıkarılamadı.", "error");
    } else toast("Okuma listenizden çıkarıldı.");
  };

  if (items.length === 0) {
    return (
      <EmptyState
        title="Okuma listeniz boş"
        action={
          <Link href="/kesfet" className="btn btn-primary btn-sm">
            Yazıları keşfet
          </Link>
        }
      >
        Okumak istediğiniz yazılardaki “Kaydet” düğmesine dokunun; hepsi burada sizi bekler.
      </EmptyState>
    );
  }
  return (
    <ul>
      <AnimatePresence initial={false}>
        {items.map((a) => (
          <Row key={a.id} a={a} onRemove={() => void remove(a.id)} removeLabel="Çıkar" />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function HistoryList({
  userId,
  initial,
}: {
  userId: string;
  initial: Array<{ progress: number; read_count: number; last_read_at: string; article: ArticleListItem }>;
}) {
  const toast = useToast();
  const [items, setItems] = useState(initial);

  const remove = async (id: string) => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    setItems((list) => list.filter((h) => h.article.id !== id));
    const { error } = await supabase.from("reading_history").delete().eq("user_id", userId).eq("article_id", id);
    if (error) toast("Kayıt silinemedi.", "error");
  };

  const clearAll = async () => {
    const supabase = getBrowserClient();
    if (!supabase || !window.confirm("Okuma geçmişinizin tamamı silinsin mi? Önerileriniz de sıfırlanır.")) return;
    const { error } = await supabase.from("reading_history").delete().eq("user_id", userId);
    if (error) return toast("Geçmiş temizlenemedi.", "error");
    setItems([]);
    toast("Okuma geçmişiniz temizlendi.");
  };

  if (items.length === 0) {
    return (
      <EmptyState
        title="Okuma geçmişiniz boş"
        action={
          <Link href="/" className="btn btn-primary btn-sm">
            Okumaya başla
          </Link>
        }
      >
        Giriş yapmışken okuduğunuz yazılar ve ne kadarını okuduğunuz burada görünür.
      </EmptyState>
    );
  }
  return (
    <>
      <div className="mb-2 flex justify-end">
        <button type="button" onClick={() => void clearAll()} className="btn btn-quiet btn-sm text-danger">
          Geçmişi temizle
        </button>
      </div>
      <ul>
        <AnimatePresence initial={false}>
          {items.map((h) => (
            <Row
              key={h.article.id}
              a={h.article}
              removeLabel="Sil"
              onRemove={() => void remove(h.article.id)}
              aside={
                <div className="mt-3 flex max-w-sm items-center gap-3">
                  <span className="h-1 flex-1 bg-rule" aria-hidden>
                    <span className="block h-full bg-bronze" style={{ width: `${h.progress}%` }} />
                  </span>
                  <span className="text-xs tabular-nums text-ink-3">
                    %{h.progress} · {formatRelative(h.last_read_at)}
                  </span>
                </div>
              }
            />
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
