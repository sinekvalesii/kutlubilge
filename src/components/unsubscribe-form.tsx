"use client";

import { useActionState } from "react";
import { unsubscribe } from "@/app/actions/newsletter";
import { SubmitButton } from "@/components/form";
import { Notice } from "@/components/ui";
import type { ActionState } from "@/lib/types";

/** Ayrılma bir düğmeyle onaylanır; böylece bağlantı tarayıcıları aboneliği kendiliğinden iptal edemez. */
export function UnsubscribeForm({ token }: { token: string }) {
  const [state, action] = useActionState<ActionState, FormData>(unsubscribe, {});
  if (state.ok) return <Notice tone="success">{state.message}</Notice>;
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <p className="text-ink-2">Kutlu Bilge Mektubu&apos;nu artık almak istemediğinizi onaylayın.</p>
      {state.error && <Notice tone="danger">{state.error}</Notice>}
      <SubmitButton pendingLabel="İşleniyor…">Bültenden ayrıl</SubmitButton>
    </form>
  );
}
