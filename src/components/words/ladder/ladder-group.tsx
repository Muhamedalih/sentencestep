"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { LadderRound } from "@/components/words/ladder/ladder-round";
import { LadderTopic } from "@/components/words/ladder/ladder-topic";
import { useLocale } from "@/components/providers/locale-provider";
import { WordSplit } from "@/components/words/word-split";
import { useWordProgress } from "@/hooks/use-word-progress";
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
  words,
  voiceId,
  bankFeed,
  todayISO,
  split,
  initialRound,
  initialPart,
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
}) {
  const { locale } = useLocale();
  const { isLoaded, completedWordIds, markWordComplete } = useWordProgress();
  const [view, setView] = useState<"topic" | "round" | "exam">("topic");
  const [active, setActive] = useState<RoundPlan<LadderWord> | null>(null);
  const [runKey, setRunKey] = useState(0);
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
    if (!initialPart) return planRound(words, done);
    const next = openPart(
      words.map((word) => word.id),
      done,
    );
    return next ? planPart(words, next, done) : null;
  }, [words, done, initialPart]);

  // The picked round opens once, as soon as the saved progress is known (so the "N of M" before it is true).
  const pickedOnce = useRef(false);
  useEffect(() => {
    if ((!initialRound && !initialPart) || pickedOnce.current || !isLoaded) return;
    pickedOnce.current = true;
    const picked = initialPart
      ? planPart(words, initialPart, done)
      : pickRound(words, initialRound!, done);
    if (!picked) return;
    setActive(picked);
    setRunKey((key) => key + 1);
    setView("round");
  }, [initialRound, initialPart, isLoaded, words, done]);

  const start = useCallback((next: RoundPlan<LadderWord> | null) => {
    if (!next) return;
    setActive(next);
    setRunKey((key) => key + 1);
    setView("round");
  }, []);

  /** The exam of the round just played (or again): a fresh screen each time, so it starts from its first word. */
  const exam = useCallback(() => {
    setRunKey((key) => key + 1);
    setView("exam");
  }, []);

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
    start(initialPart ? planPart(words, 1, new Set()) : planRound(words, new Set()));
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
        next={plan ? { number: plan.number, firstWord: plan.words[0]!.word } : null}
        onNext={() => (plan ? start(plan) : setView("topic"))}
        onExam={exam}
        {...(initialPart
          ? {
              phoneBar: true,
              backHref: "/learn?map=words",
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
      loading={!isLoaded || Boolean((initialRound || initialPart) && !pickedOnce.current)}
      split={Boolean(split)}
      onStart={() => start(plan)}
      onAgain={again}
    />,
  );
}
