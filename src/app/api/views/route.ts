import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/server";

const COOKIE = "kb-okunan";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Okunma sayacı. Aynı tarayıcıdan 12 saat içinde gelen tekrar sayımlar
 * çerezle ayıklanır; sayaç veritabanında güvenli bir fonksiyonla artırılır.
 */
export async function POST(request: NextRequest) {
  let id = "";
  try {
    const body = (await request.json()) as { id?: string };
    id = String(body.id ?? "");
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!UUID_RE.test(id)) return NextResponse.json({ ok: false }, { status: 400 });

  const seen = (request.cookies.get(COOKIE)?.value ?? "").split(".").filter(Boolean);
  const short = id.slice(0, 8);
  if (seen.includes(short)) return NextResponse.json({ ok: true, counted: false });

  if (isSupabaseConfigured) {
    const { error } = await createPublicClient().rpc("increment_article_view", { p_article_id: id });
    if (error) return NextResponse.json({ ok: false }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true, counted: true });
  response.cookies.set(COOKIE, [...seen.slice(-40), short].join("."), {
    path: "/",
    maxAge: 60 * 60 * 12,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
