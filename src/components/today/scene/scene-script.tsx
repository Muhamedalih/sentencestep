"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Eye, Volume2, X } from "lucide-react";

import { SERIES_ART, SERIES_STRIP } from "@/lib/passages/series-art";
import type { StageRow } from "@/lib/today/scene";
import { cn } from "@/lib/utils";

/**
 * The screenplay look of the day's scene (permission sceneScript), built as the approved mock-up B
 * (reports/series-typing-screen-mockup-2026-12-09.html): the series' cover as a strip, the lines as a
 * screenplay (name on the left, words on the right), one card for the line being typed, its word's
 * meaning right above the word, and the named buttons under it in the series' own calm colour
 * (`--scene-accent`, set by SceneLines). Only the look: SceneLines keeps every rule of the typing.
 */

/** The cover strip at the top, or a plain bar for a scene from no series. */
export function ScriptHeader({
  series,
  title,
  position,
  exitLabel,
  tools,
}: {
  series: { seriesId: string; seriesTitle: string; number: number } | null;
  title: string;
  /** «أكمل المشهد · 4 من 5». */
  position: string;
  exitLabel: string;
  /**
   * Permission sceneKeyboard: the buttons that stand at the strip's right while the phone keyboard
   * is open (the strip shrinks to one row and loses its picture). Hidden otherwise.
   */
  tools?: ReactNode;
}) {
  const strip = series ? SERIES_STRIP[series.seriesId] : undefined;
  const art = series ? SERIES_ART[series.seriesId] : undefined;
  const exit = (
    <Link
      href="/learn"
      aria-label={exitLabel}
      className="focus-visible:ring-ring grid size-9 shrink-0 place-items-center rounded-full text-current/80 outline-none hover:text-current focus-visible:ring-2"
    >
      <X className="size-[20px]" aria-hidden="true" />
    </Link>
  );
  const place = (
    <span className="truncate text-[12.5px] opacity-80 md:text-[13px]" dir="auto">
      {position}
    </span>
  );

  if (!series || !strip || !art) {
    return (
      <header className="flex shrink-0 items-center gap-3 px-3.5 pt-3 md:px-7 md:pt-4 [html[data-keyboard]_&]:pt-1.5">
        {exit}
        <b className="min-w-0 flex-1 truncate text-[15px] md:text-[17px]">{title}</b>
        <span className={cn("text-muted-foreground", tools && "[html[data-keyboard]_&]:hidden")}>
          {place}
        </span>
        {tools && <div className="hidden shrink-0 [html[data-keyboard]_&]:flex">{tools}</div>}
      </header>
    );
  }

  return (
    <header
      className={cn(
        "relative h-[96px] shrink-0 overflow-hidden text-[#eef0f4] md:h-[120px]",
        tools ? "[html[data-keyboard]_&]:h-[50px]" : "[html[data-keyboard]_&]:h-[64px]",
      )}
      style={{ backgroundImage: `linear-gradient(180deg, ${strip.sky})` }}
    >
      <svg
        className={cn(
          "absolute top-0 right-0 h-full w-[200px] [mask-image:linear-gradient(90deg,transparent_0%,#000_45%)] md:w-[340px]",
          tools && "[html[data-keyboard]_&]:hidden",
        )}
        viewBox={strip.view}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: art }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_40%,rgba(0,0,0,.3)_70%,var(--background)_100%)]"
      />
      <div
        className={cn(
          "absolute top-2 left-2 md:top-3 md:left-4",
          tools && "[html[data-keyboard]_&]:top-[7px] [html[data-keyboard]_&]:left-1.5",
        )}
      >
        {exit}
      </div>
      <div
        className={cn(
          "absolute right-[90px] bottom-3 left-14 flex items-end md:right-[300px] md:bottom-4 md:left-16",
          tools &&
            "[html[data-keyboard]_&]:right-[134px] [html[data-keyboard]_&]:bottom-[7px] [html[data-keyboard]_&]:left-12",
        )}
      >
        <span className="flex min-w-0 flex-col leading-[1.35]">
          <small
            className={cn(
              "truncate text-[11.5px] text-[#c3cad8] md:text-[12.5px]",
              tools && "[html[data-keyboard]_&]:text-[10.5px]",
            )}
          >
            Episode {series.number} · {series.seriesTitle} · <bdi>{position}</bdi>
          </small>
          <b
            className={cn(
              "truncate text-[17px] md:text-[21px]",
              tools && "[html[data-keyboard]_&]:text-[15px]",
            )}
          >
            {title}
          </b>
        </span>
      </div>
      {tools && (
        <div className="absolute top-1/2 right-2 hidden -translate-y-1/2 [html[data-keyboard]_&]:flex">
          {tools}
        </div>
      )}
    </header>
  );
}

/** One line of the screenplay that is not being typed: its speaker and its words, or dots. */
export function ScriptRow({ row, children }: { row: StageRow; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-baseline gap-1 md:grid-cols-[120px_minmax(0,1fr)] md:gap-5">
      <span className="truncate font-sans text-[11px] font-bold tracking-[.06em] text-[#6a6f7a] uppercase md:text-right md:text-[11.5px]">
        {row.line.speaker ?? ""}
      </span>
      <div
        className={cn(
          "font-quote line-clamp-2 text-[16px] leading-[1.6] text-[#6a6f7a] md:text-[18px]",
          row.role === "locked" && "tracking-[.3em] text-[#34373e]",
        )}
        lang="en"
      >
        {row.role === "locked" ? "• • • • • •" : children}
      </div>
    </div>
  );
}

/** The card of the line being typed: the speaker in the series' colour, the line beside it. */
export function ScriptCard({
  speaker,
  tight = false,
  bare = false,
  children,
}: {
  speaker?: string;
  /** Permission sceneContext: no border or fill around the line. */
  bare?: boolean;
  /** Permission sceneKeyboard: less padding while the phone keyboard is open. */
  tight?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-1 rounded-2xl pt-3 pb-4 md:grid-cols-[120px_minmax(0,1fr)] md:gap-5 md:py-5 md:pr-6 md:pl-0",
        bare ? "px-1" : "border-foreground/8 bg-foreground/[.025] border px-4",
        tight &&
          "max-md:[html[data-keyboard]_&]:gap-0 max-md:[html[data-keyboard]_&]:pt-2 max-md:[html[data-keyboard]_&]:pb-2.5",
      )}
    >
      <span className="truncate pt-0 font-sans text-[11px] font-bold tracking-[.06em] text-[var(--scene-accent)] uppercase md:pt-4 md:text-right md:text-[11.5px]">
        {speaker ?? ""}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/**
 * The meaning of the day's word, right above the word in the sentence. It stands still over its word
 * (it does not chase the cursor) and appears once the learner reaches the word.
 */
export function WordTip({
  boxRef,
  text,
  watch,
  look,
}: {
  /** The sentence's box; the word inside it carries `data-scene-target`. */
  boxRef: RefObject<HTMLDivElement | null>;
  text: string | null;
  /** Anything that can move the word (the typed text, the sentence shown or hidden). */
  watch: unknown;
  /** Permission seriesLook: the tip's own class there, in place of this look's box and arrow. */
  look?: string;
}) {
  const [place, setPlace] = useState<{ left: number; top: number } | null>(null);
  const tipRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    // On a line's very first draw the box's own ref is not set yet (a parent's comes after its children's effects).
    const box = boxRef.current ?? tipRef.current?.parentElement;
    if (!box || !text) {
      setPlace(null);
      return;
    }
    const measure = () => {
      const word = box.querySelector<HTMLElement>(".scene-target");
      if (!word) return setPlace(null);
      const outer = box.getBoundingClientRect();
      const rect = word.getBoundingClientRect();
      const half = (tipRef.current?.offsetWidth ?? 120) / 2;
      const middle = rect.left - outer.left + rect.width / 2;
      const left = Math.max(half, Math.min(outer.width - half, middle));
      setPlace((current) =>
        current && current.left === left && current.top === rect.top - outer.top
          ? current
          : { left, top: rect.top - outer.top },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [boxRef, text, watch]);

  if (!text) return null;
  return (
    <span
      ref={tipRef}
      aria-hidden="true"
      className={cn(
        look ??
          cn(
            "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-[8px] border px-2 py-0.5 font-sans text-[12.5px] leading-[1.3] font-medium whitespace-nowrap",
            "text-foreground border-[color-mix(in_oklab,var(--scene-accent)_45%,transparent)] bg-[color-mix(in_oklab,var(--scene-accent)_18%,var(--background))]",
            "after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-[6px] after:border-transparent after:border-t-[color-mix(in_oklab,var(--scene-accent)_45%,transparent)] after:content-['']",
          ),
        !place && "invisible",
      )}
      style={place ? { left: place.left, top: place.top } : undefined}
      dir="auto"
    >
      {text}
    </span>
  );
}

/** The buttons under the card and the episode's words as dots. */
export function ScriptBar({
  listenLabel,
  showLabel,
  speedLabel,
  speed,
  shown,
  playing,
  onListen,
  onShow,
  onSpeed,
  words,
  wordsLabel,
  accuracy,
  hideWithKeyboard = false,
}: {
  listenLabel: string;
  showLabel: string;
  speedLabel: string;
  speed: string;
  shown: boolean;
  playing: boolean;
  onListen: () => void;
  onShow: () => void;
  onSpeed: () => void;
  words: { id: string; done: boolean; current: boolean }[];
  wordsLabel: string;
  /** The live accuracy line, or null before the first key. */
  accuracy: string | null;
  /** Permission sceneKeyboard: the buttons are in the top strip while the phone keyboard is open. */
  hideWithKeyboard?: boolean;
}) {
  const keep = (event: { preventDefault: () => void }) => event.preventDefault();
  const button =
    "focus-visible:ring-ring inline-flex h-11 items-center gap-2 rounded-xl border px-3.5 text-[14px] font-semibold whitespace-nowrap outline-none transition-[filter,background-color] focus-visible:ring-2 md:px-4";
  return (
    <div
      className={cn(
        "flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2.5 pt-3 pb-4 max-md:justify-center md:pb-5",
        hideWithKeyboard && "[html[data-keyboard]_&]:hidden",
      )}
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onMouseDown={keep}
          onClick={onListen}
          className={cn(
            button,
            "border-transparent bg-[var(--scene-accent)] text-[#16171b] hover:brightness-105",
            playing && "brightness-110",
          )}
        >
          <Volume2 className="size-[18px]" aria-hidden="true" />
          <span dir="auto">{listenLabel}</span>
          <kbd className="rounded-md border border-[#16171b]/30 px-1.5 py-0.5 font-sans text-[11px] font-semibold pointer-coarse:hidden">
            Shift
          </kbd>
        </button>
        <button
          type="button"
          onMouseDown={keep}
          onClick={onShow}
          aria-pressed={shown}
          className={cn(
            button,
            shown
              ? "text-foreground border-transparent bg-[color-mix(in_oklab,var(--scene-accent)_20%,var(--background))]"
              : "border-foreground/10 bg-foreground/[.04] text-foreground/90 hover:bg-foreground/[.08]",
          )}
        >
          <Eye className="size-[18px]" aria-hidden="true" />
          <span dir="auto">{showLabel}</span>
        </button>
        <button
          type="button"
          onMouseDown={keep}
          onClick={onSpeed}
          aria-label={speedLabel}
          title={speedLabel}
          className={cn(
            button,
            "border-foreground/10 bg-foreground/[.04] text-foreground/90 hover:bg-foreground/[.08] tabular-nums",
          )}
        >
          {speed}
        </button>
      </div>
      <div
        className="text-muted-foreground flex items-center gap-2.5 text-[13.5px] [html[data-keyboard]_&]:hidden"
        dir="auto"
      >
        <span>{wordsLabel}</span>
        <span className="flex gap-[5px]" aria-hidden="true">
          {words.map((word) => (
            <i
              key={word.id}
              className={cn(
                "size-[9px] rounded-full",
                word.done
                  ? "bg-success"
                  : word.current
                    ? "bg-[var(--scene-accent)]"
                    : "bg-foreground/15",
              )}
            />
          ))}
        </span>
        {accuracy && <span>· {accuracy}</span>}
      </div>
    </div>
  );
}

/**
 * Permission sceneKeyboard: «استمع», «أظهر الجملة» and the speed as three small buttons in the top
 * strip while the phone keyboard is open (the bar under the card would be behind the keyboard).
 */
export function KeyboardTools({
  listenLabel,
  showLabel,
  speedLabel,
  speed,
  shown,
  playing,
  onListen,
  onShow,
  onSpeed,
}: {
  listenLabel: string;
  showLabel: string;
  speedLabel: string;
  speed: string;
  shown: boolean;
  playing: boolean;
  onListen: () => void;
  onShow: () => void;
  onSpeed: () => void;
}) {
  // The keyboard stays up: a tap here never takes the focus from the typing box.
  const keep = (event: { preventDefault: () => void }) => event.preventDefault();
  const button =
    "focus-visible:ring-ring inline-flex h-9 min-w-9 items-center justify-center rounded-[10px] border px-2 text-[13px] font-semibold outline-none focus-visible:ring-2";
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onMouseDown={keep}
        onClick={onListen}
        aria-label={listenLabel}
        title={listenLabel}
        className={cn(
          button,
          "border-transparent bg-[var(--scene-accent)] text-[#16171b]",
          playing && "brightness-110",
        )}
      >
        <Volume2 className="size-[17px]" aria-hidden="true" />
      </button>
      <button
        type="button"
        onMouseDown={keep}
        onClick={onShow}
        aria-label={showLabel}
        title={showLabel}
        aria-pressed={shown}
        className={cn(
          button,
          shown
            ? "text-foreground border-transparent bg-[color-mix(in_oklab,var(--scene-accent)_28%,var(--background))]"
            : "border-white/12 bg-white/[.06] text-[#e6e7ea]",
        )}
      >
        <Eye className="size-[17px]" aria-hidden="true" />
      </button>
      <button
        type="button"
        onMouseDown={keep}
        onClick={onSpeed}
        aria-label={speedLabel}
        title={speedLabel}
        className={cn(button, "border-white/12 bg-white/[.06] text-[#e6e7ea] tabular-nums")}
      >
        {speed}
      </button>
    </div>
  );
}
