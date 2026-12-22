import { NextResponse } from "next/server";

import { getLevelContent } from "@/lib/level-test/content-server";

/**
 * How much each level holds, for the first run's level cards (permission firstVisit): the marketing
 * pages are static and count nothing themselves. Totals only, the same for everyone.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getLevelContent(), {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
