"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CircleCheck,
  Ear,
  Eye,
  Keyboard,
  Loader2,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Square,
  Star,
  Tv,
  Volume2,
  X,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fill } from "@/lib/video-dictation/strings";
import type { PracticeMode } from "@/lib/video-dictation/shadow";
import { spokenWord } from "@/lib/video-dictation/word-times";
import type { ShadowStrings } from "@/lib/video-dictation/shadow-strings";
import { wordsToRead, type WordMark } from "@/lib/video-dictation/speech-score";
import type { VideoSentence } from "@/lib/video-dictation/types";

import { useSpeechCheck } from "./use-speech-check";

/**
 * Shadowing in a video lesson (the "videoShadowing" permission): the screens that stand in for the typed
 * sentence. Read aloud: the sentence plays, then the microphone opens and the reading is checked word by
 * word. Non-stop: the video plays on with each sentence and its meaning; a pause lets the learner type or
 * read the sentence in hand. The player, its stops and the order of the sentences stay in VideoSession;
 * these only draw and call back.
 */

const MODE_ICON = { shadow: Mic, flow: Tv, write: Keyboard } as const;

/** After a passing reading the next sentence comes by itself after this long. */
const AUTO_NEXT_MS = 1600;

export function modeLabel(mode: PracticeMode, strings: ShadowStrings): string {
  if (mode === "shadow") return strings.modeShadow;
  if (mode === "flow") return strings.modeFlow;
  return strings.modeWrite;
}

export function ModeIcon({ mode, className }: { mode: PracticeMode; className?: string }) {
  const Icon = MODE_ICON[mode];
  return <Icon className={className} aria-hidden="true" />;
}

/** Before the first play: the three ways of practising, the chosen one marked, and Start. */
export function ModeChooser({
  mode,
  modes,
  partLine,
  strings,
  onChange,
  onStart,
}: {
  mode: PracticeMode;
  modes: readonly PracticeMode[];
  /** "Part 2 of 5 · 10 sentences" for a long video, else null. */
  partLine: string | null;
  strings: ShadowStrings;
  onChange: (mode: PracticeMode) => void;
  onStart: () => void;
}) {
  const all: { id: PracticeMode; title: string; hint: string }[] = [
    { id: "shadow", title: strings.modeShadow, hint: strings.modeShadowHint },
    { id: "flow", title: strings.modeFlow, hint: strings.modeFlowHint },
    { id: "write", title: strings.modeWrite, hint: strings.modeWriteHint },
  ];
  const options = all.filter((option) => modes.includes(option.id));
  return (
    <div className="mx-auto w-full max-w-[460px]" dir="ltr">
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

/** A name or a sound the learner need not say when reading aloud: faded. */
const SKIP_CLASS = "text-foreground/30";

const MARK_CLASS: Record<WordMark, string> = {
  ok: "text-emerald-600 dark:text-emerald-400",
  close:
    "text-emerald-600/70 underline decoration-dotted underline-offset-[6px] dark:text-emerald-400/70",
  missed: "text-destructive underline decoration-2 underline-offset-[6px]",
  skip: SKIP_CLASS,
};

/**
 * The sentence in large type with its meaning under it: blurred until tapped (words hidden), lit word by
 * word while it plays, or coloured by how each word was read.
 */
function BigSentence({
  sentence,
  blurred,
  litWord,
  marks,
  strings,
  card = false,
  skip,
}: {
  sentence: VideoSentence;
  blurred: boolean;
  /** Reading aloud: the places of the names and sounds the learner need not say, shown faded. */
  skip?: readonly number[];
  /** The phone's Listen look: a bordered card, the sentence left and bold, its meaning right. */
  card?: boolean;
  /** The word being said while it plays, else null: every word in full colour. */
  litWord: number | null;
  /** How each word was read, after a check. */
  marks: WordMark[] | null;
  strings: ShadowStrings;
}) {
  const [peek, setPeek] = useState(false);
  useEffect(() => setPeek(false), [sentence.id, blurred]);
  const hidden = blurred && !peek && !marks;
  const words = sentence.en.split(/\s+/).filter(Boolean);
  return (
    <div
      className={cn(
        card
          ? "border-primary/80 bg-muted/40 rounded-[22px] border-[1.5px] px-4 pt-4 pb-3.5 text-left"
          : "text-center",
      )}
    >
      <button
        type="button"
        onClick={() => blurred && setPeek((open) => !open)}
        disabled={!blurred}
        className="block w-full cursor-default disabled:cursor-default"
        aria-label={hidden ? strings.tapToPeek : undefined}
      >
        <p
          className={cn(
            card
              ? "text-left text-[22px] leading-[1.35] font-bold transition-[filter] duration-300"
              : "lesson-sentence font-serif text-[1.55rem] leading-snug transition-[filter] duration-300 sm:text-[2.1rem] lg:text-[calc(2.8rem*var(--stage-zoom,1))] lg:leading-[1.2]",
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
                marks
                  ? MARK_CLASS[marks[at] ?? "ok"]
                  : skip?.includes(at)
                    ? SKIP_CLASS
                    : litWord !== null && (at <= litWord ? "text-primary" : "text-foreground/45"),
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
      {!hidden && sentence.ar && (
        <p
          className={cn(
            card
              ? "text-muted-foreground mt-3 text-right text-[15px] select-none"
              : "mt-2.5 text-base text-[var(--lesson-subtitle)] select-none sm:text-lg lg:text-[calc(1.4rem*var(--stage-zoom,1))]",
          )}
          dir={card ? "rtl" : "auto"}
        >
          {sentence.ar}
        </p>
      )}
      {!hidden && skip && skip.length > 0 && (
        <p
          className={cn(
            "text-muted-foreground mt-2 text-[12px] leading-snug",
            card ? "text-right" : "text-center",
          )}
          dir="auto"
        >
          {strings.skipHint}
        </p>
      )}
    </div>
  );
}

/** The round microphone button: it breathes with the learner's voice while recording; a tap stops. */
function MicButton({
  recording,
  starting,
  level,
  label,
  onClick,
}: {
  recording: boolean;
  starting: boolean;
  level: number;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative grid size-[72px] place-items-center"
    >
      {recording && (
        <span
          className="bg-primary/20 absolute inset-0 rounded-full transition-transform duration-75"
          style={{ transform: `scale(${1 + level * 0.3})` }}
          aria-hidden="true"
        />
      )}
      <span
        className={cn(
          "relative grid size-[64px] place-items-center rounded-full shadow-md transition-colors",
          recording
            ? "bg-primary text-primary-foreground"
            : "bg-primary/90 text-primary-foreground",
        )}
      >
        {starting ? (
          <Loader2 className="size-6 animate-spin" aria-hidden="true" />
        ) : recording ? (
          <Square className="size-5 fill-current" aria-hidden="true" />
        ) : (
          <Mic className="size-7" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

/**
 * Read a sentence aloud: the sentence, then (once the video has stopped) the microphone opens by itself;
 * the reading is checked and each word coloured. A passing reading goes on by itself (when `autoNext`).
 * Enter presses the main button.
 */
export function SpeakCheck({
  sentence,
  listening,
  startKey,
  hideWords,
  maxSeconds,
  strings,
  nextLabel,
  autoNext,
  extra,
  card = false,
  onListen,
  onNext,
  onVoice,
}: {
  sentence: VideoSentence;
  /** The phone's Listen look: the sentence in a bordered card, the buttons in the flow (the floating bar is below). */
  card?: boolean;
  /** The video is playing this sentence: the learner listens, the microphone waits. */
  listening: boolean;
  /** Changes each time the sentence has just been heard: the microphone opens by itself. 0 = wait for a tap. */
  startKey: number;
  hideWords: boolean;
  maxSeconds: number;
  strings: ShadowStrings;
  nextLabel: string;
  autoNext: boolean;
  /** More buttons beside Listen (the Hard star). */
  extra?: ReactNode;
  onListen: () => void;
  onNext: () => void;
  /** Seconds of the learner's voice in each finished reading. */
  onVoice: (seconds: number) => void;
}) {
  const speech = useSpeechCheck();
  const { start, reset, stop } = speech;
  const [leaving, setLeaving] = useState(false);

  // The sentence was just heard: the microphone opens. While it plays, nothing is recorded.
  useEffect(() => {
    if (listening) {
      reset();
      setLeaving(false);
      return;
    }
    if (startKey > 0) {
      setLeaving(false);
      void start(sentence.en, maxSeconds, sentence.readSkip);
    }
    // Only a new turn starts the microphone.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listening, startKey]);

  // A new sentence: nothing of the last one stays (not on the first draw, where the turn may just have begun).
  const shownIdRef = useRef(sentence.id);
  useEffect(() => {
    if (shownIdRef.current === sentence.id) return;
    shownIdRef.current = sentence.id;
    reset();
    setLeaving(false);
  }, [reset, sentence.id]);

  const result = speech.state === "result" ? speech.result : null;
  const voiceRef = useRef(onVoice);
  voiceRef.current = onVoice;
  useEffect(() => {
    if (speech.state === "result") voiceRef.current(speech.voiceSeconds);
  }, [speech.state, speech.voiceSeconds]);

  // A passing reading moves on by itself, unless the learner does something else first.
  const nextRef = useRef(onNext);
  nextRef.current = onNext;
  useEffect(() => {
    if (!autoNext || !result?.pass) return;
    setLeaving(true);
    const timer = window.setTimeout(() => nextRef.current(), AUTO_NEXT_MS);
    return () => window.clearTimeout(timer);
  }, [autoNext, result]);

  const recording = speech.state === "recording";
  const starting = speech.state === "starting";
  const busy = recording || starting || speech.state === "checking";

  const micAction = () => {
    if (recording) stop();
    else if (!starting && speech.state !== "checking") {
      void start(sentence.en, maxSeconds, sentence.readSkip);
    }
  };

  // Enter: stop the recording, or go on.
  const keyRef = useRef<() => void>(() => undefined);
  keyRef.current = () => {
    if (listening) return;
    if (recording) stop();
    else if (!busy) onNext();
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable=true]")) return;
      event.preventDefault();
      keyRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // A sentence of names and sounds only passes with nothing said.
  const nothingToRead = result !== null && wordsToRead(sentence.en, sentence.readSkip) === 0;
  const heardNothing = result !== null && !nothingToRead && result.heard.trim() === "";
  const scoreTone = result
    ? result.pass
      ? "text-emerald-600 dark:text-emerald-400"
      : "text-destructive"
    : "";

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-3 lg:max-w-[860px] lg:gap-2">
      <BigSentence
        sentence={sentence}
        blurred={hideWords && !result}
        litWord={null}
        marks={result && !heardNothing ? result.marks : null}
        strings={strings}
        card={card}
        skip={sentence.readSkip}
      />

      <div
        className={cn(
          "flex flex-col items-center justify-center gap-1.5",
          card ? "min-h-[6.5rem]" : "min-h-[7.5rem]",
        )}
        aria-live="polite"
      >
        {listening ? (
          <p className="text-muted-foreground inline-flex items-center gap-1.5 text-[13px]">
            <Ear className="size-4" aria-hidden="true" />
            <span dir="auto">{strings.listenFirst}</span>
          </p>
        ) : speech.state === "checking" ? (
          <p className="text-muted-foreground inline-flex items-center gap-2 text-[13px]">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span dir="auto">{strings.checking}</span>
          </p>
        ) : result ? (
          <div className="flex flex-col items-center gap-1 text-center">
            {heardNothing ? (
              <p className="text-destructive text-[14px]" dir="auto">
                {strings.nothingHeard}
              </p>
            ) : nothingToRead ? (
              <p className="text-muted-foreground text-[14px]" dir="auto">
                {strings.nothingToRead}
              </p>
            ) : (
              <>
                <p
                  className={cn(
                    "flex items-baseline gap-2 text-[22px] leading-none font-bold",
                    scoreTone,
                  )}
                  dir="ltr"
                >
                  <span className="tabular-nums">{result.score}%</span>
                  <span dir="auto">
                    {result.pass
                      ? result.score >= 95
                        ? strings.great
                        : strings.good
                      : strings.tryAgainTitle}
                  </span>
                </p>
                <p className="text-muted-foreground max-w-[460px] text-[12px] leading-snug">
                  <span className="block" dir="auto">
                    {strings.heard}
                  </span>
                  <span className="text-foreground/80 block italic" dir="ltr">
                    “{result.heard}”
                  </span>
                </p>
                {leaving && (
                  <p className="text-muted-foreground text-[12px]" dir="auto">
                    {strings.movingOn}
                  </p>
                )}
              </>
            )}
          </div>
        ) : speech.state === "denied" || speech.state === "unsupported" ? (
          <p className="text-destructive inline-flex max-w-[440px] items-start gap-2 text-center text-[13px]">
            <MicOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span dir="auto">
              {speech.state === "denied" ? strings.micDenied : strings.micUnsupported}
            </span>
          </p>
        ) : (
          <>
            <MicButton
              recording={recording}
              starting={starting}
              level={speech.level}
              label={recording ? strings.tapToFinish : strings.tapToSpeak}
              onClick={micAction}
            />
            <p className="text-[13px] font-medium" dir="auto">
              {starting
                ? strings.micStarting
                : recording
                  ? strings.readNow
                  : speech.state === "failed"
                    ? strings.checkFailed
                    : strings.tapToSpeak}
            </p>
            {recording && (
              <p className="text-muted-foreground text-[11px]" dir="auto">
                {strings.tapToFinish}
              </p>
            )}
          </>
        )}
      </div>

      {/* In the phone's scrolling sentence box the buttons stay at its foot, never scrolled away. */}
      <div
        className={cn(
          card ? "pb-2" : "bg-background sticky bottom-0 z-10 pt-2 pb-1 lg:static lg:pt-0",
        )}
      >
        <div className="mx-auto flex w-full max-w-[460px] gap-2" dir="ltr">
          <button
            type="button"
            onClick={() => {
              setLeaving(false);
              onListen();
            }}
            disabled={listening}
            className={cn(buttonVariants({ variant: "outline" }), "flex-1 px-2")}
          >
            <Volume2 className="size-4" aria-hidden="true" />
            <span dir="auto">{strings.listenAgain}</span>
          </button>
          {result && (
            <button
              type="button"
              onClick={() => {
                setLeaving(false);
                void start(sentence.en, maxSeconds);
              }}
              className={cn(buttonVariants({ variant: "outline" }), "flex-1 px-2")}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              <span dir="auto">{strings.readAgain}</span>
            </button>
          )}
          {extra}
          <button
            type="button"
            onClick={onNext}
            disabled={listening}
            className={cn(
              buttonVariants({ variant: result?.pass ? "default" : "outline" }),
              "flex-[1.4] px-2",
            )}
          >
            <span dir="auto">{nextLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** The Hard star as a button of the row. */
export function HardButton({
  hard,
  strings,
  onToggle,
}: {
  hard: boolean;
  strings: ShadowStrings;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={hard}
      aria-label={strings.hard}
      title={strings.hard}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon" }),
        "shrink-0",
        hard && "border-primary bg-brand-muted text-primary",
      )}
    >
      <Star className={cn("size-4", hard && "fill-current")} aria-hidden="true" />
    </button>
  );
}

/**
 * Non-stop: the video plays on and the sentence being said is shown large with its meaning, its words lit
 * as they are said. A pause (here or on the video) offers to type or read the sentence in hand.
 */
export function FlowPanel({
  sentence,
  playing,
  task,
  hideWords,
  strings,
  getTime,
  typer,
  speak,
  onPlay,
  onPause,
  onPrevious,
  onNextSentence,
  onTask,
}: {
  sentence: VideoSentence;
  playing: boolean;
  /** While paused: what the learner chose to do with the sentence. */
  task: "type" | "say" | null;
  hideWords: boolean;
  strings: ShadowStrings;
  getTime: () => number | undefined;
  /** The typing field of the sentence (Type it). */
  typer: ReactNode;
  /** The reading check of the sentence (Read it). */
  speak: ReactNode;
  onPlay: () => void;
  onPause: () => void;
  onPrevious: () => void;
  onNextSentence: () => void;
  onTask: (task: "type" | "say") => void;
}) {
  // The lit word is kept with its sentence, so a new sentence never shows the last one's word for a frame.
  const [litAt, setLit] = useState<{ id: string; at: number | null } | null>(null);
  useEffect(() => {
    if (!playing) {
      setLit(null);
      return;
    }
    let frame = 0;
    const tick = () => {
      const time = getTime();
      // Only a measured word is lit: null when the sentence has no measured word times.
      const at = time === undefined ? null : spokenWord(sentence, time);
      // The same word again keeps the same state: no new render on every frame.
      setLit((was) => (was?.id === sentence.id && was.at === at ? was : { id: sentence.id, at }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [getTime, playing, sentence]);

  // Space pauses and plays (outside a typing field).
  const toggleRef = useRef<() => void>(() => undefined);
  toggleRef.current = playing ? onPause : onPlay;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== " " || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, button, [contenteditable=true]")) return;
      event.preventDefault();
      toggleRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!playing && task === "say") return <>{speak}</>;

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-3 lg:max-w-[860px] lg:gap-2">
      {!playing && task === "type" ? (
        typer
      ) : (
        <>
          {!playing && (
            <p className="text-muted-foreground text-center text-[12px]" dir="auto">
              {strings.pausedHint}
            </p>
          )}
          <BigSentence
            sentence={sentence}
            blurred={hideWords}
            litWord={playing && litAt?.id === sentence.id ? litAt.at : null}
            marks={null}
            strings={strings}
          />
        </>
      )}

      <div className="bg-background sticky bottom-0 z-10 flex flex-col items-center gap-2 pt-2 pb-1 lg:static lg:pt-1">
        {!playing && task === null && (
          <div className="mx-auto flex w-full max-w-[460px] gap-2" dir="ltr">
            <button
              type="button"
              onClick={() => onTask("type")}
              className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
            >
              <Keyboard className="size-4" aria-hidden="true" />
              <span dir="auto">{strings.typeIt}</span>
            </button>
            <button
              type="button"
              onClick={() => onTask("say")}
              className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
            >
              <Mic className="size-4" aria-hidden="true" />
              <span dir="auto">{strings.sayIt}</span>
            </button>
          </div>
        )}
        <div className="flex items-center justify-center gap-3" dir="ltr">
          <button
            type="button"
            onClick={onPrevious}
            aria-label={strings.previous}
            title={strings.previous}
            className="text-muted-foreground hover:text-foreground grid size-11 place-items-center rounded-full"
          >
            <SkipBack className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={playing ? onPause : onPlay}
            aria-label={playing ? strings.pause : strings.resume}
            title={playing ? strings.pause : strings.resume}
            className="bg-primary text-primary-foreground grid size-14 place-items-center rounded-full shadow-md"
          >
            {playing ? (
              <Pause className="size-6 fill-current" aria-hidden="true" />
            ) : (
              <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onNextSentence}
            aria-label={strings.next}
            title={strings.next}
            className="text-muted-foreground hover:text-foreground grid size-11 place-items-center rounded-full"
          >
            <SkipForward className="size-5" aria-hidden="true" />
          </button>
        </div>
        {playing && (
          <p className="text-muted-foreground text-[11px]" dir="auto">
            {strings.flowHint}
          </p>
        )}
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
