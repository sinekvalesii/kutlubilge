import { NextResponse } from "next/server";
import { sessionWithRole } from "@/lib/auth";

/** Aktif bülten abonelerini CSV olarak indirir. Yalnızca editör ve yöneticiler. */
export async function GET() {
  const session = await sessionWithRole(["admin", "editor"]);
  if (!session) return new NextResponse("Yetkisiz", { status: 403 });

  const rows: Array<{ email: string; status: string; source: string | null; created_at: string; unsubscribed_at: string | null }> = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await session.supabase
      .from("newsletter_subscribers")
      .select("email, status, source, created_at, unsubscribed_at")
      .order("created_at", { ascending: true })
      .range(from, from + 999);
    if (error) return new NextResponse("Liste alınamadı", { status: 500 });
    rows.push(...((data ?? []) as typeof rows));
    if (!data || data.length < 1000) break;
  }

  // CSV enjeksiyonuna karşı: =, +, -, @ ile başlayan hücreleri metin olarak işaretle
  const cell = (v: string | null) => {
    const s = (v ?? "").replace(/"/g, '""');
    return `"${/^[=+\-@\t\r]/.test(s) ? `'${s}` : s}"`;
  };
  const csv = [
    ["e-posta", "durum", "kaynak", "kayit_tarihi", "ayrilma_tarihi"].join(","),
    ...rows.map((r) => [r.email, r.status, r.source, r.created_at, r.unsubscribed_at].map(cell).join(",")),
  ].join("\r\n");

  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kutlu-bilge-bulten-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
