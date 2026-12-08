import { NextResponse, type NextRequest } from "next/server";
import { getRandomArticlePath } from "@/lib/data/articles";

export const dynamic = "force-dynamic";

/** Rastgele makale keşfi: her istekte farklı bir yayımlanmış yazıya yönlendirir. */
export async function GET(request: NextRequest) {
  const path = (await getRandomArticlePath()) ?? "/kesfet";
  return NextResponse.redirect(new URL(path, request.url), { status: 307, headers: { "Cache-Control": "no-store" } });
}
