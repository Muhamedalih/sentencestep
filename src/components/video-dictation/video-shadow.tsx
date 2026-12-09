"use client";

import Link from "next/link";
import { Fragment, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CircleCheck,
  Headphones,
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
  SquarePen,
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
import { LaptopFit, useLaptopBoxWidth } from "./video-shadow-card";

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
  cards = false,
}: {
  /** The laptop look (videoLaptopLook): three cards side by side with a picture each. */
  cards?: boolean;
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
  if (cards) {
    return (
      <ModeCards
        mode={mode}
        modes={modes}
        partLine={partLine}
        strings={strings}
        onChange={onChange}
        onStart={onStart}
      />
    );
  }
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

/** The laptop chooser's ways (videoLaptopLook), in the phone tabs' order and names. */
const CARDS: {
  id: PracticeMode;
  icon: typeof Mic;
  title: keyof ShadowStrings;
  line: keyof ShadowStrings;
  tag: string;
}[] = [
  { id: "flow", icon: Headphones, title: "tabListen", line: "cardListen", tag: "Listening" },
  { id: "shadow", icon: Mic, title: "tabShadow", line: "cardShadow", tag: "Shadowing" },
  { id: "write", icon: SquarePen, title: "tabType", line: "cardType", tag: "Dictation" },
];

/** A small moving picture of what each way does: a lit word sweeping a line, a voice, a caret. */
function CardPicture({ mode }: { mode: PracticeMode }) {
  if (mode === "flow") {
    return (
      <span className="border-border bg-background/70 flex w-[104px] flex-col gap-1.5 rounded-lg border px-2 py-2">
        <span className="relative flex gap-1">
          <span className="bg-foreground/20 h-[7px] flex-1 rounded-full" />
          <span className="bg-foreground/20 h-[7px] flex-1 rounded-full" />
          <span className="bg-foreground/20 h-[7px] flex-1 rounded-full" />
          <span className="vl-sweep absolute inset-y-0 left-0 w-1/3 pr-1">
            <span className="bg-primary block h-full rounded-full" />
          </span>
        </span>
        <span className="bg-foreground/12 h-[5px] w-2/3 self-end rounded-full" />
      </span>
    );
  }
  if (mode === "shadow") {
    return (
      <span className="flex h-9 items-center gap-[3px]">
        {[0.5, 0.8, 1, 0.65, 0.9, 0.55, 0.75].map((peak, at) => (
          <span
            key={at}
            className="vl-eq bg-primary block w-[4px] rounded-full"
            style={{ height: `${Math.round(peak * 34)}px`, animationDelay: `${at * 0.11}s` }}
          />
        ))}
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1 font-mono text-[15px] font-semibold" dir="ltr">
      {["H", "e", "l"].map((letter) => (
        <span
          key={letter}
          className="border-border bg-background/70 grid h-8 w-6 place-items-center rounded-md border"
        >
          {letter}
        </span>
      ))}
      <span className="vl-caret bg-primary h-6 w-[2px] rounded-full" />
    </span>
  );
}

/**
 * The laptop chooser (videoLaptopLook): the ways as three cards side by side, each with a small picture of
 * what it does, its name (the phone tab's), a short line and its name in English; the chosen one is lit and
 * its picture moves. A double click starts at once.
 */
function ModeCards({
  mode,
  modes,
  partLine,
  strings,
  onChange,
  onStart,
}: {
  mode: PracticeMode;
  modes: readonly PracticeMode[];
  partLine: string | null;
  strings: ShadowStrings;
  onChange: (mode: PracticeMode) => void;
  onStart: () => void;
}) {
  const options = CARDS.filter((card) => modes.includes(card.id));
  const chosen = options.find((card) => card.id === mode) ?? options[0];
  const StartIcon = chosen?.icon ?? Play;
  return (
    <div className="mx-auto w-full max-w-[640px]" dir="ltr">
      <p className="text-muted-foreground mb-3 text-center text-[13px]" dir="auto">
        {partLine ? `${strings.chooseTitle} · ${partLine}` : strings.chooseTitle}
      </p>
      <div
        className={cn("grid gap-3", options.length === 3 ? "grid-cols-3" : "grid-cols-2")}
        role="radiogroup"
        aria-label={strings.chooseTitle}
      >
        {options.map((card) => {
          const on = card.id === mode;
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              role="radio"
              aria-checked={on}
              data-live={on}
              onClick={() => onChange(card.id)}
              onDoubleClick={onStart}
              className={cn(
                "vl-card group relative flex flex-col items-center gap-2 rounded-2xl border px-3 pt-4 pb-3.5 text-center transition-all duration-200 hover:-translate-y-0.5",
                on
                  ? "border-primary bg-primary/10 shadow-[0_8px_28px_-12px_var(--primary)]"
                  : "border-border bg-muted/30 hover:border-primary/40 hover:bg-muted/60",
              )}
            >
              {on && (
                <CircleCheck
                  className="text-primary absolute top-2.5 right-2.5 size-[18px]"
                  aria-hidden="true"
                />
              )}
              <span className="grid h-11 place-items-center">
                <CardPicture mode={card.id} />
              </span>
              <span className="flex items-center gap-1.5 text-[16px] font-semibold">
                <Icon
                  className={cn("size-4", on ? "text-primary" : "text-muted-foreground")}
                  aria-hidden="true"
                />
                <span dir="auto">{strings[card.title]}</span>
              </span>
              <span className="text-muted-foreground text-[12px] leading-snug" dir="auto">
                {strings[card.line]}
              </span>
              <span
                className={cn(
                  "text-[10px] font-semibold tracking-[0.14em] uppercase",
                  on ? "text-primary" : "text-muted-foreground/60",
                )}
              >
                {card.tag}
              </span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onStart}
        className={cn(
          buttonVariants({ size: "lg" }),
          "mx-auto mt-4 flex h-12 w-full max-w-[320px] rounded-full text-[15px]",
        )}
      >
        <StartIcon className="size-[18px]" aria-hidden="true" />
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
  pill = false,
  look = false,
}: {
  /** The competitor's colours (videoShadowLook): the pill is bright blue and the sentence sits in a grey box. */
  look?: boolean;
  sentence: VideoSentence;
  blurred: boolean;
  /** The laptop's lit word (videoLaptopLitWord): the word being said sits on a brand-colour pill, the others stay as they are. */
  pill?: boolean;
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
  const fit = useContext(LaptopFit);
  useEffect(() => setPeek(false), [sentence.id, blurred]);
  const hidden = blurred && !peek && !marks;
  const words = sentence.en.split(/\s+/).filter(Boolean);
  return (
    <div
      className={cn(
        card
          ? "border-primary/80 bg-muted/40 rounded-[22px] border-[1.5px] px-4 pt-4 pb-3.5 text-left"
          : look
            ? "rounded-[22px] border-[1.5px] border-[var(--vl-blue-edge)] bg-[var(--vl-card)] px-5 py-4 text-center"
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
              : cn(
                  "lesson-sentence font-serif text-[1.55rem] leading-snug transition-[filter] duration-300 sm:text-[2.1rem] lg:leading-[1.2]",
                  fit
                    ? "lg:text-[calc(2.3rem*var(--stage-zoom,1))]"
                    : "lg:text-[calc(2.8rem*var(--stage-zoom,1))]",
                ),
            hidden && "blur-[7px] select-none",
            blurred && "cursor-pointer",
          )}
          dir="ltr"
        >
          {words.map((word, at) => (
            <Fragment key={`${at}-${word}`}>
              <span
                className={cn(
                  "transition-colors duration-150",
                  pill && !marks && "-mx-1 rounded-md px-1 py-0.5",
                  marks
                    ? MARK_CLASS[marks[at] ?? "ok"]
                    : skip?.includes(at)
                      ? SKIP_CLASS
                      : pill
                        ? at === litWord &&
                          (look
                            ? "bg-[var(--vl-blue)] text-white"
                            : "bg-primary text-primary-foreground")
                        : litWord !== null &&
                          (at <= litWord ? "text-primary" : "text-foreground/45"),
                )}
              >
                {word}
              </span>
              {at < words.length - 1 ? " " : ""}
            </Fragment>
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

/**
 * The microphone as a soft glowing orb, like a voice assistant's: at rest it breathes with a microphone on
 * it (tap to read); while recording the microphone goes, colour clouds turn inside it, a halo spreads from
 * it and the whole orb swells with the learner's voice; a tap stops.
 */
function MicButton({
  recording,
  starting,
  level,
  label,
  small = false,
  onClick,
}: {
  recording: boolean;
  starting: boolean;
  level: number;
  label: string;
  /** Under a result (read again): the same orb at about two thirds of the size. */
  small?: boolean;
  onClick: () => void;
}) {
  const live = recording || starting;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={small ? label : undefined}
      className={cn(
        "group relative grid size-[96px] place-items-center",
        // The orb breathes by its own transform, so the whole button is scaled, and its margins give back the room.
        small && "-my-3 scale-[0.7]",
      )}
    >
      {recording && (
        <>
          <span
            className="vl-orb-halo bg-primary/35 absolute inset-[10px] rounded-full"
            aria-hidden="true"
          />
          <span
            className="vl-orb-halo bg-primary/25 absolute inset-[10px] rounded-full [animation-delay:1.1s]"
            aria-hidden="true"
          />
        </>
      )}
      <span
        className={cn(
          "relative block size-[76px] rounded-full transition-transform duration-100 ease-out",
          !recording && "vl-orb-breathe",
        )}
        style={recording ? { transform: `scale(${1 + Math.min(1, level) * 0.32})` } : undefined}
        aria-hidden="true"
      >
        <span
          className={cn(
            "absolute inset-0 overflow-hidden rounded-full shadow-[0_0_38px_-6px_var(--primary)] transition-opacity",
            starting && "opacity-60",
          )}
        >
          <span className="bg-primary absolute inset-0" />
          <span
            className={cn(
              "absolute -inset-[30%] blur-[10px]",
              live ? "vl-orb-spin" : "vl-orb-spin opacity-70",
            )}
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, #67e8f9 70deg, transparent 150deg, #c4b5fd 220deg, transparent 300deg)",
            }}
          />
          <span
            className="vl-orb-spin-back absolute -inset-[20%] blur-[12px]"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.75), transparent 45%), radial-gradient(circle at 70% 75%, rgba(99,102,241,0.9), transparent 55%)",
            }}
          />
        </span>
        <span className="absolute inset-0 grid place-items-center text-white">
          {starting ? (
            <Loader2 className="size-6 animate-spin drop-shadow" />
          ) : recording ? null : (
            <Mic className="size-7 drop-shadow transition-transform group-hover:scale-110" />
          )}
        </span>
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
  pill = false,
  look = false,
  bare = false,
  getTime,
  onListen,
  onNext,
  onVoice,
  onScore,
}: {
  sentence: VideoSentence;
  /** The competitor's colours (videoShadowLook): the sentence in the same grey box as Listen's paused sentence. */
  look?: boolean;
  /**
   * The laptop's bar does Listen again and Go on (videoLaptopFit with videoLaptopLook): no row of buttons here,
   * the orb stays under the result and a tap reads again, the sentence and the orb sit together in the middle.
   */
  bare?: boolean;
  /** The laptop's lit word (videoLaptopLitWord): while the sentence plays, a brand-colour pill on the word being said. */
  pill?: boolean;
  /** The video's clock, for the lit word (with `pill`). */
  getTime?: () => number | undefined;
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
  /** Each checked reading's score and word marks (the finish page of Read aloud, videoModeFinish). */
  onScore?: (result: { score: number; marks: WordMark[] }) => void;
}) {
  const speech = useSpeechCheck();
  const { start, reset, stop } = speech;
  const boxWidth = useLaptopBoxWidth();
  const litWord = useLitWord(sentence, pill && listening, getTime);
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
  const scoreRef = useRef(onScore);
  scoreRef.current = onScore;
  useEffect(() => {
    if (speech.state === "result") voiceRef.current(speech.voiceSeconds);
  }, [speech.state, speech.voiceSeconds]);
  useEffect(() => {
    if (speech.state === "result" && speech.result) scoreRef.current?.(speech.result);
    // Once per checked reading.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speech.state]);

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
    <div className={cn("mx-auto flex w-full max-w-[560px] flex-col gap-3 lg:gap-2", boxWidth)}>
      <BigSentence
        sentence={sentence}
        blurred={hideWords && !result}
        litWord={litWord}
        pill={pill}
        marks={result && !heardNothing ? result.marks : null}
        strings={strings}
        card={card}
        look={look && !card}
        skip={sentence.readSkip}
      />

      <div
        className={cn(
          "flex flex-col items-center justify-center gap-1.5",
          card ? "min-h-[8rem]" : "min-h-[8.5rem]",
          bare && "lg:mt-3",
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
            {bare && (
              <MicButton
                recording={false}
                starting={false}
                level={0}
                small
                label={strings.readAgain}
                onClick={() => {
                  setLeaving(false);
                  void start(sentence.en, maxSeconds, sentence.readSkip);
                }}
              />
            )}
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
          bare && "lg:hidden",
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
/** The word being said while `active`: rAF on the video's clock; null when the sentence has no measured word times. */
export function useLitWord(
  sentence: VideoSentence,
  active: boolean,
  getTime?: () => number | undefined,
) {
  // The lit word is kept with its sentence, so a new sentence never shows the last one's word for a frame.
  const [litAt, setLit] = useState<{ id: string; at: number | null } | null>(null);
  useEffect(() => {
    if (!active || !getTime) {
      setLit(null);
      return;
    }
    let frame = 0;
    const tick = () => {
      const time = getTime();
      const at = time === undefined ? null : spokenWord(sentence, time);
      // The same word again keeps the same state: no new render on every frame.
      setLit((was) => (was?.id === sentence.id && was.at === at ? was : { id: sentence.id, at }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [getTime, active, sentence]);
  return active && litAt?.id === sentence.id ? litAt.at : null;
}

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
  bare = false,
  pill = false,
  look = false,
  steady = false,
}: {
  /**
   * The laptop (videoLaptopFit): while the video plays, the paused hint and the Type / Read buttons keep their
   * room unseen, so the sentence's fitted size is the same playing and paused and nothing jumps at a pause.
   */
  steady?: boolean;
  /** The competitor's colours (videoShadowLook): the sentence in a grey box, a bright blue pill. */
  look?: boolean;
  /** The laptop's lit word (videoLaptopLitWord): a brand-colour pill on the word being said. */
  pill?: boolean;
  /** The laptop look (videoLaptopLook): previous / play / next live in the bar at the foot, not here. */
  bare?: boolean;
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
  const litWord = useLitWord(sentence, playing, getTime);
  const boxWidth = useLaptopBoxWidth();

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
    <div className={cn("mx-auto flex w-full max-w-[560px] flex-col gap-3 lg:gap-2", boxWidth)}>
      {!playing && task === "type" ? (
        typer
      ) : (
        <>
          {(!playing || steady) && (
            <p
              className={cn(
                "text-muted-foreground text-center text-[12px]",
                playing && "invisible",
              )}
              dir="auto"
              aria-hidden={playing || undefined}
            >
              {strings.pausedHint}
            </p>
          )}
          <BigSentence
            sentence={sentence}
            blurred={hideWords}
            litWord={litWord}
            marks={null}
            strings={strings}
            pill={pill}
            look={look}
          />
        </>
      )}

      <div className="bg-background sticky bottom-0 z-10 flex flex-col items-center gap-2 pt-2 pb-1 lg:static lg:pt-1">
        {(!playing || steady) && task === null && (
          <div
            className={cn("mx-auto flex w-full max-w-[460px] gap-2", playing && "invisible")}
            dir="ltr"
            aria-hidden={playing || undefined}
          >
            <button
              type="button"
              onClick={() => onTask("type")}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "flex-1",
                bare && "h-11 rounded-full",
              )}
            >
              <Keyboard className="size-4" aria-hidden="true" />
              <span dir="auto">{strings.typeIt}</span>
            </button>
            <button
              type="button"
              onClick={() => onTask("say")}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "flex-1",
                bare && "h-11 rounded-full",
              )}
            >
              <Mic className="size-4" aria-hidden="true" />
              <span dir="auto">{strings.sayIt}</span>
            </button>
          </div>
        )}
        <div className={cn("flex items-center justify-center gap-3", bare && "hidden")} dir="ltr">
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
        {playing && !bare && (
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
