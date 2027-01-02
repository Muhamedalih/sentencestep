"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { LessonSettings } from "@/components/learning/lesson-settings";
import type { PronunciationButtonHandle } from "@/components/learning/pronunciation-button";
import { SharedInputHost, SharedInputProvider } from "@/components/learning/shared-input";
import { ShiftReplayHint } from "@/components/learning/shift-replay-hint";
import { tone } from "@/components/level-test/sounds";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { StageFrame, StageTop, stageClass, useWordSaid } from "@/components/word-acts/stage";
import { StageScreen } from "@/components/word-acts/stage-round";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";
import { cn } from "@/lib/utils";
import { useActs, type Acts } from "@/lib/word-acts/use-acts";
import {
  MATCH_CARD_ID,
  matchableWords,
  type LadderCard,
  type LadderCardStep,
} from "@/lib/word-ladder/sequence";
import { ladderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";
import { stays, type How } from "@/lib/words-final/memory";
import type { Ask } from "@/lib/words-final/ask";
import { afterMiss, comesBack, typedAgain, type FinalCard } from "@/lib/words-final/queue";
import type { FinalStrings } from "@/lib/words-final/strings";
import type { OldItem } from "@/lib/words-final/types";

import { ChooseOld } from "./choose";
import css from "./final.module.css";
import { useVolume } from "./screens";
import { Slots, TypedExam, TypedOld, canStandMissing } from "./typed";
import { TypedCopy } from "./typed-copy";

/**
 * The one engine of the final lesson, a review stop, ten more words and a stage's exam (permission
 * wordsFinal): it walks a queue of cards (lib/words-final/queue.ts), says each word, and tells its parent
 * what was answered. What is recorded, and the pages that ask nothing, are the parent's.
 */

/** Where a run stands: enough to go on with it another day. */
export interface RunState {
  queue: FinalCard[];
  pos: number;
  /** Each old word's first answer. */
  old: Readonly<Record<string, How>>;
  /** Old words missed first and written on their second go. */
  regained: readonly string[];
  /** Each exam word's first answer. */
  score: Readonly<Record<string, boolean>>;
}

export interface Run extends RunState {
  acts: Acts;
  next: () => void;
  /** Goes on where an exam was left. */
  goTo: (pos: number) => void;
  /** Goes through other cards from their start (the exam once more). */
  restart: (cards: FinalCard[]) => void;
}

/** Forgotten words in a row after which the next one opens with a letter. */
const GENTLE_AFTER = 2;
const MISS_NOTE = 330;
const NEAR_NOTE = 523;

export function FinalRun({
  t,
  start,
  items,
  fresh,
  exam,
  kept = 0,
  lesson = 0,
  voiceId,
  backHref,
  top,
  examEye,
  ending,
  onOld,
  onChosen,
  onAsked,
  onExam,
  onState,
  page,
}: {
  t: FinalStrings;
  start: () => RunState;
  /** The words that come back. */
  items: readonly OldItem[];
  /** The lesson's new words. */
  fresh: LadderWord[];
  exam: "lesson" | "stage";
  /** Words that had stayed with the learner before this run. */
  kept?: number;
  /** The lesson's number on the road; its old words are its warm-up. */
  lesson?: number;
  voiceId: string | null;
  backHref: string;
  /** How far the run is (see StageTop). */
  top: (run: RunState) => { segments: number[]; small?: number; toned?: boolean };
  /** Over an exam's word. */
  examEye: string;
  /** The page of the end is on screen and its lesson is being left: nothing is drawn. */
  ending?: boolean;
  onOld?: (item: OldItem, how: How, again: boolean, ask: Ask) => void;
  /** An old word was chosen among four, at once or not: it proves nothing yet. */
  onChosen?: (item: OldItem, atOnce: boolean) => void;
  /** A question of the lesson: its meaning, a pair, its letters. */
  onAsked?: (word: LadderWord, kind: "meaning" | "match" | "letters", right: boolean) => void;
  onExam?: (word: LadderWord, right: boolean, again: boolean) => void;
  onState?: (state: RunState) => void;
  /** The cards that ask nothing. */
  page: (step: FinalCard["step"], run: Run) => ReactNode;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  // Words come back on another day only to a learner with an account.
  const lastMiss = useAuthUserId() ? t.anotherDay : t.thisIsIt;
  const words = useMemo(() => [...items.map((item) => item.word), ...fresh], [items, fresh]);
  const byId = useMemo(() => new Map(words.map((word) => [word.id, word])), [words]);
  const itemOf = useMemo(() => new Map(items.map((item) => [item.word.id, item])), [items]);
  const acts = useActs(words, true);
  const seed = useMemo(() => fresh.map((word) => word.id).join(","), [fresh]);
  const matchWords = useMemo(() => matchableWords(fresh), [fresh]);

  const [state, setState] = useState<RunState>(start);
  // The word of this card has been answered: only then is a word missing from its sentence heard.
  const [answeredAt, setAnsweredAt] = useState<number | null>(null);
  const misses = useRef(0);
  const live = useRef(state);
  live.current = state;
  const tell = useRef(onState);
  tell.current = onState;
  useEffect(() => tell.current?.(state), [state]);

  const { queue, pos } = state;
  const card = queue[pos];
  const word = card ? (card.step === "match" ? fresh[0] : byId.get(card.wordId)) : undefined;

  const inputRef = useRef<HTMLInputElement>(null);
  const settingsRef = useRef<PronunciationButtonHandle>(null);
  const replay = useCallback(() => settingsRef.current?.replay(), []);
  const { wordSaid, listen } = useWordSaid(`${pos}:${word?.id}:${card?.step}`);

  const sound = useTypingSoundSettings();
  const volume = useVolume();
  const { play, playSentenceComplete } = useTypingSound({
    pack: sound.soundPack,
    enabled: sound.enabled,
    volume: sound.volume,
    sentenceCompleteSound: sound.sentenceCompleteSound,
  });
  const ring = (right: boolean, gentle = false) => {
    if (right) playSentenceComplete(resolveSectionSentenceCompleteSound(sound, "wordLists"));
    else if (!gentle) play("error");
    else if (volume > 0) tone(MISS_NOTE, 0.3, 0.06 * volume);
  };

  // Every word is found in the background, so its sound is there when its card opens.
  const { prefetchPronunciation } = usePronunciationSettings();
  useEffect(() => {
    for (const one of words) {
      const voice = one.voiceId ?? (one.topic ? one.topic.voiceId : voiceId);
      const ask = (id: string) =>
        prefetchPronunciation({ contentType: "word", contentId: one.id, voiceId: id });
      if (one.stepVoiceId) ask(one.stepVoiceId);
      if (voice && (!one.audioUrl || one.voiceId)) ask(voice);
    }
  }, [words, voiceId, prefetchPronunciation]);

  const next = useCallback(() => {
    setAnsweredAt(null);
    setState((now) => ({ ...now, pos: Math.min(now.pos + 1, now.queue.length - 1) }));
  }, []);
  const goTo = useCallback((at: number) => {
    setAnsweredAt(null);
    setState((now) => ({ ...now, pos: at }));
  }, []);
  const restart = useCallback((cards: FinalCard[]) => {
    setAnsweredAt(null);
    setState((now) => ({ ...now, queue: cards, pos: 0, score: {} }));
  }, []);

  /** An answer changes the queue at once and shows on the next card. */
  const answer = (change: (now: RunState) => Partial<RunState>, right: boolean) => {
    setAnsweredAt(live.current.pos);
    setState((now) => ({
      ...now,
      queue: right ? now.queue : afterMiss(now.queue, now.pos, exam),
      ...change(now),
    }));
  };

  const onBack = (item: OldItem, how: How) => {
    const again = card?.again === true;
    ring(how !== "miss", true);
    if (!again) misses.current = how === "miss" ? misses.current + 1 : 0;
    onOld?.(item, how, again, card?.ask ?? "write");
    const { id } = item.word;
    answer(
      (now) =>
        !again
          ? { old: { ...now.old, [id]: how } }
          : how === "miss"
            ? {}
            : { regained: [...now.regained, id] },
      how !== "miss",
    );
  };
  const onTyped = (one: LadderWord, right: boolean) => {
    const again = card?.again === true;
    ring(right);
    onExam?.(one, right, again);
    answer((now) => (again ? {} : { score: { ...now.score, [one.id]: right } }), right);
  };

  const screen = () => {
    if (!card) return <StageFrame />;
    const common = { t, s, inputRef, onSay: replay, onNext: next };
    const key = `${pos}:${card.wordId}:${card.step}`;
    if (card.step === "back") {
      const item = itemOf.get(card.wordId);
      if (!item) return <StageFrame />;
      const pic = acts.pic(item.word.id);
      const onNear = () => volume > 0 && tone(NEAR_NOTE, 0.25, 0.05 * volume);
      if (card.ask === "choose" && item.choices)
        return (
          <ChooseOld
            key={key}
            t={t}
            word={item.word}
            choices={item.choices}
            pic={pic}
            again={card.again === true}
            onSay={replay}
            onWrong={onNear}
            onRight={(atOnce) => {
              ring(true);
              setAnsweredAt(pos);
              onChosen?.(item, atOnce);
            }}
            onNext={next}
          />
        );
      return (
        <TypedOld
          key={key}
          {...common}
          item={item}
          word={item.word}
          pic={pic}
          part={card.ask === "complete"}
          lead={card.ask === "write" && card.lead === true}
          again={card.again === true}
          returns={comesBack(card)}
          warm={
            exam === "lesson" ? { at: items.indexOf(item) + 1, of: items.length, lesson } : null
          }
          count={
            kept +
            items.filter(
              (one) =>
                one !== item && !one.kept && stays(state.old[one.word.id] ?? "miss", one.age),
            ).length
          }
          hint={!card.again && misses.current >= GENTLE_AFTER}
          onNear={onNear}
          onAnswer={(how) => onBack(item, how)}
        />
      );
    }
    if (card.step === "copy" && word) {
      const copied = queue.filter((one) => one.step === "copy");
      return (
        <TypedCopy
          key={key}
          t={t}
          sayLabel={s.listen}
          word={word}
          at={copied.indexOf(card)}
          of={copied.length}
          inputRef={inputRef}
          onSay={replay}
          onWrong={() => play("error")}
          onRight={() => ring(true)}
          onNext={next}
        />
      );
    }
    if (card.step === "type" && word) {
      return (
        <TypedExam
          key={key}
          {...common}
          word={word}
          pic={acts.pic(word.id)}
          gap={card.gap === true && canStandMissing(word)}
          again={card.again === true}
          eye={examEye}
          blank={!card.again ? t.fixLater : typedAgain(queue, card) ? t.missedInStop : lastMiss}
          slots={
            exam === "lesson" ? (
              <Slots ids={examIds(queue)} score={state.score} now={word.id} />
            ) : null
          }
          onAnswer={(right) => onTyped(word, right)}
        />
      );
    }
    const step = STAGE_STEP[card.step];
    if (step && word) {
      const kind = step === "match" ? "match" : step === "letters" ? "letters" : "meaning";
      return (
        <StageScreen
          key={key}
          card={ladderCard(card, step)}
          word={word}
          words={fresh}
          acts={acts}
          label={
            {
              meet: t.eyeMeet,
              meaning: t.eyeMeaning,
              match: t.eyeMatch,
              letters: t.eyeLetters,
            }[step]
          }
          asksPictures={card.pics === true && !card.again}
          seed={seed}
          last={false}
          match={{
            words: matchWords,
            seed,
            voiceId,
            onPair: (right, wordId) => {
              const one = byId.get(wordId);
              if (one) onAsked?.(one, "match", right);
            },
            onDone: next,
          }}
          inputRef={inputRef}
          onSay={replay}
          wordSaid={wordSaid}
          onAnswered={(right) => {
            ring(right);
            onAsked?.(word, kind, right);
            if (step === "meaning") answer(() => ({}), right);
          }}
          onSettled={next}
          onTyped={() => {}}
          onNext={next}
        />
      );
    }
    return page(card.step, { ...state, acts, next, goTo, restart });
  };

  const { segments, small, toned } = top(state);
  const covered = card?.step === "cover" || card?.step === "welcome";
  const quiet = (card?.gap === true || card?.ask === "choose") && answeredAt !== pos;
  const speaks = word !== undefined && card !== undefined && card.step !== "match";
  // A question's voice is the man's where the words have two («الأساس»), else the word's or the topic's own.
  const topicVoice = word?.topic ? word.topic.voiceId : voiceId;
  const speaker =
    (card?.step === "ask" && word?.stepVoiceId) || (word?.voiceId ?? topicVoice ?? null);

  return (
    <SharedInputProvider>
      <div
        className={cn(stageClass(), covered && css.covered)}
        data-end={word || covered ? undefined : ""}
      >
        <SharedInputHost />
        {speaks && !quiet && <ShiftReplayHint />}
        <StageTop href={backHref} leave={s.back} segments={segments} small={small} toned={toned}>
          {word && (
            <LessonSettings
              ref={settingsRef}
              text={quiet ? "" : word.word}
              audioUrl={quiet || speaker !== topicVoice ? null : word.audioUrl}
              autoPlay={speaks && !quiet}
              resetKey={quiet ? `${pos}:quiet` : `${pos}:${word.id}:${card!.step}`}
              inputRef={inputRef}
              kokoroVoiceId={quiet ? null : speaker}
              contentType="word"
              contentId={quiet ? undefined : word.id}
              compact
              {...listen}
            />
          )}
        </StageTop>
        {ending ? <StageFrame /> : <Screen at={`${pos}:${card?.step}`}>{screen()}</Screen>}
      </div>
    </SharedInputProvider>
  );
}

/** Each card opens from its top, also when the one before it was scrolled on a very low window. */
function Screen({ at, children }: { at: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current?.parentElement) ref.current.parentElement.scrollTop = 0;
  }, [at]);
  return (
    <div ref={ref} className={css.screen}>
      {children}
    </div>
  );
}

const STAGE_STEP: Partial<
  Record<FinalCard["step"], Extract<LadderCardStep, "meet" | "meaning" | "match" | "letters">>
> = { meet: "meet", ask: "meaning", match: "match", letters: "letters" };

const ladderCard = (card: FinalCard, step: LadderCardStep): LadderCard => ({
  wordId: step === "match" ? MATCH_CARD_ID : card.wordId,
  step,
  retry: card.again === true,
  tries: card.again ? 1 : 0,
});

/** The exam's words in the order they are asked. */
export const examIds = (queue: readonly FinalCard[]): string[] =>
  queue.filter((card) => card.step === "type" && !card.again).map((card) => card.wordId);
