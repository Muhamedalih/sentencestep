"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

import { tone } from "@/components/level-test/sounds";
import { useLocale } from "@/components/providers/locale-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { Spark } from "@/components/spark/spark";
import type { FinishRun } from "@/components/words/ladder/ladder-finish";
import { useSpeakWord } from "@/components/words/ladder/ladder-finish-fan";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { useAnnounceLessonFinished, type WordsFinished } from "@/lib/billing/lesson-finished";
import { topicName, wordsFinished } from "@/lib/billing/words-result";
import { stairSteps } from "@/lib/streak-flame/signal";
import { cn } from "@/lib/utils";
import { stageFinishStrings } from "@/lib/word-acts/finish-strings";
import type { Acts } from "@/lib/word-acts/use-acts";
import { ladderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";

import { Picture, StageFrame, playPicture, stageCss as css, useTextDir } from "./stage";

/** The learner's days in a row, once the server has said them. `lit`: this round is what lit today. */
export interface StageStreak {
  days: number;
  frozen: number;
  lit: boolean;
}

/** What comes after the round. */
export interface StageNext {
  /** How many new words it teaches, asked when the page is drawn. */
  count: () => number;
  /** It belongs to another topic. */
  newTopic: boolean;
}

/** The mock-up's times: «شرارة» sets off, then one step every beat; a step lights as she lands on it. */
const FIRST_HOP_MS = 300;
const FIRST_STEP_MS = 500;
const BEAT_MS = 430;
const NOTES = [523, 587, 659, 784, 880];
const DAY_NOTE = 988;
/** When everything on the page stands still, for five words. */
export const FINISH_SETTLED_MS = FIRST_STEP_MS + 5 * BEAT_MS + 1000;

/**
 * The one page after a round (permission wordActs): the round's words stand on the site's staircase with
 * their pictures, «شرارة» climbs it, and the days in a row are a small staircase in the corner. There is
 * always a way on.
 */
export function StageRoundEnd({
  words,
  runs,
  acts,
  done,
  total,
  title,
  supportTitle,
  bankFeed,
  voiceId,
  repeat,
  streak,
  next,
  onNext,
  onExam,
  mixed,
}: {
  words: LadderWord[];
  runs: Record<string, FinishRun>;
  acts: Acts;
  /** Words of the topic known before the round, without the round's own. */
  done: number;
  total: number;
  title: string;
  supportTitle?: string;
  bankFeed: boolean;
  voiceId: string | null;
  /** Every word of the round was known before it. */
  repeat: boolean;
  streak: StageStreak | null;
  /** Null = the way on leads back to the words. */
  next: StageNext | null;
  onNext: (finished: WordsFinished) => void;
  /** Null = no exam (one word opened from the list). */
  onExam: (() => void) | null;
  mixed: boolean;
}) {
  const { locale } = useLocale();
  const dir = useTextDir();
  const s = ladderStrings(locale);
  const t = stageFinishStrings(locale);
  const sound = useTypingSoundSettings();
  const still = useReducedMotion() ?? false;
  const { speak } = useSpeakWord(voiceId);

  const shown = words.slice(0, NOTES.length);
  const right = words.filter((word) => runs[word.id]?.typedRight).length;
  const after = Math.min(total, done + (repeat ? words.length : right));
  const topicDone = !mixed && !repeat && total > 0 && after >= total;
  const topic = topicName({ title, supportTitle }, locale);
  const finished: WordsFinished = {
    ...wordsFinished({ title: topic, done: after, total, mixed }),
    waits: { topicDone },
  };
  // The subscribe page never opens by itself here: it may come after «Continue» (see askSubscribePage).
  useAnnounceLessonFinished(true, finished);

  const { at, on, settled, picRefs } = useClimb({
    count: shown.length,
    still,
    volume: sound.enabled ? sound.volume : 0,
    playStep: (index) => {
      const word = shown[index]!;
      const pic = acts.pic(word.id);
      if (pic && (repeat || runs[word.id]?.typedRight))
        playPicture(picRefs.current[index] ?? null, pic);
    },
  });

  const [pressed, setPressed] = useState(false);
  const go = () => {
    if (pressed) return;
    setPressed(true);
    onNext(finished);
  };
  // A second Enter, meant for the round's last screen, must not leave a page that has just opened.
  useEnterToContinue(!pressed, go, 900);

  return (
    <StageFrame>
      <div className={css.fin}>
        <div className={cn(css.fh, css.soft)} dir={dir}>
          <h2>
            {topicDone
              ? t.topicDone
              : repeat
                ? t.reviewed(words.length)
                : right > 0
                  ? t.gained(right)
                  : t.roundOver}
          </h2>
          <p>
            {mixed ? (
              bankFeed ? (
                s.savedToWords
              ) : (
                s.savedProgress
              )
            ) : (
              <>
                <bdi>{topic}</bdi> · {t.progress(after, total)}
              </>
            )}
          </p>
        </div>

        <ol className={css.stairs} dir="ltr">
          {shown.map((word, index) => {
            const pic = acts.pic(word.id);
            const lost = !repeat && !runs[word.id]?.typedRight;
            return (
              <li
                key={word.id}
                className={css.st}
                style={{ "--i": index } as CSSProperties}
                data-on={on > index ? "" : undefined}
                data-lost={lost ? "" : undefined}
              >
                {pic && (
                  <Picture
                    pic={pic}
                    boxRef={(node) => {
                      picRefs.current[index] = node;
                    }}
                  />
                )}
                <button
                  type="button"
                  className={css.tr}
                  aria-label={`${word.word}: ${s.listen}`}
                  onClick={() => {
                    void speak(word);
                    if (pic && !still) playPicture(picRefs.current[index] ?? null, pic);
                  }}
                >
                  <b
                    lang="en"
                    style={{ "--ems": Math.max(1, word.word.length) * 0.58 } as CSSProperties}
                  >
                    {word.word}
                  </b>
                  <small dir={dir}>{word.term}</small>
                  {lost ? (
                    <em data-back="" dir={dir}>
                      {t.comesBack}
                    </em>
                  ) : (
                    <em>
                      <Check strokeWidth={3} aria-hidden="true" />
                    </em>
                  )}
                </button>
                {at === index && <Hopper first={index === 0} still={still} />}
              </li>
            );
          })}
        </ol>

        <div className={css.foot} dir="ltr">
          <div className={css.day} data-here={streak ? "" : undefined}>
            {streak && (
              <DayStairs streak={streak} settled={settled} label={t.streak(streak.days)} />
            )}
          </div>
          <div className={css.ways}>
            {onExam && (
              <button type="button" className={css.btn} data-quiet="" onClick={onExam}>
                <span dir="auto">{s.exam}</span>
              </button>
            )}
            <button
              type="button"
              className={cn(css.btn, css.main)}
              dir={dir}
              aria-busy={pressed || undefined}
              onClick={go}
            >
              <span>
                {t.goOn}
                <small>
                  {next ? (next.newTopic ? t.nextTopic : t.newWords(next.count())) : t.toWords}
                </small>
              </span>
              <kbd aria-hidden="true">Enter</kbd>
            </button>
          </div>
        </div>
      </div>
    </StageFrame>
  );
}

/** The climb: which step «شرارة» stands on, how many are lit, and whether it is over. */
export function useClimb({
  count,
  still,
  volume,
  playStep,
}: {
  count: number;
  still: boolean;
  volume: number;
  playStep: (index: number) => void;
}): {
  at: number;
  on: number;
  settled: boolean;
  picRefs: RefObject<(HTMLDivElement | null)[]>;
} {
  const [at, setAt] = useState(-1);
  const [on, setOn] = useState(0);
  const [settled, setSettled] = useState(false);
  const picRefs = useRef<(HTMLDivElement | null)[]>([]);
  const live = useRef({ volume, playStep });
  live.current = { volume, playStep };
  useEffect(() => {
    if (still) {
      setAt(count - 1);
      setOn(count);
      setSettled(true);
      return;
    }
    const timers: number[] = [];
    const later = (ms: number, then: () => void) => timers.push(window.setTimeout(then, ms));
    for (let index = 0; index < count; index++) {
      later(FIRST_HOP_MS + index * BEAT_MS, () => setAt(index));
      later(FIRST_STEP_MS + index * BEAT_MS, () => {
        setOn(index + 1);
        live.current.playStep(index);
        if (live.current.volume > 0) tone(NOTES[index]!, 0.3, 0.07 * live.current.volume);
      });
    }
    later(FIRST_STEP_MS + count * BEAT_MS + 50, () => setSettled(true));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [count, still]);
  return { at, on, settled, picRefs };
}

/** Where «شرارة» stood a moment ago, for the arc of her next hop. */
let stoodAt: DOMRect | null = null;

/** «شرارة» on her step: she comes in one arc from the step before (the first time from beside the stairs). */
export function Hopper({
  first,
  still,
  className = css.hop,
}: {
  first: boolean;
  still: boolean;
  /** Where she stands, and her size; the page after a round has its own. */
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const to = node.getBoundingClientRect();
    const from = first ? null : stoodAt;
    stoodAt = to;
    if (still) return;
    const x = from ? from.left - to.left : -1.4 * to.width;
    const y = from ? from.top - to.top : 0;
    node.animate(
      [
        { transform: `translate(${x}px,${y}px)`, opacity: from ? 1 : 0 },
        {
          transform: `translate(${x / 2}px,${Math.min(y, 0) - to.height / 2}px)`,
          opacity: 1,
          easing: "ease-in",
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 340, easing: "ease-out" },
    );
  }, [first, still]);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <Spark face="happy" still />
    </div>
  );
}

/** The last seven days as seven small steps; today's rises when the climb is over, if this round lit it. */
export function DayStairs({
  streak,
  settled,
  label,
}: {
  streak: StageStreak;
  settled: boolean;
  label: string;
}) {
  const dir = useTextDir();
  const sound = useTypingSoundSettings();
  const lights = streak.lit && settled;
  const volume = sound.enabled ? sound.volume : 0;
  const played = useRef(false);
  useEffect(() => {
    if (!lights || played.current) return;
    played.current = true;
    if (volume > 0) tone(DAY_NOTE, 0.3, 0.07 * volume);
  }, [lights, volume]);
  return (
    <>
      <span className={cn(css.flame, lights && css.pop)} aria-hidden="true">
        <Spark face="happy" still />
      </span>
      <span className={css.mini} aria-hidden="true">
        {stairSteps(streak.days, streak.frozen).map((state, index) => (
          <i
            key={index}
            className={state === "today" && lights ? css.pop : undefined}
            data-s={state === "today" && streak.lit && !settled ? "miss" : state}
            style={{ "--k": index } as CSSProperties}
          />
        ))}
      </span>
      <b dir={dir}>{label}</b>
    </>
  );
}
