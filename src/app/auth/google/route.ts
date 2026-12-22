import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  ATTRIBUTION_COOKIE,
  ATTRIBUTION_COOKIE_MAX_AGE,
  encodeFirstTouch,
  firstTouchFrom,
} from "@/lib/analytics/attribution";
import { track } from "@/lib/analytics/track";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from "@/lib/i18n/locale-cookie";
import { embeddedAppFrom, parseGoogleStart } from "@/lib/in-app-strip/exit";
import {
  IN_APP_BUCKET_COOKIE,
  IN_APP_BUCKET_COOKIE_MAX_AGE,
  IN_APP_BUCKET_PARAM,
  parseBucket,
  stripPlatformFrom,
} from "@/lib/in-app-strip/strip";
import {
  LEARN_LANGUAGE_ASKED_COOKIE,
  LEARN_LANGUAGE_COOKIE,
  LEARN_LANGUAGE_MAX_AGE_SECONDS,
} from "@/lib/learn-language";
import { getRequestOrigin } from "@/lib/request-origin";
import { getCurrentUser } from "@/lib/supabase/auth";
import { OAUTH_FAILED_ERROR } from "@/lib/supabase/auth-errors";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Google's sign-in, started by an address instead of a form: the first visit's Google button, and the
 * only way for a visitor who touched it inside Instagram, Facebook or TikTok to go on in their own browser
 * (see lib/in-app-strip/exit.ts). That browser knows nothing of them, so the address brings the two
 * languages, the level when it is known, and where they came from. It only ever leads to Google's own page
 * and back to /learn.
 */
export async function GET(request: Request) {
  const { searchParams, search } = new URL(request.url);
  const origin = getRequestOrigin(request);
  const userAgent = request.headers.get("user-agent");
  const { language, learn, tier, app } = parseGoogleStart(searchParams);
  if (await getCurrentUser()) return NextResponse.redirect(`${origin}/learn`);

  const store = await cookies();
  const lasting = { path: "/", sameSite: "lax", secure: origin.startsWith("https:") } as const;
  if (language) store.set(LOCALE_COOKIE, language, { ...lasting, maxAge: LOCALE_COOKIE_MAX_AGE });
  // As in api/learn-language. Whether German is open to them is asked again wherever it is read.
  if (learn === "de" || (learn && store.has(LEARN_LANGUAGE_COOKIE))) {
    const kept = { ...lasting, httpOnly: true, maxAge: LEARN_LANGUAGE_MAX_AGE_SECONDS };
    store.set(LEARN_LANGUAGE_COOKIE, learn, kept);
    store.set(LEARN_LANGUAGE_ASKED_COOKIE, "1", kept);
  }
  if (!store.has(ATTRIBUTION_COOKIE)) {
    const ownHost = new URL(origin).hostname;
    const touch = firstTouchFrom({ search, referrer: "", ownHost, userAgent });
    store.set(ATTRIBUTION_COOKIE, encodeFirstTouch(touch), {
      ...lasting,
      maxAge: ATTRIBUTION_COOKIE_MAX_AGE,
    });
  }
  const bucket = parseBucket(searchParams.get(IN_APP_BUCKET_PARAM));
  if (bucket !== null && !store.has(IN_APP_BUCKET_COOKIE)) {
    store.set(IN_APP_BUCKET_COOKIE, String(bucket), {
      ...lasting,
      maxAge: IN_APP_BUCKET_COOKIE_MAX_AGE,
    });
  }

  // Still inside an app (a phone without Chrome comes back here): the page with the email form.
  if (embeddedAppFrom(userAgent)) return NextResponse.redirect(`${origin}/register`);
  if (app) {
    const platform = stripPlatformFrom(userAgent);
    await track(
      {
        name: "APP_EXIT",
        category: "AUTH",
        properties: { step: "arrived", app, platform, tapped: true },
      },
      null,
    );
  }

  const next = tier ? `/learn?tier=${tier}` : "/learn";
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    if (!error && data.url) return NextResponse.redirect(data.url);
  } catch {
    // The sign-in page says it below.
  }
  return NextResponse.redirect(`${origin}/login?error=${OAUTH_FAILED_ERROR}`);
}
