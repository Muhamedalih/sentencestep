"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CircleCheck,
  Ear,
  Eye,
  Keyboard,
  Mic,
  Repeat,
  RotateCcw,
  Shuffle,
  Star,
  X,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fill } from "@/lib/video-dictation/strings";
import { spokenWordIndex, type PracticeMode, type ShadowStep } from "@/lib/video-dictation/shadow";
import type { ShadowStrings } from "@/lib/video-dictation/shadow-strings";
import type { VideoSentence } from "@/lib/video-dictation/types";

/**
 * Shadowing in a video lesson (the "videoShadowing" permission): the screens that stand in for the typed
 * sentence when the learner says it aloud. The player, its stops and the order of the sentences stay in
 * VideoSession; these only draw and call back.
 */

const MODE_ICON = { shadow: Mic, write: Keyboard, mix: Shuffle } as const;

export function modeLabel(mode: PracticeMode, strings: ShadowStrings): string {
  if (mode === "shadow") return strings.modeShadow;
  if (mode === "write") return strings.modeWrite;
  return strings.modeMix;
}

/** Before the first play: the three ways of practising, the chosen one marked, and Start. */
export function ModeChooser({
  mode,
  partLine,
  strings,
  onChange,
  onStart,
}: {
  mode: PracticeMode;
  /** "Part 2 of 5 · 10 sentences" for a long video, else null. */
  partLine: string | null;
  strings: ShadowStrings;
  onChange: (mode: PracticeMode) => void;
  onStart: () => void;
}) {
  const options: { id: PracticeMode; title: string; hint: string }[] = [
    { id: "shadow", title: strings.modeShadow, hint: strings.modeShadowHint },
    { id: "write", title: strings.modeWrite, hint: strings.modeWriteHint },
    { id: "mix", title: strings.modeMix, hint: strings.modeMixHint },
  ];
  return (
    <div className="mx-auto w-full max-w-[440px]" dir="ltr">
      {partLine && (
        <p className="text-muted-foreground mb-1 text-center text-[12px]" dir="auto">
          {partLine}
        </p>
      )}
      <p className="mb-3 text-center text-[15px] font-semibold" dir="auto">
        {strings.chooseTitle}
      </p>
      <div className="flex flex-col gap-2" role="radiogroup" aria-label={strings.chooseTitle}>
        {options.map((option) => {
          const Icon = MODE_ICON[option.id];
          const on = option.id === mode;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(option.id)}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors",
                on ? "border-primary bg-brand-muted" : "border-border hover:bg-muted/50",
              )}
            >
              <Icon
                className={cn("size-5 shrink-0", on ? "text-primary" : "text-muted-foreground")}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold" dir="auto">
                  {option.title}
                </span>
                <span className="text-muted-foreground block text-[12px]" dir="auto">
                  {option.hint}
                </span>
              </span>
              {on && <CircleCheck className="text-primary size-5 shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onStart}
        className={cn(buttonVariants({ size: "lg" }), "mt-4 w-full")}
      >
        <span dir="auto">{strings.start}</span>
      </button>
    </div>
  );
}

/** The three steps of a sentence, the one in hand outlined. */
function Steps({ step, strings }: { step: ShadowStep; strings: ShadowStrings }) {
  const names = [strings.stepListen, strings.stepBlind, strings.stepTogether];
  return (
    <div className="flex gap-1.5" dir="ltr">
      {names.map((name, at) => (
        <div
          key={name}
          className={cn(
            "flex-1 rounded-xl border py-1.5 text-center text-[12px]",
            at < step && "bg-brand-muted text-primary border-transparent",
            at === step && "border-primary text-foreground border-[1.5px] font-semibold",
            at > step && "border-border text-muted-foreground",
          )}
        >
          <span dir="auto">
            {at + 1} {name}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A ring that empties over `seconds`, the seconds left in its middle; calls onDone once at the end. */
function TurnRing({
  seconds,
  label,
  onDone,
}: {
  seconds: number;
  label: string;
  onDone: () => void;
}) {
  const [left, setLeft] = useState(seconds);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    const started = performance.now();
    let frame = 0;
    const tick = () => {
      const remaining = Math.max(0, seconds - (performance.now() - started) / 1000);
      setLeft(remaining);
      if (remaining <= 0) {
        doneRef.current();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seconds]);
  const radius = 40;
  const length = 2 * Math.PI * radius;
  const share = seconds > 0 ? left / seconds : 0;
  return (
    <div className="relative mx-auto size-20" aria-live="polite">
      <svg viewBox="0 0 96 96" className="size-20 -rotate-90" aria-hidden="true">
        <circle cx="48" cy="48" r={radius} className="stroke-muted" strokeWidth="7" fill="none" />
        <circle
          cx="48"
          cy="48"
          r={radius}
          className="stroke-primary"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - share)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[20px] font-semibold tabular-nums">{Math.ceil(left)}</span>
        <span className="text-muted-foreground mt-1 text-[11px]" dir="auto">
          {label}
        </span>
      </div>
    </div>
  );
}

/** The sentence: shown, blurred until tapped, or lit word by word while it plays (Together). */
function ShadowSentence({
  sentence,
  blurred,
  litWord,
  strings,
}: {
  sentence: VideoSentence;
  blurred: boolean;
  /** The word being said (Together, while it plays), else null: every word in full colour. */
  litWord: number | null;
  strings: ShadowStrings;
}) {
  const [peek, setPeek] = useState(false);
  useEffect(() => setPeek(false), [sentence.id, blurred]);
  const hidden = blurred && !peek;
  const words = sentence.en.split(/\s+/).filter(Boolean);
  return (
    <div className="text-center">
      <button
        type="button"
        onClick={() => blurred && setPeek((open) => !open)}
        disabled={!blurred}
        className="block w-full cursor-default disabled:cursor-default"
        aria-label={hidden ? strings.tapToPeek : undefined}
      >
        <p
          className={cn(
            "lesson-sentence font-serif text-[1.6rem] leading-snug transition-[filter] duration-300 sm:text-[2.2rem] lg:text-[calc(3rem*var(--stage-zoom,1))] lg:leading-[1.2]",
            hidden && "blur-[7px] select-none",
            blurred && "cursor-pointer",
          )}
          dir="ltr"
        >
          {words.map((word, at) => (
            <span
              key={`${at}-${word}`}
              className={cn(
                "transition-colors duration-150",
                litWord !== null && (at <= litWord ? "text-primary" : "text-muted-foreground"),
              )}
            >
              {word}
              {at < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </button>
      {hidden && (
        <span className="text-muted-foreground mt-2 inline-flex items-center gap-1 text-[12px]">
          <Eye className="size-3.5" aria-hidden="true" />
          <span dir="auto">{strings.tapToPeek}</span>
        </span>
      )}
      {!blurred && (
        <p
          className="mt-3 text-base text-[var(--lesson-subtitle)] select-none sm:text-lg lg:text-[calc(1.5rem*var(--stage-zoom,1))]"
          dir="rtl"
        >
          {sentence.ar}
        </p>
      )}
    </div>
  );
}

/**
 * One sentence said aloud. While it plays: the steps and the sentence (blurred in Blind, lit word by word
 * in Together). Once the video stops: in Listen and Blind a ring as long as the learner's turn, in
 * Together the choice to go again or on. Enter presses the main button.
 */
export function ShadowPanel({
  sentence,
  step,
  playing,
  turnSeconds,
  turnId,
  hideWords,
  hard,
  auto,
  repeats,
  strings,
  getTime,
  onTurnDone,
  onAgain,
  onNextStep,
  onNextSentence,
  onToggleHard,
  onToggleAuto,
  onRepeats,
}: {
  sentence: VideoSentence;
  step: ShadowStep;
  /** The sentence is playing (true) or the video has stopped after it (false). */
  playing: boolean;
  turnSeconds: number;
  /** Changes with every new turn, so the ring starts again. */
  turnId: number;
  hideWords: boolean;
  hard: boolean;
  auto: boolean;
  repeats: number;
  strings: ShadowStrings;
  getTime: () => number | undefined;
  onTurnDone: () => void;
  onAgain: () => void;
  onNextStep: () => void;
  onNextSentence: () => void;
  onToggleHard: () => void;
  onToggleAuto: () => void;
  onRepeats: (times: number) => void;
}) {
  // Together, while the sentence plays: the word being said, read from the player on every frame.
  const [lit, setLit] = useState<number | null>(null);
  const together = step === 2 && !auto;
  useEffect(() => {
    if (!together || !playing) {
      setLit(null);
      return;
    }
    let frame = 0;
    const tick = () => {
      const time = getTime();
      setLit(
        time === undefined
          ? -1
          : spokenWordIndex(sentence.en, sentence.startSeconds, sentence.endSeconds, time),
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [getTime, playing, sentence, together]);

  const turn = !playing && !together;
  const main = together || auto ? onNextSentence : onNextStep;
  const mainLabel = together || auto ? strings.nextSentence : strings.nextStep;

  const mainRef = useRef(main);
  mainRef.current = main;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable=true]")) return;
      event.preventDefault();
      mainRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-3 lg:max-w-[820px] lg:gap-2">
      <div className="mx-auto w-full max-w-[440px]">
        {auto ? (
          <div className="flex items-center justify-center gap-2" dir="ltr">
            <span className="text-muted-foreground text-[12px]" dir="auto">
              {strings.autoHint}
            </span>
          </div>
        ) : (
          <Steps step={step} strings={strings} />
        )}
      </div>

      <ShadowSentence
        sentence={sentence}
        blurred={hideWords || (step === 1 && !auto)}
        litWord={together && playing ? lit : null}
        strings={strings}
      />

      <div className="flex min-h-[6.75rem] flex-col items-center justify-center">
        {playing ? (
          together ? (
            <div className="text-center">
              <p className="text-[15px] font-semibold" dir="auto">
                {strings.togetherTitle}
              </p>
              <p className="text-muted-foreground text-[12px]" dir="auto">
                {strings.togetherHint}
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground inline-flex items-center gap-1.5 text-[13px]">
              <Ear className="size-4" aria-hidden="true" />
              <span dir="auto">{strings.listenFirst}</span>
            </p>
          )
        ) : turn ? (
          <>
            <TurnRing
              key={turnId}
              seconds={turnSeconds}
              label={strings.yourTurn}
              onDone={onTurnDone}
            />
            <p className="text-muted-foreground mt-1 text-[12px]" dir="auto">
              {strings.sayItNow}
            </p>
          </>
        ) : (
          <p className="text-muted-foreground text-[13px]" dir="auto">
            {strings.togetherTitle}
          </p>
        )}
      </div>

      {/* In the phone's scrolling sentence box the buttons stay at its foot, never scrolled away. */}
      <div className="bg-background sticky bottom-0 z-10 flex flex-col gap-2 pt-2 pb-1 lg:static lg:pt-0">
        <div className="mx-auto flex w-full max-w-[440px] gap-2" dir="ltr">
          <button
            type="button"
            onClick={onAgain}
            className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            <span dir="auto">{strings.again}</span>
          </button>
          <button
            type="button"
            onClick={onToggleHard}
            aria-pressed={hard}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "flex-1",
              hard && "border-primary bg-brand-muted text-primary",
            )}
          >
            <Star className={cn("size-4", hard && "fill-current")} aria-hidden="true" />
            <span dir="auto">{strings.hard}</span>
          </button>
          <button type="button" onClick={main} className={cn(buttonVariants(), "flex-[1.6]")}>
            <span dir="auto">{mainLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mx-auto flex items-center gap-1.5" dir="ltr">
          <button
            type="button"
            onClick={onToggleAuto}
            aria-pressed={auto}
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[12px] transition-colors",
              auto
                ? "border-primary bg-brand-muted text-primary"
                : "border-border text-muted-foreground",
            )}
          >
            <Repeat className="size-3.5" aria-hidden="true" />
            <span dir="auto">{strings.auto}</span>
          </button>
          {auto &&
            [1, 2, 3].map((times) => (
              <button
                key={times}
                type="button"
                onClick={() => onRepeats(times)}
                aria-pressed={repeats === times}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[12px] tabular-nums transition-colors",
                  repeats === times
                    ? "border-primary bg-brand-muted text-primary"
                    : "border-border text-muted-foreground",
                )}
              >
                {fill(strings.repeatTimes, { n: times })}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}

/** The transcript of the part (or the whole video): tap a line to go to it, a star marks a hard one. */
export function TranscriptSheet({
  sentences,
  from,
  to,
  current,
  hard,
  onlyHard,
  strings,
  onJump,
  onToggleHard,
  onHardOnly,
  onAll,
  onClose,
}: {
  sentences: VideoSentence[];
  from: number;
  to: number;
  current: number;
  hard: ReadonlySet<number>;
  onlyHard: boolean;
  strings: ShadowStrings;
  onJump: (index: number) => void;
  onToggleHard: (index: number) => void;
  onHardOnly: () => void;
  onAll: () => void;
  onClose: () => void;
}) {
  const currentRef = useRef<HTMLLIElement>(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: "center" });
  }, []);
  const rows = sentences.slice(from, to).map((sentence, at) => ({ sentence, index: from + at }));
  const hardCount = [...hard].filter((index) => index >= from && index < to).length;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label={strings.close}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={strings.transcript}
        className="bg-background border-border relative flex max-h-[80svh] w-full max-w-[560px] flex-col rounded-t-3xl border sm:rounded-3xl"
        dir="ltr"
      >
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <p className="text-[15px] font-semibold" dir="auto">
            {strings.transcript}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.close}
            className="text-muted-foreground grid size-9 place-items-center rounded-full"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ol className="min-h-0 flex-1 overflow-y-auto px-3">
          {rows.map(({ sentence, index }) => {
            const on = index === current;
            const marked = hard.has(index);
            return (
              <li
                key={sentence.id}
                ref={on ? currentRef : undefined}
                className={cn(
                  "flex items-start gap-2 rounded-xl px-2 py-1",
                  on && "bg-brand-muted",
                )}
              >
                <button
                  type="button"
                  onClick={() => onJump(index)}
                  className="flex min-w-0 flex-1 items-start gap-3 py-1.5 text-left"
                >
                  <span className="text-muted-foreground w-9 shrink-0 pt-0.5 text-[11px] tabular-nums">
                    {formatTime(sentence.startSeconds)}
                  </span>
                  <span
                    className={cn("text-[14px] leading-snug", on && "text-primary font-medium")}
                  >
                    {sentence.en}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleHard(index)}
                  aria-pressed={marked}
                  aria-label={strings.hard}
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full",
                    marked ? "text-primary" : "text-muted-foreground/60",
                  )}
                >
                  <Star className={cn("size-4", marked && "fill-current")} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>
        <div className="flex gap-2 px-5 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {onlyHard ? (
            <button
              type="button"
              onClick={onAll}
              className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
            >
              <span dir="auto">{strings.allSentences}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onHardOnly}
              disabled={hardCount === 0}
              className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
            >
              <Star className="size-4" aria-hidden="true" />
              <span dir="auto">{fill(strings.hardOnly, { n: hardCount })}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/** The end of a part, of the hard sentences, or of the whole video: minutes spoken, sentences, the hard ones. */
export function PartFinish({
  title,
  subtitle,
  minutes,
  count,
  hardSentences,
  strings,
  nextLabel,
  onNext,
  nextHref,
  onRedoHard,
}: {
  title: string;
  subtitle: string;
  minutes: number;
  count: number;
  hardSentences: VideoSentence[];
  strings: ShadowStrings;
  /** The main button: the next part (onNext) or the next video (nextHref). */
  nextLabel: string | null;
  onNext: (() => void) | null;
  nextHref: string | null;
  onRedoHard: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col gap-5 pt-6" dir="ltr">
      <div className="text-center">
        <h1 className="text-2xl font-bold" dir="auto">
          {title}
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">{subtitle}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-muted/50 rounded-2xl p-4">
          <p className="text-muted-foreground text-[12px]" dir="auto">
            {strings.spoken}
          </p>
          <p className="text-2xl font-bold tabular-nums" dir="auto">
            {fill(strings.minutes, { n: minutes })}
          </p>
        </div>
        <div className="bg-muted/50 rounded-2xl p-4">
          <p className="text-muted-foreground text-[12px]" dir="auto">
            {strings.sentences}
          </p>
          <p className="text-2xl font-bold tabular-nums">{count}</p>
        </div>
      </div>
      <div>
        <p className="mb-2 text-[13px] font-semibold" dir="auto">
          {strings.hardForYou}
        </p>
        {hardSentences.length === 0 ? (
          <p className="text-muted-foreground text-[13px]" dir="auto">
            {strings.noHard}
          </p>
        ) : (
          <ul className="divide-border divide-y">
            {hardSentences.map((sentence) => (
              <li key={sentence.id} className="flex items-start gap-2 py-2 text-[14px]">
                <Star
                  className="text-primary mt-0.5 size-4 shrink-0 fill-current"
                  aria-hidden="true"
                />
                <span>{sentence.en}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-auto flex flex-col gap-2 pb-6">
        <div className="flex gap-2">
          {hardSentences.length > 0 && (
            <button
              type="button"
              onClick={onRedoHard}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "flex-1")}
            >
              <span dir="auto">{fill(strings.redoHard, { n: hardSentences.length })}</span>
            </button>
          )}
          {nextLabel && onNext && (
            <button
              type="button"
              onClick={onNext}
              className={cn(buttonVariants({ size: "lg" }), "flex-1")}
            >
              <span dir="auto">{nextLabel}</span>
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          )}
          {nextLabel && !onNext && nextHref && (
            <Link href={nextHref} className={cn(buttonVariants({ size: "lg" }), "flex-1")}>
              <span dir="auto">{nextLabel}</span>
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          )}
        </div>
        <Link href="/learn/video" className={cn(buttonVariants({ variant: "ghost" }), "w-full")}>
          <span dir="auto">{strings.backToLibrary}</span>
        </Link>
      </div>
    </div>
  );
}
