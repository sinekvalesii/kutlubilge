"use client";

import { useActionState, useEffect, useRef } from "react";
import { changeEmail, changePassword, deleteAccount, setNewsletter, signOutEverywhere } from "@/app/actions/account";
import { Field, SubmitButton } from "@/components/form";
import { useToast } from "@/components/providers";
import { Notice } from "@/components/ui";
import type { ActionState } from "@/lib/types";

/** Her eylem sonucunu bir kez işler (aynı sonuç için tekrar bildirim göstermez). */
function useResult(state: ActionState, reset?: () => void) {
  const toast = useToast();
  const handled = useRef<ActionState | null>(null);
  useEffect(() => {
    if (handled.current === state) return;
    handled.current = state;
    if (state.ok && state.message) {
      toast(state.message, "success");
      reset?.();
    }
  });
}

export function EmailForm({ email }: { email: string }) {
  const [state, action] = useActionState<ActionState, FormData>(changeEmail, {});
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-5" noValidate>
      <p className="text-sm text-ink-2">
        Kayıtlı adresiniz: <strong className="font-semibold text-ink">{email}</strong>
      </p>
      {state.ok && <Notice tone="success">{state.message}</Notice>}
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Yeni e-posta adresi" name="email" error={fe.email}>
        <input id="email" name="email" type="email" autoComplete="email" required className="field-input" />
      </Field>
      <SubmitButton className="btn btn-ghost btn-sm" pendingLabel="Gönderiliyor…">
        Onay bağlantısı gönder
      </SubmitButton>
    </form>
  );
}

export function PasswordForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState<ActionState, FormData>(changePassword, {});
  useResult(state, () => ref.current?.reset());
  const fe = state.fieldErrors ?? {};
  return (
    <form ref={ref} action={action} className="space-y-5" noValidate>
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <Field label="Mevcut şifre" name="current_password" error={fe.current_password}>
        <input id="current_password" name="current_password" type="password" autoComplete="current-password" required className="field-input" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Yeni şifre" name="password" error={fe.password} hint="En az 8 karakter; harf ve rakam içermeli.">
          <input id="password" name="password" type="password" autoComplete="new-password" required className="field-input" />
        </Field>
        <Field label="Yeni şifre tekrar" name="password_confirm" error={fe.password_confirm}>
          <input id="password_confirm" name="password_confirm" type="password" autoComplete="new-password" required className="field-input" />
        </Field>
      </div>
      <SubmitButton className="btn btn-ghost btn-sm" pendingLabel="Güncelleniyor…">
        Şifreyi güncelle
      </SubmitButton>
    </form>
  );
}

export function SignOutAllForm() {
  return (
    <form action={signOutEverywhere}>
      <SubmitButton className="btn btn-ghost btn-sm" pendingLabel="Kapatılıyor…">
        Tüm cihazlardan çıkış yap
      </SubmitButton>
    </form>
  );
}

export function DeleteAccountForm() {
  const [state, action] = useActionState<ActionState, FormData>(deleteAccount, {});
  const fe = state.fieldErrors ?? {};
  return (
    <form
      action={action}
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        if (!window.confirm("Hesabınız kalıcı olarak silinecek. Bu işlem geri alınamaz. Devam edilsin mi?")) e.preventDefault();
      }}
    >
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Onay metni" name="confirm" error={fe.confirm} hint="Kutuya HESABIMI SİL yazın.">
          <input id="confirm" name="confirm" autoComplete="off" required className="field-input" />
        </Field>
        <Field label="Şifreniz" name="delete_password" error={fe.password}>
          <input id="delete_password" name="password" type="password" autoComplete="current-password" required className="field-input" />
        </Field>
      </div>
      <SubmitButton className="btn btn-danger btn-sm" pendingLabel="Siliniyor…">
        Hesabımı kalıcı olarak sil
      </SubmitButton>
    </form>
  );
}

export function NewsletterPreference({ status }: { status: "active" | "unsubscribed" | "none" }) {
  const [state, action] = useActionState<ActionState, FormData>(setNewsletter, {});
  useResult(state);
  const active = status === "active";
  return (
    <form action={action} className="flex flex-col gap-5 border border-ink p-6 sm:flex-row sm:items-center sm:justify-between">
      <input type="hidden" name="active" value={active ? "0" : "1"} />
      <div>
        <p className="font-serif text-xl">{active ? "Abonesiniz" : "Abone değilsiniz"}</p>
        <p className="mt-1 text-sm text-ink-3">
          {active
            ? "Kutlu Bilge Mektubu, kayıtlı e-posta adresinize gönderilecek."
            : "Abone olduğunuzda seçkiler ve yeni yazılar e-posta adresinize gönderilir."}
        </p>
        {state.error && <p className="field-error">{state.error}</p>}
      </div>
      <SubmitButton className={active ? "btn btn-ghost btn-sm" : "btn btn-primary btn-sm"} pendingLabel="Kaydediliyor…">
        {active ? "Aboneliği bırak" : "Abone ol"}
      </SubmitButton>
    </form>
  );
}
