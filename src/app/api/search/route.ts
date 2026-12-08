import { NextResponse, type NextRequest } from "next/server";
import { searchSite } from "@/lib/data/search";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").slice(0, 120);
  const results = await searchSite(q, 6);
  return NextResponse.json(results, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
