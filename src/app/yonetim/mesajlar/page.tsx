import Link from "next/link";
import type { Metadata } from "next";
import { handleMessage } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/action-form";
import { EmptyState, Pagination } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { isAdmin } from "@/lib/roles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "İletişim mesajları" };

const PAGE = 30;

interface Row {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export default async function MessagesAdmin({ searchParams }: { searchParams: Promise<{ sayfa?: string; durum?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile } = await requireRole(["admin", "editor"], "/yonetim/mesajlar");
  const page = Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1);
  const unreadOnly = sp.durum === "okunmamis";
  let q = supabase.from("contact_messages").select("id, name, email, subject, body, is_read, created_at", { count: "exact" });
  if (unreadOnly) q = q.eq("is_read", false);
  const { data, count } = await q.order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  const rows = (data ?? []) as Row[];

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Yayın kurulu</p>
        <h1 className="display-l mt-2">İletişim mesajları</h1>
        <p className="mt-2 text-sm text-ink-3">İletişim formundan gelen mesajlar. Yanıtlamak için e-posta adresine tıklayın.</p>
      </header>
      <nav aria-label="Süzgeç" className="flex gap-2">
        <Link href="/yonetim/mesajlar" className="chip" aria-current={!unreadOnly ? "true" : undefined}>
          Tümü
        </Link>
        <Link href="/yonetim/mesajlar?durum=okunmamis" className="chip" aria-current={unreadOnly ? "true" : undefined}>
          Okunmamış
        </Link>
      </nav>
      {rows.length === 0 ? (
        <EmptyState title="Mesaj yok" />
      ) : (
        <ul className="border-t border-ink">
          {rows.map((m) => (
            <li key={m.id} className={cn("border-b border-rule py-5", !m.is_read && "border-l-2 border-l-bronze pl-4")}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className={cn("font-serif text-lg", !m.is_read && "font-semibold")}>{m.subject}</p>
                <time className="text-xs text-ink-3" dateTime={m.created_at}>
                  {formatDateTime(m.created_at)}
                </time>
              </div>
              <p className="mt-1 text-sm text-ink-3">
                {m.name} ·{" "}
                <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} className="link-inline">
                  {m.email}
                </a>
              </p>
              <p className="mt-3 whitespace-pre-line text-[0.95rem] leading-relaxed text-ink-2">{m.body}</p>
              <div className="mt-3 flex gap-1">
                <ActionButton action={handleMessage} fields={{ id: m.id, op: m.is_read ? "unread" : "read" }} className="btn btn-quiet btn-sm">
                  {m.is_read ? "Okunmadı yap" : "Okundu"}
                </ActionButton>
                {isAdmin(profile.role) && (
                  <ActionButton
                    action={handleMessage}
                    fields={{ id: m.id, op: "delete" }}
                    confirm="Mesaj kalıcı olarak silinsin mi?"
                    className="btn btn-quiet btn-sm text-danger"
                  >
                    Sil
                  </ActionButton>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination
        page={page}
        totalPages={Math.ceil((count ?? 0) / PAGE)}
        hrefFor={(p) => `/yonetim/mesajlar?${new URLSearchParams({ ...(unreadOnly ? { durum: "okunmamis" } : {}), ...(p > 1 ? { sayfa: String(p) } : {}) })}`}
      />
    </div>
  );
}
