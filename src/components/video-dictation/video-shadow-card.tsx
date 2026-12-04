"use client";

import { createContext, Fragment, useContext, useEffect, useRef, useState } from "react";
import { ChevronRight, Headphones, Loader2, Mic, MicOff, RotateCcw, Volume2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { fill } from "@/lib/video-dictation/strings";
import type { ShadowStrings } from "@/lib/video-dictation/shadow-strings";
import { wordsToRead, type WordMark } from "@/lib/video-dictation/speech-score";
import { spokenWord } from "@/lib/video-dictation/word-times";
import type { VideoSentence } from "@/lib/video-dictation/types";

import { useSpeechCheck } from "./use-speech-check";

/**
 * Laptop and wider: a sentence box is never wider than the video above it (the video's height in
 * Listen / Read aloud is min(48svh, 100svh - 420px), set in VideoSession, so its 16:9 width is that
 * times 16/9), and never narrower than 560px (an upright Short has a square, narrow box).
 */
export const LAPTOP_BOX_WIDTH = "lg:max-w-[max(560px,calc(min(48svh,calc(100svh-420px))*16/9))]";

/** The "videoLaptopFit" permission (Admins only until opened): the boxes and the video above sized to match on a laptop. */
export const LaptopFit = createContext(false);

/** The width class of a sentence box on a laptop: the video's width under videoLaptopFit, else the older 860px. */
export function useLaptopBoxWidth(): string {
  return useContext(LaptopFit) ? LAPTOP_BOX_WIDTH : "lg:max-w-[860px]";
}

/**
 * Shadow in the competitor's look (the "videoShadowLook" permission), copied from the screenshots the owner
 * sent on 2026-12-04, phone and laptop alike:
 *  1. while the video says the sentence: a blue-edged grey box, the word being said on a blue pill, and a
 *     «Listen first…» button that fills from the left word by word;
 *  2. once the sentence is heard the button is full and blue: a tap opens the microphone;
 *  3. recording: the box's edge turns red, a red Stop button, «● Listening…» under it;
 *  4. the result: the sentence coloured word by word, a banner with the score, Native (the video again) and
 *     Me (the learner's own recording), what was heard, Try again and Next.
 * The colours are CSS variables of `.video-look` (globals.css). The check itself is useSpeechCheck's.
 */

const MARK_CLASS: Record<WordMark, string> = {
  ok: "text-[var(--vl-green-text)]",
  close: "text-[var(--vl-green-text)]/75 underline decoration-dotted underline-offset-[6px]",
  missed: "text-[var(--vl-red)] underline decoration-2 underline-offset-[6px]",
  skip: "text-foreground/30",
};

/** How far the sentence has been said (0..1), word by word where the words have measured times. */
function useListenFill(
  sentence: VideoSentence,
  active: boolean,
  getTime?: () => number | undefined,
): { lit: number | null; fill: number } {
  const [state, setState] = useState<{ id: string; lit: number | null; fill: number } | null>(null);
  useEffect(() => {
    if (!active || !getTime) {
      setState(null);
      return;
    }
    const count = Math.max(1, sentence.en.split(/\s+/).filter(Boolean).length);
    const span = Math.max(0.1, sentence.endSeconds - sentence.startSeconds);
    let frame = 0;
    const tick = () => {
      const time = getTime();
      let lit: number | null = null;
      let part = 0;
      if (time !== undefined) {
        const at = spokenWord(sentence, time);
        if (time >= sentence.endSeconds) part = 1;
        else if (at === null) {
          // No measured word times: the button follows the clock, in small steps.
          part =
            Math.round(Math.min(1, Math.max(0, (time - sentence.startSeconds) / span)) * 40) / 40;
        } else if (at >= 0) part = (at + 1) / count;
        if (at !== null && at >= 0) lit = at;
      }
      setState((was) =>
        was?.id === sentence.id && was.lit === lit && was.fill === part
          ? was
          : { id: sentence.id, lit, fill: part },
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, getTime, sentence]);
  if (!active || state?.id !== sentence.id) return { lit: null, fill: active ? 0 : 1 };
  return { lit: state.lit, fill: state.fill };
}

export function ShadowCard({
  sentence,
  listening,
  getTime,
  maxSeconds,
  strings,
  wide = false,
  onListen,
  onNext,
  onVoice,
  onScore,
}: {
  sentence: VideoSentence;
  /** The video is saying this sentence. */
  listening: boolean;
  getTime?: () => number | undefined;
  maxSeconds: number;
  strings: ShadowStrings;
  /** A laptop: the card centred under the video, its type a little larger. */
  wide?: boolean;
  /** Play the sentence again from the video. */
  onListen: () => void;
  onNext: () => void;
  onVoice: (seconds: number) => void;
  onScore?: (result: { score: number; marks: WordMark[] }) => void;
}) {
  const speech = useSpeechCheck();
  const { start, reset, stop } = speech;
  // "Native" on the result plays the sentence again without wiping the result.
  const [replaying, setReplaying] = useState(false);
  const fit = useContext(LaptopFit) && wide;
  const { lit, fill: heardPart } = useListenFill(sentence, listening, getTime);

  // The sentence plays again from the video (not from Native): a fresh turn.
  useEffect(() => {
    if (!listening) {
      setReplaying(false);
      return;
    }
    if (!replaying) reset();
    // Only the start of a playing turns this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listening]);

  // A new sentence: nothing of the last one stays.
  const shownIdRef = useRef(sentence.id);
  useEffect(() => {
    if (shownIdRef.current === sentence.id) return;
    shownIdRef.current = sentence.id;
    reset();
    setReplaying(false);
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

  const recording = speech.state === "recording" || speech.state === "starting";
  const checking = speech.state === "checking";
  const showResult = result !== null;
  const waiting = listening && !(replaying && showResult);

  const record = () => {
    if (listening) return;
    void start(sentence.en, maxSeconds, sentence.readSkip);
  };

  // The learner's own recording ("Me").
  const playerRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => playerRef.current?.pause(), []);
  const playMe = () => {
    if (!speech.audioUrl) return;
    playerRef.current?.pause();
    const audio = new Audio(speech.audioUrl);
    playerRef.current = audio;
    void audio.play().catch(() => undefined);
  };
  const playNative = () => {
    playerRef.current?.pause();
    setReplaying(true);
    onListen();
  };

  // Enter: record, stop, or go on.
  const keyRef = useRef<() => void>(() => undefined);
  keyRef.current = () => {
    if (waiting || checking) return;
    if (recording) stop();
    else if (showResult) onNext();
    else record();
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

  const toRead = wordsToRead(sentence.en, sentence.readSkip);
  const heardNothing = result !== null && toRead > 0 && result.heard.trim() === "";
  const marks = result && !heardNothing ? result.marks : null;
  const words = sentence.en.split(/\s+/).filter(Boolean);
  const clearCount = marks
    ? marks.filter((mark, at) => mark !== "missed" && !sentence.readSkip?.includes(at)).length
    : 0;
  const readCount = words.filter((_, at) => !sentence.readSkip?.includes(at)).length;

  const edge = recording
    ? "border-[var(--vl-red-edge)]"
    : showResult
      ? "border-[var(--vl-grey-edge)]"
      : "border-[var(--vl-blue-edge)]";

  return (
    <div
      className={cn(
        "rounded-[22px] border-[1.5px] bg-[var(--vl-card)] px-4 pt-4 pb-4 text-left transition-colors duration-200",
        edge,
        wide && "mx-auto w-full max-w-[760px] px-6 pt-5 pb-5",
        fit && cn("lg:pt-4 lg:pb-4", LAPTOP_BOX_WIDTH),
      )}
      dir="ltr"
    >
      <p
        className={cn(
          "text-[22px] leading-[1.35] font-bold",
          wide &&
            (fit
              ? "lg:text-[calc(1.6rem*var(--stage-zoom,1))] lg:leading-[1.3]"
              : "lg:text-[calc(1.9rem*var(--stage-zoom,1))] lg:leading-[1.3]"),
        )}
        dir="ltr"
      >
        {words.map((word, at) => (
          <Fragment key={`${at}-${word}`}>
            <span
              className={cn(
                // Every word has the same room, so the lit one never pushes the others.
                "-mx-1 rounded-md px-1 py-0.5 transition-colors duration-150",
                marks
                  ? MARK_CLASS[marks[at] ?? "ok"]
                  : waiting && at === lit && "bg-[var(--vl-blue)] text-white",
              )}
            >
              {word}
            </span>
            {at < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </p>
      {sentence.ar && (
        <p
          className={cn(
            "text-muted-foreground mt-3 text-right text-[15px] select-none",
            wide &&
              (fit
                ? "lg:text-[calc(1.05rem*var(--stage-zoom,1))]"
                : "lg:text-[calc(1.15rem*var(--stage-zoom,1))]"),
          )}
          dir="rtl"
        >
          {sentence.ar}
        </p>
      )}

      <div className={cn("mt-4", fit && "lg:mt-3")} aria-live="polite">
        {speech.state === "denied" || speech.state === "unsupported" ? (
          <p className="inline-flex items-start gap-2 text-[13px] text-[var(--vl-red)]">
            <MicOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span dir="auto">
              {speech.state === "denied" ? strings.micDenied : strings.micUnsupported}
            </span>
          </p>
        ) : showResult ? (
          <ResultPart
            heardNothing={heardNothing}
            nothingToRead={toRead === 0}
            score={result.score}
            pass={result.pass}
            heard={result.heard}
            clearCount={clearCount}
            readCount={readCount}
            hasRecording={speech.audioUrl !== null}
            strings={strings}
            onNative={playNative}
            onMe={playMe}
            onTryAgain={record}
            onNext={onNext}
            wide={wide}
          />
        ) : recording ? (
          <>
            <button
              type="button"
              onClick={stop}
              disabled={speech.state === "starting"}
              className="flex h-[54px] w-full items-center justify-center gap-3 rounded-full bg-[var(--vl-red)] text-[18px] font-semibold text-white transition-opacity disabled:opacity-80"
            >
              <span className="size-[15px] rounded-[3px] bg-white" aria-hidden="true" />
              <span dir="auto">{strings.lookStop}</span>
            </button>
            <p className="text-foreground/85 mt-3 flex items-center gap-2 text-[15px] font-medium">
              <span className="vl-listen-dot bg-foreground/60 size-2.5 rounded-full" />
              <span dir="auto">
                {speech.state === "starting" ? strings.micStarting : strings.lookListening}
              </span>
            </p>
          </>
        ) : checking ? (
          <div className="text-muted-foreground flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[var(--vl-btn)] text-[16px] font-semibold">
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            <span dir="auto">{strings.lookChecking}</span>
          </div>
        ) : (
          <>
            <ListenFirstButton
              part={waiting ? heardPart : 1}
              ready={!waiting}
              strings={strings}
              onClick={record}
            />
            {speech.state === "failed" && (
              <p className="mt-2 text-center text-[13px] text-[var(--vl-red)]" dir="auto">
                {strings.checkFailed}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * «Listen first…» filling from the left as the sentence is said; full, it turns into the microphone button.
 * The label is drawn twice, the white copy clipped to the filled part, so it reads on both colours.
 */
function ListenFirstButton({
  part,
  ready,
  strings,
  onClick,
}: {
  part: number;
  ready: boolean;
  strings: ShadowStrings;
  onClick: () => void;
}) {
  const percent = `${Math.round(Math.min(1, Math.max(0, part)) * 1000) / 10}%`;
  const label = (
    <span className="flex items-center justify-center gap-2.5 text-[18px] font-semibold">
      <Mic className="size-[21px]" aria-hidden="true" />
      <span dir="auto">{ready ? strings.lookSpeak : strings.lookListenFirst}</span>
    </span>
  );
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!ready}
      aria-label={ready ? strings.lookSpeak : strings.lookListenFirst}
      className={cn(
        "relative block h-[54px] w-full overflow-hidden rounded-full bg-[var(--vl-btn)] disabled:cursor-default",
        ready && "transition-transform active:scale-[0.98]",
      )}
    >
      <span className="absolute inset-0 grid place-items-center text-[var(--vl-blue)]">
        {label}
      </span>
      <span
        className="absolute inset-0 overflow-hidden bg-[var(--vl-blue)] transition-[clip-path] duration-200 ease-out"
        style={{ clipPath: `inset(0 calc(100% - ${percent}) 0 0)` }}
        aria-hidden="true"
      >
        <span className="absolute inset-0 grid place-items-center text-white">{label}</span>
      </span>
    </button>
  );
}

function ResultPart({
  heardNothing,
  nothingToRead,
  score,
  pass,
  heard,
  clearCount,
  readCount,
  hasRecording,
  strings,
  onNative,
  onMe,
  onTryAgain,
  onNext,
  wide,
}: {
  /** A laptop: Native, Me, Try again and Next in one row, so the card stays low under the video. */
  wide: boolean;
  heardNothing: boolean;
  nothingToRead: boolean;
  score: number;
  pass: boolean;
  heard: string;
  clearCount: number;
  readCount: number;
  hasRecording: boolean;
  strings: ShadowStrings;
  onNative: () => void;
  onMe: () => void;
  onTryAgain: () => void;
  onNext: () => void;
}) {
  const fit = useContext(LaptopFit) && wide;
  const good = pass && !heardNothing;
  const title = heardNothing
    ? strings.tryAgainTitle
    : nothingToRead
      ? strings.nothingToRead
      : fill(score >= 95 ? strings.lookPerfect : pass ? strings.lookGood : strings.lookLow, {
          score,
        });
  const line = heardNothing
    ? strings.nothingHeard
    : nothingToRead
      ? null
      : clearCount >= readCount
        ? strings.lookAllClear
        : fill(strings.lookSomeClear, { n: clearCount, total: readCount });
  const buttons = (
    <ResultButtons
      good={good}
      strings={strings}
      onTryAgain={onTryAgain}
      onNext={onNext}
      wide={fit}
    />
  );
  return (
    <div className={cn("flex flex-col gap-3", wide && (fit ? "lg:gap-2" : "lg:gap-2.5"))}>
      <div
        className={cn(
          "flex items-center gap-4 rounded-2xl px-4 py-3.5",
          wide && (fit ? "lg:gap-3 lg:py-2" : "lg:py-2.5"),
          good ? "bg-[var(--vl-green-soft)]" : "bg-[var(--vl-red-soft)]",
        )}
      >
        {good ? (
          <span
            className={cn("text-[30px] leading-none", fit && "lg:text-[24px]")}
            aria-hidden="true"
          >
            🎉
          </span>
        ) : (
          <RotateCcw className="size-7 shrink-0 text-[var(--vl-red)]" aria-hidden="true" />
        )}
        <div
          className={cn(
            "min-w-0 leading-tight",
            fit && "lg:flex lg:items-baseline lg:gap-3",
            good ? "text-[var(--vl-green-text)]" : "text-[var(--vl-red)]",
          )}
        >
          <p className={cn("text-[19px] font-bold", fit && "lg:text-[17px]")} dir="auto">
            {title}
          </p>
          {line && (
            <p
              className={cn("mt-1 text-[15px] font-semibold", fit && "lg:mt-0 lg:text-[14px]")}
              dir="auto"
            >
              {line}
            </p>
          )}
        </div>
      </div>

      <div className={cn("grid grid-cols-2 gap-2.5", wide && "lg:grid-cols-4")}>
        <SoundCard
          tone="blue"
          icon={<Headphones className="size-[19px]" aria-hidden="true" />}
          title={strings.lookNative}
          sub={strings.lookNativeSub}
          onClick={onNative}
          wide={fit}
        />
        <SoundCard
          tone="green"
          icon={<Mic className="size-[19px]" aria-hidden="true" />}
          title={strings.lookMe}
          sub={strings.lookMeSub}
          onClick={onMe}
          disabled={!hasRecording}
          wide={fit}
        />
        {wide && <div className="hidden lg:contents">{buttons}</div>}
      </div>

      {heard.trim() !== "" && (
        <p className={cn("text-[15px] leading-snug", fit && "lg:text-[14px]")}>
          <span className="text-muted-foreground" dir="auto">
            {strings.lookYouSaid}
          </span>
          <span className="text-muted-foreground"> · </span>
          <span className="text-foreground/85" dir="ltr">
            {heard}
          </span>
        </p>
      )}

      <div className={cn("grid grid-cols-2 gap-2.5", wide && "lg:hidden")}>{buttons}</div>
    </div>
  );
}

function ResultButtons({
  good,
  strings,
  onTryAgain,
  onNext,
  wide = false,
}: {
  good: boolean;
  strings: ShadowStrings;
  onTryAgain: () => void;
  onNext: () => void;
  /** Laptop: a little lower, so the result fits under the video without scrolling. */
  wide?: boolean;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onTryAgain}
        className={cn(
          "flex h-[52px] items-center justify-center gap-2.5 rounded-full text-[17px] font-semibold transition-transform active:scale-[0.98]",
          wide && "lg:h-[46px] lg:text-[16px]",
          good ? "text-foreground bg-[var(--vl-btn)]" : "bg-[var(--vl-blue)] text-white",
        )}
      >
        <Mic className="size-[19px]" aria-hidden="true" />
        <span dir="auto">{strings.lookTryAgain}</span>
      </button>
      <button
        type="button"
        onClick={onNext}
        className={cn(
          "flex h-[52px] items-center justify-center gap-2 rounded-full text-[17px] font-semibold transition-transform active:scale-[0.98]",
          wide && "lg:h-[46px] lg:text-[16px]",
          good ? "bg-[var(--vl-green)] text-white" : "text-foreground bg-[var(--vl-btn)]",
        )}
      >
        <span dir="auto">{strings.next}</span>
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
    </>
  );
}

function SoundCard({
  tone,
  icon,
  title,
  sub,
  disabled = false,
  wide = false,
  onClick,
}: {
  tone: "blue" | "green";
  icon: React.ReactNode;
  title: string;
  sub: string;
  disabled?: boolean;
  /** Laptop: four buttons share one row, so the card drops its speaker mark to keep its words whole. */
  wide?: boolean;
  onClick: () => void;
}) {
  const blue = tone === "blue";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex min-w-0 items-center gap-2.5 rounded-2xl bg-[var(--vl-btn)] px-3 py-3 text-left transition-transform active:scale-[0.98] disabled:opacity-50",
        wide && "lg:h-[46px] lg:gap-2 lg:py-0",
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full",
          wide && "lg:size-8",
          blue
            ? "bg-[var(--vl-blue-soft)] text-[var(--vl-blue)]"
            : "bg-[var(--vl-green-icon-bg)] text-[var(--vl-green)]",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-[16px] font-bold" dir="auto">
          {title}
        </span>
        <span className="text-muted-foreground block truncate text-[13px]" dir="auto">
          {sub}
        </span>
      </span>
      <Volume2
        className={cn(
          "size-[19px] shrink-0",
          wide && "lg:hidden",
          blue ? "text-[var(--vl-blue)]" : "text-[var(--vl-green)]",
        )}
        aria-hidden="true"
      />
    </button>
  );
}
