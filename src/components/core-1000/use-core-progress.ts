"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";

import {
  useAccountCoreLevel,
  useAccountLevel,
  useAccountRoad,
  useAuthUserId,
} from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { useWordProgress } from "@/hooks/use-word-progress";
import { saveCoreLevelAction } from "@/lib/core-1000/actions";
import {
  claimCoreLocal,
  readCoreLocal,
  writeCoreLocal,
  type CoreLocal,
} from "@/lib/core-1000/local";
import { keptNow } from "@/lib/core-1000/kept-stages";
import { knownCoreWords, roadFor, type WordsRoad } from "@/lib/core-1000/model";
import type { SavedTest } from "@/lib/level-test/saved";
import { readProgress } from "@/lib/progress/store";
import { quietCall } from "@/lib/quiet-calls/quiet-call";
import { finishedStage, placeOf, studiedByStage, type SavedRoad } from "@/lib/road-jump/place";
import { roadSeenAction, settleRoadAction } from "@/lib/road-jump/settle-action";

import { keepHere } from "./kept-here";
import { useWordsRoad } from "./use-words-road";

const localOf = (userId: string | null, accountLevel: number | null) =>
  userId ? claimCoreLocal(userId, accountLevel) : readCoreLocal(null);

const NO_LOCAL: CoreLocal = {
  passed: 0,
  offered: false,
  celebrated: [],
  offeredRoad: false,
  offeredTest: false,
  road: null,
  failed: null,
};

/** Accounts whose result kept here was sent to the account in this tab. */
const sent = new Set<string>();
/** Results saved in this tab, for what opens before the sign-in token carries them. */
const savedHere = new Map<string, number>();
/** The same for the learner's place on the road (permission wordsJumps), and the asking for it: once each. */
const roadHere = new Map<string, SavedRoad>();
const asked = new Map<string, ReturnType<typeof settleRoadAction>>();

function askPlace(userId: string, level: number | null, here: CoreLocal, quiet: boolean) {
  const key = `${userId}:${level ?? "-"}`;
  let found = asked.get(key);
  if (!found) {
    // A server that does not answer never keeps the learner from their road: it is asked again next time.
    const slow = new Promise<null>((done) => window.setTimeout(() => done(null), 8000));
    const given = [
      here.passed,
      here.road === null && here.offeredTest,
      (here.road ?? readCoreLocal(null).road)?.kept ?? null,
    ] as const;
    const asking = quiet ? quietCall("settleRoad", ...given) : settleRoadAction(...given);
    found = Promise.race([asking, slow]).catch(() => null);
    asked.set(key, found);
  }
  return found;
}

/** Finishes shown for stages that are back on the road are shown again when they are really finished. */
function celebratedAt(
  passed: number,
  was: readonly number[],
  completed: ReadonlySet<string>,
  wordsRoad: WordsRoad,
) {
  const counted = knownCoreWords(completed, passed, wordsRoad);
  const stages = Array.from({ length: passed }, (_, i) => i + 1);
  return [
    ...new Set([
      ...was.filter((n) => n <= passed || finishedStage(n, counted, completed, wordsRoad)),
      ...stages,
    ]),
  ];
}

/**
 * The «الأساس» stages the level check counted for the learner (0: none or not taken): on a signed-in
 * learner's account, else in this browser. Null until the browser's copy is read.
 */
export function useCorePassed(): number | null {
  const accountLevel = useAccountCoreLevel();
  const userId = useAuthUserId();
  const { german } = useWordsRoad();
  const [local, setLocal] = useState<number | null>(null);
  useEffect(() => setLocal(localOf(userId, accountLevel).passed), [userId, accountLevel]);
  if (german) return 0;
  if (userId && savedHere.has(userId)) return savedHere.get(userId)!;
  if (accountLevel !== null) return accountLevel;
  return local;
}

/**
 * Where the learner stands in «الأساس» (permission core1000): their finished words (the same Word Lists
 * progress every topic uses), the level check result (on a signed-in learner's account, else in this
 * browser), what this browser remembers (the finishes shown) and the core words that makes known.
 */
export function useCoreProgress({
  fromSession = false,
  level = null,
}: {
  fromSession?: boolean;
  /** profiles.starting_level where the page read it: another one chosen since moves the learner's place. */
  level?: number | null;
} = {}) {
  const { isLoaded, completedWordIds } = useWordProgress({ fromSession });
  const userId = useAuthUserId();
  const accountLevel = useAccountCoreLevel();
  const tested = useAccountLevel().test !== null;
  // Permission wordsJumps: the place is worked out once from the level they chose (lib/road-jump/place.ts).
  const jumps = useFeatures().rollouts.wordsJumps;
  const wordsRoad = useWordsRoad();
  const accountRoad = useAccountRoad();
  const quiet = useQuietCalls();
  const [road, setRoad] = useState<SavedRoad | null>(null);
  const [placed, setPlaced] = useState(false);
  // A result saved in this visit, before the sign-in token carries it.
  const [savedNow, setSavedNow] = useState<number | null>(null);
  const [stored, setLocalState] = useState<CoreLocal | null>(null);
  // Before the first paint, both here and where the place is found: a road opened again never shows a wait.
  useLayoutEffect(() => {
    const mine = localOf(userId, accountLevel);
    setLocalState(mine);
    // Taken as a guest, or a save that failed: the account gets the result now, once.
    if (jumps || !userId || accountLevel !== null || mine.passed === 0 || sent.has(userId)) return;
    sent.add(userId);
    void (quiet ? quietCall("coreLevel", mine.passed) : saveCoreLevelAction(mine.passed)).catch(
      () => undefined,
    );
  }, [userId, accountLevel, jumps, quiet]);

  const onAccount = savedNow ?? (userId ? savedHere.get(userId) : undefined) ?? accountLevel;
  const local = useMemo<CoreLocal | null>(
    () =>
      stored && onAccount !== null
        ? {
            ...stored,
            passed: onAccount,
            offered: true,
            offeredRoad: true,
            offeredTest: stored.offeredTest || tested,
          }
        : stored,
    [stored, onAccount, tested],
  );
  const german = Boolean(wordsRoad.german);
  // On the German road only its own words count, and nothing is counted by the English level or its tests.
  const completed = useMemo(() => {
    const all = new Set(completedWordIds);
    if (!german) return all;
    return new Set(wordsRoad.words.flatMap((word) => (all.has(word.id) ? [word.id] : [])));
  }, [completedWordIds, german, wordsRoad]);
  const passed = german ? 0 : (local?.passed ?? 0);
  const known = useMemo(
    () => knownCoreWords(completed, passed, wordsRoad),
    [completed, passed, wordsRoad],
  );
  const setLocal = useCallback(
    /** `test`: the level test the change came from, kept on the account beside the result. */
    (change: Partial<CoreLocal>, test?: SavedTest) => {
      if (german) return;
      setLocalState(writeCoreLocal(userId, change));
      if (userId && change.passed !== undefined) {
        sent.add(userId);
        savedHere.set(userId, change.passed);
        setSavedNow(change.passed);
        const { passed } = change;
        void (
          quiet ? quietCall("coreLevel", passed, test) : saveCoreLevelAction(passed, test)
        ).catch(() => undefined);
      }
    },
    [userId, quiet, german],
  );

  useLayoutEffect(() => {
    if (german || !jumps || !isLoaded || !stored || placed) return;
    if (!userId) {
      const chosen = readProgress().startingLevel ?? 0;
      const own = stored.road?.looked
        ? (stored.road.kept ?? [])
        : keptNow(completed, stored.passed, stored.road?.kept);
      const guestRoad = roadFor({ wordsLongRoad: wordsRoad.long }, own);
      const place = placeOf({
        level: chosen,
        passed: stored.passed,
        tested: stored.offeredTest && !stored.road ? stored.passed : null,
        studied: studiedByStage(completed, guestRoad),
        proven: [],
        saved: stored.road,
        road: guestRoad,
      });
      if (
        stored.road?.level !== chosen ||
        stored.road.long !== guestRoad.long ||
        !stored.road.looked
      )
        setLocalState(
          writeCoreLocal(null, {
            passed: place.passed,
            road: place.road,
            celebrated: celebratedAt(place.passed, stored.celebrated, completed, guestRoad),
          }),
        );
      keepHere(null, own);
      setRoad(place.road);
      setPlaced(true);
      return;
    }
    const kept = roadHere.get(userId) ?? accountRoad;
    let live = true;
    if (
      kept &&
      kept.long === wordsRoad.long &&
      (level === null || kept.level === level) &&
      // Nobody waits for the stages they keep when there is nothing more to keep.
      (kept.looked ||
        keptNow(completed, stored.passed, kept.kept).length === (kept.kept ?? []).length)
    ) {
      setRoad(kept);
      setPlaced(true);
      // It is written on their account all the same, so what they do from now on is never taken for it.
      if (!kept.looked)
        void askPlace(userId, level, stored, quiet).then((place) => {
          if (!place) return;
          roadHere.set(userId, place.road);
          if (place.road.kept) keepHere(userId, place.road.kept);
          if (live) setRoad(place.road);
        });
      return () => {
        live = false;
      };
    }
    void askPlace(userId, level, stored, quiet).then((place) => {
      if (!live) return;
      // Null: nothing was changed, and the road stays as it is.
      if (place) {
        sent.add(userId);
        savedHere.set(userId, place.passed);
        roadHere.set(userId, place.road);
        if (place.road.kept) keepHere(userId, place.road.kept);
        const road = roadFor({ wordsLongRoad: wordsRoad.long }, place.road.kept ?? undefined);
        setLocalState(
          writeCoreLocal(userId, {
            passed: place.passed,
            offered: true,
            offeredRoad: true,
            celebrated: celebratedAt(place.passed, stored.celebrated, completed, road),
          }),
        );
        setSavedNow(place.passed);
      }
      setRoad(place?.road ?? kept ?? null);
      setPlaced(true);
    });
    return () => {
      live = false;
    };
  }, [
    jumps,
    isLoaded,
    stored,
    placed,
    userId,
    accountRoad,
    level,
    completed,
    wordsRoad,
    quiet,
    german,
  ]);

  /** The message about the new road was read, or the notice about jumping was seen: never again. */
  const seenOnRoad = useCallback(
    (what: "message" | "notice") => {
      setRoad((was) => {
        if (!was) return was;
        // What the account answered meanwhile about the stages they keep stays.
        const own = (userId ? roadHere.get(userId) : null) ?? was;
        const next = { ...own, noticed: true, message: what === "message" ? false : was.message };
        if (userId) roadHere.set(userId, next);
        else writeCoreLocal(null, { road: next });
        return next;
      });
      if (userId)
        void (quiet ? quietCall("roadSeen", what) : roadSeenAction(what)).catch(() => undefined);
    },
    [userId, quiet],
  );

  if (german)
    return { isLoaded, completed, known, local: NO_LOCAL, setLocal, road: null, seenOnRoad };
  return {
    isLoaded: isLoaded && local !== null && (!jumps || placed),
    completed,
    known,
    local: local ?? NO_LOCAL,
    setLocal,
    /** Permission wordsJumps: how the learner's place was worked out, null while it is closed. */
    road,
    seenOnRoad,
  };
}
