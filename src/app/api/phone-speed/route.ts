import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { isAdmin } from "@/lib/admin/access";
import { isSameOrigin } from "@/lib/admin/same-origin";
import { track } from "@/lib/analytics/track";
import {
  SPEED_COOKIE,
  SPEED_DAYS,
  SPEED_MAX_BYTES,
  readSpeedReport,
} from "@/lib/phone-visual/speed-report";
import { sealSpeed, speedSealed } from "@/lib/phone-visual/speed-seal";
import { readBodyCapped } from "@/lib/security/read-body";
import { getCurrentUser } from "@/lib/supabase/auth";

/** Keeps the speed report of an Admin's phone (see speed-report.ts). Nobody else's is taken. Temporary. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const refused = (status: number) => new NextResponse(null, { status });
  if (!isSameOrigin(request)) return refused(403);
  const [user, admin, jar] = await Promise.all([
    getCurrentUser(),
    isAdmin().catch(() => false),
    cookies(),
  ]);
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!user || !(admin || speedSealed(jar.get(SPEED_COOKIE)?.value, Date.now(), secret)))
    return refused(403);

  const report = readSpeedReport(await readBodyCapped(request, SPEED_MAX_BYTES));
  if (!report) return refused(400);
  await track(
    {
      name: "PHONE_SPEED",
      category: "ENGAGEMENT",
      properties: {
        ...report,
        admin,
        // How much every request of this account carries up: a slow phone uplink pays it each time.
        cookieBytes: request.headers.get("cookie")?.length ?? 0,
      },
    },
    user.id,
  );

  const response = new NextResponse(null, { status: 204 });
  const seal = admin ? sealSpeed(Date.now(), secret) : null;
  if (seal)
    response.cookies.set(SPEED_COOKIE, seal, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SPEED_DAYS * 86_400,
    });
  return response;
}
