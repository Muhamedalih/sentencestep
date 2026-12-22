import { ATTRIBUTION_COOKIE, decodeFirstTouch } from "@/lib/analytics/attribution";
import type { FirstTouch } from "@/lib/analytics/attribution";
import { trackAppExitAction } from "@/lib/analytics/track-actions";
import { appExit, embeddedAppFrom, type EmbeddedApp } from "@/lib/in-app-strip/exit";
import {
  IN_APP_BUCKET_COOKIE,
  IN_APP_BUCKET_COOKIE_MAX_AGE,
  buildExternalUrl,
  parseBucket,
  stripPlatformFrom,
} from "@/lib/in-app-strip/strip";

/** The browser half of the open in browser strip (cookies and the clipboard). Browser only. */

function readCookie(name: string): string | undefined {
  const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${name}=`));
  return entry?.slice(name.length + 1);
}

/** The bucket this browser already has, or null. */
export function readBucketCookie(): number | null {
  return parseBucket(readCookie(IN_APP_BUCKET_COOKIE));
}

export function writeBucketCookie(bucket: number): void {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${IN_APP_BUCKET_COOKIE}=${bucket}; path=/; max-age=${IN_APP_BUCKET_COOKIE_MAX_AGE}; samesite=lax${secure}`;
}

/** Where the visitor first came from (see FirstTouchCookie), or null. */
export function readFirstTouchCookie(): FirstTouch | null {
  return decodeFirstTouch(readCookie(ATTRIBUTION_COOKIE));
}

/** Copies `text`; false when the browser refuses (some in-app browsers block the clipboard even after a tap). */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Try the older way below.
  }
  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    field.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(field);
    return copied;
  } catch {
    return false;
  }
}

/** The app whose built-in browser this page is open in, or null in a browser of its own. */
export function currentApp(): EmbeddedApp | null {
  return embeddedAppFrom(navigator.userAgent);
}

/** `path` as the visitor's own browser should get it: with where they came from (see buildExternalUrl). */
export function outsideUrl(path: string): string {
  return buildExternalUrl({
    href: new URL(path, window.location.href).toString(),
    bucket: readBucketCookie(),
    firstTouch: readFirstTouchCookie(),
  });
}

/**
 * Tries to open `path` in the visitor's own browser, and says a moment later whether this page is still
 * the one on screen, which means it did not open. With `tapped`, call it inside the touch itself.
 */
export function leaveApp(app: EmbeddedApp, path: string, tapped: boolean): Promise<boolean> {
  const platform = stripPlatformFrom(navigator.userAgent);
  const exit = appExit({ app, platform, href: outsideUrl(path), tapped });
  if (!exit) return Promise.resolve(false);
  void trackAppExitAction({ step: "tried", app, platform, tapped }).catch(() => undefined);
  let frame: HTMLIFrameElement | null = null;
  try {
    if (exit.framed) {
      frame = document.createElement("iframe");
      frame.hidden = true;
      frame.src = exit.address;
      document.body.appendChild(frame);
    } else window.location.href = exit.address;
  } catch {
    // Refused: this page stays, and the answer below says so.
  }
  return new Promise((resolve) => {
    let left = false;
    const watch = () => {
      if (document.visibilityState === "hidden") left = true;
    };
    document.addEventListener("visibilitychange", watch);
    window.setTimeout(() => {
      watch();
      document.removeEventListener("visibilitychange", watch);
      frame?.remove();
      resolve(left);
    }, 1500);
  });
}
