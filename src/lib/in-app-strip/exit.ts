import {
  detectInAppBrowser,
  isTikTokBrowser,
  type InAppBrowser,
} from "@/lib/analytics/attribution";
import { isTargetLanguage, type TargetLanguage } from "@/lib/learn-language";
import { isSupportLocale, type SupportLocale } from "@/lib/i18n/locales";
import type { Tier } from "@/lib/level-test/engine";
import { isTier } from "@/lib/level-test/levels";

import { buildIntentUrl, type StripPlatform } from "./strip";

/**
 * Out of an app's built-in browser and into the visitor's own. Google refuses its sign-in page inside
 * Instagram's, Facebook's and TikTok's browsers, so the first screen (first-visit/opening.tsx) tries to
 * move the visitor out: on Android by itself, once, as the page opens; everywhere on a tap on Google,
 * which goes on to Google in the other browser (GOOGLE_START_PATH). No browser says whether it worked:
 * the page is hidden when it did (see leaveApp in browser.ts).
 *
 * Pure, like strip.ts: the server, the browser and the tests share it.
 */

/** The strip's two apps, and TikTok, which the strip leaves out (see isTikTokBrowser). */
export type EmbeddedApp = InAppBrowser | "tiktok";

export function embeddedAppFrom(userAgent: string | null | undefined): EmbeddedApp | null {
  return detectInAppBrowser(userAgent) ?? (isTikTokBrowser(userAgent) ? "tiktok" : null);
}

export function isEmbeddedApp(value: unknown): value is EmbeddedApp {
  return value === "instagram" || value === "facebook" || value === "tiktok";
}

/** Says, in the address opened outside, which app the visitor came out of: they were counted there already. */
export const APP_EXIT_PARAM = "out";

export interface AppExit {
  address: string;
  /** Open it in a hidden frame: an app that does not know such an address then shows no error page. */
  framed: boolean;
}

/** The address that opens `href` in the visitor's own browser, or null when this device has none. */
export function appExit(input: {
  app: EmbeddedApp;
  platform: StripPlatform;
  href: string;
  /** The visitor touched something. Without that only a hidden frame is safe. */
  tapped: boolean;
}): AppExit | null {
  const { app, platform, href, tapped } = input;
  if (platform === "android") {
    const address = buildIntentUrl(href);
    return address ? { address, framed: !tapped || app === "tiktok" } : null;
  }
  // An iPhone's apps only answer a touch.
  if (platform !== "ios" || !tapped || !/^https?:/.test(href)) return null;
  return {
    address:
      app === "instagram"
        ? `instagram://extbrowser/?url=${encodeURIComponent(href)}`
        : `x-safari-${href}`,
    framed: false,
  };
}

/** Starts Google's sign-in at once, in the visitor's own browser (app/auth/google/route.ts). */
export const GOOGLE_START_PATH = "/auth/google";

export interface GoogleStart {
  language: SupportLocale | null;
  learn: TargetLanguage | null;
  /** The level found in the first visit, when it was done inside the app. */
  tier: Tier | null;
  app: EmbeddedApp | null;
}

export function googleStartPath({ language, learn, tier, app }: GoogleStart): string {
  const params = new URLSearchParams();
  if (language) params.set("lang", language);
  if (learn) params.set("learn", learn);
  if (tier) params.set("tier", String(tier));
  if (app) params.set(APP_EXIT_PARAM, app);
  return `${GOOGLE_START_PATH}?${params}`;
}

export function parseGoogleStart(params: URLSearchParams): GoogleStart {
  const language = params.get("lang");
  const learn = params.get("learn");
  const tier = Number(params.get("tier"));
  const app = params.get(APP_EXIT_PARAM);
  return {
    language: isSupportLocale(language) ? language : null,
    learn: isTargetLanguage(learn) ? learn : null,
    tier: isTier(tier) ? tier : null,
    app: isEmbeddedApp(app) ? app : null,
  };
}
