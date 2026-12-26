"use client";

import { useEffect, useState } from "react";

import { GoogleIcon } from "@/components/auth/google-icon";
import { FIVE_WORDS, VISIT, type FirstStory } from "@/lib/first-visit/content";
import { reminderChoices, writeFirstWordsDay, writeReminder } from "@/lib/first-visit/saved";
import { waitForLocaleCookie } from "@/lib/i18n/browser-locale";
import type { Tier } from "@/lib/level-test/engine";
import { fiveLevel } from "@/lib/level-test/levels";
import type { TargetLanguage } from "@/lib/learn-language";
import { openingLessonIdFor } from "@/lib/progress/starting-level";
import { todayLocalISODate } from "@/lib/progress/streak";
import { cn } from "@/lib/utils";

import { FiveStairs } from "./drawings";
import { useGoogleWay } from "./google-way";
import { report } from "./parts";
import { keyTap, playClip, stopClip, wake } from "./sound";
import styles from "./first-visit.module.css";

/**
 * The end of the first visit: the five words, tomorrow's reminder (kept in this browser until there is an
 * account to put it on), and an account, or not now. Whoever has one already is only shown the way on.
 * Every way out opens the site as it always is.
 */
export function SavePlace({
  story,
  tier,
  learn,
  account,
}: {
  story: FirstStory;
  tier: Tier;
  learn: TargetLanguage;
  account: boolean;
}) {
  const [choices] = useState(() => reminderChoices(new Date()));
  const [reminder, setReminder] = useState<"now" | "evening" | "no">("now");
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    void report("save");
    writeFirstWordsDay(window.localStorage, todayLocalISODate());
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
            lessonId: openingLessonIdFor(fiveLevel(tier).difficulty, learn),
          }
        : null,
    );
    // The page after this one reads the site's language from its cookie.
    await waitForLocaleCookie();
    go();
  }
  const byEmail = () => void leave(() => window.location.assign("/register"), true);
  const google = useGoogleWay({
    language: "ar",
    learn,
    tier,
    prepare: (go) => void leave(go, true),
    onEmail: byEmail,
  });
  const enter = () =>
    void leave(() => {
      // Counted before the page goes, but never waited for long.
      void Promise.race([
        report("entered"),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]).then(() => window.location.assign("/learn"));
    }, account);

  const pick = (id: "now" | "evening" | "no") => {
    wake();
    keyTap();
    setReminder(id);
  };
  return (
    <div className={cn(styles.screen, styles.save)}>
      {google.parts}
      <div className={styles.middle}>
        <FiveStairs n={5} big label={VISIT.steps(5)} />
        <h3>{VISIT.save.title}</h3>
        <div className={styles.earned}>
          {FIVE_WORDS[learn].map(({ word, meaning, clip }) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                wake();
                void playClip(clip, word, undefined, learn);
              }}
            >
              <b className={styles.en}>{word}</b>
              <small>{meaning}</small>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.foot}>
        <p className={styles.ask}>
          {account ? VISIT.save.kept(story.name) : VISIT.save.ask(story.name)}
        </p>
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
        {account ? (
          <button type="button" className={styles.button} disabled={leaving} onClick={enter}>
            {VISIT.save.go}
          </button>
        ) : (
          <>
            <button
              type="button"
              className={cn(styles.button, styles.buttonWhite)}
              disabled={leaving}
              onClick={google.start}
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
              <button type="button" className={styles.quiet} disabled={leaving} onClick={enter}>
                {VISIT.save.later}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
