"use client";

import { useActionState } from "react";
import { sendContactMessage } from "@/app/actions/contact";
import { Field, SubmitButton } from "@/components/form";
import { Notice } from "@/components/ui";
import type { ActionState } from "@/lib/types";

export function ContactForm({ defaults }: { defaults?: { name?: string; email?: string } }) {
  const [state, action] = useActionState<ActionState, FormData>(sendContactMessage, {});
  const fe = state.fieldErrors ?? {};
  if (state.ok) return <Notice tone="success">{state.message}</Notice>;
  return (
    <form action={action} className="grid gap-6 sm:grid-cols-2" noValidate>
      {state.error && <Notice tone="danger" className="sm:col-span-2">{state.error}</Notice>}
      <div className="hidden" aria-hidden>
        <label>
          Web sitesi <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Field label="Adınız" name="name" error={fe.name}>
        <input id="name" name="name" defaultValue={defaults?.name} autoComplete="name" required maxLength={80} className="field-input" />
      </Field>
      <Field label="E-posta" name="email" error={fe.email}>
        <input id="email" name="email" type="email" defaultValue={defaults?.email} autoComplete="email" required className="field-input" />
      </Field>
      <Field label="Konu" name="subject" error={fe.subject} className="sm:col-span-2">
        <input id="subject" name="subject" required maxLength={120} className="field-input" />
      </Field>
      <Field label="Mesajınız" name="body" error={fe.body} className="sm:col-span-2">
        <textarea id="body" name="body" rows={7} required maxLength={4000} className="field-box resize-y" />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton pendingLabel="Gönderiliyor…">Mesajı gönder</SubmitButton>
        <p className="field-hint mt-3">E-posta adresiniz yalnızca size yanıt vermek için kullanılır.</p>
      </div>
    </form>
  );
}
