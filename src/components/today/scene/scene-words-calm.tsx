"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2, X } from "lucide-react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { finishTodayWords } from "@/components/today/today-words-runner";
import { SceneStage, type SceneStageView } from "@/components/word-acts/stage-scene";
import { MatchScreen } from "@/components/words/ladder/match-screen";
import { useKeySoundMuted } from "@/hooks/use-key-sound-muted";
import { useWordsRoundTracking } from "@/hooks/use-words-round-tracking";
import { completeSessionWord } from "@/lib/features/session-completion";
import { splitAroundWord } from "@/lib/passages/text";
import type { SceneWordCard } from "@/lib/today/scene";
import { calmChoices, calmPicks, withCalmRetry, type CalmPick } from "@/lib/today/scene-calm";
import { sceneCalmStrings } from "@/lib/today/scene-calm-strings";
import { sceneStrings } from "@/lib/today/scene-strings";
import type { SessionReviewWord } from "@/lib/today/session-words";
import { playPairBell, playPairMiss } from "@/lib/words-match/bells";
import { cn } from "@/lib/utils";
import { BLANK_TOKEN } from "@/types/word-lists";

type Stage = "meet" | "pick" | "match" | "close";

/** After a pick, the line plays; with no clip (or one that never ends) the screen moves on anyway. */
const NO_LINE_MS = 1200;
const LINE_LIMIT_MS = 9000;
const AFTER_LINE_MS = 350;

/**
 * The third step of the day's scene with permission sceneWordsCalm: a calm close, all taps, no typing.
 * 1 · Each word is said and shown, and its meaning is chosen from four (the scene's other meanings);
 *     the answer turns green and the word's line from the scene appears. A first meeting, not a test:
 *     a wrong meaning is not counted, the word just comes back once at the end of this part.
 * 2 · Each word is picked into its line from four of the scene's words and the narrator's line plays.
 * 3 · All are matched with their meanings (the words rounds' matching screen).
 * Then straight on to Today's usual finish page. A word is recorded when it is matched, missed if it
 * was picked wrong in part 2 or paired wrong first.
 */
export function SceneWordsCalm({
  cards,
  reviews,
}: {
  cards: SceneWordCard[];
  reviews: SessionReviewWord[];
}) {
  const { locale, dir } = useLocale();
  const s = sceneCalmStrings(locale);
  const router = useRouter();
  // Permission sceneActs: the same three parts on the quiet stage; each screen goes on when it is asked to.
  const onStage = useFeatures().rollouts.sceneActs;
  const reducedMotion = useReducedMotion() ?? false;
  const seed = useMemo(() => cards.map((entry) => entry.word.id).join(","), [cards]);
  const ids = useMemo(() => cards.map((entry) => entry.word.id), [cards]);
  const byId = useMemo(() => new Map(cards.map((entry) => [entry.word.id, entry])), [cards]);
  const tracking = useWordsRoundTracking("today", cards.length);

  const [stage, setStage] = useState<Stage>("meet");
  const [meetIndex, setMeetIndex] = useState(0);
  const [picks, setPicks] = useState<CalmPick[]>(() => calmPicks(ids, seed));
  const [pickPosition, setPickPosition] = useState(0);
  const missedRef = useRef(new Set<string>());
  const recordedRef = useRef(new Set<string>());
  const finishedRef = useRef(false);

  // ── Sound: the word and line clips, and the soft bells of the matching screen.
  const sound = useTypingSoundSettings();
  const { muted } = useKeySoundMuted();
  const volume = sound.enabled && !muted ? sound.volume : 0;
  const { getPlayableUrl } = usePronunciationSettings();
  const playerRef = useRef<HTMLAudioElement | null>(null);
  const silence = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    player.onended = null;
    player.pause();
    playerRef.current = null;
  }, []);
  const play = useCallback(
    (url: string | null | undefined, onEnd?: () => void) => {
      silence();
      if (!url) {
        onEnd?.();
        return;
      }
      const player = new Audio(getPlayableUrl(url));
      playerRef.current = player;
      if (onEnd) player.onended = onEnd;
      player.play().catch(() => onEnd?.());
    },
    [getPlayableUrl, silence],
  );
  useEffect(() => silence, [silence]);

  // ── 1 · Hear it and choose its meaning. A wrong meaning brings the word back once, at the end.
  const [meetQueue, setMeetQueue] = useState<CalmPick[]>(() =>
    ids.map((wordId) => ({ wordId, retry: false })),
  );
  const meetItem = meetQueue[meetIndex];
  const meetCard = meetItem ? byId.get(meetItem.wordId) : undefined;
  const [meaningChosen, setMeaningChosen] = useState<string | null>(null);
  // Meanings to choose from: one word per distinct meaning, so two right answers never show.
  const meaningPool = useMemo(() => {
    const seen = new Set<string>();
    return cards
      .filter((entry) => {
        const key = entry.word.term.trim();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .map((entry) => entry.word.id);
  }, [cards]);
  const meaningChoices = useMemo(() => {
    if (!meetCard) return [];
    const term = meetCard.word.term.trim();
    const pool = meaningPool.filter((id) => byId.get(id)!.word.term.trim() !== term);
    return calmChoices(meetCard.word.id, [meetCard.word.id, ...pool], `${seed}:meet:${meetIndex}`);
  }, [meetCard, meaningPool, byId, seed, meetIndex]);

  useEffect(() => {
    if (stage === "meet" && meetCard) play(meetCard.word.audioUrl);
  }, [stage, meetCard, play]);

  const chooseMeaning = (wordId: string) => {
    if (!meetCard || !meetItem || meaningChosen) return;
    setMeaningChosen(wordId);
    const right = byId.get(wordId)?.word.term.trim() === meetCard.word.term.trim();
    if (right) {
      playPairBell(2, volume);
      try {
        navigator.vibrate?.(10);
      } catch {}
    } else {
      playPairMiss(volume);
      try {
        navigator.vibrate?.(35);
      } catch {}
      if (!meetItem.retry)
        setMeetQueue((queue) => [...queue, { wordId: meetItem.wordId, retry: true }]);
    }
    window.setTimeout(() => play(meetCard.word.audioUrl), right ? 380 : 700);
  };

  const nextMeet = () => {
    silence();
    setMeaningChosen(null);
    if (meetIndex + 1 < meetQueue.length) setMeetIndex(meetIndex + 1);
    else setStage("pick");
  };

  // ── 2 · Pick the word into its line, then hear the line.
  const pick = picks[pickPosition];
  const pickCard = pick ? byId.get(pick.wordId) : undefined;
  const [chosen, setChosen] = useState<string | null>(null);
  const movedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  useEffect(() => () => timersRef.current.forEach((timer) => window.clearTimeout(timer)), []);

  const goOnFromPick = useCallback(() => {
    if (movedRef.current) return;
    movedRef.current = true;
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
    silence();
    setChosen(null);
    setPickPosition((value) => value + 1);
  }, [silence]);

  useEffect(() => {
    if (stage === "pick" && pickPosition >= picks.length) setStage("match");
  }, [stage, pickPosition, picks.length]);

  const choose = (wordId: string) => {
    if (!pick || !pickCard || chosen) return;
    movedRef.current = false;
    setChosen(wordId);
    const right = wordId === pick.wordId;
    if (!pick.retry) tracking.note(pick.wordId, right ? "clean" : "missed");
    if (right) {
      playPairBell(2, volume);
      try {
        navigator.vibrate?.(10);
      } catch {}
    } else {
      missedRef.current.add(pick.wordId);
      playPairMiss(volume);
      try {
        navigator.vibrate?.(35);
      } catch {}
      setPicks((queue) => withCalmRetry(queue, pickPosition));
    }
    const later = (fn: () => void, ms: number) => timersRef.current.push(window.setTimeout(fn, ms));
    if (onStage) {
      later(() => play(pickCard.lineAudioUrl ?? pickCard.word.audioUrl), right ? 420 : 900);
      return;
    }
    later(
      () => {
        if (pickCard.lineAudioUrl) {
          play(pickCard.lineAudioUrl, () => later(goOnFromPick, AFTER_LINE_MS));
          later(goOnFromPick, LINE_LIMIT_MS);
        } else {
          play(pickCard.word.audioUrl);
          later(goOnFromPick, NO_LINE_MS);
        }
      },
      right ? 420 : 900,
    );
  };

  // ── 3 · Match. A word is recorded once it is matched.
  const onPair = useCallback(
    (correct: boolean, wordId: string) => {
      if (!correct) {
        missedRef.current.add(wordId);
        return;
      }
      const review = reviews.find((word) => word.id === wordId);
      if (review && !recordedRef.current.has(wordId)) {
        recordedRef.current.add(wordId);
        completeSessionWord(review, missedRef.current.has(wordId)).catch((error: unknown) => {
          console.error("[scene] completion action failed", error);
        });
      }
    },
    [reviews],
  );
  // Only words whose meanings differ can be matched; the others are recorded as they are.
  const matchWords = useMemo(() => {
    const seen = new Set<string>();
    return cards
      .map((entry) => entry.word)
      .filter((word) => {
        const key = word.term.trim();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }, [cards]);
  const canMatch = matchWords.length >= 2;
  useEffect(() => {
    if (stage !== "match") return;
    const matchable = new Set(canMatch ? matchWords.map((word) => word.id) : []);
    cards.forEach((entry) => {
      if (!matchable.has(entry.word.id)) onPair(true, entry.word.id);
    });
    if (!canMatch) setStage("close");
  }, [stage, cards, canMatch, matchWords, onPair]);

  // ── The end: straight on to Today's finish page («لحظة التوهّج», the look of every finish page),
  // which shows how many were right the first time and the words.
  // On the quiet stage the scene closes with its own page first, and goes on from its button.
  const leaveScene = useCallback(() => {
    finishTodayWords(
      { total: cards.length, clean: cards.length - missedRef.current.size },
      router,
      cards.map((entry) => ({ text: entry.word.word, meaning: entry.word.term })),
    );
  }, [cards, router]);
  useEffect(() => {
    if (stage !== "close" || finishedRef.current) return;
    finishedRef.current = true;
    tracking.finish();
    if (!onStage) leaveScene();
  }, [stage, tracking, onStage, leaveScene]);

  // ── Progress: one bar per part.
  const firsts = picks.filter((item) => !item.retry);
  const pickedFirsts = picks.slice(0, pickPosition).filter((item) => !item.retry).length;
  const progress = [
    stage === "meet" ? Math.min(meetIndex, cards.length) / cards.length : 1,
    stage === "meet" ? 0 : stage === "pick" ? pickedFirsts / Math.max(1, firsts.length) : 1,
    stage === "close" ? 1 : 0,
  ];
  const currentPhase = stage === "meet" ? 0 : stage === "pick" ? 1 : 2;

  const screenKey =
    stage === "meet"
      ? `meet:${meetIndex}`
      : stage === "pick"
        ? `pick:${pickPosition}:${pick?.wordId ?? ""}`
        : stage;

  if (onStage) {
    const cardsOf = (list: readonly string[]) => list.map((id) => byId.get(id)!);
    const view: SceneStageView =
      stage === "meet" && meetCard
        ? {
            kind: "meet",
            key: screenKey,
            card: meetCard,
            choices: cardsOf(meaningChoices),
            chosen: meaningChosen,
            onChoose: chooseMeaning,
            onNext: nextMeet,
          }
        : stage === "pick" && pick && pickCard
          ? {
              kind: "pick",
              key: screenKey,
              card: pickCard,
              choices: cardsOf(calmChoices(pick.wordId, ids, `${seed}:${pickPosition}`)),
              chosen,
              onChoose: choose,
              onNext: goOnFromPick,
            }
          : stage === "match" && canMatch
            ? {
                kind: "match",
                key: screenKey,
                match: {
                  words: matchWords,
                  seed: `${seed}:match`,
                  voiceId: null,
                  onPair,
                  onDone: () => setStage("close"),
                },
              }
            : stage === "close"
              ? { kind: "close", key: screenKey, onNext: leaveScene }
              : null;
    return (
      <SceneStage
        cards={cards}
        progress={progress}
        view={view}
        onSay={(entry) => play(entry.word.audioUrl)}
      />
    );
  }

  return (
    <div className="h-app relative flex w-full flex-col">
      <header className="shrink-0 px-4 pt-3 lg:px-16 lg:pt-5" dir="ltr">
        <div className="mx-auto flex w-full max-w-[900px] items-center gap-2.5">
          <Link
            href="/learn"
            aria-label={sceneStrings(locale).exit}
            className="text-muted-foreground hover:text-foreground grid size-8 shrink-0 place-items-center rounded-lg"
          >
            <X className="size-5" aria-hidden="true" />
          </Link>
          <b className="min-w-0 flex-1 truncate text-left text-[13.5px] leading-[1.4]" dir="auto">
            {s.title}
          </b>
          <span className="size-8 shrink-0" aria-hidden="true" />
        </div>
        <div className="mx-auto mt-2 flex w-full max-w-[900px] gap-[5px]" aria-hidden="true">
          {progress.map((value, index) => (
            <span key={index} className="flex flex-1 flex-col gap-1">
              <span className="bg-foreground/12 h-1 overflow-hidden rounded-[3px]">
                <span
                  className="bg-brand block h-full transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${Math.min(1, value) * 100}%` }}
                />
              </span>
              <span
                className={cn(
                  "text-center text-[10.5px] font-semibold",
                  index === currentPhase ? "text-foreground" : "text-muted-foreground",
                )}
                dir="auto"
              >
                {s.phases[index]}
              </span>
            </span>
          ))}
        </div>
      </header>

      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="flex flex-1 flex-col overflow-clip">
          <AnimatePresence mode="wait">
            <motion.div
              key={screenKey}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              onClick={stage === "pick" && chosen ? goOnFromPick : undefined}
              className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-5 text-center lg:px-16"
            >
              {stage === "meet" && meetCard && meetItem && (
                <>
                  <Caption>
                    {meetItem.retry ? s.meetAgain : s.meet(meetIndex + 1, cards.length)}
                  </Caption>
                  <div className="flex items-center gap-3" dir="ltr">
                    <p
                      className="text-foreground text-[clamp(2.1rem,1.7rem+1.6vw,2.6rem)] leading-tight font-bold"
                      lang="en"
                    >
                      {meetCard.word.word}
                    </p>
                    <button
                      type="button"
                      onClick={() => play(meetCard.word.audioUrl)}
                      onMouseDown={(event) => event.preventDefault()}
                      aria-label={s.listen}
                      className="border-border bg-card text-foreground hover:bg-muted grid size-10 shrink-0 place-items-center rounded-full border"
                    >
                      <Volume2 className="size-[18px]" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid w-full max-w-[360px] grid-cols-2 gap-3" dir={dir}>
                    {meaningChoices.map((id) => {
                      const option = byId.get(id)!;
                      const isAnswer = option.word.term.trim() === meetCard.word.term.trim();
                      const state = !meaningChosen
                        ? "idle"
                        : isAnswer
                          ? "right"
                          : id === meaningChosen
                            ? "wrong"
                            : "rest";
                      return (
                        <motion.button
                          key={id}
                          type="button"
                          disabled={meaningChosen !== null}
                          onClick={() => chooseMeaning(id)}
                          onMouseDown={(event) => event.preventDefault()}
                          data-press=""
                          animate={
                            reducedMotion
                              ? undefined
                              : state === "wrong"
                                ? { x: [0, -8, 8, -5, 5, -2, 2, 0] }
                                : state === "right"
                                  ? { scale: [1, 1.05, 1] }
                                  : { x: 0, scale: 1 }
                          }
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className={cn(
                            "flex min-h-[56px] items-center justify-center rounded-xl border border-b-[3px] px-3 py-2 text-[16px] leading-snug font-semibold transition-[color,background-color,border-color,opacity] duration-200",
                            state === "idle" && "border-border bg-card hover:border-primary/60",
                            state === "right" && "border-success bg-success/10 text-success",
                            state === "wrong" && "border-danger bg-danger/10 text-danger",
                            state === "rest" && "border-border bg-card opacity-45",
                          )}
                        >
                          {option.word.term}
                        </motion.button>
                      );
                    })}
                  </div>
                  <div className="flex min-h-[86px] w-full flex-col items-center gap-3">
                    {meaningChosen && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex w-full flex-col items-center gap-4"
                      >
                        <LineQuote
                          label={s.fromScene}
                          line={meetCard.word.sentence}
                          word={meetCard.word.word}
                        />
                        <NextButton filled onClick={nextMeet}>
                          {meetIndex + 1 < meetQueue.length ? s.next : s.toPick}
                        </NextButton>
                      </motion.div>
                    )}
                  </div>
                </>
              )}

              {stage === "pick" && pick && pickCard && (
                <>
                  <Caption>
                    {pick.retry ? s.pickAgain : s.pick(firsts.indexOf(pick) + 1, firsts.length)}
                  </Caption>
                  <p className="text-foreground text-[22px] leading-snug font-bold" dir={dir}>
                    {pickCard.word.term}
                  </p>
                  <BlankQuote
                    label={s.fromScene}
                    blanked={pickCard.blanked}
                    word={pickCard.word.word}
                    filled={chosen !== null}
                  />
                  <div className="grid w-full max-w-[360px] grid-cols-2 gap-3" dir="ltr">
                    {calmChoices(pick.wordId, ids, `${seed}:${pickPosition}`).map((id) => {
                      const option = byId.get(id)!;
                      const isAnswer = id === pick.wordId;
                      const state = !chosen
                        ? "idle"
                        : isAnswer
                          ? "right"
                          : id === chosen
                            ? "wrong"
                            : "rest";
                      return (
                        <motion.button
                          key={id}
                          type="button"
                          disabled={chosen !== null}
                          onClick={(event) => {
                            event.stopPropagation();
                            choose(id);
                          }}
                          onMouseDown={(event) => event.preventDefault()}
                          data-press=""
                          animate={
                            reducedMotion
                              ? undefined
                              : state === "wrong"
                                ? { x: [0, -8, 8, -5, 5, -2, 2, 0] }
                                : state === "right"
                                  ? { scale: [1, 1.05, 1] }
                                  : { x: 0, scale: 1 }
                          }
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className={cn(
                            "flex min-h-[56px] items-center justify-center rounded-xl border border-b-[3px] px-3 py-2 text-[17px] font-semibold transition-[color,background-color,border-color,opacity] duration-200",
                            state === "idle" && "border-border bg-card hover:border-primary/60",
                            state === "right" && "border-success bg-success/10 text-success",
                            state === "wrong" && "border-danger bg-danger/10 text-danger",
                            state === "rest" && "border-border bg-card opacity-45",
                          )}
                          lang="en"
                        >
                          {option.word.word}
                        </motion.button>
                      );
                    })}
                  </div>
                  <p className="text-muted-foreground min-h-4 text-[12px]" dir="auto">
                    {chosen ? s.tapOn : ""}
                  </p>
                </>
              )}

              {stage === "match" && canMatch && (
                <>
                  <Caption>{s.match}</Caption>
                  <MatchScreen
                    words={matchWords}
                    seed={`${seed}:match`}
                    voiceId={null}
                    onPair={onPair}
                    onDone={() => setStage("close")}
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground text-[12.5px] font-semibold tracking-wide" dir="auto">
      {children}
    </p>
  );
}

function NextButton({
  filled,
  onClick,
  children,
}: {
  filled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-press=""
      className={cn(
        "mt-1 w-full max-w-[340px] rounded-2xl border px-4 py-3.5 text-base font-bold transition-[background-color,border-color,color] duration-300",
        filled
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-foreground hover:bg-muted bg-transparent",
      )}
      dir="auto"
    >
      {children}
    </button>
  );
}

/** The word's line from the scene, with the word marked. */
function LineQuote({ label, line, word }: { label: string; line: string; word: string }) {
  const parts = splitAroundWord(line, word);
  return (
    <div className="flex max-w-xl flex-col items-center gap-1">
      <small className="text-muted-foreground text-[11px]" dir="auto">
        {label}
      </small>
      <p className="text-foreground/85 text-[15.5px] leading-relaxed" dir="ltr" lang="en">
        {parts ? (
          <>
            {parts[0]}
            <span className="bg-brand/15 text-brand rounded-md px-1.5 py-px font-semibold">
              {parts[1]}
            </span>
            {parts[2]}
          </>
        ) : (
          line
        )}
      </p>
    </div>
  );
}

/** The line with the word's place empty, filled in green once a word is picked. */
function BlankQuote({
  label,
  blanked,
  word,
  filled,
}: {
  label: string;
  blanked: string;
  word: string;
  filled: boolean;
}) {
  const [before, after = ""] = blanked.split(BLANK_TOKEN);
  return (
    <div className="flex max-w-xl flex-col items-center gap-1">
      <small className="text-muted-foreground text-[11px]" dir="auto">
        {label}
      </small>
      <p
        className={cn(
          "text-[15.5px] leading-relaxed transition-colors",
          filled ? "text-foreground" : "text-foreground/85",
        )}
        dir="ltr"
        lang="en"
      >
        {before}
        <span
          className={cn(
            "inline-block min-w-[4.5em] border-b-2 px-1 font-semibold transition-colors",
            filled ? "border-success text-success" : "border-muted-foreground/60 text-transparent",
          )}
        >
          {word}
        </span>
        {after}
      </p>
    </div>
  );
}
