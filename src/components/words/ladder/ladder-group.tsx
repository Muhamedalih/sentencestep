"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useCorePassed } from "@/components/core-1000/use-core-progress";
import { useWordsHome } from "@/components/core-1000/use-words-home";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useFeatures } from "@/components/providers/feature-provider";
import { LadderRound } from "@/components/words/ladder/ladder-round";
import { LadderTopic } from "@/components/words/ladder/ladder-topic";
import { useLocale } from "@/components/providers/locale-provider";
import { WordSplit } from "@/components/words/word-split";
import { useWordProgress } from "@/hooks/use-word-progress";
import { withCoreTwins } from "@/lib/core-1000/one-road";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { openPart, planPart } from "@/lib/word-ladder/parts";
import { pickRound, planRound } from "@/lib/word-ladder/rounds";
import type { RoundPlan } from "@/lib/word-ladder/rounds";
import type { LadderWord } from "@/lib/word-ladder/types";

/**
 * Word Lists as rounds of four words (the wordLadder permission): the topic's own screen, the round
 * the learner plays from it and the exam after a round. The words a round asks are the topic's words
 * not finished yet, in the topic's order, so the old Practice's finished words count and a word that
 * missed comes round again. Finished words are the learner's own Word Lists progress (signed in or a
 * guest's, the same as the old Practice), plus the ones typed right in this visit, which are known at
 * once without waiting for the server's answer.
 */
export function LadderGroup({
  group,
  words: allWords,
  voiceId,
  bankFeed,
  todayISO,
  split,
  initialRound,
  initialPart,
  station = false,
}: {
  group: { id: string; title: string; supportTitle?: string; level: number };
  words: LadderWord[];
  voiceId: string | null;
  bankFeed: boolean;
  todayISO: string;
  /** The picture beside the words (permission wordsSplit): the topic's picture, or absent for the screens as they were. */
  split?: { coverUrl: string | null };
  /** The round picked on the topic's word page (?round=N): it opens once the learner's progress is read. */
  initialRound?: number;
  /**
   * The part tapped on the phone's words map (?part=N, permission phoneTwoMaps): the visit is then made
   * of the topic's parts of five words instead of rounds of four, and leads back to that map.
   */
  initialPart?: number;
  /**
   * A station of the words road (?station=1, permission wordsOneRoad): only the topic's words not known
   * yet (from it or from «الأساس») are played, in parts of four, and the visit leads back to the map.
   */
  station?: boolean;
}) {
  const { locale } = useLocale();
  const { rollouts } = useFeatures();
  const road = useWordsHome();
  // One road (permission wordsOneRoad): a word known in «الأساس» counts in its topics too.
  const oneRoad = rollouts.wordsOneRoad && rollouts.core1000;
  const corePassed = useCorePassed();
  const wordsRoad = useWordsRoad();
  const progress = useWordProgress();
  const markWordComplete = progress.markWordComplete;
  const isLoaded = progress.isLoaded && (!oneRoad || corePassed !== null);
  const completedWordIds = useMemo(
    () =>
      oneRoad
        ? withCoreTwins(progress.completedWordIds, corePassed ?? 0, wordsRoad)
        : progress.completedWordIds,
    [oneRoad, progress.completedWordIds, corePassed, wordsRoad],
  );
  // A station's words are fixed when the visit starts: the ones not known then.
  const [stationWords, setStationWords] = useState<LadderWord[] | null>(null);
  useEffect(() => {
    if (!station || !isLoaded || stationWords) return;
    const known = new Set(completedWordIds);
    const left = allWords.filter((word) => !known.has(word.id));
    setStationWords(left.length > 0 ? left : allWords);
  }, [station, isLoaded, stationWords, completedWordIds, allWords]);
  const words = station ? (stationWords ?? allWords) : allWords;
  // A station is played in parts, from its first open one.
  const partMode = station ? 1 : initialPart;
  const [view, setView] = useState<"topic" | "round" | "exam">("topic");
  const [active, setActive] = useState<RoundPlan<LadderWord> | null>(null);
  // A finished round picked again: every word of it is known already.
  const [replay, setReplay] = useState(false);
  const [runKey, setRunKey] = useState(0);
  // Phase 1 of the words plan (permission wordsOneRoad): every answer, sent once when the round ends.
  const { note, flush } = useAttemptLog(view === "exam" ? "exam" : station ? "station" : "round");
  const [visitDone, setVisitDone] = useState<ReadonlySet<string>>(() => new Set());
  // "Start again" after a finished topic: the saved progress is set aside for this visit.
  const [fresh, setFresh] = useState(false);

  const topicIds = useMemo(() => new Set(words.map((word) => word.id)), [words]);
  const done = useMemo(() => {
    const finished = new Set<string>(visitDone);
    if (!fresh) for (const id of completedWordIds) if (topicIds.has(id)) finished.add(id);
    return finished;
  }, [completedWordIds, fresh, topicIds, visitDone]);
  const plan = useMemo(() => {
    if (!partMode) return planRound(words, done);
    const next = openPart(
      words.map((word) => word.id),
      done,
    );
    return next ? planPart(words, next, done) : null;
  }, [words, done, partMode]);

  // The picked round opens once, as soon as the saved progress is known (so the "N of M" before it is true).
  const pickedOnce = useRef(false);
  useEffect(() => {
    if ((!initialRound && !partMode) || pickedOnce.current || !isLoaded) return;
    if (station && !stationWords) return;
    pickedOnce.current = true;
    const picked = station
      ? planPart(
          words,
          openPart(
            words.map((word) => word.id),
            done,
          ) ?? 1,
          done,
        )
      : partMode
        ? planPart(words, partMode, done)
        : pickRound(words, initialRound!, done);
    if (!picked) return;
    setReplay(picked.words.every((word) => done.has(word.id)));
    setActive(picked);
    setRunKey((key) => key + 1);
    setView("round");
  }, [initialRound, partMode, station, stationWords, isLoaded, words, done]);

  const start = useCallback((next: RoundPlan<LadderWord> | null) => {
    if (!next) return;
    setReplay(false);
    setActive(next);
    setRunKey((key) => key + 1);
    setView("round");
  }, []);

  /** The exam of the round just played (or again): a fresh screen each time, so it starts from its first word. */
  const exam = useCallback(() => {
    flush();
    setRunKey((key) => key + 1);
    setView("exam");
  }, [flush]);

  const complete = useCallback(
    (wordId: string) => {
      markWordComplete(group.id, wordId);
      setVisitDone((previous) => new Set(previous).add(wordId));
    },
    [group.id, markWordComplete],
  );

  function again() {
    setFresh(true);
    setVisitDone(new Set());
    start(partMode ? planPart(words, 1, new Set()) : planRound(words, new Set()));
  }

  // With the picture beside the words every screen of the visit (the topic, a round, its exam) sits in
  // the same frame, so the picture stays mounted while the words part changes.
  const frame = (screen: ReactNode) =>
    split ? (
      <WordSplit
        topic={{
          title: group.title,
          supportTitle: group.supportTitle,
          level: group.level,
          coverUrl: split.coverUrl,
        }}
      >
        {screen}
      </WordSplit>
    ) : (
      screen
    );

  if ((view === "round" || view === "exam") && active) {
    return frame(
      <LadderRound
        key={`${view}:${runKey}`}
        mode={view}
        words={active.words}
        number={active.number}
        done={active.done}
        total={active.total}
        group={group}
        voiceId={voiceId}
        bankFeed={bankFeed}
        todayISO={todayISO}
        onWordComplete={complete}
        next={
          plan
            ? {
                number: plan.number,
                firstWord: plan.words[0]!.word,
                count: () => plan.words.length,
              }
            : null
        }
        repeat={replay}
        onAnswer={note}
        onNext={() => {
          flush();
          if (plan) start(plan);
          else setView("topic");
        }}
        onExam={exam}
        {...(partMode
          ? {
              backHref: road,
              roundLabel: homeMapsStrings(locale).part(active.number),
            }
          : {})}
      />,
    );
  }

  return frame(
    <LadderTopic
      group={group}
      plan={plan}
      words={words}
      loading={!isLoaded || Boolean((initialRound || partMode) && !pickedOnce.current)}
      split={Boolean(split)}
      onStart={() => start(plan)}
      onAgain={again}
    />,
  );
}
