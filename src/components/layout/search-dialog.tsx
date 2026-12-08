"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconArrowRight, IconClose, IconSearch } from "@/components/icons";
import { Avatar } from "@/components/ui";
import { ROLE_LABELS } from "@/lib/roles";
import type { SearchResults } from "@/lib/types";
import { cn } from "@/lib/utils";

const SUGGESTIONS = ["Bilinç", "Kara delik", "Göbeklitepe", "Platon", "Kuantum", "Zaman"];

type Flat = { key: string; href: string };

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) return;
    const controller = new AbortController();
    const t = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        if (res.ok) {
          setResults((await res.json()) as SearchResults);
          setActive(0);
        }
      } catch {
        /* iptal edilen istek */
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => {
      controller.abort();
      window.clearTimeout(t);
    };
  }, [query]);

  const visibleResults = query.trim().length >= 2 ? results : null;

  const flat: Flat[] = useMemo(() => {
    if (!visibleResults) return [];
    return [
      ...visibleResults.articles.map((a) => ({ key: `a-${a.id}`, href: `/${a.category.slug}/${a.slug}` })),
      ...visibleResults.categories.map((c) => ({ key: `c-${c.slug}`, href: `/${c.slug}` })),
      ...visibleResults.people.map((p) => ({ key: `p-${p.id}`, href: `/uye/${p.username}` })),
    ];
  }, [visibleResults]);

  const goAll = () => {
    const q = query.trim();
    onClose();
    router.push(q ? `/kesfet?q=${encodeURIComponent(q)}` : "/kesfet");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(flat.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = flat[active];
      if (item) {
        onClose();
        router.push(item.href);
      } else goAll();
    }
  };

  const isActive = (key: string) => flat[active]?.key === key;
  const total = flat.length;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[65] flex items-start justify-center bg-ink/35 px-3 pt-[8vh] backdrop-blur-[2px] sm:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Sitede ara"
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="w-full max-w-2xl border border-ink bg-paper shadow-[0_30px_80px_-30px_rgb(0_0_0/0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-rule px-5">
              <IconSearch size={20} className="text-ink-3" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ne merak ediyorsunuz?"
                className="h-16 flex-1 bg-transparent font-serif text-xl placeholder:text-ink-3 focus:outline-none"
                role="combobox"
                aria-expanded={total > 0}
                aria-controls={listId}
                aria-autocomplete="list"
                autoComplete="off"
                spellCheck={false}
              />
              {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-rule border-t-bronze" aria-hidden />}
              <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center text-ink-3 hover:text-ink" aria-label="Kapat">
                <IconClose size={18} />
              </button>
            </div>

            <div id={listId} className="max-h-[60vh] overflow-y-auto px-2 py-3" role="listbox" aria-label="Arama sonuçları">
              {!visibleResults && (
                <div className="px-3 py-3">
                  <p className="kicker mb-3">Önerilen aramalar</p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {visibleResults && total === 0 && !loading && (
                <p className="px-3 py-6 text-center text-sm text-ink-3">
                  “{query}” için sonuç bulunamadı. Farklı bir sözcük deneyin.
                </p>
              )}

              {visibleResults && visibleResults.articles.length > 0 && (
                <Group title="Yazılar">
                  {visibleResults.articles.map((a) => (
                    <ResultLink key={a.id} href={`/${a.category.slug}/${a.slug}`} active={isActive(`a-${a.id}`)} onNavigate={onClose}>
                      <span className="kicker block text-[0.62rem]">{a.category.name}</span>
                      <span className="mt-1 block font-serif text-[1.08rem] leading-snug">{a.title}</span>
                      <span className="mt-0.5 line-clamp-1 block text-xs text-ink-3">{a.excerpt}</span>
                    </ResultLink>
                  ))}
                </Group>
              )}

              {visibleResults && visibleResults.categories.length > 0 && (
                <Group title="Bölümler">
                  {visibleResults.categories.map((c) => (
                    <ResultLink key={c.slug} href={`/${c.slug}`} active={isActive(`c-${c.slug}`)} onNavigate={onClose}>
                      <span className="flex items-baseline gap-3">
                        <span className="numeral">{c.numeral}</span>
                        <span className="font-serif text-[1.05rem]">{c.name}</span>
                      </span>
                    </ResultLink>
                  ))}
                </Group>
              )}

              {visibleResults && visibleResults.people.length > 0 && (
                <Group title="Yazarlar ve üyeler">
                  {visibleResults.people.map((p) => (
                    <ResultLink key={p.id} href={`/uye/${p.username}`} active={isActive(`p-${p.id}`)} onNavigate={onClose}>
                      <span className="flex items-center gap-3">
                        <Avatar src={p.avatar_url} name={p.full_name} size={32} />
                        <span>
                          <span className="block text-sm font-semibold">{p.full_name}</span>
                          <span className="block text-xs text-ink-3">
                            @{p.username}
                            {p.role !== "uye" && ` · ${ROLE_LABELS[p.role]}`}
                          </span>
                        </span>
                      </span>
                    </ResultLink>
                  ))}
                </Group>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-rule px-5 py-3 text-xs text-ink-3">
              <span className="hidden sm:inline">↑↓ gezin · Enter aç · Esc kapat</span>
              <button type="button" onClick={goAll} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-bronze">
                Keşfet sayfasında tüm sonuçlar <IconArrowRight size={14} />
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-2">
      <p className="kicker px-3 pb-1 pt-2">{title}</p>
      <div>{children}</div>
    </div>
  );
}

function ResultLink({
  href,
  active,
  children,
  onNavigate,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      role="option"
      aria-selected={active}
      className={cn("block px-3 py-2.5 transition-colors", active ? "bg-paper-2" : "hover:bg-paper-2")}
    >
      {children}
    </Link>
  );
}
