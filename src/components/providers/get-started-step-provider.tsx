"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

import { useProgress } from "@/hooks/use-progress";
import {
  forcedFirstRunVariant,
  readFirstRunVariantNow,
  resolveFirstRunVariant,
} from "@/lib/first-run/browser";
import { isShortRun, type FirstRunVariant } from "@/lib/first-run/variant";
import { hasLocaleCookie } from "@/lib/i18n/browser-locale";
import type { PlacementTier } from "@/lib/progress/starting-level";
import { clearProgress, readProgress, setFreshGuestWrites } from "@/lib/progress/store";
import { LOCALE_COOKIE } from "@/lib/i18n/locale-cookie";
import { hasSupabaseAuthCookieClient } from "@/lib/supabase/has-session-cookie-client";

/**
 * How long the tab must stay hidden before a hidden→visible edge counts as
 * "left and came back," rather than a momentary notification glance or app
 * switch that shouldn't wipe an in-progress guest's language/level choice.
 * Also the threshold `wasAwayTooLong` below applies across a genuinely
 * closed-and-reopened tab/browser, via `lastActive` — see its own doc
 * comment for why that needs a second, persisted mechanism instead of just
 * this one.
 */
const HIDDEN_RESET_THRESHOLD_MS = 60_000;

/** localStorage key: a plain timestamp, refreshed on every mount and every visibility-regain — see `wasAwayTooLong` and `markActive`. */
const LAST_ACTIVE_KEY = "looma:lastActive";

/** Records "this signed-out visitor's browser was just here" so a later, brand-new tab can tell how long it's actually been. */
function markActive() {
  try {
    localStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
  } catch {}
}

/**
 * True once at least HIDDEN_RESET_THRESHOLD_MS has passed since `markActive`
 * last ran — including across a fully closed-and-reopened tab or browser,
 * which is exactly the case the existing `visibilitychange`/`pageshow`
 * listeners below (see the main effect's own doc comment) CAN'T catch: both
 * only fire within an already-running tab instance, and a closed tab leaves
 * no such instance behind to fire them. `lastActive` persists to
 * localStorage specifically so a genuinely fresh page load (a new tab, the
 * browser reopened, or just typing the URL back in after a while) can still
 * recover "how long has it actually been" retroactively. No recorded value
 * at all (a real first-ever visit) is treated as NOT stale — there's nothing
 * to forget yet, and Opening already shows correctly on its own in that
 * case (no `ss_locale` cookie either).
 */
function wasAwayTooLong(): boolean {
  try {
    const raw = localStorage.getItem(LAST_ACTIVE_KEY);
    if (!raw) return false;
    return Date.now() - Number(raw) >= HIDDEN_RESET_THRESHOLD_MS;
  } catch {
    return false;
  }
}

/**
 * Clears a signed-out visitor's language/level choice and sends them back to
 * "/" — the shared action behind both the `visibilitychange`/`pageshow`
 * listeners in the main effect below and GetStartedMaskCleanup's own
 * stale-return check, so a browser that "left and came back" forgets
 * everything and restarts from Opening regardless of which of those two
 * mechanisms is the one that actually noticed. Scoped to a signed-out
 * visitor only (hasSupabaseAuthCookieClient) so it never touches a signed-in
 * learner's real, server-backed preferred_language, and never fires while a
 * guest is mid-lesson on /learn: `marketingOnly` is true only from the two
 * call sites that are themselves already scoped to the marketing route
 * groups (see `localizedNavigation`'s own doc comment below).
 */
function forgetGuestChoices(marketingOnly: boolean) {
  if (!marketingOnly || hasSupabaseAuthCookieClient()) return false;
  // Someone who left the first visit after its level step (to read a message, or for Google's page) comes back to where they were.
  if (readFirstRunVariantNow() === "journey" && readProgress().startingLevel !== null) return false;
  document.cookie = `${LOCALE_COOKIE}=; path=/; max-age=0`;
  clearProgress();
  // A plain reload isn't enough on a locale-prefixed path ("/ar", ...):
  // [locale]/layout.tsx resolves `locale` from the URL segment itself, never
  // a cookie read, so reloading "/ar" would still render with locale="ar"
  // regardless of the cookie just cleared above. "/" is the one path whose
  // layout resolves `locale` from the (now-cleared) cookie, which is also
  // exactly "the first page" being asked for.
  window.location.href = "/";
  return true;
}

/**
 * Removes root-html-shell.tsx's ONBOARDING_TRANSITION_MASK_SCRIPT's mask element
 * the instant useProgress()'s `isLoaded` turns true — see that script's own
 * doc comment for what it's covering and why. A separate component (not
 * inline in GetStartedStepProvider itself) purely so this useProgress()
 * instance — and the guest-progress read/signed-in fetch it triggers — only
 * ever exists on the two marketing route groups this mask can possibly be
 * present on, never on every other route GetStartedStepProvider also mounts
 * on (see its own `localizedNavigation` prop doc comment).
 *
 * Also where a stale returning-guest gets caught before the mask ever comes
 * down: this mask is exactly what's covering the raw marketing homepage
 * underneath while `isLoaded` is still false, so this is the one place that
 * can check "should this visitor actually be sent back to Opening"
 * and, if so, keep the mask up through the reload that decides it — see
 * `wasAwayTooLong`'s own doc comment for why `visibilitychange`/`pageshow`
 * alone (GetStartedStepProvider's main effect, below) can't already cover
 * this. `wasStaleReturn` is captured once, as a ref's LAZY initial value —
 * evaluated during this component's very first render, before any effect
 * (layout or passive) has run at all — rather than called fresh inside the
 * effect below: GetStartedStepProvider's own effect (a passive one, further
 * down this file) calls `markActive()` unconditionally on mount too, and
 * passive effects across the whole tree only run after the first paint,
 * strictly after every component's layout effects for that same commit —
 * except `isLoaded` starts false, so THIS effect's first pass (still
 * pre-paint) does nothing, and the isLoaded=true re-render it schedules
 * (via useProgress's own layout effect) still doesn't land until AFTER that
 * first paint's passive effects have already run — by which point
 * `markActive()` has already overwritten `lastActive` with "now." Reading
 * `wasAwayTooLong()` this way sidesteps that race entirely: whatever it
 * returns on the first render is fixed for this component instance's whole
 * lifetime, long before `markActive()` ever gets a chance to run.
 */
function GetStartedMaskCleanup() {
  const { isLoaded, startingLevel } = useProgress();
  const wasStaleReturn = useRef(wasAwayTooLong());
  useLayoutEffect(() => {
    if (!isLoaded) return;
    if (startingLevel === null && wasStaleReturn.current && forgetGuestChoices(true)) return;
    document.getElementById("get-started-mask")?.remove();
  }, [isLoaded, startingLevel]);
  return null;
}

/**
 * The state shared between the six steps of the homepage's "get started"
 * flow — Opening, FirstTimeLanguagePicker, StartingLevelOnboarding,
 * TutorialOnboarding, and OnboardingIntroCard (the country step was removed 2026-12-20) (see
 * root-html-shell.tsx, where all six mount side by side). Neither step's own persisted state (the
 * locale cookie, startingLevel) is ever touched by "going back":
 * forceLanguageStep just tells the language step to show again even though a
 * locale is already set, so the level step's back button can return to it
 * without discarding anything — picking a language there (even the same one
 * again) clears this and naturally falls through to the level step exactly
 * as the first time through. forceLevelStep is the same pattern one step
 * later, for CountryOnboarding's own back button returning to the level
 * step.
 *
 * introContinued is the analogous flag for the first step: it starts false,
 * so a genuinely first-time visitor sees Opening before the language
 * picker, and flips true (in-memory only, never persisted) once they tap its
 * Continue button — at which point FirstTimeLanguagePicker's own `!locale`
 * gate is what takes over, exactly as if Opening had never existed.
 * There's deliberately no way back into Opening once continued (unlike
 * forceLanguageStep/forceLevelStep for the steps after it): it's a one-time
 * introduction, not a step worth revisiting.
 *
 * tutorialStepDone is the same pattern one step later: it gates the actual
 * last step, OnboardingIntroCard, and flips true once the guest finishes
 * TutorialOnboarding's four slides or taps its skip link — skip resolves it
 * exactly like finishing the last slide does, since the tutorial is purely
 * informational and never blocks reaching the first lesson.
 *
 * pendingDifficulty exists purely for cross-component reactivity:
 * useProgress() keeps its state in a plain useState local to each call site,
 * not a shared store, so StartingLevelOnboarding calling its own
 * setStartingLevel() never reactively updates OnboardingIntroCard's separate
 * useProgress() instance — only a real React Context write does. Picking a
 * tier sets both (setStartingLevel for persistence, setPendingDifficulty for
 * this immediate cross-component signal); OnboardingIntroCard falls back to
 * deriving the difficulty from its own useProgress().startingLevel when
 * pendingDifficulty is null (e.g. a fresh page load resuming an
 * already-chosen-but-not-yet-started placement, where that own-instance read
 * is already correct and no cross-component signal is needed).
 *
 * firstRunVariant says which first run this visitor gets (see
 * src/lib/first-run/variant.ts): "classic" is every step above, "short" is
 * Opening, the level step, and then straight into the opening lesson —
 * the language comes from the browser, and the country, tutorial and start
 * card steps never show. Null until it has been resolved on the client (it
 * is stored per visitor, so it can't be known while this page is
 * pre-rendered), which is always before any step past Opening is
 * reachable.
 */
interface GetStartedStepContextValue {
  firstRunVariant: FirstRunVariant | null;
  /** Whether this visitor gets the first visit (permission firstVisit, see src/components/first-visit). "maybe" while a new visitor's variant is being decided: its first screen, which is in the static pages' HTML, shows meanwhile. */
  firstVisit: "yes" | "maybe" | "no";
  introContinued: boolean;
  setIntroContinued: (value: boolean) => void;
  forceLanguageStep: boolean;
  setForceLanguageStep: (value: boolean) => void;
  forceLevelStep: boolean;
  setForceLevelStep: (value: boolean) => void;
  pendingDifficulty: PlacementTier | null;
  setPendingDifficulty: (value: PlacementTier | null) => void;
  tutorialStepDone: boolean;
  setTutorialStepDone: (value: boolean) => void;
}

const GetStartedStepContext = createContext<GetStartedStepContextValue>({
  firstRunVariant: null,
  firstVisit: "no",
  introContinued: false,
  setIntroContinued: () => {},
  forceLanguageStep: false,
  setForceLanguageStep: () => {},
  forceLevelStep: false,
  setForceLevelStep: () => {},
  pendingDifficulty: null,
  setPendingDifficulty: () => {},
  tutorialStepDone: false,
  setTutorialStepDone: () => {},
});

export function GetStartedStepProvider({
  localizedNavigation = false,
  children,
}: {
  /**
   * True only under the two marketing root layouts ((default) and
   * [locale]) — mirrors LocaleProvider's own prop of the same name (see
   * root-html-shell.tsx). Scopes the "forget everything while signed out"
   * reset below to the marketing entry surface only, so it can never fire
   * while a guest is mid-lesson on /learn.
   */
  localizedNavigation?: boolean;
  children: ReactNode;
}) {
  const [introContinued, setIntroContinued] = useState(false);
  const [forceLanguageStep, setForceLanguageStep] = useState(false);
  const [forceLevelStep, setForceLevelStep] = useState(false);
  const [pendingDifficulty, setPendingDifficulty] = useState<PlacementTier | null>(null);
  const [tutorialStepDone, setTutorialStepDone] = useState(false);
  const [firstRunVariant, setFirstRunVariant] = useState<FirstRunVariant | null>(null);
  const [undecided, setUndecided] = useState(localizedNavigation);
  // Outside the marketing pages the first visit is for one more visitor: see `atAppHome` below.
  const [offered, setOffered] = useState(localizedNavigation);
  const pathname = usePathname();

  // A visitor who already has a variant (stored, or pinned by ?first_run=) is known before the
  // first paint that could show any step past Opening (those all wait on useProgress()'s own
  // layout effect, which runs after this). A first-time visitor on a marketing page has none yet:
  // it is decided by the "First visit" and "Short first run" permissions, which takes one small cached
  // request, well inside the seconds the first screen is read. Until then the variant is null. So is
  // the variant of a visitor an earlier test had filed who never got past the first screen: they may
  // get the first visit now.
  // Signed-in visitors are never put in the test. The guest store writes the newer way only in the
  // short first run (see setFreshGuestWrites), so the long one is exactly what it was.
  useLayoutEffect(() => {
    const settle = (variant: FirstRunVariant | null) => {
      setFirstRunVariant(variant);
      setFreshGuestWrites(isShortRun(variant));
      setUndecided(false);
    };
    const signedIn = hasSupabaseAuthCookieClient();
    // Someone who opens the app's Home from a link, with no account and no language chosen yet, is as new
    // as one at "/". (Any other page opens on what the link was for, after the first screen.)
    const atAppHome =
      !localizedNavigation &&
      window.location.pathname === "/learn" &&
      !signedIn &&
      !hasLocaleCookie();
    const known = forcedFirstRunVariant() ?? readFirstRunVariantNow();
    const progress = readProgress();
    const atFirstScreen =
      (localizedNavigation || atAppHome) &&
      !signedIn &&
      progress.startingLevel === null &&
      progress.completions.length === 0;
    if (atAppHome && atFirstScreen) {
      setOffered(true);
      setUndecided(true);
    }
    if (known && (known === "journey" || !atFirstScreen || forcedFirstRunVariant())) {
      settle(known);
      return;
    }
    if (!(localizedNavigation || atAppHome) || signedIn) {
      settle(null);
      return;
    }
    let cancelled = false;
    void resolveFirstRunVariant().then((variant) => {
      if (!cancelled) settle(variant);
    });
    return () => {
      cancelled = true;
    };
  }, [localizedNavigation]);

  // introContinued is in-memory, so a soft navigation that keeps this
  // provider mounted (e.g. signOut's redirect("/") from /learn) would carry a
  // stale `true` over and skip Opening straight to the language picker.
  // Any route change means the visitor isn't mid-intro anymore — reset it.
  useEffect(() => {
    setIntroContinued(false);
  }, [pathname]);

  // introContinued is deliberately in-memory only (see its own doc comment),
  // which assumes "leaving the site" always means a real page load that
  // remounts this provider fresh. Switching away from the tab (another app
  // on a phone, another browser tab, the device lock screen) and back
  // doesn't necessarily do that: most mobile browsers just keep the same
  // page instance running in the background rather than unloading it, so
  // neither a reload nor even a bfcache `pageshow` restore is guaranteed to
  // fire — `visibilitychange` is the one signal that reliably does WITHIN AN
  // ALREADY-RUNNING TAB INSTANCE. A fully closed tab/browser, later reopened
  // fresh (no prior instance left to fire anything here), is a different
  // case entirely — see GetStartedMaskCleanup's `wasAwayTooLong` for how
  // that one gets caught instead, via a timestamp persisted to localStorage
  // rather than an in-memory listener.
  // `visibilitychange` fires on every hidden→visible edge though, including
  // a glance at a notification or a momentary app switch — nowhere close to
  // "left and came back to the site" — so a minimum away-duration
  // (HIDDEN_RESET_THRESHOLD_MS) gates it: only a hidden spell at least that
  // long counts as a real departure. `pageshow`'s `persisted` flag is kept
  // alongside it, ungated, as a second signal for an actual bfcache
  // restore, which only fires from real navigation history traversal (back/
  // forward to and from another page) and so is never triggered by a brief
  // focus blip the way `visibilitychange` is.
  //
  // But a visitor who'd already picked a language (or a starting level)
  // before leaving wasn't landing back on Opening either way, even
  // with introContinued reset: that choice lives in the ss_locale cookie
  // and the guest-progress localStorage blob, both deliberately durable
  // (see LocaleProvider and progress/store.ts) so an ordinary returning
  // guest doesn't get re-asked every visit — but confirmed as explicitly
  // NOT wanted here: for a signed-out visitor specifically, every return to
  // the marketing entry surface should restart from Opening with
  // nothing remembered, same as the very first visit ever. Clearing both
  // and reloading (rather than just resetting local state) is what actually
  // gets there — a plain state reset would leave a stale locale cookie
  // that'd just re-resolve non-null on the very next request, or leave
  // StartingLevelOnboarding/CountryOnboarding still gated open by
  // localStorage flags this component doesn't own. Scoped to
  // `localizedNavigation` (the two marketing route groups only, see this
  // component's own prop doc comment) and to a signed-out visitor
  // (hasSupabaseAuthCookieClient) specifically, so it can never fire while a
  // guest is mid-lesson on /learn, and never touches a signed-in learner's
  // real, server-backed preferred_language.
  useEffect(() => {
    function resetIntro() {
      setIntroContinued(false);
    }
    // Records this visit so a LATER, brand-new tab/window can tell it's been
    // away — see `wasAwayTooLong`'s own doc comment. Only meaningful for a
    // signed-out visitor (nothing here reads it for a signed-in one), but
    // cheap enough to just always write.
    markActive();
    let hiddenAt: number | null = null;
    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        hiddenAt = Date.now();
        return;
      }
      if (document.visibilityState !== "visible") return;
      markActive();
      const wasHiddenLongEnough =
        hiddenAt !== null && Date.now() - hiddenAt >= HIDDEN_RESET_THRESHOLD_MS;
      hiddenAt = null;
      if (!wasHiddenLongEnough) return;
      resetIntro();
      forgetGuestChoices(localizedNavigation);
    }
    function handlePageShow(event: PageTransitionEvent) {
      markActive();
      if (!event.persisted) return;
      resetIntro();
      forgetGuestChoices(localizedNavigation);
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [localizedNavigation]);

  return (
    <GetStartedStepContext.Provider
      value={{
        firstRunVariant,
        firstVisit: !offered
          ? "no"
          : undecided
            ? "maybe"
            : firstRunVariant === "journey"
              ? "yes"
              : "no",
        introContinued,
        setIntroContinued,
        forceLanguageStep,
        setForceLanguageStep,
        forceLevelStep,
        setForceLevelStep,
        pendingDifficulty,
        setPendingDifficulty,
        tutorialStepDone,
        setTutorialStepDone,
      }}
    >
      {localizedNavigation && <GetStartedMaskCleanup />}
      {children}
    </GetStartedStepContext.Provider>
  );
}

export function useGetStartedStep(): GetStartedStepContextValue {
  return useContext(GetStartedStepContext);
}
