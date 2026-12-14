"use client";

import { Loader2, Pause, Play } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

/** Nine bars of a sound wave, their resting heights (a share of the row) when nothing is playing. */
const REST = [0.4, 0.65, 0.45, 0.85, 0.55, 0.9, 0.5, 0.7, 0.4];

/**
 * The part's play / pause button with the translation under the sentences (permission
 * translationDock): fixed at the bottom middle of the screen, the translation on or off, so the voice
 * is always one tap away wherever the learner has scrolled. A round play / pause disc beside a sound
 * wave that moves while the voice speaks and rests when it is paused. Approved mock-up:
 * reports/passage-inline-translation-wave-2026-12-14.html (owner: a little smaller than drawn).
 */
export function PassageListenWave({
  reading,
  loading,
  onToggle,
}: {
  /** The voice is reading the part (not paused). */
  reading: boolean;
  /** Its next clip is still on the way. */
  loading: boolean;
  onToggle: () => void;
}) {
  const { t } = useLocale();
  const label = reading ? t.passages.pause : t.passages.listen;
  return (
    <>
      {/* A soft fade under the button, so the text running behind it does not fight with it. */}
      <div
        aria-hidden="true"
        className="from-background via-background/75 pointer-events-none fixed inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t to-transparent md:h-28"
      />
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex justify-center md:bottom-6">
        <button
          type="button"
          onClick={onToggle}
          aria-label={label}
          title={label}
          aria-pressed={reading}
          className={cn(
            "passage-dock-in pointer-events-auto flex h-[52px] items-center gap-2.5 rounded-full ps-[7px] pe-[18px] text-white",
            "bg-[linear-gradient(180deg,color-mix(in_oklch,var(--primary)_88%,white),var(--primary))]",
            "shadow-[0_10px_26px_-12px_color-mix(in_oklch,var(--primary)_75%,transparent),inset_0_0_0_1px_rgba(255,255,255,0.07)]",
            "transition-transform duration-200 ease-out hover:-translate-y-px active:scale-[0.97]",
            "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
          )}
          dir="ltr"
        >
          <span className="grid size-[38px] place-items-center rounded-full bg-white/15">
            {loading && reading ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : reading ? (
              <Pause className="size-4" fill="currentColor" aria-hidden="true" />
            ) : (
              <Play className="size-4 translate-x-px" fill="currentColor" aria-hidden="true" />
            )}
          </span>
          <span
            className={cn(
              "flex h-[22px] items-center gap-[3px]",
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
