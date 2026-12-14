"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Loader2, Pause, Play } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import type { PassageSentence } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

/**
 * The translation bar (permission translationDock): the translation of the sentence being read, or the
 * one last tapped, in a bar fixed to the bottom of the screen, instead of a column beside the text (a
 * laptop) or a whole paragraph under it (a phone). The English is not repeated: it is lit in the text.
 * One of the episode's words in that sentence shows under it with its meaning, the play button sits
 * at hand beside it, and «Full translation» shows the whole part chunk by chunk.
 *
 * The bar glides up from below and back down; its height follows the translation smoothly instead of
 * jumping, and a new translation settles in with a short fade. Approved mock-up:
 * reports/passage-translation-hybrid-2026-12-14.html (owner's changes of 12-14: no English, no Shift hint).
 */
export function PassageTranslationDock({
  sentence,
  index,
  word,
  hidden,
  player,
  onOpenAll,
  onHeight,
}: {
  /** What to translate: the sentence being read, or the one last tapped; null before anything has played. */
  sentence: PassageSentence | null;
  /** Its place in the part, so a new sentence fades in. */
  index: number | null;
  /** The episode's word in that sentence, with its meaning; null when it has none. */
  word: { word: string; meaning: string } | null;
  /** A question, the full translation, listen-only or the translation switch has put it away. */
  hidden: boolean;
  /** The part's play / pause button, so it is always at hand; null when the part has no audio. */
  player: DockPlayer | null;
  onOpenAll: () => void;
  /** The bar's settled height whenever it changes, so the page leaves that much room under the text. */
  onHeight: (height: number) => void;
}) {
  const { t } = useLocale();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const pullFrom = useRef<number | null>(null);
  // The translation's own height, which the box around it eases to (null: not measured yet, no animation).
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const node = contentRef.current;
    if (!node) return;
    const measure = () => setContentHeight(node.offsetHeight);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, []);

  // The height the bar settles at (its padding and bottom row plus the translation), not the one it
  // passes through while it eases, so the page makes room once per change.
  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (!root || !content || contentHeight === null) return;
    const box = content.parentElement;
    const chrome = root.offsetHeight - (box?.offsetHeight ?? contentHeight);
    onHeight(hidden ? 0 : chrome + contentHeight);
  }, [contentHeight, hidden, onHeight]);

  const allButton = (
    <button
      type="button"
      onClick={onOpenAll}
      className="border-border text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex shrink-0 items-center gap-1.5 rounded-[9px] border px-[11px] py-[5px] text-[13px] font-medium transition-colors outline-none focus-visible:ring-2"
    >
      <ChevronUp className="size-3.5" aria-hidden="true" />
      {t.passages.translationAll}
    </button>
  );

  const chip = word ? (
    <span
      key={word.word}
      className="passage-dock-in border-border bg-muted/70 inline-flex min-w-0 items-center gap-[7px] rounded-[9px] border px-[11px] py-[5px] text-[13.5px] dark:border-[#2c2d34] dark:bg-[#212228]"
    >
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
  ) : null;

  return (
    <div
      ref={rootRef}
      aria-hidden={hidden}
      inert={hidden}
      className={cn(
        "bg-card fixed inset-x-0 bottom-0 z-20 border-t shadow-[0_-12px_32px_-18px_rgba(0,0,0,0.55)] will-change-[translate,opacity] motion-reduce:transition-none dark:border-[#2a2b31] dark:bg-[#16171b]",
        "max-md:rounded-t-[18px] max-md:border-x max-md:px-[18px] max-md:pt-2 max-md:pb-[calc(14px+env(safe-area-inset-bottom))] md:px-10 md:pt-4 md:pb-4",
        // Up: a long, soft ease-out. Down: quicker and gentle, so it never lingers over a question.
        hidden
          ? "pointer-events-none translate-y-[calc(100%+12px)] opacity-0 transition-[translate,opacity] duration-[260ms] ease-[cubic-bezier(.4,0,1,1)]"
          : "translate-y-0 opacity-100 transition-[translate,opacity] duration-[460ms] ease-[cubic-bezier(.22,1,.36,1)]",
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
        <div
          className="overflow-hidden transition-[height] duration-[320ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
          style={contentHeight === null ? undefined : { height: contentHeight }}
        >
          <div ref={contentRef}>
            {sentence ? (
              <p
                key={index ?? -1}
                className="passage-dock-in text-foreground text-center text-[19px] leading-[1.7] font-medium md:text-[26px] md:leading-[1.6]"
                dir="rtl"
                lang="ar"
              >
                {sentence.ar}
              </p>
            ) : (
              <p
                className="text-muted-foreground py-1.5 text-center text-[13.5px] md:text-[14.5px]"
                dir="rtl"
              >
                {t.passages.translationDockHint}
              </p>
            )}
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2.5 md:mt-3" dir="ltr">
          <div className="flex shrink-0 md:w-[190px]">
            {player && <DockPlayButton {...player} />}
          </div>
          <div className="flex min-w-0 flex-1 justify-center">{chip}</div>
          <div className="flex shrink-0 justify-end md:w-[190px]">{allButton}</div>
        </div>
      </div>
    </div>
  );
}

/** What the bar's play button needs from the part's audio. */
export type DockPlayer = {
  /** The voice is reading the part right now. */
  reading: boolean;
  /** It is fetching the next sentence. */
  loading: boolean;
  onToggle: () => void;
};

/** Play / pause for the whole part, the same as the «Listen» button at the top of the text. */
function DockPlayButton({ reading, loading, onToggle }: DockPlayer) {
  const { t } = useLocale();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={reading ? t.passages.pause : t.passages.listen}
      title={reading ? t.passages.pause : t.passages.listen}
      className={cn(
        "focus-visible:ring-ring inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 outline-none focus-visible:ring-2 active:scale-95",
        reading
          ? "bg-primary/15 text-primary"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
      )}
    >
      {loading && reading ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : reading ? (
        <Pause className="size-4" fill="currentColor" aria-hidden="true" />
      ) : (
        <Play className="ms-0.5 size-4" fill="currentColor" aria-hidden="true" />
      )}
    </button>
  );
}

/** The floating button that brings the bar back from «Full translation», with the play button beside it. */
export function PassageTranslationBarButton({
  onClick,
  player,
}: {
  onClick: () => void;
  player: DockPlayer | null;
}) {
  const { t } = useLocale();
  return (
    <div
      className="passage-dock-in fixed bottom-4 left-1/2 z-20 mb-[env(safe-area-inset-bottom)] flex -translate-x-1/2 items-center gap-2"
      dir="ltr"
    >
      {player && <DockPlayButton {...player} />}
      <button
        type="button"
        onClick={onClick}
        className="bg-card border-border text-foreground focus-visible:ring-ring flex items-center gap-2 rounded-full border px-4 py-[9px] text-[13.5px] font-medium whitespace-nowrap shadow-[0_10px_30px_rgba(0,0,0,0.5)] outline-none focus-visible:ring-2 dark:border-[#33343b] dark:bg-[#1d1e23]"
      >
        <ChevronDown className="size-[15px]" aria-hidden="true" />
        {t.passages.translationBar}
      </button>
    </div>
  );
}
