"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Headphones,
  MessageSquareMore,
  Mic,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  SquarePen,
  Turtle,
  Volume2,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { PracticeMode } from "@/lib/video-dictation/shadow";
import { spokenWord } from "@/lib/video-dictation/word-times";
import type { ShadowStrings } from "@/lib/video-dictation/shadow-strings";
import { PASS_SCORE } from "@/lib/video-dictation/speech-score";
import type { VideoSentence } from "@/lib/video-dictation/types";

/**
 * The phone look of a video lesson with shadowing ("videoShadowing" + "videoPlayerV2"), copied from the
 * reference the owner sent on 2026-12-02: a top row (back, progress, counter), the video, three tabs
 * (Listen / Shadow / Type), the sentence being said in a bordered card with its word lit and its meaning,
 * the sentences after it one under another, and a floating bar (Slow, Subtitles, previous, play, next,
 * Repeat). These only draw and call back; VideoSession keeps the player and the order of the sentences.
 */

/** The row above the video: back, the part's progress, "n/total", and the Admin's own tools. */
export function ListenTopBar({
  backLabel,
  progress,
  n,
  total,
  tools,
}: {
  backLabel: string;
  /** 0..100. */
  progress: number;
  n: number;
  total: number;
  tools?: ReactNode;
}) {
  return (
    <div className="flex shrink-0 items-center gap-3 px-4 pt-2 pb-2.5" dir="ltr">
      <Link
        href="/learn/video"
        aria-label={backLabel}
        className="bg-muted text-foreground grid size-9 shrink-0 place-items-center rounded-full"
      >
        <ArrowLeft className="size-[18px]" aria-hidden="true" />
      </Link>
      <div className="bg-muted h-2 min-w-0 flex-1 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full min-w-2 rounded-full transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-foreground/80 shrink-0 text-[15px] font-semibold tabular-nums">
        {n}/{total}
      </span>
      {tools}
    </div>
  );
}

const TABS: { id: PracticeMode; icon: typeof Headphones; label: keyof ShadowStrings }[] = [
  { id: "flow", icon: Headphones, label: "tabListen" },
  { id: "shadow", icon: Mic, label: "tabShadow" },
  { id: "write", icon: SquarePen, label: "tabType" },
];

/** Listen / Shadow / Type: the way of practising, switched at any moment. */
export function ListenTabs({
  mode,
  modes,
  strings,
  onChange,
}: {
  mode: PracticeMode;
  modes: readonly PracticeMode[];
  strings: ShadowStrings;
  onChange: (mode: PracticeMode) => void;
}) {
  return (
    <div
      className={cn(
        "grid shrink-0 gap-2 px-3 pt-3 pb-2.5",
        modes.length === 3 ? "grid-cols-3" : "grid-cols-2",
      )}
      role="tablist"
      dir="ltr"
    >
      {TABS.filter((tab) => modes.includes(tab.id)).map((tab) => {
        const on = tab.id === mode;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={on}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex h-[38px] items-center justify-center gap-1.5 rounded-full border text-[15px] font-semibold transition-colors",
              on
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border bg-muted/60 text-foreground/75",
            )}
          >
            <Icon className={cn("size-[18px]", on && "text-primary")} aria-hidden="true" />
            <span dir="auto">{strings[tab.label]}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Listen: the sentence being said in a bordered card (its word lit as it is said, its meaning under it) and
 * every other sentence of the part one under another; a tap on a line goes to it. The card carries
 * `data-current`, so the phone's sentence box (useLineFollow) keeps it at its top.
 */
export function ListenList({
  sentences,
  from,
  to,
  current,
  playing,
  hideWords,
  getTime,
  onJump,
  card,
  look = false,
  scores,
}: {
  /** The competitor's colours (videoShadowLook): a grey box with a blue edge and a bright blue pill. */
  look?: boolean;
  /** Shadow in that look: each row gets a microphone, and a sentence already read its last score. */
  scores?: Record<number, number>;
  /** Stands in for the plain card of the sentence in hand (Shadow: the reading check in card look). */
  card?: ReactNode;
  sentences: VideoSentence[];
  from: number;
  to: number;
  current: number;
  playing: boolean;
  /** Subtitles off: the words are blurred. */
  hideWords: boolean;
  getTime: () => number | undefined;
  onJump: (index: number) => void;
}) {
  const sentence = sentences[current];
  // The lit word is kept with its sentence, so a new sentence never shows the last one's word for a frame.
  const [litAt, setLit] = useState<{ id: string; at: number } | null>(null);
  useEffect(() => {
    if (!playing || !sentence) {
      setLit(null);
      return;
    }
    let frame = 0;
    const tick = () => {
      const time = getTime();
      // Only a measured word is lit: none when the sentence has no measured word times.
      const at = time === undefined ? -1 : (spokenWord(sentence, time) ?? -1);
      // The same word again keeps the same state: no new render on every frame.
      setLit((was) => (was?.id === sentence.id && was.at === at ? was : { id: sentence.id, at }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [getTime, playing, sentence]);

  const lit = litAt && litAt.id === sentence?.id ? litAt.at : -1;
  const rows = sentences.slice(from, to).map((item, at) => ({ item, index: from + at }));
  return (
    <div className="flex flex-col px-3 pb-28" dir="ltr">
      {rows.map(({ item, index }) =>
        index === current && card ? (
          <div key={item.id} data-current="true" className="my-1.5">
            {card}
          </div>
        ) : index === current ? (
          <div
            key={item.id}
            data-current="true"
            className={cn(
              "my-1.5 rounded-[22px] border-[1.5px] px-4 pt-4 pb-3.5",
              look
                ? "border-[var(--vl-blue-edge)] bg-[var(--vl-card)]"
                : "border-primary/80 bg-muted/40",
            )}
          >
            <p
              className={cn(
                "text-foreground text-[22px] leading-[1.35] font-bold",
                hideWords && "blur-[7px] select-none",
              )}
            >
              {item.en
                .split(/\s+/)
                .filter(Boolean)
                .map((word, at, words) => (
                  <span key={`${at}-${word}`}>
                    <span
                      className={cn(
                        // Every word has the same room, so the lit one never pushes the others.
                        "-mx-1 rounded-md px-1 py-0.5 transition-colors duration-150",
                        at === lit &&
                          (look
                            ? "bg-[var(--vl-blue)] text-white"
                            : "bg-primary text-primary-foreground"),
                      )}
                    >
                      {word}
                    </span>
                    {at < words.length - 1 ? " " : ""}
                  </span>
                ))}
            </p>
            {item.ar && (
              <p
                className={cn(
                  "text-muted-foreground mt-3 text-right text-[15px] select-none",
                  hideWords && "blur-[6px]",
                )}
                dir="rtl"
              >
                {item.ar}
              </p>
            )}
          </div>
        ) : (
          <button
            key={item.id}
            type="button"
            onClick={() => onJump(index)}
            className="flex items-start gap-3.5 px-2 py-[9px] text-left"
          >
            {scores ? (
              <Mic
                className={cn(
                  "mt-[3px] size-[19px] shrink-0",
                  scores[index] === undefined
                    ? "text-muted-foreground/60"
                    : scores[index] >= PASS_SCORE
                      ? "text-[var(--vl-green)]"
                      : "text-[var(--vl-red)]",
                )}
                aria-hidden="true"
              />
            ) : (
              <Headphones
                className="text-muted-foreground/60 mt-[3px] size-[19px] shrink-0"
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                "text-muted-foreground/70 min-w-0 flex-1 text-[18px] leading-snug font-semibold",
                hideWords && "blur-[6px] select-none",
              )}
            >
              {item.en}
            </span>
            {scores?.[index] !== undefined && (
              <span
                className={cn(
                  "mt-[1px] shrink-0 rounded-full px-2.5 py-0.5 text-[14px] font-bold tabular-nums",
                  scores[index] >= PASS_SCORE
                    ? "bg-[var(--vl-green-pill)] text-[var(--vl-green-text)]"
                    : "bg-[var(--vl-red-soft)] text-[var(--vl-red)]",
                )}
              >
                {scores[index]}%
              </span>
            )}
          </button>
        ),
      )}
    </div>
  );
}

/**
 * Type on a phone: no tabs and no list, only the typed sentence; this one bar carries the three ways
 * (Listen / Shadow / Type, Type marked) to switch back, then previous, play/pause, next, Slow and the eye
 * (subtitles). Copied from the reference the owner sent on 2026-12-02.
 */
export function WriteBar({
  mode,
  modes,
  strings,
  rate,
  subtitles,
  playing,
  canPrevious,
  canNext,
  onMode,
  onSlow,
  onSubtitles,
  onPrevious,
  onPlayPause,
  onNext,
}: {
  mode: PracticeMode;
  modes: readonly PracticeMode[];
  strings: ShadowStrings;
  rate: number;
  subtitles: boolean;
  playing: boolean;
  canPrevious: boolean;
  canNext: boolean;
  onMode: (mode: PracticeMode) => void;
  onSlow: () => void;
  onSubtitles: () => void;
  onPrevious: () => void;
  onPlayPause: () => void;
  onNext: () => void;
}) {
  // A tap must not take the focus off the typed sentence: the keyboard stays open.
  const keep = { onMouseDown: (event: React.MouseEvent) => event.preventDefault() };
  const small = "grid size-8 shrink-0 place-items-center rounded-full transition-colors";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
      <div
        className="border-border bg-muted/95 pointer-events-auto flex h-[48px] w-full max-w-[350px] items-center justify-between rounded-full border px-2 shadow-[0_6px_24px_rgba(0,0,0,0.35)] backdrop-blur"
        dir="ltr"
      >
        <div className="flex items-center gap-0.5" role="tablist">
          {TABS.filter((tab) => modes.includes(tab.id)).map((tab) => {
            const on = tab.id === mode;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={strings[tab.label]}
                {...keep}
                onClick={() => onMode(tab.id)}
                className={cn(
                  small,
                  on ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                <Icon className="size-[17px]" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          {...keep}
          onClick={onPrevious}
          disabled={!canPrevious}
          aria-label={strings.previous}
          className="text-foreground grid size-8 place-items-center disabled:opacity-35"
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          {...keep}
          onClick={onPlayPause}
          aria-label={playing ? strings.pause : strings.play}
          className="text-foreground grid size-9 place-items-center"
        >
          {playing ? (
            <Pause className="size-6 fill-current" aria-hidden="true" />
          ) : (
            <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          {...keep}
          onClick={onNext}
          disabled={!canNext}
          aria-label={strings.next}
          className="text-foreground grid size-8 place-items-center disabled:opacity-35"
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          {...keep}
          onClick={onSlow}
          aria-label={strings.barSlow}
          className={cn(small, rate !== 1 ? "text-primary" : "text-foreground/80")}
        >
          {rate === 1 ? (
            <Turtle className="size-[19px]" aria-hidden="true" />
          ) : (
            <span className="text-[12px] font-semibold tabular-nums">{rate}×</span>
          )}
        </button>
        <button
          type="button"
          {...keep}
          onClick={onSubtitles}
          aria-pressed={subtitles}
          aria-label={strings.barSubtitles}
          className={cn(small, subtitles ? "text-primary" : "text-foreground/80")}
        >
          {subtitles ? (
            <Eye className="size-[19px]" aria-hidden="true" />
          ) : (
            <EyeOff className="size-[19px]" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

/** The floating bar at the foot of the phone screen: Slow, Subtitles, previous, play/pause, next, Repeat. */
export function ListenBar({
  strings,
  rate,
  subtitles,
  playing,
  repeatOn,
  canPrevious,
  canNext,
  onSlow,
  onSubtitles,
  onPrevious,
  onPlayPause,
  onNext,
  onRepeat,
}: {
  strings: ShadowStrings;
  rate: number;
  subtitles: boolean;
  playing: boolean;
  repeatOn: boolean;
  canPrevious: boolean;
  canNext: boolean;
  onSlow: () => void;
  onSubtitles: () => void;
  onPrevious: () => void;
  onPlayPause: () => void;
  onNext: () => void;
  onRepeat: () => void;
}) {
  // A tap must not take the focus off the typed sentence: the keyboard stays open.
  const keep = { onMouseDown: (event: React.MouseEvent) => event.preventDefault() };
  const labelled = "flex w-[58px] flex-col items-center gap-0.5 text-[12px] font-semibold";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
      <div
        className="border-border bg-muted/95 pointer-events-auto flex h-[62px] w-full max-w-[330px] items-center justify-between rounded-full border px-3 shadow-[0_6px_24px_rgba(0,0,0,0.35)] backdrop-blur"
        dir="ltr"
      >
        <button
          type="button"
          {...keep}
          onClick={onSlow}
          aria-label={strings.barSlow}
          className={cn(labelled, rate !== 1 ? "text-primary" : "text-foreground/80")}
        >
          <Turtle className="size-[22px]" aria-hidden="true" />
          <span dir="auto">{rate === 1 ? strings.barSlow : `${rate}×`}</span>
        </button>
        <button
          type="button"
          {...keep}
          onClick={onSubtitles}
          aria-pressed={subtitles}
          aria-label={strings.barSubtitles}
          className={cn(labelled, subtitles ? "text-primary" : "text-foreground/80")}
        >
          <MessageSquareMore className="size-[22px]" aria-hidden="true" />
          <span dir="auto">{strings.barSubtitles}</span>
        </button>
        <button
          type="button"
          {...keep}
          onClick={onPrevious}
          disabled={!canPrevious}
          aria-label={strings.previous}
          className="text-foreground grid size-9 place-items-center disabled:opacity-35"
        >
          <ChevronLeft className="size-7" aria-hidden="true" />
        </button>
        <button
          type="button"
          {...keep}
          onClick={onPlayPause}
          aria-label={playing ? strings.pause : strings.play}
          className="text-foreground grid size-11 place-items-center"
        >
          {playing ? (
            <Pause className="size-8 fill-current" aria-hidden="true" />
          ) : (
            <Play className="size-8 translate-x-0.5 fill-current" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          {...keep}
          onClick={onNext}
          disabled={!canNext}
          aria-label={strings.next}
          className="text-foreground grid size-9 place-items-center disabled:opacity-35"
        >
          <ChevronRight className="size-7" aria-hidden="true" />
        </button>
        <button
          type="button"
          {...keep}
          onClick={onRepeat}
          aria-pressed={repeatOn}
          aria-label={strings.barRepeat}
          className={cn(labelled, repeatOn ? "text-primary" : "text-foreground/80")}
        >
          <Repeat className="size-[22px]" aria-hidden="true" />
          <span dir="auto">{strings.barRepeat}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * The laptop's bar (videoLaptopLook): the phone's floating bar, made for a mouse. The three ways side by
 * side with their names (the chosen one filled), then previous, play/pause, next, Slow and Subtitles. It
 * sits at the foot of the screen under the sentence, never over it.
 */
export function LaptopBar({
  mode,
  modes,
  strings,
  rate,
  subtitles,
  playing,
  canPrevious,
  canNext,
  onMode,
  onSlow,
  onSubtitles,
  onPrevious,
  onPlayPause,
  onNext,
  onRepeat,
  repeating = false,
  calm = false,
}: {
  /**
   * The owner's design A (videoLaptopFit, 2026-12-09): no bright colour in the bar. The chosen way is a light grey
   * pill, every icon a soft grey that turns white on hover, skip icons for previous / next; only Play stays white.
   */
  calm?: boolean;
  mode: PracticeMode;
  modes: readonly PracticeMode[];
  strings: ShadowStrings;
  rate: number;
  subtitles: boolean;
  playing: boolean;
  canPrevious: boolean;
  canNext: boolean;
  onMode: (mode: PracticeMode) => void;
  onSlow: () => void;
  onSubtitles: () => void;
  onPrevious: () => void;
  onPlayPause: () => void;
  onNext: () => void;
  /** Hear the paused sentence once more (Listen's Read it, videoLaptopFit): a button beside the slow one. */
  onRepeat?: () => void;
  /** That sentence is playing again now. */
  repeating?: boolean;
}) {
  // A click must not take the focus off the typed sentence.
  const keep = { onMouseDown: (event: React.MouseEvent) => event.preventDefault() };
  const round =
    "grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-foreground/10";
  // Design A: a soft grey icon, white on hover; an icon that is "on" is white rather than blue.
  const soft = "text-foreground/60 hover:text-foreground";
  const lit = calm ? "text-foreground" : "text-primary";
  return (
    <div className="flex shrink-0 justify-center px-4 pt-1 pb-4">
      <div
        className={cn(
          "border-border flex h-[60px] items-center gap-1.5 rounded-full border px-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.55)] backdrop-blur",
          calm ? "bg-muted/70" : "bg-muted/80",
        )}
        dir="ltr"
      >
        <div
          className={cn(
            "flex items-center gap-1 rounded-full p-1",
            calm ? "bg-background/70 gap-0.5" : "bg-background/60",
          )}
          role="tablist"
        >
          {TABS.filter((tab) => modes.includes(tab.id)).map((tab) => {
            const on = tab.id === mode;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={on}
                {...keep}
                onClick={() => onMode(tab.id)}
                className={cn(
                  "flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[14px] font-semibold transition-colors",
                  on
                    ? calm
                      ? "bg-foreground/[0.13] text-foreground"
                      : "bg-primary text-primary-foreground shadow-sm"
                    : calm
                      ? "text-foreground/50 hover:text-foreground/85"
                      : "text-foreground/70 hover:bg-foreground/10 hover:text-foreground",
                )}
              >
                <Icon className="size-[17px]" aria-hidden="true" />
                <span dir="auto">{strings[tab.label]}</span>
              </button>
            );
          })}
        </div>
        <span className="bg-border mx-1 h-7 w-px" aria-hidden="true" />
        <button
          type="button"
          {...keep}
          onClick={onPrevious}
          disabled={!canPrevious}
          aria-label={strings.previous}
          title={strings.previous}
          className={cn(
            round,
            calm ? soft : "text-foreground",
            "disabled:opacity-35 disabled:hover:bg-transparent",
          )}
        >
          {calm ? (
            <SkipBack className="size-5 fill-current" aria-hidden="true" />
          ) : (
            <ChevronLeft className="size-6" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          {...keep}
          onClick={onPlayPause}
          aria-label={playing ? strings.pause : strings.play}
          title={playing ? strings.pause : strings.play}
          className="bg-foreground text-background grid size-11 shrink-0 place-items-center rounded-full transition-transform hover:scale-105"
        >
          {playing ? (
            <Pause className="size-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="size-5 translate-x-0.5 fill-current" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          {...keep}
          onClick={onNext}
          disabled={!canNext}
          aria-label={strings.next}
          title={strings.next}
          className={cn(
            round,
            calm ? soft : "text-foreground",
            "disabled:opacity-35 disabled:hover:bg-transparent",
          )}
        >
          {calm ? (
            <SkipForward className="size-5 fill-current" aria-hidden="true" />
          ) : (
            <ChevronRight className="size-6" aria-hidden="true" />
          )}
        </button>
        <span className="bg-border mx-1 h-7 w-px" aria-hidden="true" />
        {onRepeat && (
          <button
            type="button"
            {...keep}
            onClick={onRepeat}
            disabled={repeating}
            aria-label={strings.listenAgain}
            title={strings.listenAgain}
            className={cn(
              round,
              calm ? soft : "text-foreground/80",
              "disabled:hover:bg-transparent",
              calm ? "disabled:text-foreground" : "disabled:text-primary",
            )}
          >
            <Volume2 className="size-5" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          {...keep}
          onClick={onSlow}
          aria-label={strings.barSlow}
          title={strings.barSlow}
          className={cn(round, rate !== 1 ? lit : calm ? soft : "text-foreground/80")}
        >
          {rate === 1 ? (
            <Turtle className="size-5" aria-hidden="true" />
          ) : (
            <span className="text-[13px] font-semibold tabular-nums">{rate}×</span>
          )}
        </button>
        <button
          type="button"
          {...keep}
          onClick={onSubtitles}
          aria-pressed={subtitles}
          aria-label={strings.barSubtitles}
          title={strings.barSubtitles}
          className={cn(
            round,
            "mr-1",
            calm ? soft : subtitles ? "text-primary" : "text-foreground/80",
          )}
        >
          {subtitles ? (
            <Eye className="size-5" aria-hidden="true" />
          ) : (
            <EyeOff className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
