import Link from "next/link";
import type { ReactNode } from "react";
import { moderate } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/action-form";
import { Avatar } from "@/components/ui";
import { formatDateTime, formatRelative } from "@/lib/format";
import type { ContentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ModerationItem({
  table,
  id,
  status,
  body,
  createdAt,
  author,
  context,
}: {
  table: "comments" | "posts" | "post_comments";
  id: string;
  status: ContentStatus;
  body: string;
  createdAt: string;
  author: { username: string; full_name: string; avatar_url: string | null } | null;
  context: ReactNode;
}) {
  return (
    <li className={cn("grid gap-4 border-b border-rule py-5 sm:grid-cols-[1fr_auto]", status === "hidden" && "bg-paper-2/60")}>
      <div className="flex min-w-0 gap-3">
        <Avatar src={author?.avatar_url} name={author?.full_name} size={36} />
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
            {author ? (
              <Link href={`/uye/${author.username}`} target="_blank" className="font-semibold hover:underline">
                {author.full_name}
              </Link>
            ) : (
              <span className="font-semibold">Silinmiş üye</span>
            )}
            <time dateTime={createdAt} title={formatDateTime(createdAt)} className="text-xs text-ink-3">
              {formatRelative(createdAt)}
            </time>
            {status === "hidden" && <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-danger">Gizli</span>}
          </p>
          <p className="mt-1.5 whitespace-pre-line break-words text-[0.95rem] leading-relaxed text-ink-2">{body}</p>
          <p className="mt-2 text-xs text-ink-3">{context}</p>
        </div>
      </div>
      <div className="flex items-start gap-1 sm:justify-end">
        {status === "visible" ? (
          <ActionButton action={moderate} fields={{ table, id, op: "hide" }} className="btn btn-ghost btn-sm">
            Gizle
          </ActionButton>
        ) : (
          <ActionButton action={moderate} fields={{ table, id, op: "show" }} className="btn btn-ghost btn-sm">
            Göster
          </ActionButton>
        )}
        <ActionButton
          action={moderate}
          fields={{ table, id, op: "delete" }}
          confirm="Bu içerik kalıcı olarak silinsin mi?"
          className="btn btn-quiet btn-sm text-danger"
        >
          Sil
        </ActionButton>
      </div>
    </li>
  );
}

export function StatusFilter({ base, current, extra }: { base: string; current: string; extra?: Record<string, string> }) {
  const opts = [
    { id: "tumu", label: "Tümü" },
    { id: "gorunur", label: "Görünür" },
    { id: "gizli", label: "Gizlenmiş" },
  ];
  return (
    <nav aria-label="Durum" className="flex flex-wrap gap-2">
      {opts.map((o) => {
        const params = new URLSearchParams({ ...extra, ...(o.id !== "tumu" ? { durum: o.id } : {}) });
        const qs = params.toString();
        return (
          <Link key={o.id} href={`${base}${qs ? `?${qs}` : ""}`} className="chip" aria-current={current === o.id ? "true" : undefined}>
            {o.label}
          </Link>
        );
      })}
    </nav>
  );
}
