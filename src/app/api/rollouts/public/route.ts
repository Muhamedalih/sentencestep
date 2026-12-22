import { NextResponse } from "next/server";

import { visitorShare } from "@/lib/rollouts/config";
import { getRolloutConfig } from "@/lib/rollouts/queries";

/**
 * What a first-time visitor's browser needs to know before anyone has an account: the share of new
 * visitors given the first visit, the short first run and the new start page (/admin/permissions). The
 * marketing pages are static and cannot ask the server who is looking, so the browser asks this
 * instead, once per new visitor. It carries numbers only — never the emails on any list — and is cached
 * for a minute so a busy hour costs the database one read.
 */
export async function GET() {
  const config = await getRolloutConfig();
  return NextResponse.json(
    {
      shortFirstRun: { share: visitorShare(config.shortFirstRun) },
      welcomeV2: { share: visitorShare(config.welcomeV2) },
      firstVisit: { share: visitorShare(config.firstVisit) },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
      },
    },
  );
}
