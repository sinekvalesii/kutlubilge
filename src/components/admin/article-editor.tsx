"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { Editor } from "@tiptap/core";
import { deleteArticle, saveArticle, type SaveIntent } from "@/app/actions/admin";
import { ActionButton, StatusBadge } from "@/components/admin/action-form";
import { RichTextEditor, footnoteNumbersInDoc, removeFootnoteRefs } from "@/components/admin/rich-text";
import { IconClose, IconEye, IconPlus, IconTrash, IconUpload } from "@/components/icons";
import { useToast } from "@/components/providers";
import { Notice } from "@/components/ui";
import { formatDateTime } from "@/lib/format";
import { ROLE_LABELS, isEditor } from "@/lib/roles";
import type { ArticleStatus, BibliographyEntry, Footnote, UserRole } from "@/lib/types";
import { ACCEPTED_IMAGE_TYPES, uploadImage } from "@/lib/upload";
import { cn, slugify } from "@/lib/utils";

export interface EditorArticle {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category_id: string;
  author_id: string | null;
  cover_image: string | null;
  cover_alt: string | null;
  cover_caption: string | null;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  published_at: string | null;
  status: ArticleStatus;
  is_editors_pick: boolean;
  is_sample: boolean;
  is_headline?: boolean;
  tags: string[];
  footnotes: Footnote[];
  bibliography: BibliographyEntry[];
  updated_at?: string;
}

interface Props {
  article: EditorArticle;
  categories: Array<{ id: string; name: string; slug: string }>;
  authors: Array<{ id: string; full_name: string; role: UserRole }> | null;
  tagSuggestions: string[];
  coverLibrary: Array<{ src: string; label: string }>;
  role: UserRole;
  userId: string;
  readOnly?: boolean;
  siteUrl: string;
}

type Form = {
  title: string;
  slug: string;
  excerpt: string;
  category_id: string;
  author_id: string;
  cover_image: string;
  cover_alt: string;
  cover_caption: string;
  seo_title: string;
  seo_description: string;
  canonical_url: string;
  published_local: string;
  is_editors_pick: boolean;
  is_sample: boolean;
};

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function effective(status: ArticleStatus, publishedAt: string | null): ArticleStatus {
  if (status === "scheduled" && publishedAt && new Date(publishedAt) <= new Date()) return "published";
  return status;
}

const MAX_TAGS = 15;

export function ArticleEditor({ article, categories, authors, tagSuggestions, coverLibrary, role, userId, readOnly, siteUrl }: Props) {
  const router = useRouter();
  const toast = useToast();
  const editorRole = isEditor(role);
  const backupKey = `kb-yazi-yedek:${article.id ?? "yeni"}`;

  const [form, setForm] = useState<Form>({
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    category_id: article.category_id || categories[0]?.id || "",
    author_id: article.author_id ?? "",
    cover_image: article.cover_image ?? "",
    cover_alt: article.cover_alt ?? "",
    cover_caption: article.cover_caption ?? "",
    seo_title: article.seo_title ?? "",
    seo_description: article.seo_description ?? "",
    canonical_url: article.canonical_url ?? "",
    published_local: toLocalInput(article.published_at),
    is_editors_pick: article.is_editors_pick,
    is_sample: article.is_sample,
  });
  const [tags, setTags] = useState<string[]>(article.tags);
  const [tagInput, setTagInput] = useState("");
  const [footnotes, setFootnotes] = useState<Footnote[]>(article.footnotes);
  const [bibliography, setBibliography] = useState<BibliographyEntry[]>(article.bibliography);
  const [status, setStatus] = useState<ArticleStatus>(effective(article.status, article.published_at));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(article.id));
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [imageDialog, setImageDialog] = useState(false);
  const [backup, setBackup] = useState<null | { savedAt: number }>(null);
  const contentRef = useRef(article.content);
  const editorRef = useRef<Editor | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const [docFootnotes, setDocFootnotes] = useState<number[]>([]);
  const [openedAt] = useState(() => Date.now());

  const onEditor = useCallback((e: Editor) => {
    editorRef.current = e;
    setDocFootnotes([...footnoteNumbersInDoc(e)]);
  }, []);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
  };

  /* ── Yerel yedek: tarayıcı kapanırsa ya da bağlantı koparsa çalışma kaybolmasın ── */
  useEffect(() => {
    if (readOnly) return;
    try {
      const raw = localStorage.getItem(backupKey);
      if (!raw) return;
      const b = JSON.parse(raw) as { savedAt: number };
      const serverTime = article.updated_at ? new Date(article.updated_at).getTime() : 0;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (b.savedAt > serverTime) setBackup({ savedAt: b.savedAt });
      else localStorage.removeItem(backupKey);
    } catch {
      /* depolama kapalı */
    }
  }, [backupKey, article.updated_at, readOnly]);

  useEffect(() => {
    if (!dirty || readOnly) return;
    const t = window.setInterval(() => {
      try {
        localStorage.setItem(
          backupKey,
          JSON.stringify({ savedAt: Date.now(), form, tags, footnotes, bibliography, content: contentRef.current }),
        );
      } catch {
        /* kota dolu olabilir */
      }
    }, 4000);
    return () => window.clearInterval(t);
  }, [dirty, readOnly, backupKey, form, tags, footnotes, bibliography]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const restoreBackup = () => {
    try {
      const b = JSON.parse(localStorage.getItem(backupKey) ?? "null");
      if (!b) return;
      setForm(b.form);
      setTags(b.tags ?? []);
      setFootnotes(b.footnotes ?? []);
      setBibliography(b.bibliography ?? []);
      contentRef.current = b.content ?? "";
      editorRef.current?.commands.setContent(b.content ?? "");
      setDirty(true);
      setBackup(null);
      toast("Kaydedilmemiş sürüm geri yüklendi. Kalıcı olması için kaydedin.");
    } catch {
      toast("Yedek okunamadı.", "error");
    }
  };
  const discardBackup = () => {
    try {
      localStorage.removeItem(backupKey);
    } catch {
      /* yok say */
    }
    setBackup(null);
  };

  /* ── Kaydet ── */
  const save = useCallback(
    (intent: SaveIntent) => {
      if (readOnly) return;
      setFormError(null);
      startTransition(async () => {
        const payload = {
          id: article.id ?? "",
          title: form.title,
          slug: form.slug,
          excerpt: form.excerpt,
          content: contentRef.current,
          category_id: form.category_id,
          author_id: form.author_id,
          cover_image: form.cover_image,
          cover_alt: form.cover_alt,
          cover_caption: form.cover_caption,
          seo_title: form.seo_title,
          seo_description: form.seo_description,
          canonical_url: form.canonical_url,
          published_at: form.published_local ? new Date(form.published_local).toISOString() : "",
          is_editors_pick: form.is_editors_pick,
          is_sample: form.is_sample,
          tags,
          footnotes: footnotes.filter((f) => f.text.trim()),
          bibliography: bibliography.filter((b) => b.text.trim()).map((b) => ({ text: b.text, url: b.url?.trim() || null })),
        };
        const res = await saveArticle(payload, intent);
        setErrors(res.fieldErrors ?? {});
        if (!res.ok) {
          setFormError(res.error ?? "Kaydedilemedi.");
          toast(res.error ?? "Kaydedilemedi.", "error");
          return;
        }
        setDirty(false);
        try {
          localStorage.removeItem(backupKey);
        } catch {
          /* yok say */
        }
        if (res.status) setStatus(effective(res.status, payload.published_at || null));
        toast(res.message ?? "Kaydedildi.", "success");
        if (!article.id && res.id) router.replace(`/yonetim/makaleler/${res.id}`);
        else router.refresh();
      });
    },
    [readOnly, article.id, form, tags, footnotes, bibliography, backupKey, router, toast],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save("update");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save]);

  /* ── Başlık → kısa ad ── */
  const onTitle = (v: string) => {
    set("title", v);
    if (!slugTouched) setForm((f) => ({ ...f, title: v, slug: slugify(v, 100) }));
  };

  /* ── Dipnotlar ── */
  const addFootnote = () => {
    const editor = editorRef.current;
    const used = new Set([...footnotes.map((f) => f.n), ...(editor ? footnoteNumbersInDoc(editor) : [])]);
    const n = (used.size ? Math.max(...used) : 0) + 1;
    setFootnotes((list) => [...list, { n, text: "" }]);
    editor?.chain().focus().insertFootnoteRef(n).run();
    setDirty(true);
    setTimeout(() => document.getElementById(`dipnot-metni-${n}`)?.focus(), 50);
  };
  const removeFootnote = (n: number) => {
    if (!window.confirm(`${n} numaralı dipnot ve metindeki işaretleri silinsin mi?`)) return;
    setFootnotes((list) => list.filter((f) => f.n !== n));
    if (editorRef.current) removeFootnoteRefs(editorRef.current, n);
    setDirty(true);
  };

  /* ── Etiketler ── */
  const addTag = (raw: string) => {
    const name = raw.trim().replace(/\s+/g, " ").slice(0, 60);
    if (!name) return;
    setTags((list) => {
      if (list.length >= MAX_TAGS || list.some((t) => slugify(t) === slugify(name))) return list;
      return [...list, name];
    });
    setTagInput("");
    setDirty(true);
  };

  /* ── Kapak yükleme ── */
  const uploadCover = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    const res = await uploadImage(file, "articles", userId, 2400);
    setUploading(false);
    if (coverInput.current) coverInput.current.value = "";
    if ("error" in res) return toast(res.error, "error");
    set("cover_image", res.url);
    toast("Kapak görseli yüklendi.");
  };

  const category = categories.find((c) => c.id === form.category_id);
  const isFuture = form.published_local ? new Date(form.published_local).getTime() > openedAt + 60_000 : false;
  const live = status === "published";
  const seoTitle = form.seo_title || form.title || "Yazı başlığı";
  const seoDesc = form.seo_description || form.excerpt || "Yazının kısa açıklaması burada görünür.";
  const unusedFootnotes = useMemo(
    () => new Set(footnotes.filter((f) => !docFootnotes.includes(f.n)).map((f) => f.n)),
    [footnotes, docFootnotes],
  );

  return (
    <div>
      {readOnly && (
        <Notice className="mb-6">
          Bu yazı yayımlandığı için yalnızca editörler düzenleyebilir. İçeriği görüntülüyorsunuz.
        </Notice>
      )}
      {backup && (
        <div className="mb-6 flex flex-col gap-3 border border-bronze bg-paper-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            Bu yazının {formatDateTime(new Date(backup.savedAt))} tarihli kaydedilmemiş bir sürümü bu tarayıcıda duruyor.
          </p>
          <div className="flex gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={restoreBackup}>
              Geri yükle
            </button>
            <button type="button" className="btn btn-quiet btn-sm" onClick={discardBackup}>
              Yok say
            </button>
          </div>
        </div>
      )}
      {formError && (
        <Notice tone="danger" className="mb-6">
          {formError}
        </Notice>
      )}

      <fieldset disabled={readOnly} className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,1fr)_20rem]">
        {/* ═════════ Ana sütun ═════════ */}
        <div className="min-w-0 space-y-8">
          <div>
            <label htmlFor="baslik" className="sr-only">
              Başlık
            </label>
            <textarea
              id="baslik"
              value={form.title}
              onChange={(e) => onTitle(e.target.value.replace(/\n/g, " "))}
              rows={2}
              maxLength={200}
              placeholder="Başlık"
              className="w-full resize-none bg-transparent font-serif text-[2.2rem] leading-[1.08] tracking-[-0.015em] outline-none placeholder:text-ink-3 sm:text-[2.8rem]"
              aria-invalid={Boolean(errors.title) || undefined}
            />
            {errors.title && <p className="field-error">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="spot" className="field-label">
              Spot (özet)
            </label>
            <textarea
              id="spot"
              value={form.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Okuru içeri çeken, yazının iddiasını özetleyen iki üç cümle."
              className="field-box dek resize-y text-[1.15rem] leading-snug"
            />
            <p className={cn("field-hint", form.excerpt.length > 300 && "text-bronze")}>{form.excerpt.length}/500 · önerilen en fazla 300</p>
            {errors.excerpt && <p className="field-error">{errors.excerpt}</p>}
          </div>

          {/* Kapak */}
          <section aria-labelledby="kapak" className="border-t border-rule pt-6">
            <h2 id="kapak" className="kicker">
              Kapak görseli
            </h2>
            <div className="mt-4 grid gap-5 md:grid-cols-[16rem_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden border border-rule bg-paper-2">
                {form.cover_image ? (
                  <img src={form.cover_image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-xs text-ink-3">Görsel yok</span>
                )}
              </div>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => coverInput.current?.click()} className="btn btn-ghost btn-sm" disabled={uploading}>
                    <IconUpload size={15} /> {uploading ? "Yükleniyor…" : "Görsel yükle"}
                  </button>
                  <select
                    aria-label="Hazır kapaklardan seç"
                    className="field-box w-auto py-1.5 text-sm"
                    value=""
                    onChange={(e) => e.target.value && set("cover_image", e.target.value)}
                  >
                    <option value="">Hazır kapaklar…</option>
                    {coverLibrary.map((c) => (
                      <option key={c.src} value={c.src}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  {form.cover_image && (
                    <button type="button" onClick={() => set("cover_image", "")} className="btn btn-quiet btn-sm">
                      Kaldır
                    </button>
                  )}
                  <input
                    ref={coverInput}
                    type="file"
                    accept={ACCEPTED_IMAGE_TYPES.join(",")}
                    className="sr-only"
                    tabIndex={-1}
                    onChange={(e) => void uploadCover(e.target.files?.[0])}
                  />
                </div>
                <input
                  aria-label="Kapak görseli adresi"
                  value={form.cover_image}
                  onChange={(e) => set("cover_image", e.target.value.trim())}
                  placeholder="/art/… ya da yüklenen görselin adresi"
                  className="field-box py-2 text-sm"
                />
                {errors.cover_image && <p className="field-error">{errors.cover_image}</p>}
                <input
                  aria-label="Kapak alternatif metni"
                  value={form.cover_alt}
                  onChange={(e) => set("cover_alt", e.target.value)}
                  maxLength={300}
                  placeholder="Alternatif metin: görselde ne görünüyor? (erişilebilirlik ve SEO)"
                  className="field-box py-2 text-sm"
                />
                <input
                  aria-label="Kapak altyazısı"
                  value={form.cover_caption}
                  onChange={(e) => set("cover_caption", e.target.value)}
                  maxLength={400}
                  placeholder="Altyazı / görsel kaynağı (isteğe bağlı)"
                  className="field-box py-2 text-sm"
                />
              </div>
            </div>
          </section>

          {/* İçerik */}
          <section aria-labelledby="icerik-baslik" className="border-t border-rule pt-6">
            <h2 id="icerik-baslik" className="kicker mb-4">
              İçerik
            </h2>
            <RichTextEditor
              content={article.content}
              editable={!readOnly}
              onChange={(html) => {
                contentRef.current = html;
                setDirty(true);
                if (editorRef.current) {
                  const nums = [...footnoteNumbersInDoc(editorRef.current)];
                  setDocFootnotes((prev) => (prev.length === nums.length && prev.every((n, i) => n === nums[i]) ? prev : nums));
                }
              }}
              onEditor={onEditor}
              onRequestImage={() => setImageDialog(true)}
              onRequestFootnote={addFootnote}
            />
            {errors.content && <p className="field-error">{errors.content}</p>}
          </section>

          {/* Dipnotlar */}
          <section aria-labelledby="dipnotlar" className="border-t border-rule pt-6">
            <div className="flex items-center justify-between">
              <h2 id="dipnotlar" className="kicker">
                Dipnotlar ({footnotes.length})
              </h2>
              <button type="button" onClick={addFootnote} className="btn btn-quiet btn-sm">
                <IconPlus size={15} /> İmlecin olduğu yere dipnot ekle
              </button>
            </div>
            {footnotes.length === 0 ? (
              <p className="mt-3 text-sm text-ink-3">Dipnot yok. Araç çubuğundaki ¹ düğmesiyle de ekleyebilirsiniz.</p>
            ) : (
              <ol className="mt-4 space-y-3">
                {[...footnotes]
                  .sort((a, b) => a.n - b.n)
                  .map((f) => (
                    <li key={f.n} className="grid grid-cols-[2rem_1fr_auto] items-start gap-3">
                      <span className="pt-2 text-right font-serif text-lg italic text-bronze">{f.n}</span>
                      <div>
                        <textarea
                          id={`dipnot-metni-${f.n}`}
                          value={f.text}
                          rows={2}
                          maxLength={1200}
                          onChange={(e) => {
                            const text = e.target.value;
                            setFootnotes((list) => list.map((x) => (x.n === f.n ? { ...x, text } : x)));
                            setDirty(true);
                          }}
                          className="field-box resize-y text-sm"
                          placeholder="Dipnot metni. <em>, <strong> ve <a href> kullanılabilir."
                        />
                        {unusedFootnotes.has(f.n) && (
                          <p className="mt-1 text-xs text-bronze">Bu dipnotun metinde işareti yok; okurlar göremez.</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFootnote(f.n)}
                        className="grid h-9 w-9 place-items-center text-ink-3 hover:text-danger"
                        aria-label={`${f.n} numaralı dipnotu sil`}
                      >
                        <IconTrash size={15} />
                      </button>
                    </li>
                  ))}
              </ol>
            )}
          </section>

          {/* Kaynakça */}
          <section aria-labelledby="kaynakca" className="border-t border-rule pt-6">
            <div className="flex items-center justify-between">
              <h2 id="kaynakca" className="kicker">
                Kaynakça ({bibliography.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setBibliography((list) => [...list, { text: "", url: "" }]);
                  setDirty(true);
                }}
                className="btn btn-quiet btn-sm"
              >
                <IconPlus size={15} /> Kaynak ekle
              </button>
            </div>
            {bibliography.length === 0 ? (
              <p className="mt-3 text-sm text-ink-3">
                Kaynaksız yazı yayımlamıyoruz: en az bir birincil ya da güvenilir ikincil kaynak ekleyin.
              </p>
            ) : (
              <ol className="mt-4 space-y-4">
                {bibliography.map((b, i) => (
                  <li key={i} className="grid grid-cols-[1fr_auto] gap-3">
                    <div className="space-y-2">
                      <textarea
                        value={b.text}
                        rows={2}
                        maxLength={1200}
                        aria-label={`Kaynak ${i + 1}`}
                        onChange={(e) => {
                          const text = e.target.value;
                          setBibliography((list) => list.map((x, j) => (j === i ? { ...x, text } : x)));
                          setDirty(true);
                        }}
                        className="field-box resize-y text-sm"
                        placeholder="Yazar, A. (Yıl). Başlık. <em>Dergi</em>, cilt(sayı), sayfa."
                      />
                      <input
                        value={b.url ?? ""}
                        aria-label={`Kaynak ${i + 1} bağlantısı`}
                        onChange={(e) => {
                          const url = e.target.value;
                          setBibliography((list) => list.map((x, j) => (j === i ? { ...x, url } : x)));
                          setDirty(true);
                        }}
                        className="field-box py-2 text-sm"
                        placeholder="https://doi.org/… (isteğe bağlı)"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBibliography((list) => list.filter((_, j) => j !== i));
                        setDirty(true);
                      }}
                      className="grid h-9 w-9 place-items-center text-ink-3 hover:text-danger"
                      aria-label={`Kaynak ${i + 1} sil`}
                    >
                      <IconTrash size={15} />
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>

        {/* ═════════ Kenar sütunu ═════════ */}
        <aside className="space-y-6 xl:sticky xl:top-20 xl:max-h-[calc(100dvh-6rem)] xl:overflow-y-auto xl:pb-6">
          {/* Yayın */}
          <section className="border border-ink p-5">
            <div className="flex items-center justify-between">
              <h2 className="kicker">Yayın</h2>
              <StatusBadge status={isFuture && (status === "published" || status === "scheduled") ? "scheduled" : status} />
            </div>
            <label className="mt-4 block">
              <span className="field-label">Yayın tarihi</span>
              <input
                type="datetime-local"
                value={form.published_local}
                onChange={(e) => set("published_local", e.target.value)}
                className="field-box py-2 text-sm"
                disabled={!editorRole}
              />
              <span className="field-hint block">
                {editorRole ? "Boş bırakılırsa yayımlandığı an. İleri bir tarih seçerseniz yazı o saatte yayına girer." : "Yayın tarihini editörler belirler."}
              </span>
              {errors.published_at && <span className="field-error block">{errors.published_at}</span>}
            </label>
            {!readOnly && (
              <div className="mt-5 grid gap-2">
                {editorRole ? (
                  live ? (
                    <>
                      <button type="button" className="btn btn-primary" disabled={pending} onClick={() => save("update")}>
                        {pending ? "Kaydediliyor…" : "Güncelle"}
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" disabled={pending} onClick={() => save("draft")}>
                        Yayından kaldır (taslağa al)
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="btn btn-primary" disabled={pending} onClick={() => save("publish")}>
                        {pending ? "Kaydediliyor…" : isFuture ? "Zamanla" : "Yayımla"}
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" disabled={pending} onClick={() => save("draft")}>
                        Taslak olarak kaydet
                      </button>
                    </>
                  )
                ) : (
                  <>
                    <button type="button" className="btn btn-primary" disabled={pending} onClick={() => save("review")}>
                      {pending ? "Kaydediliyor…" : status === "review" ? "Güncelle (incelemede)" : "İncelemeye gönder"}
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" disabled={pending} onClick={() => save("draft")}>
                      {status === "review" ? "Taslağa geri al" : "Taslak olarak kaydet"}
                    </button>
                  </>
                )}
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              {article.id && (
                <Link
                  href={live && category ? `/${category.slug}/${article.slug}` : `/yonetim/makaleler/${article.id}/onizleme`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 font-semibold text-ink-2 hover:text-ink"
                >
                  <IconEye size={14} /> {live ? "Sitede gör" : "Önizle (son kayıt)"}
                </Link>
              )}
              <span className="text-ink-3">{dirty ? "Kaydedilmemiş değişiklikler var · Ctrl+S" : "Tüm değişiklikler kaydedildi"}</span>
            </div>
            {article.id && !readOnly && (editorRole || status === "draft" || status === "review") && (
              <div className="mt-4 border-t border-rule pt-3">
                <ActionButton
                  action={deleteArticle}
                  fields={{ id: article.id }}
                  confirm="Bu yazı kalıcı olarak silinsin mi? Yorumları, beğenileri ve okuma kayıtları da silinir."
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-danger hover:underline"
                  redirect
                >
                  <IconTrash size={13} /> Yazıyı sil
                </ActionButton>
              </div>
            )}
          </section>

          {/* Sınıflandırma */}
          <section className="space-y-4 border-t border-ink pt-4">
            <h2 className="kicker">Sınıflandırma</h2>
            <label className="block">
              <span className="field-label">Kategori</span>
              <select value={form.category_id} onChange={(e) => set("category_id", e.target.value)} className="field-box py-2 text-sm">
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.category_id && <span className="field-error block">{errors.category_id}</span>}
            </label>
            {authors && (
              <label className="block">
                <span className="field-label">Yazar</span>
                <select value={form.author_id} onChange={(e) => set("author_id", e.target.value)} className="field-box py-2 text-sm">
                  {!form.author_id && <option value="">— Benim adıma —</option>}
                  {authors.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.full_name} ({ROLE_LABELS[a.role]})
                    </option>
                  ))}
                </select>
                {errors.author_id && <span className="field-error block">{errors.author_id}</span>}
              </label>
            )}
            <div>
              <label htmlFor="etiket-girisi" className="field-label">
                Etiketler ({tags.length}/{MAX_TAGS})
              </label>
              <div className="flex flex-wrap gap-1.5 border border-rule bg-paper p-2 focus-within:border-ink">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 bg-paper-2 px-2 py-1 text-xs">
                    {t}
                    <button
                      type="button"
                      onClick={() => {
                        setTags((list) => list.filter((x) => x !== t));
                        setDirty(true);
                      }}
                      aria-label={`${t} etiketini kaldır`}
                      className="text-ink-3 hover:text-danger"
                    >
                      <IconClose size={12} />
                    </button>
                  </span>
                ))}
                <input
                  id="etiket-girisi"
                  list="etiket-onerileri"
                  value={tagInput}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v.endsWith(",")) addTag(v.slice(0, -1));
                    else setTagInput(v);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(tagInput);
                    }
                    if (e.key === "Backspace" && !tagInput && tags.length) {
                      setTags((list) => list.slice(0, -1));
                      setDirty(true);
                    }
                  }}
                  onBlur={() => tagInput && addTag(tagInput)}
                  placeholder={tags.length ? "" : "Yazıp Enter'a basın"}
                  className="min-w-[6rem] flex-1 bg-transparent py-1 text-sm outline-none"
                />
                <datalist id="etiket-onerileri">
                  {tagSuggestions.map((t) => (
                    <option key={t} value={t} />
                  ))}
                </datalist>
              </div>
            </div>
            {editorRole && (
              <div className="space-y-2.5 pt-1">
                <label className="flex items-start gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={form.is_editors_pick}
                    onChange={(e) => set("is_editors_pick", e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[var(--bronze)]"
                  />
                  <span>Editörün seçimi</span>
                </label>
                <label className="flex items-start gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={form.is_sample}
                    onChange={(e) => set("is_sample", e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[var(--bronze)]"
                  />
                  <span>
                    Örnek / editoryal taslak
                    <span className="block text-xs text-ink-3">Yazının başında okura bunun örnek içerik olduğu belirtilir.</span>
                  </span>
                </label>
                {article.is_headline && <p className="text-xs font-semibold text-bronze">Bu yazı şu anda manşette.</p>}
              </div>
            )}
          </section>

          {/* Adres ve SEO */}
          <section className="space-y-4 border-t border-ink pt-4">
            <h2 className="kicker">Adres ve arama motorları</h2>
            <label className="block">
              <span className="field-label">Kısa ad (URL)</span>
              <input
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-{2,}/g, "-"));
                }}
                onBlur={() => set("slug", slugify(form.slug, 120))}
                className="field-box py-2 font-mono text-xs"
              />
              <span className="field-hint block break-all">
                /{category?.slug ?? "kategori"}/{form.slug || "kisa-ad"}
              </span>
              {errors.slug && <span className="field-error block">{errors.slug}</span>}
            </label>
            <label className="block">
              <span className="field-label">SEO başlığı</span>
              <input
                value={form.seo_title}
                onChange={(e) => set("seo_title", e.target.value)}
                maxLength={120}
                placeholder={form.title}
                className="field-box py-2 text-sm"
              />
              <span className={cn("field-hint block", (form.seo_title || form.title).length > 60 && "text-bronze")}>
                {(form.seo_title || form.title).length}/60 önerilen
              </span>
            </label>
            <label className="block">
              <span className="field-label">Meta açıklama</span>
              <textarea
                value={form.seo_description}
                onChange={(e) => set("seo_description", e.target.value)}
                maxLength={320}
                rows={3}
                placeholder={form.excerpt}
                className="field-box resize-y text-sm"
              />
              <span className={cn("field-hint block", (form.seo_description || form.excerpt).length > 160 && "text-bronze")}>
                {(form.seo_description || form.excerpt).length}/160 önerilen
              </span>
            </label>
            <label className="block">
              <span className="field-label">Kanonik adres (isteğe bağlı)</span>
              <input
                value={form.canonical_url}
                onChange={(e) => set("canonical_url", e.target.value.trim())}
                placeholder="Yazı başka yerde ilk yayımlandıysa"
                className="field-box py-2 text-sm"
              />
              {errors.canonical_url && <span className="field-error block">{errors.canonical_url}</span>}
            </label>
            <div className="border border-rule bg-paper-2/60 p-3" aria-label="Arama sonucu önizlemesi">
              <p className="truncate text-xs text-ink-3">
                {siteUrl.replace(/^https?:\/\//, "")} › {category?.slug ?? "kategori"}
              </p>
              <p className="mt-1 line-clamp-2 text-[1.02rem] leading-snug text-navy">{seoTitle} — Kutlu Bilge</p>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-ink-2">{seoDesc}</p>
            </div>
          </section>
        </aside>
      </fieldset>

      {imageDialog && (
        <ImageDialog
          userId={userId}
          onClose={() => setImageDialog(false)}
          onInsert={(src, alt, caption) => {
            editorRef.current?.chain().focus().insertFigure({ src, alt, caption }).run();
            setImageDialog(false);
          }}
        />
      )}
    </div>
  );
}

function ImageDialog({
  userId,
  onClose,
  onInsert,
}: {
  userId: string;
  onClose: () => void;
  onInsert: (src: string, alt: string, caption: string) => void;
}) {
  const toast = useToast();
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    const res = await uploadImage(file, "articles", userId, 2000);
    setBusy(false);
    if ("error" in res) return toast(res.error, "error");
    setSrc(res.url);
  };
  const valid = (src.startsWith("/") || /^https:\/\//i.test(src)) && alt.trim().length >= 3;

  return (
    <div
      className="fixed inset-0 z-[65] grid place-items-center bg-ink/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="gorsel-ekle" className="w-full max-w-lg border border-ink bg-paper p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 id="gorsel-ekle" className="font-serif text-2xl">
            Şekil ekle
          </h2>
          <button type="button" onClick={onClose} aria-label="Kapat" className="grid h-9 w-9 place-items-center text-ink-3 hover:text-ink">
            <IconClose size={18} />
          </button>
        </div>
        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()} disabled={busy}>
              <IconUpload size={15} /> {busy ? "Yükleniyor…" : "Bilgisayardan yükle"}
            </button>
            <span className="text-xs text-ink-3">ya da adres girin</span>
            <input
              ref={fileRef}
              type="file"
              accept={ACCEPTED_IMAGE_TYPES.join(",")}
              className="sr-only"
              tabIndex={-1}
              onChange={(e) => void upload(e.target.files?.[0])}
            />
          </div>
          <input value={src} onChange={(e) => setSrc(e.target.value.trim())} placeholder="https://… ya da /figures/…" className="field-box py-2 text-sm" aria-label="Görsel adresi" />
          {src && <img src={src} alt="" className="max-h-48 border border-rule object-contain" />}
          <label className="block">
            <span className="field-label">Alternatif metin (zorunlu)</span>
            <input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={300} className="field-box py-2 text-sm" placeholder="Görselde ne görünüyor?" />
          </label>
          <label className="block">
            <span className="field-label">Şekil açıklaması</span>
            <input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={400} className="field-box py-2 text-sm" placeholder="Okurun göreceği açıklama ve kaynak" />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>
            Vazgeç
          </button>
          <button type="button" className="btn btn-primary btn-sm" disabled={!valid} onClick={() => onInsert(src, alt.trim(), caption.trim())}>
            Ekle
          </button>
        </div>
      </div>
    </div>
  );
}
