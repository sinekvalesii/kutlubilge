"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconTrash } from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { Avatar } from "@/components/ui";
import { formatDateTime, formatRelative } from "@/lib/format";
import { isEditor } from "@/lib/roles";
import { getBrowserClient } from "@/lib/supabase/client";
import type { AuthorRef, ContentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PostComment {
  id: string;
  body: string;
  created_at: string;
  status: ContentStatus;
  author: AuthorRef | null;
}

const SELECT: string = "id, body, created_at, status, author:profiles!post_comments_author_id_fkey(id, username, full_name, avatar_url)";
const MAX = 1000;

export function PostComments({ postId }: { postId: string }) {
  const { state } = useAuth();
  const toast = useToast();
  const [items, setItems] = useState<PostComment[] | null>(null);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const userId = state.status === "auth" ? state.userId : null;
  const role = state.status === "auth" ? state.profile?.role : undefined;

  const load = useCallback(async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const { data } = await supabase.from("post_comments").select(SELECT).eq("post_id", postId).order("created_at", { ascending: true }).limit(300);
    setItems((data ?? []) as unknown as PostComment[]);
  }, [postId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getBrowserClient();
    const text = body.trim();
    if (!supabase || !userId || sending) return;
    if (text.length < 1) return;
    setSending(true);
    const { data, error } = await supabase
      .from("post_comments")
      .insert({ post_id: postId, author_id: userId, body: text.slice(0, MAX) })
      .select(SELECT)
      .single();
    setSending(false);
    if (error) {
      return toast(error.code === "KB429" ? error.message : "Yanıt gönderilemedi. Lütfen tekrar deneyin.", "error");
    }
    setItems((prev) => [...(prev ?? []), data as unknown as PostComment]);
    setBody("");
  };

  const remove = async (id: string) => {
    const supabase = getBrowserClient();
    if (!supabase || !window.confirm("Bu yanıtı silmek istiyor musunuz?")) return;
    const { error } = await supabase.from("post_comments").delete().eq("id", id);
    if (error) return toast("Yanıt silinemedi.", "error");
    setItems((prev) => (prev ?? []).filter((c) => c.id !== id));
  };

  const visibleCount = items?.filter((c) => c.status === "visible").length ?? 0;

  return (
    <section id="yanitlar" className="scroll-mt-24" aria-labelledby="yanitlar-baslik">
      <h2 id="yanitlar-baslik" className="rule-double pt-4 font-serif text-[1.6rem]">
        Yanıtlar {items && <span className="text-ink-3">({visibleCount})</span>}
      </h2>

      <div className="mt-6">
        {state.status === "disabled" ? (
          <p className="border border-dashed border-rule px-5 py-5 text-sm text-ink-3">Yanıtlar, veritabanı bağlandığında açılacak.</p>
        ) : userId ? (
          <form onSubmit={submit} className="border border-rule focus-within:border-ink">
            <label htmlFor="yanit" className="sr-only">
              Yanıtınız
            </label>
            <textarea
              id="yanit"
              rows={3}
              maxLength={MAX}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Yanıtınızı yazın…"
              className="w-full resize-y bg-transparent px-4 py-3 outline-none placeholder:text-ink-3"
            />
            <div className="flex items-center justify-between border-t border-rule px-3 py-2">
              <span className="text-xs text-ink-3 tabular-nums">{MAX - body.length}</span>
              <button type="submit" disabled={sending || body.trim().length < 1} className="btn btn-primary btn-sm">
                {sending ? "Gönderiliyor…" : "Yanıtla"}
              </button>
            </div>
          </form>
        ) : state.status === "loading" ? (
          <div className="skeleton h-24 w-full" />
        ) : (
          <p className="border border-rule bg-paper-2/60 px-5 py-5 text-sm text-ink-2">
            Yanıt yazmak için{" "}
            <Link href={`/giris?next=/topluluk/${postId}`} className="link-inline font-semibold">
              giriş yapın
            </Link>{" "}
            ya da{" "}
            <Link href="/kayit" className="link-inline font-semibold">
              ücretsiz üye olun
            </Link>
            .
          </p>
        )}
      </div>

      <ol className="mt-8 space-y-6">
        {items === null && state.status !== "disabled" &&
          [0, 1].map((i) => (
            <li key={i} className="flex gap-3" aria-hidden>
              <div className="skeleton h-9 w-9 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3 w-32" />
                <div className="skeleton h-4 w-3/4" />
              </div>
            </li>
          ))}
        {items && items.length === 0 && <li className="text-sm text-ink-3">Henüz yanıt yok. İlk yanıtı siz yazın.</li>}
        <AnimatePresence initial={false}>
          {items?.map((c) => (
            <m.li key={c.id} layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3">
              {c.author ? (
                <Link href={`/uye/${c.author.username}`} className="shrink-0">
                  <Avatar src={c.author.avatar_url} name={c.author.full_name} size={36} />
                </Link>
              ) : (
                <Avatar name="?" size={36} />
              )}
              <div className={cn("min-w-0 flex-1", c.status === "hidden" && "opacity-60")}>
                <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                  {c.author ? (
                    <Link href={`/uye/${c.author.username}`} className="font-semibold hover:underline">
                      {c.author.full_name}
                    </Link>
                  ) : (
                    <span className="font-semibold">Silinmiş üye</span>
                  )}
                  <time dateTime={c.created_at} title={formatDateTime(c.created_at)} className="text-xs text-ink-3">
                    {formatRelative(c.created_at)}
                  </time>
                  {c.status === "hidden" && <span className="text-xs text-danger">Gizlendi</span>}
                </p>
                <p className="mt-1 whitespace-pre-line break-words text-[0.95rem] leading-relaxed text-ink-2">{c.body}</p>
                {(c.author?.id === userId || isEditor(role)) && (
                  <button
                    type="button"
                    onClick={() => void remove(c.id)}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs text-ink-3 hover:text-danger"
                  >
                    <IconTrash size={13} /> Sil
                  </button>
                )}
              </div>
            </m.li>
          ))}
        </AnimatePresence>
      </ol>
    </section>
  );
}
