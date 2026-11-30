"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { UpgradeModal, startUpgradeModalLoad } from "@/components/billing/upgrade-modal";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { readSkippedOpeners } from "@/hooks/use-skipped-openers";
import { LESSON_FINISHED_EVENT } from "@/lib/billing/lesson-finished";
import type { UpgradeModalData } from "@/lib/billing/upgrade-modal-actions";
import { readProgress } from "@/lib/progress/store";

const REQUEST: UpgradeModalRequest = {
  search: "?src=black_friday",
  next: null,
  title: null,
  fallbackHref: null,
  variant: "blackFriday",
};

/** Set once the pop-up has opened in this tab, so it opens once per visit (plus after every finished lesson). */
const SHOWN_KEY = "ss-black-friday-shown";
/** Set when the server says the pop-up is not for this visitor (Premium already, or the sale is over): no more reads this visit. */
const NONE_KEY = "ss-black-friday-none";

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

/**
 * A guest who has not yet finished (or skipped) their opening lesson is still in the get-started flow:
 * the sale must not open over it when the site opens. Read from this browser only (no request); the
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
 * The Black Friday pop-up (permission blackFriday): opens in the middle of the screen when the site is
 * opened (once per visit) and a moment after any lesson, story, passage, video, word list or book
 * chapter is finished (see announceLessonFinished). Mounted only while the sale runs and the
 * permission reaches the visitor, so it costs nothing otherwise. The server action that fills it says
 * no to a learner who already has Premium; that answer is remembered for the visit, so a subscriber
 * makes one small read per visit and sees nothing.
 */
export function BlackFridayHost() {
  const userId = useAuthUserId();
  const [opened, setOpened] = useState<Promise<UpgradeModalData | null> | null>(null);
  const openRef = useRef(false);
  openRef.current = opened !== null;
  const close = useCallback(() => setOpened(null), []);

  const open = useCallback(() => {
    if (openRef.current || read(NONE_KEY)) return;
    // Another dialog is already on screen (the upgrade pop-up, a rating): do not stack on top of it.
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    write(SHOWN_KEY);
    const data = startUpgradeModalLoad(REQUEST).then((result) => {
      if (!result) write(NONE_KEY);
      return result;
    });
    setOpened(data);
  }, []);

  useEffect(() => {
    const timers: number[] = [];
    // On site open: not while a guest is still in the intro lesson (it comes after they finish it).
    if (!read(SHOWN_KEY) && (userId || !guestStillInIntro())) {
      timers.push(window.setTimeout(open, 900));
    }
    // After a finished lesson: a moment later, so the learner first sees their own result.
    const onFinished = () => timers.push(window.setTimeout(open, 1600));
    window.addEventListener(LESSON_FINISHED_EVENT, onFinished);
    return () => {
      window.removeEventListener(LESSON_FINISHED_EVENT, onFinished);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [open, userId]);

  if (!opened) return null;
  return <UpgradeModal request={REQUEST} dataPromise={opened} onClose={close} />;
}
