"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { SubmitButton } from "@/components/form";
import { useToast } from "@/components/providers";
import type { ActionState, ArticleStatus } from "@/lib/types";
import { STATUS_LABELS } from "@/lib/roles";
import { cn } from "@/lib/utils";

type ServerAction = (prev: ActionState, formData: FormData) => Promise<ActionState>;

/** Eylem sonucunu bir kez bildirir ve sayfayı tazeler (ya da yönlendirir). */
export function useActionFeedback(state: ActionState, opts: { redirect?: boolean; onOk?: () => void } = {}) {
  const toast = useToast();
  const router = useRouter();
  const handled = useRef<ActionState | null>(null);
  useEffect(() => {
    if (handled.current === state) return;
    handled.current = state;
    if (state.error) toast(state.error, "error");
    if (state.ok) {
      if (state.message) toast(state.message, "success");
      opts.onOk?.();
      if (opts.redirect && state.redirectTo) router.push(state.redirectTo);
      router.refresh();
    }
  });
}

/**
 * Tek düğmelik sunucu eylemi formu: gizli alanlar + onay penceresi + bildirim.
 * Yetki kontrolü eylemin kendisinde ve veritabanında yapılır.
 */
export function ActionButton({
  action,
  fields,
  confirm,
  children,
  className,
  pendingLabel,
  redirect,
  title,
}: {
  action: ServerAction;
  fields: Record<string, string>;
  confirm?: string;
  children: ReactNode;
  className?: string;
  pendingLabel?: string;
  redirect?: boolean;
  title?: string;
}) {
  const [state, formAction] = useActionState<ActionState, FormData>(action, {});
  useActionFeedback(state, { redirect });
  return (
    <form
      action={formAction}
      className="inline"
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {Object.entries(fields).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <span title={title}>
        <SubmitButton className={className ?? "btn btn-quiet btn-sm"} pendingLabel={pendingLabel}>
          {children}
        </SubmitButton>
      </span>
    </form>
  );
}

/** Seçim değiştiğinde otomatik gönderilen form (ör. rol değiştirme). */
export function SelectAction({
  action,
  fields,
  name,
  value,
  options,
  label,
  confirmMessages,
  disabled,
}: {
  action: ServerAction;
  fields: Record<string, string>;
  name: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  label: string;
  /** Seçilen değere göre gösterilecek onay mesajları (sunucu bileşeninden geçirilebilir düz veri). */
  confirmMessages?: Partial<Record<string, string>>;
  disabled?: boolean;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, {});
  const formRef = useRef<HTMLFormElement>(null);
  useActionFeedback(state);
  return (
    <form ref={formRef} action={formAction}>
      {Object.entries(fields).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <label className="sr-only" htmlFor={`${name}-${fields.id}`}>
        {label}
      </label>
      <select
        id={`${name}-${fields.id}`}
        name={name}
        defaultValue={value}
        disabled={disabled || pending}
        className="field-box py-1.5 pr-8 text-sm"
        onChange={(e) => {
          const message = confirmMessages?.[e.target.value];
          if (message && !window.confirm(message)) {
            e.target.value = value;
            return;
          }
          formRef.current?.requestSubmit();
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </form>
  );
}

const STATUS_TONES: Record<ArticleStatus, string> = {
  draft: "border-rule text-ink-3",
  review: "border-navy text-navy",
  scheduled: "border-bronze text-bronze",
  published: "border-success text-success",
  archived: "border-rule text-ink-3 line-through",
};

export function StatusBadge({ status, className }: { status: ArticleStatus; className?: string }) {
  return (
    <span className={cn("inline-block border px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em]", STATUS_TONES[status], className)}>
      {STATUS_LABELS[status]}
    </span>
  );
}
