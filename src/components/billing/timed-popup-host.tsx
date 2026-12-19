"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { UpgradeModal, startUpgradeModalLoad } from "@/components/billing/upgrade-modal";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { readSkippedOpeners } from "@/hooks/use-skipped-openers";
import { LESSON_FINISHED_EVENT } from "@/lib/billing/lesson-finished";
import { afterInstallInvite } from "@/lib/install-app/entry-hold";
import type { UpgradeModalData } from "@/lib/billing/upgrade-modal-actions";
import { readProgress } from "@/lib/progress/store";

function read(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function write(key: string) {
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    // A browser that keeps nothing simply sees the pop-up on each page it opens first.
  }
}

/** Another dialog is already on screen (the upgrade pop-up, a rating): do not stack on top of it. */
function anotherDialogOpen(): boolean {
  return document.querySelector('[role="dialog"][aria-modal="true"]') !== null;
}

/**
 * A guest who has not yet finished (or skipped) their opening lesson is still in the get-started flow:
 * the pop-up must not open over it when the site opens. Read from this browser only (no request); the
 * pop-up then comes after the first finished lesson or on a later visit. A signed-in learner is past it.
 */
function guestStillInIntro(): boolean {
  try {
    if (readSkippedOpeners().length > 0) return false;
    return readProgress().completions.length === 0;
  } catch {
    return false;
  }
}

/**
 * A centred pop-up (the Black Friday one, the subscribe reminder) that opens when the site is opened
 * (once per visit) and a moment after any lesson, story, passage, video, word list or book chapter is
 * finished (see announceLessonFinished). The server action that fills it says no to a learner who
 * already has Premium (or when the pop-up is not for this visitor); that answer is remembered for the
 * visit, so a subscriber makes one small read per visit and sees nothing. The answer is waited for
 * BEFORE anything is drawn: nobody pressed a button here, so there is no press to answer at once, and
 * opening first made the page dim and clear again in front of every subscriber.
 */
export function TimedPopupHost({
  request,
  shownKey: shownBase,
  noneKey: noneBase,
}: {
  request: UpgradeModalRequest;
  /** Set once the pop-up has opened in this tab, so it opens once per visit (plus after every finished lesson). */
  shownKey: string;
  /** Set when the server says the pop-up is not for this visitor: no more reads this visit. */
  noneKey: string;
}) {
  const userId = useAuthUserId();
  // Remembered per account: a «not for you» said to a subscriber (or an admin) must not silence the
  // pop-up for a free account signed in later in the same tab or installed app, whose visit can last days.
  const account = userId ?? "guest";
  const shownKey = `${shownBase}:${account}`;
  const noneKey = `${noneBase}:${account}`;
  const [opened, setOpened] = useState<Promise<UpgradeModalData | null> | null>(null);
  const openRef = useRef(false);
  openRef.current = opened !== null;
  const askingRef = useRef(false);
  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const close = useCallback(() => setOpened(null), []);

  const open = useCallback(async () => {
    if (openRef.current || askingRef.current || read(noneKey)) return;
    if (anotherDialogOpen()) return;
    askingRef.current = true;
    try {
      const data = startUpgradeModalLoad(request);
      const result = await data;
      if (!result) {
        write(noneKey);
        return;
      }
      // Asked again: the learner may have opened something else, or left, while the answer was on its way.
      if (!mountedRef.current || anotherDialogOpen()) return;
      write(shownKey);
      setOpened(data);
    } catch {
      // No answer (offline, a failed read): nothing was drawn, so there is nothing to undo.
    } finally {
      askingRef.current = false;
    }
  }, [request, shownKey, noneKey]);

  useEffect(() => {
    const timers: number[] = [];
    const stops: (() => void)[] = [];
    // On site open: not while a guest is still in the intro lesson (it comes after they finish it),
    // and after the install pop-up (permission installApp) when that one opens first.
    if (!read(shownKey) && (userId || !guestStillInIntro())) {
      timers.push(
        window.setTimeout(() => {
          let held = true;
          stops.push(
            afterInstallInvite(() => timers.push(window.setTimeout(open, held ? 0 : 600))),
          );
          held = false;
        }, 900),
      );
    }
    // After a finished lesson: a moment later, so the learner first sees their own result.
    const onFinished = () => timers.push(window.setTimeout(open, 1600));
    window.addEventListener(LESSON_FINISHED_EVENT, onFinished);
    return () => {
      window.removeEventListener(LESSON_FINISHED_EVENT, onFinished);
      timers.forEach((timer) => window.clearTimeout(timer));
      stops.forEach((stop) => stop());
    };
  }, [open, userId, shownKey]);

  if (!opened) return null;
  return <UpgradeModal request={request} dataPromise={opened} onClose={close} />;
}
