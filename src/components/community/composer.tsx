"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { createPost } from "@/app/actions/community";
import { SubmitButton } from "@/components/form";
import { IconClose, IconImage, IconLink } from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { Avatar, Notice } from "@/components/ui";
import { POST_KIND_LABELS } from "@/lib/roles";
import type { ActionState, PostKind } from "@/lib/types";
import { ACCEPTED_IMAGE_TYPES, uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

const KINDS: Array<{ kind: PostKind; hint: string }> = [
  { kind: "dusunce", hint: "Aklınızdaki düşünceyi paylaşın…" },
  { kind: "kesif", hint: "Ne keşfettiniz? Bir bulgu, bir okuma notu, ilginç bir bilgi…" },
  { kind: "soru", hint: "Topluluğa iyi bir soru sorun…" },
  { kind: "baglanti", hint: "Paylaştığınız bağlantı hakkında birkaç söz…" },
];
const MAX = 1000;

export function Composer() {
  const { state } = useAuth();
  const [formKey, setFormKey] = useState(0);
  const reset = useCallback(() => setFormKey((k) => k + 1), []);

  if (state.status === "disabled") {
    return (
      <div className="border border-dashed border-rule px-5 py-6 text-sm text-ink-3">
        Topluluk paylaşımları, site veritabanına bağlandığında açılacak. Şimdilik yayın kurulunun açılış notlarını okuyabilirsiniz.
      </div>
    );
  }
  if (state.status === "loading") return <div className="skeleton h-40 w-full" aria-hidden />;
  if (state.status !== "auth") {
    return (
      <div className="flex flex-col items-start gap-4 border border-ink px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-xl">Sohbete katılın</p>
          <p className="mt-1 text-sm text-ink-3">Paylaşım yapmak, beğenmek ve yanıt yazmak için üye girişi yapın.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/giris?next=/topluluk" className="btn btn-ghost btn-sm">
            Giriş yap
          </Link>
          <Link href="/kayit?next=/topluluk" className="btn btn-primary btn-sm">
            Kayıt ol
          </Link>
        </div>
      </div>
    );
  }
  return <ComposerForm key={formKey} userId={state.userId} onDone={reset} />;
}

function ComposerForm({ userId, onDone }: { userId: string; onDone: () => void }) {
  const { state: auth } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [state, action] = useActionState<ActionState, FormData>(createPost, {});
  const [kind, setKind] = useState<PostKind>("dusunce");
  const [body, setBody] = useState("");
  const [image, setImage] = useState<{ url: string; preview: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const profile = auth.status === "auth" ? auth.profile : null;
  const fe = state.fieldErrors ?? {};

  useEffect(() => {
    if (!state.ok) return;
    toast(state.message ?? "Paylaşımınız yayımlandı.", "success", state.redirectTo);
    router.refresh();
    onDone();
  }, [state, toast, router, onDone]);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    const res = await uploadImage(file, "posts", userId, 1800);
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
    if ("error" in res) return toast(res.error, "error");
    setImage({ url: res.url, preview: URL.createObjectURL(file) });
  };

  const linkVisible = kind === "baglanti" || showLink;
  const remaining = MAX - body.length;

  return (
    <form action={action} className="border border-ink bg-paper" aria-label="Yeni paylaşım">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="image_url" value={image?.url ?? ""} />
      <div role="radiogroup" aria-label="Paylaşım türü" className="scrollbar-none flex overflow-x-auto border-b border-rule">
        {KINDS.map((k) => (
          <button
            key={k.kind}
            type="button"
            role="radio"
            aria-checked={kind === k.kind}
            onClick={() => setKind(k.kind)}
            className={cn(
              "relative shrink-0 px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] transition-colors",
              kind === k.kind ? "text-ink" : "text-ink-3 hover:text-ink",
            )}
          >
            {POST_KIND_LABELS[k.kind]}
            {kind === k.kind && <span className="absolute inset-x-4 bottom-0 h-0.5 bg-bronze" aria-hidden />}
          </button>
        ))}
      </div>

      <div className="flex gap-3 px-4 pb-3 pt-4 sm:px-5">
        <Avatar src={profile?.avatar_url} name={profile?.full_name} size={40} className="hidden sm:inline-block" />
        <div className="min-w-0 flex-1">
          <label htmlFor="paylasim-metni" className="sr-only">
            Paylaşım metni
          </label>
          <textarea
            id="paylasim-metni"
            name="body"
            required
            rows={kind === "soru" ? 2 : 3}
            maxLength={MAX}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={KINDS.find((k) => k.kind === kind)?.hint}
            className={cn(
              "w-full resize-y bg-transparent leading-relaxed outline-none placeholder:text-ink-3",
              kind === "soru" ? "font-serif text-[1.2rem]" : "text-[1rem]",
            )}
            aria-invalid={Boolean(fe.body) || undefined}
          />
          {fe.body && <p className="field-error">{fe.body}</p>}

          {image && (
            <div className="mt-3">
              <div className="relative inline-block max-w-full">
                <img src={image.preview} alt="" className="max-h-64 border border-rule object-contain" />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="absolute right-2 top-2 grid h-8 w-8 place-items-center bg-ink/80 text-paper hover:bg-ink"
                  aria-label="Görseli kaldır"
                >
                  <IconClose size={16} />
                </button>
              </div>
              <label className="mt-2 block">
                <span className="sr-only">Görsel açıklaması</span>
                <input
                  name="image_alt"
                  maxLength={200}
                  placeholder="Görseli kısaca betimleyin (erişilebilirlik için)"
                  className="field-box text-sm"
                />
              </label>
            </div>
          )}

          {linkVisible && (
            <div className="mt-3">
              <label htmlFor="paylasim-baglanti" className="sr-only">
                Bağlantı
              </label>
              <input
                id="paylasim-baglanti"
                name="link_url"
                type="url"
                inputMode="url"
                placeholder="https:// — bir Kutlu Bilge yazısı ya da dış kaynak"
                className="field-box text-sm"
                required={kind === "baglanti"}
                aria-invalid={Boolean(fe.link_url) || undefined}
              />
              {fe.link_url && <p className="field-error">{fe.link_url}</p>}
            </div>
          )}
          {state.error && !state.ok && <Notice tone="danger" className="mt-3">{state.error}</Notice>}
        </div>
      </div>

      <div className="flex items-center gap-1 border-t border-rule px-2 py-2 sm:px-3">
        <input
          ref={fileRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          className="sr-only"
          id="paylasim-gorsel"
          onChange={(e) => void onFile(e.target.files?.[0])}
        />
        <label
          htmlFor="paylasim-gorsel"
          className={cn("btn btn-quiet btn-sm cursor-pointer", uploading && "pointer-events-none opacity-60")}
          aria-disabled={uploading}
        >
          <IconImage size={17} /> {uploading ? "Yükleniyor…" : "Görsel"}
        </label>
        {kind !== "baglanti" && (
          <button type="button" onClick={() => setShowLink((v) => !v)} className="btn btn-quiet btn-sm" aria-pressed={showLink}>
            <IconLink size={17} /> Bağlantı
          </button>
        )}
        <span className={cn("ml-auto pr-2 text-xs tabular-nums", remaining < 80 ? "text-danger" : "text-ink-3")} aria-live="polite">
          {remaining}
        </span>
        <SubmitButton className="btn btn-primary btn-sm" pendingLabel="Yayımlanıyor…" disabled={uploading || body.trim().length < 2}>
          Paylaş
        </SubmitButton>
      </div>
    </form>
  );
}
