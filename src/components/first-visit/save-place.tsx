"use client";

import { useEffect, useRef, useState } from "react";

import { GoogleIcon } from "@/components/auth/google-icon";
import { detectInAppBrowser } from "@/lib/analytics/attribution";
import { FIVE_WORDS, VISIT, type FirstStory } from "@/lib/first-visit/content";
import { reminderChoices, writeReminder } from "@/lib/first-visit/saved";
import { waitForLocaleCookie } from "@/lib/i18n/browser-locale";
import type { Tier } from "@/lib/level-test/engine";
import { fiveLevel } from "@/lib/level-test/levels";
import { OPENING_LESSON_ID } from "@/lib/progress/starting-level";
import { signInWithGoogle } from "@/lib/supabase/auth-actions";
import { cn } from "@/lib/utils";

import { FiveStairs } from "./drawings";
import { report } from "./parts";
import { keyTap, playClip, stopClip, wake } from "./sound";
import styles from "./first-visit.module.css";

/** A step of the five is a word heard on the way: three of them have their recording. */
const CLIPS = ["open", "listen", "step", "write", "remember"] as const;

/**
 * The end of the first visit: the five words, tomorrow's reminder (kept in this browser until there is an
 * account to put it on), and an account, or not now. Every way out opens the site as it always is.
 */
export function SavePlace({ story, tier }: { story: FirstStory; tier: Tier }) {
  const [choices] = useState(() => reminderChoices(new Date()));
  const [reminder, setReminder] = useState<"now" | "evening" | "no">("now");
  const [leaving, setLeaving] = useState(false);
  const google = useRef<HTMLFormElement>(null);

  useEffect(() => {
    void report("save");
    return stopClip;
  }, []);

  async function leave(go: () => void, withAccount: boolean) {
    if (leaving) return;
    setLeaving(true);
    const at = choices.find((one) => one.id === reminder)?.at;
    writeReminder(
      window.localStorage,
      at && withAccount
        ? {
            remindAt: at.toISOString(),
            lessonId: OPENING_LESSON_ID[fiveLevel(tier).difficulty],
          }
        : null,
    );
    // The page after this one reads the site's language from its cookie.
    await waitForLocaleCookie();
    go();
  }
  // Google refuses its page inside Facebook's and Instagram's browsers; the sign-up page there shows how
  // to open the site outside them instead.
  const withGoogle = () =>
    void leave(() => {
      if (detectInAppBrowser(navigator.userAgent)) window.location.assign("/register");
      else google.current?.requestSubmit();
    }, true);
  const byEmail = () => void leave(() => window.location.assign("/register"), true);
  const later = () =>
    void leave(() => {
      // Counted before the page goes, but never waited for long.
      void Promise.race([
        report("entered"),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]).then(() => window.location.assign("/learn"));
    }, false);

  const pick = (id: "now" | "evening" | "no") => {
    wake();
    keyTap();
    setReminder(id);
  };
  return (
    <div className={cn(styles.screen, styles.save)}>
      <form ref={google} action={signInWithGoogle} hidden>
        <input type="hidden" name="next" value="/learn" />
      </form>
      <div className={styles.middle}>
        <FiveStairs n={5} big label={VISIT.steps(5)} />
        <h3>{VISIT.save.title}</h3>
        <div className={styles.earned}>
          {FIVE_WORDS.map(([word, meaning], i) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                wake();
                void playClip(CLIPS[i]!, word);
              }}
            >
              <b className={styles.en}>{word}</b>
              <small>{meaning}</small>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.foot}>
        <p className={styles.ask}>{VISIT.save.ask(story.name)}</p>
        <div className={styles.remind} role="radiogroup" aria-label={VISIT.save.remindLabel}>
          <span>{VISIT.save.remind}</span>
          {[...choices, { id: "no" as const, label: VISIT.save.no }].map((one) => (
            <button
              key={one.id}
              type="button"
              role="radio"
              aria-checked={reminder === one.id}
              onClick={() => pick(one.id)}
            >
              {one.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={cn(styles.button, styles.buttonWhite)}
          disabled={leaving}
          onClick={withGoogle}
        >
          <GoogleIcon className={styles.googleIcon} />
          {VISIT.save.google}
        </button>
        <div className={styles.pair}>
          <button
            type="button"
            className={cn(styles.button, styles.buttonSoft)}
            disabled={leaving}
            onClick={byEmail}
          >
            {VISIT.save.email}
          </button>
          <button type="button" className={styles.quiet} disabled={leaving} onClick={later}>
            {VISIT.save.later}
          </button>
        </div>
      </div>
    </div>
  );
}
