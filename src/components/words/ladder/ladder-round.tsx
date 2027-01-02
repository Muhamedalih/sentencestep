"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Volume2, X } from "lucide-react";

import { LessonSettings } from "@/components/learning/lesson-settings";
import type { PronunciationButtonHandle } from "@/components/learning/pronunciation-button";
import { SharedInputHost, SharedInputProvider } from "@/components/learning/shared-input";
import { ShiftReplayHint } from "@/components/learning/shift-replay-hint";
import { VocabularySentence } from "@/components/learning/vocabulary-sentence";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLessonFontSettings } from "@/components/providers/lesson-font-settings-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { LadderExamResult } from "@/components/words/ladder/ladder-exam-result";
import { LadderFinish } from "@/components/words/ladder/ladder-finish";
import { LadderFinishFan } from "@/components/words/ladder/ladder-finish-fan";
import { LadderFinishGlow } from "@/components/words/ladder/ladder-finish-glow";
import { LadderRatingModal } from "@/components/words/ladder/ladder-rating-modal";
import {
  AnswerStreakFlame,
  type AnswerOrigin,
  type AnswerStreakHandle,
} from "@/components/words/ladder/answer-streak-flame";
import { MatchScreen } from "@/components/words/ladder/match-screen";
import {
  RoundBoard,
  RoundCard,
  RoundFoot,
  RoundHead,
  RoundListen,
  RoundNext,
  RoundOptions,
  RoundSentence,
  roundStyles,
  usePhoneRound,
  type PhoneScreen,
} from "@/components/phone-visual/round/round";
import {
  CORRECT_DELAY_MS,
  WRONG_DELAY_MS,
  useLetterTiles,
} from "@/components/words/ladder/use-letter-tiles";
import {
  FINISH_SETTLED_MS,
  StageRoundEnd,
  type StageStreak,
} from "@/components/word-acts/stage-finish";
import { StageScreen } from "@/components/word-acts/stage-round";
import { StageFrame, StageTop, stageClass, useWordSaid } from "@/components/word-acts/stage";
import { WordPosBadge } from "@/components/words/word-pos-badge";
import { Button } from "@/components/ui/button";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { useWordsRoundTracking } from "@/hooks/use-words-round-tracking";
import { resolveSectionFontFamily } from "@/lib/admin/lesson-font-settings";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";
import { readRoundsRatingState, writeRoundsRatingState } from "@/lib/feedback/rating-storage";
import { languageOfContentId } from "@/lib/learn-language";
import { splitAroundWord } from "@/lib/passages/text";
import { cn } from "@/lib/utils";
import { recordBankWordAction } from "@/lib/word-bank/actions";
import {
  askSubscribePage,
  subscribePageComing,
  type WordsFinished,
} from "@/lib/billing/lesson-finished";
import { lightStreakForWordsAction } from "@/lib/streak-flame/actions";
import {
  afterStreakFlame,
  announceStreakLit,
  flameSeenOn,
  streakFlameOnScreen,
} from "@/lib/streak-flame/signal";
import { todayLocalISODate } from "@/lib/progress/streak";
import {
  shouldAskRoundsRating,
  withFinishedRound,
  withRated,
  withSkip,
} from "@/lib/word-ladder/rating-gate";
import {
  LADDER_PHASES,
  buildExamQueue,
  buildQueue,
  buildReviewQueue,
  ladderOutcome,
  matchableWords,
  phaseOf,
  retryOf,
  scheduleRetry,
  withMatchCard,
  type LadderCard,
  type LadderCardStep,
  type LadderPhase,
} from "@/lib/word-ladder/sequence";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { ladderStrings, type LadderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";
import { formatIpa } from "@/lib/word-lists-ipa";
import { useActs } from "@/lib/word-acts/use-acts";
import { wordPictureUrl } from "@/lib/word-pictures";
import type { WordOutcome } from "@/lib/word-mastery/schedule";
import { BLANK_TOKEN } from "@/types/word-lists";

/** How one word went through the round, kept for the finish page. */
interface Run {
  earlierMisses: number;
  typedFirst: boolean | null;
  typedRight: boolean;
}

export interface LadderRoundProps {
  words: LadderWord[];
  /** Which round of the topic this is, and how many of the topic's words were finished before it. */
  number: number;
  done: number;
  total: number;
  group: { id: string; title: string; supportTitle?: string };
  voiceId: string | null;
  /** The words bank is open for this learner: the words of the round are handed to it. */
  bankFeed: boolean;
  todayISO: string;
  /** A word was typed right: the topic's progress and the visit's own count are updated by the parent. */
  onWordComplete: (wordId: string) => void;
  /**
   * The round that follows this one (its number and first word), or null when the topic is finished. The
   * quiet stage (permission wordActs) also says how many new words it has, and whether its topic is another.
   */
  next: { number: number; firstWord: string; count?: () => number; newTopic?: boolean } | null;
  /** Every word of the round was known before it (an old lesson played again). */
  repeat?: boolean;
  onNext: () => void;
  /** "round" is the five steps; "exam" is the test after it: every word heard and typed once, then a score. */
  mode?: "round" | "exam" | "review";
  /**
   * "review" (permission wordsReview) asks words already learned: every meaning, then every word typed.
   * A miss in either counts as forgotten. This draws its finish page, from the ids answered right.
   */
  reviewFinish?: (remembered: ReadonlySet<string>) => ReactNode;
  /** Drawn instead of the finish page (the free first station, permission wordsFreeStart). */
  endPage?: ReactNode;
  /** Every answer of the round, right or not (the words road counts a round's score with it). */
  onAnswer?: (correct: boolean, wordId: string | null, step: string | null) => void;
  /** The finish page's «اختبر» button, and the exam result's «أعد الاختبار»: opens the exam of these words. */
  onExam: () => void;
  /** Where "back" and "done" lead; the Word Lists page unless the round was opened from the Map. */
  backHref?: string;
  /** The round's name in the corner when it is not "Round N" (today's session). */
  roundLabel?: string;
  /** A round of mixed topics has no topic to be "N of M" in: the finish page leaves the topic's progress bar out. */
  mixed?: boolean;
  /** One word opened from the words list: four steps (no hearing test) and no exam button at the end. */
  single?: boolean;
}

/** The bar of a one-word round: learning, then the typed test. */
const SINGLE_PHASES: readonly LadderPhase[] = ["learn", "type"];
const EXAM_PHASES: readonly LadderPhase[] = ["type"];
/** The shake of a wrong choice. */
const SHAKE = [0, -9, 9, -6, 6, -3, 3, 0];

/** Rough width of one letter, in ems, of the big bold English word (tracking-tight). */
const WORD_CHAR_EM = 0.58;
/** The word's width in ems, for the phone card's own size (round.module.css). */
const wordEms = (word: string) =>
  ({ "--ems": (Math.max(word.length, 1) * WORD_CHAR_EM).toFixed(2) }) as CSSProperties;

/**
 * A big English word at its usual size, shrunk only as far as it must be for the whole word to
 * fit one line of the step (100cqi is the step's own width, see its `@container`). On a phone a
 * long word such as "granddaughter" ran past both edges of the screen at the usual size.
 */
function fitWordSize(word: string, size: string): string {
  const ems = Math.max(word.length, 1) * WORD_CHAR_EM;
  return `min(${size}, calc(100cqi / ${ems.toFixed(2)}))`;
}

/**
 * How many letter boxes stand in one row of the letters step: a short word keeps one row, a long
 * one is split into two even rows (on a phone at most 7 a row, so each box stays big enough to tap).
 */
function letterColumns(length: number, wide: boolean): number {
  const max = wide ? 12 : 7;
  return length <= max ? length : Math.ceil(length / Math.ceil(length / max));
}

/**
 * The letters step's two grids (the boxes to fill and the letters to tap) share these columns, so a
 * letter sits right under its box. Each column is at most 4rem and shrinks with the screen; the
 * letters inside shrink with their box (--c is the columns of the current screen width).
 */
const LETTER_GRID =
  "grid w-full justify-center gap-1.5 sm:gap-2.5 [--c:var(--cols)] sm:[--c:var(--cols-wide)] grid-cols-[repeat(var(--cols),minmax(0,4rem))] sm:grid-cols-[repeat(var(--cols-wide),minmax(0,4rem))]";

function letterGridVars(length: number): CSSProperties {
  return {
    "--cols": letterColumns(length, false),
    "--cols-wide": letterColumns(length, true),
    "--slot-font": "min(1.875rem, calc(100cqi / var(--c) * 0.5))",
    "--tile-font": "min(1.5rem, calc(100cqi / var(--c) * 0.42))",
  } as CSSProperties;
}

/**
 * One round of up to four words of a Word Lists topic, in five steps: (1) the word with its meaning
 * and sound, (2) its four meanings, (3) its scrambled letters, (4) its sound and four spellings,
 * (5) its sound and the learner types it. Steps 1 to 3 go word by word in an order that brings each
 * word back after others (see learnOrder), then step 4 and step 5 run over every word. Only the typed
 * step counts as learned. A wrong answer anywhere shows itself (a small shake, a red edge, the right
 * answer) and the same screen comes back three screens later, twice at most, never saved for the end
 * of the round. The first typed answer of each word is what the learner's records hear. When the
 * round ends, the finish page opens (with the exam button) and the rating card is offered when due
 * (see rating-gate.ts). In "exam" mode the queue is just the typed screens, nothing is asked again,
 * nothing is sent to the bank, and the end is a score.
 */
export function LadderRound({
  words,
  number,
  done,
  total,
  group,
  voiceId,
  bankFeed,
  todayISO,
  onWordComplete,
  next,
  onNext,
  mode = "round",
  onExam,
  onAnswer,
  backHref = "/learn/word-lists",
  roundLabel,
  mixed = false,
  single = false,
  repeat = false,
  reviewFinish,
  endPage,
}: LadderRoundProps) {
  const exam = mode === "exam";
  const review = mode === "review";
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const reducedMotion = useReducedMotion() ?? false;
  // Permission phoneVisual: on a phone the round is one line, the word's card, and wide answers by the thumb.
  const phone = usePhoneRound();
  // Permission wordsFinishFan: the finish page as the stack of cards.
  const finishFan = useFeatures().rollouts.wordsFinishFan;
  const finishGlow = useFeatures().rollouts.glowFinish;
  const streakFlame = useFeatures().rollouts.streakFlame;
  // Permission flameFirst: the day's flame comes first and the finish page after it.
  const flameFirst = useFeatures().rollouts.flameFirst;
  // Permission wordsMatch: the matching screen after the learning part, and the flame of right
  // answers in a row beside the counter.
  const wordsMatch = useFeatures().rollouts.wordsMatch;
  // Permission examInBox: the finish page's «اختبر» inside the target words box.
  const examInBox = useFeatures().rollouts.examInBox;
  // Permission wordPictures: a small drawing above a word on the screen where it is met.
  const wordPictures = useFeatures().rollouts.wordPictures;
  // Permission wordActs: the round on the quiet stage, where each word acts out its meaning.
  const onStage = useFeatures().rollouts.wordActs;
  const acts = useActs(words, onStage);
  // The pages that are not the round's own (an exam's score, a review's, the free start's) keep their look.
  const ownEnd = !exam && !(review && reviewFinish) && !endPage;
  // The quiet stage has one page at the end, with the day's streak on it: no page of the flame before it.
  const stageEnd = onStage && ownEnd;
  const router = useRouter();
  const byId = useMemo(() => new Map(words.map((word) => [word.id, word])), [words]);
  const seed = useMemo(
    () => `${group.id}:${words.map((word) => word.id).join(",")}`,
    [group.id, words],
  );

  const [queue, setQueue] = useState<LadderCard[]>(() =>
    exam
      ? buildExamQueue(words, seed)
      : review
        ? buildReviewQueue(words, seed)
        : wordsMatch
          ? withMatchCard(buildQueue(words, seed, single), words)
          : buildQueue(words, seed, single),
  );
  const [pos, setPos] = useState(0);
  // The furthest screen reached: the corner arrows go back and forward only up to it. A screen
  // before it is a look back (`reviewing`): its answers move on but are never counted again.
  const [reach, setReach] = useState(0);
  const [runs, setRuns] = useState<Record<string, Run>>(() =>
    Object.fromEntries(
      words.map((word) => [word.id, { earlierMisses: 0, typedFirst: null, typedRight: false }]),
    ),
  );
  const [typedWrong, setTypedWrong] = useState<string | null>(null);
  const [ratingOpen, setRatingOpen] = useState(false);

  const finished = pos >= queue.length;
  // German rounds keep their own rating gate and are filed as German ratings.
  const language = languageOfContentId(words[0]?.id ?? "");
  const card = queue[pos];
  // The matching screen is about every word: the header's speaker keeps the first one (it does not
  // play by itself there, see `audio`).
  const word = card ? (card.step === "match" ? words[0] : byId.get(card.wordId)) : undefined;
  const matchWords = useMemo(() => matchableWords(words), [words]);

  const inputRef = useRef<HTMLInputElement>(null);
  const settingsRef = useRef<PronunciationButtonHandle>(null);
  const sectionFontFamily = resolveSectionFontFamily(useLessonFontSettings(), "wordLists");
  const typingSoundSettings = useTypingSoundSettings();
  const { play, playSentenceComplete } = useTypingSound({
    pack: typingSoundSettings.soundPack,
    enabled: typingSoundSettings.enabled,
    volume: typingSoundSettings.volume,
    sentenceCompleteSound: typingSoundSettings.sentenceCompleteSound,
  });
  // The exam is not a round of the words section: it is not counted with them.
  const tracking = useWordsRoundTracking(exam ? null : "ladder", words.length);

  // Permission wordPictures: the round's drawings load in the background, so each one is there the
  // moment its word is met.
  useEffect(() => {
    if (!wordPictures) return;
    for (const item of words) {
      const url = wordPictureUrl(item.word);
      if (url) new Image().src = url;
    }
  }, [wordPictures, words]);

  // The round's words are resolved in the background, so their speakers find the sound cached.
  const { prefetchPronunciation } = usePronunciationSettings();
  useEffect(() => {
    for (const item of words) {
      // A German word carries its own voice (the woman's or the man's), see german-voice-pair.ts.
      const voice = item.voiceId ?? (item.topic ? item.topic.voiceId : voiceId);
      // «الأساس»: the question steps' voice too, so both are ready when the round reaches them.
      if (item.stepVoiceId)
        prefetchPronunciation({
          contentType: "word",
          contentId: item.id,
          voiceId: item.stepVoiceId,
        });
      if ((item.audioUrl && !item.voiceId) || !voice) continue;
      prefetchPronunciation({ contentType: "word", contentId: item.id, voiceId: voice });
    }
  }, [words, voiceId, prefetchPronunciation]);

  // What the handlers read: the typing engine may hold on to an older render's callback.
  const live = useRef({ card, word, runs, pos, reach });
  live.current = { card, word, runs, pos, reach };

  // The round ran to its end: it is reported, and the rating card is offered when it is due (not
  // after the exam). The decision is made once (a development double-run of the effect must not
  // count the round twice).
  const askRef = useRef<boolean | null>(null);
  useEffect(() => {
    if (!finished || exam) return;
    tracking.finish();
    // Nor over the page of the free first station: it is short and says one thing.
    if (review || endPage) return;
    if (askRef.current === null) {
      const state = withFinishedRound(readRoundsRatingState(language));
      writeRoundsRatingState(state, language);
      askRef.current = shouldAskRoundsRating(state);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the last screen is done
  }, [finished]);

  // Permission flameFirst: while the day's flame may still come (the browser has not shown it today),
  // the finish page waits for the server's answer and, when the flame opens, for its «Continue»; so
  // the page is never seen for a moment before the flame covers it. The answer is waited for 4 s at most.
  const waitForFlame = useMemo(
    () =>
      finished &&
      !exam &&
      !stageEnd &&
      streakFlame &&
      flameFirst &&
      (streakFlameOnScreen() || !flameSeenOn(todayLocalISODate())),
    [finished, exam, stageEnd, streakFlame, flameFirst],
  );
  const [flameSettled, setFlameSettled] = useState(false);
  const finishShown = finished && (!waitForFlame || flameSettled);

  // Permission streakFlame: a finished round lights the day's streak (once), and the flame shows.
  const flameAsked = useRef(false);
  const [stageStreak, setStageStreak] = useState<StageStreak | null>(null);
  useEffect(() => {
    if (!finished || exam || !streakFlame || flameAsked.current) return;
    flameAsked.current = true;
    const todayISO = todayLocalISODate();
    const settle = () => setFlameSettled(true);
    const cap = window.setTimeout(settle, 4000);
    lightStreakForWordsAction(todayISO)
      .then((lit) => {
        if (stageEnd) setStageStreak(lit && lit.days > 0 ? lit : null);
        else if (lit?.lit) announceStreakLit({ days: lit.days, frozen: lit.frozen, todayISO });
        window.clearTimeout(cap);
        afterStreakFlame(settle);
      })
      .catch(() => {
        window.clearTimeout(cap);
        settle();
      });
  }, [finished, exam, stageEnd, streakFlame]);

  // The rating card is offered a moment after the finish page is on screen (after the flame), and on the
  // quiet stage once that page stands still, unless the subscribe page is to come after «Continue».
  const ratingAsked = useRef(false);
  const [leaving, setLeaving] = useState<"no" | "asked" | "blank">("no");
  const stays = leaving === "no";
  useEffect(() => {
    if (!finishShown || exam || !stays || !askRef.current || ratingAsked.current) return;
    const timer = window.setTimeout(
      () => {
        if (stageEnd && subscribePageComing()) return;
        ratingAsked.current = true;
        setRatingOpen(true);
      },
      stageEnd ? FINISH_SETTLED_MS : 1100,
    );
    return () => window.clearTimeout(timer);
  }, [finishShown, exam, stays, stageEnd]);

  // The quiet stage's «Continue»: the subscribe page first when it is its time (never after the rating
  // card, one thing is enough), then the next lesson. After that page the stage stays empty until the
  // lesson opens, so the finish page does not flash by again.
  const goOnFromStage = useCallback(
    (result: WordsFinished) => {
      setLeaving("asked");
      const go = (shown: boolean) => {
        if (shown) setLeaving("blank");
        if (next) onNext();
        else router.push(backHref);
      };
      if (ratingAsked.current) go(false);
      else askSubscribePage(result, go);
    },
    [next, onNext, router, backHref],
  );

  // Permission wordsMatch: the flame beside the counter, and where the last answer was tapped (its
  // spark flies from there; a typed answer's flies from the typing line).
  const flameRef = useRef<AnswerStreakHandle>(null);
  const lastPointer = useRef<{ x: number; y: number; at: number } | null>(null);
  const streakHit = useCallback(
    (correct: boolean, from?: AnswerOrigin | null) => {
      if (!wordsMatch) return;
      // A look back at a screen already played counts nothing again.
      if (live.current.pos < live.current.reach) return;
      let origin = from ?? null;
      const pointer = lastPointer.current;
      if (!origin && pointer && Date.now() - pointer.at < 1500) origin = pointer;
      if (!origin) {
        const rect = inputRef.current?.getBoundingClientRect();
        if (rect && rect.width > 0)
          origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      }
      flameRef.current?.hit(correct, origin);
    },
    [wordsMatch],
  );

  /** The sound of an answer, the moment it is given: the soft achievement sound for a right one, the error tick for a wrong one. */
  const onAnswerRef = useRef(onAnswer);
  onAnswerRef.current = onAnswer;
  const answered = useCallback(
    (correct: boolean) => {
      streakHit(correct);
      // A look back at a screen already played is not a new answer.
      if (live.current.pos >= live.current.reach) {
        onAnswerRef.current?.(
          correct,
          live.current.card?.wordId ?? null,
          live.current.card?.step ?? null,
        );
      }
      if (correct) {
        playSentenceComplete(resolveSectionSentenceCompleteSound(typingSoundSettings, "wordLists"));
      } else {
        play("error");
      }
    },
    [play, playSentenceComplete, typingSoundSettings, streakHit],
  );

  const advance = useCallback(() => {
    const { pos: at } = live.current;
    setTypedWrong(null);
    setPos(at + 1);
    setReach((furthest) => Math.max(furthest, at + 1));
  }, []);

  /** The corner arrows: one screen back, or forward again, never past the furthest screen reached. */
  const stepBack = useCallback(() => {
    const { pos: at } = live.current;
    if (at <= 0) return;
    setTypedWrong(null);
    setPos(at - 1);
  }, []);
  const stepForward = useCallback(() => {
    const { pos: at, reach: furthest } = live.current;
    if (at >= furthest) return;
    setTypedWrong(null);
    setPos(at + 1);
  }, []);

  /** Tells the learner's records how a word's first typed answer went: the bank (when it is open) and the round's tally. */
  const report = useCallback(
    (target: LadderWord, outcome: WordOutcome) => {
      tracking.note(target.id, outcome);
      if (!bankFeed) return;
      void recordBankWordAction({
        word: target.word,
        outcome,
        todayISO,
        source: "lesson",
        lessonId: `wordlist:${target.topic?.id ?? group.id}`,
        lessonTitle: target.topic?.title ?? group.title,
        ar: target.term || undefined,
        homeSentence: target.sentence,
      }).catch(() => {});
    },
    [bankFeed, group.id, group.title, todayISO, tracking],
  );

  /** A choice or the letters settled: a miss counts against the word and the screen comes back a few screens later. */
  const settle = useCallback(
    (correct: boolean) => {
      const { card: current, pos: at, reach: furthest } = live.current;
      if (!current) return;
      if (!correct && at >= furthest) {
        setRuns((previous) => ({
          ...previous,
          [current.wordId]: {
            ...previous[current.wordId]!,
            earlierMisses: previous[current.wordId]!.earlierMisses + 1,
          },
        }));
        const again = retryOf(current);
        if (again) setQueue((previous) => scheduleRetry(previous, at, again));
      }
      advance();
    },
    [advance],
  );

  /** A pair tried on the matching screen: the flame hears it, and a wrong pair counts as a miss for its word. */
  const paired = useCallback(
    (correct: boolean, wordId: string, from: AnswerOrigin | null) => {
      streakHit(correct, from);
      const { pos: at, reach: furthest } = live.current;
      if (correct || at < furthest) return;
      setRuns((previous) =>
        previous[wordId]
          ? {
              ...previous,
              [wordId]: {
                ...previous[wordId]!,
                earlierMisses: previous[wordId]!.earlierMisses + 1,
              },
            }
          : previous,
      );
    },
    [streakHit],
  );

  /** The typed step: the first answer is what the records hear, a right one finishes the word, a wrong one comes back a few screens later. */
  const typed = useCallback(
    (correct: boolean, written: string) => {
      const { card: current, word: target, runs: all, pos: at, reach: furthest } = live.current;
      if (!current || !target) return;
      answered(correct);
      // The quiet stage shows the word itself after every answer and goes on when it is asked to.
      const goOn = onStage ? () => {} : advance;
      const missed = onStage ? () => {} : setTypedWrong;
      if (at < furthest) {
        // A look back at a screen already played: nothing is counted or reported twice.
        if (correct) goOn();
        else missed(written.trim().slice(0, 40));
        return;
      }
      const previous = all[target.id]!;
      const first = !current.retry;
      const nextRun: Run = {
        earlierMisses: previous.earlierMisses,
        typedFirst: first ? correct : previous.typedFirst,
        typedRight: previous.typedRight || correct,
      };
      setRuns((state) => ({ ...state, [target.id]: nextRun }));
      if (first && !exam) {
        const outcome = ladderOutcome({
          earlierMisses: nextRun.earlierMisses,
          typedFirst: correct,
        });
        // In a review the meaning counts as much as the spelling: a miss in either is a forgotten word.
        if (outcome) report(target, review && outcome === "assisted" ? "missed" : outcome);
      }
      if (!correct && !exam) {
        const again = retryOf(current);
        if (again) setQueue((state) => scheduleRetry(state, at, again));
      }
      if (correct && !previous.typedRight) onWordComplete(target.id);
      if (correct) goOn();
      else missed(written.trim().slice(0, 40));
    },
    [advance, answered, exam, onStage, onWordComplete, report, review],
  );

  const step: LadderCardStep | null = card?.step ?? null;
  // Every screen says its word the moment it opens (meaning and letters too, not only meet,
  // listen and type), so the learner hears each word at every step.
  const audio = step !== null && step !== "match";
  // A German topic has two voices (see german-voice-pair.ts), each word spoken by one of them in every step:
  // the word carries its own voice, set when the round was built. Every other topic is unchanged.
  const topicVoice = word?.topic ? word.topic.voiceId : voiceId;
  // «الأساس» (stepVoiceId): the man asks the question steps (meaning, hearing test), the woman says the
  // word on the others, so each word is heard in both voices.
  const questionStep = step === "meaning" || step === "listen";
  const speaker = (questionStep && word?.stepVoiceId) || (word?.voiceId ?? topicVoice);
  const speakerIsOwn = speaker !== topicVoice;
  const replay = useCallback(() => settingsRef.current?.replay(), []);
  const { wordSaid, listen } = useWordSaid(`${pos}:${word?.id}:${step}`);

  // Position of this screen inside its kind ("1 of 4"). The screens a miss adds carry no position:
  // they are a second go, not a fifth word.
  const stepScreens = card ? queue.filter((item) => item.step === card.step && !item.retry) : [];
  const stepIndex = card ? stepScreens.indexOf(card) + 1 : 0;
  const stepLabel = step
    ? {
        meet: s.stepMeet,
        meaning: s.stepMeaning,
        letters: s.stepLetters,
        listen: s.stepListen,
        type: s.stepType,
        match: s.stepMatch,
      }[step]
    : "";
  const caption = !card
    ? ""
    : card.retry || card.step === "match"
      ? stepLabel
      : `${stepLabel} · ${s.position(stepIndex, stepScreens.length)}`;

  const phoneScreen: PhoneScreen | null =
    phone && card
      ? {
          step: card.step,
          position:
            card.retry || card.step === "match" ? "" : s.position(stepIndex, stepScreens.length),
          onBack: pos > 0 ? stepBack : null,
          onForward: pos < reach ? stepForward : null,
          last: pos + 1 >= queue.length,
        }
      : null;
  const matchBoard = card?.step === "match" && (
    <MatchScreen
      key={`x${pos}`}
      words={matchWords}
      seed={seed}
      voiceId={voiceId}
      onPair={paired}
      onDone={advance}
    />
  );
  const phases = exam ? EXAM_PHASES : single || review ? SINGLE_PHASES : LADDER_PHASES;
  const settings = word && (
    <LessonSettings
      ref={settingsRef}
      text={word.word}
      audioUrl={speakerIsOwn ? null : word.audioUrl}
      autoPlay={audio && typedWrong === null}
      resetKey={`${pos}:${word.id}:${card?.step}`}
      inputRef={inputRef}
      kokoroVoiceId={speaker}
      contentType="word"
      contentId={word.id}
      compact={phone || onStage}
      {...(onStage ? listen : {})}
    />
  );

  const ratingModal = (
    <LadderRatingModal
      open={ratingOpen}
      language={language}
      onRated={() => {
        writeRoundsRatingState(withRated(readRoundsRatingState(language)), language);
        setRatingOpen(false);
      }}
      onSkip={() => {
        writeRoundsRatingState(withSkip(readRoundsRatingState(language)), language);
        setRatingOpen(false);
      }}
    />
  );

  // The page after the free first station is a whole screen of its own.
  if (finishShown && !exam && endPage) return endPage;

  if (onStage && (!finished || ownEnd))
    return (
      <SharedInputProvider>
        <div
          className={stageClass()}
          data-end={finished ? "" : undefined}
          onPointerDownCapture={(event) => {
            lastPointer.current = { x: event.clientX, y: event.clientY, at: Date.now() };
          }}
        >
          <SharedInputHost />
          {!finished && audio && <ShiftReplayHint />}
          <StageTop
            href={backHref}
            leave={s.back}
            segments={phases.map((phase) => phaseShare(queue, pos, phase))}
            count={finished ? undefined : `${pos + 1}/${queue.length}`}
            onBack={pos > 0 ? stepBack : null}
            onForward={pos < reach ? stepForward : null}
            backLabel={s.previousScreen}
            forwardLabel={s.nextScreen}
          >
            {!finished && wordsMatch && <AnswerStreakFlame ref={flameRef} />}
            {!finished && settings}
          </StageTop>
          {finishShown && leaving === "blank" ? (
            <StageFrame />
          ) : finishShown ? (
            <StageRoundEnd
              words={words}
              runs={runs}
              acts={acts}
              done={done}
              total={total}
              title={group.title}
              supportTitle={group.supportTitle}
              bankFeed={bankFeed}
              voiceId={voiceId}
              repeat={repeat}
              streak={stageStreak}
              next={
                next && {
                  count: next.count ?? (() => words.length),
                  newTopic: next.newTopic ?? false,
                }
              }
              onNext={goOnFromStage}
              onExam={single ? null : onExam}
              mixed={mixed}
            />
          ) : card && word ? (
            <StageScreen
              key={`${pos}:${card.wordId}:${card.step}`}
              card={card}
              word={word}
              words={words}
              acts={acts}
              label={stepLabel}
              asksPictures={!card.retry && stepIndex % 2 === 0}
              seed={seed}
              last={pos + 1 >= queue.length}
              match={{ words: matchWords, seed, voiceId, onPair: paired, onDone: advance }}
              inputRef={inputRef}
              onSay={replay}
              wordSaid={wordSaid}
              onAnswered={answered}
              onSettled={settle}
              onTyped={typed}
              onNext={advance}
            />
          ) : (
            <StageFrame />
          )}
        </div>
        {ratingModal}
      </SharedInputProvider>
    );

  return (
    <SharedInputProvider>
      <div
        className="h-app relative flex w-full flex-col"
        onPointerDownCapture={(event) => {
          lastPointer.current = { x: event.clientX, y: event.clientY, at: Date.now() };
        }}
      >
        <SharedInputHost />
        {!finished && audio && typedWrong === null && <ShiftReplayHint />}
        {phone && !finished ? (
          <RoundHead
            backHref={backHref}
            backLabel={s.back}
            segments={phases.map((phase) => phaseShare(queue, pos, phase))}
            at={pos + 1}
            of={queue.length}
            flame={wordsMatch ? <AnswerStreakFlame ref={flameRef} /> : null}
            settings={settings}
          />
        ) : (
          <div className="shrink-0 px-6 pt-4 lg:px-16 lg:pt-5 [html[data-keyboard]_&]:pt-2">
            {/* On a phone the bar takes two rows: in one it ran past the screen's edge. */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 max-md:grid-cols-[auto_1fr_auto] max-md:gap-x-3 max-md:gap-y-1">
              <Link
                href={backHref}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 justify-self-start text-sm font-medium pointer-coarse:min-h-11"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {s.back}
              </Link>
              {finished ? (
                <div />
              ) : (
                <LadderProgress
                  queue={queue}
                  pos={pos}
                  phases={phases}
                  className="max-md:order-4 max-md:col-span-2 max-md:w-full"
                />
              )}
              <div className="flex items-center gap-3 justify-self-end max-md:contents">
                {!finished && (
                  <div className="flex items-center gap-0.5 max-md:order-5" dir="ltr">
                    <StepArrow
                      direction="back"
                      label={s.previousScreen}
                      disabled={pos <= 0}
                      onClick={stepBack}
                    />
                    <span className="text-muted-foreground min-w-12 text-center text-sm font-medium tabular-nums">
                      {pos + 1} / {queue.length}
                    </span>
                    <StepArrow
                      direction="forward"
                      label={s.nextScreen}
                      disabled={pos >= reach}
                      onClick={stepForward}
                    />
                    {wordsMatch && <AnswerStreakFlame ref={flameRef} />}
                  </div>
                )}
                {!finished && (
                  <span
                    className="text-muted-foreground text-sm font-medium max-md:justify-self-center"
                    dir="auto"
                  >
                    {exam ? s.examTitle : (roundLabel ?? s.nextRound(number))}
                  </span>
                )}
                {!finished && settings}
              </div>
            </div>
          </div>
        )}

        {/* overflow-clip: a screen comes in 8px lower (y: 8) and this area touches the bottom of the window, so without it the page grew taller than the window for the 0.18s of the slide and a laptop drew a scroll bar (15px of width), squeezing everything sideways and back at every screen. Clipping here (not on the whole round) keeps a tall screen on a short window scrollable as before. */}
        <div className="flex flex-1 flex-col overflow-clip">
          <AnimatePresence mode="wait">
            {finished && !finishShown ? (
              <div key="finish-wait" className="flex-1" aria-busy="true" />
            ) : finished ? (
              <motion.div
                key="finish"
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-1 items-center justify-center overflow-y-auto px-6 py-4 lg:px-16"
              >
                {review && reviewFinish ? (
                  reviewFinish(
                    new Set(
                      words
                        .filter((item) => {
                          const run = runs[item.id];
                          return run?.typedFirst === true && run.earlierMisses === 0;
                        })
                        .map((item) => item.id),
                    ),
                  )
                ) : exam ? (
                  <LadderExamResult
                    words={words}
                    results={Object.fromEntries(
                      words.map((item) => [item.id, runs[item.id]?.typedFirst === true]),
                    )}
                    title={group.title}
                    next={next}
                    onRetake={onExam}
                    onNext={onNext}
                    backHref={backHref}
                  />
                ) : finishGlow ? (
                  <LadderFinishGlow
                    words={words}
                    runs={runs}
                    number={number}
                    done={done}
                    total={total}
                    title={group.title}
                    supportTitle={group.supportTitle}
                    bankFeed={bankFeed}
                    voiceId={voiceId}
                    next={next}
                    onNext={onNext}
                    onExam={onExam}
                    backHref={backHref}
                    mixed={mixed}
                    examInBox={examInBox}
                  />
                ) : finishFan ? (
                  <LadderFinishFan
                    words={words}
                    runs={runs}
                    number={number}
                    done={done}
                    total={total}
                    title={group.title}
                    supportTitle={group.supportTitle}
                    bankFeed={bankFeed}
                    voiceId={voiceId}
                    next={next}
                    onNext={onNext}
                    onExam={onExam}
                    backHref={backHref}
                    mixed={mixed}
                  />
                ) : (
                  <LadderFinish
                    words={words}
                    runs={runs}
                    number={number}
                    done={done}
                    total={total}
                    title={group.title}
                    supportTitle={group.supportTitle}
                    bankFeed={bankFeed}
                    next={next}
                    onNext={onNext}
                    onExam={onExam}
                    backHref={backHref}
                    mixed={mixed}
                    hideExam={single}
                  />
                )}
              </motion.div>
            ) : (
              card &&
              word && (
                <motion.div
                  key={`${pos}:${card.wordId}:${card.step}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className={
                    phone
                      ? roundStyles.body
                      : "@container flex w-full flex-1 flex-col items-center justify-center gap-6 px-6 py-6 text-center lg:px-16 [html[data-keyboard]_&]:gap-3 [html[data-keyboard]_&]:py-3"
                  }
                >
                  {!phone && (
                    <p
                      className="text-muted-foreground text-[12.5px] font-semibold tracking-wide"
                      dir="auto"
                    >
                      {caption}
                    </p>
                  )}
                  {card.step === "meet" && (
                    <MeetScreen
                      s={s}
                      word={word}
                      picture={wordPictures ? wordPictureUrl(word.word) : null}
                      onSpeak={replay}
                      onNext={advance}
                      phone={phoneScreen}
                    />
                  )}
                  {card.step === "meaning" && (
                    <ChoiceScreen
                      key={`m${pos}`}
                      kind="meaning"
                      word={word}
                      options={word.meaningOptions}
                      answer={word.term}
                      onAnswered={answered}
                      onSettled={settle}
                      onSpeak={phone ? replay : undefined}
                      listenLabel={s.listen}
                      phone={phoneScreen}
                    />
                  )}
                  {card.step === "match" && phoneScreen && (
                    <RoundBoard screen={phoneScreen}>{matchBoard}</RoundBoard>
                  )}
                  {card.step === "match" && !phoneScreen && matchBoard}
                  {card.step === "letters" && (
                    <LettersScreen
                      key={`t${pos}`}
                      s={s}
                      word={word}
                      seed={`${seed}:${card.wordId}:${card.tries}`}
                      onAnswered={answered}
                      onSettled={settle}
                      phone={phoneScreen}
                    />
                  )}
                  {card.step === "listen" && (
                    <ChoiceScreen
                      key={`l${pos}`}
                      kind="listen"
                      word={word}
                      options={word.spellingOptions}
                      answer={word.word}
                      onAnswered={answered}
                      onSettled={settle}
                      onSpeak={replay}
                      listenLabel={s.listen}
                      phone={phoneScreen}
                    />
                  )}
                  {card.step === "type" && (
                    <TypeScreen
                      s={s}
                      word={word}
                      retry={card.retry}
                      wrong={typedWrong}
                      inputRef={inputRef}
                      fontFamily={sectionFontFamily}
                      onSpeak={replay}
                      onResult={typed}
                      onContinue={advance}
                      willReturn={!exam && retryOf(card) !== null}
                      phone={phoneScreen}
                    />
                  )}
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
      {ratingModal}
    </SharedInputProvider>
  );
}

/** How much of one part of the round is done, from 0 to 1; the screens a miss adds are not counted. */
function phaseShare(queue: readonly LadderCard[], pos: number, phase: LadderPhase): number {
  const screens = queue
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => phaseOf(item.step) === phase && !item.retry);
  if (screens.length === 0) return 1;
  return screens.filter(({ index }) => index < pos).length / screens.length;
}

/** The bar at the top: learning (steps 1 to 3), then each test, a segment full once all its screens are done. */
function LadderProgress({
  queue,
  pos,
  phases,
  className,
}: {
  queue: LadderCard[];
  pos: number;
  phases: readonly LadderPhase[];
  className?: string;
}) {
  return (
    <div
      className={cn("flex w-[190px] gap-1.5 sm:w-[300px]", className)}
      dir="ltr"
      aria-hidden="true"
    >
      {phases.map((phase) => {
        // The screens a miss adds are not counted: a segment never un-fills.
        const width = phaseShare(queue, pos, phase) * 100;
        return (
          <span key={phase} className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
            <span
              className="bg-primary block h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${width}%` }}
            />
          </span>
        );
      })}
    </div>
  );
}

/** A word is met: the word, how it sounds, what kind of word it is, what it means, and the sentence it lives in. */
function MeetScreen({
  s,
  word,
  picture,
  onSpeak,
  onNext,
  phone,
}: {
  s: LadderStrings;
  word: LadderWord;
  /** The word's drawing (permission wordPictures), or null for none. */
  picture: string | null;
  onSpeak: () => void;
  onNext: () => void;
  phone: PhoneScreen | null;
}) {
  const { dir, locale } = useLocale();
  useEnterToContinue(!phone, onNext);
  const ipa = formatIpa(word.ipa);
  if (phone)
    return (
      <>
        <RoundCard screen={phone}>
          {picture && (
            // eslint-disable-next-line @next/next/no-img-element -- the same static picture as below.
            <img src={picture} alt="" draggable={false} className={roundStyles.picture} />
          )}
          <h1 style={wordEms(word.word)}>{word.word}</h1>
          <div className={roundStyles.ipa}>
            {ipa && <span>{ipa}</span>}
            <RoundListen label={s.listen} onSpeak={onSpeak} />
            <WordPosBadge pos={word.pos} className={roundStyles.pos} />
          </div>
          <p className={roundStyles.meaning} dir={dir}>
            {word.term}
          </p>
          {word.definition && (
            <p className={roundStyles.definition} dir={dir}>
              {word.definition}
            </p>
          )}
          <RoundSentence word={word} />
        </RoundCard>
        <RoundNext label={phoneVisualStrings(locale).round.gotIt} onClick={onNext} />
      </>
    );
  const parts = splitAroundWord(word.sentence, word.word);
  return (
    <>
      {picture && (
        // eslint-disable-next-line @next/next/no-img-element -- a small static webp of the site (public/word-pictures), already sized and compressed, so it needs no optimizer.
        <img
          src={picture}
          alt=""
          aria-hidden="true"
          width={512}
          height={512}
          draggable={false}
          // Measured live on a 674 px tall laptop window: the screen without the drawing takes about 545 px
          // (a phone about 610 px by estimate: its bar takes two rows and the sentence wraps), so the drawing takes
          // what is left between 96 and 220 px, and steps aside on a window too short for even 96 px.
          className="pointer-events-none -mb-2 aspect-square h-[clamp(96px,calc(100svh-550px),220px)] w-auto object-contain select-none max-md:h-[clamp(96px,calc(100svh-610px),200px)] md:[@media(max-height:645px)]:hidden max-md:[@media(max-height:705px)]:hidden"
        />
      )}
      <p
        className="text-foreground leading-none font-bold tracking-tight whitespace-nowrap"
        style={{ fontSize: fitWordSize(word.word, "clamp(3.5rem, 2.6rem + 4vw, 5.5rem)") }}
        dir="ltr"
      >
        {word.word}
      </p>
      <div className="flex items-center gap-3">
        <WordPosBadge pos={word.pos} />
        {ipa && (
          <span className="text-muted-foreground text-lg" dir="ltr">
            {ipa}
          </span>
        )}
        <button
          type="button"
          aria-label={s.listen}
          onMouseDown={(event) => event.preventDefault()}
          onClick={onSpeak}
          className="border-border bg-card text-foreground focus-visible:ring-ring grid size-10 place-items-center rounded-[10px] border outline-none focus-visible:ring-2"
        >
          <Volume2 className="size-[18px]" aria-hidden="true" />
        </button>
      </div>
      <div className="flex max-w-2xl flex-col items-center gap-1.5">
        <p
          className="text-foreground text-[clamp(1.8rem,1.4rem+1.8vw,2.3rem)] leading-tight font-semibold text-balance"
          dir={dir}
        >
          {word.term}
        </p>
        {word.definition && (
          <p className="text-muted-foreground text-base" dir={dir}>
            {word.definition}
          </p>
        )}
      </div>
      <p className="text-foreground/85 max-w-2xl text-lg" dir="ltr">
        {parts ? (
          <>
            {parts[0]}
            <span className="bg-primary/15 text-primary rounded-md px-2 py-px font-semibold">
              {parts[1]}
            </span>
            {parts[2]}
          </>
        ) : (
          word.sentence
        )}
      </p>
      <Button size="lg" onClick={onNext}>
        {s.next}
      </Button>
    </>
  );
}

/**
 * The meaning question (the word and up to four meanings) and the hearing question (its sound and up
 * to four spellings); keys 1 to 4 choose. A right choice plays the achievement sound at once and
 * moves on; a wrong one shakes the chosen option, marks it with a red edge and a cross, shows the
 * right one in green with a tick, and moves on a moment later.
 */
export function ChoiceScreen({
  kind,
  word,
  options,
  answer,
  onAnswered,
  onSettled,
  onSpeak,
  listenLabel,
  context,
  phone = null,
}: {
  kind: "meaning" | "listen";
  word: LadderWord;
  options: string[];
  answer: string;
  /** The choice was made (right or wrong): the sound is played by the round. */
  onAnswered: (correct: boolean) => void;
  /** The moment is over: the round moves on. */
  onSettled: (correct: boolean) => void;
  onSpeak?: () => void;
  listenLabel?: string;
  /** Drawn under the word, above the choices (the day's scene puts the word's own line there). */
  context?: ReactNode;
  /** The phone's look of the round (permission phoneVisual): it goes on only when the learner taps. */
  phone?: PhoneScreen | null;
}) {
  const { dir } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;
  const [chosen, setChosen] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const settled = useRef(onSettled);
  settled.current = onSettled;
  const answeredRef = useRef(onAnswered);
  answeredRef.current = onAnswered;

  const waits = phone !== null;
  const pick = useCallback(
    (index: number) => {
      if (chosen !== null || index < 0 || index >= options.length) return;
      setChosen(index);
      const right = options[index] === answer;
      answeredRef.current(right);
      if (waits) return;
      timer.current = window.setTimeout(
        () => settled.current(right),
        right ? CORRECT_DELAY_MS : WRONG_DELAY_MS,
      );
    },
    [answer, chosen, options, waits],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const digit = Number(event.key);
      if (Number.isInteger(digit) && digit >= 1 && digit <= 4) {
        event.preventDefault();
        pick(digit - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pick]);

  if (phone)
    return (
      <>
        <RoundCard screen={phone}>
          {kind === "meaning" ? (
            <h1 style={wordEms(word.word)}>{word.word}</h1>
          ) : (
            chosen !== null && <h1 style={wordEms(word.word)}>{word.word}</h1>
          )}
          {onSpeak && (
            <div className={kind === "listen" && chosen === null ? roundStyles.big : undefined}>
              <RoundListen label={listenLabel ?? ""} onSpeak={onSpeak} />
            </div>
          )}
          {context}
          <RoundSentence word={word} hidden={chosen === null} />
        </RoundCard>
        <RoundOptions
          options={options}
          answer={answer}
          chosen={chosen}
          dir={kind === "meaning" ? dir : "ltr"}
          onPick={pick}
        />
        <RoundFoot
          screen={phone}
          onGo={chosen === null ? null : () => settled.current(options[chosen] === answer)}
        />
      </>
    );

  return (
    <>
      {kind === "meaning" ? (
        <p
          className="text-foreground leading-none font-bold tracking-tight whitespace-nowrap"
          style={{ fontSize: fitWordSize(word.word, "clamp(3rem, 2.4rem + 3vw, 4.5rem)") }}
          dir="ltr"
        >
          {word.word}
        </p>
      ) : (
        <button
          type="button"
          aria-label={listenLabel}
          onMouseDown={(event) => event.preventDefault()}
          onClick={onSpeak}
          className="border-border bg-card text-primary focus-visible:ring-ring grid size-[104px] place-items-center rounded-2xl border outline-none focus-visible:ring-2"
        >
          <Volume2 className="size-9" aria-hidden="true" />
        </button>
      )}
      {context}
      <div className="grid w-full max-w-[780px] grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((option, index) => {
          const right = option === answer;
          const state =
            chosen === null ? "idle" : right ? "right" : chosen === index ? "wrong" : "dim";
          return (
            <motion.button
              key={`${index}:${option}`}
              type="button"
              disabled={chosen !== null}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(index)}
              // Permission microMotion (01 press): sinks while held (MicroMotionStyle).
              data-press=""
              animate={state === "wrong" && !reducedMotion ? { x: SHAKE } : { x: 0 }}
              transition={{ duration: 0.42, ease: "easeOut" }}
              className={cn(
                "relative flex min-h-[58px] items-center justify-center rounded-xl border px-12 py-3 text-xl font-medium transition-colors sm:min-h-[68px]",
                state === "idle" &&
                  "border-border bg-card hover:border-primary/60 hover:bg-muted/40",
                state === "right" && "border-success bg-success/10",
                state === "wrong" && "border-danger bg-danger/10",
                state === "dim" && "border-border bg-card opacity-50",
              )}
            >
              <kbd className="border-border text-muted-foreground absolute top-1/2 left-3.5 hidden size-6 -translate-y-1/2 place-items-center rounded-md border text-xs font-semibold sm:grid [html[data-keyboard]_&]:grid">
                {index + 1}
              </kbd>
              <span dir={kind === "meaning" ? dir : "ltr"}>{option}</span>
              {state === "right" && (
                <Check
                  className="text-success absolute top-1/2 right-3.5 size-5 -translate-y-1/2"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              )}
              {state === "wrong" && (
                <X
                  className="text-danger absolute top-1/2 right-3.5 size-5 -translate-y-1/2"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </>
  );
}

/**
 * The letters question: the meaning stays on screen and the word's letters are put in order, tapped
 * or typed on the keyboard. A right word plays the achievement sound and turns green; a wrong one
 * shakes the row, turns it red and shows the right spelling under it before the round moves on.
 */
export function LettersScreen({
  s,
  word,
  seed,
  onAnswered,
  onSettled,
  phone = null,
}: {
  s: LadderStrings;
  word: LadderWord;
  seed: string;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
  phone?: PhoneScreen | null;
}) {
  const { dir } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;
  const { tiles, placed, result, place, remove, small } = useLetterTiles({
    word,
    seed,
    onAnswered,
    onSettled,
    waits: phone !== null,
  });
  const settled = useRef(onSettled);
  settled.current = onSettled;

  const grids = (
    <>
      <motion.div
        className={LETTER_GRID}
        style={letterGridVars(tiles.length)}
        dir="ltr"
        animate={result === "wrong" && !reducedMotion ? { x: SHAKE } : { x: 0 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
      >
        {tiles.map((_, slot) => {
          const tile = placed[slot];
          const placedLetter = tile === undefined ? "" : tiles[tile]!;
          const letter =
            slot === 0 && word.word[0] !== small[0] ? placedLetter.toUpperCase() : placedLetter;
          return (
            <button
              key={slot}
              type="button"
              aria-label={letter || undefined}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => letter && remove(slot)}
              className={cn(
                "grid aspect-[8/9] w-full place-items-center rounded-xl border text-[length:var(--slot-font)] font-semibold transition-colors max-sm:rounded-lg",
                letter ? "border-border bg-card" : "border-border/70 border-dashed",
                result === "right" && "border-success bg-success/10",
                result === "wrong" && "border-danger bg-danger/10",
              )}
            >
              {letter}
            </button>
          );
        })}
      </motion.div>
      <div className={LETTER_GRID} style={letterGridVars(tiles.length)} dir="ltr">
        {tiles.map((letter, index) => (
          <button
            key={index}
            type="button"
            disabled={placed.includes(index) || result !== null}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => place(index)}
            data-press=""
            className={cn(
              "bg-muted border-border grid aspect-square w-full max-w-[58px] place-items-center justify-self-center rounded-[11px] border text-[length:var(--tile-font)] font-semibold transition-opacity max-sm:rounded-lg",
              placed.includes(index) && "invisible",
            )}
          >
            {letter}
          </button>
        ))}
      </div>
    </>
  );
  if (phone)
    return (
      <>
        <RoundCard screen={phone}>
          <p className={roundStyles.meaning} dir={dir}>
            {word.term}
          </p>
          {word.definition && (
            <p className={roundStyles.definition} dir={dir}>
              {word.definition}
            </p>
          )}
          {result !== null && (
            <h1 className={roundStyles.answer} style={wordEms(word.word)} aria-live="polite">
              {word.word}
            </h1>
          )}
        </RoundCard>
        <div className={roundStyles.under}>{grids}</div>
        <RoundFoot
          screen={phone}
          onGo={result === null ? null : () => settled.current(result === "right")}
        />
      </>
    );

  return (
    <>
      <div className="flex max-w-2xl flex-col items-center gap-1.5">
        <p
          className="text-foreground text-[clamp(1.8rem,1.4rem+1.8vw,2.3rem)] leading-tight font-semibold text-balance"
          dir={dir}
        >
          {word.term}
        </p>
        {word.definition && (
          <p className="text-muted-foreground text-base" dir={dir}>
            {word.definition}
          </p>
        )}
      </div>
      {grids}
      {result === "wrong" ? (
        <p className="text-success text-2xl font-bold tracking-tight" dir="ltr" aria-live="polite">
          {word.word}
        </p>
      ) : (
        <p className="text-muted-foreground text-[13px] [html[data-keyboard]_&]:hidden" dir="auto">
          {s.lettersHint}
        </p>
      )}
    </>
  );
}

/** The typed test: only the word's sound, and the learner types it. A miss shows the right spelling and its sentence before moving on. */
function TypeScreen({
  s,
  word,
  retry,
  wrong,
  inputRef,
  fontFamily,
  onSpeak,
  onResult,
  onContinue,
  willReturn,
  phone,
}: {
  s: LadderStrings;
  word: LadderWord;
  retry: boolean;
  wrong: string | null;
  inputRef: RefObject<HTMLInputElement | null>;
  fontFamily: string | undefined;
  onSpeak: () => void;
  onResult: (correct: boolean, written: string) => void;
  onContinue: () => void;
  /** The word will be asked again a few screens later (not in the exam, and not after the last try). */
  willReturn: boolean;
  phone: PhoneScreen | null;
}) {
  const { dir, locale } = useLocale();
  useEnterToContinue(wrong !== null && !phone, onContinue);
  const parts = splitAroundWord(word.sentence, word.word);

  if (phone && wrong !== null) {
    const r = phoneVisualStrings(locale).round;
    return (
      <>
        <RoundCard screen={phone}>
          {wrong && (
            <p className={roundStyles.typed} dir="auto">
              {r.youTyped} <bdi dir="ltr">{wrong}</bdi>
            </p>
          )}
          <h1 className={roundStyles.answer} style={wordEms(word.word)} aria-live="polite">
            {word.word}
          </h1>
          <p className={roundStyles.meaning} dir={dir}>
            {word.term}
          </p>
          <RoundSentence word={word} />
          {willReturn && (
            <p className={roundStyles.definition}>
              <bdi>{r.again}</bdi>
            </p>
          )}
        </RoundCard>
        <RoundNext label={r.next} onClick={onContinue} />
      </>
    );
  }

  if (wrong !== null) {
    return (
      <div className="flex max-w-2xl flex-col items-center gap-2.5" aria-live="polite">
        {wrong && (
          <p className="text-muted-foreground text-sm" dir="auto">
            {s.youTyped("")}
            <bdi dir="ltr" className="text-danger font-semibold line-through">
              {wrong}
            </bdi>
          </p>
        )}
        <p
          className="text-success leading-none font-bold tracking-tight whitespace-nowrap"
          style={{ fontSize: fitWordSize(word.word, "clamp(3rem, 2.4rem + 3.4vw, 4.5rem)") }}
          dir="ltr"
        >
          {word.word}
        </p>
        <p className="text-muted-foreground text-base" dir={dir}>
          {word.term}
          {word.definition ? ` · ${word.definition}` : ""}
        </p>
        <p className="text-foreground/85 mt-1 text-lg" dir="ltr">
          {parts ? (
            <>
              {parts[0]}
              <span className="bg-primary/15 text-primary rounded-md px-2 py-px font-semibold">
                {parts[1]}
              </span>
              {parts[2]}
            </>
          ) : (
            word.sentence
          )}
        </p>
        {willReturn && (
          <p className="text-muted-foreground text-[13px]" dir="auto">
            {s.comesBackOnce}
          </p>
        )}
        <Button className="mt-2" size="lg" onClick={onContinue}>
          {s.next}
        </Button>
      </div>
    );
  }

  const line = (
    <div className="flex w-full max-w-2xl flex-col items-center gap-2">
      <VocabularySentence
        key={`${word.id}:${retry ? "retry" : "first"}`}
        sentence={BLANK_TOKEN}
        targetWord={word.word}
        onResult={(correct) => onResult(correct, inputRef.current?.value ?? "")}
        inputRef={inputRef}
        fontFamily={fontFamily}
        enlarged
      />
    </div>
  );
  if (phone)
    return (
      <>
        <RoundCard screen={phone}>
          <div className={roundStyles.big}>
            <RoundListen label={s.listen} onSpeak={onSpeak} />
          </div>
        </RoundCard>
        <div className={roundStyles.under}>{line}</div>
      </>
    );

  return (
    <>
      <button
        type="button"
        aria-label={s.listen}
        onMouseDown={(event) => event.preventDefault()}
        onClick={onSpeak}
        className="border-border bg-card text-primary focus-visible:ring-ring grid size-[104px] place-items-center rounded-2xl border outline-none focus-visible:ring-2"
      >
        <Volume2 className="size-9" aria-hidden="true" />
      </button>
      {line}
    </>
  );
}

/** One of the two corner arrows (left = back, right = forward, in both directions of text); dim when there is nowhere to go. */
function StepArrow({
  direction,
  label,
  disabled,
  onClick,
}: {
  direction: "back" | "forward";
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "back" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        "text-foreground bg-muted hover:bg-muted/70 flex size-7 shrink-0 items-center justify-center rounded-full transition-colors pointer-coarse:size-11",
        disabled && "text-muted-foreground/40 pointer-events-none bg-transparent",
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}
