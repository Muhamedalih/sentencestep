import { NextResponse } from "next/server";

import { track } from "@/lib/analytics/track";
import { getRequestOrigin } from "@/lib/request-origin";
import { getCurrentUser } from "@/lib/supabase/auth";
import { isTonightKind, safeInternalPath } from "@/lib/tonight/pick";

/**
 * Where a «جملة الليلة» notification opens: it counts the tap (TONIGHT_OPEN, signed-in learners
 * only, read by Admin > Notifications) and goes on to the episode or lesson. Only ever to a path on
 * this site; anything else goes to /learn. Counting never stands in the way of the redirect.
 */
export async function GET(request: Request): Promise<NextResponse> {
  const url = new URL(request.url);
  const to = safeInternalPath(url.searchParams.get("to")) ?? "/learn";
  const kind = url.searchParams.get("k");
  if (isTonightKind(kind)) {
    try {
      const user = await getCurrentUser();
      if (user) {
        await track(
          { name: "TONIGHT_OPEN", category: "ENGAGEMENT", properties: { kind } },
          user.id,
        );
      }
    } catch (error) {
      console.error("[tonight] open not counted", error);
    }
  }
  // The public address, not the one the app server sees behind the proxy (0.0.0.0:3000).
  return NextResponse.redirect(new URL(to, getRequestOrigin(request)), 303);
}
