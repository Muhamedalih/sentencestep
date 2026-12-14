"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { ShiftReplayHint } from "@/components/learning/shift-replay-hint";
import { useLocale } from "@/components/providers/locale-provider";
import type { PassageSentence } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

/**
 * The translation bar (permission translationDock): the translation of the sentence being read, or the
 * one last tapped, in a bar fixed to the bottom of the screen, instead of a column beside the text (a
 * laptop) or a whole paragraph under it (a phone). One of the episode's words in that sentence shows
 * under it with its meaning, and «Full translation» shows the whole part chunk by chunk.
 *
 * On a phone the bar shows the Arabic only — the English is lit in the text right above — and its
 * handle can be pulled up for «Full translation». On a laptop the English sits over the Arabic and
 * the Shift hint moves into the bar instead of floating over the text. Approved mock-up:
 * reports/passage-translation-hybrid-2026-12-14.html.
 */
export function PassageTranslationDock({
  sentence,
  index,
  word,
  playing,
  hidden,
  shiftHint,
  onOpenAll,
  onHeight,
}: {
  /** What to translate: the sentence being read, or the one last tapped; null before anything has played. */
  sentence: PassageSentence | null;
  /** Its place in the part, so a new sentence fades in. */
  index: number | null;
  /** The episode's word in that sentence, with its meaning; null when it has none. */
  word: { word: string; meaning: string } | null;
  /** The voice is speaking (three small bars beside the English). */
  playing: boolean;
  /** A question, the full translation, listen-only or the translation switch has put it away. */
  hidden: boolean;
  /** Show the Shift hint inside the bar (a laptop with Shift-to-replay on). */
  shiftHint: boolean;
  onOpenAll: () => void;
  /** The bar's height whenever it changes, so the page leaves that much room under the text. */
  onHeight: (height: number) => void;
}) {
  const { t } = useLocale();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pullFrom = useRef<number | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => onHeight(hidden ? 0 : node.offsetHeight));
    observer.observe(node);
    onHeight(hidden ? 0 : node.offsetHeight);
    return () => observer.disconnect();
  }, [hidden, onHeight]);

  const allButton = (
    <button
      type="button"
      onClick={onOpenAll}
      className="border-border text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex shrink-0 items-center gap-1.5 rounded-[9px] border px-[11px] py-[5px] text-[13px] font-medium outline-none focus-visible:ring-2"
    >
      <ChevronUp className="size-3.5" aria-hidden="true" />
      {t.passages.translationAll}
    </button>
  );

  const chip = word ? (
    <span className="border-border bg-muted/70 inline-flex min-w-0 items-center gap-[7px] rounded-[9px] border px-[11px] py-[5px] text-[13.5px] dark:border-[#2c2d34] dark:bg-[#212228]">
      <b className="text-foreground font-sans font-semibold" dir="ltr" lang="en">
        {word.word}
      </b>
      <span aria-hidden="true" className="text-muted-foreground">
        ·
      </span>
      <span className="text-muted-foreground truncate" dir="rtl" lang="ar">
        {word.meaning}
      </span>
    </span>
  ) : (
    <span />
  );

  return (
    <div
      ref={rootRef}
      aria-hidden={hidden}
      inert={hidden}
      className={cn(
        "bg-card fixed inset-x-0 bottom-0 z-20 border-t transition-[transform,opacity] duration-[280ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none dark:border-[#2a2b31] dark:bg-[#16171b]",
        "max-md:rounded-t-[18px] max-md:border-x max-md:px-[18px] max-md:pt-2 max-md:pb-[calc(18px+env(safe-area-inset-bottom))] md:px-10 md:pt-4 md:pb-5",
        hidden ? "pointer-events-none translate-y-[105%] opacity-0" : "translate-y-0 opacity-100",
      )}
      // Pulling the handle up (a phone) opens the full translation.
      onPointerDown={(event) => {
        pullFrom.current = event.clientY;
      }}
      onPointerUp={(event) => {
        if (pullFrom.current !== null && pullFrom.current - event.clientY > 30) onOpenAll();
        pullFrom.current = null;
      }}
    >
      <div
        aria-hidden="true"
        className="bg-border mx-auto mb-2 h-1 w-[38px] rounded-full md:hidden"
      />
      <div className="mx-auto max-w-[760px]">
        {sentence ? (
          <div key={index ?? -1} className="passage-dock-in">
            <p
              className="font-quote text-muted-foreground flex items-center justify-center gap-2 text-center text-[16.5px] leading-[1.5] max-md:hidden"
              dir="ltr"
              lang="en"
            >
              {playing && (
                <span className="text-primary flex h-3 items-center gap-[2px]" aria-hidden="true">
                  <i className="passage-eq-bar !h-3 !w-[2px]" />
                  <i className="passage-eq-bar !h-3 !w-[2px]" />
                  <i className="passage-eq-bar !h-3 !w-[2px]" />
                </span>
              )}
              <span>{sentence.en}</span>
            </p>
            <p
              className="text-foreground text-center text-[19px] leading-[1.7] font-medium md:mt-1 md:text-[28px] md:leading-[1.55]"
              dir="rtl"
              lang="ar"
            >
              {sentence.ar}
            </p>
          </div>
        ) : (
          <p
            className="text-muted-foreground py-2 text-center text-[13.5px] md:text-[14.5px]"
            dir="rtl"
          >
            {t.passages.translationDockHint}
          </p>
        )}
        <div className="mt-2.5 flex items-center justify-between gap-2.5 md:mt-3" dir="ltr">
          <div className="flex min-w-0 md:w-[190px]">
            <span className="max-md:hidden">
              {shiftHint && (
                <ShiftReplayHint
                  showOnTablet
                  className="static shadow-none [&_span]:whitespace-nowrap"
                />
              )}
            </span>
            <span className="min-w-0 md:hidden">{chip}</span>
          </div>
          <div className="flex min-w-0 flex-1 justify-center max-md:hidden">{chip}</div>
          <div className="flex justify-end md:w-[190px]">{allButton}</div>
        </div>
      </div>
    </div>
  );
}

/** The floating button that brings the bar back from «Full translation». */
export function PassageTranslationBarButton({ onClick }: { onClick: () => void }) {
  const { t } = useLocale();
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-card border-border text-foreground focus-visible:ring-ring fixed bottom-4 left-1/2 z-20 mb-[env(safe-area-inset-bottom)] flex -translate-x-1/2 items-center gap-2 rounded-full border px-4 py-[9px] text-[13.5px] font-medium whitespace-nowrap shadow-[0_10px_30px_rgba(0,0,0,0.5)] outline-none focus-visible:ring-2 dark:border-[#33343b] dark:bg-[#1d1e23]"
    >
      <ChevronDown className="size-[15px]" aria-hidden="true" />
      {t.passages.translationBar}
    </button>
  );
}
