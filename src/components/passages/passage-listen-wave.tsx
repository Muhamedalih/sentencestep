"use client";

import type { ReactNode } from "react";
import { Loader2, Pause, Play } from "lucide-react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

/** Nine bars of a sound wave, their resting heights (a share of the row) when nothing is playing. */
const REST = [0.4, 0.65, 0.45, 0.85, 0.55, 0.9, 0.5, 0.7, 0.4];

type ListenProps = {
  /** The voice is reading the part (not paused). */
  reading: boolean;
  /** Its next clip is still on the way. */
  loading: boolean;
  onToggle: () => void;
};

/** One icon of a stack that turns into the next: it grows and turns in, the old one shrinks away. */
function MorphLayer({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
        active ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0",
      )}
    >
      {children}
    </span>
  );
}

/** Play, pause, or a spinner while the next clip is on the way. */
function ListenIcon({ reading, loading }: { reading: boolean; loading: boolean }) {
  // Permission microMotion (07 icon morphing): the three stay stacked and turn into one another.
  const morph = useFeatures().rollouts.microMotion;
  if (morph) {
    const spinner = loading && reading;
    return (
      <span className="relative block size-4" aria-hidden="true">
        <MorphLayer active={spinner}>
          <Loader2 className="size-4 animate-spin" />
        </MorphLayer>
        <MorphLayer active={reading && !spinner}>
          <Pause className="size-4" fill="currentColor" />
        </MorphLayer>
        <MorphLayer active={!reading}>
          <Play className="size-4 translate-x-px" fill="currentColor" />
        </MorphLayer>
      </span>
    );
  }
  if (loading && reading) return <Loader2 className="size-4 animate-spin" aria-hidden="true" />;
  if (reading) return <Pause className="size-4" fill="currentColor" aria-hidden="true" />;
  return <Play className="size-4 translate-x-px" fill="currentColor" aria-hidden="true" />;
}

/**
 * The part's play / pause button with the translation under the sentences (permission
 * translationDock): fixed at the bottom middle of the screen, the translation on or off, so the voice
 * is always one tap away wherever the learner has scrolled. A graphite pill with a blue play / pause
 * disc beside a sound wave that moves while the voice speaks and rests when it is paused. When
 * «Check yourself» is on screen it steps aside (`hidden`): the small disc beside that button takes
 * over, so the end of the text has one button that stands out. Approved mock-ups:
 * reports/passage-inline-translation-wave-2026-12-14.html, reports/passage-wave-colour-and-end-2026-12-14.html
 * (colour A, end option 1).
 */
export function PassageListenWave({
  reading,
  loading,
  onToggle,
  hidden,
}: ListenProps & { hidden: boolean }) {
  const { t } = useLocale();
  const label = reading ? t.passages.pause : t.passages.listen;
  return (
    <>
      {/* A soft fade under the button, so the text running behind it does not fight with it. */}
      <div
        aria-hidden="true"
        className={cn(
          "from-background via-background/75 pointer-events-none fixed inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t to-transparent transition-opacity duration-200 md:h-28",
          hidden && "opacity-0",
        )}
      />
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex justify-center md:bottom-6">
        <button
          type="button"
          onClick={onToggle}
          aria-label={label}
          title={label}
          aria-pressed={reading}
          aria-hidden={hidden || undefined}
          tabIndex={hidden ? -1 : undefined}
          className={cn(
            "passage-dock-in flex h-[52px] items-center gap-2.5 rounded-full ps-[7px] pe-[18px]",
            "border-border/70 border bg-[color-mix(in_oklch,var(--card)_89%,var(--foreground))]",
            "shadow-[0_12px_28px_-14px_rgba(0,0,0,0.85)]",
            "transition-[translate,opacity,scale] duration-200 ease-out active:scale-[0.97]",
            "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
            hidden
              ? "pointer-events-none translate-y-3 opacity-0"
              : "pointer-events-auto translate-y-0 opacity-100 hover:-translate-y-px",
          )}
          dir="ltr"
        >
          <span className="bg-primary text-primary-foreground grid size-[38px] place-items-center rounded-full">
            <ListenIcon reading={reading} loading={loading} />
          </span>
          <span
            className={cn(
              "flex h-[22px] items-center gap-[3px] text-[color-mix(in_oklch,var(--primary)_68%,var(--foreground))]",
              loading && reading && "opacity-55",
            )}
            aria-hidden="true"
          >
            {REST.map((rest, index) => (
              <i
                key={index}
                className={cn("passage-wave-bar", reading && "passage-wave-bar-on")}
                style={
                  {
                    "--rest": rest,
                    animationDelay: `${-((index * 0.37) % 1).toFixed(2)}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </span>
        </button>
      </div>
    </>
  );
}

/**
 * The small round listen button beside «Check yourself», shown once that button is on screen and
 * the floating one has stepped aside: replay the part, or pause it if it is still playing.
 */
export function PassageListenDisc({
  reading,
  loading,
  onToggle,
  shown,
}: ListenProps & { shown: boolean }) {
  const { t } = useLocale();
  const label = reading ? t.passages.pause : t.passages.listen;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      aria-pressed={reading}
      className={cn(
        "border-border/70 text-primary grid size-12 shrink-0 place-items-center rounded-full border bg-[color-mix(in_oklch,var(--card)_89%,var(--foreground))]",
        "shadow-[0_10px_24px_-14px_rgba(0,0,0,0.8)] transition-[opacity,scale] duration-200 ease-out",
        "focus-visible:ring-ring focus-visible:ring-offset-background hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        shown ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0",
      )}
      tabIndex={shown ? undefined : -1}
      aria-hidden={shown ? undefined : true}
    >
      <ListenIcon reading={reading} loading={loading} />
    </button>
  );
}
