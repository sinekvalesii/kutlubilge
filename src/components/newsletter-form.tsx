"use client";

import { useActionState } from "react";
import { subscribeNewsletter } from "@/app/actions/newsletter";
import type { ActionState } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SubmitButton } from "./form";

export function NewsletterForm({ source = "site", compact, className }: { source?: string; compact?: boolean; className?: string }) {
  const [state, action] = useActionState<ActionState, FormData>(subscribeNewsletter, {});
  return (
    <form action={action} className={cn("w-full", className)} noValidate>
      <input type="hidden" name="source" value={source} />
      <div className={cn("flex gap-2", compact ? "flex-row" : "flex-col sm:flex-row")}>
        <label htmlFor={`bulten-${source}`} className="sr-only">
          E-posta adresiniz
        </label>
        <input
          id={`bulten-${source}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="E-posta adresiniz"
          className={cn("field-box flex-1", compact && "py-2.5 text-sm")}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={`bulten-${source}-mesaj`}
        />
        <SubmitButton className={cn("btn btn-primary", compact && "btn-sm")} pendingLabel="Kaydediliyor…">
          Abone ol
        </SubmitButton>
      </div>
      <p
        id={`bulten-${source}-mesaj`}
        aria-live="polite"
        className={cn("mt-2 min-h-[1.25rem] text-xs", state.error ? "text-danger" : "text-ink-3")}
      >
        {state.error ?? state.message ?? (compact ? "" : "İstediğiniz an tek tıkla ayrılabilirsiniz. E-postanız üçüncü kişilerle paylaşılmaz.")}
      </p>
    </form>
  );
}
