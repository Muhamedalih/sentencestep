"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { MapIcon } from "@/components/home-maps/icons";
import { useAccountCoreFree, useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { giveFreeStartAction } from "@/lib/core-1000/actions";
import { CORE_FREE_STAGES, knownCoreWords, setHref, type CoreSet } from "@/lib/core-1000/model";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

import { useCoreMeanings } from "./use-core-meanings";
import { useFreeStrings } from "./use-road-strings";
import { useWordsRoad } from "./use-words-road";
import styles from "./core.module.css";

/** What the server answered in this tab for a place on the road: a page opened again does not ask again. */
const answered = new Map<string, number>();

export interface FreeStart {
  /** The stage whose first set is free for this learner; null: none given yet. */
  stage: number | null;
  /** The words of that set are all known. */
  done: boolean;
}

/**
 * The free first station of a learner who has not paid (permission wordsFreeStart): which stage it is
 * in, asked for by itself once the learner stands in a Premium stage. Undefined while it does not
 * concern them (paid, or the permission is closed): everything then stays as it was.
 */
export function useFreeStart({
  isPremiumUser,
  isLoaded,
  stageN,
  passed,
  known,
  completed,
}: {
  isPremiumUser: boolean;
  isLoaded: boolean;
  /** The learner's stage now (one past the last when every word is known). */
  stageN: number;
  passed: number;
  known: ReadonlySet<string>;
  /** The words finished, with none counted by a test. */
  completed: ReadonlySet<string>;
}): { free: FreeStart | undefined; start: (passed: number) => Promise<void> } {
  const { rollouts } = useFeatures();
  const wordsRoad = useWordsRoad();
  const open = rollouts.wordsFreeStart && !isPremiumUser && !wordsRoad.german;
  /** Permissions levelTest and wordsJumps: the station moves with a newer result until its words are learned. */
  const follows = rollouts.levelTest || rollouts.wordsJumps;
  const userId = useAuthUserId();
  const quiet = useQuietCalls();
  const account = useAccountCoreFree();
  const [given, setGiven] = useState<number | null>(null);
  const router = useRouter();
  const askedFor = useRef<number | null>(null);
  const stage = given ?? account;

  const words = stage === null ? [] : (wordsRoad.stages[stage - 1]?.parts[0]?.sets[0]?.words ?? []);
  // A stage the test counted later is not a station that was learned.
  const learned = useMemo(
    () => (follows ? knownCoreWords(completed, 0, wordsRoad) : known),
    [follows, completed, known, wordsRoad],
  );
  const done = words.length > 0 && words.every((word) => learned.has(word.id));
  const settled = stage !== null && (!follows || done || stage === stageN);

  useEffect(() => {
    if (!open || !userId || !isLoaded || settled) return;
    if (stageN <= CORE_FREE_STAGES || stageN > wordsRoad.last) return;
    if (askedFor.current === stageN) return;
    askedFor.current = stageN;
    const key = `${userId}:${stageN}:${passed}`;
    const before = answered.get(key);
    if (before !== undefined) {
      setGiven(before);
      return;
    }
    void (quiet ? quietCall("freeStart", passed) : giveFreeStartAction(passed))
      .then((n) => {
        if (n === null) return;
        answered.set(key, n);
        setGiven(n);
      })
      .catch(() => undefined);
  }, [open, userId, quiet, isLoaded, settled, stageN, passed, wordsRoad]);

  /** Straight from the level check into the free station. */
  const start = useCallback(
    async (nowPassed: number) => {
      askedFor.current = Math.min(wordsRoad.last, nowPassed + 1);
      const n = await giveFreeStartAction(nowPassed).catch(() => null);
      if (n === null) return;
      setGiven(n);
      const first = wordsRoad.stages[n - 1]?.parts[0]?.sets[0];
      if (first) router.push(setHref(first));
    },
    [router, wordsRoad],
  );

  if (!open) return { free: undefined, start };
  return { free: { stage, done }, start };
}

/** On the level check's result: the station that is free, with its five words. */
export function FreeStartBox({ stage }: { stage: number }) {
  const f = useFreeStrings();
  const { stages } = useWordsRoad();
  return (
    <div className={styles.freeBox}>
      <b>{f.boxTitle}</b>
      <small>{f.boxNote}</small>
      <div dir="ltr">
        {stages[stage - 1]?.parts[0]?.sets[0]?.words.map((word) => (
          <span key={word.id}>{word.word}</span>
        ))}
      </div>
    </div>
  );
}

/** The page after the free station: its words, what is left of the stage, and Premium. */
export function FreeStartEnd({
  words,
  stage,
  left,
  next,
  backHref,
}: {
  words: readonly { id: string; word: string; ar: string }[];
  stage: number;
  left: number;
  next: CoreSet | null;
  backHref: string;
}) {
  const { locale } = useLocale();
  const f = useFreeStrings();
  const ar = locale === "ar";
  const { ready, meaningOf, dir } = useCoreMeanings();
  return (
    <div className={`${styles.root} ${styles.freeEnd}`} dir={ar ? "rtl" : "ltr"}>
      <span className={styles.freeOk}>
        <MapIcon name="check" size={28} />
      </span>
      <h2>{f.learned(words.length)}</h2>
      <div className={styles.freeWords}>
        {words.map((word) => (
          <div key={word.id} dir="ltr">
            <i aria-hidden="true">✓</i>
            <b>{word.word}</b>
            {ready && <span dir={dir}>{meaningOf(word)}</span>}
          </div>
        ))}
      </div>
      {next && left > 0 && (
        <div className={styles.freeInfo}>
          {f.left(left, stage)} {next.words.map((word) => word.word).join(ar ? "، " : ", ")}.
        </div>
      )}
      <Link href="/upgrade" prefetch={false} className={styles.btn} data-tone="p">
        {f.unlock}
      </Link>
      <Link href={backHref} prefetch={false} className={styles.btn} data-tone="o">
        {f.road}
      </Link>
    </div>
  );
}

/** Admins only: look at the road as someone who has not paid, and stop. */
export function FreeViewSwitch({ on, to }: { on: boolean; to: "words" | "core" | "desk" }) {
  const { locale } = useLocale();
  const f = useFreeStrings();
  return (
    <div className={styles.freeView} dir={locale === "ar" ? "rtl" : "ltr"}>
      {on && <span>{f.viewOn}</span>}
      {/* A plain link: the whole page is asked for again with the new view. */}
      <a href={`/api/hybrid-learner-view?to=${to}&on=${on ? 0 : 1}`}>
        {on ? f.viewEnd : f.viewStart}
      </a>
    </div>
  );
}
