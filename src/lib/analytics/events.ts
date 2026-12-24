import type { InAppBrowser } from "@/lib/analytics/attribution";
import type { GateSource } from "@/lib/billing/gate-source";
import type { PlanId, PricingTier } from "@/lib/billing/plans";
import type { PopupMoment } from "@/lib/billing/popup-schedule";
import type { FirstRunVariant, OnboardingStep } from "@/lib/first-run/variant";
import type { HybridMoment } from "@/lib/hybrid/moments";
import type { EmbeddedApp } from "@/lib/in-app-strip/exit";
import type { StripPage, StripPlatform } from "@/lib/in-app-strip/strip";
import type { OpenerStep, OpenerVariant } from "@/lib/opener/shared";
import type { SessionEndAction } from "@/lib/session-end/action-names";
import type { WordsRoundSource } from "@/lib/words-round/round";
import type { DeviceReport } from "@/lib/video-dictation/device-diag";
import type { SpeedReport } from "@/lib/phone-visual/speed-report";
import type { LearningMode } from "@/types/content";

// --- The analytics event catalog. ---
//
// Centralized and strongly typed rather than scattered ad-hoc tracking
// calls through components — see track.ts, the only function anything
// calls to record one of these. Every call site is server-side (Server
// Actions / Server Components), so there is no client-callable "send any
// event name" surface for this to guard against in the first place.
//
// LESSON_ABANDONED is deliberately not implemented as a directly-fired
// event: there's no reliable way to distinguish "gave up" from "still
// reading" or "closed the tab to resume later" from a real-time signal, and
// a client-side beforeunload/sendBeacon hook is not reliable enough to
// trust as product data. Abandonment is instead a *derived* metric —
// started events with no matching completed event — computed in
// insights.ts from the two events that ARE reliably measurable.

// USER_SIGNED_UP, PAYWALL_VIEWED, UPGRADE_VIEWED and UPGRADE_CTA_CLICKED are
// stored with a few extra properties added by track.ts (source, medium,
// campaign, inApp, country — see attribution.ts), so the funnel can be read per
// source and country. They are not part of the typed shapes below. USER_SIGNED_UP,
// LESSON_STARTED and LESSON_COMPLETED also carry `firstRun` (which first-run
// variant the visitor was given) whenever they have one, and `inAppBucket` (the visitor's number
// from 0 to 99 for the "Open in browser strip" test, see src/lib/in-app-strip/strip.ts) when the
// browser has one.

export type AnalyticsEventCategory =
  "AUTH" | "LEARNING" | "CONTENT" | "PROGRESS" | "PREMIUM" | "ENGAGEMENT";

interface LessonProperties {
  lessonId: string;
  mode: LearningMode;
  level: number;
}

interface LessonCompletionProperties extends LessonProperties {
  /** 0–1 ratio, already computed by the typing engine/progress system — never raw keystrokes. */
  accuracy: number;
}

export type AnalyticsEvent =
  | { name: "USER_SIGNED_UP"; category: "AUTH"; properties: Record<string, never> }
  | { name: "USER_SIGNED_IN"; category: "AUTH"; properties: Record<string, never> }
  | { name: "LESSON_STARTED"; category: "LEARNING"; properties: LessonProperties }
  | { name: "STORY_STARTED"; category: "LEARNING"; properties: LessonProperties }
  | { name: "CONVERSATION_STARTED"; category: "LEARNING"; properties: LessonProperties }
  | { name: "LESSON_COMPLETED"; category: "LEARNING"; properties: LessonCompletionProperties }
  | { name: "STORY_COMPLETED"; category: "LEARNING"; properties: LessonCompletionProperties }
  | { name: "CONVERSATION_COMPLETED"; category: "LEARNING"; properties: LessonCompletionProperties }
  | {
      name: "LEVEL_COMPLETED";
      category: "PROGRESS";
      properties: { mode: LearningMode; level: number };
    }
  | {
      name: "PREMIUM_CONTENT_VIEWED";
      category: "PREMIUM";
      properties: { lessonId: string; mode: LearningMode };
    }
  | {
      name: "PAYWALL_VIEWED";
      category: "PREMIUM";
      /** A visitor was shown a lock page instead of the content (PremiumLocked / WordGroupLocked / PassageLocked) — the step before UPGRADE_VIEWED, and the only place the number of people who actually hit the paywall is known (PREMIUM_CONTENT_VIEWED only fires for those who got in). One row per page render, so count distinct users, not rows. See trackPaywallViewed. `shape` says which lock they met: the full offer, a short look at the content, or the screen after the free path (absent on rows written before those existed: the full offer). */
      properties:
        /** `look`: the lock page showed the subscribe pop-up's own offer (permission subscribePopupV2). */
        | { kind: "lesson"; mode: LearningMode; lessonId: string; look?: "v2" }
        | { kind: "word_group"; groupId: string; look?: "v2" }
        | { kind: "passage"; passageId: string; look?: "v2" };
    }
  | {
      name: "UPGRADE_VIEWED";
      category: "PREMIUM";
      /** Present when the plans page was opened with the button of a lock card (see gate-source.ts): which lock (`from`), the card's button or the phone's slim bar (`at`), and which card was shown (`v`, classic or lean). Absent for every other way of opening the page. Each row is one page load, so for a visitor who is not signed in it counts presses, not people. */
      properties:
        | GateSource
        | Record<string, never>
        /** Opened with the button of Home's Premium strip (see premium-strip/source); Admin > Premium strip counts these. */
        | { src?: "home_strip" | "episode_lock" | "episode_go_on" }
        /** Opened as the pop-up of the "upgradeModal" permission instead of the page: `surface` says so, next to the lock words when the press came from a lock card. */
        | ({
            surface: "modal";
            src?: "home_strip" | "episode_lock" | "episode_go_on";
            /** The new look (permission subscribePopupV2). */
            look?: "v2";
          } & Partial<GateSource>)
        /** The Black Friday pop-up (permission blackFriday) was shown; Admin > Black Friday counts these. */
        | { surface: "black_friday"; src?: string }
        /** The subscribe reminder (permission subscribeReminder) was shown; Admin > Subscribe reminder counts these. `look` is "v2" for the redesigned one (permission subscribePopupV2), and `opened` what it opened after. */
        | { surface: "subscribe_reminder"; src?: string; look?: "v2"; opened?: PopupMoment };
    }
  /** The first page of a Premium series episode was shown at the end of the one before it (permission episodeLockSale); Admin > Episode lock counts these. */
  | { name: "EPISODE_LOCK_SHOWN"; category: "PREMIUM"; properties: { passageId: string } }
  /** A subscriber opened a series episode the same day the one before it was finished («Continue to episode N now» on the wait); Admin > Episode lock counts these. */
  | { name: "SERIES_GO_ON_NOW"; category: "LEARNING"; properties: { passageId: string } }
  /** A hybrid-offer moment (src/lib/hybrid/moments.ts) was shown, tapped or dismissed: B after the taste's passage, D when the day's tasks are done, star after a story with 90% or more. Two dismissals within a week pause them, so the three are read together. */
  | { name: "OFFER_SHOWN"; category: "PREMIUM"; properties: { moment: HybridMoment } }
  | { name: "OFFER_CLICKED"; category: "PREMIUM"; properties: { moment: HybridMoment } }
  | { name: "OFFER_DISMISSED"; category: "PREMIUM"; properties: { moment: HybridMoment } }
  /** An upgrade card of the "upgradeMoments" permission (src/lib/upgrade-moments): `moment` says which one — the day's tasks done, a three-day streak, or a story finished outside the tasks. */
  | { name: "GATE_MOMENT_SHOWN"; category: "PREMIUM"; properties: { moment: string } }
  | {
      name: "GATE_MOMENT_CLICKED";
      category: "PREMIUM";
      /** `look` and `opened`: the redesigned subscribe pop-up (see UPGRADE_VIEWED). */
      properties: { moment: string; plan?: PlanId; look?: "v2"; opened?: PopupMoment };
    }
  | { name: "GATE_MOMENT_DISMISSED"; category: "PREMIUM"; properties: { moment: string } }
  | {
      name: "UPGRADE_CTA_CLICKED";
      category: "PREMIUM";
      /** Which plan was chosen, at which price tier and with how many launch-offer bonus days, so plan mix and the offer can be compared once real purchases exist. Both come from the server (the tier from geolocation, the plan validated against the known ids), never raw client input. */
      properties: {
        plan: PlanId;
        tier: PricingTier;
        bonusDays: number;
        method?: "card" | "binance" | "egypt";
        /** The Black Friday discount this order was priced with (see black-friday.ts). */
        discountPercent?: number;
        /** "black_friday" / "subscribe_reminder": pressed in that pop-up (its admin counter counts these). */
        src?: "black_friday" | "subscribe_reminder";
      };
    }
  | {
      name: "AUDIO_PLAYED";
      category: "ENGAGEMENT";
      /** One event per session (first use), not per click/replay — see track-actions.ts. Mode only: no lesson id, no audio URL, no click history. */
      properties: { mode: LearningMode };
    }
  | {
      name: "ONBOARDING_COUNTRY_SELECTED";
      category: "ENGAGEMENT";
      /** The "which country are you in?" onboarding step (CountryOnboarding) — an ISO 3166-1 alpha-2 code (see country-codes.ts), only ever fired when the guest actually picks one, never on skip. Aggregate signal only: no IP lookup, no geolocation API, self-reported. */
      properties: { countryCode: string };
    }
  | {
      name: "ONBOARDING_STEP_VIEWED";
      category: "ENGAGEMENT";
      /** A first-run screen was shown to a visitor (see src/lib/first-run/variant.ts for the steps and the two variants). At most once per step per browser session, so the rows are visitors reaching a step, not page renders. `seconds`: since they opened the first screen (first visit only). Where the funnel leaks, per variant. */
      properties: { step: OnboardingStep; variant: FirstRunVariant; seconds?: number };
    }
  | {
      name: "ONBOARDING_LEVEL_SELECTED";
      category: "ENGAGEMENT";
      /** The level a visitor tapped on the first-run level step: 1 Beginner, 2 Intermediate, 3 Advanced. */
      properties: { level: number; variant: FirstRunVariant };
    }
  | {
      name: "GERMAN_CHOSEN";
      category: "ENGAGEMENT";
      /** A visitor (never an admin) picked German as the language to learn (permission germanTrack, see /api/learn-language): `via` is the first-run "what do you want to learn?" step or a later switch (the top bar's chip, the announcement strip, the picker). Written once per switch to German, so a learner who flips back and forth leaves several rows: count distinct `visitor` (the browser's token, when it has one) or user. The counter on Admin > German reads these. */
      properties: { via: "first_run" | "switch"; visitor?: string };
    }
  | {
      name: "SESSION_END_STARTED";
      category: "ENGAGEMENT";
      /** The new lesson ending (src/components/learning/session-end-flow.tsx) began after a finished lesson — one row per finished lesson. `first`: it was the learner's first lesson; `recall`: a recall round is asked before the finish screen. The denominator for every other SESSION_* event. */
      properties: { first: boolean; recall: boolean };
    }
  | {
      name: "RETURN_LOOP_STEP";
      category: "ENGAGEMENT";
      /** The return loop's card (src/components/learning/return-card.tsx): `door` is where it was shown (the end of the first lesson, the page after a guest signs up, or the end of a session), `step` what happened: shown, a time pressed (push / email / fallback_email when notifications were blocked), none (no thanks) or error. The denominator for adoption is `shown`; sends are in notification_events. */
      properties: {
        door: "opener" | "welcome" | "session";
        step: "shown" | "push" | "email" | "fallback_email" | "none" | "error";
      };
    }
  | {
      name: "TONIGHT_OPEN";
      category: "ENGAGEMENT";
      /** A «جملة الليلة» notification tapped (src/app/api/push/open): `kind` is which message it was. Admin > Notifications reads these. */
      properties: { kind: string };
    }
  | {
      name: "SERIES_GUESS";
      category: "LEARNING";
      /** A guess sealed at the end of a series episode: the episode it was made after, the one that answers it, and the guessed word. «جملة الليلة» reminds the learner of it. */
      properties: { after: string; next: string; word: string };
    }
  | {
      name: "PUSH_ASK";
      category: "ENGAGEMENT";
      /** A notification ask (src/components/push-ask): `place` is where (src/lib/push/ask-events.ts), `result` is shown (on screen while the browser's question was still open), granted, denied, error or later («Not now»). Admin > Notifications reads these. */
      properties: {
        place: "series" | "session" | "opener" | "welcome" | "settings";
        result: "shown" | "granted" | "denied" | "error" | "later";
      };
    }
  | {
      name: "INSTALL_PROMPT";
      category: "ENGAGEMENT";
      /** The «Your spot on the screen» install invite (permission installApp, src/components/install-app): `result` is shown (the card was on screen), dragged (the icon reached its spot), clicked («Install the app»), dismissed («Not now»), accepted / declined (Chrome's own install window) or installed (the browser's appinstalled); `platform` is android, android-other (no install window: the ⋮ steps), ios-safari, ios-chrome, ios-other, desktop-chrome (Chrome or Edge on a laptop) or mac-safari (Safari 17+ on a Mac: File → Add to Dock). */
      properties: {
        result:
          "shown" | "dragged" | "clicked" | "dismissed" | "accepted" | "declined" | "installed";
        platform:
          | "android"
          | "android-other"
          | "ios-safari"
          | "ios-chrome"
          | "ios-other"
          | "desktop-chrome"
          | "mac-safari";
      };
    }
  | {
      name: "SESSION_RECALL_FINISHED";
      category: "ENGAGEMENT";
      /** How the recall round ended: `clean` of `total` sentences typed from memory with no help, or `skipped` when the learner left it. The share of rounds finished, and how well first recalls go, are what the stop rules of the lesson-ending test are judged on. */
      properties: { clean: number; total: number } | { skipped: true };
    }
  | {
      name: "SESSION_END_ACTION";
      category: "ENGAGEMENT";
      /** What the learner pressed on the finish screen (see SESSION_END_ACTIONS). */
      properties: { action: SessionEndAction };
    }
  | {
      name: "TODAY_SESSION_COMPLETED";
      category: "ENGAGEMENT";
      /** A learner reached the finish screen of Today's session (the first time that day; a repeat is not counted again). `reviewTotal`/`reviewClean`: words of the words step asked and typed right the first time (0/0 when that step was skipped). */
      properties: { reviewTotal: number; reviewClean: number };
    }
  | {
      name: "SCENE_LINES_COMPLETED";
      category: "LEARNING";
      /** A learner typed the last line of today's scene (permission dailyScene): its lines, how many were written with no word shown, and the wrong letters typed. */
      properties: { lines: number; clean: number; mistakes: number };
    }
  | {
      name: "SENTENCE_REVIEW_STARTED";
      category: "ENGAGEMENT";
      /** A learner opened the sentence review (a visit, so a reload counts again): `count` sentences were asked, `partial`/`audio`/`translate` how many of them in each form. The share of visits that reach SENTENCE_REVIEW_FINISHED is what the stop rule "40% finish the block" is judged on. */
      properties: { count: number; partial: number; audio: number; translate: number };
    }
  | {
      name: "SENTENCE_REVIEW_FINISHED";
      category: "ENGAGEMENT";
      /** A learner finished a review visit: of `count` sentences, `clean` right with no help, `assisted` right with one help, `missed` wrong (on their first go), and how many were asked in each form. First-go accuracy (clean + assisted over count) is the other number the stop rules read. */
      properties: {
        count: number;
        clean: number;
        assisted: number;
        missed: number;
        partial: number;
        audio: number;
        translate: number;
      };
    }
  | {
      name: "SENTENCE_CHECK_STARTED";
      category: "ENGAGEMENT";
      /** A learner opened the weekly sentence check: `asked` sentences, each from its meaning with nothing in front of them. */
      properties: { asked: number };
    }
  | {
      name: "SENTENCE_CHECK_FINISHED";
      category: "ENGAGEMENT";
      /** A learner finished the weekly check: of `asked` sentences, `remembered` were typed right with no help, out of `written` sentences they typed that week. The honest line on Today ("remembered M of N") is exactly these numbers; no level is ever derived from them. */
      properties: { asked: number; remembered: number; written: number };
    }
  | {
      name: "REDEEM_CODE_SUBMITTED";
      category: "PREMIUM";
      /** A learner typed a Premium code that looked like a code (a typo is turned away in the browser and not counted): what came of it. The share that succeed, per country, is what says whether the agent channel works. */
      properties: {
        outcome:
          | "redeemed"
          | "already_yours"
          | "unlimited"
          | "unknown"
          | "used"
          | "voided"
          | "expired"
          | "throttled"
          | "unavailable";
      };
    }
  | {
      name: "REDEEM_CODE_SUCCEEDED";
      category: "PREMIUM";
      /** A code was redeemed: how many days it added and whether they were stacked on Premium the learner still had. Never the code. */
      properties: { days: number; extendedExisting: boolean };
    }
  | {
      name: "IN_APP_STRIP_SHOWN";
      category: "AUTH";
      /** A visitor in Facebook's or Instagram's built-in browser opened the sign-up or sign-in page while the "Open in browser strip" test was on: `shown` says whether they were given the strip or kept the Google button, so both groups have the same denominator. `bucket` is the visitor's number from 0 to 99 (the group is that number below the share), `forced` a page opened on purpose with ?in_app_strip=. At most one row per browser session and page. */
      properties: {
        app: InAppBrowser;
        platform: StripPlatform;
        page: StripPage;
        shown: boolean;
        forced: boolean;
        bucket?: number;
      };
    }
  | {
      name: "IN_APP_STRIP_OPEN_CLICKED";
      category: "AUTH";
      /** The visitor tapped the strip's "open in browser" button (Android). */
      properties: { app: InAppBrowser; platform: StripPlatform; page: StripPage; bucket?: number };
    }
  | {
      name: "IN_APP_STRIP_COPY_CLICKED";
      category: "AUTH";
      /** The visitor tapped the strip's "copy link" button and the link was copied. */
      properties: { app: InAppBrowser; platform: StripPlatform; page: StripPage; bucket?: number };
    }
  | {
      name: "APP_EXIT";
      category: "AUTH";
      /** Out of an app's built-in browser (see in-app-strip/exit.ts): `tried` the first screen tried to open the visitor's own browser, by itself or because Google was `tapped`; `arrived` that browser opened the site. Arrived over tried, per app and platform, is how often it works. */
      properties: {
        step: "tried" | "arrived";
        app: EmbeddedApp;
        platform: StripPlatform;
        tapped: boolean;
      };
    }
  | {
      name: "SEASON_TWO_REMIND_ASKED";
      category: "ENGAGEMENT";
      /** A learner who finished a series' first season pressed «Remind me when it starts» (permission seasonEnd), on its finish page or on Home's corner. On the day the second season opens, these learners are the ones to tell. */
      properties: { seriesId: string; surface: "finish" | "corner" };
    }
  | {
      name: "OPENER_STEP";
      category: "ENGAGEMENT";
      /** One step of the opening lesson («First Steps», the first lesson a visitor types), counts only — never what was typed: `tap` the phone's «tap to start» card was pressed, `key` the first letter was typed, `sentence` sentence `n` (1 to 5) was finished, `skipped` the «تخطّي الدرس» button was pressed while on sentence `n`, `keyboard_hint` two wrong Arabic letters in a row were typed on sentence `n` (the keyboard is still on Arabic; recorded whether or not the hint is shown to this learner), `audio_failed` the sound of a sentence could not be played by any of the existing ways (once per lesson, no `n`), `scene` the «مشهدك» card picked (`n` 1 airport, 2 work, 3 university, 4 movies). `variant` is which text was shown (short, classic or scene), `lessonId` which tier's opening lesson. Each is written at most once per visit and, for `sentence`, once per sentence, so the rows are visitors reaching a step. Where the first lesson is lost, and whether the shorter text or the button changes it. */
      properties: { step: OpenerStep; variant: OpenerVariant; lessonId: string; n?: number };
    }
  | {
      name: "WORDS_ROUND_STARTED";
      category: "ENGAGEMENT";
      /** The first word of a round of words was shown: a Word Lists practice (`list`), Today's five words (`today`) or the Review All Words queue (`review`). `count`: how many words the round asks (a practice that picks up where the learner left off asks only the words still open). A visit is counted again on a reload, and so is "Practice again". Counts only: no word, no word or lesson id, and guests are recorded too (no account). */
      properties: { source: WordsRoundSource; count: number };
    }
  | {
      name: "WORD_DROP_STARTED";
      category: "ENGAGEMENT";
      /** A round of Word Drop (the falling-words typing game, Admins only for now) began: its `mode` (easy, mid, hard, sentences), its `kind` (a free round, the daily challenge, or a friend's challenge link) and the learner's `level` (1 to 3). Counts only: no word, no name. A reload or "another round" counts again. */
      properties: { mode: string; kind: string; level: number };
    }
  | {
      name: "WORD_DROP_FINISHED";
      category: "ENGAGEMENT";
      /** A Word Drop round ended (time ran out or the lives did): the same `mode`, `kind` and `level`, plus the `score`, the `accuracy` (whole percent of letters typed right) and the number of `words` typed. Read with WORD_DROP_STARTED: how many who start finish, and how a daily or friend's round compares with a free one. */
      properties: {
        mode: string;
        kind: string;
        level: number;
        score: number;
        accuracy: number;
        words: number;
      };
    }
  | {
      name: "WORD_DROP_SHARED";
      category: "ENGAGEMENT";
      /** The end page of a Word Drop round was used to share: the result's picture (`card`) or a challenge link (`link`: copied or sent through the share sheet), after a round of this `kind`. */
      properties: { how: string; kind: string };
    }
  | {
      name: "VIDEO_STARTED";
      category: "ENGAGEMENT";
      /** A video of Video dictation («فيديو») was opened: its practice screen was shown (a visit, so a reload counts again). `sentences`: how many sentences the video asks, read on the server. Guests are recorded too (no account). Read with VIDEO_FINISHED: how many who open a video reach its end, and how long that takes. */
      properties: { videoId: string; sentences: number };
    }
  | {
      name: "VIDEO_FINISHED";
      category: "ENGAGEMENT";
      /** A video's finish screen was reached, every time (a repeat too, unlike `video_finishes`, which keeps one row per learner and video and only for signed-in learners): `accuracy` is the share of letters typed right, 0–1, as the finish screen shows it. Guests are recorded too. */
      properties: { videoId: string; sentences: number; accuracy: number };
    }
  | {
      name: "WORDS_ROUND_FINISHED";
      category: "ENGAGEMENT";
      /** A round of words ran to its end (every word landed): of `count` words, `clean` were typed right on the first go with no help, `assisted` right after one hint, `missed` wrong (or given up on) on the first go; count = clean + assisted + missed. A learner who leaves halfway writes only the start, so finished over started is the share who stay to the end, and (clean + assisted) over count is the first-go accuracy. */
      properties: {
        source: WordsRoundSource;
        count: number;
        clean: number;
        assisted: number;
        missed: number;
      };
    }
  | {
      name: "VIDEO_DEVICE_REPORT";
      category: "ENGAGEMENT";
      /** How the stops of a «فيديو» lesson landed on this device (see DeviceReport): per stop, where it was asked for, what the page read, where the video came to rest, how long the player took to pause, and how stale its estimate of the time got; how long it took to say "playing"; the length it reported for the video; taps needed to go on. Sent by every Apple browser (where a late stop is reported), by an Admin's device and by one visit in ten of the others, at the 3rd, 6th and 10th stop and at the end. Numbers only, plus the browser's user-agent text cut to 200 characters. Temporary, to find why a stop is late on an iPad: read it, fix the cause, then remove it. */
      properties: DeviceReport;
    }
  | {
      name: "PHONE_SPEED";
      category: "ENGAGEMENT";
      /** How quickly an Admin's own phone opened each page and what it waited for (see lib/phone-visual/speed-report.ts): times, sizes, page paths and the browser's name. Only from a phone an Admin is signed in on, and from an ordinary account opened in that same browser within three days. Temporary, to find why the Admin account is slower there: read it, fix the cause, then remove it. */
      properties: SpeedReport;
    };

export type AnalyticsEventName = AnalyticsEvent["name"];

/** The one integration point for "a lesson/story/conversation was opened" — picks the right event name for the mode. */
export function startedEvent(mode: LearningMode, lessonId: string, level: number): AnalyticsEvent {
  const properties: LessonProperties = { lessonId, mode, level };
  if (mode === "stories") return { name: "STORY_STARTED", category: "LEARNING", properties };
  if (mode === "conversation") {
    return { name: "CONVERSATION_STARTED", category: "LEARNING", properties };
  }
  return { name: "LESSON_STARTED", category: "LEARNING", properties };
}

/** The one integration point for "a lesson/story/conversation was completed" — picks the right event name for the mode. */
export function completedEvent(
  mode: LearningMode,
  lessonId: string,
  level: number,
  accuracy: number,
): AnalyticsEvent {
  const properties: LessonCompletionProperties = { lessonId, mode, level, accuracy };
  if (mode === "stories") return { name: "STORY_COMPLETED", category: "LEARNING", properties };
  if (mode === "conversation") {
    return { name: "CONVERSATION_COMPLETED", category: "LEARNING", properties };
  }
  return { name: "LESSON_COMPLETED", category: "LEARNING", properties };
}
