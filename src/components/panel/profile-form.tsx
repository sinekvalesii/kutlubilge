"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { updateProfile } from "@/app/actions/profile";
import { Field, SubmitButton } from "@/components/form";
import { IconImage, IconUpload } from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { Avatar, Notice } from "@/components/ui";
import { getBrowserClient } from "@/lib/supabase/client";
import type { ActionState, CategoryRef, Profile } from "@/lib/types";
import { ACCEPTED_IMAGE_TYPES, uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

export function ProfileForm({ profile, categories }: { profile: Profile; categories: CategoryRef[] }) {
  const toast = useToast();
  const router = useRouter();
  const { refresh } = useAuth();
  const [state, action] = useActionState<ActionState, FormData>(updateProfile, {});
  const [avatar, setAvatar] = useState(profile.avatar_url);
  const [cover, setCover] = useState(profile.cover_url);
  const [busy, setBusy] = useState<null | "avatar" | "cover">(null);
  const [username, setUsername] = useState(profile.username);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [bio, setBio] = useState(profile.bio ?? "");
  const [interests, setInterests] = useState<string[]>(profile.interests);
  const avatarInput = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const fe = state.fieldErrors ?? {};

  useEffect(() => {
    if (!state.ok) return;
    toast(state.message ?? "Kaydedildi.", "success", state.redirectTo);
    void refresh();
    router.refresh();
  }, [state, toast, refresh, router]);

  useEffect(() => {
    if (username === profile.username || !/^[a-z0-9_]{3,24}$/.test(username)) return;
    const supabase = getBrowserClient();
    if (!supabase) return;
    const t = window.setTimeout(async () => {
      const { data } = await supabase.rpc("is_username_available", { p_username: username });
      setAvailable(data === true);
    }, 400);
    return () => window.clearTimeout(t);
  }, [username, profile.username]);

  const upload = async (file: File | undefined, kind: "avatar" | "cover") => {
    if (!file) return;
    setBusy(kind);
    const res = await uploadImage(file, kind === "avatar" ? "avatars" : "covers", profile.id, kind === "avatar" ? 640 : 2400);
    setBusy(null);
    if ("error" in res) return toast(res.error, "error");
    if (kind === "avatar") setAvatar(res.url);
    else setCover(res.url);
    toast("Görsel yüklendi. Değişikliği uygulamak için kaydedin.");
  };

  const toggleInterest = (slug: string) =>
    setInterests((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : list.length >= 12 ? list : [...list, slug]));

  const usernameChanged = username !== profile.username;

  return (
    <form action={action} className="space-y-10" noValidate>
      <input type="hidden" name="avatar_url" value={avatar ?? ""} />
      <input type="hidden" name="cover_url" value={cover ?? ""} />
      {interests.map((s) => (
        <input key={s} type="hidden" name="interests" value={s} />
      ))}

      {state.error && <Notice tone="danger">{state.error}</Notice>}

      {/* Görseller */}
      <section aria-labelledby="gorseller">
        <h2 id="gorseller" className="kicker">
          Görseller
        </h2>
        <div className="relative mt-4 h-40 overflow-hidden border border-rule bg-paper-2 sm:h-48">
          {cover ? (
            <img src={cover} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="band-night starfield h-full w-full" aria-hidden />
          )}
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button type="button" onClick={() => coverInput.current?.click()} className="btn btn-sm bg-paper" disabled={busy !== null}>
              <IconImage size={15} /> {busy === "cover" ? "Yükleniyor…" : "Kapak görseli"}
            </button>
            {cover && (
              <button type="button" onClick={() => setCover(null)} className="btn btn-sm bg-paper">
                Kaldır
              </button>
            )}
          </div>
          <input
            ref={coverInput}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => void upload(e.target.files?.[0], "cover")}
          />
        </div>
        <div className="mt-6 flex items-center gap-5">
          <Avatar src={avatar} name={profile.full_name} size={88} />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => avatarInput.current?.click()} className="btn btn-ghost btn-sm" disabled={busy !== null}>
              <IconUpload size={15} /> {busy === "avatar" ? "Yükleniyor…" : "Fotoğraf yükle"}
            </button>
            {avatar && (
              <button type="button" onClick={() => setAvatar(null)} className="btn btn-quiet btn-sm">
                Kaldır
              </button>
            )}
          </div>
          <input
            ref={avatarInput}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => void upload(e.target.files?.[0], "avatar")}
          />
        </div>
        <p className="field-hint mt-3">JPG, PNG, WebP, AVIF ya da GIF · büyük görseller yüklenmeden önce otomatik küçültülür.</p>
      </section>

      {/* Kimlik */}
      <section aria-labelledby="kimlik" className="grid gap-6 sm:grid-cols-2">
        <h2 id="kimlik" className="kicker sm:col-span-2">
          Kimlik
        </h2>
        <Field label="Ad soyad" name="full_name" error={fe.full_name}>
          <input id="full_name" name="full_name" defaultValue={profile.full_name} maxLength={80} required className="field-input" />
        </Field>
        <Field
          label="Kullanıcı adı"
          name="username"
          error={fe.username ?? (usernameChanged && available === false ? "Bu kullanıcı adı alınmış." : undefined)}
          hint={
            usernameChanged && available ? (
              <span className="text-success">✓ Kullanılabilir</span>
            ) : (
              "Profil adresiniz: /uye/" + username
            )
          }
        >
          <div className="flex items-center">
            <span className="pr-1 text-ink-3">@</span>
            <input
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
              maxLength={24}
              required
              className="field-input"
            />
          </div>
        </Field>
        <Field label="Biyografi" name="bio" error={fe.bio} className="sm:col-span-2" hint={`${300 - bio.length} karakter kaldı`}>
          <textarea
            id="bio"
            name="bio"
            rows={3}
            maxLength={300}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Kendinizi birkaç cümleyle tanıtın: neyle ilgilenirsiniz, ne okursunuz?"
            className="field-box resize-y"
          />
        </Field>
        <Field label="Web sitesi" name="website" error={fe.website} className="sm:col-span-2">
          <input
            id="website"
            name="website"
            type="url"
            inputMode="url"
            defaultValue={profile.website ?? ""}
            placeholder="https://"
            className="field-input"
          />
        </Field>
      </section>

      {/* İlgi alanları */}
      <section aria-labelledby="ilgi">
        <h2 id="ilgi" className="kicker">
          İlgi alanları
        </h2>
        <p className="mt-2 text-sm text-ink-3">Seçimleriniz profilinizde görünür ve size özel önerileri şekillendirir. ({interests.length}/12)</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={cn("chip")}
              aria-pressed={interests.includes(c.slug)}
              onClick={() => toggleInterest(c.slug)}
            >
              <span className="numeral text-xs">{c.numeral}</span> {c.name}
            </button>
          ))}
        </div>
        {fe.interests && <p className="field-error">{fe.interests}</p>}
      </section>

      <div className="flex flex-wrap items-center gap-4 border-t border-ink pt-6">
        <SubmitButton pendingLabel="Kaydediliyor…" disabled={busy !== null}>
          Değişiklikleri kaydet
        </SubmitButton>
        <Link href={`/uye/${profile.username}`} className="text-sm font-semibold text-ink-3 hover:text-ink">
          Profilimi görüntüle
        </Link>
      </div>
    </form>
  );
}
