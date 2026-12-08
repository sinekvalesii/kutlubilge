"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconReply, IconTrash } from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { Avatar } from "@/components/ui";
import { formatRelative } from "@/lib/format";
import { isEditor } from "@/lib/roles";
import { getBrowserClient } from "@/lib/supabase/client";
import type { Comment } from "@/lib/types";
import { cn } from "@/lib/utils";

const SELECT: string =
  "id, body, created_at, parent_id, status, author:profiles!comments_author_id_fkey(id, username, full_name, avatar_url)";
const MAX = 2000;

export function Comments({ articleId, path }: { articleId: string; path: string }) {
  const { state } = useAuth();
  const toast = useToast();
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const userId = state.status === "auth" ? state.userId : null;
  const role = state.status === "auth" ? state.profile?.role : undefined;

  const load = useCallback(async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const { data } = await supabase.from("comments").select(SELECT).eq("article_id", articleId).order("created_at", { ascending: true });
    setComments((data ?? []) as unknown as Comment[]);
  }, [articleId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const threads = useMemo(() => {
    const list = comments ?? [];
    return list
      .filter((c) => !c.parent_id)
      .map((c) => ({ ...c, replies: list.filter((r) => r.parent_id === c.id) }));
  }, [comments]);

  const submit = async (body: string, parentId: string | null) => {
    const supabase = getBrowserClient();
    if (!supabase || !userId) return false;
    const text = body.trim();
    if (text.length < 2) {
      toast("Yorumunuz en az 2 karakter olmalı.", "error");
      return false;
    }
    const { data, error } = await supabase
      .from("comments")
      .insert({ article_id: articleId, author_id: userId, body: text.slice(0, MAX), parent_id: parentId })
      .select(SELECT)
      .single();
    if (error) {
      toast(error.code === "42501" ? "Yorum yapma izniniz bulunmuyor." : error.code === "KB429" ? error.message : "Yorum gönderilemedi. Lütfen tekrar deneyin.", "error");
      return false;
    }
    setComments((prev) => [...(prev ?? []), data as unknown as Comment]);
    setReplyTo(null);
    toast("Yorumunuz yayımlandı.", "success");
    return true;
  };

  const remove = async (id: string) => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    if (!window.confirm("Bu yorumu silmek istediğinize emin misiniz?")) return;
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) {
      toast("Yorum silinemedi.", "error");
      return;
    }
    setComments((prev) => (prev ?? []).filter((c) => c.id !== id && c.parent_id !== id));
    toast("Yorum silindi.");
  };

  const count = comments?.filter((c) => c.status === "visible").length ?? 0;

  return (
    <section id="yorumlar" className="scroll-mt-24" aria-labelledby="yorumlar-baslik">
      <div className="rule-double flex items-baseline justify-between pt-5">
        <h2 id="yorumlar-baslik" className="font-serif text-[1.8rem]">
          Yorumlar {comments && <span className="text-ink-3">({count})</span>}
        </h2>
      </div>
      <p className="mt-2 text-sm text-ink-3">
        Fikirleri tartışın, kişileri değil. Mümkünse iddialarınızı kaynakla destekleyin.
      </p>

      <div className="mt-8">
        {state.status === "disabled" ? (
          <p className="border border-dashed border-rule px-5 py-6 text-sm text-ink-3">
            Yorumlar, site veritabanına bağlandığında açılacak.
          </p>
        ) : userId ? (
          <CommentForm onSubmit={(b) => submit(b, null)} placeholder="Bu yazı hakkında ne düşünüyorsunuz?" />
        ) : state.status === "loading" ? (
          <div className="skeleton h-28 w-full" />
        ) : (
          <div className="flex flex-col items-start gap-4 border border-rule bg-paper-2/60 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-2">Yorum yazmak için üye girişi yapmanız gerekiyor.</p>
            <div className="flex gap-2">
              <Link href={`/giris?next=${encodeURIComponent(path + "#yorumlar")}`} className="btn btn-ghost btn-sm">
                Giriş yap
              </Link>
              <Link href={`/kayit?next=${encodeURIComponent(path + "#yorumlar")}`} className="btn btn-primary btn-sm">
                Kayıt ol
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10">
        {comments === null && state.status !== "disabled" && (
          <div className="space-y-6" aria-hidden>
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="skeleton h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-40" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}
        {comments && threads.length === 0 && (
          <p className="text-sm text-ink-3">Henüz yorum yapılmamış. İlk yorumu siz yazın.</p>
        )}
        <ol className="space-y-8">
          <AnimatePresence initial={false}>
            {threads.map((c) => (
              <m.li key={c.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <CommentItem
                  c={c}
                  canDelete={c.author?.id === userId || isEditor(role)}
                  onDelete={() => remove(c.id)}
                  onReply={userId ? () => setReplyTo(replyTo === c.id ? null : c.id) : undefined}
                />
                {(c.replies.length > 0 || replyTo === c.id) && (
                  <ol className="ml-5 mt-5 space-y-5 border-l border-rule pl-5 sm:ml-14">
                    {c.replies.map((r) => (
                      <li key={r.id}>
                        <CommentItem c={r} canDelete={r.author?.id === userId || isEditor(role)} onDelete={() => remove(r.id)} />
                      </li>
                    ))}
                    {replyTo === c.id && (
                      <li>
                        <CommentForm
                          compact
                          autoFocus
                          placeholder={`${c.author?.full_name ?? "Yoruma"} yanıt verin…`}
                          onSubmit={(b) => submit(b, c.id)}
                          onCancel={() => setReplyTo(null)}
                        />
                      </li>
                    )}
                  </ol>
                )}
              </m.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  );
}

function CommentItem({
  c,
  canDelete,
  onDelete,
  onReply,
}: {
  c: Comment;
  canDelete: boolean;
  onDelete: () => void;
  onReply?: () => void;
}) {
  return (
    <article className={cn("flex gap-4", c.status === "hidden" && "opacity-60")}>
      <Link href={c.author ? `/uye/${c.author.username}` : "#"} className="shrink-0">
        <Avatar src={c.author?.avatar_url} name={c.author?.full_name} size={40} />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
          {c.author ? (
            <Link href={`/uye/${c.author.username}`} className="font-semibold hover:underline">
              {c.author.full_name}
            </Link>
          ) : (
            <span className="font-semibold">Silinmiş üye</span>
          )}
          <time dateTime={c.created_at} className="text-xs text-ink-3">
            {formatRelative(c.created_at)}
          </time>
          {c.status === "hidden" && <span className="text-xs text-danger">· gizlendi (yalnızca siz görüyorsunuz)</span>}
        </p>
        <p className="mt-1.5 whitespace-pre-line break-words text-[0.97rem] leading-relaxed">{c.body}</p>
        <div className="mt-2 flex items-center gap-4 text-xs font-semibold text-ink-3">
          {onReply && (
            <button type="button" onClick={onReply} className="inline-flex items-center gap-1.5 hover:text-ink">
              <IconReply size={14} /> Yanıtla
            </button>
          )}
          {canDelete && (
            <button type="button" onClick={onDelete} className="inline-flex items-center gap-1.5 hover:text-danger">
              <IconTrash size={14} /> Sil
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function CommentForm({
  onSubmit,
  onCancel,
  placeholder,
  compact,
  autoFocus,
}: {
  onSubmit: (body: string) => Promise<boolean>;
  onCancel?: () => void;
  placeholder: string;
  compact?: boolean;
  autoFocus?: boolean;
}) {
  const [body, setBody] = useState("");
  const [pending, setPending] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        const ok = await onSubmit(body);
        setPending(false);
        if (ok) setBody("");
      }}
    >
      <label className="sr-only" htmlFor={compact ? "yanit" : "yorum"}>
        Yorumunuz
      </label>
      <textarea
        id={compact ? "yanit" : "yorum"}
        value={body}
        onChange={(e) => setBody(e.target.value.slice(0, MAX))}
        placeholder={placeholder}
        rows={compact ? 3 : 4}
        autoFocus={autoFocus}
        className="field-box resize-y leading-relaxed"
        required
        minLength={2}
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs tabular-nums text-ink-3">
          {body.length}/{MAX}
        </span>
        <div className="flex gap-2">
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn btn-quiet btn-sm">
              Vazgeç
            </button>
          )}
          <button type="submit" disabled={pending || body.trim().length < 2} className="btn btn-primary btn-sm">
            {pending ? "Gönderiliyor…" : compact ? "Yanıtla" : "Yorumu gönder"}
          </button>
        </div>
      </div>
    </form>
  );
}
