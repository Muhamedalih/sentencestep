"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { UpgradeModal, startUpgradeModalLoad } from "@/components/billing/upgrade-modal";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { guestStillInIntro } from "@/lib/billing/guest-intro";
import {
  LESSON_FINISHED_EVENT,
  SUBSCRIBE_PAGE_EVENT,
  setSubscribePageComing,
} from "@/lib/billing/lesson-finished";
import type { FinishedDetail, SubscribePageAsk, WordsResult } from "@/lib/billing/lesson-finished";
import {
  afterPopupShown,
  isLookingAround,
  popupMayShow,
  popupToday,
  readPopupDay,
  watchFinish,
  wordsPageMayShow,
} from "@/lib/billing/popup-schedule";
import type { FinishWatch, PopupMoment } from "@/lib/billing/popup-schedule";
import { recordSubscribePageView } from "@/lib/billing/upgrade-modal-actions";
import type { UpgradeModalData } from "@/lib/billing/upgrade-modal-data";
import { afterInstallInvite } from "@/lib/install-app/entry-hold";
import { streakFlameOnScreen } from "@/lib/streak-flame/signal";

const DAY_KEY = "ss-subscribe-popup-day";
const NONE_KEY = "ss-subscribe-popup-none";
/** How often the screen is looked at while the pop-up waits for the finish page. */
const LOOK_MS = 200;
/** «Continue» after a word round waits this long at most for the subscribe page's figures, then goes on without it. */
const PAGE_WAIT_MS = 1200;

const requestFor = (moment: PopupMoment, result: WordsResult | null): UpgradeModalRequest => ({
  search: "?src=subscribe_reminder",
  next: null,
  title: null,
  fallbackHref: null,
  variant: "subscribeReminder",
  popup: { moment, result },
});

/** The page after a lesson, a story, a text, a video or a round (GlowFinish) says it is a dialog too: the pop-up opens over it. */
const finishPage = () => document.querySelector(".gf");

/** Any other window on the screen (a rating, the upgrade pop-up): the pop-up never stacks on it. */
function otherDialogOpen(): boolean {
  return Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"]')).some(
    (dialog) => !dialog.classList.contains("gf"),
  );
}

function today(account: string) {
  const date = popupToday(new Date());
  try {
    return readPopupDay(window.localStorage.getItem(`${DAY_KEY}:${account}`), date);
  } catch {
    return readPopupDay(null, date);
  }
}

function saidNotForThem(account: string): boolean {
  try {
    return window.sessionStorage.getItem(`${NONE_KEY}:${account}`) === "1";
  } catch {
    return false;
  }
}

function remember(storage: "localStorage" | "sessionStorage", key: string, value: string): boolean {
  try {
    window[storage].setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * When the redesigned subscribe pop-up opens (permission subscribePopupV2; the rules are in
 * popup-schedule.ts): the first opening of the site that day, after every word round, once a day after
 * anything else that was finished, three times a day at most, and never in the middle of a lesson.
 * After a finish it waits until the finish page's own motion is over, and lets go when the learner has
 * already moved on. A word round on the quiet stage (permission wordActs) waits for its «Continue» instead:
 * the offer is then a page of its own, and closing it goes on to the next lesson. The server is asked only when the pop-up is about to open; a subscriber is told
 * «not for you» once per visit and never sees anything.
 */
export function SubscribePopupV2Host() {
  const userId = useAuthUserId();
  const account = userId ?? "guest";
  const path = usePathname();
  const [opened, setOpened] = useState<{
    request: UpgradeModalRequest;
    data: Promise<UpgradeModalData | null>;
    /** Goes on to the next lesson when the page is closed. */
    then?: () => void;
  } | null>(null);
  // Set the moment the pop-up is about to open, so two moments can never ask or open together.
  const busy = useRef(false);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const then = useRef<(() => void) | undefined>(undefined);
  then.current = opened?.then;
  const close = useCallback(() => {
    const goOn = then.current;
    busy.current = false;
    setOpened(null);
    goOn?.();
  }, []);

  /** `stillThere`: whether the place it was meant for is still on the screen, asked again once the server has answered. */
  const open = useCallback(
    async (moment: PopupMoment, result: WordsResult | null, stillThere: () => boolean) => {
      if (busy.current || saidNotForThem(account) || !popupMayShow(today(account), moment)) return;
      busy.current = true;
      let shown = false;
      try {
        const request = requestFor(moment, result);
        const data = startUpgradeModalLoad(request);
        const answer = await data;
        if (!answer) {
          remember("sessionStorage", `${NONE_KEY}:${account}`, "1");
          return;
        }
        if (!mounted.current || streakFlameOnScreen() || otherDialogOpen() || !stillThere()) return;
        shown = true;
        remember(
          "localStorage",
          `${DAY_KEY}:${account}`,
          JSON.stringify(afterPopupShown(today(account), moment)),
        );
        setOpened({ request, data });
      } catch {
        // No answer (offline, a failed read): nothing was drawn, so there is nothing to undo.
      } finally {
        if (!shown) busy.current = false;
      }
    },
    [account],
  );

  // The site is opened, or a page is reached (or the installed app comes back) on a day without it yet.
  useEffect(() => {
    if (!isLookingAround(path)) return;
    const timers: number[] = [];
    const stops: (() => void)[] = [];
    const arrive = () => {
      if (document.visibilityState === "hidden") return;
      if (saidNotForThem(account) || !popupMayShow(today(account), "open")) return;
      if (!userId && guestStillInIntro()) return;
      const go = () => {
        if (!otherDialogOpen() && !finishPage()) void open("open", null, () => !finishPage());
      };
      timers.push(
        window.setTimeout(() => {
          // After the install pop-up (permission installApp) when that one opens first.
          let held = true;
          stops.push(afterInstallInvite(() => timers.push(window.setTimeout(go, held ? 0 : 600))));
          held = false;
        }, 900),
      );
    };
    arrive();
    document.addEventListener("visibilitychange", arrive);
    return () => {
      document.removeEventListener("visibilitychange", arrive);
      timers.forEach((timer) => window.clearTimeout(timer));
      stops.forEach((stop) => stop());
    };
  }, [path, account, userId, open]);

  // Something was finished: the screen is watched until the result has been seen.
  useEffect(() => {
    let looking: number | undefined;
    const stop = () => window.clearInterval(looking);
    const onFinished = (event: Event) => {
      stop();
      const detail = (event as CustomEvent<FinishedDetail | null>).detail;
      if (detail?.kind === "words" && detail.waits) return;
      const moment: PopupMoment = detail?.kind === "words" ? "words" : "lesson";
      const result = detail?.kind === "words" ? detail.result : null;
      if (!popupMayShow(today(account), moment)) return;
      let watch: FinishWatch = { since: Date.now(), page: false };
      const start = window.location.pathname;
      looking = window.setInterval(() => {
        const look = watchFinish(watch, {
          now: Date.now(),
          flame: streakFlameOnScreen(),
          page: finishPage() !== null,
          otherDialog: otherDialogOpen(),
        });
        watch = look.watch;
        const left = window.location.pathname !== start;
        if (look.next === "wait" && !left) return;
        stop();
        if (look.next === "open" && !left) {
          const seen = finishPage();
          void open(moment, result, () =>
            seen ? seen.isConnected : window.location.pathname === start,
          );
        }
      }, LOOK_MS);
    };
    window.addEventListener(LESSON_FINISHED_EVENT, onFinished);
    return () => {
      window.removeEventListener(LESSON_FINISHED_EVENT, onFinished);
      stop();
    };
  }, [account, open]);

  // A word round on the quiet stage: its figures are read while its page is on screen, and the offer is a
  // page of its own once «Continue» is pressed.
  useEffect(() => {
    let ahead: Promise<UpgradeModalData | null> | null = null;
    const read = (result: WordsResult | null) => {
      void import("@/components/word-acts/stage-subscribe").catch(() => undefined);
      const data = startUpgradeModalLoad(requestFor("words", result), true);
      data.catch(() => undefined);
      return data;
    };
    const wanted = (topicDone: boolean) =>
      !saidNotForThem(account) && wordsPageMayShow(today(account), topicDone);
    const onFinished = (event: Event) => {
      const detail = (event as CustomEvent<FinishedDetail | null>).detail;
      if (detail?.kind !== "words" || !detail.waits) return;
      const data = wanted(detail.waits.topicDone) ? read(detail.result) : null;
      ahead = data;
      setSubscribePageComing(data !== null);
      // Not for them after all (a subscriber), or it cannot be read.
      const off = () => {
        if (ahead === data) setSubscribePageComing(false);
      };
      data?.then((figures) => figures ?? off(), off);
    };
    const onAsk = (event: Event) => {
      setSubscribePageComing(false);
      const ask = (event as CustomEvent<SubscribePageAsk>).detail;
      const { result, waits } = ask.finished;
      if (ask.taken || busy.current || otherDialogOpen() || !wanted(waits?.topicDone ?? false))
        return;
      ask.taken = true;
      busy.current = true;
      const late = new Promise<"late">((done) => window.setTimeout(done, PAGE_WAIT_MS, "late"));
      void Promise.race([ahead ?? read(result), late])
        .catch(() => "late" as const)
        .then((answer) => {
          if (answer && answer !== "late" && mounted.current) {
            remember(
              "localStorage",
              `${DAY_KEY}:${account}`,
              JSON.stringify(afterPopupShown(today(account), "words")),
            );
            void recordSubscribePageView().catch(() => undefined);
            setOpened({
              request: { ...requestFor("words", result), page: true },
              data: Promise.resolve(answer),
              then: () => ask.go(true),
            });
            return;
          }
          if (!answer) remember("sessionStorage", `${NONE_KEY}:${account}`, "1");
          busy.current = false;
          ask.go(false);
        });
    };
    window.addEventListener(LESSON_FINISHED_EVENT, onFinished);
    window.addEventListener(SUBSCRIBE_PAGE_EVENT, onAsk);
    return () => {
      setSubscribePageComing(false);
      window.removeEventListener(LESSON_FINISHED_EVENT, onFinished);
      window.removeEventListener(SUBSCRIBE_PAGE_EVENT, onAsk);
    };
  }, [account]);

  if (!opened) return null;
  return <UpgradeModal request={opened.request} dataPromise={opened.data} onClose={close} />;
}
