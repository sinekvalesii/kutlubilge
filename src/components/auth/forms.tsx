"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { requestPasswordReset, signIn, signUp, updatePassword } from "@/app/actions/auth";
import { Field, SubmitButton } from "@/components/form";
import { IconCheck, IconEye } from "@/components/icons";
import { Notice } from "@/components/ui";
import { getBrowserClient } from "@/lib/supabase/client";
import type { ActionState } from "@/lib/types";
import { cn } from "@/lib/utils";

function PasswordInput({ name, autoComplete, invalid, describedBy }: { name: string; autoComplete: string; invalid?: boolean; describedBy?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={name}
        name={name}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        required
        className="field-input pr-12"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className={cn("absolute right-0 top-1/2 grid h-9 w-10 -translate-y-1/2 place-items-center", show ? "text-bronze" : "text-ink-3 hover:text-ink")}
        aria-label={show ? "Şifreyi gizle" : "Şifreyi göster"}
        aria-pressed={show}
      >
        <IconEye size={18} />
      </button>
    </div>
  );
}

export function LoginForm({ next, notice }: { next: string; notice?: string }) {
  const [state, action] = useActionState<ActionState, FormData>(signIn, {});
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-6" noValidate>
      {notice && <Notice>{notice}</Notice>}
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <input type="hidden" name="next" value={next} />
      <Field label="E-posta veya kullanıcı adı" name="identifier" error={fe.identifier}>
        <input id="identifier" name="identifier" autoComplete="username" required className="field-input" aria-invalid={Boolean(fe.identifier) || undefined} />
      </Field>
      <Field label="Şifre" name="password" error={fe.password}>
        <PasswordInput name="password" autoComplete="current-password" invalid={Boolean(fe.password)} />
      </Field>
      <div className="flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2.5">
          <input type="checkbox" name="remember" defaultChecked className="h-4 w-4 accent-[var(--bronze)]" />
          Beni hatırla
        </label>
        <Link href="/sifremi-unuttum" className="link-inline">
          Şifremi unuttum
        </Link>
      </div>
      <SubmitButton className="btn btn-primary w-full py-3.5" pendingLabel="Giriş yapılıyor…">
        Giriş yap
      </SubmitButton>
      <p className="text-center text-sm text-ink-3">
        Hesabınız yok mu?{" "}
        <Link href={`/kayit${next && next !== "/panel" ? `?next=${encodeURIComponent(next)}` : ""}`} className="link-inline font-semibold">
          Kayıt olun
        </Link>
      </p>
    </form>
  );
}

function passwordScore(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (p.length >= 12) s++;
  if (/[a-zçğıöşü]/.test(p) && /[A-ZÇĞİÖŞÜ]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(p)) s++;
  return Math.min(4, s);
}
const SCORE_LABELS = ["Çok zayıf", "Zayıf", "Orta", "İyi", "Güçlü"];

export function RegisterForm() {
  const [state, action] = useActionState<ActionState, FormData>(signUp, {});
  const fe = state.fieldErrors ?? {};
  const [username, setUsername] = useState("");
  const [available, setAvailable] = useState<null | boolean>(null);
  const [password, setPassword] = useState("");
  const score = passwordScore(password);

  useEffect(() => {
    const u = username.trim().toLowerCase();
    if (!/^[a-z0-9_]{3,24}$/.test(u)) return;
    const supabase = getBrowserClient();
    if (!supabase) return;
    const t = window.setTimeout(async () => {
      const { data } = await supabase.rpc("is_username_available", { p_username: u });
      setAvailable(data === true);
    }, 400);
    return () => window.clearTimeout(t);
  }, [username]);

  const validFormat = /^[a-z0-9_]{3,24}$/.test(username.trim().toLowerCase());

  if (state.ok) {
    return (
      <div className="border border-rule bg-paper-2/60 p-6">
        <p className="flex items-center gap-2 font-serif text-2xl">
          <IconCheck size={22} className="text-success" /> Gelen kutunuzu kontrol edin
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">{state.message}</p>
        <p className="mt-4 text-xs text-ink-3">E-posta birkaç dakika içinde gelmezse gereksiz (spam) klasörüne bakın.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-6" noValidate>
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Ad soyad" name="full_name" error={fe.full_name}>
        <input id="full_name" name="full_name" autoComplete="name" required maxLength={80} className="field-input" aria-invalid={Boolean(fe.full_name) || undefined} />
      </Field>
      <Field
        label="Kullanıcı adı"
        name="username"
        error={fe.username ?? (validFormat && available === false ? "Bu kullanıcı adı alınmış." : undefined)}
        hint={
          validFormat && available ? (
            <span className="text-success">✓ Kullanılabilir · kutlubilge.com/uye/{username.toLowerCase()}</span>
          ) : (
            "Küçük harf, rakam ve alt çizgi; 3–24 karakter."
          )
        }
      >
        <div className="flex items-center">
          <span className="pr-1 text-ink-3">@</span>
          <input
            id="username"
            name="username"
            autoComplete="username"
            required
            maxLength={24}
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
            className="field-input"
            aria-invalid={Boolean(fe.username) || available === false || undefined}
          />
        </div>
      </Field>
      <Field label="E-posta" name="email" error={fe.email}>
        <input id="email" name="email" type="email" autoComplete="email" required className="field-input" aria-invalid={Boolean(fe.email) || undefined} />
      </Field>
      <Field label="Şifre" name="password" error={fe.password}>
        <div className="relative">
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field-input"
            aria-invalid={Boolean(fe.password) || undefined}
            aria-describedby="sifre-gucu"
          />
        </div>
        <div id="sifre-gucu" className="mt-2 flex items-center gap-3" aria-live="polite">
          <div className="flex flex-1 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1 flex-1 transition-colors", password && i < score ? (score >= 3 ? "bg-success" : score === 2 ? "bg-bronze" : "bg-danger") : "bg-rule")} />
            ))}
          </div>
          <span className="w-16 text-right text-xs text-ink-3">{password ? SCORE_LABELS[score] : ""}</span>
        </div>
        {!fe.password && <p className="field-hint">En az 8 karakter; en az bir harf ve bir rakam.</p>}
      </Field>
      <Field label="Şifre tekrar" name="password_confirm" error={fe.password_confirm}>
        <input id="password_confirm" name="password_confirm" type="password" autoComplete="new-password" required className="field-input" aria-invalid={Boolean(fe.password_confirm) || undefined} />
      </Field>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" name="terms" required className="mt-1 h-4 w-4 shrink-0 accent-[var(--bronze)]" />
          <span>
            <Link href="/kullanim-kosullari" target="_blank" className="link-inline">
              Kullanım koşullarını
            </Link>{" "}
            ve{" "}
            <Link href="/gizlilik" target="_blank" className="link-inline">
              gizlilik politikasını
            </Link>{" "}
            okudum, kabul ediyorum.
          </span>
        </label>
        {fe.terms && <p className="field-error">{fe.terms}</p>}
      </div>
      <SubmitButton className="btn btn-primary w-full py-3.5" pendingLabel="Hesap oluşturuluyor…">
        Hesap oluştur
      </SubmitButton>
      <p className="text-center text-sm text-ink-3">
        Zaten üye misiniz?{" "}
        <Link href="/giris" className="link-inline font-semibold">
          Giriş yapın
        </Link>
      </p>
    </form>
  );
}

export function ForgotForm() {
  const [state, action] = useActionState<ActionState, FormData>(requestPasswordReset, {});
  const fe = state.fieldErrors ?? {};
  if (state.ok) return <Notice tone="success">{state.message}</Notice>;
  return (
    <form action={action} className="space-y-6" noValidate>
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="E-posta" name="email" error={fe.email}>
        <input id="email" name="email" type="email" autoComplete="email" required className="field-input" />
      </Field>
      <SubmitButton className="btn btn-primary w-full py-3.5" pendingLabel="Gönderiliyor…">
        Yenileme bağlantısı gönder
      </SubmitButton>
      <p className="text-center text-sm text-ink-3">
        <Link href="/giris" className="link-inline">
          Giriş sayfasına dön
        </Link>
      </p>
    </form>
  );
}

export function NewPasswordForm() {
  const [state, action] = useActionState<ActionState, FormData>(updatePassword, {});
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-6" noValidate>
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Yeni şifre" name="password" error={fe.password} hint="En az 8 karakter; en az bir harf ve bir rakam.">
        <PasswordInput name="password" autoComplete="new-password" invalid={Boolean(fe.password)} />
      </Field>
      <Field label="Yeni şifre tekrar" name="password_confirm" error={fe.password_confirm}>
        <input id="password_confirm" name="password_confirm" type="password" autoComplete="new-password" required className="field-input" />
      </Field>
      <SubmitButton className="btn btn-primary w-full py-3.5" pendingLabel="Kaydediliyor…">
        Şifreyi güncelle
      </SubmitButton>
    </form>
  );
}
