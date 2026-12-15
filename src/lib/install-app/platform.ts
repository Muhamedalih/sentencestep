/**
 * The «Your spot on the screen» install invite (permission installApp): which phone and browser the
 * learner is on, and whether the invite may show now. Pure, so the browser and the tests share it.
 */

export const INSTALL_PLATFORMS = [
  "android",
  "android-other",
  "ios-safari",
  "ios-chrome",
  "ios-other",
  "desktop-chrome",
  "mac-safari",
] as const;
export type InstallPlatform = (typeof INSTALL_PLATFORMS)[number];

export const INSTALL_RESULTS = [
  "shown",
  "dragged",
  "clicked",
  "dismissed",
  "accepted",
  "declined",
  "installed",
] as const;
export type InstallResult = (typeof INSTALL_RESULTS)[number];

/**
 * android: Chrome handed us its install window (beforeinstallprompt). android-other: an Android
 * browser that did not (Samsung Internet, Firefox…), so the invite explains its ⋮ menu instead.
 * On iPhone there is no install window at all: Safari's Share sheet, Chrome's Share button (top
 * right), or another browser, where we ask to open the page in Safari. On a laptop:
 * desktop-chrome is Chrome or Edge (their own install window), mac-safari is Safari 17+ on a Mac
 * (File → Add to Dock). null: a browser that cannot install a site (Firefox on a laptop…).
 */
export function detectInstallPlatform(
  userAgent: string,
  maxTouchPoints: number,
  hasInstallWindow: boolean,
): InstallPlatform | null {
  const ios =
    /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
  if (ios) {
    if (/CriOS/.test(userAgent)) return "ios-chrome";
    if (/FxiOS|EdgiOS|OPiOS|YaBrowser|GSA\//.test(userAgent)) return "ios-other";
    return "ios-safari";
  }
  if (/Android/.test(userAgent)) return hasInstallWindow ? "android" : "android-other";
  if (/Edg\/|Chrome\//.test(userAgent) && !/OPR\/|Firefox\//.test(userAgent))
    return "desktop-chrome";
  const safari = /Macintosh/.test(userAgent) && /Version\/(\d+)[\d.]* Safari\//.exec(userAgent);
  if (safari && !/Chrome|Chromium|Edg|Firefox/.test(userAgent) && Number(safari[1]) >= 17) {
    return "mac-safari";
  }
  return null;
}

/** Facebook's and Instagram's own browsers: they have the «Open in browser» strip instead. */
export function isInAppBrowserAgent(userAgent: string): boolean {
  return /Instagram|FBAN|FBAV|FB_IAB/.test(userAgent);
}

/** What this browser remembers about the invite (localStorage, see invite-state.ts). */
export interface InviteMemory {
  /** When «Not now» was pressed, oldest first. */
  later: number[];
  /** The last time the icon reached its spot. */
  draggedAt?: number;
  /** The browser said the app was installed, or the button's install window was accepted. */
  installed?: boolean;
}

/**
 * True when the invite may show now. It keeps coming back until the app is installed: «Not now»
 * only hides it for the rest of that day (the learner's own calendar day); the next day it opens
 * again when the site is opened. No limit on how many times.
 */
export function inviteDue(memory: InviteMemory, now: number): boolean {
  if (memory.installed) return false;
  const lastLater = memory.later[memory.later.length - 1];
  if (
    lastLater !== undefined &&
    new Date(lastLater).toDateString() === new Date(now).toDateString()
  ) {
    return false;
  }
  return true;
}

/** Reads a stored memory leniently: anything malformed counts as nothing remembered. */
export function parseInviteMemory(raw: string | null): InviteMemory {
  if (!raw) return { later: [] };
  try {
    const value = JSON.parse(raw) as Partial<InviteMemory> | null;
    const later = Array.isArray(value?.later)
      ? value.later.filter((n): n is number => typeof n === "number" && Number.isFinite(n))
      : [];
    return {
      later,
      draggedAt: typeof value?.draggedAt === "number" ? value.draggedAt : undefined,
      installed: value?.installed === true ? true : undefined,
    };
  } catch {
    return { later: [] };
  }
}
