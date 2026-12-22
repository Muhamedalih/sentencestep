/**
 * What a brand-new visitor goes through before the site opens.
 *
 * «journey» is the first visit (the "First visit" permission, src/components/first-visit): the door, three
 * words by ear, the level, two sentences of a story, the word remembered, saving the place. Visitors with
 * another interface language and learners of German, for whom it is not written, continue in the short
 * first run after its first screen.
 *
 * The first-run test before it: part of the brand-new visitors get the short first run (the start page with
 * the language chips, the level, one page of tips, then the first lesson — no language page,
 * country, four-slide tutorial or start card — and after that lesson the sign-up page, then Home),
 * the rest keep the long one. How many get it is the "Short first run" permission
 * (/admin/permissions): none until an admin opens it to a share of visitors. The two are told apart in every funnel event (see
 * src/lib/analytics/track.ts), so what the shorter path does to "reached the first lesson",
 * sign-ups and next-day return is read from a split instead of guessed from before and after.
 *
 * Kept free of window/next imports so the server (track.ts) and the tests can use it; the browser
 * half, which stores the choice, is browser.ts.
 */

export const FIRST_RUN_VARIANTS = ["classic", "short", "journey"] as const;
export type FirstRunVariant = (typeof FIRST_RUN_VARIANTS)[number];

/** Where a visitor's browser asks what share of new visitors get the short first run (the "Short first run" permission, see src/lib/rollouts). */
export const FIRST_RUN_CONFIG_URL = "/api/rollouts/public";

/** localStorage key and cookie holding the visitor's variant — the cookie is what lets server-side events (a lesson started, an account created) carry it. */
export const FIRST_RUN_STORAGE_KEY = "looma:firstRunVariant";
export const FIRST_RUN_COOKIE = "ss_fr";
export const FIRST_RUN_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** `?first_run=short` or `?first_run=classic` on any page pins that visitor to that variant, so either flow can be opened on purpose. */
export const FIRST_RUN_SEARCH_PARAM = "first_run";

/** The screens of the first run, in the order the long variant shows them (the short one shows intro, level and tutorial — its one-page tips — and then the lesson), then the ones only the first visit has: "wrote" is the first letter written in the story, "entered" the site opened without an account. */
export const ONBOARDING_STEPS = [
  "intro",
  "language",
  "level",
  "country",
  "tutorial",
  "start",
  "listen",
  "story",
  "wrote",
  "remember",
  "save",
  "entered",
] as const;
export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

export function isOnboardingStep(value: unknown): value is OnboardingStep {
  return ONBOARDING_STEPS.some((step) => step === value);
}

export function isFirstRunVariant(value: unknown): value is FirstRunVariant {
  return FIRST_RUN_VARIANTS.some((variant) => variant === value);
}

/** Whether the first-run steps after the first screen are the short ones: the first visit hands over to those. */
export function isShortRun(variant: FirstRunVariant | null): boolean {
  return variant === "short" || variant === "journey";
}

/** `random` is a number in [0, 1), e.g. Math.random(); `shortShare` is the fraction (0 to 1) given the short first run. */
export function assignFirstRunVariant(random: number, shortShare: number): FirstRunVariant {
  return random < shortShare ? "short" : "classic";
}

/** The share (0 to 100) the public config route reported for one permission, or 0 when it is missing or not a number. */
export function sharePercentFromConfig(
  config: unknown,
  permission: "shortFirstRun" | "firstVisit" = "shortFirstRun",
): number {
  const share = (config as Record<string, { share?: unknown } | undefined> | null)?.[permission]
    ?.share;
  if (typeof share !== "number" || !Number.isFinite(share)) return 0;
  return Math.min(100, Math.max(0, share));
}

/**
 * Which first run this visitor gets, and whether to remember it. A variant in the address wins and
 * is kept, one already stored is kept; otherwise the visitor is randomized — but only while some
 * share of visitors is switched on. With the share at 0 (the permission is still "Admins only")
 * nobody is randomized and nothing is stored, so the day the test starts every new visitor is
 * assigned fresh, never already filed as "classic".
 */
export function decideFirstRunVariant(input: {
  forced: FirstRunVariant | null;
  stored: FirstRunVariant | null;
  sharePercent: number;
  random: number;
}): { variant: FirstRunVariant; remember: boolean } {
  if (input.forced) return { variant: input.forced, remember: true };
  if (input.stored) return { variant: input.stored, remember: true };
  if (input.sharePercent <= 0) return { variant: "classic", remember: false };
  return {
    variant: assignFirstRunVariant(input.random, input.sharePercent / 100),
    remember: true,
  };
}

/**
 * The same decision with the first visit in it. Its share comes first: a visitor inside it gets it, and at
 * 100% so does one an earlier test had filed under another variant (they never got past the first screen,
 * see resolveFirstRunVariant). `firstVisitShare` is null when the permissions could not be read: the first
 * screen already shows the first visit, so the visitor goes on with it, and nothing is remembered.
 */
export function decideFirstRun(input: {
  forced: FirstRunVariant | null;
  stored: FirstRunVariant | null;
  firstVisitShare: number | null;
  shortShare: number;
  random: number;
  /** A second number in [0, 1), for the older test. */
  randomShort: number;
}): { variant: FirstRunVariant; remember: boolean } {
  const { forced, stored, firstVisitShare } = input;
  if (forced) return { variant: forced, remember: true };
  if (stored === "journey") return { variant: stored, remember: true };
  if (firstVisitShare === null) return { variant: stored ?? "journey", remember: false };
  if (firstVisitShare >= 100) return { variant: "journey", remember: true };
  if (!stored && input.random < firstVisitShare / 100)
    return { variant: "journey", remember: true };
  return decideFirstRunVariant({
    forced: null,
    stored,
    sharePercent: input.shortShare,
    random: input.randomShort,
  });
}

export function variantFromSearch(search: string): FirstRunVariant | null {
  const value = new URLSearchParams(search).get(FIRST_RUN_SEARCH_PARAM);
  return isFirstRunVariant(value) ? value : null;
}

/** The variant in a cookie value, or null when there is none or it is not one of ours. */
export function parseFirstRunCookie(value: string | null | undefined): FirstRunVariant | null {
  return isFirstRunVariant(value) ? value : null;
}
